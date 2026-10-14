import {annotateP0} from './r826-plan-annotations.mjs';
import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import {read,write} from './glb-append.mjs';
import {saveSubset} from './glb-subset.mjs';
import {indexScene,descendants,subtreeBounds} from './r82-geometry.mjs';
import {restoreR823Whole} from './r823-resource.mjs';
import {applyShaft,P0_NOTE} from './r826-shaft.mjs';
import {applyBridges} from './r826-bridge.mjs';
const root=import.meta.dirname+'/..',get=async p=>JSON.parse(await fs.readFile(root+'/'+p,'utf8')),put=async(p,d)=>fs.writeFile(root+'/'+p,JSON.stringify(d,null,2)+'\n'),sha=b=>crypto.createHash('sha256').update(b).digest('hex');
for(const p of['模型/R826','数据/R826','验证/R826'])await fs.mkdir(root+'/'+p,{recursive:true});
await restoreR823Whole(root,'数据/R824/build.json');
const baseline=await get('数据/R824/build.json'),source=await read(root+'/发布'+baseline.whole),original=structuredClone(source.j);
if(sha(source.b)!=='c8b3ce80a919b07f95b5c5f9dcde5e21d5e2af686cce712e7fadd544e61c5063')throw Error('R824 frozen whole hash mismatch');
const merged=new Map();for(const v of['R82','R821','R822','R824'])for(const p of await get('数据/'+v+'/plans.json'))merged.set(p.id,structuredClone(p));
const plans=[...merged.values()].filter(p=>p.tower==='A2');for(const p of plans){p.version='R8.2.6';p.rootName='A2_'+String(p.floor).padStart(2,'0')+'F';p.viewId=p.id;}
globalThis.FileReader=class{readAsArrayBuffer(b){b.arrayBuffer().then(v=>{this.result=v;this.onloadend?.();});}};
const shaft=await applyShaft({j:structuredClone(source.j),bin:source.bin},plans,await get('数据/R82/service-shaft-study.json'));
await fs.writeFile(root+'/模型/R826/shaft-components.glb',shaft.componentsBytes);
await put('数据/R826/shaft-study.json',shaft.report);await put('验证/R826/shaft-geometry.json',shaft.report);
const bridge=await applyBridges(shaft.part),part=bridge.part,idx=indexScene(part.j),mutable=[...new Set([...shaft.mutableNodes,...bridge.mutableNodes])];
await put('数据/R826/bridge-study.json',bridge.report);await put('验证/R826/bridge-geometry.json',bridge.report);
for(const l of shaft.report.landings.filter(l=>l.floor<0))plans.push({id:l.id,viewId:l.id,tower:'A2',floor:l.floor,elevation:l.elevation,rootName:l.rootName,version:'R8.2.6',name:['地下后勤接口 '+l.level,l.level+' underground service interface'],polygon:[[32,-32],[96,-32],[96,32],[32,32]],zones:[],items:[],columns:[],doors:[],routes:[],p0:{shaft:'SV1',note:P0_NOTE},note:P0_NOTE});
for(const floor of[22,23,24])plans.push({id:'a2f'+floor,viewId:'a2f'+floor,tower:'A2',floor,elevation:Math.round((4.8+(floor-2)*3.9)*1e5)/1e5,rootName:'A2_'+floor+'F',version:'R8.2.6',name:['仅井道概念位置 / 完整平面未覆盖','shaft envelope only / no full floor plan'],polygon:[[46,-18],[77,-18],[82,-13],[82,15],[79,18],[46,18]],zones:[],items:[],columns:[],doors:[],routes:[],p0:{shaft:'SV1',status:'UNASSESSED',note:P0_NOTE},note:'缺完整平面数据；SV1 冲突消解未覆盖。'+P0_NOTE});
for(const b of bridge.report.bridges)plans.push({id:'link'+b.floor,viewId:'link'+b.floor,tower:'LINK',floor:b.floor,elevation:b.elevation,rootName:'LINK_'+b.floor+'F',version:'R8.2.6',name:['桥廊方案 A '+b.floor+'F','Scheme A bridge '+b.floor+'F'],polygon:[[16,-9],[46,-9],[46,-1],[16,-1]],zones:[],items:[],columns:[],doors:[],routes:[],p0:{bridge:b.id,scheme:'A',notNecessaryEgress:true,note:P0_NOTE},note:'桥廊不计为必要疏散出口；'+P0_NOTE});
const round=x=>Math.round(x*1e5)/1e5;
for(const p of plans){const floor=idx.find(p.rootName);p.floorRoot=floor;p.items=descendants(part.j,floor).filter(i=>part.j.nodes[i].extras?.assetId).map(i=>{const n=part.j.nodes[i],b=subtreeBounds(part.j,i,idx);return {id:n.extras.assetId,zone:n.extras.zoneId,rect:[b.min.x,b.min.z,b.max.x,b.max.z].map(round),y:[b.min.y-p.elevation,b.max.y-p.elevation].map(round),sourceNode:i,dimensionBasis:'R826 actual current geometry; resources and materials retained'};});p.p0={...p.p0,shaft:'SV1',landing:shaft.report.landings.find(l=>l.id===p.id),note:P0_NOTE};p.p0Routes=shaft.report.routes.filter(r=>r.floor===p.floor);p.focusViews={...p.focusViews,SV1:{position:[76,p.elevation+8,-9],target:[70.5,p.elevation+1.5,-14.5]}};
 annotateP0(p,shaft.report);
 const roots=[floor];if(p.coreSource){try{roots.push(idx.find(p.coreSource));}catch{}}
 for(const i of bridge.floorRoots?.[p.id]||[])if(!roots.includes(i)&&!descendants(part.j,floor).includes(i))roots.push(i);
 const saved=roots.map(i=>[i,structuredClone(part.j.nodes[i])]);for(const i of roots){part.j.nodes[i].matrix=idx.world.get(i).toArray();delete part.j.nodes[i].translation;delete part.j.nodes[i].rotation;delete part.j.nodes[i].scale;}await saveSubset(root+'/模型/R826/'+p.id+'.glb',part,roots);for(const[i,n]of saved)part.j.nodes[i]=n;await put('数据/R826/'+p.id+'-plan.json',p);
}
const specials=[...new Set([...shaft.specialRoots,...Object.values(bridge.floorRoots||{}).flat()])],savedSpecial=specials.map(i=>[i,structuredClone(part.j.nodes[i])]);for(const i of specials){part.j.nodes[i].matrix=idx.world.get(i).toArray();delete part.j.nodes[i].translation;delete part.j.nodes[i].rotation;delete part.j.nodes[i].scale;}await saveSubset(root+'/模型/R826/p0-special.glb',part,specials);for(const[i,n]of savedSpecial)part.j.nodes[i]=n;
await write(root+'/模型/R826/patch-preview.glb',part.j,part.bin);await put('数据/R826/plans.json',plans);
const patch={version:'R8.2.6',baselineCommit:'92b9a5d',sourceWhole:baseline.whole,sourceSHA:sha(source.b),mutableNodes:mutable,originalBinaryPreserved:part.bin.subarray(0,source.bin.length).equals(source.bin),changedFloors:plans.map(p=>p.id),sceneChanges:bridge.report.sceneChanges||[],replacements:bridge.report.replacements||[],professionalApproval:false,note:P0_NOTE};await put('数据/R826/patch.json',patch);
const checks=[];for(const key of['nodes','meshes','accessors','bufferViews','materials','textures','images','samplers'])checks.push({id:'preserve_'+key,pass:(original[key]||[]).every((n,i)=>key==='nodes'&&mutable.includes(i)||JSON.stringify(n)===JSON.stringify(part.j[key][i]))});checks.push({id:'original_binary_prefix',pass:patch.originalBinaryPreserved});await put('验证/R826/preservation.json',{version:'R8.2.6',sourceSHA:patch.sourceSHA,checks,passed:checks.every(c=>c.pass),mutableNodes:mutable,note:P0_NOTE});
console.log(JSON.stringify({stage:'LOCAL',floors:plans.length,legacyConflicts:shaft.report.relocations.length,furnitureClearancePass:shaft.report.furnitureClearancePass,functionVolumePass:shaft.report.functionVolumePass,routeClearancePass:shaft.report.routeClearancePass,preserved:checks.every(c=>c.pass),note:P0_NOTE}));
