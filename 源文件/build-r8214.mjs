import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import * as T from 'three';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {read,write,append} from './glb-append.mjs';
import {saveSubset} from './glb-subset.mjs';
import {indexScene} from './r82-geometry.mjs';
import {restoreR823Whole} from './r823-resource.mjs';

export const SOURCE_SHA='0febaa4dfd25961926215c409b7f4edab0c3db244086ce20b918471b38211cd4';
export const VERSION='R8.2.14';
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const round=n=>+n.toFixed(6);
const palette={wood:new T.MeshStandardMaterial({color:0xb99b76,roughness:.7}),metal:new T.MeshStandardMaterial({color:0x424b49,roughness:.65}),fabric:new T.MeshStandardMaterial({color:0x72867a,roughness:.92})};
const unit=new T.BoxGeometry(1,1,1);
function part(g,name,material,position,size){const m=new T.Mesh(unit,material);m.name=name;m.position.fromArray(position);m.scale.fromArray(size);m.userData={category:'furniture',r8214:true};g.add(m);return m;}
export function diningTable(id){
 const g=new T.Group();g.name='R8214_'+id;g.userData={id,category:'furniture',r8214:true,role:'dining-table',seats:4};
 part(g,'TABLE_TOP',palette.wood,[0,.75,0],[1.4,.05,.8]);
 for(const x of[-.55,.55])for(const z of[-.28,.28])part(g,'TABLE_LEG',palette.metal,[x,.35,z],[.045,.7,.045]);
 for(const x of[-.4,.4])for(const side of[-1,1]){
  const chair=new T.Group();chair.name=id+'_CHAIR_'+x+'_'+side;chair.userData={r8214:true,category:'furniture',role:'dining-chair',seats:1};
  part(chair,'CHAIR_SEAT',palette.fabric,[x,.45,side*.76],[.45,.06,.46]);
  part(chair,'CHAIR_BACK',palette.fabric,[x,.7,side*.97],[.45,.48,.04]);
  for(const dx of[-.17,.17])for(const dz of[-.15,.15])part(chair,'CHAIR_LEG',palette.metal,[x+dx,.21,side*.76+dz],[.035,.42,.035]);g.add(chair);
 }
 return g;
}
export function placements(){
 const out=[];
 for(const x of[49,52,76,79.1])for(const z of[-16.5,-13,-9.5,-6,6,9.5,13,16.5]){
  if(x===52&&Math.abs(z)===16.5)continue; // Keep both x=53 edge columns clear, including pullback.
  out.push({id:'DINING_'+String(out.length+1).padStart(2,'0'),x,z,zone:(x<54?'W':'E')+(z<0?'1':'2')});
 }
 return out;
}
export function diningRoutes(elevation){return [
 {id:'WEST_SOUTH',points:[[50.5,-18],[50.5,-3.8],[55,-3.8]],width:1.2},
 {id:'WEST_NORTH',points:[[50.5,18],[50.5,3.8],[55,3.8]],width:1.2},
 {id:'EAST_SOUTH',points:[[77.55,-18],[77.55,-3.8],[73,-3.8]],width:1.2},
 {id:'EAST_NORTH',points:[[77.55,18],[77.55,3.8],[73,3.8]],width:1.2},
 ].map(r=>({...r,elevation,height:2.2,note:'餐区至公共环廊的局部通道；不作为全层疏散或无障碍认证'}));}

export async function buildR8214(root){
 const get=async p=>JSON.parse(await fs.readFile(path.join(root,p),'utf8')),put=async(p,d)=>fs.writeFile(path.join(root,p),JSON.stringify(d,null,2)+'\n');
 for(const d of['模型/R8214','数据/R8214','验证/R8214'])await fs.mkdir(path.join(root,d),{recursive:true});
 await restoreR823Whole(root,'数据/R8213/build.json');const previous=await get('数据/R8213/build.json'),source=await read(root+'/发布'+previous.whole);
 if(sha(source.b)!==SOURCE_SHA)throw Error('Exact accepted R8213 model required');
 const j=structuredClone(source.j),plans=await get('数据/R8213/plans.json'),p=plans.find(p=>p.id==='a2f4'),ix=indexScene(j),floor=ix.find(p.rootName),inverse=ix.world.get(floor).clone().invert();
 const oldDining=p.items.filter(i=>i.id.startsWith('DINING_'));if(oldDining.length!==8||p.diningSeats!==48)throw Error('Unexpected source dining inventory');
 // Only detach the eight original dining roots; keep all resources and every other reference.
 const removed=new Set(oldDining.map(i=>i.sourceNode)),mutableNodes=[];
 for(let i=0;i<source.j.nodes.length;i++)if(source.j.nodes[i].children?.some(c=>removed.has(c))){mutableNodes.push(i);j.nodes[i].children=j.nodes[i].children.filter(c=>!removed.has(c));}
 const geometry=new T.Group(),rows=[];
 for(const spec of placements()){
  const g=diningTable(spec.id);g.position.set(spec.x,p.elevation+.045,spec.z);g.userData={...g.userData,floorId:p.id,zone:spec.zone};geometry.add(g);geometry.updateMatrixWorld(true);
  const b=new T.Box3().setFromObject(g,true);rows.push({...spec,rootName:g.name,seats:4,worldMatrix:g.matrixWorld.toArray(),bounds:[...b.min.toArray(),...b.max.toArray()].map(round),rect:[b.min.x,b.min.z,b.max.x,b.max.z].map(round),operationRect:[spec.x-.75,spec.z-1.5,spec.x+.75,spec.z+1.5],chairPullback:.5});
 }
 globalThis.FileReader=class{readAsArrayBuffer(b){b.arrayBuffer().then(v=>{this.result=v;this.onloadend?.()})}};
 const componentPath=root+'/模型/R8214/components.glb';await fs.writeFile(componentPath,Buffer.from(await new GLTFExporter().parseAsync(geometry,{binary:true,onlyVisible:false})));
 const bins=[source.bin],added=append(j,await read(componentPath),bins),templates=new Map(j.nodes[added.roots[0]].children.map(i=>[j.nodes[i].name,i]));
 for(const row of rows){const i=templates.get(row.rootName);if(!Number.isInteger(i))throw Error('Missing dining root');j.nodes[i].matrix=inverse.clone().multiply(new T.Matrix4().fromArray(row.worldMatrix)).toArray();delete j.nodes[i].translation;delete j.nodes[i].rotation;delete j.nodes[i].scale;j.nodes[floor].children.push(i);row.rootNode=i;}
 if(!mutableNodes.includes(floor))mutableNodes.push(floor);
 p.items=p.items.filter(i=>!removed.has(i.sourceNode));for(const r of rows)p.items.push({id:r.id,zone:r.zone,sourceNode:r.rootNode,rect:r.rect,y:[.045,.985],seats:4,kind:'dining',r8214:true,operationRect:r.operationRect});
 p.version=VERSION;p.diningSeats=120;p.diningUpgrade={version:VERSION,previousSeats:48,seats:120,tables:30,chairPullback:.5,professionalApproval:false,kitchenCapacityVerified:false};p.routes.push(...diningRoutes(p.elevation));
 const combined={j,bin:Buffer.concat(bins)},after=indexScene(j),roots=[floor];if(p.coreSource)roots.push(after.find(p.coreSource));
 const saved=roots.map(i=>[i,structuredClone(j.nodes[i])]);for(const i of roots){j.nodes[i].matrix=after.world.get(i).toArray();delete j.nodes[i].translation;delete j.nodes[i].rotation;delete j.nodes[i].scale;}
 await saveSubset(root+'/模型/R8214/a2f4.glb',combined,roots);for(const [i,n]of saved)j.nodes[i]=n;await write(root+'/模型/R8214/patch-preview.glb',j,combined.bin);
 const patch={version:VERSION,sourceVersion:'R8.2.13',sourceWhole:previous.whole,sourceSHA:SOURCE_SHA,mutableNodes,removedReferences:[...removed],changedFloors:['a2f4'],originalBinaryPreserved:true,professionalApproval:false};
 const study={...patch,date:'2026-10-26',floorId:p.id,elevation:p.elevation,oldDining,newDining:rows,seats:120,routes:diningRoutes(p.elevation),kitchenCapacityVerified:false,fullFloorEgressVerified:false,note:'120个真实餐椅，局部家具/拉椅/通道检查；厨房、后勤、电梯与全楼疏散仍需专业确认'};
 await put('数据/R8214/plans.json',plans);await put('数据/R8214/patch.json',patch);await put('数据/R8214/dining-study.json',study);
 return {version:VERSION,tables:rows.length,seats:120,changedFloors:['a2f4'],removedReferences:[...removed]};
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===path.resolve(process.argv[1]))console.log(JSON.stringify(await buildR8214(path.resolve(import.meta.dirname,'..'))));
