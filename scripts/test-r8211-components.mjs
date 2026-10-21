import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {wcAssemblyR8211, R8211_PROFESSIONAL_NOTE} from '../源文件/r8211-wc-components.mjs';

const close = (a, b, message) => assert.ok(Math.abs(a - b) < 1e-5, `${message}: ${a} != ${b}`);
function openAll(a) {
 a.group.traverse(o => {
  if (o.userData.liftDoor) o.position.x = o.userData.liftDoor.openX;
  if (o.userData.door) o.rotation.y = o.userData.door.open;
 });
 a.group.updateMatrixWorld(true);
}
function meshBounds(a) {
 const results = [];
 a.group.traverse(o => { if (o.isMesh) results.push({node: o, box: new T.Box3().setFromObject(o)}); });
 return results;
}
function overlap(a, b, tolerance = .00002) {
 return a.min.x < b.max.x - tolerance && a.max.x > b.min.x + tolerance && a.min.y < b.max.y - tolerance && a.max.y > b.min.y + tolerance && a.min.z < b.max.z - tolerance && a.max.z > b.min.z + tolerance;
}
function hitProbe(box, p) {
 if (p.type === 'box') return overlap(box, new T.Box3(new T.Vector3(...p.bounds.slice(0, 3)), new T.Vector3(...p.bounds.slice(3))));
 if (box.min.y >= p.yRange[1] - 1e-5 || box.max.y <= p.yRange[0] + 1e-5) return false;
 const dx = Math.max(box.min.x - p.center[0], 0, p.center[0] - box.max.x);
 const dz = Math.max(box.min.z - p.center[1], 0, p.center[1] - box.max.z);
 return dx * dx + dz * dz < (p.radius - .00002) ** 2;
}

test('A2 standard WC provides exactly the declared fixtures without a compliance claim', () => {
 const a = wcAssemblyR8211();
 assert.deepEqual(a.rooms.map(r => r.id), ['M', 'F', 'A']);
 for (const r of a.rooms) {
  assert.equal(a.fixtures.filter(f => f.room === r.id && f.role === 'toilet').length, r.counts.toilets);
  assert.equal(a.fixtures.filter(f => f.room === r.id && f.role === 'urinal').length, r.counts.urinals);
  assert.equal(a.fixtures.filter(f => f.room === r.id && f.role === 'basin').length, r.counts.basins);
  assert.equal(r.engineeringApproval, false);
 }
 assert.equal(a.fixtures.filter(f => f.role === 'lighting').length, 3);
 assert.match(R8211_PROFESSIONAL_NOTE, /待.*专业确认/);
 assert.equal(a.group.userData.engineeringApproval, false);
 assert.match(a.notes.join(''), /未连接或计算机电系统/);
});

test('non-1F mode omits the entire independent accessible fitout and its doors', () => {
 const a = wcAssemblyR8211({includeAccessible: false});
 assert.deepEqual(a.rooms.map(r => r.id), ['M', 'F']);
 for (const list of [a.fixtures, a.probes, a.entryDoors]) assert.ok(list.every(v => v.room !== 'A'));
 a.group.traverse(o => assert.notEqual(o.userData.room, 'A'));
 assert.equal(a.fixtures.filter(f => f.role === 'toilet').length, 3);
 assert.equal(a.entryDoors.length, 2);
 assert.match(a.notes.join(''), /本次仅1F/);
});

test('metadata identifies every physical mesh and uses shared primitive resources', () => {
 const a = wcAssemblyR8211(), ids = new Set(a.fixtures.map(f => f.id)), geometries = new Set(), materials = new Set();
 assert.equal(ids.size, a.fixtures.length);
 let meshes = 0;
 a.group.traverse(o => {
  if (!o.isMesh) return;
  meshes++; geometries.add(o.geometry); materials.add(o.material);
  assert.ok(ids.has(o.userData.fixtureId)); assert.equal(o.userData.r8211, true);
  assert.equal(o.userData.engineeringApproval, false);
  assert.ok(o.geometry.getAttribute('position').count > 0);
 });
 assert.ok(meshes > 150 && meshes < 280, `${meshes} meshes`);
 assert.ok(geometries.size <= 4, `${geometries.size} shared geometries`);
 assert.ok(materials.size <= 15);
 for (const f of a.fixtures) {
  assert.ok(f.bounds.every(Number.isFinite));
  assert.ok(f.bounds[0] < f.bounds[3] && f.bounds[1] < f.bounds[4] && f.bounds[2] < f.bounds[5]);
  const g = a.group.getObjectByName(f.id); assert.equal(g.userData.fixtureId, f.id);
  if (f.role === 'lighting') assert.equal(g.userData.category, 'lighting');
 }
});

test('entry sliders retain 1m openings and never occupy the protected service corridor', () => {
 const a = wcAssemblyR8211();
 for (const d of a.entryDoors) {
  close(d.opening[2] - d.opening[0], 1, `${d.id} opening width`);
  assert.equal(d.leafIds.length, 2);
  const leaves = d.leafIds.map(id => a.group.getObjectByName(id));
  for (const leaf of leaves) {
   assert.equal(leaf.userData.wcDoor, true);
   close(Math.abs(leaf.userData.liftDoor.openX - leaf.userData.liftDoor.closedX), .5, 'panel travel');
   for (const x of [leaf.userData.liftDoor.closedX, leaf.userData.liftDoor.openX]) {
    leaf.position.x = x; const b = new T.Box3().setFromObject(leaf);
    assert.ok(b.min.z > -1.10, `${leaf.name} remains outside 1.55m passage`);
    assert.ok(b.max.z < -1.025, `${leaf.name} slides in front of existing wall face`);
   }
  }
 }
});

test('toilets, basins, dividers and accessories stay inside original reserve inner faces', () => {
 const a = wcAssemblyR8211();
 for (const f of a.fixtures) {
  if (['entrance-slider', 'door-track'].includes(f.role)) continue;
  const r = a.rooms.find(r => r.id === f.room).netRect;
  assert.ok(f.bounds[0] >= r[0] - 1e-5, `${f.id} west`);
  assert.ok(f.bounds[2] >= r[1] - 1e-5, `${f.id} north`);
  assert.ok(f.bounds[3] <= r[2] + 1e-5, `${f.id} east`);
  assert.ok(f.bounds[5] <= r[3] + 1e-5, `${f.id} south`);
 }
});

test('open doors preserve physical operation probes and 1.5m wheelchair turning circle', () => {
 const a = wcAssemblyR8211(); openAll(a);
 const bounds = meshBounds(a), hits = [];
 for (const p of a.probes) {
  for (const {node, box} of bounds) {
   if (node.userData.room !== p.room || (p.excludeFixtureIds || []).includes(node.userData.fixtureId)) continue;
   if (hitProbe(box, p)) hits.push(`${p.id}: ${node.userData.fixtureId} / ${node.name}`);
  }
 }
 assert.deepEqual(hits, []);
 const circle = a.probes.find(p => p.id === 'R8211_A_TURN'); close(circle.radius * 2, 1.5, 'turning diameter');
 const basin = a.fixtures.find(f => f.id === 'R8211_A_B1');
 close(basin.countertopHeight, .8, 'basin top'); close(basin.kneeClear.width, .75, 'knee width'); close(basin.kneeClear.height, .65, 'knee height');
});

test('cubicle door sweep is clear of fixtures throughout its opening movement', () => {
 const a = wcAssemblyR8211(), doors = [];
 a.group.traverse(o => { if (o.userData.role === 'cubicle-door' && o.isGroup) doors.push(o); });
 for (const door of doors) {
  for (let n = 0; n <= 18; n++) {
   door.rotation.y = n / 18 * Math.PI / 2; a.group.updateMatrixWorld(true);
   const leaf = door.children.find(o => o.name === 'Oak compact laminate leaf');
   const box = new T.Box3().setFromObject(leaf);
   for (const {node, box: obstacle} of meshBounds(a)) {
    if (node.userData.fixtureId === door.userData.fixtureId || node.userData.room !== door.userData.room) continue;
    if (['floor-finish', 'lighting', 'partition'].includes(node.userData.role)) continue;
    assert.ok(!overlap(box, obstacle, .007), `${door.name} at ${n * 5}deg hits ${node.name}`);
   }
  }
  door.rotation.y = 0;
 }
});


test('accessible folding grab bar preserves turning circle both up and down', () => {
 const a = wcAssemblyR8211(), bar = a.group.getObjectByName('R8211_A_GRAB_FOLD');
 const circle = a.probes.find(p => p.id === 'R8211_A_TURN');
 for (const angle of [0, Math.PI / 2]) {
  bar.rotation.z = angle; a.group.updateMatrixWorld(true);
  bar.traverse(o => { if (o.isMesh) assert.equal(hitProbe(new T.Box3().setFromObject(o), circle), false, `${o.name} at ${angle}`); });
 }
 const path = a.probes.find(p => p.id === 'R8211_A_ENTRY_TO_TURN');
 close(path.bounds[3] - path.bounds[0], .90, 'entry-to-turn width');
 assert.ok(path.bounds[2] < -.80 && path.bounds[5] > -.25, 'route joins door threshold and turning circle');
});
