import {officeOverlays} from './r823-ui.mjs';
(async()=>{
 window.R81_SPECIAL=window.R824_DATA;await import('./r81-special-viewer.mjs');let active='';
 function update(){const a=window.HAIXU_R81_SPECIAL;if(!a||document.body.dataset.ready!=='true')return;window.HAIXU_R824_SPECIAL=a;const p=window.R824_DATA.plans.find(p=>p.id===a.state.id);if(p.coreSource){const c=a.models[p.id].getObjectByName(p.coreSource);if(c)c.userData.category='core';}officeOverlays(a.models[p.id],p);a.apply();
  const s=document.querySelector('#focus'),names={NEW_AMENITY:'本层新增设施',W1:'团队工作岛',RETREAT:'两人工作舱',CREATIVE:'阅读与创意',MEET:'视频会议',FOCUS:'安静专注',PROJECT:'项目讨论',WORKSTATION:'家具细节',BOARD:'董事会',CEO:'CEO办公室',DIRECTORS:'主管办公室',RECEPTION:'秘书接待'};
  s.innerHTML='<option value="">空间近看</option>'+Object.keys(p.focusViews||{}).map(k=>`<option value="${k}">${names[k]||k}</option>`).join('');
  s.onchange=e=>{const v=p.focusViews[e.target.value];if(!v)return;a.state.ceiling=false;a.state.lighting=false;document.querySelector('[data-layer=ceiling]').checked=false;a.apply();a.controls.target.fromArray(v.target);a.camera.position.fromArray(v.position);a.camera.lookAt(a.controls.target);a.controls.update();document.body.dataset.focus=e.target.value;};
  if(p.id==='a2f20')document.querySelector('#info').textContent='futureAI高级管理层 · 1342㎡ · +75.00m · 8间高管办公室 / 10固定岗位 / 董事会16席 / 策略会议12席';
  let detail=document.querySelector('#r824Plan');if(!detail){detail=document.createElement('a');detail.id='r824Plan';detail.target='_blank';document.querySelector('#info').after(detail);}detail.href=p.drawingUrl||'/drawings/R824/'+p.id+'.svg';detail.textContent='查看更新平面 / FLOOR PLAN';document.body.dataset.r824Ready='true';
 }
 new MutationObserver(()=>{const id=document.body.dataset.floor;if(active!==id&&document.body.dataset.ready==='true'){active=id;update();}}).observe(document.body,{attributes:true,attributeFilter:['data-ready','data-floor']});update();
})().catch(e=>{document.body.dataset.error=String(e)});
