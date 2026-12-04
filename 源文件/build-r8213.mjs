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
import {algorithmicRelief,orbitSculpture,R8213_PROFESSIONAL_NOTE} from './r8213-art-components.mjs';

export const R8213_VERSION='R8.2.13';
export const R8213_SOURCE_SHA='0ee622d2401e036b9366793427ca83187b353571ca6154ce9a39487b7802cf52';
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const round=n=>Number(n.toFixed(6));
const wall=(sourceNode,surfacePoint,normal)=>({type:'wall-standoff',sourceNodes:[sourceNode],surfacePoint,normal,gap:.011});
const top=(sourceNode,surfacePoint)=>({type:'cabinet-top',sourceNodes:[sourceNode],surfacePoint,normal:[0,1,0],planeY:surfacePoint[1]});

// Every location was checked against retained, opaque wall faces or actual
// cabinet triangles. E1 reception has glass boundaries, so it receives no wall art.
export const ART_PLACEMENTS_R8213=[
 {id:'CEO_RELIEF',zone:'PROJECT',kind:'relief',variant:0,position:[54.095,77.05,-14.4],rotationY:Math.PI/2,viewNormal:[1,0,0],mount:wall(139434,[54.06,77.05,-14.4],[1,0,0])},
 {id:'CTO_RELIEF',zone:'FOCUS',kind:'relief',variant:1,position:[70.095,77.05,-15.1],rotationY:Math.PI/2,viewNormal:[1,0,0],mount:wall(139391,[70.06,77.05,-15.1],[1,0,0])},
 ...[-13.085,-8.085,-3.085,7.915,12.915,13.085].map((z,k)=>({id:'DIRECTOR_'+k+'_RELIEF',zone:'DIRECTOR_'+k,kind:'relief',variant:k+2,position:[49.3,77.05,z],rotationY:k===5?0:Math.PI,viewNormal:k===5?[0,0,1]:[0,0,-1],mount:wall([139250,139271,139273,139313,139332,139332][k],[49.3,77.05,[-13.05,-8.05,-3.05,7.95,12.95,13.05][k]],k===5?[0,0,1]:[0,0,-1])})),
 {id:'CEO_SCULPTURE',zone:'PROJECT',kind:'sculpture',variant:0,position:[56.6,75.78,-16.8],rotationY:0,scale:1,viewNormal:[1,0,0],mount:top(139442,[56.6,75.78,-16.8])},
 {id:'CTO_SCULPTURE',zone:'FOCUS',kind:'sculpture',variant:3,position:[73.15,75.78,-12.7],rotationY:0,scale:1,viewNormal:[1,0,0],mount:top(139451,[73.15,75.78,-12.7])},
 {id:'BOARD_SCULPTURE',zone:'E2',kind:'sculpture',variant:6,position:[83.525,76.1,10.3],rotationY:Math.PI/2,scale:.8,viewNormal:[-1,0,0],mount:top(149360,[83.525,76.1,10.3])},
];

export async function buildR8213(root){
 const get=async p=>JSON.parse(await fs.readFile(path.join(root,p),'utf8')),put=async(p,d)=>fs.writeFile(path.join(root,p),JSON.stringify(d,null,2)+'\n');
 for(const d of['模型/R8213','数据/R8213','验证/R8213'])await fs.mkdir(path.join(root,d),{recursive:true});
 await restoreR823Whole(root,'数据/R8212/build.json');
 const previous=await get('数据/R8212/build.json'),source=await read(root+'/发布'+previous.whole);
 if(sha(source.b)!==R8213_SOURCE_SHA)throw Error('R8213 requires the accepted exact R8212 model');
 const j=structuredClone(source.j),plans=await get('数据/R8212/plans.json'),p=plans.find(p=>p.id==='a2f20'),ix=indexScene(j),floor=ix.find(p.rootName),floorInverse=ix.world.get(floor).clone().invert(),geometry=new T.Group(),addedComponents=[];
 for(const spec of ART_PLACEMENTS_R8213){
  if(!spec.mount.sourceNodes.every(i=>ix.world.has(i)))throw Error('Inactive support '+spec.id);
  const g=spec.kind==='relief'?algorithmicRelief({variant:spec.variant}):orbitSculpture({variant:spec.variant,scale:spec.scale});
  g.name='R8213_'+spec.id;g.position.fromArray(spec.position);g.rotation.y=spec.rotationY;
  g.userData={...g.userData,id:spec.id,assetId:spec.id,fixtureId:spec.id,floorId:'a2f20',zone:spec.zone,mount:spec.mount,viewNormal:spec.viewNormal};geometry.add(g);geometry.updateMatrixWorld(true);
  const b=new T.Box3().setFromObject(g,true),bounds=[...b.min.toArray(),...b.max.toArray()].map(round),entry={...structuredClone(spec),rootName:g.name,rootNode:null,role:g.userData.role,titleCN:g.userData.titleCN,bounds,rect:[b.min.x,b.min.z,b.max.x,b.max.z].map(round),y:[b.min.y,b.max.y].map(round),worldMatrix:g.matrixWorld.toArray(),focusTarget:b.getCenter(new T.Vector3()).toArray().map(round),seats:0,fixedWorkstations:0,professionalApproval:false};
  addedComponents.push(entry);
 }
 globalThis.FileReader=class{readAsArrayBuffer(b){b.arrayBuffer().then(v=>{this.result=v;this.onloadend?.()})}};
 const file=path.join(root,'模型/R8213/components.glb');await fs.writeFile(file,Buffer.from(await new GLTFExporter().parseAsync(geometry,{binary:true,onlyVisible:false})));
 const bins=[source.bin],added=append(j,await read(file),bins),templates=new Map(j.nodes[added.roots[0]].children.map(i=>[j.nodes[i].name,i]));
 for(const entry of addedComponents){const i=templates.get(entry.rootName);if(!Number.isInteger(i))throw Error('Missing appended '+entry.id);j.nodes[i].matrix=floorInverse.clone().multiply(new T.Matrix4().fromArray(entry.worldMatrix)).toArray();delete j.nodes[i].translation;delete j.nodes[i].rotation;delete j.nodes[i].scale;j.nodes[floor].children.push(i);entry.rootNode=i;p.items.push({id:entry.id,sourceNode:i,zone:entry.zone,rect:entry.rect,y:entry.y.map(y=>round(y-p.elevation)),kind:entry.kind,seats:0,r8213:true,fixedWorkstations:0});}
 p.version=R8213_VERSION;p.artUpgrade={version:R8213_VERSION,artworks:11,wallReliefs:8,sculptures:3,privateOffices:8,fixedWorkstations:10,layoutMoved:false,professionalApproval:false,note:R8213_PROFESSIONAL_NOTE};
 const combined={j,bin:Buffer.concat(bins)},after=indexScene(j),roots=[floor];if(p.coreSource)roots.push(after.find(p.coreSource));
 const saved=roots.map(i=>[i,structuredClone(j.nodes[i])]);for(const i of roots){j.nodes[i].matrix=after.world.get(i).toArray();delete j.nodes[i].translation;delete j.nodes[i].rotation;delete j.nodes[i].scale;}
 await saveSubset(path.join(root,'模型/R8213/a2f20.glb'),combined,roots);for(const [i,n]of saved)j.nodes[i]=n;
 await write(path.join(root,'模型/R8213/patch-preview.glb'),j,combined.bin);
 const patch={version:R8213_VERSION,sourceVersion:'R8.2.12',sourceWhole:previous.whole,sourceSHA:R8213_SOURCE_SHA,mutableNodes:[floor],removedReferences:[],changedFloors:['a2f20'],originalBinaryPreserved:true,professionalApproval:false,note:R8213_PROFESSIONAL_NOTE};
 const study={...patch,date:'2026-10-24',floorId:'a2f20',elevation:75,artworkCount:11,wallReliefs:8,sculptures:3,addedComponents,retainedExecutiveStudy:'数据/R8212/executive-study.json',privateOffices:8,fixedWorkstations:10,meetingSeats:{board:16,strategy:12,ceo:4},artSeries:'流形与双轨 / Parametric contours and orbits',animation:false,textureAssets:0,lightingObjects:0,anchorageVerified:false,structuralFixingsVerified:false,fullFloorEgressVerified:false,photometryVerified:false,professionalApproval:false,uncovered:[22,23,24].map(floor=>({tower:'A2',floor,status:'UNASSESSED',reason:'缺完整平面数据，本轮仅20F艺术陈设，不扩展覆盖'}))};
 await put('数据/R8213/plans.json',plans);await put('数据/R8213/art-study.json',study);await put('数据/R8213/patch.json',patch);await put('数据/R8213/bridge-study.json',await get('数据/R8212/bridge-study.json'));
 return {version:R8213_VERSION,changedFloors:['a2f20'],artworks:11,wallReliefs:8,sculptures:3,movedSourceAssets:0};
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===path.resolve(process.argv[1]))console.log(JSON.stringify(await buildR8213(path.resolve(import.meta.dirname,'..'))));
