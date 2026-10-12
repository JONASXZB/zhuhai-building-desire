import fs from 'node:fs/promises';import crypto from 'node:crypto';import * as T from 'three';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {read,write,append} from './glb-append.mjs';import {saveSubset} from './glb-subset.mjs';
import {indexScene,descendants,meshBounds,subtreeBounds,ancestorCategory,meshIntersectsBox} from './r82-geometry.mjs';
import {inside,corners} from './r821-geometry.mjs';import {restoreR823Whole} from './r823-resource.mjs';
import * as O from './office-components.mjs';import * as C from './r823-components.mjs';import * as D from './r824-components.mjs';
const root=import.meta.dirname+'/..',get=async x=>JSON.parse(await fs.readFile(root+'/'+x));
await restoreR823Whole(root);const baseSpec=await get('数据/R823/build.json'),source=await read(root+'/发布'+baseSpec.whole),j=structuredClone(source.j),before=indexScene(source.j),plans=await get('数据/R823/plans.json'),config=await get('数据/R824/design-config.json');
const geometry=new T.Group(),mutable=new Set(),bindings=[],changes=[],checks=[],round=x=>Math.round(x*1e5)/1e5;
for(const d of ['模型/R824','数据/R824','验证/R824'])await fs.mkdir(root+'/'+d,{recursive:true});
const rect=b=>[b.min.x,b.min.z,b.max.x,b.max.z].map(round),overlap=(a,b,m=0)=>a[0]<b[2]+m&&a[2]>b[0]-m&&a[1]<b[3]+m&&a[3]>b[1]-m;
function localMatrix(n){return n.matrix?new T.Matrix4().fromArray(n.matrix):new T.Matrix4().compose(new T.Vector3(...(n.translation||[0,0,0])),new T.Quaternion(...(n.rotation||[0,0,0,1])),new T.Vector3(...(n.scale||[1,1,1])))}
function placeOriginal(i,x,z,angle,elevation,oldRect){const old=before.world.get(i),v=new T.Vector3((oldRect[0]+oldRect[2])/2,elevation,(oldRect[1]+oldRect[3])/2),world=new T.Matrix4().makeTranslation(x,elevation,z).multiply(new T.Matrix4().makeRotationY(angle)).multiply(new T.Matrix4().makeTranslation(-v.x,-elevation,-v.z)).multiply(old);
 const parent=before.parent.get(i),parentWorld=parent===undefined?new T.Matrix4():before.world.get(parent);j.nodes[i].matrix=parentWorld.clone().invert().multiply(world).toArray();delete j.nodes[i].translation;delete j.nodes[i].rotation;delete j.nodes[i].scale;mutable.add(i);return {from:[v.x,v.z],to:[x,z],angleDeg:angle*180/Math.PI};}
function add(g,p,parent,id,zone,extra={}){g.name='R824_'+p.id+'_'+id;g.userData={...g.userData,assetId:id,zoneId:zone,category:g.userData.category||'furniture',r824:true,...extra};geometry.add(g);bindings.push({name:g.name,p,parent,id,zone,extra});return g;}
for(const p of plans){
 const cfg=config.find(c=>c.id===p.id),floor=before.find(p.rootName),oldFit=before.active.find(i=>j.nodes[i].name===`${p.tower}_${p.floor}F_R81_Fitout`),parent=oldFit===undefined?floor:oldFit,ids=descendants(j,floor),solids=ids.filter(i=>j.nodes[i].mesh!==undefined&&!['slabs','ceiling','lighting','routes','risk','clearances','mep'].includes(ancestorCategory(j,i,before))).map(i=>({i,b:meshBounds(j,i,before)}));
 p.version='R8.2.4';p.designTheme=cfg.theme;p.designVariant=cfg.variant;p.newFeatures=[];p.teamLayoutChanges=[];
 const parentWorld=before.world.get(parent);if(!parentWorld)throw Error('Floor/fitout not found '+p.id);
 if(cfg.executive){
  j.nodes[parent].children=[];mutable.add(parent);p.items=[];p.workstations=[];p.doors=[];p.routes=[];p.labels=[];p.fixedWorkstations=10;p.focusSharedSeats=0;p.sharedCollaborationSeatsAdded=0;
  p.name=['futureAI 董事会与高级管理层','futureAI board & executive floor'];p.executiveOffices=8;p.boardroomSeats=16;p.nominalDoorWidth=1.3;p.ceilingHeight=3.25;p.partitionJunctionReview='Above-ceiling fire/acoustic sealing and existing-column junctions pending specialist detailing';
  const oldZones=structuredClone(p.zones),z=id=>oldZones.find(z=>z.id===id);p.zones=oldZones.filter(z=>!['W1','W2'].includes(z.id));
  const roles=['首席运营官 COO','首席财务官 CFO','首席产品官 CPO','研发平台主管','国际业务主管','战略与法务主管'];
  const roomFrame=O.group(null,'R824 Executive partitions','walls'),doorData={doors:[]};
  function partition(z,id){let segments=[[46,51.6]];for(const c of p.columns)if(z>=c.rect[1]-.05&&z<=c.rect[3]+.05){const next=[];for(const [a,b]of segments){if(c.rect[2]<=a||c.rect[0]>=b)next.push([a,b]);else{if(c.rect[0]>a)next.push([a,c.rect[0]]);if(c.rect[2]<b)next.push([c.rect[2],b]);}}segments=next;}for(const [a,b]of segments)O.wall(roomFrame,id,[a,z],[b,z],null,false,.1,3.25);}
  for(const [side,minZ,maxZ]of[['N',-18,-3],['S',3,18]]){
   p.zones.push({id:'EXEC_PASS_'+side,name:['高管内部走廊','Executive corridor'],poly:[[51.6,minZ],[54,minZ],[54,maxZ],[51.6,maxZ]],area:36,nominalWidth:2.4,usableRouteWidth:1.2,endColumnPocket:true});
   for(let k=0;k<3;k++){const a=minZ+k*5,b=a+5,id='DIRECTOR_'+(side==='N'?k:k+3),role=roles[side==='N'?k:k+3];p.zones.push({id,name:[role,'Director office'],poly:[[46,a],[51.6,a],[51.6,b],[46,b]],area:28});
    O.wall(roomFrame,id+' privacy glass',[51.6,a],[51.6,b],[2.5,1.3],true,.1,3.25);if(k)partition(a,id+' shared partition');if(side==='N'&&k===2)partition(b,id+' end privacy wall');if(side==='S'&&k===0)partition(a,id+' end privacy wall');
    const d=O.door(doorData,roomFrame,id+'_ENTRY',[51.6,a+1.85],[51.6,a+3.15],-1);p.doors.push({...d.userData.door,zone:id,connects:'EXEC_PASS_'+side});
    const desk=D.executiveDesk(role);desk.position.set(48.9,0,(a+b)/2-.4);add(desk,p,parent,id+'_DESK',id,{fixedWorkstations:1,role,operationRect:[48.4,(a+b)/2+.6,49.4,(a+b)/2+1.6]});p.workstations.push({id:id+'_DESK',seats:1,type:'FIXED',center:[48.9,(a+b)/2-.4]});
    p.labels.push({cn:role,en:'EXECUTIVE OFFICE',at:[48.8,p.elevation+1.9,(a+b)/2]});
   }
  }
  for(const [id,name]of[['PROJECT',['CEO办公室','CEO office']],['FOCUS',['技术主管办公室','Chief technology officer']],['MEET',['高管策略会议','Executive strategy meeting']],['CREATIVE',['管理层阅读与等候','Executive library / waiting']],['E1',['高管接待与私密会客','Private executive reception']],['E2',['董事会议室','Boardroom']],['ACCESS',['秘书与核验','Executive assistants / check-in']]])p.zones.find(z=>z.id===id).name=name;
  for(const [id,x,w]of[['PROJECT',58,8],['MEET',66,8],['FOCUS',72,4]]){
   const a=z(id).poly[0][0];O.wall(roomFrame,id+' entry glass',[a,-10],[a+w,-10],[w/2,1.3],true,.1,3.25);const door=O.door(doorData,roomFrame,id+'_ENTRY',[x-.65,-10],[x+.65,-10],1);p.doors.push({...door.userData.door,zone:id,connects:'RING'});
  }
  for(const x of[62,70])O.wall(roomFrame,'North executive acoustic separation',[x,-18],[x,-10],null,false,.12,3.25);
  for(const [id,a,b,mid]of[['E1',[74,-18],[74,-3],11.4],['E2',[74,3],[74,18],3.6]]){O.wall(roomFrame,id+' privacy glass',a,b,[mid,1.3],true,.1,3.25);const start=a[1]+mid-.65,d=O.door(doorData,roomFrame,id+'_ENTRY',[74,start],[74,start+1.3],1);p.doors.push({...d.userData.door,zone:id,connects:'RING'});}
  O.wall(roomFrame,'Executive reception edge',[74,-3],[84,-3],null,true,.1,3.25);O.wall(roomFrame,'Boardroom acoustic separation',[74,3],[84,3],null,false,.12,3.25);
  O.wall(roomFrame,'CEO west privacy wall',[54,-18],[54,-10],null,false,.12,3.25);
  delete add(roomFrame,p,parent,'EXECUTIVE_PARTITIONS','MULTI',{category:'walls'}).userData.assetId;
  const ceo=D.executiveDesk('CEO');ceo.position.set(58,0,-14.8);add(ceo,p,parent,'CEO_DESK','PROJECT',{fixedWorkstations:1,operationRect:[57.5,-13.8,58.5,-12.8]});
  const cto=D.executiveDesk('CTO');cto.position.set(71.75,0,-14.4);add(cto,p,parent,'CTO_DESK','FOCUS',{fixedWorkstations:1,operationRect:[71.25,-13.4,72.25,-12.4]});
  const board=D.boardroom(16);board.position.set(78.35,0,10.3);add(board,p,parent,'BOARDROOM_16','E2',{seats:16,operationRect:[76.12,5.70,80.58,14.90],operationBasis:'0.85m chair-withdrawal concept probe'});
  const strategy=D.boardroom(12);strategy.position.set(66,0,-14.2);add(strategy,p,parent,'STRATEGY_12','MEET',{seats:12});
  const av=C.hybridConference();av.position.set(78.35,0,17.6);add(av,p,parent,'BOARD_AV','E2');
  const assistants=O.group(null,'Executive assistant workstations','furniture');O.box(assistants,'Assistant shared desk',O.M.walnut,79,.76,-2.15,3.2,.065,.6);for(const x of[78.2,79.8]){const chair=C.chairTemplate();chair.position.set(x,0,-2.60);chair.rotation.y=Math.PI;assistants.add(chair);O.box(assistants,'Assistant display',O.M.screen,x,1.01,-2.05,.48,.29,.045)}add(assistants,p,parent,'ASSISTANTS','ACCESS',{fixedWorkstations:2});
  for(const [id,type,x,zz,zone]of[['VIP_LOUNGE_A','reading',78,-11.1,'E1'],['VIP_LOUNGE_B','reading',81,-6.3,'E1'],['VIP_COLLAB','studio',78,-6.5,'E1'],['CEO_GUESTS','reading',55.25,-16.6,'PROJECT'],['EXEC_LIBRARY','reading',48.6,.1,'CREATIVE'],['EXEC_ARCHIVE','storage',51.0,-2.0,'CREATIVE'],['EXEC_PANTRY_PERCH','bench',58,14.3,'PANTRY'],['EXEC_LOUNGE','reading',65,14.4,'LOUNGE']]){const g=D.furnishing(type,cfg.variant);g.position.set(x,0,zz);add(g,p,parent,id,zone);}
  for(const id of['COFFEE_BAR','MASSAGE_69.5','MASSAGE_72.2']){const src=ids.find(i=>j.nodes[i].extras?.assetId===id);if(src!==undefined)(j.nodes[parent].children??=[]).push(src);}
  const ceoMeeting=O.meeting(null,60,-11.85,1.3,.8,4);add(ceoMeeting,p,parent,'CEO_MEETING_4','PROJECT',{seats:4});
  const ctoArchive=D.furnishing('storage',cfg.variant);ctoArchive.position.set(73.2,0,-16.25);add(ctoArchive,p,parent,'CTO_ARCHIVE','FOCUS');
  const ceiling=O.group(null,'Executive acoustic ceiling','ceiling'),lights=O.group(null,'Executive task lighting','lighting');const ceilingMat=O.M.wall.clone();ceilingMat.name='R824 acoustic ceiling';ceilingMat.side=T.DoubleSide;p.lightPoints=[];
  for(const zone of p.zones.filter(z=>!['CORE','RING'].includes(z.id))){const shape=new T.Shape(zone.poly.map(v=>new T.Vector2(...v)));for(const c of p.columns)if(corners(c.rect).every(v=>inside(v,zone.poly))){const hole=new T.Path(corners(c.rect).map(v=>new T.Vector2(...v)));shape.holes.push(hole);}const m=new T.Mesh(new T.ShapeGeometry(shape),ceilingMat);m.rotation.x=Math.PI/2;m.position.y=3.25;ceiling.add(m);const x=zone.poly.reduce((n,v)=>n+v[0],0)/zone.poly.length,z=zone.poly.reduce((n,v)=>n+v[1],0)/zone.poly.length;O.box(lights,'Linear task light',O.M.light,x,3.13,z,zone.id==='E2'?2.2:1.5,.035,.09);p.lightPoints.push([x,3.05,z,3500]);}
  delete add(ceiling,p,parent,'EXECUTIVE_CEILING','MULTI',{category:'ceiling'}).userData.assetId;delete add(lights,p,parent,'EXECUTIVE_LIGHTING','MULTI',{category:'lighting'}).userData.assetId;
  p.workstations.push({id:'CEO_DESK',seats:1,type:'FIXED',center:[58,-14.8]},{id:'CTO_DESK',seats:1,type:'FIXED',center:[71.75,-14.4]},{id:'ASSISTANTS',seats:2,type:'FIXED',center:[79,-2.15]});
  p.routes=[{id:'EXEC_ARRIVAL',width:1.2,points:[[64,8.8],[73,8.8],[73,0],[78,0]]},{id:'BOARD_ARRIVAL',width:1.2,points:[[73,0],[73,6.6],[75.8,6.6],[75.8,9]]},{id:'WEST_DIRECTORS',width:1.2,points:[[55,0],[52.8,0],[52.8,-15.5]]},{id:'WEST_DIRECTORS_S',width:1.2,points:[[52.8,0],[52.8,15.5]]}];
  p.labels.push({cn:'futureAI 高级管理层',en:'BOARD & EXECUTIVE FLOOR',at:[79,p.elevation+2,0]},{cn:'16席董事会议室',en:'16-SEAT BOARDROOM',at:[79,p.elevation+2,10.3]},{cn:'CEO办公室',en:'CEO OFFICE',at:[58,p.elevation+2,-14.8]},{cn:'技术主管办公室',en:'CHIEF TECHNOLOGY OFFICER',at:[72,p.elevation+2,-14.4]});
  p.focusViews={BOARD:{position:[77,p.elevation+3,6.7],target:[79,p.elevation+1,10.3]},CEO:{position:[60,p.elevation+3,-11.5],target:[58,p.elevation+1,-14.8]},DIRECTORS:{position:[50,p.elevation+8,0],target:[49,p.elevation+1,-8]},RECEPTION:{position:[82,p.elevation+3,2],target:[79,p.elevation+1,-1.5]}};
  changes.push({floor:p.id,type:'EXECUTIVE_REDESIGN',offices:8,staff:10,boardSeats:16,area:p.area,privateCorridorNominalWidth:2.4});continue;
 }
 const pods=ids.filter(i=>/^DESIGN_POD_/.test(j.nodes[i].extras?.assetId||'')),skip=new Set(pods.flatMap(i=>descendants(j,i))),moved=[];
 for(const i of pods){const asset=p.items.find(a=>a.id===j.nodes[i].extras.assetId),zone=p.zones.find(z=>z.id===asset?.zone),pos=asset?new T.Vector3((asset.rect[0]+asset.rect[2])/2,p.elevation,(asset.rect[1]+asset.rect[3])/2):null;if(!asset||!zone)continue;
  const width=asset.rect[2]-asset.rect[0],depth=asset.rect[3]-asset.rect[1],xs=zone.poly.map(v=>v[0]),zs=zone.poly.map(v=>v[1]),angle=cfg.angleDeg*Math.PI/180;
  const candidateAngles=[angle,-angle,0],cx=(Math.min(...xs)+Math.max(...xs))/2,cz=pos.z+(pos.z<0?-.5:.5)+((p.floor%3)-1)*.2;let accepted;
  for(const a of candidateAngles){for(const dx of[0,.35,-.35]){const w=Math.abs(Math.cos(a))*width+Math.abs(Math.sin(a))*depth,d=Math.abs(Math.sin(a))*width+Math.abs(Math.cos(a))*depth,x=cx+dx,z=cz,r=[x-w/2,z-d/2,x+w/2,z+d/2];if(!corners(r).every(v=>inside(v,zone.poly))||pods.some(other=>other!==i&&overlap(r,moved.find(m=>m.i===other)?.rect||p.items.find(a=>a.id===j.nodes[other].extras.assetId).rect,1.2)))continue;const b=new T.Box3(new T.Vector3(r[0]-.15,p.elevation+.12,r[1]-.15),new T.Vector3(r[2]+.15,p.elevation+1.9,r[3]+.15));if(solids.some(s=>!skip.has(s.i)&&s.b.intersectsBox(b)&&meshIntersectsBox(source,s.i,before,b)))continue;accepted={x,z,a,rect:r};break;}if(accepted)break;}
  if(accepted){const change=placeOriginal(i,accepted.x,accepted.z,accepted.a,p.elevation,asset.rect);p.teamLayoutChanges.push({id:asset.id,...change});moved.push({i,rect:accepted.rect});const w=p.workstations.find(w=>w.id===asset.id);if(w){w.center=[accepted.x,accepted.z];w.rotationDeg=accepted.a*180/Math.PI;}}
 }
 const reserved=p.items.filter(a=>!pods.some(i=>j.nodes[i].extras.assetId===a.id)).map(a=>a.rect);
 for(const d of p.doors||[]){if(d.hinge&&d.width){const [x,z]=d.hinge,w=d.width+.08;reserved.push([x-w,z-w,x+w,z+w]);}}
 const occupied=pods.map(i=>moved.find(m=>m.i===i)?.rect||p.items.find(a=>a.id===j.nodes[i].extras.assetId)?.rect).filter(Boolean),raw=p.zones.length>0,zoneOrder=['LOUNGE','PANTRY','CREATIVE','E2','PROJECT','MEET','WELLNESS','E1','W2','W1'];
 const allowed=(r,zone)=>corners(r).every(v=>inside(v,zone?zone.poly:p.polygon))&&!overlap(r,[p.tower==='A2'?54:-10,-10,p.tower==='A2'?74:10,10]);
 for(let k=0;k<cfg.targetAdditions;k++){const type=cfg.amenityTypes[k%cfg.amenityTypes.length],g=D.furnishing(type,cfg.variant),box=new T.Box3().setFromObject(g),w=box.max.x-box.min.x,d=box.max.z-box.min.z,zone=raw?p.zones.find(z=>z.id===zoneOrder[(k+p.floor)%zoneOrder.length]):null;
  const poly=zone?.poly||p.polygon,minx=Math.min(...poly.map(v=>v[0]))+.6,maxx=Math.max(...poly.map(v=>v[0]))-.6,minz=Math.min(...poly.map(v=>v[1]))+.6,maxz=Math.max(...poly.map(v=>v[1]))-.6,candidates=[];
  for(let x=minx;x<=maxx;x+=.55)for(let z=minz;z<=maxz;z+=.55){const r=[x+box.min.x,z+box.min.z,x+box.max.x,z+box.max.z],op=[r[0]-.40,r[1]-.45,r[2]+.40,r[3]+.55];if(!allowed(op,zone)||occupied.some(a=>overlap(op,a,.15))||reserved.some(a=>overlap(op,a,.15)))continue;if(zone&&['LOUNGE','PANTRY','WELLNESS'].includes(zone.id)&&op[1]<11.2)continue;
   candidates.push({x,z,r,op,score:Math.hypot(x-(p.tower==='A2'?64:0),z)*-.04+((k+p.floor)%2?z:-z)*.001});}
  candidates.sort((a,b)=>a.score-b.score);let best;
  for(const c of candidates){const b=new T.Box3(new T.Vector3(c.op[0],p.elevation+.14,c.op[1]),new T.Vector3(c.op[2],p.elevation+2.3,c.op[3]));if(!solids.some(s=>!skip.has(s.i)&&s.b.intersectsBox(b)&&meshIntersectsBox(source,s.i,before,b))){best=c;break;}}
  if(best){g.position.set(best.x,0,best.z);const id='AMENITY_'+k;add(g,p,parent,id,zone?.id||'EXISTING_TENANT_AREA',{operationRect:best.op,operationBasis:'0.4–0.55m local reach probe; not complete accessible or egress certification'});occupied.push(best.op);p.newFeatures.push({id,type,zone:zone?.id||'EXISTING_TENANT_AREA',position:[best.x,best.z],rect:best.r,operationRect:best.op,sharedSeats:g.userData.seats||0});}else changes.push({floor:p.id,type:'PLACEMENT_NOT_FORCED',feature:type,reason:'No safe declared free operating bay in intended zone'});
 }
 if(!p.newFeatures.length)throw Error('No functional enrichment achieved '+p.id);
 changes.push({floor:p.id,type:'DIFFERENTIATED_WORKPLACE',theme:cfg.theme,added:p.newFeatures.length,teamReorientations:p.teamLayoutChanges.length});
 const feature=p.newFeatures[0];p.focusViews={...p.focusViews,NEW_AMENITY:{position:[feature.position[0]+2,p.elevation+2.8,feature.position[1]-2.8],target:[feature.position[0],p.elevation+.85,feature.position[1]]}};
 console.log(JSON.stringify({floor:p.id,features:p.newFeatures.length,movedTeams:p.teamLayoutChanges.length}));
 p.labels.push({cn:cfg.theme,en:'DISTINCT WORKPLACE',at:[feature.position[0],p.elevation+2,feature.position[1]]});
}
// Interior finish overlays express working neighbourhoods; original structural slabs remain unchanged.
for(const p of plans){
 const floor=before.find(p.rootName),fit=before.active.find(i=>j.nodes[i].name===`${p.tower}_${p.floor}F_R81_Fitout`),parent=fit===undefined?floor:fit,finishes=O.group(null,'R824 spatial floor finishes','slabs');p.floorFinishes=[];
 const carpets=['W1','W2','E1','E2','MEET','PROJECT','FOCUS','CREATIVE','LOUNGE'];
 for(const z of p.zones.filter(z=>carpets.includes(z.id)||z.id.startsWith('DIRECTOR'))){
  const xs=z.poly.map(v=>v[0]),zs=z.poly.map(v=>v[1]),r=[Math.min(...xs)+.22,Math.min(...zs)+.22,Math.max(...xs)-.22,Math.max(...zs)-.22],cutsX=[r[0],r[2]],cutsZ=[r[1],r[3]];
  for(const c of p.columns)if(overlap(r,c.rect)){cutsX.push(Math.max(r[0],c.rect[0]-.015),Math.min(r[2],c.rect[2]+.015));cutsZ.push(Math.max(r[1],c.rect[1]-.015),Math.min(r[3],c.rect[3]+.015));}
  const x=[...new Set(cutsX)].sort((a,b)=>a-b),zz=[...new Set(cutsZ)].sort((a,b)=>a-b),m=new T.MeshStandardMaterial({name:'R824 woven floor '+cfgKey(p),color:['#adb6ae','#b8ada0','#aab5bb','#b4b6a9'][p.designVariant%4],roughness:.96});
  for(let a=1;a<x.length;a++)for(let b=1;b<zz.length;b++){const rr=[x[a-1],zz[b-1],x[a],zz[b]];if(rr[2]-rr[0]<.01||rr[3]-rr[1]<.01||!corners(rr).every(v=>inside(v,z.poly))||p.columns.some(c=>overlap(rr,c.rect)))continue;O.box(finishes,'Textile finish '+z.id,m,(rr[0]+rr[2])/2,.006,(rr[1]+rr[3])/2,rr[2]-rr[0],.008,rr[3]-rr[1]);p.floorFinishes.push({zone:z.id,rect:rr,thickness:.008,conceptAcoustics:true});}
 }
 if(finishes.children.length)delete add(finishes,p,parent,'INTERIOR_FINISHES','MULTI',{category:'slabs'}).userData.assetId;
}
function cfgKey(p){return p.designVariant%4;}
globalThis.FileReader=class{readAsArrayBuffer(b){b.arrayBuffer().then(v=>{this.result=v;this.onloadend?.()})}};
const bytes=Buffer.from(await new GLTFExporter().parseAsync(geometry,{binary:true}));await fs.writeFile(root+'/模型/R824/components.glb',bytes);const bins=[source.bin],added=append(j,await read(root+'/模型/R824/components.glb'),bins),templates=new Map(j.nodes[added.roots[0]].children.map(i=>[j.nodes[i].name,i]));
const oldMaterials=new Map((source.j.materials||[]).map((m,i)=>[m.name,i]));for(let i=source.j.meshes.length;i<j.meshes.length;i++)for(const prim of j.meshes[i].primitives){const name=j.materials[prim.material]?.name;if(oldMaterials.has(name))prim.material=oldMaterials.get(name);}
for(const b of bindings){const i=templates.get(b.name),n=j.nodes[i],world=new T.Matrix4().makeTranslation(0,b.p.elevation,0).multiply(localMatrix(n)),local=before.world.get(b.parent).clone().invert().multiply(world);n.matrix=local.toArray();delete n.translation;delete n.rotation;delete n.scale;(j.nodes[b.parent].children??=[]).push(i);mutable.add(b.parent);b.i=i;}
const after=indexScene(j),combined={j,bin:Buffer.concat(bins)};
for(const p of plans){const floor=after.find(p.rootName),ids=descendants(j,floor);p.items=ids.filter(i=>j.nodes[i].extras?.assetId&&j.nodes[i].extras?.category!=='walls').map(i=>{const n=j.nodes[i],b=subtreeBounds(j,i,after);return {id:n.extras.assetId,zone:n.extras.zoneId,rect:rect(b),y:[b.min.y-p.elevation,b.max.y-p.elevation].map(round),...(n.extras.operationRect?{operationRect:n.extras.operationRect}:{}),...(n.extras.seats?{seats:n.extras.seats}:{}),...(n.extras.fixedWorkstations?{fixedWorkstations:n.extras.fixedWorkstations}:{}),r824:!!n.extras.r824}});p.legacyFurniture=p.zones.length?[]:ids.filter(i=>j.nodes[i].extras?.r823Chair||j.nodes[i].extras?.r823ChairDetail||j.nodes[i].extras?.r823DeskDetail).map(i=>{const n=j.nodes[i],b=n.extras?.bounds?new T.Box3(new T.Vector3(...n.extras.bounds.slice(0,3)),new T.Vector3(...n.extras.bounds.slice(3))).applyMatrix4(after.world.get(i)):subtreeBounds(j,i,after);return {name:n.name,rect:rect(b),kind:n.extras.r823DeskDetail?'desk':'chair'};});
 p.layoutSignature=crypto.createHash('sha256').update(JSON.stringify({features:p.newFeatures,pods:p.teamLayoutChanges,executive:p.executiveOffices||0})).digest('hex');p.newFeatureCount=p.id==='a2f20'?bindings.filter(b=>b.p.id===p.id).length:p.newFeatures.length;
 const roots=[floor];if(p.coreSource){const c=after.find(p.coreSource);if(c!==undefined)roots.push(c);}const saved=roots.map(i=>[i,structuredClone(j.nodes[i])]);for(const i of roots){j.nodes[i].matrix=after.world.get(i).toArray();delete j.nodes[i].translation;delete j.nodes[i].rotation;delete j.nodes[i].scale;}await saveSubset(root+'/模型/R824/'+p.id+'.glb',combined,roots);for(const[i,n]of saved)j.nodes[i]=n;await fs.writeFile(root+'/数据/R824/'+p.id+'-plan.json',JSON.stringify(p,null,2)+'\n');
}
for(const k of['nodes','meshes','accessors','bufferViews','materials','textures','images','samplers'])if(!(source.j[k]||[]).every((n,i)=>k==='nodes'&&mutable.has(i)||JSON.stringify(n)===JSON.stringify(j[k][i])))throw Error('Source preservation difference '+k);
await write(root+'/模型/R824/patch-preview.glb',j,combined.bin);await fs.writeFile(root+'/数据/R824/plans.json',JSON.stringify(plans,null,2)+'\n');await fs.writeFile(root+'/数据/R824/patch.json',JSON.stringify({sourceWhole:baseSpec.whole,sourceSHA:crypto.createHash('sha256').update(source.b).digest('hex'),mutableNodes:[...mutable],originalBinaryPreserved:true,changedFloors:plans.map(p=>p.id)},null,2)+'\n');await fs.writeFile(root+'/数据/R824/changes.json',JSON.stringify({version:'R8.2.4',changes,executiveFloor:'A2 20F',fixedA2Workstations:plans.filter(p=>p.tower==='A2').reduce((n,p)=>n+p.fixedWorkstations,0),professionalApproval:false},null,2)+'\n');
console.log(JSON.stringify({stage:'LOCAL',floors:plans.length,uniqueLayouts:new Set(plans.map(p=>p.layoutSignature)).size,addedFeatures:plans.reduce((n,p)=>n+p.newFeatureCount,0),executiveOffices:8,executiveStaff:10,boardSeats:16}));
