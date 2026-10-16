// A frame is admitted only after a real change or during an active animation.
// OrbitControls.update is cheap and can finish damping while drawing is idle.
export function createRenderCadence({updateControls,isAnimating=()=>false,isBlocked=()=>false,minFrameInterval=0,now=()=>globalThis.performance?.now?.()??Date.now()}={}){
 let dirty=true,lastRendered=-Infinity;
 const stats={rendered:0,skipped:0,updates:0,invalidations:0,lastReason:'initial'};
 function invalidate(reason='change'){dirty=true;stats.invalidations++;stats.lastReason=reason;}
 function shouldRender(timestamp=now()){
  if(isBlocked()){stats.skipped++;return false;}
  if(!dirty&&updateControls){stats.updates++;if(updateControls()===true)invalidate('controls-update');}
  const animated=!!isAnimating();
  if(!dirty&&!animated){stats.skipped++;return false;}
  if(Number.isFinite(timestamp)&&timestamp-lastRendered<minFrameInterval){stats.skipped++;return false;}
  dirty=false;lastRendered=timestamp;stats.rendered++;return true;
 }
 function setMinFrameInterval(value){if(!Number.isFinite(value)||value<0)throw Error('Invalid render interval');minFrameInterval=value;invalidate('frame-policy');}
 return{invalidate,shouldRender,stats,setMinFrameInterval,get dirty(){return dirty;}};
}

export function mountRenderCadence({api,root,dialog}){
 const stateSignature=()=>JSON.stringify(Object.entries(api.state).filter(([,v])=>v===null||['boolean','number','string'].includes(typeof v)));
 const liftTick=()=>{const value=Number(window.LIFT611?.clock);return Number.isFinite(value)?Math.floor(value):null;};
 let previousState=stateSignature(),previousLiftTick=liftTick();
 const cadence=createRenderCadence({
  updateControls:()=>{
   // Legacy APIs can set layer state and call apply without a DOM event.
   // Poll only their small scalar state, never the large model subtree.
   const state=stateSignature(),tick=liftTick();
   if(state!==previousState){previousState=state;cadence.invalidate('api-state');}
   // Lift611 refreshes its 3D signs at integer simulation ticks even when
   // mode/call-count attributes stay identical; a stopped clock stays idle.
   if(tick!==previousLiftTick){previousLiftTick=tick;cadence.invalidate('lift-animation');}
   return api.controls.update();
  },
  isAnimating:()=>!!api.state.rotate&&!api.state.paused,
  isBlocked:()=>!!dialog?.open||!!window.HAIXU_DRAWINGS?.dialog?.open||!!window.HAIXU_DRAWING_BATCH,
  minFrameInterval:40,
 });
 const invalidate=reason=>cadence.invalidate(reason);
 for(const name of ['start','change','end'])api.controls.addEventListener(name,()=>invalidate('controls-'+name));
 for(const name of ['click','change','input','toggle','close','load'])document.addEventListener(name,()=>invalidate('dom-'+name),true);
 for(const name of ['pointerdown','pointerup','wheel','touchstart','touchend'])root.addEventListener(name,()=>invalidate('canvas-'+name),{passive:true});
 window.addEventListener('resize',()=>invalidate('window-resize'));
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)invalidate('visible');});
 // Never observe label style mutations or same-value attribute writes.
 const attributes=[
  'data-view','data-ready','data-r7-ready','data-r827-ready','data-ceiling','data-lighting','data-chandeliers','data-r7-doors','data-r7-light','data-cut-elevation','data-lift-mode','data-lift-calls','data-lift-suspended','data-lift-assigned','data-lift-flow','data-parking-layers','data-parking-found','data-ground-a-routes','data-core-level','data-podium610-mode','data-r6-layers',
 ],previousAttributes=new Map(attributes.map(name=>[name,document.body.getAttribute(name)]));
 new MutationObserver(records=>{let changed=false;for(const record of records){const name=record.attributeName,value=document.body.getAttribute(name);if(previousAttributes.get(name)!==value){previousAttributes.set(name,value);changed=true;}}if(changed)invalidate('model-state');}).observe(document.body,{attributes:true,attributeFilter:attributes});
 return cadence;
}
