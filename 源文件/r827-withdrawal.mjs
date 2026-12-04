import {indexScene,descendants} from './r82-geometry.mjs';

export const R827_NOTE='待结构/消防/电梯专业确认';
export const R827_VERSION='R8.2.7';
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);

// Retain the complete accepted R826 resource library. Restore only original
// node references/transforms and remove rejected additions from scene traversal.
// This is a model revision, not a viewer visibility toggle.
export function withdrawSV1(base,accepted,{patch,shaft,bridge}){
 const j=structuredClone(accepted.j),before=indexScene(accepted.j),baseline=indexScene(base.j),bridgeMutable=new Set(bridge.mutableNodes||[]),declared=new Set(patch.mutableNodes||[]),restoredNodeIds=[];
 if(accepted.j.nodes.length<base.j.nodes.length)throw Error('Accepted resource library omits baseline nodes');
 for(let i=0;i<base.j.nodes.length;i++){
  if(!same(base.j.nodes[i],j.nodes[i])&&!declared.has(i))throw Error('Unexpected original node change outside accepted patch: '+i);
  if(bridgeMutable.has(i))continue;
  if(!same(base.j.nodes[i],j.nodes[i])){j.nodes[i]=structuredClone(base.j.nodes[i]);restoredNodeIds.push(i);}
 }
 j.scenes=structuredClone(base.j.scenes);j.scene=base.j.scene??0;
 for(const change of bridge.sceneChanges||[]){
  const scene=j.scenes[change.scene];if(!scene)throw Error('Unknown retained bridge scene');
  const removed=new Set(change.removedRoots||[]);scene.nodes=scene.nodes.filter(i=>!removed.has(i));
  for(const node of change.addedRoots||[])if(!scene.nodes.includes(node))scene.nodes.push(node);
 }
 const part={j,bin:accepted.bin},after=indexScene(j),allowedNewNodes=new Set();
 for(const b of bridge.bridges||[])for(const i of descendants(j,b.root))allowedNewNodes.add(i);
 for(const r of bridge.replacements||[])if(Number.isInteger(r.replacementNode))for(const i of descendants(j,r.replacementNode))allowedNewNodes.add(i);
 const unexpectedNew=after.active.filter(i=>i>=base.j.nodes.length&&!allowedNewNodes.has(i));
 if(unexpectedNew.length)throw Error('Rejected addition remains active: '+unexpectedNew.join(','));
 const restoredFloors=(shaft.relocations||[]).map(r=>({floor:r.floor,floorId:r.floorId,rootName:r.rootName,status:'BASELINE_LAYOUT_RESTORED',historicalConflictRecord:r.id,currentShaftClearance:'NOT_APPLICABLE_WITHDRAWN',professionalApproval:false,note:R827_NOTE}));
 const removedActiveNodeIds=before.active.filter(i=>!after.world.has(i));
 const sourceNewNodes=before.active.filter(i=>i>=base.j.nodes.length&&!allowedNewNodes.has(i));
 const report={version:R827_VERSION,status:'WITHDRAWN',decision:'用户明确撤回蓝色货梯设计；恢复因SV1实施而移位的原家具、功能边界、四个酒店湿区及原门引用',shaft:{id:'SV1',status:'WITHDRAWN',activeGeometry:false,operatingLift:false},restorationBaseline:'R8.2.4 / 92b9a5d',retainedAcceptedResources:'R8.2.6',restoredNodeIds,removedActiveNodeIds,rejectedAdditionNodeIds:sourceNewNodes,restoredFloors,restoredWetRooms:(shaft.wetZoneReplans||[]).map(r=>({floor:r.floor,room:r.room,status:'BASELINE_LAYOUT_RESTORED'})),retainedBridgeMutableNodeIds:[...bridgeMutable],retainedBridgeRoots:(bridge.bridges||[]).map(b=>b.root),withdrawnLandingCount:(shaft.landings||[]).length,withdrawnRouteCount:(shaft.routes||[]).length,uncovered:(shaft.uncovered||[]).map(r=>({...structuredClone(r),status:'UNASSESSED',reason:'22—24F缺完整平面数据；本轮仅撤回SV1新增资源引用，不新增平面覆盖',note:R827_NOTE})),resourceCounts:{nodes:j.nodes.length,meshes:j.meshes?.length||0,materials:j.materials?.length||0,binaryBytes:part.bin.length},professionalApproval:false,constructionApproval:false,currentFreightClosureVerified:false,note:R827_NOTE};
 for(const b of bridge.bridges||[])if(!after.world.has(b.root)||!same(before.world.get(b.root)?.toArray(),after.world.get(b.root)?.toArray()))throw Error('Retained bridge placement changed: '+b.id);
 if(restoredFloors.some(r=>!baseline.world.has(baseline.find(r.rootName))))throw Error('Original affected floor missing');
 return {part,report,mutableNodes:restoredNodeIds};
}

export function prepareRestoredPlan(input,withdrawal,bridge){
 const p=structuredClone(input);p.version=R827_VERSION;
 delete p.p0;delete p.p0Routes;delete p.p0AnnotationsApplied;delete p.wetZoneReplan;
 if(p.focusViews){delete p.focusViews.SV1;if(!Object.keys(p.focusViews).length)delete p.focusViews;}
 const retainedBridge=(bridge.bridges||[]).find(b=>b.floor===p.floor&&(p.tower==='A2'||p.tower==='LINK'));
 p.p0={shaftStatus:'WITHDRAWN',professionalApproval:false,note:R827_NOTE,...(retainedBridge?{bridge:retainedBridge.id,scheme:'A',notNecessaryEgress:true}:{}),...((withdrawal.uncovered||[]).some(r=>r.floor===p.floor)&&p.tower==='A2'?{planCoverage:'UNASSESSED'}:{})};
 return p;
}
