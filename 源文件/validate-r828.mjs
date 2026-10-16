import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import * as T from 'three';
import {read} from './glb-append.mjs';
import {indexScene,descendants,subtreeBounds,meshBounds,meshIntersectsBox} from './r82-geometry.mjs';
import {inside,corners} from './r821-geometry.mjs';
import {restoreR823Whole} from './r823-resource.mjs';
import {auditPreservation,auditRawTransforms} from './validate-r826.mjs';
import {auditRetainedBridges} from './validate-r827.mjs';
import {R828_VERSION,R828_NOTE,rectR828,containsR828,overlapsR828,protectedRoutesR828,sourceSolidsR828,geometryHitsR828} from './r828-interior.mjs';
const sha=b=>crypto.createHash('sha256').update(b).digest('hex'),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b),near=(a,b,t=.0001)=>a.length===b.length&&a.every((v,i)=>Math.abs(v-b[i])<t);
const record=(checks,id,pass,detail)=>checks.push({id,pass:!!pass,...(detail===undefined?{}:{detail})});
export function auditInteriorPreservation(source,whole,patch,study){
 const checks=[...auditPreservation(source,whole,patch),...auditRawTransforms(whole.j)],before=indexScene(source.j),after=indexScene(whole.j),selected=new Set(study.changes.map(c=>c.oldNode)),expectedParents=new Set(study.changes.map(c=>before.parent.get(c.oldNode)));
 record(checks,'Only selected amenity parents are declared mutable',same([...expectedParents].sort((a,b)=>a-b),[...patch.mutableNodes].sort((a,b)=>a-b)));
 for(const parent of expectedParents){const a=source.j.nodes[parent],b=whole.j.nodes[parent],strip=n=>Object.fromEntries(Object.entries(n).filter(([k])=>k!=='children')),expected=(a.children||[]).filter(i=>!selected.has(i)),original=(b.children||[]).filter(i=>i<source.j.nodes.length);record(checks,'Parent '+parent+' only detaches selected amenity references and appends new groups',same(strip(a),strip(b))&&same(expected,original));}
 record(checks,'Original scene roots and all original world transforms are retained',same(source.j.scenes,whole.j.scenes)&&before.active.every(i=>selected.has(i)||!after.world.has(i)||near(before.world.get(i).elements,after.world.get(i).elements)));
 const removed=new Set(study.changes.flatMap(c=>descendants(source.j,c.oldNode))),unexpected=before.active.filter(i=>!after.world.has(i)&&!removed.has(i));
 record(checks,'Only the selected original amenity subtrees lose active references',unexpected.length===0&&[...removed].every(i=>!after.world.has(i)),unexpected);
 record(checks,'Withdrawn SV1 shaft, landings and dedicated freight routes stay inactive',!after.active.some(i=>/R826_(?:SV1|ROUTE_.*SV1)|SV1_(?:SHAFT|PIT|HEADROOM)/.test(whole.j.nodes[i].name||'')));
 record(checks,'Interior updates never target fixed workstation, structure or core resources',study.changes.every(c=>{const n=source.j.nodes[c.oldNode],ids=descendants(source.j,c.oldNode);return n.extras?.r824===true&&!n.extras?.fixedWorkstations&&ids.every(i=>!source.j.nodes[i].extras?.fixedWorkstations)&&['AMENITY_','VIP_LOUNGE_','EXEC_LIBRARY','EXEC_LOUNGE','EXEC_ARCHIVE'].some(prefix=>(n.extras.assetId||'').startsWith(prefix));}));
 record(checks,'All current finite world transforms are present',after.active.every(i=>after.world.get(i).elements.every(Number.isFinite)));
 return checks;
}
export function auditInteriorGeometry(whole,plans,study){
 const checks=[],ix=indexScene(whole.j),solids=sourceSolidsR828(whole,ix),office=plans.filter(p=>['A1','A2'].includes(p.tower)&&p.floor>=5&&p.floor<=20);
 record(checks,'Exactly 32 identified office floors receive actual current revision geometry',office.length===32&&new Set(office.map(p=>p.id)).size===32&&office.every(p=>p.interiorUpdates?.length>0));
 record(checks,'Exactly 50 current plans retain tower aliases and unavailable-floor metadata',plans.length===50&&plans.every(p=>p.version===R828_VERSION&&p.rootName&&p.id)&&[22,23,24].every(f=>plans.some(p=>p.tower==='A2'&&p.floor===f&&p.p0.planCoverage==='UNASSESSED')));
 record(checks,'Recorded furniture and real fixture counts match plan records',study.actualFurnitureAssemblies===office.reduce((n,p)=>n+p.interiorUpdates.length,0)&&study.actualLightFixtures===office.reduce((n,p)=>n+p.interiorLighting.reduce((m,l)=>m+l.fixtures.length,0),0));
 for(const p of office){const routes=protectedRoutesR828(p),floorSolids=solids.filter(s=>s.box.max.y>p.elevation+.005&&s.box.min.y<p.elevation+3.3);for(const c of p.interiorUpdates){
  const ids=[...descendants(whole.j,c.newNode),...descendants(whole.j,c.lightingNode)],own=new Set(ids),boxes=ids.filter(i=>whole.j.nodes[i].mesh!==undefined).map(i=>meshBounds(whole.j,i,ix)),actual=rectR828(subtreeBounds(whole.j,c.newNode,ix));
  record(checks,c.id+'_ACTUAL_REPLACEMENT',ix.world.has(c.newNode)&&ix.world.has(c.lightingNode)&&!ix.world.has(c.oldNode)&&whole.j.nodes[c.newNode].extras?.r828===true&&whole.j.nodes[c.lightingNode].extras?.category==='lighting'&&whole.j.nodes[c.lightingNode].extras?.role==='interiorLighting'&&near(c.afterRect,actual));
  const hits=geometryHitsR828(whole,ix,floorSolids,boxes,own),operation=c.operationProbe,opBox=new T.Box3(new T.Vector3(...operation.slice(0,3)),new T.Vector3(...operation.slice(3))),opHits=geometryHitsR828(whole,ix,floorSolids,[opBox],own);
  const routeHits=routes.filter(r=>boxes.some(b=>b.clone().applyMatrix4(r.world.clone().invert()).intersectsBox(r.box))).map(r=>r.id),doorHits=(p.doors||[]).filter(d=>d.hinge&&d.width&&overlapsR828(actual,[d.hinge[0]-d.width-.08,d.hinge[1]-d.width-.08,d.hinge[0]+d.width+.08,d.hinge[1]+d.width+.08])).map(d=>d.id);
  record(checks,c.id+'_TRIANGLES_BOUNDS_DOORS_ROUTES',hits.length===0&&opHits.length===0&&routeHits.length===0&&doorHits.length===0&&containsR828(c.beforeRect,actual)&&corners(actual).every(v=>inside(v,p.polygon))&&corners(c.operationRect).every(v=>inside(v,p.polygon)),{solidTriangleHits:hits,operationTriangleHits:opHits,declaredRouteHits:routeHits,conservativeDoorSwingHits:doorHits});
 }
  const lightNodes=p.interiorUpdates.map(c=>c.lightingNode),badParent=lightNodes.filter(i=>{for(let k=i;k!==undefined&&k!==null;k=ix.parent.get(k))if(whole.j.nodes[k].extras?.category==='ceiling')return true;return false;});
  const fixtureGeometry=p.interiorLighting.map(l=>{const update=p.interiorUpdates.find(c=>c.id===l.updateId),emitters=descendants(whole.j,update.lightingNode).filter(i=>whole.j.nodes[i].mesh!==undefined&&whole.j.meshes[whole.j.nodes[i].mesh].primitives.some(pr=>whole.j.materials?.[pr.material]?.emissiveFactor?.some(v=>v>0)));return {id:l.id,fixtures:l.fixtures.map(f=>{const pos=new T.Vector3(...f.position),box=new T.Box3(pos.clone().addScalar(-.015),pos.clone().addScalar(.015));return {id:f.id,emitterTriangleFound:emitters.some(i=>meshIntersectsBox(whole,i,ix,box))};})};});
  record(checks,p.id+'_CONCEPT_LIGHTING_AND_SEATS',badParent.length===0&&p.interiorLighting.length===p.interiorUpdates.length&&p.interiorLighting.every(l=>l.fixtureCount===3&&l.fixtures.length===3&&l.fixtures.every(f=>f.position.length===3&&f.position.every(Number.isFinite))&&l.photometryVerified===false)&&p.interiorUpdates.every(c=>c.sharedSeats===c.sharedSeatsBefore)&&fixtureGeometry.every(l=>l.fixtures.every(f=>f.emitterTriangleFound)),{fixtures:p.interiorLighting.reduce((n,l)=>n+l.fixtures.length,0),ceilingParents:badParent,fixtureGeometry});
  record(checks,p.id+'_HONEST_COVERAGE',p.interiorScope.fullBfsVerified===false&&p.interiorScope.lightingPhotometryVerified===false&&p.interiorScope.professionalApproval===false&&p.interiorScope.routeCoverage===((p.routes||[]).length?'DECLARED_ROUTE_SEGMENTS_ONLY':'NO_DECLARED_ROUTE_DATA_GEOMETRY_ONLY'));
 }
 record(checks,'No photometric, professional or replacement freight approval is claimed',study.professionalApproval===false&&study.lightingPhotometryVerified===false&&study.shaftStatus==='WITHDRAWN'&&study.uncovered.length===3&&[22,23,24].every(f=>study.uncovered.some(r=>r.floor===f&&r.status==='UNASSESSED')));
 return checks;
}
export async function validateR828(root,{local=false}={}){
 const get=async p=>JSON.parse(await fs.readFile(path.join(root,p),'utf8'));await restoreR823Whole(root,'数据/R827/build.json');if(!local)await restoreR823Whole(root,'数据/R828/build.json');
 const previous=await get('数据/R827/build.json'),patch=await get('数据/R828/patch.json'),study=await get('数据/R828/interior-study.json'),plans=await get('数据/R828/plans.json'),bridge=await get('数据/R828/bridge-study.json'),original=await get('数据/R824/plans.json'),build=local?null:await get('数据/R828/build.json');
 const source=await read(root+'/发布'+previous.whole),whole=await read(local?path.join(root,'模型/R828/patch-preview.glb'):root+'/发布'+build.whole),checks=auditInteriorPreservation(source,whole,patch,study),interior=auditInteriorGeometry(whole,plans,study),bridgeChecks=auditRetainedBridges(whole,bridge);
 record(checks,'R827 is the exact sole current model source',sha(source.b)===patch.sourceSHA&&patch.sourceWhole===previous.whole&&patch.sourceVersion==='R8.2.7');
 record(checks,'Fixed office workstation counts and declared route records are unchanged',original.every(o=>{const p=plans.find(p=>p.id===o.id);return p&&same(p.workstations,o.workstations)&&same(p.fixedWorkstations,o.fixedWorkstations)&&same(p.routes,o.routes)&&same(p.doors,o.doors);}));
 record(checks,'All 13 retained bridge triangle checks pass against current scene',bridgeChecks.length===13&&bridgeChecks.every(c=>c.pass));
 checks.push(...interior);
 if(!local)record(checks,'Published whole hash and 50 asset aliases are current',sha(whole.b)===path.basename(build.whole,'.glb')&&build.version===R828_VERSION&&plans.every(p=>build.assetUpdates[p.viewId||p.id])&&build.shaftStatus==='WITHDRAWN');
 const report={version:R828_VERSION,passed:checks.every(c=>c.pass),validatedWholeSHA:sha(whole.b),checks,updatedFloors:study.actualUpdatedFloors,furnitureAssemblies:study.actualFurnitureAssemblies,lightGroups:study.actualLightGroups,lightFixtures:study.actualLightFixtures,skipped:study.skipped,shaftStatus:'WITHDRAWN',uncovered:study.uncovered,professionalApproval:false,limitations:['灯具为概念几何和发光材质；未计算照度、眩光、回路和配电','仅校核声明路径及原几何局部净空；A1缺路径处没有完整BFS可达性认证','22—24F缺完整平面，不属于本次办公层更新覆盖范围','替代货运方案仍待重新设计；桥廊和专业接口待确认'],note:R828_NOTE},dir=path.join(root,'验证/R828');await fs.mkdir(dir,{recursive:true});
 await fs.writeFile(path.join(dir,local?'local-geometry.json':'validation-report.json'),JSON.stringify(report,null,2)+'\n');await fs.writeFile(path.join(dir,'interior-geometry.json'),JSON.stringify({version:R828_VERSION,passed:interior.every(c=>c.pass),validatedWholeSHA:sha(whole.b),checks:interior,professionalApproval:false},null,2)+'\n');await fs.writeFile(path.join(dir,'bridge-geometry.json'),JSON.stringify({version:R828_VERSION,passed:bridgeChecks.every(c=>c.pass),validatedWholeSHA:sha(whole.b),checks:bridgeChecks,professionalApproval:false},null,2)+'\n');
 return report;
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===path.resolve(process.argv[1])){const report=await validateR828(path.resolve(import.meta.dirname,'..'),{local:process.argv.includes('--local')});console.log(JSON.stringify({passed:report.passed,checks:report.checks.length,failed:report.checks.filter(c=>!c.pass),professionalApproval:false}));if(!report.passed)process.exitCode=1;}
