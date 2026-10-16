import {configureR827,mountR827} from './r827-ui.mjs';
import {interiorSummary,fillInteriorUpdates,applyR828Lighting} from './r828-interior-display.mjs';
export {interiorSummary,fillInteriorUpdates,applyR828Lighting} from './r828-interior-display.mjs';

export const R828_NOTE='待结构/消防/电梯专业确认';
export const R828_SPECIAL='/special/海序_R8.2.8_办公室内环境_专项查看器.html';
const $=s=>document.querySelector(s);

// Preserve the proven R827 shell, navigation and rendering controller. The
// temporary compatibility payload exists only during its synchronous mounting;
// current pages keep R827_DATA disabled and identify their real R828 source.
function withShellData(data,fn){const previous=window.R827_DATA;window.R827_DATA=data;try{return fn();}finally{window.R827_DATA=previous;}}

export function configureR828({api,label}){
 const d=window.R828_DATA;if(!d)return;
 withShellData(d,()=>configureR827({api,label}));
 for(const p of d.plans){const id=p.viewId||p.id,v=api.VIEWS.find(v=>v.id===id);if(!v)continue;const summary=interiorSummary(p);
  if(summary.updated){v.cn=`${p.tower} ${p.floor}F ${p.designTheme||p.name[0]}`;v.sub=(p.interiorTheme||'办公家具、照明与配套深化')+' · '+summary.text;v.desc=p.name[0]+'。本版深化既有功能单元的家具、灯具和配套细节；固定工位、结构和既有通道保持原布局。';v.note=R828_NOTE+'；完整消防、无障碍、照度、声学及安装条件待专业复核。';}
 }
 for(const id of ['whole','a1whole','a2whole']){const v=api.VIEWS.find(v=>v.id===id);if(v){v.sub='R8.2.8 · 双塔办公家具、照明与配套深化';v.note=R828_NOTE+'；SV1货梯方案保持撤回，桥廊不计为必要疏散出口。';}}
}

export function mountR828({api,select,apply}){
 const d=window.R828_DATA;if(!d)return;
 api.state.lighting=true;
 withShellData(d,()=>mountR827({api,select,apply}));
 const base=window.HAIXU_R827_UI,planFor=()=>d.plans.find(p=>(p.viewId||p.id)===api.state.view);
 document.body.dataset.r828Shell='true';
 const style=document.createElement('style');style.textContent='.r828-interior-updates{margin:14px 0;padding:13px;border:1px solid #cbd8cb;border-radius:10px;background:#eff4e9}.r828-interior-updates h3{margin:0 0 8px;font-size:13px}.r828-interior-updates p,.r828-interior-updates li{font-size:12px;line-height:1.7;color:#526c5e}.r828-interior-updates ul{padding-left:18px;margin:8px 0}.r828-lighting-control{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px;background:#edf3e7;border-radius:9px;margin:8px 0}.r828-lighting-control input{accent-color:#315b4d;width:17px;height:17px}';document.head.append(style);
 const section=document.createElement('section');section.id='r828InteriorUpdates';section.className='r828-interior-updates';section.innerHTML='<h3>本版室内更新</h3><p id="r828InteriorSummary" data-interior-summary></p><ul id="r828InteriorList" data-interior-list></ul><button id="r828InteriorFocus" class="r827-button">近看本版更新</button>';
 $('#r827Professional').before(section);
 const light=document.createElement('label');light.className='r828-lighting-control';light.innerHTML='<span>灯具与工作照明</span><input id="r828Lighting" type="checkbox" checked>';
 $('#viewControls').prepend(light);
 function setLighting(on){api.state.lighting=on;const old=$('#lighting');if(old){old.checked=on;old.dispatchEvent(new Event('change',{bubbles:true}));}const native=$('[data-r7="lighting"]');if(native)native.checked=on;$('#r828Lighting').checked=on;apply();applyR828Lighting({api});base.renderCadence.invalidate('interior-lighting');}
 $('#r828Lighting').onchange=e=>setLighting(e.target.checked);
 function focusInterior(){const p=planFor(),view=p?.focusViews?.INTERIOR;if(!view)return;api.state.ceiling=false;$('#ceiling').checked=false;$('#ceiling').dispatchEvent(new Event('change',{bubbles:true}));setLighting(true);api.controls.target.fromArray(view.target);api.camera.position.fromArray(view.position);api.camera.lookAt(api.controls.target);api.controls.update();api.camera.updateMatrixWorld(true);document.body.dataset.r828Focus='INTERIOR';base.renderCadence.invalidate('interior-focus');}
 $('#r828InteriorFocus').onclick=focusInterior;
 function enhance(){const p=planFor(),summary=fillInteriorUpdates(section,p);$('#r828InteriorFocus').hidden=!p?.focusViews?.INTERIOR;section.hidden=!p;$('#r828Lighting').checked=!!api.state.lighting;
  // R827's A1 list inserts its overview before sorting; de-duplicate its one
  // repeated option without changing the stable control or selected value.
  const seen=new Set();for(const option of [...$('#r827Floor').options]){if(seen.has(option.value))option.remove();else seen.add(option.value);}
  const id=api.state.view,href=R828_SPECIAL+'#'+(p?.id||(['link22','link25','p0overview'].includes(id)?id:'p0overview'));
  $('#r827Special').href=href;$('#r827Special').textContent='打开办公室内环境专项查看器 ↗';$('#detail').href=href;$('#detail').textContent='打开本版室内与楼层专项查看器';
  $('#r827Withdrawal').textContent='SV1货梯方案保持撤回。本版更新双塔办公家具、照明与配套；贯通服务梯与日常后勤闭环仍待另提方案。';
  if(summary.updated)$('#r827CurrentPurpose').textContent=(p.interiorTheme||'办公家具、照明与配套深化')+' · '+summary.text;
 }
 function sync(){base.sync();enhance();}
 const openPlan=()=>{if(api.state.view!=='p0overview')return base.openPlan();$('#r827PlanTitle').textContent='R8.2.8 · 桥廊结构总览';$('#r827PlanImage').src='/drawings/R828/p0-overview.svg';$('#r827PlanDialog').showModal();document.body.dataset.r827Drawing=api.state.view;};
 $('#r827Plan').onclick=openPlan;$('#r827InfoPlan').onclick=openPlan;
 new MutationObserver(enhance).observe(document.body,{attributes:true,attributeFilter:['data-view','data-lighting']});
 document.addEventListener('change',e=>{if(e.target.id==='lighting'||e.target.dataset.r7==='lighting')$('#r828Lighting').checked=!!api.state.lighting;});
 setLighting(true);enhance();window.HAIXU_R828_UI={...base,sync,openPlan,focusInterior};window.HAIXU_R828=d;document.body.dataset.r828Ready='true';
}
