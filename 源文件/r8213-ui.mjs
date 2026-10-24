import * as T from 'three';
import {EXECUTIVE_AREAS,executiveRegion} from './r8212-ui.mjs';
export const R8213_SPECIAL='/special/海序_R8.2.13_20F科技艺术陈设_专项查看器.html';
const visible=o=>{for(let p=o;p;p=p.parent)if(!p.visible)return false;return true;};
const source=(model,name)=>model?.getObjectByName(name)||model?.getObjectByName(T.PropertyBinding.sanitizeNodeName(name));
export function artItems(study,zones){
 if(!Array.isArray(study?.addedComponents))throw Error('R8213 artwork records missing');
 return study.addedComponents.filter(item=>!zones||zones.includes(item.zone));
}
function boxOf(item){const b=item?.bounds;if(!Array.isArray(b)||b.length!==6||!b.every(Number.isFinite)||!b.slice(0,3).every((v,i)=>v<b[i+3]))throw Error('Invalid R8213 artwork bounds');return new T.Box3(new T.Vector3(...b.slice(0,3)),new T.Vector3(...b.slice(3)));}
function normalOf(item){const n=item?.viewNormal||item?.mount?.normal||item?.frontNormal||[0,0,-1];if(!Array.isArray(n)||n.length!==3||!n.every(Number.isFinite)||new T.Vector3(...n).lengthSq()<.5)throw Error('Invalid R8213 artwork face');const face=new T.Vector3(...n);if(Math.hypot(face.x,face.z)<.1)face.set(0,0,-1);face.y=0;return face.normalize();}
function fit(box,back,{aspect=1.6,fov=48}={},margin=1.14){
 if(!(Number.isFinite(aspect)&&aspect>0&&Number.isFinite(fov)&&fov>0&&fov<180))throw Error('Invalid R8213 art camera');
 const target=box.getCenter(new T.Vector3()),right=new T.Vector3().crossVectors(new T.Vector3(0,1,0),back).normalize(),up=new T.Vector3().crossVectors(back,right),tan=Math.tan(T.MathUtils.degToRad(fov/2));let distance=0;
 for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z]){const v=new T.Vector3(x,y,z).sub(target);distance=Math.max(distance,v.dot(back)+Math.max(Math.abs(v.dot(right))/(tan*aspect),Math.abs(v.dot(up))/tan)*margin+.12);}
 return{target:target.toArray(),position:target.clone().addScaledVector(back,distance).toArray()};
}
export function artFocus(item,options={}){const box=boxOf(item),normal=normalOf(item);normal.y=.08;normal.normalize();box.expandByScalar(.12);return{...fit(box,normal,options,1.24),id:item.id};}
export function artRoomFocus(plan,study,area='ALL',options={}){
 const spec=EXECUTIVE_AREAS[area];if(!spec)throw Error('Invalid R8213 room');const region=executiveRegion(plan,area),items=artItems(study,spec.zones),primary=items.find(i=>i.role==='parametric-relief'||i.role?.includes('relief'))||items[0];
 const back=area==='ALL'?new T.Vector3(0,1,.16):primary?normalOf(primary):new T.Vector3(0,1,.16);if(area!=='ALL'&&primary)back.y=area==='CEO'?1.85:1.25;back.normalize();return{...fit(new T.Box3(new T.Vector3(...region.min),new T.Vector3(...region.max)),back,options),region};
}
export function artSightlines(model,camera,study,zones){
 if(!model)return[];const ray=new T.Raycaster();model.updateWorldMatrix(true,true);
 return artItems(study,zones).map(item=>{const feature=source(model,item.rootName),meshes=[];feature?.traverse(o=>{if(o.isMesh&&visible(o)){if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();meshes.push(o);}});
  function clear(mesh,p){p.applyMatrix4(mesh.matrixWorld);const screen=p.clone().project(camera);if(Math.abs(screen.x)>1||Math.abs(screen.y)>1||Math.abs(screen.z)>1)return false;ray.set(camera.position,p.clone().sub(camera.position).normalize());ray.far=camera.position.distanceTo(p)+.025;const hit=ray.intersectObject(model,true).find(h=>visible(h.object));for(let n=hit?.object;n;n=n.parent)if(n===feature)return true;return false;}
  let shown=false;for(const mesh of meshes){if(clear(mesh,mesh.geometry.boundingBox.getCenter(new T.Vector3()))){shown=true;break;}const pos=mesh.geometry.attributes.position,index=mesh.geometry.index,count=(index?.count||pos.count)/3,step=Math.max(1,Math.floor(count/12));for(let tri=0;tri<count;tri+=step){const p=new T.Vector3();for(let k=0;k<3;k++)p.add(new T.Vector3().fromBufferAttribute(pos,index?index.getX(tri*3+k):tri*3+k));if(clear(mesh,p.multiplyScalar(1/3))){shown=true;break;}}if(shown)break;}
  return{id:item.id,zone:item.zone,role:item.role,titleCN:item.titleCN,visible:shown,found:!!feature};
 });
}
// Reveal only foreground leaves of the retained executive partitions. Supporting
// walls close to the artwork and the structural core remain visible.
export function artForegroundPartitions(model,camera,items){
 const hidden=[],ray=new T.Raycaster();model.updateWorldMatrix(true,true);
 for(const item of items){const target=boxOf(item).getCenter(new T.Vector3()),distance=camera.position.distanceTo(target);ray.set(camera.position,target.clone().sub(camera.position).normalize());ray.far=Math.max(0,distance-.15);
  for(const hit of ray.intersectObject(model,true)){if(!visible(hit.object))continue;let executive=false,wall=false;for(let p=hit.object;p;p=p.parent){if(p.userData.r824&&p.userData.zoneId==='MULTI'&&p.userData.category==='walls')executive=true;if(p.userData.category==='walls')wall=true;}if(executive&&wall&&!boxOf(item).clone().expandByScalar(.2).containsPoint(hit.point)){hidden.push(hit.object);hit.object.visible=false;}}
 }
 return [...new Set(hidden)];
}
export function configureR8213({api}){
 if(!window.R8213_DATA)return;const v=api.VIEWS.find(v=>v.id==='a2f20');if(v){v.sub='R8.2.13 · 8间办公室 / 10固定岗位 · 科技艺术陈设';v.desc='8间办公室以参数浮雕与小型轨道雕塑补入科技艺术。保留R8.2.12的17组办公配套、3处移位，以及公共卫生间。';v.note='概念陈设；待建筑/室内/结构/机电专业确认；待结构/消防/电梯专业确认。';}
 for(const id of ['whole','a1whole','a2whole']){const v=api.VIEWS.find(v=>v.id===id);if(v)v.sub='R8.2.13 · A2 20F科技艺术陈设 · 总览外观 / 楼层完整';}
}
function install({api,specialist=false,select,apply}){
 const data=window.R8213_DATA;if(!data)return;const plan=data.plans.find(p=>p.id==='a2f20'),study=data.artStudy,items=artItems(study),$=s=>document.querySelector(s),cadence=specialist?api.renderCadence:window.HAIXU_R828_UI.renderCadence,currentId=()=>specialist?api.state.id:api.state.view,executive=window[specialist?'HAIXU_R8212_SPECIAL':'HAIXU_R8212_UI'];
 const style=document.createElement('style');style.textContent='#r8213ArtPanel select{display:block;width:100%;max-width:100%;padding:8px;margin:8px 0;border:1px solid #c9bba5;border-radius:6px;background:#fbfaf6;color:#3d514c}#r8213ArtPanel{margin-top:16px}';document.head.append(style);const panel=document.createElement('section');panel.id='r8213ArtPanel';panel.className='r8212-executive';panel.setAttribute('aria-label','20F 科技艺术陈设');const heading=document.createElement('h3');heading.textContent='20F 科技艺术陈设';panel.append(heading);const description=document.createElement('p');description.textContent=items.length+'件新增艺术陈设：8间办公室的参数浮雕，CEO、CTO与董事会的小型轨道雕塑。';panel.append(description);const picker=document.createElement('select');picker.id='r8213ArtSelect';picker.setAttribute('aria-label','选择科技艺术作品');for(const item of items){const option=document.createElement('option');option.value=item.id;const room=Object.entries(EXECUTIVE_AREAS).find(([key,spec])=>key!=='ALL'&&spec.zones.includes(item.zone))?.[1].label||item.zone;option.textContent=room.replace('办公室','')+' · '+(item.titleCN||item.id);picker.append(option);}panel.append(picker);const button=document.createElement('button');button.id='r8213ArtFocus';button.className='r827-button';button.textContent='近看艺术';panel.append(button);const status=document.createElement('p');status.id='r8213ArtStatus';status.setAttribute('role','status');panel.append(status);const note=document.createElement('small');note.textContent='本轮仅增添A2 20F艺术陈设。R8.2.12的17组办公配套与3处移位保留。概念安装，连接、荷载及材料待建筑/室内/结构/机电专业确认；22—24F仍未覆盖。';panel.append(note);$('#r8212ExecutivePanel').append(panel);
 $('#r8212ExecutivePanel>p').textContent='8间办公室 · 10固定岗位。R8.2.12办公与会客优化已保留；本版新增科技艺术陈设。';$('#r8212ExecutivePanel>small').textContent='仅更新A2 20F科技艺术陈设。其他楼层、公共卫生间和既有办公配套保留。概念布置，待建筑/室内/机电/无障碍专业确认；待结构/消防/电梯专业确认。';
 const state={artId:null,focusedFloor:null,hiddenPartitions:[],minDistance:api.controls.minDistance};let busy=false;
 function restore(){for(const object of state.hiddenPartitions)object.visible=true;state.hiddenPartitions=[];api.controls.minDistance=state.minDistance;}
 function frame(view,reason,selected){restore();api.controls.minDistance=.15;api.controls.target.fromArray(view.target);api.camera.position.fromArray(view.position);api.camera.near=.05;api.camera.updateProjectionMatrix();api.camera.lookAt(api.controls.target);api.controls.update();api.camera.updateMatrixWorld(true);state.hiddenPartitions=artForegroundPartitions(api.models[currentId()],api.camera,selected);cadence.invalidate(reason);}
 function sync(){const here=currentId()===(plan.viewId||plan.id);status.textContent=here?(state.artId?(items.find(i=>i.id===state.artId)?.titleCN||state.artId)+' · 实体陈设透视近看':'当前：A2 20F · 可从作品列表近看艺术')+(state.hiddenPartitions.length?' · 剖透观察（复位恢复完整隔墙）':''):'选择作品后直接进入A2 20F。';if(here){for(const id of specialist?[]:['r827Special','detail']){const link=$('#'+id);if(link){link.href=R8213_SPECIAL+'#a2f20';link.textContent='打开20F科技艺术专项 ↗';}}if(!specialist&&$('#r827CurrentPurpose'))$('#r827CurrentPurpose').textContent='R8.2.13 · '+items.length+'件艺术陈设 · 8办公室 / 10固定岗位';}else{restore();state.focusedFloor=null;state.artId=null;}}
 async function focus(id=picker.value){const item=items.find(i=>i.id===id);if(!item)throw Error('Unknown R8213 artwork');if(busy)return;busy=true;try{restore();await executive.focus(Object.entries(EXECUTIVE_AREAS).find(([key,spec])=>key!=='ALL'&&spec.zones.includes(item.zone))?.[0]||'ALL');picker.value=id;state.artId=id;state.focusedFloor=currentId();frame(artFocus(item,{aspect:api.camera.aspect,fov:api.camera.fov}),'art-focus',[item]);document.body.dataset.r8213Focus=id;sync();}finally{busy=false;}}
 const ui={state,plan,study,focus,sync,restore,sightlines:()=>artSightlines(api.models[currentId()],api.camera,study),roomView(area){state.artId=null;state.focusedFloor=null;restore();const view=artRoomFocus(plan,study,area,{aspect:api.camera.aspect,fov:api.camera.fov});queueMicrotask(()=>{state.hiddenPartitions=artForegroundPartitions(api.models[currentId()],api.camera,artItems(study,EXECUTIVE_AREAS[area].zones));cadence.invalidate('art-room');sync();});return view;},resizeFocus(){if(state.focusedFloor!==currentId()||!state.artId)return false;const item=items.find(i=>i.id===state.artId),view=artFocus(item,{aspect:api.camera.aspect,fov:api.camera.fov});if(api.controls.target.distanceTo(new T.Vector3(...view.target))>.001)return false;frame(view,'art-resize',[item]);return true;}};
 window[specialist?'HAIXU_R8213_SPECIAL':'HAIXU_R8213_UI']=ui;button.onclick=()=>focus();for(const id of ['persp','top','front','north','south','reset','r827Perspective','r827Top','r827Front','r827Reset','r8211ToiletFocus','r828InteriorFocus'])$('#'+id)?.addEventListener('click',()=>{restore();state.artId=null;state.focusedFloor=null;sync();},{capture:true});document.querySelectorAll('[data-wc-room]').forEach(e=>e.addEventListener('click',()=>{restore();state.artId=null;state.focusedFloor=null;sync();},{capture:true}));new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:[specialist?'data-floor':'data-view']});document.body.dataset.r8213Ready='true';sync();return ui;
}
export function mountR8213({api,select,apply}){return install({api,select,apply});}
export function mountR8213Special({api}){return install({api,specialist:true,select:api.select,apply:api.apply});}
