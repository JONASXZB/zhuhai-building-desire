import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {validateR8214Model} from './build-web.mjs';
import {read} from '../源文件/glb-append.mjs';
import {indexScene,descendants} from '../源文件/r82-geometry.mjs';
const root=new URL('../',import.meta.url),get=async p=>JSON.parse(await fs.readFile(new URL(p,root),'utf8'));
test('Actual current mesh contains 120 chairs and no old dining root remains active',async()=>{
 const build=await get('数据/R8214/build.json'),study=await get('数据/R8214/dining-study.json'),part=await read(fileURLToPath(new URL('发布'+build.whole,root))),ix=indexScene(part.j),p=(await get('数据/R8214/plans.json')).find(p=>p.id==='a2f4'),nodes=descendants(part.j,ix.find(p.rootName));
 assert.equal(nodes.filter(i=>part.j.nodes[i].extras?.role==='dining-chair').length,120);
 // Compaction renumbers nodes, while each original dining root retains its declared name.
 const activeNames=new Set(ix.active.map(i=>part.j.nodes[i].name));
 assert.equal(study.oldDining.length,8);
 assert.deepEqual(study.oldDining.filter(r=>activeNames.has(r.id)).map(r=>r.id),[]);
 assert.equal(p.items.filter(i=>i.r8214).reduce((n,i)=>n+i.seats,0),120);
});
test('Booking never exceeds physical seats and does not infer operating approval',async()=>{
 const d=await get('数据/R8214/staff-dining.json');
 for(const key of ['after','withHardware']){const c=d[key];assert.equal(c.allocations.reduce((a,b)=>a+b,0),c.population);assert.ok(c.allocations.every(n=>n<=d.physicalSeats));assert.equal(c.kitchenVerified,false);assert.equal(c.liftVerified,false);}
 assert.equal(d.before.unserved,258);assert.equal(d.before.allocations,null);assert.equal(d.visitorsAndContractors,null);
});
test('Lift outage and slow-RTT cases retain the actual arithmetic deficit',async()=>{
 const d=await get('数据/R8214/lift-traffic.json');assert.equal(d.population,498);assert.equal(d.demand5minAssumed,75);
 assert.equal(d.cases.find(c=>c.cars===2&&c.rttSecondsAssumed===150).shortfall,27);
 assert.equal(d.cases.find(c=>c.cars===3&&c.rttSecondsAssumed===150).shortfall,3);
 assert.equal(d.approved,false);assert.equal(d.manufacturer.speedMps,null);assert.ok(d.cases.every(c=>!c.waitingTimeVerified));
});
test('Unknown floors, peak occupancy and professional requirements cannot appear approved',async()=>{
 const d=await get('数据/R8214/coordination.json');assert.equal(new Set(d.floors.map(f=>f.id)).size,d.floors.length);
 for(const id of ['a2f22','a2f23','a2f24'])assert.equal(d.floors.find(f=>f.id===id).coverage,'UNASSESSED_MISSING_FULL_PLAN');
 assert.ok(d.floors.every(f=>!f.full_egress_verified&&f.fire_design_population===null));
 assert.ok(d.professionalRequests.every(r=>r.value===null&&r.approvedBy===null));assert.equal(d.allIssuesResolved,false);
});
test('Service tasks preserve withdrawn SV1 and cannot claim an invented verified route',async()=>{
 const d=await get('数据/R8214/logistics-tasks.json');assert.equal(d.length,6);assert.ok(d.every(r=>r.shaftSV1==='WITHDRAWN'&&r.selectedLift===null&&r.verifiedWorldRoute===null&&!r.approval));
});
test('Release gate rejects a stale geometry digest and a mismatched version',async t=>{
 const base=await fs.mkdtemp(path.join(os.tmpdir(),'haixu-r8214-gate-'));t.after(()=>fs.rm(base,{recursive:true,force:true}));
 for(const d of ['数据/R8214','验证/R8214'])await fs.mkdir(base+'/'+d,{recursive:true});
 const model=await get('数据/R8214/build.json'),gate=await get('验证/R8214/validation-report.json'),write=async()=>{await fs.writeFile(base+'/数据/R8214/build.json',JSON.stringify(model));await fs.writeFile(base+'/验证/R8214/validation-report.json',JSON.stringify(gate));};
 await write();assert.equal(await validateR8214Model(base),true);gate.validatedWholeSHA='0'.repeat(64);await write();await assert.rejects(()=>validateR8214Model(base),/Invalid R8214/);
 gate.validatedWholeSHA=model.wholeSHA;model.version='R8.2.13';await write();await assert.rejects(()=>validateR8214Model(base),/Invalid R8214/);
});
