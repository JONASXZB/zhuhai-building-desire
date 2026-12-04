import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {gzipSync, gunzipSync} from 'node:zlib';

const sha256 = buf => crypto.createHash('sha256').update(buf).digest('hex');

/** Read a binary glTF (.glb or .glb.gz) into parsed JSON, BIN buffer, and raw bytes. */
export async function readGLB(filePath) {
  const rawFile = await fs.readFile(filePath);
  const b = filePath.endsWith('.gz') ? gunzipSync(rawFile) : rawFile;
  if (b.toString('ascii', 0, 4) !== 'glTF' || b.readUInt32LE(4) !== 2 || b.readUInt32LE(8) !== b.length) {
    throw new Error(`Invalid GLB: ${filePath}`);
  }
  const jsonLen = b.readUInt32LE(12);
  const j = JSON.parse(b.toString('utf8', 20, 20 + jsonLen));
  const binOff = 20 + jsonLen;
  const binLen = b.readUInt32LE(binOff);
  const bin = b.subarray(binOff + 8, binOff + 8 + binLen);
  return {j, bin, b};
}

/** Write glTF JSON + BIN buffer into a 4-byte-aligned GLB file (and optional .gz). */
export async function writeGLB(filePath, j, bin, {gzip = false} = {}) {
  const outJson = {...j, buffers: [{byteLength: bin.length}]};
  const rawJson = Buffer.from(JSON.stringify(outJson));
  const jsonPad = Buffer.alloc((4 - (rawJson.length % 4)) % 4, 0x20);
  const binPad = Buffer.alloc((4 - (bin.length % 4)) % 4, 0x00);
  const jsonChunkLen = rawJson.length + jsonPad.length;
  const binChunkLen = bin.length + binPad.length;
  const totalLen = 12 + 8 + jsonChunkLen + 8 + binChunkLen;

  const head = Buffer.alloc(12);
  head.write('glTF', 0);
  head.writeUInt32LE(2, 4);
  head.writeUInt32LE(totalLen, 8);

  const jsonHeader = Buffer.alloc(8);
  jsonHeader.writeUInt32LE(jsonChunkLen, 0);
  jsonHeader.writeUInt32LE(0x4e4f534a, 4);

  const binHeader = Buffer.alloc(8);
  binHeader.writeUInt32LE(binChunkLen, 0);
  binHeader.writeUInt32LE(0x004e4942, 4);

  const glb = Buffer.concat([head, jsonHeader, rawJson, jsonPad, binHeader, bin, binPad]);
  await fs.mkdir(path.dirname(filePath), {recursive: true});
  await fs.writeFile(filePath, gzip ? gzipSync(glb, {level: 6}) : glb);
  return glb;
}

function collectTextureIndices(obj, outSet) {
  if (!obj || typeof obj !== 'object') return;
  for (const [key, val] of Object.entries(obj)) {
    if (!val || typeof val !== 'object') continue;
    if (/Texture$/.test(key) && Number.isInteger(val.index)) {
      outSet.add(val.index);
    } else {
      collectTextureIndices(val, outSet);
    }
  }
}

function remapTextureIndices(obj, texMap) {
  if (!obj || typeof obj !== 'object') return;
  for (const [key, val] of Object.entries(obj)) {
    if (!val || typeof val !== 'object') continue;
    if (/Texture$/.test(key) && Number.isInteger(val.index)) {
      val.index = texMap.get(val.index);
    } else {
      remapTextureIndices(val, texMap);
    }
  }
}

/** Sort object keys recursively for deterministic content-addressed deduplication. */
function canonicalJson(val) {
  if (Array.isArray(val)) return '[' + val.map(canonicalJson).join(',') + ']';
  if (val && typeof val === 'object') {
    const keys = Object.keys(val).sort();
    return '{' + keys.map(k => JSON.stringify(k) + ':' + canonicalJson(val[k])).join(',') + '}';
  }
  return JSON.stringify(val);
}

/**
 * Losslessly prune unreachable glTF resources and deduplicate identical
 * bufferViews, accessors, images, samplers, textures, materials, and meshes.
 * Active scene graph nodes, names, transforms, and extras remain 1:1 intact.
 */
export function compactGLB(part, {deduplicate = true, roots = null} = {}) {
  const src = part.j;
  const activeScene = src.scenes?.[src.scene || 0] || {nodes: []};
  const rootNodes = roots || activeScene.nodes || [];

  const sets = {
    nodes: new Set(),
    meshes: new Set(),
    accessors: new Set(),
    bufferViews: new Set(),
    materials: new Set(),
    textures: new Set(),
    images: new Set(),
    samplers: new Set(),
  };

  const visit = idx => {
    if (sets.nodes.has(idx)) return;
    sets.nodes.add(idx);
    const node = src.nodes[idx];
    if (node.mesh !== undefined) sets.meshes.add(node.mesh);
    const instAttrs = node.extensions?.EXT_mesh_gpu_instancing?.attributes;
    if (instAttrs) {
      for (const accIdx of Object.values(instAttrs)) {
        if (Number.isInteger(accIdx)) sets.accessors.add(accIdx);
      }
    }
    for (const child of node.children || []) visit(child);
  };
  for (const r of rootNodes) visit(r);

  for (const mi of sets.meshes) {
    for (const prim of src.meshes[mi].primitives || []) {
      for (const accIdx of Object.values(prim.attributes || {})) sets.accessors.add(accIdx);
      if (prim.indices !== undefined) sets.accessors.add(prim.indices);
      if (prim.material !== undefined) sets.materials.add(prim.material);
      for (const target of prim.targets || []) {
        for (const accIdx of Object.values(target)) sets.accessors.add(accIdx);
      }
    }
  }

  for (const matIdx of sets.materials) {
    collectTextureIndices(src.materials[matIdx], sets.textures);
  }
  for (const texIdx of sets.textures) {
    const tex = src.textures[texIdx];
    if (tex.source !== undefined) sets.images.add(tex.source);
    if (tex.sampler !== undefined) sets.samplers.add(tex.sampler);
  }
  for (const imgIdx of sets.images) {
    const img = src.images[imgIdx];
    if (img.bufferView !== undefined) sets.bufferViews.add(img.bufferView);
  }
  for (const accIdx of sets.accessors) {
    const acc = src.accessors[accIdx];
    if (acc.bufferView !== undefined) sets.bufferViews.add(acc.bufferView);
    if (acc.sparse) {
      sets.bufferViews.add(acc.sparse.indices.bufferView);
      sets.bufferViews.add(acc.sparse.values.bufferView);
    }
  }

  // 1. BufferViews (deduplicate by exact byte contents + stride + target)
  const bvMap = new Map();
  const newBufferViews = [];
  const binChunks = [];
  let binOffset = 0;
  const bvDedupSeen = new Map();

  for (const oldIdx of [...sets.bufferViews].sort((a, b) => a - b)) {
    const orig = src.bufferViews[oldIdx];
    const start = orig.byteOffset || 0;
    const slice = part.bin.subarray(start, start + orig.byteLength);
    const key = deduplicate
      ? `${sha256(slice)}:${orig.byteStride ?? ''}:${orig.target ?? ''}:${orig.name ?? ''}`
      : String(oldIdx);

    if (deduplicate && bvDedupSeen.has(key)) {
      bvMap.set(oldIdx, bvDedupSeen.get(key));
      continue;
    }
    const cloned = structuredClone(orig);
    cloned.buffer = 0;
    cloned.byteOffset = binOffset;
    const padLen = (4 - (slice.length % 4)) % 4;
    binChunks.push(slice);
    if (padLen) binChunks.push(Buffer.alloc(padLen));
    binOffset += slice.length + padLen;

    const newIdx = newBufferViews.length;
    newBufferViews.push(cloned);
    bvMap.set(oldIdx, newIdx);
    if (deduplicate) bvDedupSeen.set(key, newIdx);
  }

  // 2. Accessors
  const accMap = new Map();
  const newAccessors = [];
  const accDedupSeen = new Map();
  for (const oldIdx of [...sets.accessors].sort((a, b) => a - b)) {
    const cloned = structuredClone(src.accessors[oldIdx]);
    if (cloned.bufferView !== undefined) cloned.bufferView = bvMap.get(cloned.bufferView);
    if (cloned.sparse) {
      cloned.sparse.indices.bufferView = bvMap.get(cloned.sparse.indices.bufferView);
      cloned.sparse.values.bufferView = bvMap.get(cloned.sparse.values.bufferView);
    }
    const key = deduplicate ? canonicalJson(cloned) : String(oldIdx);
    if (deduplicate && accDedupSeen.has(key)) {
      accMap.set(oldIdx, accDedupSeen.get(key));
      continue;
    }
    const newIdx = newAccessors.length;
    newAccessors.push(cloned);
    accMap.set(oldIdx, newIdx);
    if (deduplicate) accDedupSeen.set(key, newIdx);
  }

  // 3. Images, Samplers, Textures
  const imgMap = new Map();
  const newImages = [];
  const imgDedupSeen = new Map();
  for (const oldIdx of [...sets.images].sort((a, b) => a - b)) {
    const cloned = structuredClone(src.images[oldIdx]);
    if (cloned.bufferView !== undefined) cloned.bufferView = bvMap.get(cloned.bufferView);
    const key = deduplicate ? canonicalJson(cloned) : String(oldIdx);
    if (deduplicate && imgDedupSeen.has(key)) {
      imgMap.set(oldIdx, imgDedupSeen.get(key));
      continue;
    }
    const newIdx = newImages.length;
    newImages.push(cloned);
    imgMap.set(oldIdx, newIdx);
    if (deduplicate) imgDedupSeen.set(key, newIdx);
  }

  const samplerMap = new Map();
  const newSamplers = [];
  const samplerDedupSeen = new Map();
  for (const oldIdx of [...sets.samplers].sort((a, b) => a - b)) {
    const cloned = structuredClone(src.samplers[oldIdx]);
    const key = deduplicate ? canonicalJson(cloned) : String(oldIdx);
    if (deduplicate && samplerDedupSeen.has(key)) {
      samplerMap.set(oldIdx, samplerDedupSeen.get(key));
      continue;
    }
    const newIdx = newSamplers.length;
    newSamplers.push(cloned);
    samplerMap.set(oldIdx, newIdx);
    if (deduplicate) samplerDedupSeen.set(key, newIdx);
  }

  const texMap = new Map();
  const newTextures = [];
  const texDedupSeen = new Map();
  for (const oldIdx of [...sets.textures].sort((a, b) => a - b)) {
    const cloned = structuredClone(src.textures[oldIdx]);
    if (cloned.source !== undefined) cloned.source = imgMap.get(cloned.source);
    if (cloned.sampler !== undefined) cloned.sampler = samplerMap.get(cloned.sampler);
    const key = deduplicate ? canonicalJson(cloned) : String(oldIdx);
    if (deduplicate && texDedupSeen.has(key)) {
      texMap.set(oldIdx, texDedupSeen.get(key));
      continue;
    }
    const newIdx = newTextures.length;
    newTextures.push(cloned);
    texMap.set(oldIdx, newIdx);
    if (deduplicate) texDedupSeen.set(key, newIdx);
  }

  // 4. Materials
  const matMap = new Map();
  const newMaterials = [];
  const matDedupSeen = new Map();
  for (const oldIdx of [...sets.materials].sort((a, b) => a - b)) {
    const cloned = structuredClone(src.materials[oldIdx]);
    remapTextureIndices(cloned, texMap);
    const key = deduplicate ? canonicalJson(cloned) : String(oldIdx);
    if (deduplicate && matDedupSeen.has(key)) {
      matMap.set(oldIdx, matDedupSeen.get(key));
      continue;
    }
    const newIdx = newMaterials.length;
    newMaterials.push(cloned);
    matMap.set(oldIdx, newIdx);
    if (deduplicate) matDedupSeen.set(key, newIdx);
  }

  // 5. Meshes
  const meshMap = new Map();
  const newMeshes = [];
  const meshDedupSeen = new Map();
  for (const oldIdx of [...sets.meshes].sort((a, b) => a - b)) {
    const cloned = structuredClone(src.meshes[oldIdx]);
    for (const prim of cloned.primitives || []) {
      for (const attr of Object.keys(prim.attributes || {})) {
        prim.attributes[attr] = accMap.get(prim.attributes[attr]);
      }
      if (prim.indices !== undefined) prim.indices = accMap.get(prim.indices);
      if (prim.material !== undefined) prim.material = matMap.get(prim.material);
      for (const target of prim.targets || []) {
        for (const attr of Object.keys(target)) target[attr] = accMap.get(target[attr]);
      }
    }
    const key = deduplicate ? canonicalJson(cloned) : String(oldIdx);
    if (deduplicate && meshDedupSeen.has(key)) {
      meshMap.set(oldIdx, meshDedupSeen.get(key));
      continue;
    }
    const newIdx = newMeshes.length;
    newMeshes.push(cloned);
    meshMap.set(oldIdx, newIdx);
    if (deduplicate) meshDedupSeen.set(key, newIdx);
  }

  // 6. Nodes (always preserved 1:1 in active scene graph)
  const nodeIds = [...sets.nodes].sort((a, b) => a - b);
  const nodeMap = new Map(nodeIds.map((oldIdx, newIdx) => [oldIdx, newIdx]));
  const newNodes = nodeIds.map(oldIdx => {
    const cloned = structuredClone(src.nodes[oldIdx]);
    if (cloned.children) cloned.children = cloned.children.map(c => nodeMap.get(c));
    if (cloned.mesh !== undefined) cloned.mesh = meshMap.get(cloned.mesh);
    const instAttrs = cloned.extensions?.EXT_mesh_gpu_instancing?.attributes;
    if (instAttrs) {
      for (const k of Object.keys(instAttrs)) {
        if (Number.isInteger(instAttrs[k])) instAttrs[k] = accMap.get(instAttrs[k]);
      }
    }
    return cloned;
  });

  const outJson = {
    asset: {
      ...structuredClone(src.asset || {version: '2.0'}),
      extras: {
        ...(src.asset?.extras || {}),
        compactedActiveScene: true,
        deduplicated: deduplicate,
      },
    },
    scene: 0,
    scenes: [{
      ...(activeScene.name ? {name: activeScene.name} : {}),
      nodes: rootNodes.map(r => nodeMap.get(r)),
    }],
    buffers: [{byteLength: binOffset}],
    nodes: newNodes,
    meshes: newMeshes,
    accessors: newAccessors,
    bufferViews: newBufferViews,
  };
  if (newMaterials.length) outJson.materials = newMaterials;
  if (newTextures.length) outJson.textures = newTextures;
  if (newImages.length) outJson.images = newImages;
  if (newSamplers.length) outJson.samplers = newSamplers;
  if (src.extensionsUsed) outJson.extensionsUsed = structuredClone(src.extensionsUsed);
  if (src.extensionsRequired) outJson.extensionsRequired = structuredClone(src.extensionsRequired);

  const outBin = Buffer.concat(binChunks);
  const stats = {
    deduplicate,
    before: {
      nodes: src.nodes?.length || 0,
      meshes: src.meshes?.length || 0,
      accessors: src.accessors?.length || 0,
      bufferViews: src.bufferViews?.length || 0,
      materials: src.materials?.length || 0,
      textures: src.textures?.length || 0,
      images: src.images?.length || 0,
      binBytes: part.bin.length,
    },
    after: {
      nodes: newNodes.length,
      meshes: newMeshes.length,
      accessors: newAccessors.length,
      bufferViews: newBufferViews.length,
      materials: newMaterials.length,
      textures: newTextures.length,
      images: newImages.length,
      binBytes: outBin.length,
    },
  };
  return {j: outJson, bin: outBin, stats};
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const args = process.argv.slice(2);
  const input = args[0];
  const output = args[1];
  if (!input || !output) {
    console.error('Usage: node glb-compact.mjs <input.glb[.gz]> <output.glb> [--gz <output.glb.gz>] [--no-dedup]');
    process.exit(2);
  }
  const gzIdx = args.indexOf('--gz');
  const gzOut = gzIdx >= 0 ? args[gzIdx + 1] : null;
  const deduplicate = !args.includes('--no-dedup');

  const part = await readGLB(input);
  const compacted = compactGLB(part, {deduplicate});
  const glbBytes = await writeGLB(output, compacted.j, compacted.bin);
  if (gzOut) {
    await fs.mkdir(path.dirname(gzOut), {recursive: true});
    await fs.writeFile(gzOut, gzipSync(glbBytes, {level: 6}));
  }
  console.log(JSON.stringify({
    inputBytes: part.b.length,
    outputBytes: glbBytes.length,
    reductionPct: Number(((1 - glbBytes.length / part.b.length) * 100).toFixed(2)),
    outputSHA256: sha256(glbBytes),
    ...compacted.stats,
  }, null, 2));
}
