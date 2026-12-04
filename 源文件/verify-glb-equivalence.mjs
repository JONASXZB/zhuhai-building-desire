import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {readGLB} from './glb-compact.mjs';

const sha = buf => crypto.createHash('sha256').update(buf).digest('hex');

function accessorBytes(part, accIdx) {
  const acc = part.j.accessors[accIdx];
  assert.ok(acc, `Missing accessor ${accIdx}`);
  if (acc.bufferView === undefined) {
    return JSON.stringify({count: acc.count, type: acc.type, componentType: acc.componentType});
  }
  const bv = part.j.bufferViews[acc.bufferView];
  const start = (bv.byteOffset || 0) + (acc.byteOffset || 0);
  const compSizes = {5120: 1, 5121: 1, 5122: 2, 5123: 2, 5125: 4, 5126: 4};
  const typeCounts = {SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT2: 4, MAT3: 9, MAT4: 16};
  const elemBytes = compSizes[acc.componentType] * typeCounts[acc.type];
  const stride = bv.byteStride || elemBytes;
  if (stride === elemBytes) {
    return sha(part.bin.subarray(start, start + acc.count * elemBytes));
  }
  const h = crypto.createHash('sha256');
  for (let i = 0; i < acc.count; i++) {
    const off = start + i * stride;
    h.update(part.bin.subarray(off, off + elemBytes));
  }
  return h.digest('hex');
}

function resolveMaterial(part, matIdx) {
  if (matIdx === undefined) return null;
  const mat = structuredClone(part.j.materials[matIdx]);
  const resolveTex = obj => {
    if (!obj || typeof obj !== 'object') return;
    for (const [k, v] of Object.entries(obj)) {
      if (!v || typeof v !== 'object') continue;
      if (/Texture$/.test(k) && Number.isInteger(v.index)) {
        const tex = part.j.textures[v.index];
        const img = tex.source !== undefined ? part.j.images[tex.source] : null;
        const imgHash = img?.bufferView !== undefined
          ? sha(part.bin.subarray(part.j.bufferViews[img.bufferView].byteOffset || 0, (part.j.bufferViews[img.bufferView].byteOffset || 0) + part.j.bufferViews[img.bufferView].byteLength))
          : img?.uri || null;
        v.resolved = {
          mimeType: img?.mimeType || null,
          imageHash: imgHash,
          sampler: tex.sampler !== undefined ? part.j.samplers[tex.sampler] : null,
        };
        delete v.index;
      } else {
        resolveTex(v);
      }
    }
  };
  resolveTex(mat);
  return mat;
}

export async function verifyGLBPartsEquivalence(orig, comp) {
  const origRoots = orig.j.scenes[orig.j.scene || 0].nodes;
  const compRoots = comp.j.scenes[comp.j.scene || 0].nodes;
  assert.equal(compRoots.length, origRoots.length, 'Scene root count mismatch');

  let checkedNodes = 0;
  let checkedPrimitives = 0;
  let checkedInstanced = 0;
  const visitedOrig = new Set();

  function compareNode(oi, ci, trail) {
    if (visitedOrig.has(oi)) return;
    visitedOrig.add(oi);
    checkedNodes++;
    const on = orig.j.nodes[oi];
    const cn = comp.j.nodes[ci];
    assert.equal(cn.name, on.name, `Node name mismatch at ${trail}`);
    assert.deepEqual(cn.extras, on.extras, `Node extras mismatch at ${trail}`);
    assert.deepEqual(cn.matrix, on.matrix, `Node matrix mismatch at ${trail}`);
    assert.deepEqual(cn.translation, on.translation, `Node translation mismatch at ${trail}`);
    assert.deepEqual(cn.rotation, on.rotation, `Node rotation mismatch at ${trail}`);
    assert.deepEqual(cn.scale, on.scale, `Node scale mismatch at ${trail}`);

    const oInst = on.extensions?.EXT_mesh_gpu_instancing?.attributes;
    const cInst = cn.extensions?.EXT_mesh_gpu_instancing?.attributes;
    assert.equal(Boolean(cInst), Boolean(oInst), `Instancing presence mismatch at ${trail}`);
    if (oInst) {
      checkedInstanced++;
      assert.deepEqual(Object.keys(cInst).sort(), Object.keys(oInst).sort());
      for (const k of Object.keys(oInst)) {
        assert.equal(accessorBytes(comp, cInst[k]), accessorBytes(orig, oInst[k]), `Instanced ${k} mismatch at ${trail}`);
      }
    }

    assert.equal(cn.mesh !== undefined, on.mesh !== undefined, `Mesh presence mismatch at ${trail}`);
    if (on.mesh !== undefined) {
      const om = orig.j.meshes[on.mesh];
      const cm = comp.j.meshes[cn.mesh];
      assert.equal(cm.name, om.name, `Mesh name mismatch at ${trail}`);
      assert.equal(cm.primitives.length, om.primitives.length, `Primitive count mismatch at ${trail}`);
      for (let pi = 0; pi < om.primitives.length; pi++) {
        checkedPrimitives++;
        const op = om.primitives[pi];
        const cp = cm.primitives[pi];
        assert.equal(cp.mode, op.mode, `Mode mismatch at ${trail}`);
        assert.deepEqual(Object.keys(cp.attributes).sort(), Object.keys(op.attributes).sort());
        for (const attr of Object.keys(op.attributes)) {
          assert.equal(accessorBytes(comp, cp.attributes[attr]), accessorBytes(orig, op.attributes[attr]), `Attr ${attr} mismatch at ${trail}`);
        }
        assert.equal(cp.indices !== undefined, op.indices !== undefined);
        if (op.indices !== undefined) {
          assert.equal(accessorBytes(comp, cp.indices), accessorBytes(orig, op.indices), `Indices mismatch at ${trail}`);
        }
        assert.deepEqual(resolveMaterial(comp, cp.material), resolveMaterial(orig, op.material), `Material mismatch at ${trail}`);
      }
    }

    const oc = on.children || [];
    const cc = cn.children || [];
    assert.equal(cc.length, oc.length, `Child count mismatch at ${trail}`);
    for (let k = 0; k < oc.length; k++) {
      compareNode(oc[k], cc[k], `${trail}/${on.name || oi}[${k}]`);
    }
  }

  for (let i = 0; i < origRoots.length; i++) {
    compareNode(origRoots[i], compRoots[i], `root[${i}]`);
  }

  return {
    passed: true,
    checkedNodes,
    checkedPrimitives,
    checkedInstanced,
    origBytes: orig.b ? orig.b.length : orig.bin.length,
    compBytes: comp.b ? comp.b.length : comp.bin.length,
    reductionPct:
      orig.b && comp.b ? Number(((1 - comp.b.length / orig.b.length) * 100).toFixed(2)) : 0,
  };
}

export async function verifyGLBEquivalence(origPath, compactPath) {
  const orig = await readGLB(origPath);
  const comp = await readGLB(compactPath);
  return verifyGLBPartsEquivalence(orig, comp);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const [origPath, compactPath, reportPath] = process.argv.slice(2);
  if (!origPath || !compactPath) {
    console.error('Usage: node verify-glb-equivalence.mjs <orig.glb[.gz]> <compact.glb> [report.json]');
    process.exit(2);
  }
  const result = await verifyGLBEquivalence(origPath, compactPath);
  if (reportPath) {
    await fs.mkdir(path.dirname(reportPath), {recursive: true});
    await fs.writeFile(reportPath, JSON.stringify(result, null, 2) + '\n');
  }
  console.log(JSON.stringify(result, null, 2));
}
