import * as T from 'three';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {append} from './glb-append.mjs';
import {indexScene,descendants,meshBounds,subtreeBounds,ancestorCategory,meshIntersectsBox} from './r82-geometry.mjs';
export const P0_NOTE='待结构/消防/电梯专业确认';
export const SV1_RECT=[69,-16,72,-13];
const round=x=>Math.round(x*1e5)/1e5,rect=b=>[b.min.x,b.min.z,b.max.x,b.max.z].map(round);
const boxFrom=(r,y)=>new T.Box3(new T.Vector3(r[0],y[0],r[1]),new T.Vector3(r[2],y[1],r[3]));
const physical=new Set(['furniture','equipment','walls','glass','doors','core','structure','columns','stairs','facade']);
export function freshGeometry(part){return {part:{j:part.j,bin:part.bin},index:indexScene(part.j)};}
export function hitsForBox(part,index,root,box,categories=physical,skip=new Set()){
 return descendants(part.j,root).filter(i=>!skip.has(i)&&part.j.nodes[i].mesh!==undefined&&categories.has(ancestorCategory(part.j,i,index)))
  .filter(i=>meshBounds(part.j,i,index).intersectsBox(box)&&meshIntersectsBox(part,i,index,box))
  .map(i=>({node:i,name:part.j.nodes[i].name||'(unnamed mesh)',category:ancestorCategory(part.j,i,index),rect:rect(meshBounds(part.j,i,index))}));
}
function localMatrix(n){return n.matrix?new T.Matrix4().fromArray(n.matrix):new T.Matrix4().compose(new T.Vector3(...(n.translation||[0,0,0])),new T.Quaternion(...(n.rotation||[0,0,0,1])),new T.Vector3(...(n.scale||[1,1,1])));}
export function segmentProbes(points,width,elevation,height=2.1){
 const probes=[];for(let k=1;k<points.length;k++){const [x,z]=points[k-1],[xx,zz]=points[k],len=Math.hypot(xx-x,zz-z),angle=Math.atan2(zz-z,xx-x),pose=new T.Matrix4().makeTranslation((x+xx)/2,elevation+height/2,(z+zz)/2).multiply(new T.Matrix4().makeRotationY(-angle));probes.push({from:[x,z],to:[xx,zz],width,height,elevation,localBox:[[-len/2,-height/2,-width/2],[len/2,height/2,width/2]],pose:pose.toArray()});}return probes;
}
export function auditRoute(part,index,root,route){
 const meshes=descendants(part.j,root).filter(i=>part.j.nodes[i].mesh!==undefined&&physical.has(ancestorCategory(part.j,i,index))),checks=[];
 for(const [k,p]of segmentProbes(route.points,route.width,route.elevation+.15,2.1).entries()){
  const pose=new T.Matrix4().fromArray(p.pose),b=new T.Box3(new T.Vector3(...p.localBox[0]),new T.Vector3(...p.localBox[1])),world=b.clone().applyMatrix4(pose),inverse=pose.clone().invert(),hits=meshes.filter(i=>meshBounds(part.j,i,index).intersectsBox(world)&&meshIntersectsBox(part,i,index,b,inverse)).map(i=>({node:i,name:part.j.nodes[i].name||'(unnamed mesh)',category:ancestorCategory(part.j,i,index)}));checks.push({segment:k,...p,hits,pass:hits.length===0});
 }
 const passengerCore=[56,-8,72,8],insideCore=route.points.some(([x,z])=>x>passengerCore[0]&&x<passengerCore[2]&&z>passengerCore[1]&&z<passengerCore[3]);return {...route,checks,pass:checks.every(c=>c.pass)&&!insideCore,passengerLiftUsed:insideCore,operatingLift:false,note:P0_NOTE};
}
export async function applyShaft(part,plans,legacy){
 const j=part.j,originalPart={j:structuredClone(part.j),bin:part.bin},originalIndex=indexScene(originalPart.j),mutableNodes=new Set(),relocations=[],additionalMoves=[],destinationChecks=[],structureInterfaces=[],wetZoneReplans=[],referenceReplacements=[];let state=freshGeometry(part);
 const getFloor=f=>state.index.find('A2_'+String(f).padStart(2,'0')+'F');
 function translate(node,delta,reason,record){
  if(node===undefined)throw Error('Missing exact relocation node '+reason);
  const oldBounds=subtreeBounds(j,node,state.index),parent=state.index.parent.get(node),parentWorld=parent===null?new T.Matrix4():state.index.world.get(parent),world=new T.Matrix4().makeTranslation(...delta).multiply(state.index.world.get(node)),n=j.nodes[node];n.matrix=parentWorld.clone().invert().multiply(world).toArray();delete n.translation;delete n.rotation;delete n.scale;mutableNodes.add(node);state=freshGeometry(part);const newBounds=subtreeBounds(j,node,state.index);
  const m={node,name:n.name||'(unnamed mesh)',assetId:n.extras?.assetId||null,delta,fromRect:rect(oldBounds),toRect:rect(newBounds),reason,resourceRetained:true,note:P0_NOTE};record.push(m);return m;
 }
 function asset(root,id){return descendants(j,root).find(i=>j.nodes[i].extras?.assetId===id);}
 function cloneAtWorld(sourceNode,parent,world,extra={}){
  const n=structuredClone(j.nodes[sourceNode]),i=j.nodes.length;
  n.name='R826_'+sourceNode+'_'+n.name+' '+P0_NOTE;n.extras={...n.extras,r826:true,sourceNode,...extra};
  n.matrix=state.index.world.get(parent).clone().invert().multiply(world).toArray();
  delete n.translation;delete n.rotation;delete n.scale;j.nodes.push(n);return i;
 }
 function replacementBox(sourceNode,worldRect,y){
  const parent=state.index.parent.get(sourceNode),old=meshBounds(j,sourceNode,state.index),c=old.getCenter(new T.Vector3()),size=old.getSize(new T.Vector3());
  const a=boxFrom(worldRect,y),center=a.getCenter(new T.Vector3()),dim=a.getSize(new T.Vector3());
  const world=new T.Matrix4().makeTranslation(...center.toArray()).multiply(new T.Matrix4().makeScale(size.x>1e-9?dim.x/size.x:1,size.y>1e-9?dim.y/size.y:1,size.z>1e-9?dim.z/size.z:1)).multiply(new T.Matrix4().makeTranslation(-c.x,-c.y,-c.z)).multiply(state.index.world.get(sourceNode));
  const next=cloneAtWorld(sourceNode,parent,world,{authorizedWetZoneReplan:true,note:P0_NOTE});
  j.nodes[parent].children=j.nodes[parent].children.map(i=>i===sourceNode?next:i);mutableNodes.add(parent);
  referenceReplacements.push({sourceNode,replacementNode:next,parent,originalResourceRetained:true,worldRect,y,note:P0_NOTE});state=freshGeometry(part);return next;
 }
 function replanWetZone(p,floorRoot,moves){
  const room=String(p.floor)+'06',bath=descendants(j,floorRoot).find(i=>j.nodes[i].name===room+'_BATH'),ids=descendants(j,bath),el=p.elevation;
  const wall=name=>ids.filter(i=>j.nodes[i].name===name&&j.nodes[i].mesh!==undefined);
  const newRect=[67.15,-17.7,68.8,-13.6],full=[el,el+3.05],entry=wall('Wet wall entry');
  replacementBox(wall('Wet wall north')[0],[67.15,-17.76,68.8,-17.64],full);
  replacementBox(wall('Wet wall west')[0],[67.09,-17.7,67.21,-13.6],full);
  replacementBox(wall('Wet wall east')[0],[68.74,-17.7,68.86,-13.6],full);
  replacementBox(entry[0],[67.15,-13.66,67.45,-13.54],full);
  replacementBox(entry[1],[68.55,-13.66,68.8,-13.54],full);
  replacementBox(entry[2],[67.45,-13.66,68.55,-13.54],[el+2.4,el+3.05]);
  const floorTile=ids.find(i=>j.nodes[i].mesh!==undefined&&!j.nodes[i].name.startsWith('Wet wall')&&ancestorCategory(j,i,state.index)==='toilets'&&meshBounds(j,i,state.index).max.y<el+.1);
  if(floorTile!==undefined){const b=meshBounds(j,floorTile,state.index);replacementBox(floorTile,[67.21,-17.64,68.74,-13.66],[b.min.y,b.max.y]);}
  const door=ids.find(i=>j.nodes[i].extras?.door?.id===room+'_BATH_DOOR'),parent=state.index.parent.get(door),world=new T.Matrix4().makeTranslation(67.45,el,-13.6).multiply(new T.Matrix4().makeRotationY(-Math.PI/2));
  const next=cloneAtWorld(door,parent,world,{authorizedWetZoneReplan:true,note:P0_NOTE});
  j.nodes[next].extras.door={...j.nodes[next].extras.door,hinge:[67.45,-13.6],shutEnd:[68.55,-13.6],open:-Math.PI/2};
  j.nodes[parent].children=j.nodes[parent].children.map(i=>i===door?next:i);mutableNodes.add(parent);
  referenceReplacements.push({sourceNode:door,replacementNode:next,parent,originalResourceRetained:true,note:P0_NOTE});state=freshGeometry(part);
  const wc=asset(floorRoot,room+'_BATH_WC'),wb=subtreeBounds(j,wc,state.index).getCenter(new T.Vector3());
  translate(wc,[67.7-wb.x,0,-15.885-wb.z],'用户授权：原WC移入06客房西侧新湿区，尺寸与材质保留',moves);
  const shower=asset(floorRoot,room+'_BATH_SHOWER'),sb=subtreeBounds(j,shower,state.index);
  translate(shower,[67.46-sb.min.x,0,-17.55-sb.min.z],'用户授权：原淋浴组移至西侧湿区北端，构件保留',moves);
  const vanity=asset(floorRoot,room+'_BATH_VANITY'),vb=subtreeBounds(j,vanity,state.index),vc=vb.getCenter(new T.Vector3()),vp=state.index.parent.get(vanity);
  j.nodes[vanity].matrix=state.index.world.get(vp).clone().invert().multiply(new T.Matrix4().makeTranslation(67.6,vc.y,-14.6).multiply(new T.Matrix4().makeRotationY(Math.PI/2)).multiply(new T.Matrix4().makeTranslation(-vc.x,-vc.y,-vc.z)).multiply(state.index.world.get(vanity))).toArray();
  delete j.nodes[vanity].translation;delete j.nodes[vanity].rotation;delete j.nodes[vanity].scale;mutableNodes.add(vanity);state=freshGeometry(part);
  moves.push({node:vanity,name:j.nodes[vanity].name,assetId:room+'_BATH_VANITY',fromRect:rect(vb),toRect:rect(subtreeBounds(j,vanity,state.index)),reason:'用户授权：原盥洗组刚性旋转90度，尺寸/资源/材质保留',resourceRetained:true,note:P0_NOTE});
  wetZoneReplans.push({floor:p.floor,room,originalRect:[70.34,-17.76,73.76,-13.54],newRect,authorization:'用户明确授权仅26—29F四个06客房湿区局部重排；原资源和材质保留',fixturesRetained:[room+'_BATH_WC',room+'_BATH_VANITY',room+'_BATH_SHOWER'],professionalApproval:false,note:P0_NOTE});
  p.wetZoneReplan={room,newRect,note:P0_NOTE};
 }
 function destination(root,node,record){
  const skip=new Set(descendants(j,node)),found=new Map(),oldFound=new Set(),meshes=descendants(j,node).filter(i=>j.nodes[i].mesh!==undefined);
  for(const i of meshes){const b=meshBounds(j,i,state.index),body=b.clone().expandByScalar(-Math.min(.01,(b.max.x-b.min.x)/4,(b.max.y-b.min.y)/4,(b.max.z-b.min.z)/4));for(const h of hitsForBox(state.part,state.index,root,body,physical,skip))found.set(h.node,h);
   if(originalIndex.world.has(i)){const old=meshBounds(originalPart.j,i,originalIndex),oldBody=old.clone().expandByScalar(-Math.min(.01,(old.max.x-old.min.x)/4,(old.max.y-old.min.y)/4,(old.max.z-old.min.z)/4));for(const h of hitsForBox(originalPart,originalIndex,root,oldBody,physical,skip))oldFound.add(h.node);}
  }
  const hits=[...found.values()],newHits=hits.filter(h=>!oldFound.has(h.node)),b=subtreeBounds(j,node,state.index),d={node,rect:rect(b),y:[b.min.y,b.max.y].map(round),method:'each moved mesh bound vs actual obstacle triangles; baseline contact IDs retained separately',hits,newPhysicalHits:newHits,preexistingContacts:hits.filter(h=>oldFound.has(h.node)),pass:!newHits.length,note:P0_NOTE};record.push(d);return d;
 }

 for(const old of legacy.floors.filter(r=>r.candidate==='SV1'&&r.status==='CONFLICT')){
  const p=plans.find(p=>p.id==='a2f'+old.floor),floorRoot=getFloor(old.floor),ids=descendants(j,floorRoot),probe={rect:SV1_RECT,y:[p.elevation+.12,p.elevation+2.6]},beforeHits=hitsForBox(state.part,state.index,floorRoot,boxFrom(probe.rect,probe.y)),moves=[],functionalMoves=[];
  if(old.floor===1){
   // Counter and separate original countertop form one movable service assembly.
   const counter=asset(floorRoot,'SERVICE-DESK'),top=ids.find(i=>j.nodes[i].name==='Service limestone countertop');
   for(const i of[counter,top]){
    const b=subtreeBounds(j,i,state.index),c=b.getCenter(new T.Vector3()),parent=state.index.parent.get(i),n=j.nodes[i];
    n.matrix=state.index.world.get(parent).clone().invert().multiply(new T.Matrix4().makeTranslation(67.95,c.y,-15.4).multiply(new T.Matrix4().makeRotationY(Math.PI/2)).multiply(new T.Matrix4().makeTranslation(-c.x,-c.y,-c.z)).multiply(state.index.world.get(i))).toArray();delete n.translation;delete n.rotation;delete n.scale;mutableNodes.add(i);state=freshGeometry(part);
    moves.push({node:i,name:n.name,assetId:n.extras?.assetId,fromRect:rect(b),toRect:rect(subtreeBounds(j,i,state.index)),reason:'原接待台及石台面刚性旋转90度并移到SERVICE区井道西侧，保留形状和材质',resourceRetained:true,note:P0_NOTE});
   }
   translate(asset(floorRoot,'SERVICE-STAFF'),[-.35,0,0],'配套服务椅与台同步移位',moves);
   functionalMoves.push({id:'SERVICE',fromPoly:p.zones.find(z=>z.id==='SERVICE').poly,toUse:'原 SERVICE 区西侧；SV1 占用区单列，不增装修',note:P0_NOTE});
  }else if(old.floor===2){
   for(const id of['K-RECEIVE','K-WASH'])translate(asset(floorRoot,id),[0,0,-.65],'原收货/洗消工作台向北微移 0.65m，为既有洁污分隔板后方留水平车行带',moves);
   translate(asset(floorRoot,'K-PASS'),[-3.2,0,0],'K-PASS 原装盘工作台向西移位，保留原热厨功能和设备资源',moves);
   functionalMoves.push({id:'K-PASS',type:'EQUIPMENT_AND_HORIZONTAL_ROUTE',newReceivingPortal:[70.5,-13],cleanDestination:'CLEAN_FOOD_PASS',dirtyDestination:'DIRTY_DISH_RETURN',operationDepth:.85,note:P0_NOTE});
  }else if(old.floor<=19){
   const dx=old.floor<=4?1.0:.6,dz=old.floor<=4?.4:old.floor<=17?.65:0;
   for(const id of['FOCUS_WORK','FOCUS_ADDITIONAL','FOCUS_PRIVACY_SCREEN']){const i=asset(floorRoot,id);if(i!==undefined)translate(i,[dx,0,dz],'原专注家具整体向东移至 SV1 东侧；不改造家具、材料与构件',moves);}
   // Translate the one retained shared partition. No new partition fabrication.
   const wall=ids.find(i=>j.nodes[i].mesh===undefined&&j.nodes[i].name==='MEET smoke-blue partition'&&Math.abs(subtreeBounds(j,i,state.index).min.x-69.94)<.01&&subtreeBounds(j,i,state.index).max.z-subtreeBounds(j,i,state.index).min.z>7);
   if(wall!==undefined)translate(wall,[-1.25,0,0],'会议/专注功能共享隔墙整体向西移 1.25m，保留原墙板与饰面，仅表达功能边界移位',moves);
   for(const item of p.newFeatures||[]){const i=asset(floorRoot,item.id);if(i!==undefined&&item.zone==='MEET'&&item.rect[0]<68.81&&item.rect[2]>68.69)translate(i,[-1.0,0,0],'原会议区附属家具向西微移，避让移位的共享功能隔墙',moves);}
   const meet=p.zones.find(z=>z.id==='MEET'),focus=p.zones.find(z=>z.id==='FOCUS');functionalMoves.push({id:'MEET_FOCUS_SHARED_BOUNDARY',fromX:70,toX:68.75,priorPolygons:{MEET:meet.poly,FOCUS:focus.poly},note:P0_NOTE});
  }else if(old.floor===20){
   translate(asset(floorRoot,'CTO_DESK'),[5.0,0,0],'R824 CTO 桌椅整组移至原 VIP 接待区北侧空位，功能位置待复核；不重做家具',moves);
   const wall=ids.find(i=>j.nodes[i].mesh===undefined&&j.nodes[i].name==='North executive acoustic separation'&&Math.abs(subtreeBounds(j,i,state.index).min.x-69.94)<.01);
   if(wall!==undefined)translate(wall,[-1.25,0,0],'CTO/策略会议功能共享隔墙整体向西移位，原墙构件保留',moves);
   functionalMoves.push({id:'CTO',from:'FOCUS',to:'E1 north existing reception bay',privacyApproval:false,note:P0_NOTE});
  }else{
   const room=String(old.floor)+'06',bed=asset(floorRoot,room+'_BED');
   translate(asset(floorRoot,room+'_DESK'),[4.55,0,-3.3],'客房06书桌移到井道东侧原湿区释放的后区，原家具保留',moves);
   translate(bed,[0,0,3.8],'客房06床与床侧构件整体向门前原空位移 3.8m，释放 SV1 家具占用',moves);
   // The original bedside table/lamp components retain mesh resources and shape.
   const bedChildren=descendants(j,bed),table=bedChildren.find(i=>j.nodes[i].name==='Bedside stone table'&&meshBounds(j,i,state.index).min.x>69);
   for(const i of bedChildren.filter(i=>i===table||(['Bedside lamp','Warm lamp diffuser'].includes(j.nodes[i].name)&&meshBounds(j,i,state.index).min.x>69.8)))translate(i,[2.5,0,0],'原右床头桌及灯同步向房间前东侧移位，留出原客房入口接近带',moves);
   const art=ids.find(i=>j.nodes[i].mesh===undefined&&j.nodes[i].name?.includes('art')&&subtreeBounds(j,i,state.index).min.x>67&&subtreeBounds(j,i,state.index).max.x<70&&subtreeBounds(j,i,state.index).min.z<-13&&descendants(j,i).some(i=>j.nodes[i].name==='Champagne art frame'));
   if(art!==undefined)translate(art,[0,0,3.5],'原挂画随床移至前区，保留全部几何和饰面',moves);
   replanWetZone(p,floorRoot,moves);
   functionalMoves.push({id:room,bed:'FRONT_BAY',desk:'REAR_EAST_BAY',bathroom:'用户授权的同客房西侧局部湿区重排；原家具/洁具和材质保留',note:P0_NOTE});
  }
  for(const m of moves)destination(floorRoot,m.node,destinationChecks);
  const current=hitsForBox(state.part,state.index,floorRoot,boxFrom(probe.rect,probe.y)),furnitureHitsAfter=current.filter(h=>['furniture','equipment'].includes(h.category)),remainingFunctionHits=current.filter(h=>!['furniture','equipment'].includes(h.category));
  const r={id:'SV1_'+old.floor+'F',floor:old.floor,floorId:p.id,floorRoot,rootName:j.nodes[floorRoot].name,legacyConflicts:old.conflicts,currentConflictsBefore:beforeHits,moves,functionalMoves,clearanceProbe:probe,furnitureHitsAfter,remainingFunctionHits,furniturePass:furnitureHitsAfter.length===0,pass:current.length===0,functionVolumePass:current.length===0,physicalCategories:[...physical],status:current.length?'FURNITURE_RELOCATED_FUNCTION_OR_STRUCTURE_PENDING':'CONCEPT_VOLUME_CLEAR_PROFESSIONAL_PENDING',note:P0_NOTE};
  relocations.push(r);p.p0={shaft:'SV1',rect:SV1_RECT,relocation:r.id,furniturePass:r.furniturePass,functionVolumePass:r.functionVolumePass,note:P0_NOTE};
  console.log(JSON.stringify({shaftFloor:old.floor,furnitureHits:furnitureHitsAfter.length,functionHits:remainingFunctionHits.length,moves:moves.length}));
 }
 // Full-height actual collision scan includes floors, ceilings, wet walls and MEP.
 for(const p of plans.filter(p=>p.tower==='A2')){
  const floorRoot=getFloor(p.floor),full=boxFrom(SV1_RECT,[p.elevation-.19,p.elevation+3.85]),cats=new Set(['slabs','ceiling','lighting','mep','walls','columns','structure','stairs','facade']),hits=hitsForBox(state.part,state.index,floorRoot,full,cats);
  structureInterfaces.push({floor:p.floor,floorId:p.id,rootName:j.nodes[floorRoot].name,probe:{rect:SV1_RECT,y:[p.elevation-.19,p.elevation+3.85]},hits,status:hits.length?'UNRESOLVED':'NO_TRIANGLE_HIT_IN_AVAILABLE_DATA',openingApproved:false,action:'原楼板/吊顶/墙/机电资源全部保留；开洞、改造与井壁/防火专业做法未实施',note:P0_NOTE});
 }
 const landings=[{id:'a2b2',level:'B2',floor:-2,elevation:-7.8,rootName:'A2_B2'},{id:'a2b1',level:'B1',floor:-1,elevation:-4.2,rootName:'A2_B1'},...Array.from({length:30},(_,k)=>({id:'a2f'+(k+1),level:(k+1)+'F',floor:k+1,elevation:k===0?0:round(4.8+(k-1)*3.9),rootName:'A2_'+String(k+1).padStart(2,'0')+'F'}))].map(l=>({...l,covered:![22,23,24].includes(l.floor),status:[22,23,24].includes(l.floor)?'UNASSESSED':'CONCEPT_LANDING_POSITION',door:{face:'SOUTH',from:[69.8,-13],to:[71.2,-13],width:1.4,height:2.4,clearHeightVendorConfirmed:false},landingProbe:{rect:[69.8,-13,71.2,-11.8],y:[l.elevation+.12,l.elevation+2.52]},note:P0_NOTE}));
 // Keep the service entry leaf clear of SV1 in its demonstrated open pose.
 // The original door assembly/resources remain in arrays; a controlled south-
 // opening copy replaces only its reference. The 1F SV1 landing faces north.
 const serviceDoor=state.index.active.find(i=>j.nodes[i].extras?.door?.id==='SERVICE entry');
 const serviceParent=state.index.parent.get(serviceDoor),serviceWorld=state.index.world.get(serviceDoor).clone();
 const serviceCopy=cloneAtWorld(serviceDoor,serviceParent,serviceWorld,{p0DoorPose:true,note:P0_NOTE});
 j.nodes[serviceCopy].extras.door={...j.nodes[serviceCopy].extras.door,open:-Math.PI/2};
 j.nodes[serviceParent].children=j.nodes[serviceParent].children.map(i=>i===serviceDoor?serviceCopy:i);mutableNodes.add(serviceParent);
 referenceReplacements.push({sourceNode:serviceDoor,replacementNode:serviceCopy,parent:serviceParent,originalResourceRetained:true,reason:'1F service entry controlled south-open concept pose; north-facing SV1 landing',note:P0_NOTE});state=freshGeometry(part);
 const landing1=landings.find(l=>l.floor===1);landing1.door={...landing1.door,face:'NORTH',from:[69.8,-16],to:[71.2,-16]};landing1.landingProbe.rect=[69.8,-17.2,71.2,-16];
 const doorPoses=[];
 for(const p of plans.filter(p=>[1,2,4,26,27,28,29].includes(p.floor))){
  const root=getFloor(p.floor),wanted=p.floor===1?['SERVICE entry']:p.floor===2?['Dining service pass','R82_DIRTY_DISH_RETURN']:p.floor===4?['PROJECT_ENTRY','MEET_ENTRY','FOCUS_ENTRY']:[String(p.floor)+'06_ENTRY','LINEN_ENTRY','CLEANER_ENTRY'];
  for(const i of descendants(j,root).filter(i=>wanted.includes(j.nodes[i].extras?.door?.id))){const n=j.nodes[i],d=n.extras.door,fromMatrix=localMatrix(n).toArray(),m=new T.Matrix4().makeTranslation(...new T.Vector3().setFromMatrixPosition(localMatrix(n)).toArray()).multiply(new T.Matrix4().makeRotationY(d.open));n.matrix=m.toArray();delete n.translation;delete n.rotation;delete n.scale;if(originalIndex.world.has(i))mutableNodes.add(i);doorPoses.push({node:i,floor:p.floor,id:d.id,fromMatrix,toMatrix:m.toArray(),rotationY:d.open,clearanceAssumption:'Only intended open-door transform; hardware and fire operation pending',note:P0_NOTE});}
 }
 state=freshGeometry(part);
 const routes=[];
 const routeSpecs=[
  {id:'B2_UNLOADING_TO_SV1',floor:-2,elevation:-7.71,purpose:'地下卸货区到 SV1 水平动线',width:1.2,points:[[84,-22],[78,-22],[70.5,-22],[70.5,-18.5],[74.5,-18.5],[74.5,-12],[70.5,-12]]},
  {id:'B1_UNLOADING_TO_SV1',floor:-1,elevation:-4.11,purpose:'地下卸货区到 SV1 水平动线',width:1.2,points:[[84,-22],[78,-22],[70.5,-22],[70.5,-18.5],[74.5,-18.5],[74.5,-12],[70.5,-12]]},
  {id:'2F_CLEAN_TO_SV1',floor:2,elevation:4.8,purpose:'食材/洁净出餐受控接驳',width:1.1,points:[[70.5,-12.2],[76.2,-12.2],[76.2,-8.4]]},
  {id:'2F_DIRTY_TO_SV1',floor:2,elevation:4.8,purpose:'餐具/垃圾封闭车回收；与洁净线分时',width:1.1,points:[[79.5,-8.4],[79.5,-12.95],[72.6,-12.95],[72.6,-12.2],[70.5,-12.2]]},
  {id:'4F_CLEAN_TO_SV1',floor:4,elevation:12.6,purpose:'员工餐厅备餐/洁净储存到 SV1',width:1.0,points:[[63.8,-11.8],[66,-11.8],[66,-9.25],[71.9,-9.25],[71.9,-11.9],[70.5,-11.9],[70.5,-12.3]]},
  {id:'4F_DIRTY_TO_SV1',floor:4,elevation:12.6,purpose:'员工餐厅洗消/封闭垃圾到 SV1；分时管理',width:1.0,points:[[58,-11.8],[58,-9.25],[71.9,-9.25],[71.9,-11.9],[70.5,-11.9],[70.5,-12.3]]},
 ];
 for(const floor of[26,27,28,29]){
  const elevation=round(4.8+(floor-2)*3.9);routeSpecs.push({id:floor+'F_CLEAN_LINEN_TO_SV1',floor,elevation,purpose:'洁净布草间到 SV1；原客梯不作货运节点',width:1.05,points:[[75.2,-6.6],[73,-6.6],[73,-9.25],[70.6,-9.25],[70.6,-12.3],[70.5,-12.3]]},{id:floor+'F_USED_LINEN_TO_SV1',floor,elevation,purpose:'用后布草/封闭垃圾到 SV1；洁污分时',width:1.05,points:[[75.2,6.6],[73,6.6],[73,-9.25],[70.6,-9.25],[70.6,-12.3],[70.5,-12.3]]});
 }
 for(const r of routeSpecs){const root=r.floor<0?state.index.find('A2_B'+Math.abs(r.floor)):getFloor(r.floor);routes.push(auditRoute(state.part,state.index,root,{...r,height:2.1,clearanceOffset:.15}));}
 const undergroundInterfaces=legacy.underground.map((old,i)=>{
  const root=state.index.find('A2_'+old.level),elevation=old.level==='B1'?-4.2:-7.8,r=legacy.candidates.find(s=>s.id===old.candidate).rect,hits=hitsForBox(state.part,state.index,root,boxFrom(r,[elevation-.3,elevation+3.4]),new Set(['slabs','walls','stairs','columns','structure','facade','furniture']));return {sourceRecordIndex:i,candidate:old.candidate,level:old.level,legacyHits:old.hits,currentHits:hits,selected:old.candidate==='SV1',horizontalRoute:old.candidate==='SV1'?old.level+'_UNLOADING_TO_SV1':null,status:'UNRESOLVED',action:old.candidate==='SV1'?'水平卸货路线表达；原楼板、抬高平台及底坑/基础冲突保留待复核':'SV2 仅保留历史对照，未选用',note:P0_NOTE};
 });
 const geom=new T.Group();geom.name='R826_SV1_P0_CONCEPT';geom.userData={r826:true,p0:true,category:'mep',note:P0_NOTE,operatingLift:false};const groups=[];
 const material=new T.MeshStandardMaterial({name:'R826 shaft concept envelope - not interior finish',color:'#34b4bc',transparent:true,opacity:.24,roughness:.8,depthWrite:false}),jambMaterial=new T.MeshStandardMaterial({name:'R826 SV1 landing door concept',color:'#3db7c2',roughness:.75});
 function addBox(g,name,x,y,z,w,h,d,mat=material){const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat);m.name=name;m.position.set(x,y,z);m.userData={r826:true,p0:true,category:'mep',note:P0_NOTE};g.add(m);}
 for(const [k,l]of landings.entries()){
  const top=k<landings.length-1?landings[k+1].elevation:118.5,height=top-l.elevation,g=new T.Group();g.name='R826_SV1_'+l.level;g.userData={r826:true,p0:true,category:'mep',level:l.level,covered:l.covered,note:P0_NOTE};
  addBox(g,'SV1 west envelope',69.03,l.elevation+height/2,-14.5,.06,height,3);addBox(g,'SV1 east envelope',71.97,l.elevation+height/2,-14.5,.06,height,3);const front=l.door.face==='NORTH'?-15.97:-13.03,back=l.door.face==='NORTH'?-13.03:-15.97;addBox(g,'SV1 back envelope',70.5,l.elevation+height/2,back,2.88,height,.06);for(const [x,w]of[[69.4,.8],[71.6,.8]])addBox(g,'SV1 front pier',x,l.elevation+height/2,front,w,height,.06);
  addBox(g,'SV1 south lintel',70.5,l.elevation+(height+2.4)/2,front,1.4,height-2.4,.06);for(const x of[69.76,71.24])addBox(g,'SV1 landing portal jamb concept',x,l.elevation+1.2,l.door.face==='NORTH'?-16.01:-12.99,.08,2.4,.08,jambMaterial);addBox(g,'SV1 landing portal head concept',70.5,l.elevation+2.44,l.door.face==='NORTH'?-16.01:-12.99,1.56,.08,.08,jambMaterial);
  g.userData.landing={width:1.4,height:2.4,status:l.status,note:P0_NOTE};geom.add(g);groups.push({name:g.name,landing:l});
 }
 const routeGroups=[],routeMat=new T.MeshBasicMaterial({name:'R826 service route concept overlay',color:'#ed9b46',transparent:true,opacity:.55,depthWrite:false});
 for(const r of routes){const g=new T.Group();g.name='R826_ROUTE_'+r.id;g.userData={r826:true,p0:true,category:'routes',routeId:r.id,note:P0_NOTE};
  for(let k=1;k<r.points.length;k++){const a=r.points[k-1],b=r.points[k],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);if(len<.00001)continue;const m=new T.Mesh(new T.BoxGeometry(len,.012,r.width),routeMat);m.position.set((a[0]+b[0])/2,r.elevation+.035,(a[1]+b[1])/2);m.rotation.y=-Math.atan2(dz,dx);m.userData={r826:true,p0:true,category:'routes',note:P0_NOTE};g.add(m);}
  geom.add(g);routeGroups.push({name:g.name,rootName:r.floor<0?'A2_B'+Math.abs(r.floor):'A2_'+String(r.floor).padStart(2,'0')+'F'});
 }
 const pit=new T.Group();pit.name='R826_SV1_PIT_1_5M_CONCEPT';pit.userData={r826:true,p0:true,category:'mep',pitDepth:1.5,note:P0_NOTE};for(const x of[69.03,71.97])addBox(pit,'SV1 pit side concept',x,-8.55,-14.5,.06,1.5,3);for(const z of[-15.97,-13.03])addBox(pit,'SV1 pit end concept',70.5,-8.55,z,2.88,1.5,.06);addBox(pit,'SV1 concept pit bottom',70.5,-9.3,-14.5,3,.06,3);geom.add(pit);
 const bytes=Buffer.from(await new GLTFExporter().parseAsync(geom,{binary:true})),tmpPart=parseGLB(bytes),bins=[part.bin],added=append(j,tmpPart,bins),template=j.nodes[added.roots[0]],byName=new Map((template.children||[]).map(i=>[j.nodes[i].name,i])),floorRoots={},specialRoots=[];part={j,bin:Buffer.concat(bins)};
 // Attach each exact world-coordinate concept segment under the retained floor.
 for(const g of groups){const i=byName.get(g.name),root=state.index.find(g.landing.rootName),n=j.nodes[i];n.matrix=state.index.world.get(root).clone().invert().multiply(localMatrix(n)).toArray();delete n.translation;delete n.rotation;delete n.scale;(j.nodes[root].children??=[]).push(i);mutableNodes.add(root);floorRoots[g.landing.id]=[i];specialRoots.push(i);g.landing.node=i;}
 for(const route of routeGroups){const i=byName.get(route.name),root=state.index.find(route.rootName),n=j.nodes[i];n.matrix=state.index.world.get(root).clone().invert().multiply(localMatrix(n)).toArray();delete n.translation;delete n.rotation;delete n.scale;(j.nodes[root].children??=[]).push(i);mutableNodes.add(root);specialRoots.push(i);}
 const pitId=byName.get(pit.name),pitRoot=state.index.find('A2_B2');j.nodes[pitId].matrix=state.index.world.get(pitRoot).clone().invert().multiply(localMatrix(j.nodes[pitId])).toArray();(j.nodes[pitRoot].children??=[]).push(pitId);mutableNodes.add(pitRoot);floorRoots.a2b2.push(pitId);specialRoots.push(pitId);
 state=freshGeometry(part);
 for(const l of landings){const root=state.index.find(l.rootName);l.landingHits=l.covered?hitsForBox(state.part,state.index,root,boxFrom(l.landingProbe.rect,l.landingProbe.y)):null;l.clearance=l.covered?(l.landingHits.length?'OBSTRUCTED':'CONCEPT_PROBE_CLEAR'):'UNASSESSED';}
 const uncovered=[22,23,24].map(floor=>({floor,floorId:'a2f'+floor,status:'UNASSESSED',reason:'缺完整平面数据；仅加井道/厅门位置示意，未实施冲突消解或净空通过结论',note:P0_NOTE}));
 for(const r of relocations)for(const m of r.moves){m.actionFromRect=m.fromRect;m.actionToRect=m.toRect;m.baselineFromRect=rect(subtreeBounds(originalPart.j,m.node,originalIndex));m.finalToRect=rect(subtreeBounds(j,m.node,state.index));}
 const checks=[...relocations.map(r=>({id:r.id+'_OCCUPIED_VOLUME',pass:r.pass,details:r.remainingFunctionHits,note:P0_NOTE})),...destinationChecks.map(d=>({id:'DESTINATION_'+d.node,pass:d.pass,details:d.newPhysicalHits,note:P0_NOTE})),...routes.map(r=>({id:r.id+'_PHYSICAL_CLEARANCE',pass:r.pass,note:P0_NOTE})),{id:'32_LANDING_POSITIONS',pass:landings.length===32,note:P0_NOTE},{id:'22_24_EXPLICIT_UNASSESSED',pass:uncovered.length===3&&uncovered.every(u=>u.status==='UNASSESSED'),note:P0_NOTE}];
 const report={wetZoneReplans,referenceReplacements,version:'R8.2.6',baselineCommit:'92b9a5d',passed:checks.every(c=>c.pass),checks,shaft:{id:'SV1',rect:SV1_RECT,bottom:-9.3,pit:{referenceLevel:'B2',elevation:-7.8,depth:1.5,bottom:-9.3,status:'CONCEPT'},top:118.5,headroom:{referenceLevel:'30F',elevation:114,height:4.5,status:'CONCEPT_VENDOR_UNCONFIRMED'},landingDoorWidth:1.4,landingDoorHeight:2.4,operatingLift:false,note:P0_NOTE},relocations,additionalMoves,destinationChecks,landings,uncovered,routes,doorPoses,undergroundInterfaces,structureInterfaces,furnitureClearancePass:relocations.every(r=>r.furniturePass),functionVolumePass:relocations.every(r=>r.functionVolumePass),routeClearancePass:routes.every(r=>r.pass),professionalApproval:false,constructionApproval:false,note:P0_NOTE};
 return {part,mutableNodes:[...mutableNodes],report,floorRoots,specialRoots,componentsBytes:bytes};
}
function parseGLB(b){const len=b.readUInt32LE(12),j=JSON.parse(b.toString('utf8',20,20+len)),off=20+len;return {j,bin:b.subarray(off+8,off+8+b.readUInt32LE(off))};}
