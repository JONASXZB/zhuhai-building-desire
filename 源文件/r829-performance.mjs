// Pixel count changes only while moving. All geometry/lights remain present;
// resting restores the original resolution and invalidates one crisp frame.
export function attachAdaptiveQuality({renderer,controls,root,cadence,isAnimating=()=>false,now=()=>performance.now(),schedule=(fn,ms)=>setTimeout(fn,ms),cancel=id=>clearTimeout(id)}){
 const base=renderer.getPixelRatio(),original=renderer.render,stats={mode:'auto',baseRatio:base,currentRatio:base,recommendedRatio:Math.min(base,1),interacting:false,frames:0,slowFrames:0,lastRenderMs:0,maxRenderMs:0,ratioChanges:0,restores:0};
 let timer=null,lastFrameStart=null,automatic=false,disposed=false;
 function ratio(value){value=Math.max(Math.min(base,1),Math.min(base,value));if(Math.abs(renderer.getPixelRatio()-value)<.01)return;renderer.setPixelRatio(value);stats.currentRatio=value;stats.ratioChanges++;cadence?.invalidate('view-quality');}
 function restoreQuality(){if(timer!==null)cancel(timer);timer=null;stats.interacting=false;automatic=false;stats.slowFrames=0;ratio(base);stats.restores++;cadence?.invalidate('detail-restored');}
 function beginInteraction(){if(timer!==null)cancel(timer);timer=null;stats.interacting=true;stats.slowFrames=0;lastFrameStart=null;if(stats.mode==='auto')ratio(Math.min(renderer.getPixelRatio(),stats.recommendedRatio));}
 function endInteraction(){if(timer!==null)cancel(timer);const settle=()=>{if(isAnimating()){timer=schedule(settle,350);return;}restoreQuality();};timer=schedule(settle,350);}
 function setMode(mode){if(!['auto','detail'].includes(mode))throw Error('Unknown view quality '+mode);stats.mode=mode;if(mode==='detail')ratio(base);else if(stats.interacting)ratio(stats.recommendedRatio);cadence?.invalidate('quality-mode');}
 const wrapped=function(scene,camera){
  const animating=!!isAnimating();if(animating&&!automatic){automatic=true;beginInteraction();endInteraction();}else if(!animating&&automatic){automatic=false;endInteraction();}
  const t=now(),gap=lastFrameStart===null?0:t-lastFrameStart;lastFrameStart=t;const result=original.call(this,scene,camera),elapsed=now()-t;stats.frames++;stats.lastRenderMs=elapsed;stats.frameIntervalMs=gap;stats.maxRenderMs=Math.max(stats.maxRenderMs,elapsed);
  // Cap high-density interactive drawing at one pixel per CSS pixel. Lowering
  // it repeatedly on ordinary displays measured extra buffer-allocation stalls
  // without a stable frame-rate benefit. A gesture always stays at one ratio.
  if(stats.interacting&&Math.max(elapsed,gap)>32)stats.slowFrames++;
  return result;
 };
 renderer.render=wrapped;controls?.addEventListener('start',beginInteraction);controls?.addEventListener('end',endInteraction);
 const visible=()=>{if(!globalThis.document?.hidden)restoreQuality();};globalThis.document?.addEventListener('visibilitychange',visible);
 return{stats,setMode,beginInteraction,endInteraction,restoreQuality,dispose(){if(disposed)return;disposed=true;if(timer!==null)cancel(timer);if(renderer.render===wrapped)renderer.render=original;controls?.removeEventListener('start',beginInteraction);controls?.removeEventListener('end',endInteraction);globalThis.document?.removeEventListener('visibilitychange',visible);ratio(base);}};
}

export function createSceneModelScope({models,scene,cache}){
 const stats={syncs:0,detached:0,attached:0,activeRoots:0,cachedRoots:0};
 // Scene and detached cache have the same coordinate system. Never flatten
// geometry or dispose cached resources; doors/layers remain mutable on revisit.
 function sync(){
  stats.syncs++;cache.matrix.copy(scene.matrixWorld);cache.matrixWorld.copy(scene.matrixWorld);cache.matrixAutoUpdate=false;
  for(const model of new Set(Object.values(models))){
   if(model.visible&&model.parent===cache){scene.add(model);stats.attached++;}
   else if(!model.visible&&model.parent===scene){cache.add(model);stats.detached++;}
  }
  stats.activeRoots=[...new Set(Object.values(models))].filter(m=>m.parent===scene).length;stats.cachedRoots=cache.children.length;
 }
 return{cache,stats,sync,restore(){for(const model of [...cache.children])scene.add(model);}};
}

export function createLightingIndex(){
 const cache=new WeakMap(),stats={indexedModels:0,indexedNodes:0,appliedRoots:0};
 function apply(model,on){if(!model)return;let roots=cache.get(model);if(!roots){roots=[];model.traverse(o=>{stats.indexedNodes++;if(o.userData.r828&&o.userData.role==='interiorLighting')roots.push(o);});cache.set(model,roots);stats.indexedModels++;}for(const root of roots){root.visible=!!on;stats.appliedRoots++;}}
 return{apply,stats};
}
