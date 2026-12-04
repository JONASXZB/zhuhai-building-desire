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
import {executiveBoxHitsR8212,executiveDoorSweepR8212,auditExecutiveGeometryR8212} from './validate-r8212.mjs';
import {protectedRoutesR828} from './r828-interior.mjs';
import {R8213_PROFESSIONAL_NOTE} from './r8213-art-components.mjs';

export const R8213_VALIDATION_SOURCE_SHA='0ee622d2401e036b9366793427ca83187b353571ca6154ce9a39487b7802cf52';
const version='R8.2.13',sha=b=>crypto.createHash('sha256').update(b).digest('hex'),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const near=(a,b,t=1e-5)=>Array.isArray(a)&&Array.isArray(b)&&a.length===b.length&&a.every((v,i)=>Number.isFinite(v)&&Number.isFinite(b[i])&&Math.abs(v-b[i])<=t);
const record=(out,id,pass,detail)=>out.push({id,pass:!!pass,...(detail===undefined?{}:{detail})});
const array=b=>[...b.min.toArray(),...b.max.toArray()];
const strip=(o,keys)=>Object.fromEntries(Object.entries(o||{}).filter(([k])=>!keys.includes(k)));
const meshIds=(part,root)=>descendants(part.j,root).filter(i=>part.j.nodes[i].mesh!==undefined);
const nonSolids=new Set(['slabs','routes','risk','clearances','signage']);
const shrink=b=>b.clone().expandByScalar(-.0001);
const artSpecs=[
 {id:'CEO_RELIEF',kind:'relief',zone:'PROJECT',support:139434,normal:[1,0,0]},
 {id:'CTO_RELIEF',kind:'relief',zone:'FOCUS',support:139391,normal:[1,0,0]},
 ...[139250,139271,139273,139313,139332,139332].map((support,k)=>({id:'DIRECTOR_'+k+'_RELIEF',kind:'relief',zone:'DIRECTOR_'+k,support,normal:[0,0,k===5?1:-1]})),
 {id:'CEO_SCULPTURE',kind:'sculpture',zone:'PROJECT',support:139442,normal:[0,1,0]},
 {id:'CTO_SCULPTURE',kind:'sculpture',zone:'FOCUS',support:139451,normal:[0,1,0]},
 {id:'BOARD_SCULPTURE',kind:'sculpture',zone:'E2',support:149360,normal:[0,1,0]},
];

// Read actual vertex/index bytes rather than trusting declared accessor min/max.
const triangleCache=new WeakMap();
export function artTrianglesR8213(part,node,ix){
 let cache=triangleCache.get(part);if(!cache){cache=new Map();triangleCache.set(part,cache);}if(cache.has(node))return cache.get(node);
 const j=part.j,view=new DataView(part.bin.buffer,part.bin.byteOffset,part.bin.byteLength),sizes={5120:1,5121:1,5122:2,5123:2,5125:4,5126:4},world=ix.world.get(node);
 if(!world||j.nodes[node]?.mesh===undefined)throw Error('Inactive or absent R8213 support mesh '+node);
 function value(a,i,k=0){
  if(!a||a.sparse||!sizes[a.componentType])throw Error('Unsupported R8213 triangle accessor');
  const v=j.bufferViews[a.bufferView],size=sizes[a.componentType],offset=(v.byteOffset||0)+(a.byteOffset||0)+i*(v.byteStride||size*(a.type==='VEC3'?3:1))+k*size;
  return a.componentType===5126?view.getFloat32(offset,true):a.componentType===5125?view.getUint32(offset,true):a.componentType===5123?view.getUint16(offset,true):a.componentType===5121?view.getUint8(offset):a.componentType===5122?view.getInt16(offset,true):view.getInt8(offset);
 }
 const triangles=[];
 for(const pr of j.meshes[j.nodes[node].mesh].primitives){
  if(pr.mode!==undefined&&pr.mode!==4)throw Error('Non-triangle R8213 support primitive');
  const a=j.accessors[pr.attributes.POSITION];if(a.type!=='VEC3')throw Error('Non-vector R8213 support position');
  const points=Array.from({length:a.count},(_,i)=>new T.Vector3(value(a,i,0),value(a,i,1),value(a,i,2)).applyMatrix4(world)),ia=pr.indices===undefined?null:j.accessors[pr.indices],indices=Array.from({length:ia?ia.count:a.count},(_,i)=>ia?value(ia,i):i);
  if(indices.length%3)throw Error('Incomplete R8213 triangle stream');
  for(let k=0;k<indices.length;k+=3)triangles.push(new T.Triangle(points[indices[k]],points[indices[k+1]],points[indices[k+2]]));
 }
 cache.set(node,triangles);return triangles;
}

/** A finite ray must meet an actual aligned source triangle at the declared plane. */
export function raycastArtSupportR8213(part,ix,nodes,point,normal,{distance=.05,tolerance=1e-5}={}){
 if(!Array.isArray(nodes)||nodes.length===0||!near(normal,normal)||normal.length!==3||!near(point,point)||point.length!==3||Math.abs(new T.Vector3(...normal).length()-1)>1e-6||!Number.isFinite(distance)||distance<=0||!Number.isFinite(tolerance)||tolerance<=0)throw Error('Invalid R8213 support ray');
 const n=new T.Vector3(...normal),p=new T.Vector3(...point),ray=new T.Ray(p.clone().addScaledVector(n,distance),n.clone().negate()),hits=[];
 for(const node of nodes)for(const t of artTrianglesR8213(part,node,ix)){
  const target=new T.Vector3(),hit=ray.intersectTriangle(t.a,t.b,t.c,false,target);
  if(hit&&hit.distanceTo(ray.origin)<=distance+tolerance&&Math.abs(hit.clone().sub(p).dot(n))<=tolerance&&Math.abs(t.getNormal(new T.Vector3()).dot(n))>.999999)hits.push({node,point:hit.toArray(),normal:t.getNormal(new T.Vector3()).toArray(),distance:hit.distanceTo(ray.origin)});
 }
 return hits.sort((a,b)=>a.distance-b.distance);
}

export function auditArtPlansR8213(sourcePlans,plans){
 const checks=[],a=sourcePlans.find(p=>p.id==='a2f20'),b=plans.find(p=>p.id==='a2f20');
 record(checks,'Exactly 50 unique plan IDs and only a2f20 plan changes',sourcePlans.length===50&&plans.length===50&&new Set(plans.map(p=>p.id)).size===50&&sourcePlans.every(p=>p.id==='a2f20'||same(p,plans.find(q=>q.id===p.id))));
 record(checks,'Every public WC record remains deeply identical',sourcePlans.every(p=>same(p.publicToilets,plans.find(q=>q.id===p.id)?.publicToilets)));
 record(checks,'20F plan changes only version appended items and artUpgrade',!!a&&!!b&&same(strip(a,['version','items','artUpgrade']),strip(b,['version','items','artUpgrade'])));
 record(checks,'Every retained 20F item remains deeply identical and in its original order',!!a&&!!b&&b.items?.length===a.items?.length+11&&same(a.items,b.items.slice(0,a.items.length)));
 record(checks,'Ten jobs eight offices and original meeting capacities remain',!!a&&!!b&&b.fixedWorkstations===10&&b.executiveOffices===8&&b.boardroomSeats===16&&same(a.workstations,b.workstations)&&b.workstations?.reduce((n,w)=>n+w.seats,0)===10&&[['BOARDROOM_16',16],['STRATEGY_12',12],['CEO_MEETING_4',4]].every(([id,n])=>b.items?.find(i=>i.id===id)?.seats===n));
 record(checks,'22–24F remain explicitly uncovered and unchanged',[22,23,24].every(f=>{const p=sourcePlans.find(p=>p.tower==='A2'&&p.floor===f);return p&&same(p,plans.find(q=>q.id===p.id))&&p.p0?.planCoverage==='UNASSESSED';}));
 return checks;
}

export function auditArtPreservationR8213(source,whole,patch,study,sourcePlans,plans){
 const checks=[...auditPreservation(source,whole,patch),...auditRawTransforms(whole.j)],p=sourcePlans.find(p=>p.id==='a2f20'),before=indexScene(source.j),after=indexScene(whole.j),floor=before.find(p.rootName),rows=study.addedComponents||[];
 record(checks,'Exact R8212 accepted source is independently pinned',patch.sourceSHA===R8213_VALIDATION_SOURCE_SHA&&patch.sourceVersion==='R8.2.12'&&study.sourceSHA===R8213_VALIDATION_SOURCE_SHA&&(!source.b||sha(source.b)===R8213_VALIDATION_SOURCE_SHA));
 record(checks,'Only the actual 20F floor root is declared mutable',same(patch.mutableNodes,[floor]));
 record(checks,'No source reference is removed and only a2f20 changes',same(patch.removedReferences,[])&&same(patch.changedFloors,['a2f20']));
 record(checks,'Floor root changes only by appending declared art roots',same(strip(source.j.nodes[floor],['children']),strip(whole.j.nodes[floor],['children']))&&same(whole.j.nodes[floor].children,[...(source.j.nodes[floor].children||[]),...rows.map(r=>r.rootNode)]));
 const moved=before.active.filter(i=>!after.world.has(i)||!near(before.world.get(i).elements,after.world.get(i).elements));
 record(checks,'Every original active world transform and scene remains unchanged',moved.length===0&&same(source.j.scenes,whole.j.scenes)&&same(source.j.scene,whole.j.scene),moved);
 const declared=new Set(rows.flatMap(r=>Number.isInteger(r.rootNode)&&whole.j.nodes[r.rootNode]?descendants(whole.j,r.rootNode):[])),appended=Array.from({length:whole.j.nodes.length-source.j.nodes.length},(_,k)=>source.j.nodes.length+k),floorNodes=new Set(descendants(whole.j,floor)),inactiveShells=appended.filter(i=>!declared.has(i));
 // GLTFExporter retains its single inert scene container when its eleven child
 // roots are installed directly on the original floor. It has no active pose,
 // geometry, material, metadata, or other reference-bearing properties.
 const inertShells=inactiveShells.length<=1&&inactiveShells.every(i=>!after.world.has(i)&&same(whole.j.nodes[i],{children:rows.map(r=>r.rootNode)}));
 record(checks,'Every appended node belongs to exactly the declared floor art',inertShells&&appended.filter(i=>declared.has(i)).every(i=>floorNodes.has(i)&&after.world.has(i)),{declaredArtNodes:declared.size,inertExporterContainers:inactiveShells});
 record(checks,'No animation camera skin light or luminous material is added',same(source.j.animations,whole.j.animations)&&same(source.j.cameras,whole.j.cameras)&&same(source.j.skins,whole.j.skins)&&same(source.j.extensions,whole.j.extensions)&&appended.every(i=>whole.j.nodes[i].camera===undefined&&!whole.j.nodes[i].extensions?.KHR_lights_punctual)&&(whole.j.materials||[]).slice(source.j.materials?.length||0).every(m=>(m.emissiveFactor||[0,0,0]).every(n=>n===0)));
 checks.push(...auditArtPlansR8213(sourcePlans,plans));return checks;
}

function supportAudit(source,whole,six,ix,row,b){
 const m=row.mount||{},normal=m.normal,point=m.surfacePoint,spec=artSpecs.find(s=>s.id===row.id),ids=meshIds(whole,row.rootNode),vertices=ids.flatMap(i=>artTrianglesR8213(whole,i,ix).flatMap(t=>[t.a,t.b,t.c]));
 if(!spec||!near(normal,spec.normal)||!Array.isArray(point)||point.length!==3||!point.every(Number.isFinite)||!same(m.sourceNodes,[spec.support]))return{pass:false,reason:'Source support identity, plane or normal is invalid'};
 const n=new T.Vector3(...normal),surface=new T.Vector3(...point),distances=vertices.map(v=>v.clone().sub(surface).dot(n)),minimum=Math.min(...distances),samples=[],missing=[];
 if(row.kind==='relief'){
  const world=ix.world.get(row.rootNode),u=new T.Vector3(1,0,0).transformDirection(world),v=new T.Vector3(0,1,0).transformDirection(world),front=new T.Vector3(0,0,1).transformDirection(world),inv=world.clone().invert(),local=new T.Box3().setFromPoints(vertices.map(v=>v.clone().applyMatrix4(inv))),center=local.getCenter(new T.Vector3());
  for(const a of[-.499,-.25,0,.25,.499])for(const c of[-.499,-.25,0,.25,.499])samples.push(surface.clone().addScaledVector(u,(local.max.x-local.min.x)*a).addScaledVector(v,(local.max.y-local.min.y)*c));
  const sourceMaterials=source.j.meshes[source.j.nodes[spec.support].mesh].primitives.map(pr=>source.j.materials?.[pr.material]);
  if(m.type!=='wall-standoff'||m.gap<.01||m.gap>.02||!Number.isFinite(m.gap)||Math.abs(minimum-m.gap)>1e-5||front.dot(n)<.999999||ancestorCategory(source.j,spec.support,six)!=='walls'||sourceMaterials.some(mat=>/glass/i.test(mat?.name||''))||Math.abs(center.x)>1e-4||Math.abs(center.y)>1e-4)return{pass:false,reason:'Actual relief back face, orientation or solid-wall support is invalid',minimum,declaredGap:m.gap};
 }else{
  if(m.type!=='cabinet-top'||!Number.isFinite(m.planeY)||Math.abs(point[1]-m.planeY)>1e-5||Math.abs(b.min.y-m.planeY)>1e-5||Math.abs(minimum)>1e-5||ancestorCategory(source.j,spec.support,six)!=='furniture')return{pass:false,reason:'Sculpture base does not contact the retained cabinet top',minimum,actualBottomY:b.min.y,planeY:m.planeY};
  for(const a of[-.499,-.25,0,.25,.499])for(const c of[-.499,-.25,0,.25,.499])samples.push(new T.Vector3((b.min.x+b.max.x)/2+(b.max.x-b.min.x)*a,m.planeY,(b.min.z+b.max.z)/2+(b.max.z-b.min.z)*c));
 }
 for(const p of samples)if(!raycastArtSupportR8213(source,six,m.sourceNodes,p.toArray(),normal).length)missing.push(p.toArray());
 return{pass:missing.length===0,sourceNodes:m.sourceNodes,actualNormalDistance:minimum,samples:samples.length,missing,planePoint:point,normal};
}

export function auditArtGeometryR8213(source,whole,plans,study,sourcePlans){
 const checks=[],ix=indexScene(whole.j),six=indexScene(source.j),p=plans.find(p=>p.id==='a2f20'),previous=sourcePlans.find(p=>p.id==='a2f20'),rows=study.addedComponents||[],floor=ix.find(p.rootName),floorNodes=new Set(descendants(whole.j,floor)),solidSource=six.active.filter(i=>source.j.nodes[i].mesh!==undefined&&!nonSolids.has(ancestorCategory(source.j,i,six))).filter(i=>{const b=meshBounds(source.j,i,six);return b.max.y>75.005&&b.min.y<78.3;}),mountChecks=[];
 record(checks,'Exactly eleven real art components cover eight offices and three retained cabinets',rows.length===11&&new Set(rows.map(r=>r.id)).size===11&&artSpecs.every(s=>rows.some(r=>r.id===s.id&&r.kind===s.kind&&r.zone===s.zone&&r.rootNode>=source.j.nodes.length&&floorNodes.has(r.rootNode)&&whole.j.nodes[r.rootNode]?.extras?.artwork===true&&meshIds(whole,r.rootNode).length>=7)));
 for(const row of rows){
  if(!Number.isInteger(row.rootNode)||!whole.j.nodes[row.rootNode]){record(checks,row.id+'_VALID_ROOT',false);continue;}
  const meshes=meshIds(whole,row.rootNode),actualVertices=new T.Box3().setFromPoints(meshes.flatMap(i=>artTrianglesR8213(whole,i,ix).flatMap(t=>[t.a,t.b,t.c]))),b=actualVertices,conservative=subtreeBounds(whole.j,row.rootNode,ix),rect=[b.min.x,b.min.z,b.max.x,b.max.z],item=p.items?.find(i=>i.id===row.id),zone=p.zones.find(z=>z.id===row.zone),expected={id:row.id,sourceNode:row.rootNode,zone:row.zone,rect:rect.map(v=>+v.toFixed(6)),y:[b.min.y-p.elevation,b.max.y-p.elevation].map(v=>+v.toFixed(6)),kind:row.kind,seats:0,r8213:true,fixedWorkstations:0};
  const accessorsMatch=meshes.every(i=>{const inv=ix.world.get(i).clone().invert(),actual=new T.Box3().setFromPoints(artTrianglesR8213(whole,i,ix).flatMap(t=>[t.a,t.b,t.c]).map(v=>v.clone().applyMatrix4(inv))),declared=new T.Box3();for(const pr of whole.j.meshes[whole.j.nodes[i].mesh].primitives){const a=whole.j.accessors[pr.attributes.POSITION];if(!a.min||!a.max)return false;declared.union(new T.Box3(new T.Vector3(...a.min),new T.Vector3(...a.max)));}return near(array(actual),array(declared));});
  record(checks,row.id+'_ACCESSOR_BOUNDS_MATCH_ACTUAL_TRIANGLE_VERTICES',accessorsMatch&&conservative.clone().expandByScalar(1e-5).containsBox(actualVertices),{actualVertexBounds:array(actualVertices),conservativeBounds:array(conservative)});
  record(checks,row.id+'_ACTUAL_BOUNDS_TRANSFORM_PLAN_AND_ROOM',near(row.bounds,array(b))&&near(row.rect,rect)&&near(row.y,[b.min.y,b.max.y])&&near(row.worldMatrix,ix.world.get(row.rootNode)?.elements)&&row.rootName===whole.j.nodes[row.rootNode].name&&same(item,expected)&&!previous.items.some(i=>i.id===row.id)&&zone&&corners(rect).every(v=>inside(v,zone.poly))&&corners(rect).every(v=>inside(v,p.polygon))&&b.min.y>=75&&b.max.y<78.25,{actualBounds:array(b),expectedItem:expected});
  const boxes=meshIds(whole,row.rootNode).map(i=>shrink(meshBounds(whole.j,i,ix))).filter(b=>!b.isEmpty()),hits=executiveBoxHitsR8212(source,six,solidSource,boxes);
  record(checks,row.id+'_ALL_SOURCE_TRIANGLE_COLLISIONS_WITHOUT_SUPPORT_EXEMPTIONS',hits.length===0,hits);
  let support;try{support=supportAudit(source,whole,six,ix,row,b);}catch(e){support={pass:false,error:e.message};}mountChecks.push({id:row.id,...support});record(checks,row.id+'_REAL_SOURCE_MOUNTING_SURFACE',support.pass,support);
 }
 for(let k=0;k<rows.length;k++){
  const row=rows[k],boxes=meshIds(whole,row.rootNode).map(i=>shrink(meshBounds(whole.j,i,ix))).filter(b=>!b.isEmpty()),other=rows.slice(k+1).flatMap(r=>meshIds(whole,r.rootNode)),hits=executiveBoxHitsR8212(whole,ix,other,boxes);record(checks,row.id+'_OTHER_ART_TRIANGLE_COLLISIONS',hits.length===0,hits);
 }
 const artMeshes=rows.flatMap(r=>meshIds(whole,r.rootNode));
 for(const d of p.doors){const hits=executiveBoxHitsR8212(whole,ix,artMeshes,executiveDoorSweepR8212(d,p.elevation));record(checks,d.id+'_CONTINUOUS_FULL_DOOR_SWEEP',hits.length===0,hits);}
 for(const r of protectedRoutesR828(p)){const inverse=r.world.clone().invert(),wb=r.box.clone().applyMatrix4(r.world),hits=artMeshes.filter(i=>meshBounds(whole.j,i,ix).intersectsBox(wb)&&meshIntersectsBox(whole,i,ix,r.box,inverse));record(checks,r.id+'_PROTECTED_ROUTE_SEGMENT_'+checks.filter(c=>c.id.startsWith(r.id+'_PROTECTED_ROUTE_SEGMENT_')).length,hits.length===0,hits);}
 record(checks,'Art study retains conceptual review boundaries and no engineering approval',study.floorId==='a2f20'&&study.professionalApproval===false&&rows.every(r=>r.professionalApproval===false)&&study.photometryVerified===false&&study.structuralFixingsVerified===false&&study.fullFloorEgressVerified===false);
 return{checks,mountChecks};
}

export function auditArtPublishR8213(previous,build,patch,plans,whole,floorPart,expectedSubset){
 const checks=[],p=plans.find(p=>p.id==='a2f20'),old=previous.assetUpdates||{},current=build.assetUpdates||{};
 record(checks,'Published alias keys exactly preserve the accepted alias inventory',same(Object.keys(old).sort(),Object.keys(current).sort()));
 record(checks,'Every published alias except A2 20F remains deeply identical',Object.keys(old).filter(id=>id!=='a2f20').every(id=>same(old[id],current[id])));
 record(checks,'Published source scope version and review flags are exact',build.version===version&&build.modelVersion===version&&build.sourceVersion==='R8.2.12'&&build.sourceWhole===previous.whole&&build.sourceWholeR8212===previous.whole&&patch.sourceWhole===previous.whole&&build.sourceSHA===R8213_VALIDATION_SOURCE_SHA&&same(build.changedFloors,['a2f20'])&&build.updatedFloors===1&&build.shaftStatus==='WITHDRAWN'&&build.professionalApproval===false&&same(build.overviewRootNames,previous.overviewRootNames));
 record(checks,'Published whole bytes match content address and wholeSHA',sha(whole.b)===path.basename(build.whole,'.glb')&&build.wholeSHA===sha(whole.b));
 record(checks,'Current 20F alias changes and names its actual floor bytes',current[p.id]!==old[p.id]&&sha(floorPart.b)===path.basename(current[p.id]||'','.glb'));
 record(checks,'Published 20F exactly matches the current whole subset and retained core',same(floorPart.j,expectedSubset.j)&&floorPart.bin.equals(expectedSubset.bin));return checks;
}

export async function validateR8213(root,{local=false}={}){
 const get=async f=>JSON.parse(await fs.readFile(path.join(root,f),'utf8'));
 await restoreR823Whole(root,'数据/R8212/build.json');await restoreR823Whole(root,'数据/R8211/build.json');
 const patch=await get('数据/R8213/patch.json'),study=await get('数据/R8213/art-study.json'),plans=await get('数据/R8213/plans.json'),sourcePlans=await get('数据/R8212/plans.json'),previous=await get('数据/R8212/build.json'),build=local?null:await get('数据/R8213/build.json'),source=await read(root+'/发布'+patch.sourceWhole),whole=await read(local?root+'/模型/R8213/patch-preview.glb':root+'/发布'+build.whole),preservation=auditArtPreservationR8213(source,whole,patch,study,sourcePlans,plans),geometry=auditArtGeometryR8213(source,whole,plans,study,sourcePlans),legacyBuild=await get('数据/R8211/build.json'),legacySource=await read(root+'/发布'+legacyBuild.whole),legacyStudy=await get('数据/R8212/executive-study.json'),legacyPlans=await get('数据/R8211/plans.json'),legacy=auditExecutiveGeometryR8212(legacySource,whole,sourcePlans,legacyStudy,legacyPlans),checks=[...preservation,...geometry.checks,...legacy.checks.map(c=>({...c,id:'RETAINED_R8212_'+c.id}))];
 if(!local){
  const p=plans.find(p=>p.id==='a2f20'),ix=indexScene(whole.j),roots=[ix.find(p.rootName)];if(p.coreSource)roots.push(ix.find(p.coreSource));const saved=roots.map(i=>[i,whole.j.nodes[i]]);let expected;
  try{for(const i of roots){whole.j.nodes[i]={...whole.j.nodes[i],matrix:ix.world.get(i).toArray()};delete whole.j.nodes[i].translation;delete whole.j.nodes[i].rotation;delete whole.j.nodes[i].scale;}expected=subset(whole,roots);}finally{for(const[i,n]of saved)whole.j.nodes[i]=n;}
  checks.push(...auditArtPublishR8213(previous,build,patch,plans,whole,await read(root+'/发布'+build.assetUpdates.a2f20),expected));
 }
 const report={version,passed:checks.every(c=>c.pass),validatedWholeSHA:sha(whole.b),sourceSHA:sha(source.b),checks,changedFloors:['a2f20'],mountChecks:geometry.mountChecks,derivedChairProbes:legacy.derivedChairProbes,artCount:study.addedComponents.length,professionalApproval:false,note:R8213_PROFESSIONAL_NOTE};
 await fs.mkdir(root+'/验证/R8213',{recursive:true});await fs.writeFile(root+'/验证/R8213/'+(local?'local-geometry.json':'validation-report.json'),JSON.stringify(report,null,2)+'\n');if(local)await fs.writeFile(root+'/验证/R8213/validation-report.json',JSON.stringify(report,null,2)+'\n');return report;
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===path.resolve(process.argv[1])){const r=await validateR8213(path.resolve(import.meta.dirname,'..'),{local:process.argv.includes('--local')});console.log(JSON.stringify({passed:r.passed,checks:r.checks.length,failed:r.checks.filter(c=>!c.pass),validatedWholeSHA:r.validatedWholeSHA}));if(!r.passed)process.exitCode=1;}
