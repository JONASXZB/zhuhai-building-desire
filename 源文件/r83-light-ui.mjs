import * as T from 'three';

// This changes renderer lighting only. It never edits the model or its materials.
export function createR83Lighting({scene,renderer,facade,invalidate=()=>{}}){
 if(!scene||!renderer)throw Error('R8.3 lighting requires the active scene and renderer');
 const lights=scene.children.filter(o=>o.isHemisphereLight||o.isDirectionalLight||o.isAmbientLight)
  .map(light=>({light,intensity:light.intensity,color:light.color.clone(),groundColor:light.groundColor?.clone()}));
 const originalBackground=scene.background?.clone?.()??scene.background;
 const clear=renderer.getClearColor(new T.Color()).clone(),alpha=renderer.getClearAlpha();
 const exposure=renderer.toneMappingExposure;
 let mode='day';
 function setMode(next){
  if(!['day','sunset','night'].includes(next))throw Error('Unknown R8.3 lighting mode');
  mode=next;
  for(const item of lights){
   const {light,intensity,color,groundColor}=item;light.color.copy(color);if(groundColor)light.groundColor.copy(groundColor);
   if(next==='day')light.intensity=intensity;
   else if(next==='sunset'){
    light.intensity=intensity*(light.isDirectionalLight?.72:.75);
    if(light.isDirectionalLight)light.color.set('#ffd7aa');
   }else{
    light.intensity=intensity*(light.isDirectionalLight?.4:light.isHemisphereLight?.46:.58);
    if(light.isDirectionalLight)light.color.set('#a9bedf');
    if(light.isHemisphereLight)light.color.set('#aec7e0');
   }
  }
  scene.background=next==='day'?originalBackground: new T.Color(next==='sunset'?'#796979':'#14263e');
  if(next==='day')renderer.setClearColor(clear,alpha);else renderer.setClearColor(next==='sunset'?'#796979':'#14263e',alpha);
  renderer.toneMappingExposure=exposure;
  facade?.setMode(next);invalidate('r83-lighting');return mode;
 }
 function dispose(){setMode('day');}
 return {setMode,dispose,get mode(){return mode;}};
}

export function mountR83Light({api,facade}){
 if(!api?.models?.whole||!api.renderer)throw Error('R8.3 main viewer is not ready');
 const scene=api.models.whole.parent,toolHost=document.querySelector('#canvas')||api.renderer.domElement.parentElement;
 const legacy=document.querySelector('#r7-light');
 if(!scene||!toolHost)throw Error('R8.3 viewer host is missing');
 const invalidate=reason=>(window.HAIXU_R828_UI?.renderCadence||api.renderCadence)?.invalidate?.(reason);
 const lighting=createR83Lighting({scene,renderer:api.renderer,facade,invalidate});
 const control=document.createElement('div');control.id='r83LightingControl';control.setAttribute('role','group');control.setAttribute('aria-label','建筑照明场景');
 const button=document.createElement('button');button.id='r83NightToggle';button.type='button';button.setAttribute('aria-pressed','false');control.append(button);
 const note=document.createElement('span');note.id='r83LightingStatus';note.setAttribute('role','status');control.append(note);toolHost.append(control);
 const style=document.createElement('style');style.textContent=`#r83LightingControl{position:absolute;z-index:8;top:14px;right:14px;display:flex;align-items:center;gap:8px;padding:5px 8px;border-radius:12px;background:#f9fbf4ed;box-shadow:0 4px 20px #102b2e35;color:#29463f;font:12px system-ui}#r83NightToggle{border:0;border-radius:8px;padding:9px 13px;background:#183c4b;color:white;cursor:pointer;font:600 13px system-ui}#r83NightToggle:focus-visible{outline:3px solid #e3aa47;outline-offset:2px}@media(max-width:700px){#r83LightingControl{top:8px;right:8px;gap:4px}#r83LightingStatus{font-size:10px}#r83NightToggle{padding:8px 10px;font-size:12px}}`;
 document.head.append(style);
 function syncView(){facade?.setView(api.state.view);invalidate('r83-view');}
 function setMode(mode){
  lighting.setMode(mode);if(legacy)legacy.value=mode;
  document.body.dataset.r83Light=mode;document.body.dataset.r7Light=mode;
  const night=mode==='night';button.textContent=night?'切换日景':'切换夜景';button.setAttribute('aria-pressed',String(night));
  note.textContent=mode==='night'?'夜景概念':mode==='sunset'?'日落概念':'日景';
  return mode;
 }
 button.onclick=()=>setMode(lighting.mode==='night'?'day':'night');
 const onLegacy=()=>setMode(legacy.value);legacy?.addEventListener('change',onLegacy);
 const observer=new MutationObserver(syncView);observer.observe(document.body,{attributes:true,attributeFilter:['data-view']});
 syncView();setMode('day');document.body.dataset.r83LightingReady='true';
 const ui={setMode,syncView,lighting,dispose(){observer.disconnect();legacy?.removeEventListener('change',onLegacy);lighting.dispose();control.remove();style.remove();}};
 window.HAIXU_R83_LIGHT=ui;return ui;
}
