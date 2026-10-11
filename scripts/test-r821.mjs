import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {read} from '../源文件/glb-append.mjs';
import {indexScene,subtreeBounds} from '../源文件/r82-geometry.mjs';
import {inside} from '../源文件/r821-geometry.mjs';
const root=import.meta.dirname+'/..';
test('old conflicting glTF matrix wins over a new translation; removing it restores world coordinates',()=>{
  const j={scene:0,scenes:[{nodes:[0]}],nodes:[{matrix:[1,0,0,0,0,1,0,0,0,0,1,0,-2,0,0,1],translation:[0,0,0]}]};
  assert.equal(indexScene(j).world.get(0).elements[12],-2);
  delete j.nodes[0].matrix;assert.equal(indexScene(j).world.get(0).elements[12],0);
});
test('room containment distinguishes a concave hotel room from its union bounding box',()=>{
  const q=[[46,-18],[60,-18],[60,-10],[54,-10],[54,-9],[46,-9]];
  assert.equal(inside([58,-9.5],q),false);assert.equal(inside([58,-11],q),true);assert.equal(inside([46,-9],q),true);
});
test('active published hotel beds remain inside the unchanged west facade on all four floors',async()=>{
  const b=JSON.parse(await fs.readFile(root+'/数据/R821/build.json'));
  for(const f of [26,27,28,29]) {
    const p=await read(root+'/发布'+b.assetUpdates['a2f'+f]),idx=indexScene(p.j);
    const fit=idx.find(`A2_${f}F_R81_Hotel_Fitout`);
    assert.equal(p.j.nodes[fit].matrix,undefined);
    for(const suffix of ['01','02','03','04'])assert.ok(subtreeBounds(p.j,idx.find(f+suffix+'_BED'),idx).min.x>46.1);
  }
});
test('room 12 remains accessible directly from ring, with a physical leaf and clear wardrobe',async()=>{
  const plans=JSON.parse(await fs.readFile(root+'/数据/R821/plans.json'));
  for(const p of plans.filter(p=>p.roomCount)) {
    const z=p.zones.find(z=>z.id===p.floor+'12'),d=p.doors.find(d=>d.id===p.floor+'12_ENTRY');
    assert.ok(z.entry.every(v=>v[0]===74&&v[1]>8.7&&v[1]<10));
    assert.equal(d.leafWidth,1.1);assert.ok(p.items.find(i=>i.id===p.floor+'12_WARDROBE').rect[1]>11);
  }
});
