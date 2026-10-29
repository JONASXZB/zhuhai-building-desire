// Direction B, path 1: a reversible daytime visual candidate. The source
// building and the earlier night-light presentation are left untouched.
export function mountR83DaytimeFacade({api,facade}){
 if(!api?.models?.whole||!facade?.setDaytimeEnabled)throw Error('R8.3 daytime facade requires the active viewer');
 const host=document.querySelector('#canvas')||api.renderer.domElement.parentElement;
 if(!host)throw Error('R8.3 daytime facade host is missing');
 const control=document.createElement('div');control.id='r83DaytimeFacadeControl';
 control.setAttribute('role','group');control.setAttribute('aria-label','方向 B 白天曲线次表皮概念');
 const button=document.createElement('button');button.type='button';button.id='r83DaytimeFacadeToggle';
 const note=document.createElement('span');note.textContent='方向 B 路径 1 · 仅视觉候选';
 control.append(button,note);host.append(control);
 const style=document.createElement('style');style.textContent=`#r83DaytimeFacadeControl{position:absolute;z-index:8;top:70px;right:14px;display:flex;align-items:center;gap:8px;padding:5px 8px;border-radius:12px;background:#f9fbf4ed;box-shadow:0 4px 20px #102b2e35;color:#29463f;font:12px system-ui}#r83DaytimeFacadeToggle{border:0;border-radius:8px;padding:9px 13px;background:#1d5960;color:white;cursor:pointer;font:600 13px system-ui}#r83DaytimeFacadeToggle:focus-visible{outline:3px solid #e3aa47;outline-offset:2px}@media(max-width:700px){#r83DaytimeFacadeControl{top:58px;right:8px;gap:4px}#r83DaytimeFacadeControl span{font-size:10px}#r83DaytimeFacadeToggle{padding:8px 10px;font-size:12px}}`;
 style.textContent += '#r83DaytimeFacadeControl[hidden]{display:none}';
 document.head.append(style);
 const invalidate=reason=>(window.HAIXU_R828_UI?.renderCadence||api.renderCadence)?.invalidate?.(reason);
 function sync(){
  const active=['whole','a1whole','a2whole'].includes(api.state.view)&&facade.mode==='day';
  control.hidden=!active;
  button.textContent=facade.daytimeEnabled?'隐藏曲线表皮':'显示曲线表皮';
  button.setAttribute('aria-pressed',String(facade.daytimeEnabled));
  document.body.dataset.r83DaytimeFacade=active&&facade.daytimeEnabled?'visible':'hidden';
 }
 button.onclick=()=>{facade.setDaytimeEnabled(!facade.daytimeEnabled);sync();invalidate('r83-daytime-facade');};
 const observer=new MutationObserver(sync);
 observer.observe(document.body,{attributes:true,attributeFilter:['data-view','data-r83-light']});
 sync();
 const ui={control,button,sync,dispose(){observer.disconnect();control.remove();style.remove();}};
 window.HAIXU_R83_DAY_FACADE=ui;return ui;
}
