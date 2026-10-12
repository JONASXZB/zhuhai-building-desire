import fs from 'node:fs/promises';import crypto from 'node:crypto';import * as T from 'three';
import {read} from './glb-append.mjs';import {indexScene,descendants,meshBounds,subtreeBounds,ancestorCategory,meshIntersectsBox} from './r82-geometry.mjs';import {inside,corners} from './r821-geometry.mjs';import {auditOffice} from './r822-audit.mjs';
import {restoreR823Whole} from './r823-resource.mjs';
await restoreR823Whole(import.meta.dirname+'/..');await restoreR823Whole(import.meta.dirname+'/..','数据/R824/build.json');
const root=import.meta.dirname+'/..',get=async f=>JSON.parse(await fs.readFile(root+'/'+f)),plans=await get('数据/R824/plans.json'),patch=await get('数据/R824/patch.json'),local=process.argv.includes('--local'),build=local?null:await get('数据/R824/build.json');
const base=await read(root+'/发布'+patch.sourceWhole),whole=await read(local?root+'/模型/R824/patch-preview.glb':root+'/发布'+build.whole),before=indexScene(base.j),idx=indexScene(whole.j),mut=new Set(patch.mutableNodes),checks=[],reports=[],ck=(id,pass,detail=[])=>checks.push({id,pass,detail});
for(const p of plans){
 const part=await read(local?root+'/模型/R824/'+p.id+'.glb':root+'/发布'+build.assetUpdates[p.id]),ix=indexScene(part.j),old=before.find(p.rootName),now=idx.find(p.rootName);
 ck(p.id+' datum / outer shell',before.world.get(old).equals(idx.world.get(now))&&base.j.nodes[old].extras?.area===whole.j.nodes[now].extras?.area);
 const protectedIds=descendants(base.j,old).filter(i=>['structure','core','toilets','electrical','glass','slabs'].includes(ancestorCategory(base.j,i,before))&&!base.j.nodes[i].extras?.assetId&&i<base.j.nodes.length);
 // Interior fitout glass may be replaced only on the designated executive floor.
 const oldFit=before.active.find(i=>base.j.nodes[i].name==='A2_20F_R81_Fitout'),oldFitIds=new Set(oldFit===undefined?[]:descendants(base.j,oldFit));
 const missing=protectedIds.filter(i=>!(p.id==='a2f20'&&oldFitIds.has(i)&&['glass'].includes(ancestorCategory(base.j,i,before)))&&!idx.world.has(i));
 ck(p.id+' protected core / structure / facade remains active',missing.length===0,missing.map(i=>base.j.nodes[i].name));
 const physical=ix.active.filter(i=>part.j.nodes[i].mesh!==undefined&&!['slabs','ceiling','lighting','mep','routes','risk','clearances'].includes(ancestorCategory(part.j,i,ix)));
 const added=p.items.filter(i=>i.r824),newBounds=[];
 for(const item of added){const rootId=ix.active.find(i=>part.j.nodes[i].extras?.assetId===item.id),own=new Set(descendants(part.j,rootId)),b=subtreeBounds(part.j,rootId,ix),zone=p.zones.find(z=>z.id===item.zone);
  ck(p.id+' / '+item.id+' inside declared space',corners(item.rect).every(v=>inside(v,zone?.poly||p.polygon)),item.rect);
  const probe=new T.Box3(new T.Vector3(item.rect[0]+.015,p.elevation+.13,item.rect[1]+.015),new T.Vector3(item.rect[2]-.015,p.elevation+2.2,item.rect[3]-.015)),hits=[];
  for(const i of physical)if(!own.has(i)&&meshBounds(part.j,i,ix).intersectsBox(probe)&&meshIntersectsBox(part,i,ix,probe))hits.push(part.j.nodes[i].name);
  ck(p.id+' / '+item.id+' physical collision',hits.length===0,[...new Set(hits)]);newBounds.push({id:item.id,rect:item.rect});
  if(item.operationRect){const r=item.operationRect,op=new T.Box3(new T.Vector3(r[0],p.elevation+.14,r[1]),new T.Vector3(r[2],p.elevation+2.2,r[3])),hits=[];for(const i of physical)if(!own.has(i)&&meshBounds(part.j,i,ix).intersectsBox(op)&&meshIntersectsBox(part,i,ix,op))hits.push(part.j.nodes[i].name);ck(p.id+' / '+item.id+' local operating probe',hits.length===0,[...new Set(hits)]);}
 }
 if(p.zones.length){const a=auditOffice(part,p);reports.push(a);for(const k of['zoneOutside','metadataMismatch','wallHits','columnHits','overlaps','doorHits'])ck(p.id+' / room audit '+k,a[k].length===0,a[k]);}
 ck(p.id+' floor finish stays outside circulation and columns',(p.floorFinishes||[]).every(f=>{const z=p.zones.find(z=>z.id===f.zone);return z&&corners(f.rect).every(v=>inside(v,z.poly))&&!p.columns.some(c=>f.rect[0]<c.rect[2]&&f.rect[2]>c.rect[0]&&f.rect[1]<c.rect[3]&&f.rect[3]>c.rect[1]);}));
 ck(p.id+' useful additions',p.newFeatureCount>=2&&(p.newFeatureCount>=3||p.teamLayoutChanges.length>=4),p.newFeatureCount);
 if(p.id==='a2f20'){
  ck('Executive floor eight offices / ten staff positions',p.executiveOffices===8&&p.fixedWorkstations===10&&p.workstations.reduce((n,w)=>n+w.seats,0)===10);
  ck('16 boardroom seats / 12 strategy seats',p.items.find(i=>i.id==='BOARDROOM_16')?.seats===16&&p.items.find(i=>i.id==='STRATEGY_12')?.seats===12);
  ck('Executive area budget closed',Math.abs(p.zones.reduce((n,z)=>n+z.area,0)-p.area)<1e-6,p.zones.reduce((n,z)=>n+z.area,0));
  ck('Director doors enter dedicated corridors',p.doors.filter(d=>d.zone?.startsWith('DIRECTOR')).length===6&&p.doors.filter(d=>d.zone?.startsWith('DIRECTOR')).every(d=>d.connects.startsWith('EXEC_PASS')));
  const simulated=structuredClone(part.j);for(const n of simulated.nodes)if(n.extras?.door&&p.doors.some(d=>d.id===n.extras.door.id)){const q=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),n.extras.door.open);n.rotation=q.toArray();delete n.matrix;}
  const sim={j:simulated,bin:part.bin},si=indexScene(simulated),meshIds=si.active.filter(i=>simulated.nodes[i].mesh!==undefined&&!['slabs','ceiling','lighting','mep','routes','risk','clearances'].includes(ancestorCategory(simulated,i,si)));
  for(const route of p.routes)for(let k=1;k<route.points.length;k++){const a=route.points[k-1],b=route.points[k],w=route.width/2,vertical=Math.abs(a[0]-b[0])<1e-6,r=vertical?[a[0]-w,Math.min(a[1],b[1]),a[0]+w,Math.max(a[1],b[1])]:[Math.min(a[0],b[0]),a[1]-w,Math.max(a[0],b[0]),a[1]+w],box=new T.Box3(new T.Vector3(r[0],p.elevation+.14,r[1]),new T.Vector3(r[2],p.elevation+2.1,r[3])),hits=[];for(const i of meshIds)if(meshBounds(simulated,i,si).intersectsBox(box)&&meshIntersectsBox(sim,i,si,box))hits.push(simulated.nodes[i].name);ck('Executive open-door route '+route.id+' / '+k,hits.length===0,[...new Set(hits)]);}

 }
}
for(const k of['nodes','meshes','accessors','bufferViews','materials','textures','images','samplers'])ck('Preserved original '+k,(base.j[k]||[]).every((n,i)=>k==='nodes'&&mut.has(i)||JSON.stringify(n)===JSON.stringify(whole.j[k][i])));
ck('Original binary prefix retained',base.bin.equals(whole.bin.subarray(0,base.bin.length)));ck('Original exact source SHA',crypto.createHash('sha256').update(base.b).digest('hex')===patch.sourceSHA);
ck('32 independently different office layouts',plans.length===32&&new Set(plans.map(p=>p.layoutSignature)).size===32);ck('All transforms finite',idx.active.every(i=>idx.world.get(i).elements.every(Number.isFinite)));
const report={version:'R8.2.4',passed:checks.every(c=>c.pass),checks,reports,scope:'New amenities and relocated team modules on 32 office floors; A2 20F executive fitout; existing hotel/commercial/basements unchanged.',pending:['Full accessible / egress route engineering','Furniture manufacturer operating and adjustment ranges','Interior sound privacy / task illumination / ventilation','Executive staffing and access management','Existing bridge structure and service lifts remain unresolved'],professionalApproval:false};
await fs.writeFile(root+'/验证/R824/'+(local?'local-geometry.json':'validation-report.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({passed:report.passed,checks:checks.length,failed:checks.filter(c=>!c.pass).map(c=>({id:c.id,detail:c.detail}))}));if(!report.passed)process.exitCode=1;
