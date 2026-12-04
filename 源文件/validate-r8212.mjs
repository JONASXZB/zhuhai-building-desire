import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import * as T from 'three';
import {read} from './glb-append.mjs';
import {subset} from './glb-subset.mjs';
import {indexScene,descendants,meshBounds,subtreeBounds,ancestorCategory,meshIntersectsBox} from './r82-geometry.mjs';
import {inside,corners} from './r821-geometry.mjs';
import {restoreR823Whole} from './r823-resource.mjs';
import {auditPreservation,auditRawTransforms} from './validate-r826.mjs';
import {pointInsideMeshR8211} from './validate-r8211.mjs';
import {protectedRoutesR828} from './r828-interior.mjs';
import {boardroom} from './r824-components.mjs';
import {chairTemplate} from './r823-components.mjs';
import {R8212_PROFESSIONAL_NOTE} from './r8212-components.mjs';

export const R8212_VALIDATION_SOURCE_SHA='d4f00663d808ac93285ffec2fd725a902f6b9923727a3946bd8132f2e75e4077';
const version='R8.2.12',sha=b=>crypto.createHash('sha256').update(b).digest('hex'),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const near=(a,b,t=.0001)=>Array.isArray(a)&&Array.isArray(b)&&a.length===b.length&&a.every((v,i)=>Number.isFinite(v)&&Math.abs(v-b[i])<t);
const record=(out,id,pass,detail)=>out.push({id,pass:!!pass,...(detail===undefined?{}:{detail})});
const array=b=>[...b.min.toArray(),...b.max.toArray()];
const shrink=b=>b.clone().expandByScalar(-.0001);
const moveSpecs=[
 {id:'CEO_DESK',from:[58,-14.8],to:[58,-15.1],angle:Math.PI},
 {id:'CEO_GUESTS',from:[55.25,-16.6],to:[55.25,-11.9],angle:0},
 {id:'STRATEGY_12',from:[66,-14.2],to:[67.25,-13.8],angle:0},
];
const monitors=['CEO_DESK','CTO_DESK',...Array.from({length:6},(_,k)=>'DIRECTOR_'+k+'_DESK')];
const cabinetZ=[-15.5,-10.5,-5.5,5.5,10.5,15.5];
const componentSpecs=[...monitors.map(id=>({id:id+'_MONITOR',kind:'monitor'})),...cabinetZ.map((_,k)=>({id:'DIRECTOR_'+k+'_FILING',kind:'filing-cabinet'})),{id:'CEO_MEETING_4',kind:'meeting-four'},{id:'STRATEGY_AV',kind:'strategy-av'},{id:'BOARD_CREDENZA',kind:'board-credenza'}];
const delta=s=>new T.Matrix4().makeTranslation(s.to[0],0,s.to[1]).multiply(new T.Matrix4().makeRotationY(s.angle)).multiply(new T.Matrix4().makeTranslation(-s.from[0],0,-s.from[1]));
const meshIds=(part,root)=>descendants(part.j,root).filter(i=>part.j.nodes[i].mesh!==undefined);
const nonSolids=new Set(['slabs','routes','risk','clearances','signage']);

export function executiveProbeBoxR8212(probe){
 const a=probe?.bounds;
 if(probe?.type!=='box'||!Array.isArray(a)||a.length!==6||!a.every(Number.isFinite)||[0,1,2].some(k=>a[k]>=a[k+3]))throw Error('Invalid R8212 metre box probe '+(probe?.id||''));
 return new T.Box3(new T.Vector3(...a.slice(0,3)),new T.Vector3(...a.slice(3)));
}

/** Real triangle replay also catches complete containment inside a closed solid. */
export function executiveBoxHitsR8212(part,ix,ids,boxes,{exclude=new Set()}={}){
 const hits=[];
 for(const i of ids){
  if(exclude.has(i)||!ix.world.has(i)||part.j.nodes[i].mesh===undefined)continue;
  const b=meshBounds(part.j,i,ix);
  if(boxes.some(box=>!box.isEmpty()&&b.intersectsBox(box)&&(box.containsBox(b)||meshIntersectsBox(part,i,ix,box)||b.containsBox(box)&&pointInsideMeshR8211(part,i,ix,box.getCenter(new T.Vector3())))))hits.push({node:i,name:part.j.nodes[i].name});
 }
 return hits;
}

// A circumscribed AABB for each small angular interval covers the continuous
// full leaf sweep. Extrema inside an interval are included, not just samples.
export function executiveDoorSweepR8212(d,elevation){
 if(!d||!Array.isArray(d.hinge)||d.hinge.length!==2||![...d.hinge,d.width,d.closed,d.open,elevation].every(Number.isFinite)||d.width<=0||d.sliding)throw Error('Invalid R8212 hinged door');
 const out=[],n=64;
 for(let k=0;k<n;k++){
  const a=d.closed+(d.open-d.closed)*k/n,b=d.closed+(d.open-d.closed)*(k+1)/n,lo=Math.min(a,b),hi=Math.max(a,b),points=[];
  for(const x of[.01,d.width-.01])for(const z of[-.025,.070]){
   const angles=[a,b];
   for(const base of[Math.atan2(z,x),Math.atan2(-x,z)])for(let turn=-4;turn<=4;turn++){const angle=base+turn*Math.PI;if(angle>lo&&angle<hi)angles.push(angle);}
   for(const angle of angles)points.push(new T.Vector3(d.hinge[0]+x*Math.cos(angle)+z*Math.sin(angle),elevation+.01,d.hinge[1]-x*Math.sin(angle)+z*Math.cos(angle)));
  }
  const box=new T.Box3().setFromPoints(points);box.max.y=elevation+2.37;out.push(box);
 }
 return out;
}

/** Allowed original edits derive from the accepted source, never patch grants. */
export function allowedExecutiveChangesR8212(source,sourcePlans){
 const p=sourcePlans.find(p=>p.id==='a2f20');if(!p)throw Error('Missing source executive floor');
 const ix=indexScene(source.j),floor=ix.find(p.rootName),ids=descendants(source.j,floor);
 const find=id=>{const found=ids.filter(i=>source.j.nodes[i].extras?.assetId===id);if(found.length!==1)throw Error('Ambiguous source executive asset '+id);return found[0];};
 const moves=moveSpecs.map(s=>({...s,node:find(s.id)})),removed=find('CEO_MEETING_4'),parent=ix.parent.get(removed);
 return {p,ix,floor,moves,removed,parent,mutable:new Set([floor,parent,...moves.map(s=>s.node)]),find};
}

export function auditExecutivePlansR8212(sourcePlans,plans){
 const checks=[],a=sourcePlans.find(p=>p.id==='a2f20'),b=plans.find(p=>p.id==='a2f20');
 record(checks,'Exactly 50 unique plan IDs and only a2f20 plan changes',plans.length===50&&new Set(plans.map(p=>p.id)).size===50&&sourcePlans.length===50&&sourcePlans.every(p=>p.id==='a2f20'||same(p,plans.find(q=>q.id===p.id))));
 record(checks,'Every public WC record remains deeply identical',sourcePlans.every(p=>same(p.publicToilets,plans.find(q=>q.id===p.id)?.publicToilets)));
 record(checks,'Executive boundaries, columns, rooms, doors and declared routes remain unchanged',!!a&&!!b&&['polygon','area','columns','core','coreBounds','zones','doors','routes','publicToilets','interiorUpdates','interiorLighting'].every(k=>same(a[k],b[k])));
 record(checks,'Ten fixed jobs, eight offices and retained conference capacities remain',!!b&&b.fixedWorkstations===10&&b.executiveOffices===8&&b.boardroomSeats===16&&b.workstations?.reduce((n,w)=>n+w.seats,0)===10&&b.items?.find(i=>i.id==='BOARDROOM_16')?.seats===16&&b.items?.find(i=>i.id==='STRATEGY_12')?.seats===12&&b.items?.find(i=>i.id==='CEO_MEETING_4')?.seats===4);
 record(checks,'CEO workstation location follows its actual moved desk; other jobs remain',!!a&&!!b&&same(b.workstations,a.workstations.map(w=>w.id==='CEO_DESK'?{...w,center:[58,-15.1]}:w)));
 record(checks,'22–24F plan records remain explicitly uncovered and unchanged',[22,23,24].every(f=>{const p=sourcePlans.find(p=>p.tower==='A2'&&p.floor===f),q=plans.find(p=>p.tower==='A2'&&p.floor===f);return p&&same(p,q)&&q.p0?.planCoverage==='UNASSESSED';}));
 record(checks,'20F legacy CEO and CTO labels no longer describe ordinary shared work areas',!!b&&b.amenitySubzones?.find(z=>z.id==='PROJECT')?.name?.[0]==='CEO办公室'&&b.amenitySubzones?.find(z=>z.id==='FOCUS')?.name?.[0]==='CTO办公室');
 return checks;
}

export function auditExecutivePreservationR8212(source,whole,patch,study,sourcePlans,plans){
 const out=[...auditPreservation(source,whole,patch),...auditRawTransforms(whole.j)],allowed=allowedExecutiveChangesR8212(source,sourcePlans),before=allowed.ix,after=indexScene(whole.j),removed=new Set(descendants(source.j,allowed.removed)),moved=new Map();
 for(const s of allowed.moves)for(const node of descendants(source.j,s.node))moved.set(node,s);
 record(out,'Exact R8211 accepted source and source version are pinned',patch.sourceSHA===R8212_VALIDATION_SOURCE_SHA&&patch.sourceVersion==='R8.2.11'&&(!source.b||sha(source.b)===R8212_VALIDATION_SOURCE_SHA));
 record(out,'Only source-derived executive nodes are declared mutable',same([...allowed.mutable].sort((a,b)=>a-b),[...(patch.mutableNodes||[])].sort((a,b)=>a-b)));
 record(out,'Only the source CEO table reference is detached',patch.removedReferences?.length===1&&patch.removedReferences[0].oldNode===allowed.removed&&patch.removedReferences[0].parent===allowed.parent&&same(patch.changedFloors,['a2f20']));
 for(const parent of new Set([allowed.floor,allowed.parent])){
  const strip=n=>Object.fromEntries(Object.entries(n||{}).filter(([k])=>k!=='children'));
  const expected=(source.j.nodes[parent].children||[]).filter(i=>i!==allowed.removed),actual=(whole.j.nodes[parent]?.children||[]).filter(i=>i<source.j.nodes.length);
  record(out,'SOURCE_PARENT_'+parent+'_ONLY_APPENDS_AND_TABLE_UNREFERENCE',same(strip(source.j.nodes[parent]),strip(whole.j.nodes[parent]))&&same(expected,actual));
 }
 for(const s of allowed.moves){
  const expected=delta(s).multiply(before.world.get(s.node)),row=study.moves?.find(r=>r.assetId===s.id),a=source.j.nodes[s.node],b=whole.j.nodes[s.node],strip=n=>Object.fromEntries(Object.entries(n||{}).filter(([k])=>!['matrix','translation','rotation','scale'].includes(k)));
  record(out,s.id+'_PRECISE_AUTHORIZED_MOVE',near(after.world.get(s.node)?.elements,expected.elements)&&same(strip(a),strip(b))&&row?.sourceNode===s.node&&near(row.from,s.from)&&near(row.to,s.to)&&Math.abs(row.angle-s.angle)<.0001&&near(row.worldMatrix,expected.elements));
 }
 record(out,'Exactly three known retained assets move',study.moves?.length===3&&new Set(study.moves.map(s=>s.assetId)).size===3);
 const badTransforms=before.active.filter(i=>!removed.has(i)&&(!after.world.has(i)||!near(after.world.get(i).elements,moved.has(i)?delta(moved.get(i)).multiply(before.world.get(i)).elements:before.world.get(i).elements)));
 record(out,'All other original world transforms remain unchanged',badTransforms.length===0,badTransforms);
 record(out,'Only the legacy table subtree becomes inactive',before.active.every(i=>after.world.has(i)||removed.has(i))&&[...removed].every(i=>!after.world.has(i))&&same(source.j.scenes,whole.j.scenes));
 const floorIds=new Set(descendants(whole.j,allowed.floor));
 record(out,'Every active appended node belongs only to A2 20F',after.active.filter(i=>i>=source.j.nodes.length).every(i=>floorIds.has(i)));
 record(out,'SV1 remains withdrawn',!after.active.some(i=>/R826_(?:SV1|ROUTE_.*SV1)|SV1_(?:SHAFT|PIT|HEADROOM)/.test(whole.j.nodes[i].name||'')));
 out.push(...auditExecutivePlansR8212(sourcePlans,plans));
 return out;
}

export function auditExecutiveItemsR8212(source,whole,sourcePlan,plan,study){
 const out=[],ix=indexScene(whole.j),rows=study.addedComponents||[],before=sourcePlan.items||[],items=plan.items||[],moved=new Set(moveSpecs.map(s=>s.id)),oldIds=before.map(i=>i.id),expectedIds=new Set([...oldIds,...rows.map(r=>r.id)]);
 record(out,'20F item inventory retains every old ID and exactly the declared additions',items.length===expectedIds.size&&new Set(items.map(i=>i.id)).size===items.length&&items.every(i=>expectedIds.has(i.id)));
 record(out,'Every other retained 20F item record remains deeply identical',before.filter(i=>!moved.has(i.id)&&i.id!=='CEO_MEETING_4').every(old=>same(old,items.find(i=>i.id===old.id))));
 const actual=node=>{const b=subtreeBounds(whole.j,node,ix);return {bounds:array(b),rect:[b.min.x,b.min.z,b.max.x,b.max.z],localY:[b.min.y-plan.elevation,b.max.y-plan.elevation]};};
 for(const s of moveSpecs){
  const old=before.find(i=>i.id===s.id),item=items.find(i=>i.id===s.id),row=study.moves?.find(r=>r.assetId===s.id),a=old?actual(old.sourceNode):null,strip=i=>Object.fromEntries(Object.entries(i||{}).filter(([k])=>!['rect','y','operationRect'].includes(k)));
  let operationMatches=false;
  if(old&&item){if(old.operationRect){const r=old.operationRect,b=new T.Box3(new T.Vector3(r[0],0,r[1]),new T.Vector3(r[2],0,r[3])).applyMatrix4(delta(s));operationMatches=near(item.operationRect,[b.min.x,b.min.z,b.max.x,b.max.z]);}else operationMatches=item.operationRect===undefined;}
  record(out,s.id+'_PLAN_ITEM_ACTUAL_RECT_LOCAL_Y_AND_OPERATION',old&&item&&a&&same(strip(old),strip(item))&&near(item.rect,a.rect)&&near(item.y,a.localY)&&operationMatches&&same(row?.fromRect,old.rect)&&near(row?.toRect,a.rect));
 }
 for(const row of rows){
  const item=items.find(i=>i.id===row.id),a=actual(row.rootNode),localY=a.localY.map(v=>Number(v.toFixed(6))),rect=a.rect.map(v=>Number(v.toFixed(6)));
  let expected;
  if(row.id==='CEO_MEETING_4'){
   const original=before.find(i=>i.id===row.id);if(!Number.isInteger(original?.sourceNode)||original.sourceNode>=source.j.nodes.length)throw Error('Missing original CEO meeting item resource');expected={...original,sourceNode:row.rootNode,rect,y:localY,seats:4,r8212:true,originalSourceNode:original.sourceNode};
  }else expected={id:row.id,sourceNode:row.rootNode,zone:row.zone,rect,y:localY,kind:row.kind,seats:row.seats,r8212:true,fixedWorkstations:0};
  const yWorld=[a.bounds[1],a.bounds[4]];
  record(out,row.id+'_STUDY_PLAN_AND_REAL_COMPONENT_AGREE',item&&same(item,expected)&&near(row.bounds,a.bounds)&&near(row.rect,a.rect)&&near(row.y,yWorld)&&row.seats===(row.id==='CEO_MEETING_4'?4:0),{actualRect:rect,actualLocalY:localY,actualWorldY:yWorld});
 }
 return out;
}

function vectorStream(part,root,ix){
 const values=[],inv=ix.world.get(root).clone().invert();
 for(const i of meshIds(part,root))for(const pr of part.j.meshes[part.j.nodes[i].mesh].primitives){
  const a=part.j.accessors[pr.attributes.POSITION],view=part.j.bufferViews[a.bufferView];if(a.componentType!==5126||a.type!=='VEC3'||a.sparse)throw Error('Unsupported executive vertex stream');
  const m=inv.clone().multiply(ix.world.get(i));
  for(let k=0;k<a.count;k++){const off=(view.byteOffset||0)+(a.byteOffset||0)+k*(view.byteStride||12),v=new T.Vector3(part.bin.readFloatLE(off),part.bin.readFloatLE(off+4),part.bin.readFloatLE(off+8)).applyMatrix4(m);values.push(v.toArray().map(x=>x.toFixed(5)).join(','));}
 }
 return sha(Buffer.from(values.sort().join(';')));
}
function templateStream(g){
 const values=[];g.updateMatrixWorld(true);g.traverse(o=>{if(o.isMesh){const a=o.geometry.attributes.position;for(let k=0;k<a.count;k++)values.push(new T.Vector3().fromBufferAttribute(a,k).applyMatrix4(o.matrixWorld).toArray().map(x=>x.toFixed(5)).join(','));}});return sha(Buffer.from(values.sort().join(';')));
}
function deriveChairs(source,whole,allowed,ix,study,out){
 const result=[];
 for(const[id,seats]of[['BOARDROOM_16',16],['STRATEGY_12',12]]){
  const root=allowed.find(id),valid=vectorStream(source,root,allowed.ix)===templateStream(boardroom(seats));
  record(out,id+'_RETAINED_CHAIRS_MATCH_FULL_ORIGINAL_VERTEX_STREAM',valid);
  if(!valid)continue;
  const side=(seats-2)/2,length=side*.74+.60,placements=[];
  for(const x of[-1.1,1.1])for(let k=0;k<side;k++)placements.push([x,(k-(side-1)/2)*.74,x<0?-Math.PI/2:Math.PI/2]);
  for(const z of[-length/2-.58,length/2+.58])placements.push([0,z,z<0?Math.PI:0]);
  for(const[x,z,rotation]of placements){
   const c=chairTemplate(false);c.position.set(x,0,z);c.rotation.y=rotation;c.updateMatrixWorld(true);
   const b=new T.Box3().setFromObject(c).applyMatrix4(ix.world.get(root)),back=new T.Vector3(Math.sin(rotation),0,Math.cos(rotation)).transformDirection(ix.world.get(root));
   result.push({id:id+'_'+result.filter(v=>v.group===id).length,group:id,bounds:array(b),back:back.toArray(),sourceNode:root,exclude:descendants(whole.j,root),physicalChair:true});
  }
 }
 const meeting=study.addedComponents.find(c=>c.id==='CEO_MEETING_4');
 const chairs=meeting?descendants(whole.j,meeting.rootNode).filter(i=>whole.j.nodes[i].extras?.role==='meeting-chair'):[];
 record(out,'CEO four seats correspond to four actual attached chair meshes',chairs.length===4&&new Set(chairs.map(i=>whole.j.nodes[i].extras?.seatId)).size===4&&chairs.every(i=>meshIds(whole,i).length>=3&&subtreeBounds(whole.j,i,ix).max.y>75.99));
 for(const i of chairs){const n=whole.j.nodes[i],b=subtreeBounds(whole.j,i,ix),back=new T.Vector3(0,0,1).transformDirection(ix.world.get(i));result.push({id:'CEO_MEETING_4_'+n.extras.seatId,group:'CEO_MEETING_4',bounds:array(b),back:back.toArray(),sourceNode:meeting.rootNode,exclude:descendants(whole.j,i),physicalChair:true});}
 record(out,'All 32 recorded conference chairs match independently recovered geometry',result.length===32&&study.meetingChairs?.length===32&&new Set(study.meetingChairs.map(c=>c.id)).size===32&&result.every(c=>{const row=study.meetingChairs.find(q=>q.id===c.id);return row&&row.group===c.group&&row.sourceNode===c.sourceNode&&near(row.bounds,c.bounds); }));
 return result;
}

export function chairWithdrawalProbeR8212(chair,{distance=.5,elevation=75}={}){
 const b=chair?.bounds,v=chair?.back;
 if(!Array.isArray(b)||b.length!==6||!b.every(Number.isFinite)||!Array.isArray(v)||v.length!==3||!v.every(Number.isFinite)||![distance,elevation].every(Number.isFinite)||distance<=0||Math.max(Math.abs(v[0]),Math.abs(v[2]))<.999)throw Error('Invalid R8212 cardinal chair');
 let a;
 if(v[0]>.999)a=[b[3],elevation+.08,b[2]-.0345,b[3]+distance,elevation+2.1,b[5]+.0345];
 if(v[0]<-.999)a=[b[0]-distance,elevation+.08,b[2]-.0345,b[0],elevation+2.1,b[5]+.0345];
 if(v[2]>.999)a=[b[0]-.0345,elevation+.08,b[5],b[3]+.0345,elevation+2.1,b[5]+distance];
 if(v[2]<-.999)a=[b[0]-.0345,elevation+.08,b[2]-distance,b[3]+.0345,elevation+2.1,b[2]];
 return {id:chair.id+'_WITHDRAWAL',role:'chair-withdrawal',type:'box',bounds:a,distance,professionalApproval:false};
}

export function auditExecutiveGeometryR8212(source,whole,plans,study,sourcePlans){
 const checks=[],ix=indexScene(whole.j),allowed=allowedExecutiveChangesR8212(source,sourcePlans),p=plans.find(p=>p.id==='a2f20'),rows=study.addedComponents||[];
 checks.push(...auditExecutiveItemsR8212(source,whole,allowed.p,p,study));
 const floor=new Set(descendants(whole.j,allowed.floor)),allSolids=ix.active.filter(i=>whole.j.nodes[i].mesh!==undefined&&!nonSolids.has(ancestorCategory(whole.j,i,ix))).filter(i=>{const b=meshBounds(whole.j,i,ix);return b.max.y>75.005&&b.min.y<78.3;}),original=allSolids.filter(i=>i<source.j.nodes.length);
 record(checks,'Exactly 17 expected functional additions and no metadata-only substitutions',rows.length===17&&new Set(rows.map(r=>r.id)).size===17&&componentSpecs.every(s=>rows.some(r=>r.id===s.id&&r.kind===s.kind&&r.rootNode>=source.j.nodes.length&&floor.has(r.rootNode)&&whole.j.nodes[r.rootNode]?.extras?.fixtureId===r.id&&meshIds(whole,r.rootNode).length>0)));
 const changed=[...rows.map(r=>({id:r.id,root:r.rootNode,zone:r.zone,added:true})),...allowed.moves.map(s=>({id:s.id,root:s.node,zone:allowed.p.items.find(a=>a.id===s.id)?.zone,added:false}))];
 for(const row of rows){
  const b=subtreeBounds(whole.j,row.rootNode,ix),ids=meshIds(whole,row.rootNode),boxes=ids.map(i=>shrink(meshBounds(whole.j,i,ix))).filter(b=>!b.isEmpty()),hits=executiveBoxHitsR8212(whole,ix,original,boxes),zone=p.zones.find(z=>z.id===row.zone),r=[b.min.x,b.min.z,b.max.x,b.max.z];
  record(checks,row.id+'_ACTUAL_BOUNDS_AND_ROOM',near(row.bounds,array(b))&&near(row.worldMatrix,ix.world.get(row.rootNode)?.elements)&&zone&&corners(r).every(v=>inside(v,zone.poly))&&corners(r).every(v=>inside(v,p.polygon))&&b.min.y>=74.999&&b.max.y<=78.25,{actual:array(b),zone:row.zone});
  record(checks,row.id+'_SOURCE_TRIANGLE_COLLISIONS',hits.length===0,hits);
  if(row.kind==='monitor'){
   const host=allowed.find(row.id.replace(/_MONITOR$/,''));
   record(checks,row.id+'_FOLLOWS_RETAINED_DESK_LOCAL_COORDINATES',row.hostNode===host&&near(ix.world.get(row.rootNode)?.elements,ix.world.get(host)?.elements)&&whole.j.nodes[row.rootNode].extras.retainedTaskLamp===true);
  }
 }
 for(const s of allowed.moves){const ids=meshIds(whole,s.node),hits=executiveBoxHitsR8212(whole,ix,original,ids.map(i=>shrink(meshBounds(whole.j,i,ix))),{exclude:new Set(descendants(whole.j,s.node))});record(checks,s.id+'_MOVED_SOURCE_TRIANGLE_COLLISIONS',hits.length===0,hits);}
 for(let k=0;k<changed.length;k++){
  const a=changed[k],ids=meshIds(whole,a.root),boxes=ids.map(i=>shrink(meshBounds(whole.j,i,ix))).filter(b=>!b.isEmpty()),others=changed.slice(k+1).flatMap(c=>meshIds(whole,c.root)),hits=executiveBoxHitsR8212(whole,ix,others,boxes);
  record(checks,a.id+'_CHANGED_ASSEMBLY_COLLISIONS',hits.length===0,hits);
 }
 const changedMeshes=changed.flatMap(a=>meshIds(whole,a.root));
 for(const d of p.doors){const sweeps=executiveDoorSweepR8212(d,75),hits=executiveBoxHitsR8212(whole,ix,changedMeshes,sweeps);record(checks,d.id+'_CONTINUOUS_FULL_DOOR_SWEEP',hits.length===0,hits);}
 for(const r of protectedRoutesR828(p)){
  const inverse=r.world.clone().invert(),worldBox=r.box.clone().applyMatrix4(r.world),hits=changedMeshes.filter(i=>meshBounds(whole.j,i,ix).intersectsBox(worldBox)&&meshIntersectsBox(whole,i,ix,r.box,inverse));
  record(checks,r.id+'_DECLARED_ROUTE_SEGMENT_'+checks.filter(c=>c.id.startsWith(r.id+'_DECLARED_ROUTE_SEGMENT_')).length,hits.length===0,hits);
 }
 const requiredCabinets=[...cabinetZ.map((z,k)=>({id:'DIRECTOR_'+k+'_FILING_FRONT',role:'cabinet-operation',bounds:[46.7,75.1,z-.65,47.7,77.1,z+.65],excludeIds:['DIRECTOR_'+k+'_FILING']})),{id:'BOARD_CREDENZA_FRONT',role:'cabinet-operation',bounds:[82.25,75.1,9.35,83.25,77.1,11.25],excludeIds:['BOARD_CREDENZA']}];
 record(checks,'Every filing and board cabinet has the full recorded operating band',requiredCabinets.every(r=>study.probes?.some(q=>q.id===r.id&&q.role===r.role&&near(q.bounds,r.bounds)&&same(q.excludeIds,r.excludeIds))));
 for(const probe of study.probes||[]){
  const excluded=new Set((probe.excludeIds||[]).flatMap(id=>{const r=rows.find(c=>c.id===id);return r?descendants(whole.j,r.rootNode):[];})),hits=executiveBoxHitsR8212(whole,ix,allSolids,[shrink(executiveProbeBoxR8212(probe))],{exclude:excluded});
  record(checks,probe.id+'_RECORDED_OPERATION',hits.length===0,{probe,hits});
 }
 const chairs=deriveChairs(source,whole,allowed,ix,study,checks),derivedChairProbes=[];
 for(const chair of chairs){
  const probe=chairWithdrawalProbeR8212(chair),box=shrink(executiveProbeBoxR8212(probe)),hits=executiveBoxHitsR8212(whole,ix,allSolids,[box],{exclude:new Set(chair.exclude)});
  // The retained source meeting meshes combine their chairs by material. Their
  // full constructor geometry was matched above before these peer bounds exist.
  const peers=chairs.filter(c=>c.id!==chair.id&&c.group===chair.group&&box.intersectsBox(executiveProbeBoxR8212({type:'box',bounds:c.bounds})));
  const clear=hits.length===0&&peers.length===0&&corners([box.min.x,box.min.z,box.max.x,box.max.z]).every(v=>inside(v,p.zones.find(z=>z.id===(chair.group==='BOARDROOM_16'?'E2':chair.group==='STRATEGY_12'?'MEET':'PROJECT')).poly));
  derivedChairProbes.push({...probe,hits,peerChairHits:peers.map(c=>c.id),pass:clear});record(checks,chair.id+'_INDEPENDENT_0_5M_CHAIR_WITHDRAWAL',clear,{probe,hits,peerChairHits:peers.map(c=>c.id)});
 }
 record(checks,'Every conference chair has independently replayed half-metre withdrawal',derivedChairProbes.length===32&&derivedChairProbes.every(p=>p.pass));
 record(checks,'No engineering, full egress, acoustic, electrical or photometric approval is claimed',study.professionalApproval===false&&study.photometryVerified===false&&study.acousticsVerified===false&&study.electricalConnected===false&&study.fullFloorEgressVerified===false&&study.privateOffices===8&&study.fixedWorkstations===10&&same(study.meetingSeats,{board:16,strategy:12,ceo:4})&&rows.every(r=>r.professionalApproval===false)&&study.uncovered?.length===3&&[22,23,24].every(f=>study.uncovered.some(u=>u.floor===f&&u.status==='UNASSESSED')));
 return {checks,derivedChairProbes};
}

export function auditExecutivePublishR8212(previous,build,patch,plans,whole,floorPart,expectedSubset){
 const checks=[],p=plans.find(p=>p.id==='a2f20'),allowed=new Set([p.id,p.viewId||p.id]),oldAliases=previous.assetUpdates||{},aliases=build.assetUpdates||{};
 record(checks,'Published alias keys exactly preserve the accepted alias inventory',same(Object.keys(aliases).sort(),Object.keys(oldAliases).sort()));
 record(checks,'Every published alias except A2 20F remains deeply identical',Object.keys(oldAliases).filter(id=>!allowed.has(id)).every(id=>same(aliases[id],oldAliases[id])));
 record(checks,'Published version, pinned source, one-floor scope and review flags are exact',build.version===version&&build.modelVersion===version&&build.sourceVersion==='R8.2.11'&&build.sourceWhole===previous.whole&&build.sourceWholeR8211===previous.whole&&patch.sourceWhole===previous.whole&&build.sourceSHA===R8212_VALIDATION_SOURCE_SHA&&same(build.changedFloors,['a2f20'])&&build.updatedFloors===1&&build.shaftStatus==='WITHDRAWN'&&build.professionalApproval===false&&same(build.overviewRootNames,previous.overviewRootNames));
 record(checks,'Published whole bytes match both content address and wholeSHA',sha(whole.b)===path.basename(build.whole,'.glb')&&build.wholeSHA===sha(whole.b));
 record(checks,'Current 20F alias is changed and names the actual floor bytes',allowed.size>=1&&[...allowed].every(id=>aliases[id]===aliases[p.id]&&aliases[id]!==oldAliases[id])&&sha(floorPart.b)===path.basename(aliases[p.id]||'', '.glb'));
 record(checks,'Published 20F is exactly the current whole subset including its retained core',same(floorPart.j,expectedSubset.j)&&floorPart.bin.equals(expectedSubset.bin));
 return checks;
}

export async function validateR8212(root,{local=false}={}){
 const get=async f=>JSON.parse(await fs.readFile(path.join(root,f),'utf8'));
 await restoreR823Whole(root,'数据/R8211/build.json');
 const patch=await get('数据/R8212/patch.json'),study=await get('数据/R8212/executive-study.json'),plans=await get('数据/R8212/plans.json'),sourcePlans=await get('数据/R8211/plans.json');
 const source=await read(root+'/发布'+patch.sourceWhole),build=local?null:await get('数据/R8212/build.json'),whole=await read(local?root+'/模型/R8212/patch-preview.glb':root+'/发布'+build.whole),preservation=auditExecutivePreservationR8212(source,whole,patch,study,sourcePlans,plans),geometry=auditExecutiveGeometryR8212(source,whole,plans,study,sourcePlans),checks=[...preservation,...geometry.checks];
 if(!local){
  const previous=await get('数据/R8211/build.json'),p=plans.find(p=>p.id==='a2f20'),ix=indexScene(whole.j),roots=[ix.find(p.rootName)];if(p.coreSource)roots.push(ix.find(p.coreSource));
  const saved=roots.map(i=>[i,whole.j.nodes[i]]);let expectedSubset;
  try{for(const i of roots){whole.j.nodes[i]={...whole.j.nodes[i],matrix:ix.world.get(i).toArray()};delete whole.j.nodes[i].translation;delete whole.j.nodes[i].rotation;delete whole.j.nodes[i].scale;}expectedSubset=subset(whole,roots);}finally{for(const[i,node]of saved)whole.j.nodes[i]=node;}
  const floorPart=await read(root+'/发布'+build.assetUpdates[p.id]);checks.push(...auditExecutivePublishR8212(previous,build,patch,plans,whole,floorPart,expectedSubset));
 }
 const report={version,passed:checks.every(c=>c.pass),validatedWholeSHA:sha(whole.b),sourceSHA:sha(source.b),checks,changedFloors:['a2f20'],derivedChairProbes:geometry.derivedChairProbes,meetingSeats:study.meetingSeats,professionalApproval:false,uncovered:study.uncovered,note:R8212_PROFESSIONAL_NOTE};
 await fs.mkdir(root+'/验证/R8212',{recursive:true});
 await fs.writeFile(root+'/验证/R8212/'+(local?'local-geometry.json':'validation-report.json'),JSON.stringify(report,null,2)+'\n');
 if(local)await fs.writeFile(root+'/验证/R8212/validation-report.json',JSON.stringify(report,null,2)+'\n');
 return report;
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===path.resolve(process.argv[1])){
 const r=await validateR8212(path.resolve(import.meta.dirname,'..'),{local:process.argv.includes('--local')});console.log(JSON.stringify({passed:r.passed,checks:r.checks.length,failed:r.checks.filter(c=>!c.pass),validatedWholeSHA:r.validatedWholeSHA}));if(!r.passed)process.exitCode=1;
}
