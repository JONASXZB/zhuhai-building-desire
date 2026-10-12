import {officeOverlays} from './r823-ui.mjs';
export function configureR824({api,label}){
 const d=window.R824_DATA;if(!d)return;
 for(const p of d.plans){const v=api.VIEWS.find(v=>v.id===p.viewId),g=api.models[p.viewId];if(!v||!g)throw Error('Office view unavailable '+p.viewId);
  const old=g.getObjectByName('R823_OFFICE_REVIEW');old?.parent.remove(old);officeOverlays(g,p);
  v.cn=`${p.tower} ${p.floor}F ${p.id==='a2f20'?p.name[0]:p.designTheme}`;v.en=p.id==='a2f20'?p.name[1]:'Distinct workplace / '+p.name[1];
  v.sub=p.id==='a2f20'?'8间高管办公室 · CEO / CTO · 16席董事会 · 10个固定岗位':`${p.newFeatureCount}组新增实用设施 · ${p.teamLayoutChanges.length}组团队重排 · ${p.designTheme}`;
  v.desc='本层独立的家具与配套布局；保留塔楼、核心筒、外围幕墙与公共交通。'+(p.id==='a2f20'?'总部高管及经核验的受邀访客；西侧独立内部走廊通达六间主管办公室，另设CEO、CTO与董事会议室。':'不同的团队排列、阅读、协作、茶水、储物和休息组合。');
  if(p.id==='a2f20')v.stats=[['高管办公室','8间'],['董事会席位','16席'],['高管与秘书固定岗位','10']];
  v.note='家具与门洞进行概念几何检查；完整疏散、无障碍、声学、照度、新风及设备安装仍待专项复核。';api.LABELS[p.viewId]=p.labels.map(l=>label(l.cn,l.en,l.at));
 }
 for(const id of['whole','a1whole','a2whole']){const v=api.VIEWS.find(v=>v.id===id);if(v)v.sub='R8.2.4 · 32层不同办公布局 · A2 20F高级管理层';}
}
export function mountR824({api}){
 if(!window.R824_DATA)return;const prior=document.querySelector('#r823Office');if(prior)prior.style.display='none';
 const panel=document.createElement('details');panel.id='r824Workplace';panel.open=true;panel.innerHTML='<summary>分层办公 / DISTINCT WORKPLACES</summary><p id="r824Program"></p><select id="r824Focus"></select><p id="r824Capacity"></p><a id="r824Drawing" target="_blank">查看本层更新平面 / FLOOR PLAN</a>';
 document.querySelector('#viewDetails').prepend(panel);
 const dialog=document.createElement('dialog');dialog.id='r824PlanDialog';dialog.style.cssText='width:min(1100px,92vw);max-height:90vh;border:1px solid #b8cec5;border-radius:12px;background:#fafbf6;padding:18px';dialog.innerHTML='<button id="r824PlanClose" style="float:right">关闭 / Close</button><p id="r824PlanTitle"></p><img id="r824PlanImage" alt="本层米制家具平面 / Metric furniture plan" style="display:block;width:100%;height:auto">';document.body.append(dialog);document.querySelector('#r824PlanClose').onclick=()=>dialog.close();
 function showPlan(p){document.querySelector('#r824PlanTitle').textContent=p.tower+' '+p.floor+'F · '+p.designTheme;document.querySelector('#r824PlanImage').src=p.drawingUrl;dialog.showModal();}
 document.addEventListener('click',e=>{const button=e.target.closest('button');if(button?.textContent.trim()!=='图纸')return;const p=window.R824_DATA.plans.find(p=>p.viewId===api.state.view);if(p){e.preventDefault();e.stopImmediatePropagation();showPlan(p);}},true);
 document.querySelector('#r824Drawing').onclick=e=>{const p=window.R824_DATA.plans.find(p=>p.viewId===api.state.view);if(p){e.preventDefault();showPlan(p);}};
 const names={NEW_AMENITY:'本层新增设施',W1:'团队工作岛',RETREAT:'两人工作舱',CREATIVE:'阅读与创意',MEET:'视频会议',FOCUS:'安静专注',WORKSTATION:'家具细节',BOARD:'董事会议室',CEO:'CEO办公室',DIRECTORS:'主管办公室',RECEPTION:'秘书与核验'};
 function update(){const p=window.R824_DATA.plans.find(p=>p.viewId===api.state.view);panel.hidden=!p;if(!p)return;
  document.querySelector('#r824Program').textContent=p.designTheme+' · '+p.area.toFixed(0)+'㎡';document.querySelector('#r824Capacity').textContent=p.id==='a2f20'?'8间高管办公室 / 10固定岗位 / 董事会16席 / 策略会议12席':'固定编制保留；新增休息与协作座位单独分类。';
  document.querySelector('#r824Focus').innerHTML='<option value="">空间近看</option>'+Object.keys(p.focusViews||{}).map(k=>`<option value="${k}">${names[k]||k}</option>`).join('');
  document.querySelector('#r824Drawing').href=p.drawingUrl||'/drawings/R824/'+p.id+'.svg';const a=document.querySelector('#detail');a.hidden=false;a.style.display='';a.href='/special/海序_R8.2.4_分层办公与高管层_专项查看器.html#'+p.id;a.textContent='打开本层办公专项查看器';
 }
 document.querySelector('#r824Focus').onchange=e=>{const p=window.R824_DATA.plans.find(p=>p.viewId===api.state.view),v=p.focusViews[e.target.value];if(!v)return;api.state.ceiling=false;api.state.lighting=false;window.HAIXU_R7?.apply();api.controls.target.fromArray(v.target);api.camera.position.fromArray(v.position);api.camera.lookAt(api.controls.target);api.controls.update();document.body.dataset.r824Focus=e.target.value;};
 new MutationObserver(update).observe(document.body,{attributes:true,attributeFilter:['data-view']});window.HAIXU_R824=window.R824_DATA;document.body.dataset.r824Ready='true';update();
}
