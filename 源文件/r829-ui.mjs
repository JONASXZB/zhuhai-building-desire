import * as T from 'three';
import {attachAdaptiveQuality,createSceneModelScope,createLightingIndex} from './r829-performance.mjs';
import {getFurnitureBatches} from './r829-furniture-batches.mjs';
const special='/special/海序_R8.2.9_流畅查看_专项查看器.html';
export function configureR829({api}){if(!window.R829_DATA)return;for(const v of api.VIEWS)if(['whole','a1whole','a2whole'].includes(v.id))v.sub='R8.2.9 · 流畅查看 · 保留R8.2.8办公环境';}
export function mountR829({api}){
 if(!window.R829_DATA)return;
 const base=window.HAIXU_R828_UI,scene=api.models.whole.parent,cache=new T.Group();cache.name='R829_INACTIVE_MODEL_CACHE';
 const scope=createSceneModelScope({models:api.models,scene,cache}),lighting=createLightingIndex();
 function applyLighting(){lighting.apply(api.models[api.state.view],api.state.lighting);for(const selector of ['#r828Lighting','#lighting','[data-r7="lighting"]']){const e=document.querySelector(selector);if(e)e.checked=!!api.state.lighting;}}
 const render=api.renderer.render;api.renderer.render=function(scene,camera){scope.sync();const model=api.models[api.state.view];const draw=()=>render.call(this,scene,camera),full=()=>model?getFurnitureBatches(model).render(draw):draw();return window.R8210_DATA&&window.HAIXU_R8210_UI?window.HAIXU_R8210_UI.render(model,scene,camera,draw,full):full();};
 base.renderCadence.setMinFrameInterval(0);
 const quality=attachAdaptiveQuality({renderer:api.renderer,controls:api.controls,root:document.querySelector('#stage'),cadence:base.renderCadence,isAnimating:()=>!!api.state.rotate&&!api.state.paused});
 const row=document.createElement('label');row.className='r828-lighting-control';row.innerHTML='<span>查看效果</span><select id="r829Quality" aria-label="查看效果"><option value="auto">流畅优先（停下后清晰）</option><option value="detail">细节优先</option></select>';document.querySelector('#viewControls').prepend(row);row.querySelector('select').onchange=e=>quality.setMode(e.target.value);
 function sync(){const p=window.R828_DATA.plans.find(p=>(p.viewId||p.id)===api.state.view),href=special+'#'+(p?.id||(['link22','link25','p0overview'].includes(api.state.view)?api.state.view:'p0overview'));for(const id of ['r827Special','detail']){const e=document.getElementById(id);e.href=href;e.textContent='打开本版流畅查看专项 ↗';}applyLighting();scope.sync();}
 new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['data-view','data-lighting']});
 window.HAIXU_R829_UI={...base,scope,lighting,quality,applyLighting,sync,furnitureBatches:()=>getFurnitureBatches(api.models[api.state.view]).stats};sync();document.body.dataset.r829Ready='true';
 document.querySelector('#r828InteriorUpdates h3').textContent='保留的 R8.2.8 室内更新';
}
