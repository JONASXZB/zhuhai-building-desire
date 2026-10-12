import test from'node:test';import assert from'node:assert/strict';import fs from'node:fs';import{read}from'../源文件/glb-append.mjs';import{indexScene,descendants}from'../源文件/r82-geometry.mjs';
const root=import.meta.dirname+'/..',load=p=>JSON.parse(fs.readFileSync(root+'/'+p)),plans=load('数据/R823/plans.json'),old=load('数据/R822/plans.json');
test('32 office floors maintain independent identities and aliases',()=>{assert.equal(plans.length,32);assert.equal(new Set(plans.map(p=>p.viewId)).size,32);for(const t of['A1','A2'])assert.deepEqual(plans.filter(p=>p.tower===t).map(p=>p.floor).sort((a,b)=>a-b),Array.from({length:16},(_,k)=>k+5));});
test('HQ staff, domestic hardware staff and locked floor geometry retained',()=>{for(const p of plans.filter(p=>p.fixedWorkstations!==null)){const before=old.find(o=>o.id===p.id);for(const key of['elevation','area','core','polygon','fixedWorkstations','workstations'])assert.deepEqual(p[key],before[key],p.id+' '+key);}});
test('16 new two-person retreats are shared seats, not fixed staffing',()=>{const p=plans.filter(p=>p.sharedCollaborationSeatsAdded);assert.equal(p.length,16);assert.equal(p.reduce((n,p)=>n+p.sharedCollaborationSeatsAdded,0),32);for(const v of p){assert.ok(v.items.find(i=>i.id==='TEAM_RETREAT').operationRect);assert.equal(v.routes.find(r=>r.id==='TEAM_RETREAT_APPROACH').width,1.2);}});
test('19 reference libraries flank preserved columns with two distinct operating bays',()=>{const p=plans.filter(p=>p.items.some(i=>i.id==='LOW_LIBRARY'));assert.equal(p.length,19);for(const v of p){const r=v.items.find(i=>i.id==='LOW_LIBRARY').operationRects;assert.equal(r.length,2);assert.ok(r[0][3]<r[1][1]);}});
test('Every floor gains task furniture refinement without changing tenant plans',()=>{for(const p of plans){assert.ok(p.furnitureUpgrade.deskDetails>0,p.id);assert.ok(p.furnitureUpgrade.chairAssemblies+p.furnitureUpgrade.legacyChairDetails>0,p.id);if(p.fixedWorkstations===null)assert.match(p.officeDesignScope,/only/);}});
test('Sofas are never mistaken for chair assemblies',async()=>{const b=load('数据/R823/build.json'),p=await read(root+'/发布'+b.whole),ix=indexScene(p.j);for(const i of ix.active)if(p.j.nodes[i].extras?.r823Chair)assert.match(p.j.nodes[i].name,/chair/i);});
test('Existing complete desks do not receive duplicate keyboards, mice or task lights',async()=>{const c=await import('../源文件/r823-components.mjs'),full=c.deskDetail(.79,1.35,.70,{}),noKeys=c.deskDetail(.79,1.35,.70,{keyboard:true}),existing=c.deskDetail(.79,1.35,.70,{keyboard:true,mouse:true,lamp:true}),vertices=g=>g.children.reduce((n,m)=>n+m.geometry.attributes.position.count,0);assert.equal(existing.children.length,0);assert.ok(vertices(noKeys)<vertices(full));assert.ok(!c.deskDetail(.79,1.35,.70,{lamp:true}).children.some(o=>o.material.name==='R823 task diffuser'));});

import fsp from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {gzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import {restoreR823Whole} from '../源文件/r823-resource.mjs';
async function fixture(run){
 const root=await fsp.mkdtemp(path.join(os.tmpdir(),'haixu-r823-restore-'));
 const bytes=Buffer.from('unchanged GLB resource fixture'),hash=createHash('sha256').update(bytes).digest('hex');
 const target=path.join(root,'发布/assets',hash+'.glb');
 await fsp.mkdir(path.join(root,'数据/R823'),{recursive:true});
 await fsp.writeFile(path.join(root,'数据/R823/whole-source.glb.gz'),gzipSync(bytes));
 await fsp.writeFile(path.join(root,'数据/R823/build.json'),JSON.stringify({whole:'/assets/'+hash+'.glb',wholeCompressedSource:'数据/R823/whole-source.glb.gz'}));
 try{await run({root,bytes,target});}finally{await fsp.rm(root,{recursive:true,force:true});}
}
test('Fresh checkout restores the exact raw model and is idempotent',()=>fixture(async({root,bytes,target})=>{
 assert.equal(await restoreR823Whole(root),true);assert.deepEqual(await fsp.readFile(target),bytes);assert.equal(await restoreR823Whole(root),false);
}));
test('Resource restoration preserves an edited local published model',()=>fixture(async({root,target})=>{
 await fsp.mkdir(path.dirname(target),{recursive:true});await fsp.writeFile(target,'user edit');await assert.rejects(restoreR823Whole(root),/Refuse to replace/);assert.equal(await fsp.readFile(target,'utf8'),'user edit');
}));
test('Wrong restored bytes reject publication without producing a model',()=>fixture(async({root,target})=>{
 await fsp.writeFile(path.join(root,'数据/R823/whole-source.glb.gz'),gzipSync(Buffer.from('wrong')));await assert.rejects(restoreR823Whole(root),/checksum/);await assert.rejects(fsp.access(target));
}));
