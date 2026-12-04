import {createOverviewRenderer} from './r8210-overview.mjs';
const overviewViews=new Set(['whole','a1whole','a2whole']);
export function overviewSignature(state){return JSON.stringify(Object.fromEntries(Object.entries(state).filter(([key])=>!['view','rotate','paused','labels'].includes(key))));}
export function shouldUseOverview({view,mode,scene,camera,mainScene,mainCamera,model}){
 return overviewViews.has(view)&&mode==='auto'&&scene===mainScene&&camera===mainCamera&&model?.visible&&model.parent===scene;
}
export function mountR8210({api}){
 if(!window.R8210_DATA)return;
 const mainScene=api.models.whole.parent,base=window.HAIXU_R829_UI,cache=new WeakMap(),stats={renders:0,overviewFrames:0,fullFrames:0,lastMode:'',lastView:''};
 const status=document.createElement('small');status.id='r8210OverviewStatus';status.setAttribute('role','status');status.style.cssText='display:block;font-size:11px;color:#34584d;line-height:1.35';document.querySelector('.r827-context').append(status);
 const quality=document.querySelector('#r829Quality');quality.options[0].textContent='自动 · 总览外观 / 楼层完整';quality.options[1].textContent='完整细节（整栋较慢）';quality.closest('label').querySelector('span').textContent='显示细节';
 function controller(model){let c=cache.get(model);if(!c){c=createOverviewRenderer({model});cache.set(model,c);}return c;}
 const special=window.R8212_DATA?'/special/海序_R8.2.12_20F高管办公室优化_专项查看器.html':window.R8211_DATA?'/special/海序_R8.2.11_A2公共卫生间_专项查看器.html':'/special/海序_R8.2.10_整栋流畅查看_专项查看器.html';
 function sync(){
  const view=api.state.view,overview=overviewViews.has(view),full=base.quality.stats.mode==='detail',mode=overview&&!full?'exterior':'full';
  document.body.dataset.r8210Display=mode;quality.value=base.quality.stats.mode;
  const text=overview?(full?'完整细节 · 原完整模型，整栋绘制较慢':'建筑外观 · 室内请选楼层，或切换完整细节'):'当前楼层 / 专项 · 完整模型细节';if(status.textContent!==text)status.textContent=text;
  const p=window.R828_DATA.plans.find(p=>(p.viewId||p.id)===view),href=special+'#'+(p?.id||(['link22','link25','p0overview'].includes(view)?view:'p0overview'));
  for(const id of ['r827Special','detail']){const e=document.getElementById(id);e.href=href;e.textContent='打开本版楼层与桥廊专项 ↗';}
 }
 const qualitySet=base.quality.setMode;base.quality.setMode=function(mode){qualitySet(mode);sync();};
 const ui={stats,sync,controller,render(model,scene,camera,draw,full){stats.renders++;const use=shouldUseOverview({view:api.state.view,mode:base.quality.stats.mode,scene,camera,mainScene,mainCamera:api.camera,model});stats.lastMode=use?'exterior':'full';stats.lastView=api.state.view;
  if(!use){stats.fullFrames++;return full();}
  stats.overviewFrames++;return controller(model).render(scene,camera,draw,{signature:overviewSignature(api.state)});
 }};
 window.HAIXU_R8210_UI=ui;new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['data-view','data-lighting']});
 for(const v of api.VIEWS)if(overviewViews.has(v.id))v.sub=(window.R8212_DATA?'R8.2.12':window.R8211_DATA?'R8.2.11':'R8.2.10')+' · 建筑外观 / 完整细节可切换';sync();document.body.dataset.r8210Ready='true';
}
