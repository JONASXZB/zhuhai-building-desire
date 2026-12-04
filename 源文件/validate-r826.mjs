import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import * as T from 'three';
import {read} from './glb-append.mjs';
import {indexScene,descendants,meshBounds,subtreeBounds,ancestorCategory,meshIntersectsBox} from './r82-geometry.mjs';
import {restoreR823Whole} from './r823-resource.mjs';

export const BASELINE_COMMIT='92b9a5d';
export const BASELINE_SHA='c8b3ce80a919b07f95b5c5f9dcde5e21d5e2af686cce712e7fadd544e61c5063';
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const check=(checks,id,pass,detail)=>checks.push({id,pass:!!pass,...(detail===undefined?{}:{detail})});
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const boundsCache=new WeakMap();
const rectOf=b=>[b.min.x,b.min.z,b.max.x,b.max.z];
const near=(a,b,tolerance=.003)=>Array.isArray(a)&&Array.isArray(b)&&a.length===b.length&&a.every((v,i)=>Number.isFinite(v)&&Math.abs(v-b[i])<=tolerance);

// Original resource arrays and binary bytes are retained even where references
// are detached for the new aperture or an original furniture group is moved.
export function auditPreservation(base,whole,patch){
  const checks=[],mutable=new Set(patch.mutableNodes||[]),allowed=new Set(['matrix','translation','rotation','scale','children']);
  check(checks,'Declared mutable nodes are original unique node IDs',mutable.size===(patch.mutableNodes||[]).length&&[...mutable].every(i=>Number.isInteger(i)&&i>=0&&i<base.j.nodes.length));
  for(const key of ['nodes','meshes','accessors','bufferViews','materials','textures','images','samplers']){
    const before=base.j[key]||[],after=whole.j[key]||[],bad=[];
    for(let i=0;i<before.length;i++){
      if(key==='nodes'&&mutable.has(i)){
        const a=Object.fromEntries(Object.entries(before[i]).filter(([k])=>!allowed.has(k))),b=Object.fromEntries(Object.entries(after[i]||{}).filter(([k])=>!allowed.has(k)));
        if(!same(a,b))bad.push(i);
      }else if(!same(before[i],after[i]))bad.push(i);
    }
    check(checks,'Original '+key+' resource entries retained',after.length>=before.length&&bad.length===0,{original:before.length,current:after.length,changed:bad});
  }
  check(checks,'Original binary prefix retained',whole.bin.length>=base.bin.length&&base.bin.equals(whole.bin.subarray(0,base.bin.length)));
  if(base.b)check(checks,'Patch source hash identifies exact original binary',patch.sourceSHA===hash(base.b));
  return checks;
}

export function auditShaftCoverage(legacy,study){
  const checks=[],conflicts=legacy.floors.filter(r=>r.candidate==='SV1'&&r.status==='CONFLICT'),rows=study.relocations||[];
  check(checks,'All 24 legacy SV1 conflicts have unique current-floor records',conflicts.length===24&&rows.length===24&&new Set(rows.map(r=>r.floor)).size===24&&conflicts.every(r=>rows.some(n=>n.floor===r.floor)));
  for(const old of conflicts){
    const row=rows.find(r=>r.floor===old.floor);
    check(checks,'SV1 '+old.floor+'F legacy conflict identity retained',row&&same([...row.legacyConflicts].sort(),[...old.conflicts].sort()));
    check(checks,'SV1 '+old.floor+'F relocation has a recorded action and clear concept probe',row&&row.pass===true&&row.clearanceProbe&&Array.isArray(row.furnitureHitsAfter)&&row.furnitureHitsAfter.length===0&&((row.moves||[]).length+(row.functionalMoves||[]).length>0||typeof row.note==='string'&&row.note.length>0));
  }
  const uncovered=study.uncovered||[];
  check(checks,'22–24F remain explicitly unassessed',uncovered.length===3&&[22,23,24].every(f=>uncovered.some(r=>r.floor===f&&r.status==='UNASSESSED'&&r.reason))&&!rows.some(r=>[22,23,24].includes(r.floor)));
  const s=study.shaft||{},r=s.rect;
  check(checks,'SV1 remains the selected 3m × 3m envelope',s.id==='SV1'&&near(r,[69,-16,72,-13],.0001));
  check(checks,'Shaft remains a concept pending professional confirmation',study.professionalApproval===false);
  return checks;
}

export function auditRawTransforms(j){
 const checks=[],bad=[];
 for(let i=0;i<j.nodes.length;i++)for(const [field,length]of [['matrix',16],['translation',3],['rotation',4],['scale',3]]){const a=j.nodes[i][field];if(a!==undefined&&(!Array.isArray(a)||a.length!==length||!a.every(Number.isFinite)))bad.push({node:i,name:j.nodes[i].name,field});}
 check(checks,'Raw glTF transforms contain finite numeric components',bad.length===0,bad);return checks;
}

export function auditWetZoneScope(study){
 const rows=study.wetZoneReplans||[],checks=[];
 check(checks,'User-authorized wet-zone redesign is restricted to four06rooms',rows.length===4&&[26,27,28,29].every(f=>rows.some(r=>r.floor===f&&r.room===String(f)+'06'))&&new Set(rows.map(r=>r.floor)).size===4);
 for(const r of rows){const a=r.newRect;check(checks,r.room+' wet zone stays in its original room and outsideSV1',Array.isArray(a)&&a.length===4&&a.every(Number.isFinite)&&a[0]>=67&&a[2]<69&&a[1]>=-18&&a[3]<=-10&&a[0]<a[2]&&a[1]<a[3]&&r.professionalApproval===false);}
 return checks;
}

export function boxFromProbe(probe){
  if(Array.isArray(probe?.min)&&Array.isArray(probe?.max))return new T.Box3(new T.Vector3(...probe.min),new T.Vector3(...probe.max));
  const r=probe?.rect,y=probe?.y;
  if(!Array.isArray(r)||r.length!==4||!Array.isArray(y)||y.length!==2||![...r,...y].every(Number.isFinite)||r[0]>=r[2]||r[1]>=r[3]||y[0]>=y[1])throw Error('Invalid metre geometry probe');
  return new T.Box3(new T.Vector3(r[0],y[0],r[1]),new T.Vector3(r[2],y[1],r[3]));
}

// A box entirely around a small mesh must still count as a hit. Actual triangle
// tests avoid merged facade bounding boxes rejecting empty interior space.
export function replayBoxHits(part,index,probe,nodeIds,{categories=null,exclude=[]}={}){
  const box=boxFromProbe(probe),skip=new Set(exclude),hits=[];
  let cache=boundsCache.get(part);if(!cache){cache=new Map();boundsCache.set(part,cache);}
  for(const node of nodeIds){
    if(skip.has(node)||!index.world.has(node)||part.j.nodes[node]?.mesh===undefined)continue;
    let value=cache.get(node);if(!value){value={category:ancestorCategory(part.j,node,index),bounds:meshBounds(part.j,node,index)};cache.set(node,value);}
    const {category,bounds}=value;if(categories&&!categories.includes(category))continue;
    const enclosedFurniture=category==='furniture'&&categories?.includes('furniture')&&bounds.containsBox(box);
    if(bounds.intersectsBox(box)&&(box.containsBox(bounds)||enclosedFurniture||meshIntersectsBox(part,node,index,box)))hits.push({node,name:part.j.nodes[node].name,category});
  }
  return hits;
}

export function replayRouteSegments(part,index,route,nodeIds){
  const out=[],height=route.height??2.2,offset=route.clearanceOffset??.1;
  for(let k=1;k<route.points.length;k++){
    const a=route.points[k-1],b=route.points[k],dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz);
    if(length<.00001)continue;
    const local=new T.Box3(new T.Vector3(-length/2,-height/2,-route.width/2),new T.Vector3(length/2,height/2,route.width/2)),pose=new T.Matrix4().makeTranslation((a[0]+b[0])/2,route.elevation+offset+height/2,(a[1]+b[1])/2).multiply(new T.Matrix4().makeRotationY(-Math.atan2(dz,dx))),world=local.clone().applyMatrix4(pose),inverse=pose.clone().invert(),hits=[];
    for(const node of nodeIds){
      const bounds=meshBounds(part.j,node,index);if(!bounds.intersectsBox(world))continue;
      if(local.containsBox(bounds.clone().applyMatrix4(inverse))||meshIntersectsBox(part,node,index,local,inverse))hits.push({node,name:part.j.nodes[node].name,category:ancestorCategory(part.j,node,index)});
    }
    out.push({segment:k-1,hits,pass:hits.length===0});
  }
  return out;
}

export async function validateR826(root,{local=false}={}){
  const get=async p=>JSON.parse(await fs.readFile(path.join(root,p),'utf8'));
  await restoreR823Whole(root,'数据/R824/build.json');
  const baseline=await get('数据/R824/build.json'),patch=await get('数据/R826/patch.json'),base=await read(root+'/发布'+baseline.whole);
  const build=local?null:await get('数据/R826/build.json'),whole=await read(local?path.join(root,'模型/R826/patch-preview.glb'):root+'/发布'+build.whole);
  const shaft=await get('数据/R826/shaft-study.json'),bridge=await get('数据/R826/bridge-study.json'),shaftReport=await get('验证/R826/shaft-geometry.json'),bridgeReport=await get('验证/R826/bridge-geometry.json'),legacy=await get('数据/R82/service-shaft-study.json'),plans=await get('数据/R826/plans.json');
  const checks=[...auditPreservation(base,whole,patch),...auditRawTransforms(whole.j)],before=indexScene(base.j),after=indexScene(whole.j);
  check(checks,'R824 frozen whole matches commit92b9a5d',hash(base.b)===BASELINE_SHA&&baseline.whole==='/assets/'+BASELINE_SHA+'.glb'&&patch.sourceWhole===baseline.whole&&patch.sourceSHA===BASELINE_SHA);
  check(checks,'All active transforms are finite',after.active.every(i=>after.world.get(i).elements.every(Number.isFinite)));
  const originalFurniture=before.active.filter(i=>base.j.nodes[i].mesh!==undefined&&ancestorCategory(base.j,i,before)==='furniture');
  check(checks,'Original furniture remains referenced after relocation',originalFurniture.every(i=>after.world.has(i)),originalFurniture.filter(i=>!after.world.has(i)));
  const newFurniture=after.active.filter(i=>i>=base.j.nodes.length&&whole.j.nodes[i].mesh!==undefined&&ancestorCategory(whole.j,i,after)==='furniture');
  check(checks,'P0 additions introduce no replacement interior furniture',newFurniture.length===0,newFurniture);
  checks.push(...auditShaftCoverage(legacy,shaft),...auditWetZoneScope(shaft));
  for(const [kind,report]of [['shaft',shaftReport],['bridge',bridgeReport]]){
    check(checks,kind+' independently generated concept geometry report passed',report.passed===true&&Array.isArray(report.checks)&&report.checks.length>0&&report.checks.every(c=>c.pass===true));
    check(checks,kind+' report does not claim professional approval',report.professionalApproval===false);
  }
  for(const row of shaft.relocations||[]){
    const plan=plans.find(p=>p.tower==='A2'&&p.floor===row.floor),rootId=row.floorRoot??(row.rootName?after.find(row.rootName):plan?.rootName?after.find(plan.rootName):undefined);
    check(checks,'SV1 '+row.floor+'F replay has an active floor root',Number.isInteger(rootId)&&after.world.has(rootId));
    if(Number.isInteger(rootId)&&after.world.has(rootId)){
      const categories=[...new Set([...(row.physicalCategories||[]),'furniture','equipment','walls','glass','doors','core'])];
      const hits=replayBoxHits(whole,after,row.clearanceProbe,descendants(whole.j,rootId),{categories});
      check(checks,'SV1 '+row.floor+'F actual occupied volume clears shaft probe',hits.length===0,hits);
    }
    for(const move of row.moves||[]){
      const node=move.node,active=before.world.has(node)&&after.world.has(node);
      check(checks,'SV1 '+row.floor+'F original moved node stays active / '+node,active&&patch.mutableNodes.includes(node));
      if(active){
        check(checks,'SV1 '+row.floor+'F original placement witness / '+node,near(move.baselineFromRect??move.fromRect,rectOf(subtreeBounds(base.j,node,before))));
        check(checks,'SV1 '+row.floor+'F current placement witness / '+node,near(move.finalToRect??move.toRect,rectOf(subtreeBounds(whole.j,node,after))));
        const oldScale=new T.Vector3().setFromMatrixScale(before.world.get(node)).toArray(),newScale=new T.Vector3().setFromMatrixScale(after.world.get(node)).toArray();
        check(checks,'SV1 '+row.floor+'F moved furniture dimensions unchanged / '+node,near(oldScale,newScale,.00001));
        check(checks,'SV1 '+row.floor+'F movement remains on its original level / '+node,Math.abs(before.world.get(node).elements[13]-after.world.get(node).elements[13])<.003);
      }
    }
  }
  const routes=shaft.routes||[];
  for(const floor of [2,4,26,27,28,29])check(checks,'Daily freight floor '+floor+'F reaches SV1 without passenger lifts',routes.some(r=>r.floor===floor&&r.pass===true&&r.passengerLiftUsed===false&&Array.isArray(r.points)&&r.points.length>=2));
  for(const [floor,numeric]of [['B1',-1],['B2',-2]])check(checks,floor+' unloading route reaches SV1',routes.some(r=>(r.floor===floor||r.floor===numeric||r.level===floor)&&r.pass===true&&r.passengerLiftUsed===false));
  const routeSolids=after.active.filter(i=>whole.j.nodes[i].mesh!==undefined&&!['routes','clearances','risk','signage','lighting','ceiling','slabs','mep'].includes(ancestorCategory(whole.j,i,after)));
  for(const route of routes){
    check(checks,route.id+' declared route width, headroom and elevations are finite',route.width>0&&(route.height??2.2)>=2.1&&Number.isFinite(route.elevation)&&Array.isArray(route.points)&&route.points.length>=2);
    check(checks,route.id+' daily freight concept route is clear without passenger lift',route.pass===true&&route.passengerLiftUsed===false&&route.operatingLift===false);
    if(!Number.isFinite(route.elevation)||!Array.isArray(route.points))continue;
    for(const segment of replayRouteSegments(whole,after,route,routeSolids))check(checks,route.id+' segment'+segment.segment+' actual horizontal clearance',segment.pass,segment.hits);
  }
  check(checks,'All four legacy underground interfaces are retained',Array.isArray(shaft.undergroundInterfaces)&&shaft.undergroundInterfaces.length===4);
  const landings=shaft.landings||[];
  check(checks,'Landing doors are expressed from B2 through30F',landings.length===32&&[-2,-1,...Array.from({length:30},(_,i)=>i+1)].every(f=>landings.some(l=>(l.floor===f||f<0&&l.floor==='B'+Math.abs(f))&&l.door)));
  check(checks,'Missing22–24F landing access is not declared covered',[22,23,24].every(f=>landings.some(l=>l.floor===f&&l.covered===false)));
  check(checks,'Shaft slab/opening interfaces remain unresolved',Array.isArray(shaft.structureInterfaces)&&shaft.structureInterfaces.length>0&&shaft.structureInterfaces.every(i=>i.status!=='APPROVED'&&i.status!=='RESOLVED'));
  check(checks,'Bridge scheme A remains conceptual',bridge.professionalApproval===false);
  const bridges=bridge.bridges||[];
  check(checks,'22F and25F scheme A both represented',bridges.length===2&&[22,25].every(f=>bridges.some(b=>b.floor===f)));
  for(const b of bridges){
    check(checks,b.id+' 30m truss / 2.5–3m concept height',Math.abs(b.span-30)<.01&&b.trussHeight>=2.5&&b.trussHeight<=3);
    check(checks,b.id+' both ends have bearing and joint expressions',(b.supports||[]).length>=2&&(b.joints||[]).length===2&&b.joints.every(j=>j.illustrativeWidth>0&&j.status!=='APPROVED'));
    check(checks,b.id+' two fire-plan separations do not claim necessary egress',(b.fireSeparations||[]).length===2&&b.fireSeparations.every(f=>f.fireRated===false&&f.status)&&b.notNecessaryEgress===true&&b.egressStatement==='桥廊不计为必要疏散出口');
    check(checks,b.id+' measured2.4m pedestrian band and headroom',b.clearance?.width>=2.4&&b.clearance?.headroom>=2.4);
  }
  const bridgeSolids=after.active.filter(i=>whole.j.nodes[i].mesh!==undefined&&!['routes','clearances','risk','signage','lighting'].includes(ancestorCategory(whole.j,i,after)));
  for(const probe of bridge.collisionProbes||[]){
    const hits=replayBoxHits(whole,after,probe.box,bridgeSolids);
    check(checks,probe.id+' independent current triangle clearance',hits.length===0,hits);
  }
  check(checks,'Bridge clearance replay includes both ends, interiors and MEP bands',(bridge.collisionProbes||[]).length===8);
  check(checks,'Existing protected columns remain active',(bridge.protectedColumnNodes||[]).length>0&&bridge.protectedColumnNodes.every(i=>before.world.has(i)&&after.world.has(i)));
  const facadeAndColumns=bridgeSolids.filter(i=>/facade|glass_band|spandrel|aluminium_fin|A2 glass|column|Concrete structure|R826_PORTAL/.test(whole.j.nodes[i].name||''));
  for(const b of bridges){
    const own=new Set(Number.isInteger(b.root)?descendants(whole.j,b.root):[]),members=[...own].filter(i=>whole.j.nodes[i].mesh!==undefined&&whole.j.nodes[i].extras?.physical),hits=[],otherHits=[],intentionalContacts=[],broadphase=new T.Box3();
    for(const member of members)broadphase.union(meshBounds(whole.j,member,after));
    const otherSolids=bridgeSolids.filter(i=>!own.has(i)&&meshBounds(whole.j,i,after).intersectsBox(broadphase));
    for(const member of members){
      const accessor=whole.j.accessors[whole.j.meshes[whole.j.nodes[member].mesh].primitives[0].attributes.POSITION],localBox=new T.Box3(new T.Vector3(...accessor.min),new T.Vector3(...accessor.max)),worldBox=localBox.clone().applyMatrix4(after.world.get(member)),inverse=after.world.get(member).clone().invert();
      for(const node of facadeAndColumns)if(meshBounds(whole.j,node,after).intersectsBox(worldBox)&&meshIntersectsBox(whole,node,after,localBox,inverse))hits.push({member,node,name:whole.j.nodes[node].name});
      for(const node of otherSolids)if(meshBounds(whole.j,node,after).intersectsBox(worldBox)&&meshIntersectsBox(whole,node,after,localBox,inverse)){
        const record={member,node,name:whole.j.nodes[node].name};
        if(node===b.deckNode&&whole.j.nodes[member].name.startsWith('Deck crossbeam '))intentionalContacts.push(record);else otherHits.push(record);
      }
    }
    check(checks,b.id+' current steel members clear facade and columns',members.length>0&&hits.length===0,hits);
    check(checks,b.id+' current steel members clear every other occupied solid',members.length>0&&otherHits.length===0,otherHits);
    check(checks,b.id+' own deck support contacts are explicit concept interfaces',intentionalContacts.length===11,{contacts:intentionalContacts,professionalApproval:false});
  }
  if(!local)check(checks,'Published whole hash and current version are correct',hash(whole.b)===path.basename(build.whole,'.glb')&&build.version==='R8.2.6');
  const report={validatedWholeSHA:hash(whole.b),version:'R8.2.6',baselineCommit:BASELINE_COMMIT,passed:checks.every(c=>c.pass),checks,scope:'Concept geometry, declared relocations and source preservation only',uncovered:shaft.uncovered,professionalApproval:false,pending:['SV1 floor slab openings and pit structure/waterproofing','Bridge reactions, differential movement, bearing selection and fire separation','Elevator vendor parameters and actual daily freight operation','22–24F complete plans and occupied-space clearance'],note:'待结构/消防/电梯专业确认'};
  await fs.mkdir(path.join(root,'验证/R826'),{recursive:true});
  await fs.writeFile(path.join(root,'验证/R826',local?'local-geometry.json':'validation-report.json'),JSON.stringify(report,null,2)+'\n');
  return report;
}

if(process.argv[1]&&fileURLToPath(import.meta.url)===path.resolve(process.argv[1])){
  const report=await validateR826(path.resolve(import.meta.dirname,'..'),{local:process.argv.includes('--local')});
  console.log(JSON.stringify({passed:report.passed,checks:report.checks.length,failed:report.checks.filter(c=>!c.pass).map(c=>({id:c.id,detail:c.detail})),professionalApproval:false}));
  if(!report.passed)process.exitCode=1;
}
