import * as T from 'three';
import shellCSS from './r827-viewer-shell.css';
import {mountRenderCadence} from './r827-render-cadence.mjs';

export const R827_NOTE='待结构/消防/电梯专业确认';
export const R827_SPECIAL='/special/海序_R8.2.7_桥廊与楼层_专项查看器.html';
const $=s=>document.querySelector(s);
const floorText=f=>f<0?'B'+Math.abs(f):f+'F';
const source=(whole,name)=>whole.getObjectByName(name)||whole.getObjectByName(T.PropertyBinding.sanitizeNodeName(name));
function copyWorld(src){src.updateWorldMatrix(true,true);const g=src.clone(true);g.matrixAutoUpdate=false;g.matrix.copy(src.matrixWorld);return g;}

export function configureR827({api,label}){
 const d=window.R827_DATA;if(!d)return;
 const scene=api.models.whole.parent;
 for(const p of d.plans){
  const id=p.viewId||p.id,v=api.VIEWS.find(v=>v.id===id),src=source(api.models.whole,p.rootName);if(!v||!src||id.startsWith('link'))continue;
  const g=new T.Group();g.name='R827_'+p.id;g.userData.r7Twin=true;g.add(copyWorld(src));
  if(p.coreSource){const core=source(api.models.whole,p.coreSource);if(core)g.add(copyWorld(core));}
  g.visible=false;api.models[id]?.parent?.remove(api.models[id]);api.models[id]=g;scene.add(g);
  v.cn=(p.tower||'A2')+' '+floorText(p.floor)+' '+p.name[0];v.en=p.name[1]||'';
  v.sub=p.designTheme||p.name[0];v.desc=p.name[0]+'。查看保留的楼层布局、家具与公共交通。';
  v.note=R827_NOTE+'；货梯方案已撤回，本版不提供可运营服务梯。';
  if(p.labels?.length)api.LABELS[id]=p.labels.map(l=>label(l.cn,l.en,l.at));
 }
 for(const b of d.bridge.bridges||[]){
  const model=api.models['link'+b.floor],src=source(api.models.whole,b.rootName);
  if(model&&src&&!source(model,b.rootName))model.add(copyWorld(src));
  const v=api.VIEWS.find(v=>v.id==='link'+b.floor);if(v){v.cn=b.floor+'F 双塔桥廊';v.sub='方案A · 2.4m通行带 · 两端滑动支座';v.note=R827_NOTE+'；桥廊不计为必要疏散出口。';}
 }
 const overview=new T.Group();overview.name='R827_BRIDGE_OVERVIEW';overview.userData.r7Twin=true;
 for(const name of d.overviewRootNames||[]){const src=source(api.models.whole,name);if(src)overview.add(copyWorld(src));}
 overview.visible=false;scene.add(overview);api.models.p0overview=overview;
 api.VIEWS.push({id:'p0overview',group:'桥廊',cn:'桥廊结构总览',en:'22F / 25F SCHEME A',sub:'22F与25F · 桁架、支座及伸缩缝',desc:'两处桥廊方案A概念表达；可切换至22F或25F查看两塔接入。',stats:[['桥廊跨距','约30m'],['通行带','2.4m'],['必要疏散出口','不计入']],legend:[['#ad8760','桥廊与滑动支座']],note:R827_NOTE+'；桥廊不计为必要疏散出口。'});
 api.LABELS.p0overview=[];
 for(const id of ['whole','a1whole','a2whole']){const v=api.VIEWS.find(v=>v.id===id);if(v){v.sub='双塔与保留的楼层布局 · R8.2.7';v.note=R827_NOTE+'；货梯方案已撤回；桥廊不计为必要疏散出口。';}}
}

export function mountR827({api,select,apply}){
 const d=window.R827_DATA;if(!d)return;
 document.body.dataset.r827Shell='true';const style=document.createElement('style');style.textContent=shellCSS;document.head.append(style);
 const head=document.createElement('div');head.className='r827-header-actions';head.innerHTML='<button id="r827Navigation" class="r827-button" aria-expanded="false" aria-controls="r827NavigationPanel">导航</button><button id="r827Layers" class="r827-button" aria-expanded="false" aria-controls="r827InformationPanel">图层</button><button id="r827Info" class="r827-button" aria-expanded="false" aria-controls="r827InformationPanel">详情</button>';$('header').append(head);
 const bar=document.createElement('section');bar.className='r827-commandbar';bar.setAttribute('aria-label','当前视图与楼层选择');bar.innerHTML='<div class="r827-context" aria-live="polite"><small id="r827Breadcrumb">海序 · 双塔建筑</small><strong id="r827CurrentTitle">双塔整栋总览</strong><p id="r827CurrentPurpose">选择塔楼和楼层，查看空间布局。</p></div><div class="r827-selectors"><label><span>查看范围</span><select id="r827Tower" aria-label="选择塔楼或桥廊"><option value="overview">建筑总览</option><option value="a1">A1 原塔</option><option value="a2">A2 未来折帆</option><option value="bridges">双塔桥廊</option></select></label><label><span>楼层与用途</span><select id="r827Floor" aria-label="选择楼层与用途"></select></label></div>';
 $('.layout').before(bar);
 const tools=document.createElement('div');tools.className='r827-view-tools';tools.setAttribute('aria-label','查看模型');tools.innerHTML='<button id="r827Perspective" class="r827-button" aria-pressed="true">立体</button><button id="r827Top" class="r827-button" aria-pressed="false">俯视</button><button id="r827Front" class="r827-button" aria-pressed="false">正面</button><i class="r827-divider"></i><button id="r827Reset" class="r827-button">复位</button><button id="r827Plan" class="r827-button">平面图</button>';
 $('#stage').append(tools);const hint=document.createElement('span');hint.className='r827-hint';hint.textContent='拖动旋转 · 滚轮或双指缩放';$('#stage').append(hint);
 const left=$('.side.left'),right=$('.side.right');left.id='r827NavigationPanel';right.id='r827InformationPanel';
 function panelHeading(panel,title,closeId){const h=document.createElement('div');h.className='r827-panel-heading';h.innerHTML='<h2>'+title+'</h2><button id="'+closeId+'" class="r827-button" aria-label="关闭'+title+'">×</button>';panel.prepend(h);return $('#'+closeId);}
 panelHeading(left,'楼层导航','r827NavigationClose').onclick=closePanels;panelHeading(right,'空间与图层','r827InfoClose').onclick=closePanels;
 left.querySelectorAll(':scope>h2,:scope>.eyebrow').forEach(e=>e.hidden=true);
 const oldDetails=$('#viewDetails'),advanced=document.createElement('details');advanced.className='r827-detail-fold';advanced.id='r827LegacyDetails';advanced.innerHTML='<summary>空间资料与专项入口</summary>';
 for(const child of [...oldDetails.children])advanced.append(child);oldDetails.append(advanced);
 const summary=document.createElement('section');summary.className='r827-summary';summary.innerHTML='<strong id="r827InfoTitle"></strong><p id="r827InfoPurpose"></p>';oldDetails.prepend(summary);
 const actions=document.createElement('div');actions.className='r827-panel-actions';actions.innerHTML='<button id="r827InfoPlan" class="r827-button">打开本层平面图</button><a id="r827Special" class="r827-button" target="_blank" rel="noopener" href="'+R827_SPECIAL+'">打开桥廊与楼层专项查看器 ↗</a>';summary.after(actions);
 const pro=document.createElement('details');pro.className='r827-detail-fold';pro.id='r827Professional';pro.innerHTML='<summary>方案状态与专业复核</summary><p id="r827Withdrawal">货梯方案已撤回。保留既有客梯与楼层布局；贯通服务梯及后勤闭环需要重新提出方案。</p><p id="r827Pending">'+R827_NOTE+'。桥廊不计为必要疏散出口。</p><p>22—24F缺完整平面数据：不作为已完成的货梯净空检查。本版不提供货梯验收或运营结论。</p>';actions.after(pro);
 const panelTabs=[...document.querySelectorAll('[data-panel-tab]')];panelTabs.forEach(b=>{b.textContent=b.dataset.panelTab==='controls'?'图层':'空间详情';});
 // Put specialized legacy controls behind an explicit disclosure while keeping
 // all IDs and handlers available for their relevant view.
 const advancedControls=document.createElement('details');advancedControls.className='r827-detail-fold';advancedControls.id='r827AdvancedControls';advancedControls.innerHTML='<summary>更多显示与专项控制</summary>';
 for(const child of [...$('#viewControls').children])if(child.id!=='r7-controls')advancedControls.append(child);$('#viewControls').append(advancedControls);
 const labelControl=$('#labels')?.closest('label');if(labelControl){labelControl.firstChild.textContent='空间标签';$('#viewControls').prepend(labelControl);}
 const dialog=document.createElement('dialog');dialog.id='r827PlanDialog';dialog.innerHTML='<div class="r827-plan-heading"><strong id="r827PlanTitle">平面图</strong><button id="r827PlanClose" class="r827-button">关闭</button></div><img id="r827PlanImage" alt="当前楼层平面图"><p class="r827-load-note">概念平面 · '+R827_NOTE+'</p>';document.body.append(dialog);$('#r827PlanClose').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
 const planFor=id=>d.plans.find(p=>(p.viewId||p.id)===id);
 const classify=id=>id==='a1whole'?'a1':id.startsWith('a2')&&id!=='a2core'?'a2':id.startsWith('link')||id==='p0overview'?'bridges':['whole','campus','section','floorcut','lifts','a2core','underground'].includes(id)?'overview':'a1';
 const floorNumber=id=>{const p=planFor(id);if(p)return p.floor;return ({b2:-2,b1:-1,ground:1,restaurant2:2,conference3:3,wellness4:4,innovation5:5,innovation6:6,client7:7,research8:8,office:12,hotel21:21,hotel:22,hotel23:23,hotel24:24,bar:25,roof:26})[id]??Number(id.match(/(?:rental|a2f|link)(\d+)/)?.[1]||0);};
 let currentMode='overview';
 function rows(mode){
  const choices=api.VIEWS.filter(v=>mode==='overview'?['whole','a1whole','a2whole','campus','section','floorcut','a2core'].includes(v.id):mode==='bridges'?['p0overview','link13','link22','link23','link24','link25'].includes(v.id):mode==='a2'?v.id==='a2whole'||/^a2(?:f\d+|b[12])$/.test(v.id):classify(v.id)==='a1'&&!['store','cafe','r6local','r6podium','r5ground'].includes(v.id));
  if(mode==='a1')choices.unshift(api.VIEWS.find(v=>v.id==='a1whole'));
  if(mode==='a1'||mode==='a2')choices.sort((a,b)=>a.id.endsWith('whole')?-1:b.id.endsWith('whole')?1:floorNumber(a.id)-floorNumber(b.id));return choices.filter(Boolean);
 }
 function setFloorOptions(mode){$('#r827Floor').replaceChildren(...rows(mode).map(v=>{const o=document.createElement('option'),p=planFor(v.id);o.value=v.id;o.textContent=p?floorText(p.floor)+' · '+p.name[0]:v.cn;return o;}));}
 function closePanels(){document.body.classList.remove('r827-navigation-open','r827-panel-open','drawer-open','panel-hidden','focus');right.classList.remove('panel-open');$('#r827Navigation').setAttribute('aria-expanded','false');$('#r827Layers').setAttribute('aria-expanded','false');$('#r827Info').setAttribute('aria-expanded','false');}
 function showPanel(kind){const button=$('#'+(kind==='navigation'?'r827Navigation':kind==='controls'?'r827Layers':'r827Info')),on=button.getAttribute('aria-expanded')!=='true';closePanels();if(!on)return;document.body.classList.add(kind==='navigation'?'r827-navigation-open':'r827-panel-open');button.setAttribute('aria-expanded','true');if(kind!=='navigation')panelTabs.find(b=>b.dataset.panelTab===kind).click();}
 $('#r827Navigation').onclick=()=>showPanel('navigation');$('#r827Layers').onclick=()=>showPanel('controls');$('#r827Info').onclick=()=>showPanel('details');
 function choose(id){select(id);closePanels();sync();history.replaceState(null,'','#'+id);}
 $('#r827Tower').onchange=e=>{currentMode=e.target.value;setFloorOptions(currentMode);choose(({overview:'whole',a1:'a1whole',a2:'a2whole',bridges:'p0overview'})[currentMode]);};$('#r827Floor').onchange=e=>choose(e.target.value);
 function fit(mode='persp'){
  if(api.state.view==='p0overview'){api.frame(mode);}
  else if(api.state.view.startsWith('a2')||api.state.view.startsWith('link')||['whole','a1whole','campus','floorcut','underground','b1','b2'].includes(api.state.view))window.HAIXU_R7?.refit(mode);
  else api.frame(mode);
  document.body.dataset.r827Camera=mode;
  for(const [id,m] of [['r827Perspective','persp'],['r827Top','top'],['r827Front','south']])$('#'+id).setAttribute('aria-pressed',String(mode===m));
 }
 $('#r827Perspective').onclick=()=>fit('persp');$('#r827Top').onclick=()=>fit('top');$('#r827Front').onclick=()=>fit('south');$('#r827Reset').onclick=()=>fit('persp');
 function drawing(){const id=api.state.view,p=planFor(id),title=p?(p.tower||'A2')+' '+floorText(p.floor)+' · '+p.name[0]:api.VIEWS.find(v=>v.id===id)?.cn;if(p?.drawingUrl)return{url:p.drawingUrl,title};if(id==='p0overview')return{url:'/drawings/R827/p0-overview.svg',title};if(id==='whole'||id==='campus')return{url:'/drawings/campus-ground-r71.svg',title};const old=window.FLOOR_DRAWINGS?.find(q=>q.id===id&&q.drawingVersion!=='R8.2.6'&&!q.url.includes('/R826/'));return{url:old?.url||null,title};}
 function openPlan(){const row=drawing();if(!row.url)return;$('#r827PlanTitle').textContent=row.title||'当前平面';$('#r827PlanImage').src=row.url;dialog.showModal();document.body.dataset.r827Drawing=api.state.view;}
 $('#r827Plan').onclick=openPlan;$('#r827InfoPlan').onclick=openPlan;
 let lastView=null;
 function sync(){const id=api.state.view,p=planFor(id),v=api.VIEWS.find(v=>v.id===id),mode=classify(id);currentMode=mode;$('#r827Tower').value=mode;setFloorOptions(mode);$('#r827Floor').value=id;
  if(lastView!==id){lastView=id;const showLabels=['whole','a1whole','a2whole','campus'].includes(id);if(!window.R829_DATA||$('#labels').checked!==showLabels){$('#labels').checked=showLabels;$('#labels').dispatchEvent(new Event('change',{bubbles:true}));}fit('persp');}
  const tower=p?.tower||(/^a2/.test(id)?'A2':mode==='a1'?'A1':mode==='bridges'?'A1 ⇄ A2':'双塔');$('#r827Breadcrumb').textContent=tower+' / '+(p?floorText(p.floor):mode==='bridges'?'桥廊':'建筑总览')+(mode==='bridges'?' · '+R827_NOTE:'');$('#r827CurrentTitle').textContent=v?.cn||id;$('#r827CurrentPurpose').textContent=p?.designTheme||v?.sub||'查看楼层布局';$('#r827InfoTitle').textContent=v?.cn||id;$('#r827InfoPurpose').textContent=p?.name[0]||v?.desc||'';
  $('#r827Special').href=R827_SPECIAL+'#'+(p?.id||(['link22','link25','p0overview'].includes(id)?id:'p0overview'));
  const detail=$('#detail');detail.href=$('#r827Special').href;detail.textContent='打开桥廊与楼层专项查看器';detail.hidden=false;
  const current=!!drawing().url;$('#r827Plan').disabled=!current;$('#r827InfoPlan').disabled=!current;$('#r827Plan').title=current?'查看当前平面图':'该视图暂无完整平面图';
  const crumb=$('#campusBreadcrumb');if(crumb)crumb.textContent=$('#r827Breadcrumb').textContent;
 }
 // Reuse existing search/navigation, but make the current vocabulary explicit.
 $('.campus-summary').textContent='选择塔楼，再按楼层查看';for(const id of ['r82Review','r81Permissions']){const node=$('#'+id);if(node)node.hidden=true;}
 const legacyButtons=['panelToggle','layersButton','mobileFloors'];for(const id of legacyButtons){$('#'+id).onclick=()=>showPanel(id==='mobileFloors'?'navigation':id==='layersButton'?'controls':'details');}
 new MutationObserver(()=>{sync();}).observe(document.body,{attributes:true,attributeFilter:['data-view']});
 let resizeFrame=0;new ResizeObserver(()=>{cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(()=>{if(!window.HAIXU_R8213_UI?.resizeFocus()&&!window.HAIXU_R8212_UI?.resizeFocus()&&!window.HAIXU_R8211_UI?.resizeFocus())fit(document.body.dataset.r827Camera||'persp');});}).observe($('#stage'));
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closePanels();});
 new MutationObserver(()=>{if(document.body.dataset.r7Error){const load=$('#loading');load.hidden=false;load.classList.add('r827-error');load.replaceChildren();const title=document.createElement('strong');title.textContent='模型加载未完成';const text=document.createElement('p');text.className='r827-load-note';text.textContent='请重新加载页面。若仍失败，可使用离线查看器。';const retry=document.createElement('button');retry.className='r827-button';retry.textContent='重新加载';retry.onclick=()=>location.reload();load.append(title,text,retry);}}).observe(document.body,{attributes:true,attributeFilter:['data-r7-error']});
 const renderCadence=mountRenderCadence({api,root:$('#stage'),dialog});
 apply();closePanels();sync();window.HAIXU_R827_UI={select:choose,fit,sync,closePanels,openPlan,renderCadence};window.HAIXU_R827=d;document.body.dataset.r827Ready='true';
}
