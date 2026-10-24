import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import * as T from 'three';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {read,write,append} from './glb-append.mjs';
import {saveSubset} from './glb-subset.mjs';
import {indexScene,descendants,subtreeBounds} from './r82-geometry.mjs';
import {restoreR823Whole} from './r823-resource.mjs';
import {boardroom} from './r824-components.mjs';
import {chairTemplate} from './r823-components.mjs';
import {executiveMonitor,filingCabinet,meetingFour,strategyAV,boardCredenza,R8212_PROFESSIONAL_NOTE} from './r8212-components.mjs';

export const R8212_VERSION='R8.2.12';
export const R8212_SOURCE_SHA='d4f00663d808ac93285ffec2fd725a902f6b9923727a3946bd8132f2e75e4077';
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const round=n=>Number(n.toFixed(6));
const bounds=b=>[b.min.x,b.min.y,b.min.z,b.max.x,b.max.y,b.max.z].map(round);
const rect=b=>[b.min.x,b.min.z,b.max.x,b.max.z].map(round);
const box=a=>new T.Box3(new T.Vector3(...a.slice(0,3)),new T.Vector3(...a.slice(3)));
export function moveDeltaR8212(from,to,angle=0){return new T.Matrix4().makeTranslation(to[0],0,to[1]).multiply(new T.Matrix4().makeRotationY(angle)).multiply(new T.Matrix4().makeTranslation(-from[0],0,-from[1]));}
export function moveRectR8212(r,m){return rect(new T.Box3(new T.Vector3(r[0],0,r[1]),new T.Vector3(r[2],0,r[3])).applyMatrix4(m));}

// Recover the chairs from the exact historical constructor only after its full
// compacted position stream matches the retained GLB. Counts alone are not proof.
export function retainedMeetingChairsR8212(source,id,seats,ix){
 const rootInv=ix.world.get(id).clone().invert(),points=[];
 for(const n of descendants(source.j,id))if(source.j.nodes[n].mesh!==undefined){
  const matrix=rootInv.clone().multiply(ix.world.get(n));
  for(const primitive of source.j.meshes[source.j.nodes[n].mesh].primitives){
   const a=source.j.accessors[primitive.attributes.POSITION],v=source.j.bufferViews[a.bufferView];
   if(a.componentType!==5126||a.type!=='VEC3'||a.sparse)throw Error('Unsupported retained chair position stream');
   for(let k=0;k<a.count;k++){const off=(v.byteOffset||0)+(a.byteOffset||0)+k*(v.byteStride||12),p=new T.Vector3(source.bin.readFloatLE(off),source.bin.readFloatLE(off+4),source.bin.readFloatLE(off+8)).applyMatrix4(matrix);points.push(p.toArray().map(x=>x.toFixed(5)).join(','));}
  }
 }
 const expected=[],g=boardroom(seats);g.updateMatrixWorld(true);g.traverse(o=>{if(o.isMesh){const a=o.geometry.attributes.position;for(let k=0;k<a.count;k++)expected.push(new T.Vector3().fromBufferAttribute(a,k).applyMatrix4(o.matrixWorld).toArray().map(x=>x.toFixed(5)).join(','));}});
 const digest=a=>sha(Buffer.from(a.sort().join(';')));
 if(digest(points)!==digest(expected))throw Error('Retained meeting geometry differs from its constructor: '+id);
 const side=(seats-2)/2,length=side*.74+.60,placements=[];
 for(const x of[-1.1,1.1])for(let k=0;k<side;k++)placements.push([x,(k-(side-1)/2)*.74,x<0?-Math.PI/2:Math.PI/2]);
 for(const z of[-length/2-.58,length/2+.58])placements.push([0,z,z<0?Math.PI:0]);
 return {geometrySHA:digest(points),chairs:placements.map(([x,z,angle],k)=>{const c=chairTemplate(false);c.position.set(x,0,z);c.rotation.y=angle;c.updateMatrixWorld(true);const b=new T.Box3().setFromObject(c).applyMatrix4(ix.world.get(id));return {id:k,rect:rect(b),bounds:bounds(b),rotationY:angle,seats:1,sourceNode:id,reconstructionVerified:true};})};
}

export async function buildR8212(root){
 const get=async p=>JSON.parse(await fs.readFile(path.join(root,p),'utf8')),put=async(p,d)=>fs.writeFile(path.join(root,p),JSON.stringify(d,null,2)+'\n');
 for(const d of['模型/R8212','数据/R8212','验证/R8212'])await fs.mkdir(path.join(root,d),{recursive:true});
 await restoreR823Whole(root,'数据/R8211/build.json');
 const previous=await get('数据/R8211/build.json'),source=await read(root+'/发布'+previous.whole);
 if(sha(source.b)!==R8212_SOURCE_SHA)throw Error('R8212 requires the accepted exact R8211 model');
 const j=structuredClone(source.j),plans=await get('数据/R8211/plans.json'),p=plans.find(p=>p.id==='a2f20'),before=indexScene(j),floor=before.find(p.rootName),mutable=new Set([floor]),moves=[],removedReferences=[],changes=[],geometry=new T.Group(),addedComponents=[],probes=[],bindings=[];
 const find=id=>{const item=p.items.find(q=>q.id===id);if(!item||!before.active.includes(item.sourceNode))throw Error('Missing source '+id);return item;};
 const relocate=(id,from,to,angle=0)=>{const item=find(id),node=item.sourceNode,parent=before.parent.get(node),delta=moveDeltaR8212(from,to,angle),world=delta.clone().multiply(before.world.get(node));j.nodes[node].matrix=before.world.get(parent).clone().invert().multiply(world).toArray();delete j.nodes[node].translation;delete j.nodes[node].rotation;delete j.nodes[node].scale;mutable.add(node);const old=structuredClone(item),after=indexScene(j),b=subtreeBounds(j,node,after);item.rect=rect(b);item.y=[round(b.min.y-p.elevation),round(b.max.y-p.elevation)];const ws=p.workstations.find(w=>w.id===id);if(ws)ws.center=[...to];if(item.operationRect)item.operationRect=moveRectR8212(item.operationRect,delta);moves.push({assetId:id,sourceNode:node,parent,from,to,angle,fromRect:old.rect,toRect:item.rect,worldMatrix:world.toArray()});changes.push({id,type:'MOVE_RETAINED',zone:item.zone,summary:id==='CEO_DESK'?'CEO工作桌转向入口并向北移0.3m':id==='CEO_GUESTS'?'会客沙发移至西南侧，分离办公与会客':'战略会议桌向南移0.4m、向东移1.25m，避让入口门扫及显示端退让'});};
 relocate('CEO_DESK',[58,-14.8],[58,-15.1],Math.PI);
 relocate('CEO_GUESTS',[55.25,-16.6],[55.25,-11.9]);
 relocate('STRATEGY_12',[66,-14.2],[67.25,-13.8]);
 const originalMeeting=find('CEO_MEETING_4'),oldMeetingIndex=p.items.indexOf(originalMeeting),parent=before.parent.get(originalMeeting.sourceNode);
 j.nodes[parent].children=j.nodes[parent].children.filter(i=>i!==originalMeeting.sourceNode);mutable.add(parent);removedReferences.push({floorId:p.id,oldNode:originalMeeting.sourceNode,parent,name:j.nodes[originalMeeting.sourceNode].name,reason:'原资源保留；解除仅有桌体的旧四席会议组引用，以有四把实际椅子的新组替代'});
 const changed=indexScene(j),floorInv=changed.world.get(floor).clone().invert();
 function add(id,kind,zone,g,world,seats=0){
  g.name='R8212_'+id;g.userData={...g.userData,id,fixtureId:id,floorId:p.id,tower:'A2',floor:20,r8212:true,professionalApproval:false,note:R8212_PROFESSIONAL_NOTE};
  g.matrixAutoUpdate=false;g.matrix.copy(world);geometry.add(g);g.updateMatrixWorld(true);
  const b=new T.Box3().setFromObject(g),entry={id,kind,role:g.userData.role,zone,rootName:g.name,rootNode:null,rect:rect(b),bounds:bounds(b),y:[round(b.min.y),round(b.max.y)],seats,fixedWorkstations:0,worldMatrix:world.toArray(),professionalApproval:false};
  addedComponents.push(entry);bindings.push({entry,g});changes.push({id,type:'ADD',zone,summary:kind==='monitor'?'增加工作显示屏及桌面线缆收纳，保留原桌、台灯和键鼠':kind==='filing-cabinet'?'增加资料分类收纳及层板灯概念':kind==='meeting-four'?'补齐四把实际会议椅与圆桌':kind==='strategy-av'?'增加战略会议显示、摄像及声条概念':'增加董事会低柜收纳'});return entry;
 }
 const translation=(x,y,z)=>new T.Matrix4().makeTranslation(x,p.elevation+y,z);
 for(const id of['CEO_DESK','CTO_DESK',...Array.from({length:6},(_,i)=>'DIRECTOR_'+i+'_DESK')]){const item=find(id),entry=add(id+'_MONITOR','monitor',item.zone,executiveMonitor(),changed.world.get(item.sourceNode));entry.hostNode=item.sourceNode;}
 for(const [k,z]of[-15.5,-10.5,-5.5,5.5,10.5,15.5].entries()){
  const id='DIRECTOR_'+k+'_FILING',zone='DIRECTOR_'+k;add(id,'filing-cabinet',zone,filingCabinet(),translation(46.4,.02,z).multiply(new T.Matrix4().makeRotationY(-Math.PI/2)));
  probes.push({id:id+'_FRONT',role:'cabinet-operation',zone,type:'box',bounds:[46.70,75.10,z-.65,47.70,77.10,z+.65],excludeIds:[id],distance:1,professionalApproval:false});
 }
 const four=meetingFour(),meeting=add('CEO_MEETING_4','meeting-four','PROJECT',four,translation(60.15,0,-12.1),4);
 for(const q of four.userData.operationProbes)probes.push({...q,id:'CEO_'+q.id,zone:'PROJECT',bounds:bounds(box(q.bounds).applyMatrix4(four.matrix)),excludeIds:[meeting.id]});
 add('STRATEGY_AV','strategy-av','MEET',strategyAV(),translation(67.25,0,-17.6));
 add('BOARD_CREDENZA','board-credenza','E2',boardCredenza(),translation(83.525,.02,10.3));
 probes.push({id:'BOARD_CREDENZA_FRONT',role:'cabinet-operation',zone:'E2',type:'box',bounds:[82.25,75.10,9.35,83.25,77.10,11.25],excludeIds:['BOARD_CREDENZA'],distance:1,professionalApproval:false});
 globalThis.FileReader=class{readAsArrayBuffer(b){b.arrayBuffer().then(v=>{this.result=v;this.onloadend?.()})}};
 const file=path.join(root,'模型/R8212/components.glb');await fs.writeFile(file,Buffer.from(await new GLTFExporter().parseAsync(geometry,{binary:true,onlyVisible:false})));
 const bins=[source.bin],added=append(j,await read(file),bins),templates=new Map(j.nodes[added.roots[0]].children.map(i=>[j.nodes[i].name,i]));
 for(const {entry}of bindings){const i=templates.get(entry.rootName);if(!Number.isInteger(i))throw Error('Missing appended '+entry.id);j.nodes[i].matrix=floorInv.clone().multiply(new T.Matrix4().fromArray(entry.worldMatrix)).toArray();delete j.nodes[i].translation;delete j.nodes[i].rotation;delete j.nodes[i].scale;j.nodes[floor].children.push(i);entry.rootNode=i;}
 p.items.splice(oldMeetingIndex,1,{...originalMeeting,sourceNode:meeting.rootNode,rect:meeting.rect,y:meeting.y.map(y=>round(y-p.elevation)),seats:4,r8212:true,originalSourceNode:originalMeeting.sourceNode});
 for(const entry of addedComponents.filter(e=>e.id!=='CEO_MEETING_4'))p.items.push({id:entry.id,sourceNode:entry.rootNode,zone:entry.zone,rect:entry.rect,y:entry.y.map(y=>round(y-p.elevation)),kind:entry.kind,seats:entry.seats,r8212:true,fixedWorkstations:0});
 const names={FOCUS:['CTO办公室','CTO office'],PROJECT:['CEO办公室','CEO office'],RETREAT:['董事会会前准备','Board meeting support']};
 for(const z of p.amenitySubzones||[])if(names[z.id])z.name=names[z.id];
 p.version=R8212_VERSION;p.executiveUpgrade={version:R8212_VERSION,fixedWorkstations:10,privateOffices:8,meetingSeats:{board:16,strategy:12,ceo:4},professionalApproval:false,note:R8212_PROFESSIONAL_NOTE};
 const after=indexScene(j),meetingChairs=[],legacyMeetingVerification=[];
 for(const [id,seats]of[['BOARDROOM_16',16],['STRATEGY_12',12]]){const item=find(id),recovered=retainedMeetingChairsR8212(source,item.sourceNode,seats,before),delta=after.world.get(item.sourceNode).clone().multiply(before.world.get(item.sourceNode).clone().invert());legacyMeetingVerification.push({id,sourceNode:item.sourceNode,seats,geometrySHA:recovered.geometrySHA,fullGeometryMatched:true});for(const c of recovered.chairs){const b=box(c.bounds).applyMatrix4(delta);meetingChairs.push({...c,id:id+'_'+c.id,group:id,rect:rect(b),bounds:bounds(b)});}}
 for(const c of four.userData.chairs){const b=box(c.bounds).applyMatrix4(four.matrix);meetingChairs.push({...c,id:'CEO_MEETING_4_'+c.id,group:'CEO_MEETING_4',rect:rect(b),bounds:bounds(b),sourceNode:meeting.rootNode,reconstructionVerified:false,actualAddedChair:true});}
 const combined={j,bin:Buffer.concat(bins)},roots=[floor];if(p.coreSource)roots.push(after.find(p.coreSource));
 const saved=roots.map(i=>[i,structuredClone(j.nodes[i])]);for(const i of roots){j.nodes[i].matrix=after.world.get(i).toArray();delete j.nodes[i].translation;delete j.nodes[i].rotation;delete j.nodes[i].scale;}
 await saveSubset(path.join(root,'模型/R8212/a2f20.glb'),combined,roots);for(const [i,n]of saved)j.nodes[i]=n;
 await write(path.join(root,'模型/R8212/patch-preview.glb'),j,combined.bin);
 const patch={version:R8212_VERSION,sourceVersion:'R8.2.11',sourceWhole:previous.whole,sourceSHA:R8212_SOURCE_SHA,mutableNodes:[...mutable],removedReferences,changedFloors:['a2f20'],originalBinaryPreserved:true,professionalApproval:false,note:R8212_PROFESSIONAL_NOTE};
 const study={...patch,date:'2026-10-24',floorId:p.id,elevation:p.elevation,addedComponents,moves,changes,probes,meetingChairs,legacyMeetingVerification,privateOffices:8,fixedWorkstations:10,meetingSeats:{board:16,strategy:12,ceo:4},addedScreens:8,addedFilingCabinets:6,photometryVerified:false,acousticsVerified:false,electricalConnected:false,fullFloorEgressVerified:false,uncovered:[22,23,24].map(floor=>({tower:'A2',floor,status:'UNASSESSED',reason:'缺完整平面数据，本次仅20F优化，不增加覆盖声明'}))};
 await put('数据/R8212/plans.json',plans);await put('数据/R8212/executive-study.json',study);await put('数据/R8212/patch.json',patch);await put('数据/R8212/bridge-study.json',await get('数据/R8211/bridge-study.json'));
 return {version:R8212_VERSION,changedFloors:patch.changedFloors,addedComponents:addedComponents.length,moves:moves.length,actualMeetingChairs:meetingChairs.length};
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===path.resolve(process.argv[1]))console.log(JSON.stringify(await buildR8212(path.resolve(import.meta.dirname,'..'))));
