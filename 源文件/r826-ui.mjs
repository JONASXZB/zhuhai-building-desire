import * as T from 'three';
export const P0_NOTE='待结构/消防/电梯专业确认';
const special='/special/海序_R8.2.6_P0实施_专项查看器.html';
const find=(root,name)=>root.getObjectByName(name)||root.getObjectByName(T.PropertyBinding.sanitizeNodeName(name));
function copyWorld(src){src.updateWorldMatrix(true,true);const g=src.clone(true);g.matrixAutoUpdate=false;g.matrix.copy(src.matrixWorld);return g;}
export function configureR826({api,label}){
 const d=window.R826_DATA;if(!d)return;
 const scene=api.models.whole.parent,names=new Map(),wanted=new Set([...d.plans.flatMap(p=>[p.rootName,p.coreSource]),...d.overviewRootNames,...d.bridge.bridges.map(b=>b.rootName)].filter(Boolean).map(n=>T.PropertyBinding.sanitizeNodeName(n)));api.models.whole.traverse(o=>{if(wanted.has(o.name)&&!names.has(o.name))names.set(o.name,o);});
 const source=name=>names.get(name)||names.get(T.PropertyBinding.sanitizeNodeName(name));
 for(const p of d.plans){
  const v=api.VIEWS.find(v=>v.id===p.viewId),src=source(p.rootName);if(!v||!src)continue;
  let g=api.models[p.viewId];const marker='R826_SV1_'+(p.floor<0?'B'+Math.abs(p.floor):p.floor+'F');
  if(!g?.getObjectByName(marker)){g=new T.Group();g.name='R826_'+p.id;g.userData.r7Twin=true;g.add(copyWorld(src));
   if(p.coreSource){const c=source(p.coreSource);if(c&&!g.getObjectByName(p.coreSource))g.add(copyWorld(c));}
   g.visible=false;api.models[p.viewId]?.parent?.remove(api.models[p.viewId]);api.models[p.viewId]=g;scene.add(g);
  }else g.userData.r7Twin=true;
  v.sub='R8.2.6 · SV1后勤井道与移位检查';v.note='概念几何表达；'+P0_NOTE+'。22—24F井道占用与移位检查未覆盖，楼板开洞、底坑、前室及实际运营仍待确认。';
  if(p.labels?.length)api.LABELS[p.viewId]=p.labels.map(l=>label(l.cn,l.en,l.at));
 }
 // Connected views and floorcuts were composed before the latest P0 configuration.
 for(const id of ['link22','link25','a2whole','floorcut','section','campus','b1','b2']){
  const model=api.models[id];if(!model)continue;const targets=new Map(),keys=new Set([...d.plans.map(p=>p.rootName),'LINK_22F','LINK_25F']);model.traverse(o=>{if(keys.has(o.name)&&!targets.has(o.name))targets.set(o.name,o);});
  for(const name of keys){
   const old=targets.get(name),src=source(name);
   const floor=Number(name.match(/^A2_(\d+)F$/)?.[1]),level=name.match(/^A2_(B[12])$/)?.[1],marker=floor?'R826_SV1_'+floor+'F':level?'R826_SV1_'+level:null;
   if(old&&src&&old!==src&&!(marker&&old.getObjectByName(marker))){const parent=old.parent;if(parent){parent.remove(old);parent.add(copyWorld(src));}}
  }
 }
 for(const b of d.bridge.bridges||[]){
  const view=api.models['link'+b.floor],src=source(b.rootName);
  if(view&&src&&!find(view,b.rootName))view.add(copyWorld(src));
 }
 const g=new T.Group();g.name='R826_P0_OVERVIEW';g.userData.r7Twin=true;
 for(const name of d.overviewRootNames||[]){const src=source(name);if(src)g.add(copyWorld(src));}
 g.visible=false;scene.add(g);api.models.p0overview=g;
 api.VIEWS.push({id:'p0overview',group:'R8.2.6 P0',cn:'P0井道与桥廊专项总览',en:'SV1 & SCHEME A',sub:'3×3m井道 · 22F/25F两端滑动支座',desc:'概念井道、底坑、冲顶、层门、后勤路径与桥廊支承表达。桥廊不计为必要疏散出口。',stats:[['井道平面','3×3m'],['桥内通行带','2.4m'],['A2 22—24F','井道冲突检查未覆盖']],legend:[['#5c9385','SV1概念体量'],['#ad8760','桥廊支承示意']],note:P0_NOTE+'；未取得工程确认或运营许可。'});
 api.LABELS.p0overview=[];
 for(const id of ['whole','a1whole','a2whole','link22','link25']){
  const v=api.VIEWS.find(v=>v.id===id);if(v){v.sub='R8.2.6 · SV1与桥廊方案A概念实施';v.note=P0_NOTE+'；桥廊不计为必要疏散出口。A2 22—24F井道移位检查未覆盖。';}
 }
}
export function mountR826({api,select,apply}){
 const d=window.R826_DATA;if(!d)return;
 const panel=document.createElement('details');panel.id='r826P0';panel.open=true;
 panel.innerHTML='<summary>R8.2.6 / P0专项</summary><p>待结构/消防/电梯专业确认</p><p>桥廊不计为必要疏散出口。A2 22—24F井道冲突检查未覆盖。</p><button id="r826Overview">查看井道与桥廊总览</button><button id="r826Landing">本层SV1厅门近看</button><a id="r826Special" target="_blank">打开P0专项查看器</a><p><a id="r826Plan" target="_blank">查看本层P0平面</a></p>';
 document.querySelector('#viewDetails').prepend(panel);document.querySelector('#r826Special').href=special;
 document.querySelector('#r826Overview').onclick=()=>{select('p0overview');api.controls.target.set(60,55,-8);api.camera.position.set(-70,135,150);api.camera.lookAt(api.controls.target);api.controls.update();};
 document.querySelector('#r826Landing').onclick=()=>{const p=d.plans.find(p=>p.viewId===api.state.view);if(!p)return;api.state.ceiling=false;api.state.lighting=false;apply();const north=p.p0?.landing?.door?.face==='NORTH';api.controls.target.set(70.5,p.elevation+1.5,north?-16:-14.5);api.camera.position.set(76,p.elevation+8,north?-21:-9);api.camera.lookAt(api.controls.target);api.controls.update();document.body.dataset.r826Focus='SV1';};
 const dialog=document.createElement('dialog');dialog.id='r826PlanDialog';dialog.style.cssText='width:min(1100px,92vw);max-height:90vh;overflow:auto;border:1px solid #b8cec5;background:#fafbf6';dialog.innerHTML='<button id="r826PlanClose">关闭</button><p>R8.2.6 P0概念平面 · 待结构/消防/电梯专业确认</p><img id="r826PlanImage" alt="R8.2.6 P0平面" style="width:100%;height:auto">';document.body.append(dialog);document.querySelector('#r826PlanClose').onclick=()=>dialog.close();
 document.querySelector('#r826Plan').onclick=e=>{e.preventDefault();document.querySelector('#r826PlanImage').src=e.currentTarget.href;dialog.showModal();};
 function update(){const p=d.plans.find(p=>p.viewId===api.state.view),bridge=['link22','link25'].includes(api.state.view);document.querySelector('#r826Landing').hidden=!p||bridge;document.querySelector('#r826Plan').href=p?.drawingUrl||'/drawings/R826/'+(bridge?api.state.view:'p0-overview')+'.svg';const a=document.querySelector('#detail');if(p||bridge||api.state.view==='p0overview'){a.hidden=false;a.style.display='';a.href=special+'#'+(p?.id||(bridge?api.state.view:'p0overview'));a.textContent='打开R8.2.6 P0专项查看器';}}
 new MutationObserver(update).observe(document.body,{attributes:true,attributeFilter:['data-view']});window.HAIXU_R826=d;document.body.dataset.r826Ready='true';update();
}
