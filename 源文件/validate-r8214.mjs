import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import * as T from 'three';
import {read} from './glb-append.mjs';
import {readGLB} from './glb-compact.mjs';
import {subset} from './glb-subset.mjs';
import {indexScene,descendants,meshBounds,subtreeBounds,ancestorCategory} from './r82-geometry.mjs';
import {inside,corners} from './r821-geometry.mjs';
import {auditPreservation,auditRawTransforms,replayBoxHits,replayRouteSegments} from './validate-r826.mjs';
import {restoreR823Whole} from './r823-resource.mjs';
import {verifyGLBPartsEquivalence} from './verify-glb-equivalence.mjs';
import {SOURCE_SHA} from './build-r8214.mjs';
const sha=b=>crypto.createHash('sha256').update(b).digest('hex'),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const overlap=(a,b)=>a[0]<b[2]-1e-5&&a[2]>b[0]+1e-5&&a[1]<b[3]-1e-5&&a[3]>b[1]+1e-5;
export async function validateR8214(root,{local=false}={}){
 const get=async p=>JSON.parse(await fs.readFile(root+'/'+p,'utf8')),patch=await get('数据/R8214/patch.json'),study=await get('数据/R8214/dining-study.json'),plans=await get('数据/R8214/plans.json'),oldPlans=await get('数据/R8213/plans.json'),p=plans.find(p=>p.id==='a2f4'),checks=[];
 const add=(id,pass,detail)=>checks.push({id,pass:!!pass,...(detail===undefined?{}:{detail})});
 await restoreR823Whole(root,'数据/R8213/build.json');
 const source=await read(root+'/发布'+patch.sourceWhole);
 const build=local?null:await get('数据/R8214/build.json');
 const publishedWhole=local?null:await read(root+'/发布'+build.whole);
 const compactedMode=!local&&Boolean(build?.compacted);
 const localPreview='模型/R8214/patch-preview.glb';
 let whole=publishedWhole;
 if(local) whole=await read(path.join(root,localPreview));
 if(compactedMode) whole=await readGLB(path.join(root,build.uncompactedAuditSource||localPreview));
 const ix=indexScene(whole.j),before=indexScene(source.j),floor=ix.find(p.rootName),newRoots=study.newDining.map(r=>r.rootNode),newNodes=new Set(newRoots.flatMap(i=>descendants(whole.j,i))),removedNodes=new Set(study.oldDining.flatMap(r=>descendants(source.j,r.sourceNode)));
 if(compactedMode&&build.previousUncompactedWholeSHA)add('Compacted build pins exact uncompacted geometry',sha(whole.b)===build.previousUncompactedWholeSHA);
 checks.push(...auditPreservation(source,whole,patch),...auditRawTransforms(whole.j));
 add('Exact R8213 source pinned',sha(source.b)===SOURCE_SHA&&patch.sourceSHA===SOURCE_SHA);
 add('Only A2 4F plan changed; all other 49 records retained',plans.length===oldPlans.length&&same(plans.filter(q=>q.id!==p.id),oldPlans.filter(q=>q.id!==p.id)));
 add('Only the eight old dining roots detached',same(patch.removedReferences,study.oldDining.map(r=>r.sourceNode))&&patch.removedReferences.length===8);
 const lost=before.active.filter(i=>!ix.world.has(i)&&!removedNodes.has(i)),moved=before.active.filter(i=>ix.world.has(i)&&!same(before.world.get(i).elements,ix.world.get(i).elements));
 add('All original active objects except recorded dining remain active and unmoved',lost.length===0&&moved.length===0,{lost,moved});
 for(const id of patch.mutableNodes){const expected=(source.j.nodes[id].children||[]).filter(i=>!patch.removedReferences.includes(i));if(id===floor)expected.push(...newRoots);add('Exact declared child references '+id,same(whole.j.nodes[id].children,expected));}
 add('Exactly 30 tables and 120 real chair roots',newRoots.length===30&&[...newNodes].filter(i=>whole.j.nodes[i].extras?.role==='dining-chair').length===120&&p.diningSeats===120);
 const solids=ix.active.filter(i=>whole.j.nodes[i].mesh!==undefined&&!newNodes.has(i)&&!['slabs','routes','risk','clearances','signage','lighting','ceiling'].includes(ancestorCategory(whole.j,i,ix))).filter(i=>{const b=meshBounds(whole.j,i,ix);return b.max.y>p.elevation+.015&&b.min.y<p.elevation+2.2;});
 for(const row of study.newDining){
  const box=subtreeBounds(whole.j,row.rootNode,ix),zone=p.zones.find(z=>z.id===row.zone),actual=[box.min.x,box.min.z,box.max.x,box.max.z];
  add(row.id+'_actual_mesh_bounds',actual.every((n,k)=>Math.abs(n-row.rect[k])<1e-5));
  add(row.id+'_room_and_floor_containment',corners(row.operationRect).every(v=>inside(v,zone.poly)&&inside(v,p.polygon)));
  // The retained horizontal acoustic finish is at +45mm; start above its walking surface.
  const probe={rect:row.operationRect,y:[p.elevation+.06,p.elevation+1.3]},hits=replayBoxHits(whole,ix,probe,solids,{categories:[...new Set(solids.map(i=>ancestorCategory(whole.j,i,ix)))]});
  add(row.id+'_retained_solids_and_05m_chair_pullback',hits.length===0,hits);
  const collisions=study.newDining.filter(r=>r.id!==row.id&&overlap(row.operationRect,r.operationRect)).map(r=>r.id);add(row.id+'_other_table_operations',collisions.length===0,collisions);
 }
 const allSolids=[...solids,...[...newNodes].filter(i=>whole.j.nodes[i].mesh!==undefined)];
 for(const route of study.routes){const result=replayRouteSegments(whole,ix,route,allSolids);add(route.id+'_12m_width_22m_height_to_public_ring',result.every(s=>s.pass),result);}
 add('No kitchen or structural engineering approval inferred',study.kitchenCapacityVerified===false&&study.fullFloorEgressVerified===false&&study.professionalApproval===false);
 if(!local){
  const previous=await get('数据/R8213/build.json');add('Only 4F published alias changes',same(Object.keys(build.assetUpdates).sort(),Object.keys(previous.assetUpdates).sort())&&Object.entries(previous.assetUpdates).every(([k,v])=>k==='a2f4'?build.assetUpdates[k]!==v:build.assetUpdates[k]===v));
  add('Published content hash and withdrawn shaft retained',sha(publishedWhole.b)===build.wholeSHA&&build.shaftStatus==='WITHDRAWN');
  if(compactedMode)add('Published compacted whole GLB is 1:1 scene-equivalent to local model',(await verifyGLBPartsEquivalence(whole,publishedWhole)).passed);
  const roots=[floor];if(p.coreSource)roots.push(ix.find(p.coreSource));const saved=roots.map(i=>[i,whole.j.nodes[i]]);let expected;
  try{for(const i of roots){whole.j.nodes[i]={...whole.j.nodes[i],matrix:ix.world.get(i).toArray()};delete whole.j.nodes[i].translation;delete whole.j.nodes[i].rotation;delete whole.j.nodes[i].scale;}expected=subset(whole,roots);}finally{for(const [i,n]of saved)whole.j.nodes[i]=n;}
  const floorPart=await read(root+'/发布'+build.assetUpdates.a2f4);add('Published 4F is exact whole-model subset',compactedMode?(await verifyGLBPartsEquivalence(expected,floorPart)).passed:same(floorPart.j,expected.j)&&floorPart.bin.equals(expected.bin));
 }
 const report={version:'R8.2.14',mode:local?'LOCAL':'PUBLISHED',passed:checks.every(c=>c.pass),checks,validatedWholeSHA:sha((local?whole:publishedWhole).b),professionalApproval:false,scope:'Only changed 4F dining geometry, declared local aisles and source preservation; no whole-building egress certification'};
 await fs.writeFile(root+'/验证/R8214/'+(local?'local-geometry':'validation-report')+'.json',JSON.stringify(report,null,2)+'\n');
 console.log(JSON.stringify({mode:report.mode,passed:report.passed,checks:checks.length,failed:checks.filter(c=>!c.pass)}));if(!report.passed)throw Error('R8214 geometry failed');return report;
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===path.resolve(process.argv[1]))await validateR8214(path.resolve(import.meta.dirname,'..'),{local:process.argv.includes('--local')});
