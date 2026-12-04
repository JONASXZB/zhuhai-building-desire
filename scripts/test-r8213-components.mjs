import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import fs from 'node:fs';
import {algorithmicRelief, orbitSculpture, lobbyRelief, artBoundsR8213, R8213_PROFESSIONAL_NOTE} from '../源文件/r8213-art-components.mjs';

const near = (a, b, tolerance = 1e-5) => assert.ok(Math.abs(a-b) <= tolerance, `${a} != ${b}`);
function meshes(g) { const result = []; g.traverse(o => {if (o.isMesh) result.push(o);}); return result; }
function vertexBounds(g) {
 g.updateMatrixWorld(true); const points = [], rootInverse = g.matrixWorld.clone().invert();
 for (const o of meshes(g)) {
  const a = o.geometry.getAttribute('position'), m = rootInverse.clone().multiply(o.matrixWorld);
  for (let k = 0; k < a.count; k++) points.push(new T.Vector3().fromBufferAttribute(a, k).applyMatrix4(m));
 }
 const b = new T.Box3().setFromPoints(points);
 return [b.min.x, b.min.y, b.min.z, b.max.x, b.max.y, b.max.z];
}
function checkActualBounds(g) {
 const a = artBoundsR8213(g), b = vertexBounds(g);
 a.forEach((v, i) => near(v, b[i])); assert.deepEqual(g.userData.bounds, a);
 for (const [key, i] of [['width', 0], ['height', 1], ['depth', 2]]) near(g.userData.dimensions[key], b[i+3]-b[i]);
}
function checkGeometry(g) {
 assert.ok(meshes(g).length <= 20);
 for (const o of meshes(g)) {
  const p = o.geometry.getAttribute('position'); assert.ok(p.count >= 24);
  assert.ok(Array.from(p.array).every(Number.isFinite));
  assert.ok(o.geometry.index?.count >= 36);
  const b = new T.Box3().setFromBufferAttribute(p), size = b.getSize(new T.Vector3());
  assert.ok(size.x > 0 && size.y > 0 && size.z > 0, 'every mesh has actual three-dimensional geometry');
 }
 checkActualBounds(g);
}

test('eight framed reliefs use actual raised contour geometry in the declared XY envelope', () => {
 const signatures = new Set();
 for (let variant = 0; variant < 8; variant++) {
  const g = algorithmicRelief({variant}); checkGeometry(g);
  const b = artBoundsR8213(g); near(b[0], -.8); near(b[3], .8); near(b[1], -.45); near(b[4], .45);
  assert.ok(b[2] >= -.025 && b[5] <= .045);
  near((b[1]+b[4])/2, 0); assert.deepEqual(g.userData.frontDirection, [0, 0, 1]);
  const strands = meshes(g).filter(o => o.name.startsWith('ART_CONTOUR_STRANDS_'));
  assert.equal(strands.length, 3); assert.equal(g.userData.contourStrands, 7);
  assert.ok(strands.every(o => new T.Box3().setFromObject(o).min.z > 0));
  signatures.add(strands.map(o => Array.from(o.geometry.getAttribute('position').array).join(',')).join('|'));
  assert.equal(meshes(g).filter(o => o.name.startsWith('ART_FRAME_')).length, 4);
  assert.ok(g.getObjectByName('ART_MINERAL_GROUND').material.roughness > .8);
 }
 assert.equal(signatures.size, 8, 'each executive office receives a distinct contour composition');
});

test('lobby edition reuses the same sculptural series at 2.3m by 1.2m', () => {
 const lobby = lobbyRelief(), office = algorithmicRelief({variant: 6}); checkGeometry(lobby);
 near(lobby.userData.dimensions.width, 2.3); near(lobby.userData.dimensions.height, 1.2);
 assert.equal(lobby.userData.lobbyEdition, true);
 const a = meshes(lobby), b = meshes(office);
 a.forEach((o, i) => {assert.equal(o.geometry, b[i].geometry); assert.equal(o.material, b[i].material);});
});

test('dual orbit sculptures have a grounded base and fit the desktop envelope for every variant', () => {
 const signatures = new Set();
 for (let variant = 0; variant < 8; variant++) {
  const g = orbitSculpture({variant}); checkGeometry(g);
  const b = artBoundsR8213(g);
  near(b[1], 0); assert.ok(b[3]-b[0] <= .42); assert.ok(b[5]-b[2] <= .32); assert.ok(b[4] <= .52);
  assert.ok(b[4] >= .43, 'the sculpture contains upright physical rings');
  for (const id of ['ART_ORBIT_OUTER', 'ART_ORBIT_INNER']) {
   const ring = g.getObjectByName(id); assert.equal(ring.geometry.type, 'TorusGeometry');
   assert.ok(ring.geometry.index.count >= 64*6*6);
  }
  const plinth = new T.Box3().setFromObject(g.getObjectByName('ART_ORBIT_PLINTH'));
  near(plinth.min.y, 0); near(plinth.max.y, .028);
  const stem = new T.Box3().setFromObject(g.getObjectByName('ART_ORBIT_STEM'));
  assert.ok(stem.intersectsBox(plinth));
  const outer = g.getObjectByName('ART_ORBIT_OUTER'), p = outer.geometry.getAttribute('position'), index = outer.geometry.index;
  const vertex = k => new T.Vector3().fromBufferAttribute(p, index.getX(k)).applyMatrix4(outer.matrixWorld);
  let ringContact = false;
  for (let k = 0; k < index.count; k += 3) {
   if (stem.intersectsTriangle(new T.Triangle(vertex(k), vertex(k+1), vertex(k+2)))) {ringContact = true; break;}
  }
  assert.ok(ringContact, 'the plinth support meets the tilted ring real triangles');
  signatures.add(meshes(g).map(o => [...o.position, ...o.rotation.toArray(), ...o.scale].join(',')).join('|'));
 }
 assert.equal(signatures.size, 8);
 const normal = orbitSculpture(), half = orbitSculpture({scale: .5});
 artBoundsR8213(normal).forEach((v, i) => near(artBoundsR8213(half)[i], v*.5));
});

test('art bounds remain local after installation translation, rotation and scale', () => {
 for (const g of [algorithmicRelief(), orbitSculpture(), lobbyRelief()]) {
  const expected = artBoundsR8213(g), parent = new T.Group(); parent.position.set(-6, 9, 13); parent.rotation.y = -.7; parent.add(g);
  g.position.set(2, 1.3, -4); g.rotation.set(.1, Math.PI/2, -.2); g.scale.set(1.2, .9, 1.1);
  assert.deepEqual(artBoundsR8213(g), expected); checkActualBounds(g);
 }
});

test('repeat instances share geometry and materials with a small mesh and vertex budget', () => {
 const make = [() => algorithmicRelief({variant: 3}), () => orbitSculpture({variant: 3}), lobbyRelief];
 for (const create of make) {
  const a = meshes(create()), b = meshes(create()); assert.equal(a.length, b.length);
  a.forEach((o, i) => {assert.equal(o.geometry, b[i].geometry); assert.equal(o.material, b[i].material);});
  assert.ok(a.reduce((n, o) => n+o.geometry.getAttribute('position').count, 0) < 4000);
 }
 const all = [...meshes(algorithmicRelief()), ...meshes(orbitSculpture()), ...meshes(lobbyRelief())];
 assert.ok(new Set(all.map(o => o.material)).size <= 4);
});

test('artwork metadata, passive materials and source retain furniture and professional review limits', () => {
 assert.match(R8213_PROFESSIONAL_NOTE, /待结构\/消防\/电梯专业确认/); assert.match(R8213_PROFESSIONAL_NOTE, /安装\/照明待专业确认/);
 for (const g of [algorithmicRelief(), orbitSculpture(), lobbyRelief()]) {
  assert.equal(typeof g.userData.titleCN, 'string'); assert.equal(typeof g.userData.variant, 'number');
  g.traverse(o => {
   assert.ok(!o.isLight); assert.equal(o.animations.length, 0); assert.equal(o.userData.r8213, true);
   assert.equal(o.userData.category, 'furniture'); assert.ok(['parametric-relief', 'orbit-sculpture'].includes(o.userData.role));
   assert.equal(o.userData.artwork, true); assert.equal(o.userData.fixedWorkstations, 0); assert.equal(o.userData.professionalApproval, false);
   assert.match(o.userData.note, /安装\/照明待专业确认/);
   if (o.isMesh) {
    assert.equal(o.material.map, null); assert.equal(o.material.emissive.getHex(), 0);
    assert.ok(o.material.color.b <= o.material.color.r + .12, 'warm neutral, champagne and restrained celadon palette');
   }
  });
 }
 const source = fs.readFileSync(new URL('../源文件/r8213-art-components.mjs', import.meta.url), 'utf8');
 assert.doesNotMatch(source, /TextureLoader|ImageLoader|PointLight|requestAnimationFrame|setInterval|AnimationMixer|https?:\/\//);
 assert.throws(() => algorithmicRelief({variant: NaN}), /Invalid/);
 assert.throws(() => algorithmicRelief({width: 0}), /Invalid/);
 assert.throws(() => algorithmicRelief({height: Infinity}), /Invalid/);
 assert.throws(() => orbitSculpture({scale: 0}), /Invalid/);
});
