import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import * as T from 'three';
import {read} from './glb-append.mjs';
import {indexScene,descendants,meshBounds,ancestorCategory,meshIntersectsBox} from './r82-geometry.mjs';
import {restoreR823Whole} from './r823-resource.mjs';
import {auditPreservation,auditRawTransforms,replayBoxHits,BASELINE_SHA} from './validate-r826.mjs';
import {R827_NOTE,R827_VERSION} from './r827-withdrawal.mjs';

const sha=b=>crypto.createHash('sha256').update(b).digest('hex'),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b),record=(a,id,pass,detail)=>a.push({id,pass:!!pass,...(detail===undefined?{}:{detail})});
export function auditWithdrawal(base,source,whole,patch,study,bridge,plans){
 const checks=[...auditPreservation(source,whole,patch),...auditRawTransforms(whole.j)],before=indexScene(source.j),after=indexScene(whole.j),baseline=indexScene(base.j),bridgeMutable=new Set(bridge.mutableNodes||[]),restored=new Set(study.restoredNodeIds||[]),badOriginal=[];
 for(let i=0;i<base.j.nodes.length;i++)if(!bridgeMutable.has(i)&&!same(base.j.nodes[i],whole.j.nodes[i]))badOriginal.push(i);
 record(checks,'All original non-bridge node references and transforms match frozen R824',badOriginal.length===0,badOriginal);
 record(checks,'Accepted R826 binary library remains byte-identical',whole.bin.equals(source.bin));
 record(checks,'Current shaft decision is withdrawn and freight closure is not claimed',study.status==='WITHDRAWN'&&study.shaft?.status==='WITHDRAWN'&&study.shaft.activeGeometry===false&&study.shaft.operatingLift===false&&study.currentFreightClosureVerified===false&&study.professionalApproval===false);
 record(checks,'Every restored node is identified by the revision patch',same([...restored].sort((a,b)=>a-b),[...(patch.mutableNodes||[])].sort((a,b)=>a-b)));
 const removed=study.removedActiveNodeIds||[];
 record(checks,'Rejected accepted additions no longer participate in scene traversal',(study.rejectedAdditionNodeIds||[]).length>0&&study.rejectedAdditionNodeIds.every(i=>before.world.has(i)&&!after.world.has(i)));
 record(checks,'Recorded removed active nodes retain their resource entries',removed.every(i=>before.world.has(i)&&!after.world.has(i)&&same(source.j.nodes[i],whole.j.nodes[i])));
 const allowedNew=new Set();for(const b of bridge.bridges||[])for(const i of descendants(whole.j,b.root))allowedNew.add(i);for(const r of bridge.replacements||[])if(Number.isInteger(r.replacementNode))for(const i of descendants(whole.j,r.replacementNode))allowedNew.add(i);
 const unexpected=after.active.filter(i=>i>=base.j.nodes.length&&!allowedNew.has(i));
 record(checks,'Only retained bridge additions are active',unexpected.length===0,unexpected);
 const shaftNamed=after.active.filter(i=>/R826_(?:SV1|ROUTE_.*SV1)|SV1_(?:SHAFT|PIT|HEADROOM)/.test(whole.j.nodes[i].name||''));
 record(checks,'Active scene contains no rejected SV1 shaft, landing or dedicated route nodes',shaftNamed.length===0,shaftNamed);
 record(checks,'Every active node has a finite world transform',after.active.every(i=>after.world.get(i).elements.every(Number.isFinite)));
 const expectedFloors=[...Array.from({length:20},(_,i)=>i+1),26,27,28,29];
 record(checks,'All 24 historical conflict floors now record baseline restoration only',study.restoredFloors.length===24&&expectedFloors.every(f=>study.restoredFloors.some(r=>r.floor===f&&r.status==='BASELINE_LAYOUT_RESTORED'&&r.currentShaftClearance==='NOT_APPLICABLE_WITHDRAWN')));
 for(const row of study.restoredFloors){
  const root=baseline.find(row.rootName),ids=descendants(base.j,root),bad=ids.filter(i=>!after.world.has(i)||!same(base.j.nodes[i],whole.j.nodes[i])||!same(baseline.world.get(i).toArray(),after.world.get(i)?.toArray()));
  record(checks,row.floor+'F affected original geometry and placement restored',bad.length===0,bad);
 }
 record(checks,'All four altered hotel wet rooms record baseline restoration',study.restoredWetRooms.length===4&&[26,27,28,29].every(f=>study.restoredWetRooms.some(r=>r.floor===f&&r.room===f+'06'&&r.status==='BASELINE_LAYOUT_RESTORED')));
 record(checks,'32 former landing expressions and 14 dedicated freight routes are withdrawn',study.withdrawnLandingCount===32&&study.withdrawnRouteCount===14);
 record(checks,'22–24F coverage remains unassessed',study.uncovered.length===3&&[22,23,24].every(f=>study.uncovered.some(r=>r.floor===f&&r.status==='UNASSESSED')));
 record(checks,'Current plan metadata contains no SV1 landing, route or relocation acceptance',plans.every(p=>p.version===R827_VERSION&&p.p0?.shaftStatus==='WITHDRAWN'&&p.p0.shaft===undefined&&p.p0.landing===undefined&&p.p0Routes===undefined&&p.p0AnnotationsApplied===undefined&&p.focusViews?.SV1===undefined));
 for(const node of bridgeMutable)record(checks,'Retained bridge original node '+node+' remains unchanged',same(source.j.nodes[node],whole.j.nodes[node])&&same(before.world.get(node)?.toArray(),after.world.get(node)?.toArray()));
 return checks;
}

// Repeat the 13 accepted bridge checks against the revised active scene rather
// than copying success from the historical R826 geometry report.
export function auditRetainedBridges(part,bridge){
 const checks=[],ix=indexScene(part.j),bounds=new Map(),bound=i=>{if(!bounds.has(i))bounds.set(i,meshBounds(part.j,i,ix));return bounds.get(i);},solids=ix.active.filter(i=>part.j.nodes[i].mesh!==undefined&&!['routes','clearances','risk','signage','lighting'].includes(ancestorCategory(part.j,i,ix))),facadeColumns=solids.filter(i=>/facade|glass_band|spandrel|aluminium_fin|A2 glass|column|Concrete structure|R826_PORTAL/.test(part.j.nodes[i].name||''));
 for(const b of bridge.bridges||[]){
  const own=new Set(descendants(part.j,b.root)),members=[...own].filter(i=>part.j.nodes[i].mesh!==undefined&&part.j.nodes[i].extras?.physical),facadeHits=[],otherHits=[],intentional=[],broadphase=new T.Box3();for(const i of members)broadphase.union(bound(i));
  const other=solids.filter(i=>!own.has(i)&&bound(i).intersectsBox(broadphase));
  for(const member of members){
   const accessor=part.j.accessors[part.j.meshes[part.j.nodes[member].mesh].primitives[0].attributes.POSITION],box=new T.Box3(new T.Vector3(...accessor.min),new T.Vector3(...accessor.max)),world=box.clone().applyMatrix4(ix.world.get(member)),inverse=ix.world.get(member).clone().invert();
   for(const node of facadeColumns)if(bound(node).intersectsBox(world)&&meshIntersectsBox(part,node,ix,box,inverse))facadeHits.push({member,node});
   for(const node of other)if(bound(node).intersectsBox(world)&&meshIntersectsBox(part,node,ix,box,inverse)){if(node===b.deckNode&&part.j.nodes[member].name.startsWith('Deck crossbeam '))intentional.push({member,node});else otherHits.push({member,node});}
  }
  record(checks,b.id+'_TRUSS_FACADE_COLUMNS',members.length===88&&facadeHits.length===0,facadeHits);
  record(checks,b.id+'_EXISTING_OTHER_SOLIDS',otherHits.length===0&&intentional.length===11,{hits:otherHits,intentionalDeckContacts:intentional});
  const probes=(bridge.collisionProbes||[]).filter(p=>p.floor===b.floor),probeHits=probes.map(p=>({id:p.id,hits:replayBoxHits(part,ix,p.box,solids)}));
  const matched=pattern=>probeHits.filter(p=>pattern.test(p.id));
  const interior=matched(/INTERIOR/),portals=matched(/PORTAL|END/),mep=matched(/MEP/);
  // IDs in the accepted report are lowercase; retain case-independent matching.
  const inner=interior.length?interior:matched(/interior/i),ends=portals.length?portals:matched(/portal|end/i),reserve=mep.length?mep:matched(/mep/i);
  record(checks,b.id+'_INTERIOR_2_4M',inner.length===1&&inner.every(p=>p.hits.length===0)&&b.clearance.width>=2.4&&b.clearance.headroom>=2.4,inner);
  record(checks,b.id+'_PORTALS_2_4M',ends.length===2&&ends.every(p=>p.hits.length===0),ends);
  record(checks,b.id+'_MEP_RESERVATION',reserve.length===1&&reserve.every(p=>p.hits.length===0),reserve);
 }
 record(checks,'EXISTING_COLUMNS_REMAIN_ACTIVE',(bridge.protectedColumnNodes||[]).length===611&&bridge.protectedColumnNodes.every(i=>ix.world.has(i)));
 record(checks,'TRUSS_HEIGHT_CONCEPT_RANGE',bridge.bridges.length===2&&[22,25].every(f=>bridge.bridges.some(b=>b.floor===f&&b.span===30&&b.trussHeight>=2.5&&b.trussHeight<=3&&Math.abs(b.trussOverallHeight-2.96)<.001)));
 record(checks,'BOTH_ENDS_SLIDING_AND_FIRE_PLANS',bridge.bridges.every(b=>b.supports.length===4&&['A1','A2'].every(end=>b.supports.some(s=>s.end===end&&s.type==='SLIDING_CONCEPT'))&&b.joints.length===2&&b.fireSeparations.length===2&&b.notNecessaryEgress===true&&b.egressStatement==='桥廊不计为必要疏散出口')&&bridge.professionalApproval===false);
 return checks;
}

export async function validateR827(root,{local=false}={}){
 const get=async p=>JSON.parse(await fs.readFile(path.join(root,p),'utf8'));
 await restoreR823Whole(root,'数据/R824/build.json');await restoreR823Whole(root,'数据/R826/build.json');if(!local)await restoreR823Whole(root,'数据/R827/build.json');
 const baseline=await get('数据/R824/build.json'),accepted=await get('数据/R826/build.json'),patch=await get('数据/R827/patch.json'),study=await get('数据/R827/withdrawal-study.json'),bridge=await get('数据/R827/bridge-study.json'),plans=await get('数据/R827/plans.json'),build=local?null:await get('数据/R827/build.json');
 const base=await read(root+'/发布'+baseline.whole),source=await read(root+'/发布'+accepted.whole),whole=await read(local?path.join(root,'模型/R827/patch-preview.glb'):root+'/发布'+build.whole),checks=auditWithdrawal(base,source,whole,patch,study,bridge,plans),bridgeChecks=auditRetainedBridges(whole,bridge);
 record(checks,'Frozen R824 restoration source matches baseline commit92b9a5d',sha(base.b)===BASELINE_SHA&&patch.restorationSHA===BASELINE_SHA);
 record(checks,'Accepted R826 source hash is exact',sha(source.b)===patch.sourceSHA&&sha(source.b)===path.basename(accepted.whole,'.glb'));
 record(checks,'Retained bridges pass all 13 current geometry checks',bridgeChecks.length===13&&bridgeChecks.every(c=>c.pass));
 if(!local)record(checks,'Published R827 whole hash and withdrawn status are current',sha(whole.b)===path.basename(build.whole,'.glb')&&build.version===R827_VERSION&&build.shaftStatus==='WITHDRAWN');
 const report={version:R827_VERSION,validatedWholeSHA:sha(whole.b),passed:checks.every(c=>c.pass),checks,shaftStatus:'WITHDRAWN',currentShaftAcceptance:'NOT_APPLICABLE_WITHDRAWN',uncovered:study.uncovered,professionalApproval:false,pending:['后勤垂直运输方案需重新设计；当前不宣称客梯退出日常货运','22—24F完整平面仍未覆盖','保留桥廊结构、消防与电梯接口待专业确认'],note:R827_NOTE},dir=path.join(root,'验证/R827');await fs.mkdir(dir,{recursive:true});
 await fs.writeFile(path.join(dir,'withdrawal.json'),JSON.stringify({...report,scope:'Accepted resource preservation and original layout restoration'},null,2)+'\n');
 await fs.writeFile(path.join(dir,'bridge-geometry.json'),JSON.stringify({version:R827_VERSION,passed:bridgeChecks.every(c=>c.pass),validatedWholeSHA:sha(whole.b),checks:bridgeChecks,scope:'Retained bridges against current active triangle geometry',professionalApproval:false,note:R827_NOTE},null,2)+'\n');
 await fs.writeFile(path.join(dir,local?'local-geometry.json':'validation-report.json'),JSON.stringify(report,null,2)+'\n');
 return report;
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===path.resolve(process.argv[1])){const report=await validateR827(path.resolve(import.meta.dirname,'..'),{local:process.argv.includes('--local')});console.log(JSON.stringify({passed:report.passed,checks:report.checks.length,failed:report.checks.filter(c=>!c.pass),professionalApproval:false}));if(!report.passed)process.exitCode=1;}
