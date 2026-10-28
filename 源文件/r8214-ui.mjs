export function mountR8214({api,select,specialist=false}){
 const data=window.R8214_DATA;if(!data)return;
 const unassessed=new Set(['a2f22','a2f23','a2f24']);
 const existing=document.getElementById('r8214Panel');if(existing)return;
 const host=document.querySelector(specialist?'aside':'#r827NavigationPanel')||document.querySelector('aside')||document.body;
 const panel=document.createElement('section');panel.id='r8214Panel';panel.className='r828-interior-updates';panel.setAttribute('aria-label','R8.2.14 餐厅与工程协调');
 const heading=document.createElement('h3');heading.textContent='R8.2.14 · 员工餐厅与工程协调';panel.append(heading);
 const summary=document.createElement('p');summary.textContent='4F餐厅48→120席。五批座位可容纳498个总部岗位；厨房、电梯和后勤运营仍待验证。';panel.append(summary);
 const button=document.createElement('button');button.id='r8214DiningFocus';button.className='r827-button';button.textContent='查看4F新餐厅';panel.append(button);
 const plan=document.createElement('a');plan.id='r8214DiningPlan';plan.href='/drawings/R8214/a2f4.svg';plan.textContent='120席米制平面 ↗';plan.target='_blank';plan.rel='noopener';panel.append(plan);
 const report=document.createElement('a');report.id='r8214Coordination';report.href=location.protocol==='file:'?new URL((location.pathname.includes('/专项查看器/')?'../':'./')+'工程协调记录.html',location.href).href:'/coordination-r8214.html';report.textContent='问题、运营方案与专业待办 ↗';report.target='_blank';report.rel='noopener';panel.append(report);
 const planReview=document.createElement('a');planReview.id='r8214PlanReview';planReview.href=location.protocol==='file:'?new URL((location.pathname.includes('/专项查看器/')?'../':'./')+'a2-22-24-review-r83.html',location.href).href:'/a2-22-24-review-r83.html';planReview.textContent='A2 22—24F 补图核对 ↗';planReview.target='_blank';planReview.rel='noopener';panel.append(planReview);
 const scope=document.createElement('p');scope.textContent='SV1保持撤回；22—24F缺完整平面；桥廊结构、全楼消防及无障碍尚未确认。';panel.append(scope);host.prepend(panel);
 const warning=document.createElement('p');warning.id='r8214MissingPlanWarning';warning.hidden=true;warning.setAttribute('role','status');document.querySelector(specialist?'#canvas':'#stage')?.append(warning);
 const style=document.createElement('style');style.textContent='#r8214Panel{padding:12px;margin:12px 0;background:#eef3eb;border:1px solid #c3d2c0;border-radius:10px;color:#294137}#r8214Panel h3{font-size:15px}#r8214Panel p{font-size:12px;line-height:1.7}#r8214Panel a{display:block;margin:10px 0;font-size:13px}#r8214MissingPlanWarning:not([hidden]){display:block;position:absolute;z-index:8;top:64px;left:14px;max-width:min(390px,calc(100% - 28px));margin:0;padding:10px 12px;border-left:4px solid #b76a13;border-radius:7px;background:#fff1d9f5;color:#694008;font-size:12px;line-height:1.45;box-shadow:0 4px 16px #2c2a1629}';document.head.append(style);
 button.onclick=async()=>{await select('a2f4');if(!specialist)document.getElementById('r827Top')?.click();};
 for(const v of api.VIEWS||[]){if(v.id==='a2f4'){v.cn='A2 4F 员工餐厅 · 120席';v.sub='R8.2.14 · 30张四人桌 / 厨房及原配套保留';v.desc='在四个既有餐饮区调整真实桌椅至120席。按五批预约的座位容量改善，厨房、电梯及后勤仍需验证。';v.note='1.2m局部通道与0.5m拉椅检查不代表全楼消防或无障碍认证。';}else if(unassessed.has(v.id)){v.cn=`A2 ${v.id.slice(3)}F · 完整平面待补`;v.sub='现有3D模型可查看；完整活动平面和逐层核对未完成';v.desc='墙体、核心筒和家具仅为当前模型示意。缺少可核对的分区、柱、门、路线、面积与设计峰值人数。';v.note='UNASSESSED：未完成消防疏散、无障碍和机电核验。';}else if(['whole','a1whole','a2whole'].includes(v.id)){v.sub='R8.2.14 · 4F餐厅扩容与工程协调';v.note='120席餐厅；全楼工程问题仍有专业待办。SV1撤回，22—24F未覆盖。';}}
 function syncPlanWarning(){const id=specialist?api.state.id:api.state.view;warning.hidden=!unassessed.has(id);if(!warning.hidden)warning.textContent=`A2 ${id.slice(3)}F：现有3D模型仅作示意，完整活动平面、消防疏散和无障碍仍未核验。`;}
 new MutationObserver(syncPlanWarning).observe(document.body,{attributes:true,attributeFilter:specialist?['data-floor']:['data-view']});syncPlanWarning();
 window[specialist?'HAIXU_R8214_SPECIAL':'HAIXU_R8214_UI']={data,focusDining:button.onclick,syncPlanWarning};document.body.dataset.r8214Ready='true';
}
