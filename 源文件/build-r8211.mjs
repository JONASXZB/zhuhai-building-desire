import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import * as T from 'three';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {read,write,append} from './glb-append.mjs';
import {saveSubset} from './glb-subset.mjs';
import {indexScene,descendants} from './r82-geometry.mjs';
import {restoreR823Whole} from './r823-resource.mjs';
import {wcAssemblyR8211} from './r8211-wc-components.mjs';

export const R8211_VERSION='R8.2.11';
export const R8211_NOTE='概念布置；待建筑/给排水/暖通/无障碍专业确认；待结构/消防/电梯专业确认';
export const R8211_SOURCE_SHA='33ab4de2c5509c2273eefeea7585a530e1727aff5894352f2089c493a5457a9b';
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const localMatrix=n=>n.matrix?new T.Matrix4().fromArray(n.matrix):new T.Matrix4().compose(new T.Vector3(...n.translation||[0,0,0]),new T.Quaternion(...n.rotation||[0,0,0,1]),new T.Vector3(...n.scale||[1,1,1]));

export async function buildR8211(root){
 const get=async p=>JSON.parse(await fs.readFile(path.join(root,p),'utf8'));
 const put=async(p,d)=>fs.writeFile(path.join(root,p),JSON.stringify(d,null,2)+'\n');
 for(const dir of ['模型/R8211','数据/R8211','验证/R8211'])await fs.mkdir(path.join(root,dir),{recursive:true});
 await restoreR823Whole(root,'数据/R828/build.json');
 const previous=await get('数据/R828/build.json'),source=await read(root+'/发布'+previous.whole),audit=await get('数据/R8211/source-audit.json');
 if(sha(source.b)!==R8211_SOURCE_SHA)throw Error('R8211 requires the accepted exact R828 whole model');
 const j=structuredClone(source.j),ix=indexScene(j),plans=await get('数据/R828/plans.json'),bridge=await get('数据/R828/bridge-study.json');
 const selected=audit.floors.filter(p=>!([22,23,24].includes(p.floor))),mutable=new Set(),removedReferences=[],geometry=new T.Group(),bindings=[],updatedFloors=[];
 const template=wcAssemblyR8211();
 for(const p of plans)p.version=R8211_VERSION;
 for(const a of selected){
  const p=plans.find(p=>p.id===a.id);if(!p||ix.find(p.rootName)!==a.floorRoot||!ix.world.has(a.coreRoot))throw Error('Audited floor source changed '+a.id);
  const removed=[];
  const detach=i=>{const parent=ix.parent.get(i);if(!Number.isInteger(parent))throw Error('No original parent '+i);j.nodes[parent].children=j.nodes[parent].children.filter(v=>v!==i);mutable.add(parent);removed.push(i);removedReferences.push({floorId:p.id,oldNode:i,parent,name:j.nodes[i].name});};
  for(const reserve of a.reserves.filter((r,i)=>i<2||p.floor===1)){
   const ids=descendants(source.j,reserve.node),doors=ids.filter(i=>source.j.nodes[i].extras?.door);
   if(doors.length!==1)throw Error('Ambiguous source WC entry '+p.id+' '+reserve.name);
   detach(doors[0]);
   for(const i of ids.filter(i=>source.j.nodes[i].extras?.coreSign))detach(i);
  }
  for(const i of (a.legacyInfillRoots||[]).filter((v,k)=>k<2||p.floor===1))detach(i);
  const assembly=wcAssemblyR8211({includeAccessible:p.floor===1});assembly.group.name='R8211_'+p.id+'_PUBLIC_TOILETS';
  assembly.group.userData={...assembly.group.userData,r8211:true,tower:'A2',floor:p.floor,role:'publicToiletFitout',professionalApproval:false,note:R8211_NOTE};
  geometry.add(assembly.group);bindings.push({p,a,name:assembly.group.name});
  const coverage=[-2,-1,30].includes(p.floor)?'CORE_ONLY_PARTIAL_FLOOR_DATA':p.floor>=26?'PUBLIC_CORE_ONLY_PRIVATE_BATHS_RETAINED':'PUBLIC_WC_LOCAL_GEOMETRY';
  p.publicToilets={coverage,rootNode:null,rooms:assembly.rooms,fixtures:assembly.fixtures,probes:assembly.probes,entryDoors:assembly.entryDoors,removedNodes:removed,professionalApproval:false,note:R8211_NOTE};
  p.focusViews={...(p.focusViews||{}),TOILETS:{position:[62, p.elevation+8,-6],target:[62,p.elevation+.8,.1]}};
  updatedFloors.push({id:p.id,tower:'A2',floor:p.floor,elevation:p.elevation,coverage,rootNode:null,drawingUrl:'/previews/R8211/a2-public-wc-plan.svg'});
 }
 globalThis.FileReader=class{readAsArrayBuffer(b){b.arrayBuffer().then(v=>{this.result=v;this.onloadend?.()})}};
 const componentFile=path.join(root,'模型/R8211/components.glb');await fs.writeFile(componentFile,Buffer.from(await new GLTFExporter().parseAsync(geometry,{binary:true,onlyVisible:false})));
 const bins=[source.bin],added=append(j,await read(componentFile),bins),templates=new Map(j.nodes[added.roots[0]].children.map(i=>[j.nodes[i].name,i]));
 for(const {p,a,name}of bindings){const i=templates.get(name);if(!Number.isInteger(i))throw Error('Exported WC binding missing '+name);const n=j.nodes[i],world=new T.Matrix4().makeTranslation(0,p.elevation,0).multiply(localMatrix(n));n.matrix=ix.world.get(a.floorRoot).clone().invert().multiply(world).toArray();delete n.translation;delete n.rotation;delete n.scale;(j.nodes[a.floorRoot].children??=[]).push(i);mutable.add(a.floorRoot);p.publicToilets.rootNode=i;updatedFloors.find(q=>q.id===p.id).rootNode=i;}
 const combined={j,bin:Buffer.concat(bins)},after=indexScene(j);
 for(const p of plans){
  const floor=after.find(p.rootName),roots=[floor],own=new Set(descendants(j,floor));p.floorRoot=floor;
  if(p.coreSource){const core=after.find(p.coreSource);if(!roots.includes(core))roots.push(core);}
  for(const i of bridge.floorRoots?.[p.id]||[])if(!roots.includes(i)&&!own.has(i))roots.push(i);
  const saved=roots.map(i=>[i,structuredClone(j.nodes[i])]);for(const i of roots){j.nodes[i].matrix=after.world.get(i).toArray();delete j.nodes[i].translation;delete j.nodes[i].rotation;delete j.nodes[i].scale;}
  await saveSubset(path.join(root,'模型/R8211/'+p.id+'.glb'),combined,roots);for(const [i,n]of saved)j.nodes[i]=n;
 }
 await write(path.join(root,'模型/R8211/patch-preview.glb'),j,combined.bin);
 const study={version:R8211_VERSION,date:'2026-10-17',sourceVersion:'R8.2.8',sourceWhole:previous.whole,sourceSHA:R8211_SOURCE_SHA,updatedFloors,template:{rooms:template.rooms,fixtures:template.fixtures,probes:template.probes,entryDoors:template.entryDoors,notes:template.notes},actualUpdatedFloors:selected.length,publicRooms:selected.length*2+1,accessibleFloors:[1],accessibilityCoverage:'1F_ONLY_USER_SCOPE_NOT_EACH_FLOOR_COMPLIANCE',privateHotelBathroomsRetained:48,uncovered:[22,23,24].map(floor=>({tower:'A2',floor,status:'UNASSESSED',reason:'缺完整平面数据；原预留和历史几何保留，本次不增加公厕布置、不计入验收'})),fixtureCapacityVerified:false,fullFloorBfsVerified:false,plumbingConnected:false,ventilationCalculated:false,photometryVerified:false,professionalApproval:false,note:R8211_NOTE};
 const patch={version:R8211_VERSION,sourceVersion:'R8.2.8',sourceWhole:previous.whole,sourceSHA:R8211_SOURCE_SHA,mutableNodes:[...mutable],removedReferences,changedFloors:selected.map(p=>p.id),originalBinaryPreserved:true,professionalApproval:false,note:R8211_NOTE};
 await put('数据/R8211/plans.json',plans);await put('数据/R8211/toilet-study.json',study);await put('数据/R8211/patch.json',patch);await put('数据/R8211/bridge-study.json',bridge);
 return {version:R8211_VERSION,updatedFloors:selected.length,publicRooms:study.publicRooms,removedReferences:removedReferences.length};
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===path.resolve(process.argv[1]))console.log(JSON.stringify(await buildR8211(path.resolve(import.meta.dirname,'..'))));
