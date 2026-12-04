import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {indexScene} from '../源文件/r82-geometry.mjs';
import {probeBoxesR8211, auditWcGeometryR8211, allowedWcReferencesR8211, pointInsideMeshR8211} from '../源文件/validate-r8211.mjs';

const box = {id: 'BOX', type: 'box', bounds: [57, .04, -.8, 58, 2.1, .8]};
const circle = {id: 'TURN', type: 'circle', center: [66.6, .5], radius: .75, yRange: [.04, 2.1]};

test('WC probes reject malformed, nonfinite and reversed geometry instead of silently testing empty space', () => {
 const bad = [
  null, {}, {...box, type: 'polygon'}, {...box, bounds: undefined}, {...box, bounds: [1, 2, 3]},
  {...box, bounds: [57, .04, -.8, 56, 2.1, .8]},
  {...box, bounds: [57, .04, -.8, 57, 2.1, .8]},
  {...box, bounds: [57, 2.1, -.8, 58, .04, .8]},
  {...box, bounds: [57, .04, .8, 58, 2.1, -.8]},
  {...box, bounds: [NaN, .04, -.8, 58, 2.1, .8]},
  {...box, bounds: [57, .04, -.8, Infinity, 2.1, .8]},
  {...box, bounds: [null, .04, -.8, 58, 2.1, .8]},
  {...circle, center: undefined}, {...circle, center: [66.6]}, {...circle, center: [66.6, NaN]},
  {...circle, center: [66.6, null]}, {...circle, radius: 0}, {...circle, radius: -.75},
  {...circle, radius: NaN}, {...circle, radius: Infinity}, {...circle, radius: '0.75'},
  {...circle, yRange: [2.1, .04]}, {...circle, yRange: [.04, .04]}, {...circle, yRange: [null, 2.1]},
 ];
 for (const probe of bad) assert.throws(() => probeBoxesR8211(probe), /Invalid WC probe/, JSON.stringify(probe));
 for (const elevation of [NaN, Infinity, null, '12']) assert.throws(() => probeBoxesR8211(box, elevation), /Invalid WC probe/);
});

test('circle strip approximation covers the complete 1.5m circle and keeps floor elevation', () => {
 const elevation = 33.15, boxes = probeBoxesR8211(circle, elevation);
 assert.equal(boxes.length, 64);
 for (const b of boxes) {
  assert.ok(!b.isEmpty()); assert.ok(b.min.toArray().concat(b.max.toArray()).every(Number.isFinite));
  assert.ok(Math.abs(b.min.y - (elevation + .04)) < 1e-8);
  assert.ok(Math.abs(b.max.y - (elevation + 2.1)) < 1e-8);
 }
 for (let r = 0; r <= 10; r++) for (let n = 0; n < 128; n++) {
  const angle = n / 128 * Math.PI * 2, radius = .75 * r / 10 * (1 - 1e-12);
  const p = new T.Vector3(66.6 + Math.cos(angle) * radius, elevation + 1.05, .5 + Math.sin(angle) * radius);
  assert.ok(boxes.some(b => b.containsPoint(p)), `circle coverage radius ${r}, angle ${n}`);
 }
 const plain = probeBoxesR8211(box, elevation)[0];
 assert.deepEqual(plain.min.toArray(), [57, elevation + .04, -.8]);
 assert.deepEqual(plain.max.toArray(), [58, elevation + 2.1, .8]);
});

function sceneFixture({sourceAt = [58, .1, 0], fixtureAt = [61, .3, 0], inflateSourceBounds = false, probe} = {}) {
 const positions = new Float32Array([0,0,0,1,0,0,1,1,0,0,1,0,0,0,1,1,0,1,1,1,1,0,1,1]);
 const indices = new Uint16Array([0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,3,7,6,3,6,2,0,4,7,0,7,3,1,2,6,1,6,5]);
 const bin = Buffer.concat([Buffer.from(positions.buffer), Buffer.from(indices.buffer)]);
 const j = {
  scene: 0, scenes: [{nodes: [0]}],
  nodes: [
   {name: 'A2_1F', children: [1, 2]},
   {name: 'R8211_a2f1_PUBLIC_TOILETS', children: [3], extras: {r8211: true}},
   {name: 'Original wall actual triangles', mesh: 0, translation: sourceAt, extras: {category: 'walls'}},
   {name: 'R8211_M_TEST_FIXTURE', mesh: 1, translation: fixtureAt, scale: [.2, .3, .2], extras: {fixtureId: 'R8211_M_TEST_FIXTURE', room: 'M', category: 'furniture', r8211: true}},
  ],
  meshes: [{primitives: [{attributes: {POSITION: 0}, indices: 1}]}, {primitives: [{attributes: {POSITION: 2}, indices: 1}]}],
  accessors: [
   {bufferView: 0, componentType: 5126, type: 'VEC3', count: 8, min: [0, 0, 0], max: inflateSourceBounds ? [20, 20, 20] : [1, 1, 1]},
   {bufferView: 1, componentType: 5123, type: 'SCALAR', count: 36},
   {bufferView: 0, componentType: 5126, type: 'VEC3', count: 8, min: [0, 0, 0], max: [1, 1, 1]},
  ],
  bufferViews: [{buffer: 0, byteOffset: 0, byteLength: positions.byteLength}, {buffer: 0, byteOffset: positions.byteLength, byteLength: indices.byteLength}],
 };
 const coverage = 'PUBLIC_WC_LOCAL_GEOMETRY';
 const plans = [{id: 'a2f1', floor: 1, elevation: 0, publicToilets: {rootNode: 1, coverage, rooms: [{id:'M'}, {id:'F'}, {id:'A'}], probes: probe ? [probe] : [], entryDoors: [], professionalApproval: false, note: '待专业确认'}}];
 const study = {updatedFloors: [{id: 'a2f1', rootNode: 1, coverage}], publicRooms: 3, fixtureCapacityVerified: false, plumbingConnected: false, ventilationCalculated: false, fullFloorBfsVerified: false, photometryVerified: false, professionalApproval: false};
 return {whole: {j, bin}, plans, study};
}
function checks(f) { return auditWcGeometryR8211(f.whole, f.plans, f.study); }
function check(f, id) { const c = checks(f).find(c => c.id === id); assert.ok(c, `expected check ${id}`); return c; }

test('source triangle replay rejects a new fixture penetrating a retained source wall', () => {
 const f = sceneFixture({fixtureAt: [58.25, .3, .25]});
 const result = check(f, 'a2f1_SOURCE_TRIANGLE_COLLISIONS');
 assert.equal(result.pass, false); assert.equal(result.detail[0].name, 'Original wall actual triangles');
});

test('inflated merged source AABB cannot fabricate a WC fixture or clearance collision', () => {
 const f = sceneFixture({inflateSourceBounds: true, probe: {id: 'EMPTY_PROBE', type: 'box', bounds: [62, .2, .1, 62.5, 1, .6]}});
 assert.equal(check(f, 'a2f1_SOURCE_TRIANGLE_COLLISIONS').pass, true);
 assert.equal(check(f, 'a2f1_EMPTY_PROBE').pass, true);
});

test('clearance replay detects a contained source obstacle and an added fixture from actual scene geometry', () => {
 const source = sceneFixture({probe: {id: 'SOURCE_HIT', type: 'box', bounds: [57.9, .04, -.1, 59.1, 1.2, 1.1]}});
 const originalHit = check(source, 'a2f1_SOURCE_HIT');
 assert.equal(originalHit.pass, false); assert.ok(originalHit.detail.hits.some(h => h.node === 2));
 const added = sceneFixture({probe: {id: 'NEW_HIT', type: 'box', bounds: [60.9, .04, -.1, 61.3, 1, .3]}});
 const addedHit = check(added, 'a2f1_NEW_HIT');
 assert.equal(addedHit.pass, false); assert.ok(addedHit.detail.hits.some(h => h.node === 3));
});

test('protected service passage rejects added geometry independently of the floor probes', () => {
 const f = sceneFixture({fixtureAt: [61, .3, -1.4]});
 const result = check(f, 'a2f1_RETAINED_CORE_PASSAGE_1_55M_AND_LOBBY');
 assert.equal(result.pass, false); assert.ok(result.detail.some(h => h.node === 3));
});


function sourceReferenceFixture() {
 const j = {scene: 0, scenes: [{nodes: [0]}], nodes: [{name: 'Building', children: []}]}, plans = [], tracked = [];
 function add(parent, node) { const id = j.nodes.push(node) - 1; (j.nodes[parent].children ||= []).push(id); return id; }
 for (const [tower, floor] of [['A2', 1], ['A2', 2], ['A2', 22], ['A1', 1]]) {
  const name = `${tower}_${floor}F`, root = add(0, {name, children: []});
  plans.push({id: `${tower.toLowerCase()}f${floor}`, tower, floor, rootName: name});
  for (const room of ['MALE_WC', 'FEMALE_WC', 'ACCESSIBLE_WC']) {
   const reserve = add(root, {name: `${name}_${room}`, extras: {name: room, category: 'core'}, children: []});
   const door = add(reserve, {name: `${room} service door`, extras: {door: {open: -Math.PI / 2, closed: 0}}});
   const sign = add(reserve, {name: `${room} reserve label`, extras: {coreSign: true}});
   tracked.push({tower, floor, room, reserve, door, sign});
  }
  for (const kind of ['M', 'F', 'A']) {
   const legacy = add(root, {name: `Existing ${kind} WC infill`}); tracked.push({tower, floor, legacy, kind});
  }
  add(root, {name: 'Unrelated lift door', extras: {door: {open: 1, closed: 0}}});
  add(root, {name: 'Unrelated core sign', extras: {coreSign: true}});
  add(root, {name: 'Existing M WC infill_shadow'});
 }
 return {source: {j}, plans, tracked};
}

test('allowed removals come only from source WC reserves and exact legacy infill names', () => {
 const f = sourceReferenceFixture(), original = JSON.stringify(f.source), rows = allowedWcReferencesR8211(f.source, f.plans);
 const expected = f.tracked.filter(v => v.tower === 'A2' && [1,2].includes(v.floor) && (v.floor === 1 || v.room !== 'ACCESSIBLE_WC' && v.kind !== 'A')).flatMap(v => v.legacy === undefined ? [v.door, v.sign] : [v.legacy]);
 assert.equal(rows.length, 15); assert.deepEqual(rows.map(v => v.oldNode).sort((a,b) => a-b), expected.sort((a,b) => a-b));
 assert.ok(rows.every(v => ['a2f1', 'a2f2'].includes(v.floorId)));
 assert.equal(JSON.stringify(f.source), original, 'derivation must not mutate source');
});

test('ambiguous source WC reserves or multiple entrance pivots fail closed', () => {
 for (const kind of ['reserve', 'door']) {
  const f = sourceReferenceFixture(), row = f.tracked.find(v => v.floor === 1 && v.room === 'MALE_WC');
  if (kind === 'door') { const id = f.source.j.nodes.push({name: 'Ambiguous second entrance', extras: {door: {}}}) - 1; f.source.j.nodes[row.reserve].children.push(id); }
  else { const id = f.source.j.nodes.push({name: 'Ambiguous second reserve', extras: {name: 'MALE_WC', category: 'core'}}) - 1; f.source.j.nodes[1].children.push(id); }
  assert.throws(() => allowedWcReferencesR8211(f.source, f.plans), /Ambiguous immutable WC/);
 }
});


test('solid-angle containment follows closed mesh orientation and mirrored world placement', () => {
 const normal = sceneFixture().whole;
 assert.equal(pointInsideMeshR8211(normal, 2, indexScene(normal.j), new T.Vector3(58.5, .6, .5)), true);
 assert.equal(pointInsideMeshR8211(normal, 2, indexScene(normal.j), new T.Vector3(60, .6, .5)), false);
 const reversed = sceneFixture().whole, offset = reversed.j.bufferViews[1].byteOffset;
 for (let n = 0; n < 36; n += 3) { const a = reversed.bin.readUInt16LE(offset + n * 2), b = reversed.bin.readUInt16LE(offset + (n + 1) * 2); reversed.bin.writeUInt16LE(b, offset + n * 2); reversed.bin.writeUInt16LE(a, offset + (n + 1) * 2); }
 assert.equal(pointInsideMeshR8211(reversed, 2, indexScene(reversed.j), new T.Vector3(58.5, .6, .5)), true);
 const mirrored = sceneFixture().whole; mirrored.j.nodes[2].scale = [-1, 1, 1];
 assert.equal(pointInsideMeshR8211(mirrored, 2, indexScene(mirrored.j), new T.Vector3(57.5, .6, .5)), true);
 assert.equal(pointInsideMeshR8211(mirrored, 2, indexScene(mirrored.j), new T.Vector3(58.5, .6, .5)), false);
});
