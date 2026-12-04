export function mountCampusNavigation({api,select}){
 const $=s=>document.querySelector(s),left=$('.side.left'),search=$('#floorSearch');
 $('#nav').hidden=true;$('#jumpFloor').hidden=true;$('.nav-tabs').hidden=true;$('#navCount').hidden=true;$('#emptyNav').hidden=true;
 left.querySelector('h2').textContent='双塔导航';search.placeholder='搜索楼层、空间或专项…';
 const tabs=document.createElement('div');tabs.className='campus-tabs';tabs.setAttribute('role','tablist');
 const modes=[['overview','总览'],['a1','A1'],['a2','A2'],['links','连接'],['special','专项']];
 tabs.innerHTML=modes.map(([id,label])=>`<button role="tab" data-campus-tab="${id}" aria-selected="${id==='overview'}">${label}</button>`).join('');search.after(tabs);
 const summary=document.createElement('p');summary.className='campus-summary';const nav=document.createElement('div');nav.id='campusNav';tabs.after(summary,nav);
 const legacy=document.createElement('div');legacy.hidden=true;legacy.innerHTML='<button id="r7-whole"></button><button id="r7-a2"></button><button id="r7-core"></button><button id="r7-basement"></button><select id="r7-floor"><option value=""></option>'+api.VIEWS.filter(v=>/^a2f\d+$/.test(v.id)).map(v=>`<option value="${v.id.slice(3)}">${v.id.slice(3)}</option>`).join('')+'</select><select id="r7-link"><option value=""></option>'+[13,22,23,24,25].map(f=>`<option>${f}</option>`).join('')+'</select>';
 left.append(legacy);const groundOptions=$('#groundAControls');if(groundOptions)$('#viewControls').append(groundOptions);
 let mode='overview';const special=new Set(['store','cafe','r6local','r6podium','r5ground','p0overview']);
 const classify=id=>['whole','a1whole','a2whole','campus','section','floorcut','lifts'].includes(id)?'overview':id==='underground'||id.startsWith('link')||id==='a2core'?'links':(id.startsWith('a2f')||/^a2b[12]$/.test(id))?'a2':special.has(id)||id.startsWith('special-file-')?'special':'a1';
 const number=id=>['b2','a2b2'].includes(id)?-2:['b1','a2b1'].includes(id)?-1:id==='ground'?1:id==='roof'?26:id==='office'?12:id==='hotel'?22:id==='bar'?25:Number(id.match(/(?:rental|a2f|link)(\d+)/)?.[1]||id.match(/(\d+)$/)?.[1]||0);
 const staticViews=[{id:'whole',cn:'双塔整栋总览',en:'A1 + A2 / CAMPUS'},{id:'a1whole',cn:'A1 海序原塔',en:'100m / 25 FLOORS'},{id:'a2whole',cn:'A2 未来折帆',en:'120m / 30 FLOORS'},{id:'campus',cn:'首层与室外景观',en:'GROUND / LANDSCAPE'},{id:'section',cn:'双塔分层剖面',en:'EXPLODED VIEW'},{id:'floorcut',cn:'按楼层剖切',en:'FLOOR SECTION'},{id:'lifts',cn:'电梯与权限',en:'LIFT STRATEGY'}];
 const specialtyFiles=(window.CAMPUS_SPECIAL||[]).map((v,i)=>({...v,id:'special-file-'+i,en:'INDEPENDENT SPECIALIST VIEWER'}));
 function entries(){return [...staticViews,...specialtyFiles,...api.VIEWS.filter(v=>!staticViews.some(s=>s.id===v.id)),{id:'underground',cn:'双塔B1/B2停车场',en:'204 BAYS / CONNECTED'}].filter((v,i,a)=>a.findIndex(x=>x.id===v.id)===i)}
 const badge=id=>id.startsWith('special-file-')?'↗':/^a2b[12]$/.test(id)?'A2 · B'+id.slice(-1):id.startsWith('a2f')?'A2 · '+number(id)+'F':id.startsWith('link')?number(id)+'F':id==='b1'?'B1':id==='b2'?'B2':number(id)?number(id)===26?'RF':number(id)+'F':{whole:'双塔',a1whole:'A1',a2whole:'A2',campus:'1F',a2core:'CORE',underground:'B1/2',section:'剖面',floorcut:'剖切',lifts:'电梯'}[id]||'专项';
 function render(){
  const q=search.value.trim().toLowerCase();let rows=entries().filter(v=>(q||classify(v.id)===mode)&&(!q||(v.cn+' '+v.en+' '+badge(v.id)).toLowerCase().includes(q)));
  if(!q&&['a1','a2','links'].includes(mode))rows.sort((a,b)=>number(a.id)-number(b.id));
  summary.textContent=q?`${rows.length} 个结果 · 跨塔搜索`:({overview:'从整体、塔楼到首层景观',a1:'A1 · 地下2层 / 地上25层',a2:(window.R828_DATA||window.R827_DATA)?'A2 · 商业餐饮 / 集团总部 / 高管 / 酒店':'A2 · 瑞幸 / 酒店 / 顶级套房 / 高级会所',links:'13F及22—25F · 核心筒 / 双塔停车场',special:specialtyFiles.length+'个独立专项查看器及局部视图'})[mode];
  nav.replaceChildren();if(!rows.length){const p=document.createElement('p');p.className='campus-summary';p.textContent='没有找到匹配项';nav.append(p)}
  for(const v of rows){const b=document.createElement('button');b.className='campus-view';b.dataset.campusView=v.id;b.classList.toggle('active',api.state.view===v.id);b.setAttribute('aria-current',api.state.view===v.id?'page':'false');
   const n=document.createElement('span');n.className='campus-number';n.textContent=badge(v.id);const text=document.createElement('span');text.className='campus-name';const cn=document.createElement('strong');cn.textContent=v.cn;const en=document.createElement('small');en.textContent=v.en;text.append(cn,en);b.append(n,text);
   if(v.url)b.dataset.specialUrl=v.url;b.onclick=()=>{if(v.url){window.open(v.url,'_blank','noopener');return;}if(v.id==='underground')$('#r7-basement').click();else select(v.id);document.body.classList.remove('drawer-open');$('#mobileFloors').setAttribute('aria-expanded','false')};nav.append(b)
  }
  tabs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.campusTab===mode)));
 }
 tabs.querySelectorAll('button').forEach(b=>b.onclick=()=>{mode=b.dataset.campusTab;search.value='';render()});search.oninput=render;search.onkeydown=e=>{if(e.key==='Enter')nav.querySelector('button')?.click()};
 const breadcrumbs=document.createElement('span');breadcrumbs.id='campusBreadcrumb';$('.badge').prepend(breadcrumbs);
 function sync(){const id=api.state.view;if(groundOptions)groundOptions.hidden=!['ground','r6local'].includes(id);mode=classify(id);search.value='';breadcrumbs.textContent=id.startsWith('a2')?'A2 / 静澜酒店与未来折帆':id.startsWith('link')?'A1 ⇄ A2 / 连接层':mode==='a1'?'A1 / 海序原塔':id==='campus'?'双塔 / 首层景观':id==='whole'?'双塔 / 建筑总览':'海序 / '+(mode==='special'?'专项查看':'建筑研究');render();const plan=$('#campusPlanLink');if(plan)plan.hidden=!['whole','campus'].includes(id);}
 new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['data-view']});
 $('#homeView').onclick=()=>{select('whole');sync();document.body.classList.remove('drawer-open')};$('#resetView').addEventListener('click',()=>window.HAIXU_R7?.refit('persp'));
 const link=document.createElement('a');link.id='campusPlanLink';link.className='primary';link.href='/drawings/campus-ground-r71.svg';link.target='_blank';link.textContent='首层双塔景观平面 / SITE PLAN';$('#viewDetails').append(link);
 sync();return {render,sync};
}
