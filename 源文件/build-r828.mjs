import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import * as T from 'three';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {read,write,append} from './glb-append.mjs';
import {saveSubset} from './glb-subset.mjs';
import {indexScene,descendants,subtreeBounds,meshIntersectsBox} from './r82-geometry.mjs';
import {inside,corners} from './r821-geometry.mjs';
import {restoreR823Whole} from './r823-resource.mjs';
import {interiorAssembly,interiorLighting} from './r828-components.mjs';
import {R828_VERSION,R828_NOTE,roundR828,rectR828,officePlansR828,candidateAmenitiesR828,protectedRoutesR828,sourceSolidsR828,geometryHitsR828,objectMeshBoxesR828,containsR828,overlapsR828} from './r828-interior.mjs';
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const localMatrix=n=>n.matrix?new T.Matrix4().fromArray(n.matrix):new T.Matrix4().compose(new T.Vector3(...n.translation||[0,0,0]),new T.Quaternion(...n.rotation||[0,0,0,1]),new T.Vector3(...n.scale||[1,1,1]));
const boxData=b=>[b.min.x,b.min.y,b.min.z,b.max.x,b.max.y,b.max.z].map(roundR828);
export async function buildR828(root){
 const get=async p=>JSON.parse(await fs.readFile(path.join(root,p),'utf8')),put=async(p,d)=>fs.writeFile(path.join(root,p),JSON.stringify(d,null,2)+'\n');
 for(const folder of ['模型/R828','数据/R828','验证/R828'])await fs.mkdir(path.join(root,folder),{recursive:true});
 await restoreR823Whole(root,'数据/R827/build.json');
 const previous=await get('数据/R827/build.json'),source=await read(root+'/发布'+previous.whole),original=await get('数据/R824/plans.json'),plans=officePlansR828(await get('数据/R827/plans.json'),original),bridge=await get('数据/R827/bridge-study.json');
 if(sha(source.b)!==path.basename(previous.whole,'.glb'))throw Error('R827 source hash differs');
 const j=structuredClone(source.j),ix=indexScene(source.j),solids=sourceSolidsR828(source,ix),geometry=new T.Group(),bindings=[],changes=[],skipped=[],mutable=new Set();
 const office=plans.filter(p=>['A1','A2'].includes(p.tower)&&p.floor>=5&&p.floor<=20);
 for(const p of office){
  const old=original.find(q=>q.id===p.id);if(!old)throw Error('Office source plan absent '+p.id);
  const floor=ix.find(p.rootName),ids=descendants(j,floor),routes=protectedRoutesR828(p),floorSolids=solids.filter(s=>s.box.max.y>p.elevation+.005&&s.box.min.y<p.elevation+3.3);
  p.interiorUpdates=[];p.interiorLighting=[];p.interiorUpdateTheme=p.designTheme||p.name[0];
  p.interiorScope={boundary:'Current declared polygon',routeCoverage:p.routes?.length?'DECLARED_ROUTE_SEGMENTS_ONLY':'NO_DECLARED_ROUTE_DATA_GEOMETRY_ONLY',fullBfsVerified:false,lightingPhotometryVerified:false,professionalApproval:false};
  for(const c of candidateAmenitiesR828(p,old)){
   if(p.interiorUpdates.length>=3)break;
   const matches=ids.filter(i=>j.nodes[i].extras?.assetId===c.id&&j.nodes[i].extras?.r824);if(matches.length!==1){skipped.push({floorId:p.id,id:c.id,reason:'Original R824 amenity node is absent or ambiguous'});continue;}
   const oldNode=matches[0],parent=ix.parent.get(oldNode),excluded=new Set(descendants(source.j,oldNode)),before=rectR828(subtreeBounds(source.j,oldNode,ix));
   const width=before[2]-before[0],depth=before[3]-before[1],cx=(before[0]+before[2])/2,cz=(before[1]+before[3])/2,type=c.type,variant=p.designVariant??p.floor%4;
   const assembly=interiorAssembly(type,width,depth,variant),lighting=interiorLighting(width,depth,[assembly.lamp[0],assembly.lamp[1]+.06,assembly.lamp[2]],variant,2.53),f=assembly.furniture,l=lighting.group;
   f.position.set(cx,.06,cz);l.position.set(cx,0,cz);
   const furnitureBoxes=objectMeshBoxesR828(f,p.elevation),lightBoxes=objectMeshBoxesR828(l,p.elevation),boxes=[...furnitureBoxes,...lightBoxes],after=rectR828(new T.Box3().setFromObject(f)),op=c.operationRect||[before[0]-.2,before[1]-.25,before[2]+.2,before[3]+.35];
   const reason=[];
   if(!containsR828(before,after))reason.push('New assembly exceeds retained physical footprint');
   if(!corners(after).every(v=>inside(v,p.polygon)))reason.push('New furniture exceeds floor polygon');
   if(!corners(op).every(v=>inside(v,p.polygon)))reason.push('Retained operation envelope exceeds floor polygon');
   const hits=geometryHitsR828(source,ix,floorSolids,boxes,excluded);if(hits.length)reason.push('Proposed mesh envelope meets existing triangle surfaces: '+hits.join(','));
   const routeHits=routes.filter(r=>boxes.some(b=>b.clone().applyMatrix4(r.world.clone().invert()).intersectsBox(r.box))).map(r=>r.id);if(routeHits.length)reason.push('Declared route intersects new assembly: '+routeHits.join(','));
   const doorHits=(p.doors||[]).filter(d=>d.hinge&&d.width&&overlapsR828(after,[d.hinge[0]-d.width-.08,d.hinge[1]-d.width-.08,d.hinge[0]+d.width+.08,d.hinge[1]+d.width+.08])).map(d=>d.id);if(doorHits.length)reason.push('Conservative door-swing square overlaps furniture: '+doorHits.join(','));
   // Existing declared operating bays are retained; they are not counted as a new
   // route network. Only solid intrusion in the occupied head-height band is checked.
   const operationBox=new T.Box3(new T.Vector3(op[0],p.elevation+.14,op[1]),new T.Vector3(op[2],p.elevation+2.2,op[3]));
   const operationHits=geometryHitsR828(source,ix,floorSolids,[operationBox],excluded);if(operationHits.length)reason.push('Retained operation bay contains other triangle surfaces: '+operationHits.join(','));
   if(reason.length){skipped.push({floorId:p.id,id:c.id,type,reasons:reason});continue;}
   const updateId='R828_'+p.id+'_'+c.id,fName=updateId+'_FURNITURE',lName=updateId+'_LIGHTING';
   f.name=fName;f.userData={...f.userData,category:'furniture',r828:true,role:'interiorFurniture',assetId:c.id,zoneId:c.zone,operationRect:op};
   l.name=lName;l.userData={category:'lighting',r828:true,role:'interiorLighting',assetId:'R828_LIGHT_'+c.id,zoneId:c.zone};
   geometry.add(f,l);bindings.push({name:fName,parent,p,kind:'furniture',oldNode},{name:lName,parent,p,kind:'lighting',oldNode});
   j.nodes[parent].children=j.nodes[parent].children.filter(i=>i!==oldNode);mutable.add(parent);
   const row={floorId:p.id,id:updateId,sourceAssetId:c.id,name:p.interiorUpdateTheme+' · '+({reading:'双席阅读角',studio:'双席协作站',social:'分体会客组合',bench:'独立坐凳与充电桌',storage:'开放资料收纳',display:'协作书写与资料柜'}[type]),type,description:assembly.description,summary:assembly.description,oldNode,newNode:null,lightingNode:null,beforeRect:before,afterRect:after.map(roundR828),operationRect:op.map(roundR828),zone:c.zone,position:[cx,cz].map(roundR828),sharedSeatsBefore:c.sharedSeats??old.items.find(a=>a.id===c.id)?.seats??0,sharedSeats:assembly.seats,operation:'UNREFERENCE_OLD_ASSEMBLY_APPEND_NEW_ASSEMBLY',collisionProbes:boxes.map(boxData),operationProbe:boxData(operationBox),routeIds:[...new Set(routes.map(r=>r.id))],professionalApproval:false};
   p.interiorUpdates.push(row);changes.push(row);
   const [lx,ly,lz]=assembly.lamp,dz=Math.min(.18,depth*.18),fixtures=[{id:updateId+'_TASK',type:'SHIELDED_READING_TASK',position:[cx+lx-.035,p.elevation+ly+.06+.304,cz+lz]},{id:updateId+'_LINE_A',type:'DOWNWARD_LINEAR',position:[cx,p.elevation+2.535,cz-dz]},{id:updateId+'_LINE_B',type:'DOWNWARD_LINEAR',position:[cx,p.elevation+2.535,cz+dz]}].map(q=>({...q,position:q.position.map(roundR828),conceptOnly:true}));
   p.interiorLighting.push({id:updateId+'_LIGHTING',updateId,position:[cx,p.elevation+2.535,cz].map(roundR828),fixtureCount:3,taskFixtures:1,overheadFixtures:2,fixtures,category:'lighting',bottomHeight:2.53,photometryVerified:false,note:lighting.note});
  }
  if(!p.interiorUpdates.length){await put('数据/R828/build-blocked.json',{floor:p.id,skipped});throw Error('No safe actual interior update achieved '+p.id);}
  const focus=p.interiorUpdates[0];p.focusViews={...(p.focusViews||{}),INTERIOR:{position:[focus.position[0]+2.4,p.elevation+2.3,focus.position[1]-2.8],target:[focus.position[0],p.elevation+.9,focus.position[1]]}};
  console.log(JSON.stringify({floor:p.id,updates:p.interiorUpdates.length,fixtures:p.interiorLighting.length*3}));
 }
 globalThis.FileReader=class{readAsArrayBuffer(b){b.arrayBuffer().then(v=>{this.result=v;this.onloadend?.()})}};
 const componentFile=path.join(root,'模型/R828/components.glb');await fs.writeFile(componentFile,Buffer.from(await new GLTFExporter().parseAsync(geometry,{binary:true})));
 const bins=[source.bin],added=append(j,await read(componentFile),bins),templates=new Map(j.nodes[added.roots[0]].children.map(i=>[j.nodes[i].name,i]));
 for(const b of bindings){const i=templates.get(b.name);if(!Number.isInteger(i))throw Error('Missing exported binding '+b.name);const n=j.nodes[i],world=new T.Matrix4().makeTranslation(0,b.p.elevation,0).multiply(localMatrix(n));n.matrix=ix.world.get(b.parent).clone().invert().multiply(world).toArray();delete n.translation;delete n.rotation;delete n.scale;(j.nodes[b.parent].children??=[]).push(i);const row=b.p.interiorUpdates.find(r=>r.oldNode===b.oldNode);row[b.kind==='furniture'?'newNode':'lightingNode']=i;}
 const combined={j,bin:Buffer.concat(bins)},after=indexScene(j);
 for(const p of plans){const floor=after.find(p.rootName);p.floorRoot=floor;p.items=descendants(j,floor).filter(i=>j.nodes[i].extras?.assetId&&j.nodes[i].extras?.category!=='lighting').map(i=>{const n=j.nodes[i],b=subtreeBounds(j,i,after);return {id:n.extras.assetId,zone:n.extras.zoneId,rect:rectR828(b),y:[b.min.y-p.elevation,b.max.y-p.elevation].map(roundR828),sourceNode:i,r828:!!n.extras.r828,...(n.extras.operationRect?{operationRect:n.extras.operationRect}:{}),...(n.extras.seats?{seats:n.extras.seats}:{}),...(n.extras.fixedWorkstations?{fixedWorkstations:n.extras.fixedWorkstations}:{})};});
  const roots=[floor];if(p.coreSource){const i=after.find(p.coreSource);if(!roots.includes(i))roots.push(i);}const own=new Set(descendants(j,floor));for(const i of bridge.floorRoots?.[p.id]||[])if(!roots.includes(i)&&!own.has(i))roots.push(i);
  const saved=roots.map(i=>[i,structuredClone(j.nodes[i])]);for(const i of roots){j.nodes[i].matrix=after.world.get(i).toArray();delete j.nodes[i].translation;delete j.nodes[i].rotation;delete j.nodes[i].scale;}await saveSubset(path.join(root,'模型/R828/'+p.id+'.glb'),combined,roots);for(const[i,n]of saved)j.nodes[i]=n;await put('数据/R828/'+p.id+'-plan.json',p);
 }
 for(const [name,roots]of[['bridge-overview',bridge.bridges.map(b=>b.root)],['bridge-special',[...new Set(Object.values(bridge.floorRoots||{}).flat())]]]){const saved=roots.map(i=>[i,structuredClone(j.nodes[i])]);for(const i of roots){j.nodes[i].matrix=after.world.get(i).toArray();delete j.nodes[i].translation;delete j.nodes[i].rotation;delete j.nodes[i].scale;}await saveSubset(path.join(root,'模型/R828/'+name+'.glb'),combined,roots);for(const[i,n]of saved)j.nodes[i]=n;}
 await write(path.join(root,'模型/R828/patch-preview.glb'),j,combined.bin);
 const study={version:R828_VERSION,sourceVersion:'R8.2.7',sourceWhole:previous.whole,updatedFloors:office.map(p=>({id:p.id,tower:p.tower,floor:p.floor,rootName:p.rootName,viewId:p.viewId||p.id,name:p.name,theme:p.interiorUpdateTheme,updates:p.interiorUpdates.length,lightGroups:p.interiorLighting.length,lightFixtures:p.interiorLighting.reduce((n,l)=>n+l.fixtureCount,0),fixedWorkstations:p.fixedWorkstations,routeCoverage:p.interiorScope.routeCoverage,fullBfsVerified:false})),changes,skipped,actualUpdatedFloors:office.length,actualFurnitureAssemblies:changes.length,actualLightGroups:changes.length,actualLightFixtures:changes.length*3,lightingPhotometryVerified:false,fixedWorkstationsPreserved:true,shaftStatus:'WITHDRAWN',uncovered:[22,23,24].map(floor=>({tower:'A2',floor,status:'UNASSESSED',reason:'缺完整平面数据；不属于本次办公层更新覆盖范围'})),professionalApproval:false,note:R828_NOTE};
 const patch={version:R828_VERSION,sourceWhole:previous.whole,sourceSHA:sha(source.b),sourceVersion:'R8.2.7',mutableNodes:[...mutable],changedFloors:office.map(p=>p.id),removedReferences:changes.map(c=>({oldNode:c.oldNode,newNode:c.newNode,lightingNode:c.lightingNode})),originalBinaryPreserved:true,shaftStatus:'WITHDRAWN',professionalApproval:false,note:R828_NOTE};
 const withdrawal=await get('数据/R827/withdrawal-study.json');withdrawal.version=R828_VERSION;withdrawal.retainedFrom='R8.2.7';withdrawal.restorationRecordScope='Historical R827 withdrawal record; office amenities are subsequently updated in R828';withdrawal.restoredFloors=withdrawal.restoredFloors.map(r=>({...r,historicalRestorationStatus:r.status,status:r.floor>=5&&r.floor<=20?'R828_INTERIOR_UPDATE_SV1_WITHDRAWN':'R827_LAYOUT_RETAINED'}));await put('数据/R828/withdrawal-study.json',withdrawal);
 await put('数据/R828/plans.json',plans);await put('数据/R828/patch.json',patch);await put('数据/R828/interior-study.json',study);await put('数据/R828/bridge-study.json',{...bridge,version:R828_VERSION,retainedFrom:'R8.2.7'});
 return {version:R828_VERSION,plans:plans.length,updatedFloors:office.length,assemblies:changes.length,fixtures:changes.length*3,skipped:skipped.length,shaftStatus:'WITHDRAWN'};
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===path.resolve(process.argv[1]))console.log(JSON.stringify(await buildR828(path.resolve(import.meta.dirname,'..'))));
