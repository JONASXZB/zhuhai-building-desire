import * as T from 'three';
export const R8211_SPECIAL='/special/海序_R8.2.11_A2公共卫生间_专项查看器.html';
export const TOILET_ROOMS={ALL:{label:'总览',x:61.85,width:11.3,height:10,distance:.75},M:{label:'男厕',x:58.375,width:4.3,height:5.8,distance:.65},F:{label:'女厕',x:62.725,width:4.3,height:5.8,distance:.65},A:{label:'无障碍',x:66.225,width:2.6,height:5.5,distance:.6}};
export function toiletFocus(plan,room='ALL',{aspect=1.6,fov=48}={}){
 const r=TOILET_ROOMS[room];if(!r||!Number.isFinite(plan?.elevation))throw Error('Invalid toilet focus');
 if(!(Number.isFinite(aspect)&&aspect>0&&Number.isFinite(fov)&&fov>0&&fov<180))throw Error('Invalid toilet camera');
 const target=new T.Vector3(r.x,plan.elevation+.7,.2),direction=new T.Vector3(0,r.height-.7,r.distance-.2),minimum=direction.length();direction.normalize();
 const right=new T.Vector3().crossVectors(new T.Vector3(0,1,0),direction).normalize(),up=new T.Vector3().crossVectors(direction,right),tangent=Math.tan(T.MathUtils.degToRad(fov/2));let distance=minimum;
 // Fit the full room volume, including high partitions and both ends of ALL,
 // against the actual canvas aspect ratio instead of cropping narrow screens.
 for(const x of [-r.width/2,r.width/2])for(const y of [-.75,2.05])for(const z of [-1.375,1.375]){const point=new T.Vector3(x,y,z);distance=Math.max(distance,point.dot(direction)+Math.max(Math.abs(point.dot(right))/(tangent*aspect),Math.abs(point.dot(up))/tangent)*1.08+.15);}
 return{target:target.toArray(),position:target.clone().addScaledVector(direction,distance).toArray()};
}
export function toiletFloorRows(data){return(data?.toiletStudy?.updatedFloors||[]).filter(p=>p.tower==='A2'&&![22,23,24].includes(p.floor)).sort((a,b)=>a.floor-b.floor);}
export function availableToiletRooms(plan){return ['ALL','M','F',...(plan?.floor===1&&plan?.publicToilets?.rooms?.some(r=>(typeof r==='string'?r:r.id)==='A')?['A']:[])];}
export function toiletSightlines(model,camera,room='ALL'){
 const candidates=new Map(),ray=new T.Raycaster(),visible=o=>{for(let p=o;p;p=p.parent)if(!p.visible)return false;return true;};
 model.traverse(o=>{if(o.isMesh&&o.userData.r8211&&['toilet','basin'].includes(o.userData.role)&&(room==='ALL'||o.userData.room===room)){const id=o.userData.fixtureId;if(!candidates.has(id))candidates.set(id,{id,room:o.userData.room,role:o.userData.role,meshes:[]});candidates.get(id).meshes.push(o);}});
 return[...candidates.values()].map(({meshes,...fixture})=>{
  const primary=meshes.filter(o=>(fixture.role==='toilet'?/bowl|rim|seat/:/bowl|rim|counter/).test(o.name.toLowerCase()));
  function clearPoint(object,local){const point=local.clone().applyMatrix4(object.matrixWorld),screen=point.clone().project(camera);if(Math.abs(screen.x)>1||Math.abs(screen.y)>1||screen.z<-1||screen.z>1)return false;ray.set(camera.position,point.clone().sub(camera.position).normalize());ray.far=camera.position.distanceTo(point)+.05;return ray.intersectObject(model,true).find(h=>visible(h.object))?.object.userData.fixtureId===fixture.id;}
  for(const o of primary.length?primary:meshes){if(!visible(o))continue;const geometry=o.geometry;if(!geometry.boundingBox)geometry.computeBoundingBox();if(clearPoint(o,geometry.boundingBox.getCenter(new T.Vector3())))return{...fixture,visible:true};
   // Open toilet/basin rims have an empty bounds centre. Sample actual triangle
   // surfaces so the check measures the visible fixture, not the hole in it.
   const position=geometry.attributes.position,index=geometry.index,count=(index?.count||position.count)/3,step=Math.max(1,Math.floor(count/16));
   for(let tri=0;tri<count;tri+=step){const point=new T.Vector3();for(let vertex=0;vertex<3;vertex++)point.add(new T.Vector3().fromBufferAttribute(position,index?index.getX(tri*3+vertex):tri*3+vertex));point.multiplyScalar(1/3);if(clearPoint(o,point))return{...fixture,visible:true};}
  }
  return{...fixture,visible:false};
 });
}
const doorCache=new WeakMap();
export function setToiletDoors(model,open){
 if(!model)return 0;let doors=doorCache.get(model);
 if(!doors){doors=[];model.traverse(o=>{if(o.userData.r8211&&o.userData.wcDoor&&(o.userData.liftDoor||o.userData.door))doors.push(o);});doorCache.set(model,doors);}
 model.updateWorldMatrix(true,false);
 for(const o of doors){const slide=o.userData.liftDoor,swing=o.userData.door;if(slide)o.position.x=open?slide.openX:slide.closedX;else o.rotation.y=open?swing.open:swing.closed;o.updateMatrix();
  // Specialist indexes deliberately freeze matrix updates. Update just each
  // moving door subtree, preserving that index's static architecture policy.
  o.traverse(child=>{if(child!==o&&child.matrixAutoUpdate)child.updateMatrix();if(child.parent)child.matrixWorld.multiplyMatrices(child.parent.matrixWorld,child.matrix);else child.matrixWorld.copy(child.matrix);});
 }
 return doors.length;
}
export function configureR8211({api}){
 const d=window.R8211_DATA;if(!d)return;
 for(const p of toiletFloorRows(d)){const view=api.VIEWS.find(v=>v.id===(p.viewId||p.id));if(view){view.sub='R8.2.11 · 公共卫生间洁具、隔间与无障碍概念';view.note='公共卫生间概念几何；待建筑/给排水/机电/无障碍专业确认；待结构/消防/电梯专业确认。';}}
 for(const id of ['whole','a1whole','a2whole']){const v=api.VIEWS.find(v=>v.id===id);if(v)v.sub='R8.2.11 · A2 公共卫生间 · 总览外观 / 楼层完整';}
}

function install({api,specialist=false,select,apply,cadence,container,toolbar}){
 const d=window.R8211_DATA;if(!d)return;const floors=toiletFloorRows(d),plans=d.plans,$=s=>document.querySelector(s),currentId=()=>specialist?api.state.id:api.state.view;
 const style=document.createElement('style');style.textContent='.r8211-toilets{padding:13px;margin:12px 0;border:1px solid #c7d6d1;border-radius:10px;background:#f3f6ee}.r8211-toilets h3{font-size:14px;margin:0 0 8px}.r8211-toilets p,.r8211-toilets label{font-size:12px;line-height:1.65}.r8211-toilets select{width:100%;margin:7px 0}.r8211-room-buttons{display:flex;flex-wrap:wrap;gap:5px}.r8211-room-buttons button[aria-pressed="true"]{background:#315b4d;color:white}.r8211-toilets small{display:block;color:#617166;line-height:1.6}.r8211-toilets label{display:flex;gap:8px;align-items:center}';document.head.append(style);
 const section=document.createElement('section');section.id='r8211ToiletPanel';section.className='r8211-toilets';section.setAttribute('aria-label','A2 公共卫生间');
 section.innerHTML='<h3>A2 公共卫生间</h3><p>29层补建男厕、女厕；独立无障碍厕所本轮仅建造1F，其余保留预留。选择楼层后近看。</p><select id="r8211ToiletFloor" aria-label="卫生间楼层"></select><div class="r8211-room-buttons">'+Object.entries(TOILET_ROOMS).map(([id,r])=>'<button class="r827-button" data-wc-room="'+id+'" aria-pressed="false">'+r.label+'</button>').join('')+'</div><button id="r8211AccessibleFloor" class="r827-button">去1F无障碍</button><label><input id="r8211Doors" type="checkbox" checked>门扇开启</label><button id="r8211ToiletPlan" class="r827-button">卫生间平面图</button><p id="r8211ToiletStatus" role="status"></p><small>概念几何，洁具数量未按使用人数核定；独立无障碍仅1F是本轮范围，不代表逐层无障碍配置合规。待建筑/给排水/机电/无障碍专业确认。22—24F缺完整平面，未覆盖。酒店客房浴室保留。待结构/消防/电梯专业确认。</small>';
 container.prepend(section);const picker=$('#r8211ToiletFloor');
 for(const p of floors){const e=document.createElement('option');e.value=p.id;e.textContent=(p.floor<0?'B'+Math.abs(p.floor):p.floor+'F')+' · '+(/core/i.test(p.coverage||'')?'核心筒范围':'公共卫生间');picker.append(e);}
 if(floors.some(p=>p.id==='a2f1'))picker.value='a2f1';
 const button=document.createElement('button');button.id='r8211ToiletFocus';button.className='r827-button';button.textContent='卫生间近看';toolbar.append(button);
 const state={room:'ALL',doors:true,focusedFloor:null};let busy=false;
 function activeModel(){return api.models[currentId()];}
 function frameRoom(p,room,reason='toilet-focus'){const view=toiletFocus(p,room,{aspect:api.camera.aspect,fov:api.camera.fov});api.controls.target.fromArray(view.target);api.camera.position.fromArray(view.position);api.camera.near=.05;api.camera.updateProjectionMatrix();api.camera.lookAt(api.controls.target);api.controls.update();api.camera.updateMatrixWorld(true);cadence.invalidate(reason);}
 function sync(){const id=currentId(),p=floors.find(p=>(p.viewId||p.id)===id||p.id===id);if(p)picker.value=p.id;
  $('#r8211ToiletStatus').textContent=p?(p.floor<0?'B'+Math.abs(p.floor):p.floor+'F')+' · '+(/core/i.test(p.coverage||'')?'仅核心筒范围；未核验完整楼层功能':'公共卫生间概念几何'):'选择本轮覆盖的 A2 楼层查看。';
  if(p)setToiletDoors(activeModel(),state.doors);
  if(!specialist){const href=(window.R8212_DATA?'/special/海序_R8.2.12_20F高管办公室优化_专项查看器.html':R8211_SPECIAL)+'#'+(p?.id||'a2f7');for(const name of ['r827Special','detail']){const link=$('#'+name);link.href=href;link.textContent='打开 A2 公共卫生间专项 ↗';}}
  const selected=plans.find(p=>p.id===picker.value),available=availableToiletRooms(selected);section.querySelectorAll('[data-wc-room]').forEach(e=>{e.disabled=!available.includes(e.dataset.wcRoom);e.title=e.disabled?'独立无障碍本轮仅1F建造':'';e.setAttribute('aria-pressed',String(state.focusedFloor===id&&e.dataset.wcRoom===state.room));});
 }
 async function focus(room='ALL'){
  if(busy)return;busy=true;try{const chosen=floors.find(p=>p.id===picker.value)||floors.find(p=>p.id==='a2f7')||floors[0];if(!chosen)return;
   const p=plans.find(p=>p.id===chosen.id)||chosen;if(!availableToiletRooms(p).includes(room))room='ALL';if(currentId()!==(p.viewId||p.id))await select(p.viewId||p.id);
   Object.assign(api.state,{ceiling:false,coreCeiling:false,core:true,walls:true,furniture:true,lighting:true,glass:false});
   if(!specialist)for(const id of ['ceiling','glass','lighting']){const e=$('#'+id);if(e){e.checked=id==='lighting';e.dispatchEvent(new Event('change',{bubbles:true}));}}
   apply();setToiletDoors(activeModel(),state.doors);if(specialist)api.closePanel();else window.HAIXU_R828_UI.closePanels();
   // Closing the side panel changes the canvas size; let its normal resize-fit
   // finish before applying the close-up camera, or it would replace this view.
   await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
   frameRoom(p,room);
   state.room=room;state.focusedFloor=currentId();document.body.dataset.r8211Focus=room;document.body.dataset.r8211Floor=p.id;cadence.invalidate('toilet-focus');sync();
  }finally{busy=false;}
 }
 section.querySelectorAll('[data-wc-room]').forEach(e=>e.onclick=()=>focus(e.dataset.wcRoom));button.onclick=()=>focus('ALL');picker.onchange=()=>focus(state.room);
 $('#r8211AccessibleFloor').onclick=()=>{picker.value=floors.find(p=>p.floor===1).id;focus('A');};
 $('#r8211Doors').onchange=e=>{state.doors=e.target.checked;setToiletDoors(activeModel(),state.doors);cadence.invalidate('toilet-doors');};
 $('#r8211ToiletPlan').onclick=()=>{$('#r827PlanTitle').textContent='A2 公共卫生间 · 标准模块';$('#r827PlanImage').src='/previews/R8211/a2-public-wc-plan.svg';$('#r827PlanDialog').showModal();};
 new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:[specialist?'data-floor':'data-view']});
 const ui={focus,sync,state,floors,sightlines:()=>toiletSightlines(activeModel(),api.camera,state.room),resizeFocus(){const id=currentId(),p=plans.find(p=>(p.viewId||p.id)===id);if(state.focusedFloor!==id||!p)return false;const target=toiletFocus(p,state.room).target;if(api.controls.target.distanceTo(new T.Vector3().fromArray(target))>.001)return false;frameRoom(p,state.room,'toilet-resize');return true;},setDoors(open){state.doors=!!open;$('#r8211Doors').checked=state.doors;const count=setToiletDoors(activeModel(),state.doors);cadence.invalidate('toilet-doors');return count;}};
 window[specialist?'HAIXU_R8211_SPECIAL':'HAIXU_R8211_UI']=ui;document.body.dataset.r8211Ready='true';sync();return ui;
}
export function mountR8211({api,select,apply}){return install({api,select,apply,cadence:window.HAIXU_R828_UI.renderCadence,container:document.querySelector('#viewDetails'),toolbar:document.querySelector('.r827-view-tools')});}
export function mountR8211Special({api}){return install({api,specialist:true,select:api.select,apply:api.apply,cadence:api.renderCadence,container:document.querySelector('#specialDetails'),toolbar:document.querySelector('.r827-view-tools')||document.querySelector('#focus').parentElement});}
