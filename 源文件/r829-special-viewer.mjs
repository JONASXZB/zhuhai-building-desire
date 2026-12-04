import {mountR8214} from './r8214-ui.mjs';
import {mountR8213Special} from './r8213-ui.mjs';
import {mountR8212Special} from './r8212-ui.mjs';
import {mountR8211Special} from './r8211-ui.mjs';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {fillInteriorUpdates} from './r828-interior-display.mjs';
import {createRenderCadence} from './r827-render-cadence.mjs';
import {createLatestModelCache} from './r829-special-model-cache.mjs';
import {createSpecialModelIndex} from './r829-special-index.mjs';
import {attachAdaptiveQuality} from './r829-performance.mjs';

(async()=>{
 const d=window.R828_DATA,$=s=>document.querySelector(s),root=$('#canvas'),scene=new T.Scene(),camera=new T.PerspectiveCamera(48,1,.05,1200),renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:false}),models={};
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setClearColor('#e6ebe7');renderer.outputColorSpace=T.SRGBColorSpace;root.append(renderer.domElement);
 const controls=new OrbitControls(camera,renderer.domElement);scene.add(new T.HemisphereLight('#fff6e7','#899fac',2),new T.AmbientLight('#dfe8f6',.55));const sun=new T.DirectionalLight('#fff5e4',2.3);sun.position.set(0,160,80);scene.add(sun);
 const requested=location.hash.slice(1),state={id:d.assets[requested]&&requested!=='p0special'?requested:'p0overview',glass:true,ceiling:false,routes:false,mep:false,core:true,walls:true,furniture:true,lighting:true},loader=new GLTFLoader(),indexes=new WeakMap();
 const cache=createLatestModelCache({load:async(id,onProgress)=>(await loader.loadAsync(d.assets[id],onProgress)).scene,prepare:model=>indexes.set(model,createSpecialModelIndex(model)),attach:model=>scene.add(model),detach:model=>scene.remove(model),onPrepared:(model,id)=>{models[id]=model;}});
 function apply(){cadence.invalidate('layers');const active=cache.active;if(active)indexes.get(active.model).apply(state,active.id);document.querySelectorAll('[data-layer]').forEach(e=>e.checked=!!state[e.dataset.layer]);}
 function visibleBounds(model){return indexes.get(model).visibleBounds();}
 function fit(mode='persp'){cadence.invalidate('camera-fit');
  const g=models[state.id];if(!g)return;const b=visibleBounds(g);if(b.isEmpty())throw Error('本视图没有可见几何');const c=b.getCenter(new T.Vector3()),back=(mode==='top'?new T.Vector3(0,1,.001):mode==='south'?new T.Vector3(0,.12,1):new T.Vector3(-.8,.65,1)).normalize(),right=new T.Vector3().crossVectors(new T.Vector3(0,1,0),back).normalize(),up=new T.Vector3().crossVectors(back,right),tv=Math.tan(camera.fov*Math.PI/360),th=tv*camera.aspect;let dist=0;
  for(const x of [b.min.x,b.max.x])for(const y of [b.min.y,b.max.y])for(const z of [b.min.z,b.max.z]){const v=new T.Vector3(x,y,z).sub(c);dist=Math.max(dist,v.dot(back)+Math.max(Math.abs(v.dot(right))/th,Math.abs(v.dot(up))/tv));}
  camera.near=Math.max(.05,dist/2000);camera.far=Math.max(700,dist*8);camera.updateProjectionMatrix();controls.target.copy(c);camera.position.copy(c).addScaledVector(back,dist*1.16);camera.lookAt(c);controls.update();document.body.dataset.r827Camera=mode;
  for(const [id,m] of [['persp','persp'],['top','top'],['front','south']])$('#'+id).setAttribute('aria-pressed',String(m===mode));
 }
 function closePanel(){document.body.classList.remove('r827-special-panel-open');$('#r827Layers').setAttribute('aria-expanded','false');$('#r827Info').setAttribute('aria-expanded','false');}
 function openPanel(tab){const button=$('#'+(tab==='layers'?'r827Layers':'r827Info')),on=button.getAttribute('aria-expanded')!=='true';closePanel();if(!on)return;document.body.classList.add('r827-special-panel-open');button.setAttribute('aria-expanded','true');$('#specialLayers').hidden=tab!=='layers';$('#specialDetails').hidden=tab!=='details';$('#specialPanelTitle').textContent=tab==='layers'?'模型图层':'空间详情';}
 function fail(e){document.body.dataset.error=String(e);$('#loadText').textContent='模型加载失败，请重试';$('#loading').hidden=false;$('#retry').hidden=false;$('#info').textContent='模型加载未完成';}
 async function select(id){
  if(!d.assets[id]||id==='p0special')throw Error('不可用的楼层 '+id);document.body.dataset.ready='false';document.body.dataset.r828Ready='false';document.body.dataset.r829Ready='false';delete document.body.dataset.error;$('#loading').hidden=false;$('#retry').hidden=true;$('#loadText').textContent='正在载入模型…';$('#floor').value=id;closePanel();
  const job=cache.request(id,{onProgress:e=>{$('#loadText').textContent=e.total?'正在载入模型 '+Math.round(e.loaded/e.total*100)+'%':'正在读取三维模型…';}});
  try{const result=await job;
  if(result.status!=='committed'||!cache.isCurrent(result.token))return result;state.id=id;
  apply();fit();const p=d.plans.find(p=>p.id===id),bridge=id.startsWith('link'),label=bridge?'双塔 '+id.slice(4)+'F 桥廊':p?(p.tower||'A2')+' '+(p.floor<0?'B'+Math.abs(p.floor):p.floor+'F')+' · '+p.name[0]:'桥廊结构总览';$('#info').textContent=label;$('#specialInfoTitle').textContent=label;$('#specialPurpose').textContent=bridge?'方案A · 2.4m通行带 · 两端滑动支座':p?p.name[0]+' · 标高 '+p.elevation.toFixed(2)+'m':'22F与25F · 桁架、滑动支座及伸缩缝';$('#specialBreadcrumb').textContent=bridge||id==='p0overview'?'A1 ⇄ A2 / 桥廊概念 · 待结构/消防/电梯专业确认':(p.tower||'A2')+' / 楼层布局';$('#specialSubtitle').textContent=$('#specialPurpose').textContent;
  fillInteriorUpdates($('#r828InteriorUpdates'),p);$('#r828InteriorUpdates').hidden=!p;$('#r828InteriorFocus').hidden=!p?.focusViews?.INTERIOR;$('#focus').textContent=p?.focusViews?.INTERIOR?'室内更新近看':bridge?'桥廊近看':'空间近看';$('#drawing').href=p?.drawingUrl||'/drawings/R828/'+(id==='p0overview'?'p0-overview':id)+'.svg';history.replaceState(null,'','#'+id);document.body.dataset.floor=id;document.body.dataset.ready='true';document.body.dataset.r828Ready='true';document.body.dataset.r829Ready='true';$('#loading').hidden=true;return result;
  }catch(error){if(cache.isCurrent(job.token))fail(error);throw error;}
 }
 $('#floor').onchange=e=>select(e.target.value).catch(()=>{});$('#retry').onclick=()=>select(cache.requestedId||state.id).catch(()=>{});$('#r827Layers').onclick=()=>openPanel('layers');$('#r827Info').onclick=()=>openPanel('details');$('#specialPanelClose').onclick=closePanel;
 document.querySelectorAll('[data-layer]').forEach(e=>e.onchange=()=>{state[e.dataset.layer]=e.checked;apply();});$('#persp').onclick=()=>fit();$('#top').onclick=()=>fit('top');$('#front').onclick=()=>fit('south');$('#reset').onclick=()=>fit();
 $('#focus').onclick=()=>{const p=d.plans.find(p=>p.id===state.id);if(state.id==='link22'||state.id==='link25'){const level=state.id==='link25'?94.5:82.8;controls.target.set(31,level+1.4,-5);camera.position.set(31,level+10,18);document.body.dataset.focus='BRIDGE';}else if(p?.focusViews){const key=p.focusViews.INTERIOR?'INTERIOR':Object.keys(p.focusViews).find(k=>!k.includes('SV1')),v=p.focusViews[key];if(v){state.ceiling=false;if(key==='INTERIOR')state.lighting=true;apply();controls.target.fromArray(v.target);camera.position.fromArray(v.position);document.body.dataset.focus=key;}else fit();}else fit();camera.lookAt(controls.target);controls.update();cadence.invalidate('focus');};
 $('#r828InteriorFocus').onclick=()=>$('#focus').click();
 $('#drawing').onclick=e=>{e.preventDefault();$('#r827PlanImage').src=e.currentTarget.href;$('#r827PlanTitle').textContent=$('#info').textContent;$('#r827PlanDialog').showModal();};$('#r827PlanClose').onclick=()=>$('#r827PlanDialog').close();document.addEventListener('keydown',e=>{if(e.key==='Escape')closePanel();});
 const cadence=createRenderCadence({updateControls:()=>controls.update(),isBlocked:()=>!!$('#r827PlanDialog').open||!!window.HAIXU_DRAWING_BATCH,minFrameInterval:0});controls.addEventListener('change',()=>cadence.invalidate('controls'));for(const event of ['click','change','load','close'])document.addEventListener(event,()=>cadence.invalidate('dom-'+event),true);
 const quality=attachAdaptiveQuality({renderer,controls,root,cadence,isAnimating:()=>controls.autoRotate});
 const qualityRow=document.createElement('label');qualityRow.innerHTML='<span>查看效果</span><select id="r829Quality" aria-label="查看效果"><option value="auto">流畅优先</option><option value="detail">细节优先</option></select>';$('#specialLayers').append(qualityRow);$('#r829Quality').onchange=e=>quality.setMode(e.target.value);
 let resizeFrame=0;new ResizeObserver(entries=>{const b=entries?.[0]?.contentRect||root.getBoundingClientRect();if(!b||b.width<=0||b.height<=0)return;renderer.setSize(b.width,b.height);camera.aspect=b.width/b.height;camera.updateProjectionMatrix();cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(()=>{if(cache.active&&!window.HAIXU_R8213_SPECIAL?.resizeFocus()&&!window.HAIXU_R8212_SPECIAL?.resizeFocus()&&!window.HAIXU_R8211_SPECIAL?.resizeFocus())fit(document.body.dataset.r827Camera||'persp');});}).observe(root);
 const api={models,state,select,apply,fit,camera,controls,renderer,scene,quality,closePanel,renderCadence:cadence,modelCache:cache,modelIndex:model=>indexes.get(model),drawStats:{frames:0,calls:0,triangles:0,lines:0,points:0}};window.HAIXU_R828_SPECIAL=api;window.HAIXU_R829_SPECIAL=api;mountR8211Special({api});mountR8212Special({api});mountR8213Special({api});mountR8214({api,select,specialist:true});
 document.querySelector('#r828InteriorUpdates h3').textContent='保留的 R8.2.8 室内更新';
 // Keep the specialist's first floor on its existing shader path. Temporary
 // furniture instancing helps the large main scene, but cold specialist views
 // measured a longer first frame from the extra instancing shader preparation.
 function frame(){requestAnimationFrame(frame);if(cadence.shouldRender()){controls.update();renderer.render(scene,camera);api.drawStats.frames++;Object.assign(api.drawStats,{calls:renderer.info.render.calls,triangles:renderer.info.render.triangles,lines:renderer.info.render.lines,points:renderer.info.render.points});}}frame();await select(state.id).catch(()=>{});
})().catch(e=>{document.body.dataset.error=String(e);const load=document.querySelector('#loading');if(load){load.hidden=false;document.querySelector('#loadText').textContent='模型初始化失败，请重新加载页面';document.querySelector('#retry').hidden=false;document.querySelector('#retry').onclick=()=>location.reload();}});
