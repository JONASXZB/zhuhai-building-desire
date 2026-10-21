import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import * as T from 'three';
import {read} from './glb-append.mjs';
import {indexScene,descendants,meshBounds,subtreeBounds,meshIntersectsBox,ancestorCategory} from './r82-geometry.mjs';
import {restoreR823Whole} from './r823-resource.mjs';
import {auditPreservation,auditRawTransforms} from './validate-r826.mjs';
import {auditRetainedBridges} from './validate-r827.mjs';
import {R8211_VERSION,R8211_SOURCE_SHA,R8211_NOTE} from './build-r8211.mjs';
const sha=b=>crypto.createHash('sha256').update(b).digest('hex'),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const add=(out,id,pass,detail)=>out.push({id,pass:!!pass,...(detail===undefined?{}:{detail})});
const fromArray=a=>new T.Box3(new T.Vector3(...a.slice(0,3)),new T.Vector3(...a.slice(3)));
const boxArray=b=>[...b.min.toArray(),...b.max.toArray()];
const near=(a,b)=>a.length===b.length&&a.every((v,i)=>Math.abs(v-b[i])<.0001);

// Circumscribed horizontal strips cover the entire circular clearance, including
// the boundary; actual merged-wall triangles are tested, not floor-wide AABBs.
export function probeBoxesR8211(probe,elevation=0){
 const invalid=()=>{throw Error('Invalid WC probe '+(probe?.id||''));};
 if(!Number.isFinite(elevation)||!probe||!['box','circle'].includes(probe.type))invalid();
 if(probe.type==='circle'){
  const y=probe.yRange||[.08,2.1];
  if(!Array.isArray(probe.center)||probe.center.length!==2||!probe.center.every(Number.isFinite)||!Number.isFinite(probe.radius)||probe.radius<=0||!Array.isArray(y)||y.length!==2||!y.every(Number.isFinite)||y[0]>=y[1])invalid();
  const [x,z]=probe.center,r=probe.radius,out=[];
  for(let i=0;i<64;i++){const a=-r+2*r*i/64,b=-r+2*r*(i+1)/64,d=a<=0&&b>=0?0:Math.min(Math.abs(a),Math.abs(b)),w=Math.sqrt(Math.max(0,r*r-d*d));out.push(new T.Box3(new T.Vector3(x-w,elevation+y[0],z+a),new T.Vector3(x+w,elevation+y[1],z+b)));}
  return out;
 }
 if(!Array.isArray(probe.bounds)||probe.bounds.length!==6||!probe.bounds.every(Number.isFinite)||[0,1,2].some(i=>probe.bounds[i]>=probe.bounds[i+3]))invalid();
 return [fromArray(probe.bounds).translate(new T.Vector3(0,elevation,0))];
}
function sceneSolids(part,ix){return ix.active.filter(i=>part.j.nodes[i].mesh!==undefined&&!['routes','clearances','risk','signage','slabs'].includes(ancestorCategory(part.j,i,ix))).map(i=>({id:i,box:meshBounds(part.j,i,ix)}));}
const containmentCache=new WeakMap();
// A proposed component can sit completely inside a thick existing wall without
// crossing a surface. Signed solid angles also detect that case, while a large
// merged-wall AABB around an empty room correctly has winding number zero.
export function pointInsideMeshR8211(part,id,ix,point){
 let cache=containmentCache.get(part);if(!cache){cache=new Map();containmentCache.set(part,cache);}
 let triangles=cache.get(id);
 if(!triangles){
  triangles=[];const j=part.j,view=new DataView(part.bin.buffer,part.bin.byteOffset,part.bin.byteLength),sizes={5121:1,5123:2,5125:4,5126:4};
  const scalar=(a,i,k=0)=>{const bv=j.bufferViews[a.bufferView],size=sizes[a.componentType];if(!size||a.sparse)throw Error('Unsupported containment accessor');const off=(bv.byteOffset||0)+(a.byteOffset||0)+i*(bv.byteStride||size*(a.type==='VEC3'?3:1))+k*size;return a.componentType===5126?view.getFloat32(off,true):a.componentType===5125?view.getUint32(off,true):a.componentType===5123?view.getUint16(off,true):view.getUint8(off);};
  for(const p of j.meshes[j.nodes[id].mesh].primitives){
   if(p.mode!==undefined&&p.mode!==4)throw Error('Containment requires triangle meshes');
   const a=j.accessors[p.attributes.POSITION],vertices=Array.from({length:a.count},(_,i)=>new T.Vector3(scalar(a,i,0),scalar(a,i,1),scalar(a,i,2)).applyMatrix4(ix.world.get(id))),indices=p.indices===undefined?vertices.map((_,i)=>i):Array.from({length:j.accessors[p.indices].count},(_,i)=>scalar(j.accessors[p.indices],i));
   for(let i=0;i<indices.length;i+=3)triangles.push([vertices[indices[i]],vertices[indices[i+1]],vertices[indices[i+2]]]);
  }
  cache.set(id,triangles);
 }
 let angle=0;const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),cross=new T.Vector3();
 for(const t of triangles){a.copy(t[0]).sub(point);b.copy(t[1]).sub(point);c.copy(t[2]).sub(point);const la=a.length(),lb=b.length(),lc=c.length(),den=la*lb*lc+a.dot(b)*lc+b.dot(c)*la+c.dot(a)*lb;angle+=2*Math.atan2(a.dot(cross.crossVectors(b,c)),den);}
 return Math.abs(angle)>2*Math.PI+.00001;
}
function actualHits(part,ix,solids,boxes,excluded=new Set()){
 return solids.filter(s=>!excluded.has(s.id)&&boxes.some(b=>s.box.intersectsBox(b)&&(b.containsBox(s.box)||meshIntersectsBox(part,s.id,ix,b)||s.box.containsBox(b)&&pointInsideMeshR8211(part,s.id,ix,b.getCenter(new T.Vector3()))))).map(s=>({node:s.id,name:part.j.nodes[s.id].name}));
}
function fixtureIds(part,root,fixtureId){return descendants(part.j,root).filter(i=>part.j.nodes[i].extras?.fixtureId===fixtureId||part.j.nodes[i].extras?.assetId===fixtureId||part.j.nodes[i].name===fixtureId).flatMap(i=>descendants(part.j,i));}

// Derive the allowed detachments from the immutable source scene, independently
// of the mutable patch manifest. The manifest cannot authorize unrelated edits.
export function allowedWcReferencesR8211(source,sourcePlans){
 const ix=indexScene(source.j),out=[];
 for(const p of sourcePlans.filter(p=>p.tower==='A2'&&![22,23,24].includes(p.floor))){
  const floor=ix.find(p.rootName),ids=descendants(source.j,floor),names=['MALE_WC','FEMALE_WC',...(p.floor===1?['ACCESSIBLE_WC']:[])];
  for(const name of names){
   const reserves=ids.filter(i=>source.j.nodes[i].extras?.name===name&&source.j.nodes[i].extras?.category==='core');
   if(reserves.length!==1)throw Error('Ambiguous immutable WC reserve '+p.id+' '+name);
   const children=descendants(source.j,reserves[0]),doors=children.filter(i=>source.j.nodes[i].extras?.door);
   if(doors.length!==1)throw Error('Ambiguous immutable WC entrance '+p.id+' '+name);
   for(const i of [doors[0],...children.filter(i=>source.j.nodes[i].extras?.coreSign)])out.push({floorId:p.id,oldNode:i,parent:ix.parent.get(i),name:source.j.nodes[i].name});
  }
  for(const i of ids.filter(i=>/^Existing [MF] WC infill(?:_\d+)?$/.test(source.j.nodes[i].name||'')||p.floor===1&&/^Existing A WC infill(?:_\d+)?$/.test(source.j.nodes[i].name||'')))out.push({floorId:p.id,oldNode:i,parent:ix.parent.get(i),name:source.j.nodes[i].name});
 }
 return out;
}

export function auditWcPreservationR8211(source,whole,patch,study,sourcePlans,plans){
 const checks=[...auditPreservation(source,whole,patch),...auditRawTransforms(whole.j)],before=indexScene(source.j),after=indexScene(whole.j),removed=new Set(patch.removedReferences.flatMap(r=>descendants(source.j,r.oldNode))),roots=new Map(study.updatedFloors.map(r=>[r.id,r.rootNode]));
 const expectedParents=new Set([...patch.removedReferences.map(r=>r.parent),...study.updatedFloors.map(r=>sourcePlans.find(p=>p.id===r.id).floorRoot)]);
 const expectedRefs=allowedWcReferencesR8211(source,sourcePlans),ordered=a=>[...a].sort((a,b)=>a.oldNode-b.oldNode);
 add(checks,'Detachments exactly match source-derived eligible public WC references',same(ordered(expectedRefs),ordered(patch.removedReferences)));
 add(checks,'Only WC source references and selected floor parents are mutable',same([...expectedParents].sort((a,b)=>a-b),[...patch.mutableNodes].sort((a,b)=>a-b)));
 for(const parent of expectedParents){const strip=n=>Object.fromEntries(Object.entries(n).filter(([k])=>k!=='children')),expected=(source.j.nodes[parent].children||[]).filter(i=>!removed.has(i)),actual=(whole.j.nodes[parent].children||[]).filter(i=>i<source.j.nodes.length);add(checks,'SOURCE_PARENT_'+parent,same(strip(source.j.nodes[parent]),strip(whole.j.nodes[parent]))&&same(expected,actual));}
 add(checks,'Original scene roots and retained world transforms unchanged',same(source.j.scenes,whole.j.scenes)&&before.active.every(i=>removed.has(i)||after.world.has(i)&&near(before.world.get(i).elements,after.world.get(i).elements)));
 add(checks,'Only recorded legacy WC infill, entrance doors and reserve signs become inactive',before.active.every(i=>after.world.has(i)||removed.has(i))&&[...removed].every(i=>!after.world.has(i)));
 add(checks,'All original office workstation, routes and hotel room records preserved',sourcePlans.every(p=>{const q=plans.find(q=>q.id===p.id);return q&&['workstations','fixedWorkstations','routes','doors','rooms','interiorUpdates','interiorLighting'].every(k=>same(p[k],q[k]));}));
 add(checks,'29 data-backed floors receive geometry; 22–24F unchanged',roots.size===29&&study.updatedFloors.every(r=>r.tower==='A2'&&![22,23,24].includes(r.floor))&&[22,23,24].every(f=>{const p=plans.find(p=>p.tower==='A2'&&p.floor===f);return !p.publicToilets&&study.uncovered.some(u=>u.floor===f&&u.status==='UNASSESSED');}));
 add(checks,'Independent accessible room is built on 1F only by user scope',same(study.accessibleFloors,[1])&&study.publicRooms===59&&study.updatedFloors.every(r=>{const p=plans.find(p=>p.id===r.id);return p.publicToilets.entryDoors.length===(r.floor===1?3:2);})&&study.accessibilityCoverage==='1F_ONLY_USER_SCOPE_NOT_EACH_FLOOR_COMPLIANCE');
 add(checks,'All non-1F accessible reserves retain original active resources',sourcePlans.filter(p=>p.tower==='A2'&&p.floor!==1).every(p=>{const floor=before.find(p.rootName),ids=descendants(source.j,floor).filter(i=>/ACCESSIBLE_WC/.test(source.j.nodes[i].name||''));return ids.every(i=>after.world.has(i));}));
 const hotel=sourcePlans.filter(p=>p.tower==='A2'&&[26,27,28,29].includes(p.floor)).map(p=>({floor:p.floor,roots:descendants(source.j,before.find(p.rootName)).filter(i=>/^\d{4}_BATH$/.test(source.j.nodes[i].name||''))}));
 add(checks,'48 hotel private bathroom assemblies and every descendant remain unchanged',hotel.length===4&&hotel.every(r=>r.roots.length===12&&r.roots.every(root=>descendants(source.j,root).every(i=>after.world.has(i)&&same(source.j.nodes[i],whole.j.nodes[i])&&near(before.world.get(i).elements,after.world.get(i).elements)))),hotel.map(r=>({floor:r.floor,privateBathrooms:r.roots.length})));
 add(checks,'No withdrawn SV1 lift is reactivated',!after.active.some(i=>/R826_(?:SV1|ROUTE_.*SV1)|SV1_(?:SHAFT|PIT|HEADROOM)/.test(whole.j.nodes[i].name||'')));
 add(checks,'Exact accepted R828 geometry is the only source',sha(source.b)===R8211_SOURCE_SHA&&patch.sourceSHA===R8211_SOURCE_SHA&&patch.sourceVersion==='R8.2.8');
 return checks;
}

export function auditWcGeometryR8211(whole,plans,study){
 const checks=[],ix=indexScene(whole.j),solids=sceneSolids(whole,ix),allNew=new Set(study.updatedFloors.flatMap(r=>descendants(whole.j,r.rootNode)));
 for(const row of study.updatedFloors){
  const p=plans.find(p=>p.id===row.id),wc=p.publicToilets,own=new Set(descendants(whole.j,wc.rootNode)),floorSolids=solids.filter(s=>s.box.max.y>p.elevation+.065&&s.box.min.y<p.elevation+2.65),original=floorSolids.filter(s=>!allNew.has(s.id));
  const newMeshes=[...own].filter(i=>whole.j.nodes[i].mesh!==undefined),solidBoxes=newMeshes.map(i=>meshBounds(whole.j,i,ix)).filter(b=>b.max.y>p.elevation+.065).map(b=>b.clone().expandByScalar(-.003)).filter(b=>!b.isEmpty()),sourceHits=actualHits(whole,ix,original,solidBoxes);
  const required=['M_C1_FRONT','M_URINAL_USE','M_AISLE','M_ENTRY_CLEAR','F_C1_FRONT','F_C2_FRONT','F_AISLE','F_ENTRY_CLEAR',...(p.floor===1?['A_TURN','A_TRANSFER','A_BASIN_KNEE','A_ENTRY_TO_TURN','A_ENTRY_CLEAR']:[])].map(s=>'R8211_'+s);
  add(checks,p.id+'_COMPLETE_PROBES_AND_ROOM_SCOPE',same([...required].sort(),wc.probes.map(q=>q.id).sort())&&same(wc.rooms.map(r=>r.id),p.floor===1?['M','F','A']:['M','F'])&&wc.entryDoors.every(d=>d.width===1&&d.leafIds?.length===2));
  if(p.floor===1){const turn=wc.probes.find(q=>q.id==='R8211_A_TURN'),path=wc.probes.find(q=>q.id==='R8211_A_ENTRY_TO_TURN'),knee=wc.probes.find(q=>q.id==='R8211_A_BASIN_KNEE');add(checks,p.id+'_ACCESSIBLE_RECORDED_DIMENSIONS',turn?.radius===.75&&near(turn.center,[66.6,.5])&&path?.bounds[3]-path?.bounds[0]>=.9-.00001&&knee?.bounds[5]-knee?.bounds[2]>=.75-.00001&&knee?.bounds[4]>=.65);}
  add(checks,p.id+'_SOURCE_TRIANGLE_COLLISIONS',sourceHits.length===0,sourceHits);
  add(checks,p.id+'_WORLD_PLACEMENT',near(ix.world.get(wc.rootNode).elements,new T.Matrix4().makeTranslation(0,p.elevation,0).elements)&&subtreeBounds(whole.j,wc.rootNode,ix).min.x>56);
  const passage=fromArray([56.15,p.elevation+.07,-2.65,71.85,p.elevation+2.2,-1.1]),lobby=fromArray([56.2,p.elevation+.07,1.55,71.8,p.elevation+2.2,4.6]);
  const routeHits=actualHits(whole,ix,floorSolids.filter(s=>own.has(s.id)),[passage,lobby]);
  add(checks,p.id+'_RETAINED_CORE_PASSAGE_1_55M_AND_LOBBY',routeHits.length===0,routeHits);
  for(const probe of wc.probes){
   const exclude=new Set((probe.excludeFixtureIds||[]).flatMap(id=>fixtureIds(whole,wc.rootNode,id))),hits=actualHits(whole,ix,floorSolids,probeBoxesR8211(probe,p.elevation),exclude);
   add(checks,p.id+'_'+probe.id,hits.length===0,{probe,hits});
  }
  for(const d of wc.entryDoors){
   const doors=Array.isArray(d.leafIds)?d.leafIds:[],sweeps=[];
   for(let k=0;k<doors.length;k++){
    const ids=fixtureIds(whole,wc.rootNode,doors[k]).filter(i=>whole.j.nodes[i].mesh!==undefined),closed=new T.Box3();ids.forEach(i=>closed.union(meshBounds(whole.j,i,ix)));
    const travel=(k===0?-1:1)*(typeof d.travel==='number'?d.travel:.5);if(!closed.isEmpty())sweeps.push(closed.clone().union(closed.clone().translate(new T.Vector3(travel,0,0))).expandByScalar(-.003));
   }
   const hits=actualHits(whole,ix,original,sweeps),corridor=sweeps.some(b=>b.intersectsBox(passage));
   add(checks,p.id+'_'+d.id+'_SLIDING_SWEEP',doors.length===2&&sweeps.length===2&&hits.length===0&&!corridor,{width:d.width,sweeps:sweeps.map(boxArray),sourceTriangleHits:hits,corridor});
  }
  add(checks,p.id+'_COVERAGE_AND_NO_PROFESSIONAL_CLAIM',wc.professionalApproval===false&&wc.note.includes('专业确认')&&wc.coverage===row.coverage);
 }
 add(checks,'59 rooms retain dimensional and circulation concept probes',study.publicRooms===59&&study.updatedFloors.every(r=>plans.find(p=>p.id===r.id).publicToilets.probes.length>0));
 add(checks,'No sanitary capacity, MEP connectivity, full BFS or professional approval is claimed',study.fixtureCapacityVerified===false&&study.plumbingConnected===false&&study.ventilationCalculated===false&&study.fullFloorBfsVerified===false&&study.photometryVerified===false&&study.professionalApproval===false);
 return checks;
}

export async function validateR8211(root,{local=false}={}){
 const get=async p=>JSON.parse(await fs.readFile(path.join(root,p),'utf8'));
 await restoreR823Whole(root,'数据/R828/build.json');if(!local)await restoreR823Whole(root,'数据/R8211/build.json');
 const patch=await get('数据/R8211/patch.json'),study=await get('数据/R8211/toilet-study.json'),plans=await get('数据/R8211/plans.json'),sourcePlans=await get('数据/R828/plans.json'),bridge=await get('数据/R828/bridge-study.json'),build=local?null:await get('数据/R8211/build.json');
 const source=await read(root+'/发布'+patch.sourceWhole),whole=await read(local?root+'/模型/R8211/patch-preview.glb':root+'/发布'+build.whole),preservation=auditWcPreservationR8211(source,whole,patch,study,sourcePlans,plans),geometry=auditWcGeometryR8211(whole,plans,study),bridgeChecks=auditRetainedBridges(whole,bridge),checks=[...preservation,...geometry];
 add(checks,'All retained bridge checks pass unchanged',bridgeChecks.length===13&&bridgeChecks.every(c=>c.pass));
 if(!local)add(checks,'Published model SHA and all current floor asset aliases match',sha(whole.b)===path.basename(build.whole,'.glb')&&build.version===R8211_VERSION&&plans.every(p=>build.assetUpdates[p.id]));
 const report={version:R8211_VERSION,passed:checks.every(c=>c.pass),validatedWholeSHA:sha(whole.b),checks,updatedFloors:study.actualUpdatedFloors,publicRooms:study.publicRooms,accessibleFloors:[1],uncovered:study.uncovered,professionalApproval:false,note:R8211_NOTE};
 await fs.mkdir(root+'/验证/R8211',{recursive:true});await fs.writeFile(root+'/验证/R8211/'+(local?'local-geometry.json':'validation-report.json'),JSON.stringify(report,null,2)+'\n');
 return report;
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===path.resolve(process.argv[1])){const r=await validateR8211(path.resolve(import.meta.dirname,'..'),{local:process.argv.includes('--local')});console.log(JSON.stringify({passed:r.passed,checks:r.checks.length,failed:r.checks.filter(c=>!c.pass)}));if(!r.passed)process.exitCode=1;}
