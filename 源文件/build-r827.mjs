import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {read,write} from './glb-append.mjs';
import {saveSubset} from './glb-subset.mjs';
import {indexScene,descendants,subtreeBounds} from './r82-geometry.mjs';
import {restoreR823Whole} from './r823-resource.mjs';
import {withdrawSV1,prepareRestoredPlan,R827_NOTE,R827_VERSION} from './r827-withdrawal.mjs';

const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
export async function buildR827(root){
 const get=async p=>JSON.parse(await fs.readFile(path.join(root,p),'utf8')),put=async(p,d)=>fs.writeFile(path.join(root,p),JSON.stringify(d,null,2)+'\n');
 for(const folder of ['模型/R827','数据/R827','验证/R827'])await fs.mkdir(path.join(root,folder),{recursive:true});
 await restoreR823Whole(root,'数据/R824/build.json');await restoreR823Whole(root,'数据/R826/build.json');
 const baseline=await get('数据/R824/build.json'),accepted=await get('数据/R826/build.json'),source=await read(root+'/发布'+accepted.whole),base=await read(root+'/发布'+baseline.whole),shaft=await get('数据/R826/shaft-study.json'),bridge=await get('数据/R826/bridge-study.json'),oldPatch=await get('数据/R826/patch.json');
 if(sha(base.b)!=='c8b3ce80a919b07f95b5c5f9dcde5e21d5e2af686cce712e7fadd544e61c5063')throw Error('Frozen R824 baseline differs');
 if(sha(source.b)!==path.basename(accepted.whole,'.glb'))throw Error('Accepted R826 source differs');
 const {part,report,mutableNodes}=withdrawSV1(base,source,{patch:oldPatch,shaft,bridge}),idx=indexScene(part.j),merged=new Map();
 for(const version of ['R82','R821','R822','R824'])for(const p of await get('数据/'+version+'/plans.json'))if(p.tower==='A2')merged.set(p.id,structuredClone(p));
 const plans=[...merged.values()].map(p=>prepareRestoredPlan({...p,rootName:'A2_'+String(p.floor).padStart(2,'0')+'F',viewId:p.id},report,bridge));
 const originalPlans=await get('数据/R826/plans.json');
 for(const p of originalPlans.filter(p=>p.floor<0||p.tower==='LINK'||p.tower==='A2'&&[22,23,24].includes(p.floor))){
  const restored=prepareRestoredPlan(p,report,bridge);
  if(p.tower==='A2'&&[22,23,24].includes(p.floor)){restored.name=['完整平面未覆盖 '+p.floor+'F','No complete floor plan '+p.floor+'F'];restored.note='缺完整平面数据，未新增平面覆盖；SV1方案已撤回。'+R827_NOTE;}
  if(p.floor<0){restored.name=['地下楼层 '+(p.floor===-1?'B1':'B2'),'Basement '+(p.floor===-1?'B1':'B2')];restored.note='SV1新增井道、厅门与卸货路径表达已撤回；原地下资源保留。'+R827_NOTE;}
  plans.push(restored);
 }
 const round=x=>Math.round(x*1e5)/1e5;
 for(const p of plans){
  const floor=idx.find(p.rootName);p.floorRoot=floor;
  p.items=descendants(part.j,floor).filter(i=>part.j.nodes[i].extras?.assetId).map(i=>{const n=part.j.nodes[i],b=subtreeBounds(part.j,i,idx);return {id:n.extras.assetId,zone:n.extras.zoneId,rect:[b.min.x,b.min.z,b.max.x,b.max.z].map(round),y:[b.min.y-p.elevation,b.max.y-p.elevation].map(round),sourceNode:i,dimensionBasis:'R827 restored R824 layout; retained bridge geometry'};});
  const roots=[floor];if(p.coreSource){try{roots.push(idx.find(p.coreSource));}catch{}}
  const own=new Set(descendants(part.j,floor));for(const i of bridge.floorRoots?.[p.id]||[])if(!roots.includes(i)&&!own.has(i))roots.push(i);
  const saved=roots.map(i=>[i,structuredClone(part.j.nodes[i])]);for(const i of roots){part.j.nodes[i].matrix=idx.world.get(i).toArray();delete part.j.nodes[i].translation;delete part.j.nodes[i].rotation;delete part.j.nodes[i].scale;}
  await saveSubset(path.join(root,'模型/R827/'+p.id+'.glb'),part,roots);for(const[i,n]of saved)part.j.nodes[i]=n;
  await put('数据/R827/'+p.id+'-plan.json',p);
 }
 const specialRoots=[...new Set(Object.values(bridge.floorRoots||{}).flat())],specialSaved=specialRoots.map(i=>[i,structuredClone(part.j.nodes[i])]);
 for(const i of specialRoots){part.j.nodes[i].matrix=idx.world.get(i).toArray();delete part.j.nodes[i].translation;delete part.j.nodes[i].rotation;delete part.j.nodes[i].scale;}
 await saveSubset(path.join(root,'模型/R827/bridge-special.glb'),part,specialRoots);for(const[i,n]of specialSaved)part.j.nodes[i]=n;
 const overviewRoots=bridge.bridges.map(b=>b.root),overviewSaved=overviewRoots.map(i=>[i,structuredClone(part.j.nodes[i])]);for(const i of overviewRoots){part.j.nodes[i].matrix=idx.world.get(i).toArray();delete part.j.nodes[i].translation;delete part.j.nodes[i].rotation;delete part.j.nodes[i].scale;}
 await saveSubset(path.join(root,'模型/R827/bridge-overview.glb'),part,overviewRoots);for(const[i,n]of overviewSaved)part.j.nodes[i]=n;
 await write(path.join(root,'模型/R827/patch-preview.glb'),part.j,part.bin);
 await put('数据/R827/plans.json',plans);await put('数据/R827/withdrawal-study.json',report);
 await put('数据/R827/bridge-study.json',{...bridge,version:R827_VERSION,retainedFrom:'R8.2.6',currentShaftStatus:'WITHDRAWN'});
 const patch={version:R827_VERSION,sourceWhole:accepted.whole,sourceSHA:sha(source.b),restorationWhole:baseline.whole,restorationSHA:sha(base.b),baselineCommit:'92b9a5d',mutableNodes,restoredNodeIds:mutableNodes,changedFloors:plans.map(p=>p.id),sceneChanges:part.j.scenes.map((s,i)=>({scene:i,sourceRoots:source.j.scenes[i]?.nodes||[],currentRoots:s.nodes})),originalBinaryPreserved:part.bin.equals(source.bin),shaftStatus:'WITHDRAWN',retainedBridges:bridge.bridges.map(b=>b.id),professionalApproval:false,note:R827_NOTE};
 await put('数据/R827/patch.json',patch);
 return {version:R827_VERSION,floors:plans.length,restoredNodes:mutableNodes.length,withdrawnActiveNodes:report.removedActiveNodeIds.length,retainedBridges:2,shaftStatus:'WITHDRAWN',note:R827_NOTE};
}

if(process.argv[1]&&fileURLToPath(import.meta.url)===path.resolve(process.argv[1]))console.log(JSON.stringify(await buildR827(path.resolve(import.meta.dirname,'..'))));
