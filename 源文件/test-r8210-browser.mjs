import fs from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {browserTestProfile} from './browser-test-profile.mjs';

const root=import.meta.dirname+'/..',offline=process.argv.includes('--offline'),base=process.env.HAIXU_TEST_URL||'http://127.0.0.1:8779';
const profile=browserTestProfile(process.env,{offline,online:!!process.env.HAIXU_TEST_URL});
const capture=process.env.HAIXU_R8210_CAPTURE_PREVIEWS==='true';
const pw=await import(pathToFileURL(process.env.HAIXU_PLAYWRIGHT_MODULE||'/Users/jonas/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs'));
const build=JSON.parse(await fs.readFile(root+'/数据/R828/build.json')),checks=[],errors=[];
const plans=JSON.parse(await fs.readFile(root+'/数据/R828/plans.json'));
const offices=plans.filter(p=>p.interiorUpdates?.length);
const ck=(id,pass,detail)=>checks.push({id,pass:!!pass,...(detail===undefined?{}:{detail})});
const main='海序_R8.2.10_整栋流畅查看_离线3D查看器.html',special='海序_R8.2.10_整栋流畅查看_专项查看器.html';
await fs.mkdir(root+'/验证/R8210',{recursive:true});await fs.mkdir(root+'/预览图/R8210',{recursive:true});
let browser,page;
async function fresh(){
 await browser?.close();
 browser=await pw.chromium.launch({executablePath:process.env.HAIXU_CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:process.env.HAIXU_BROWSER_HARDWARE==='true'?[]:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 page=await browser.newPage({viewport:profile.viewport,deviceScaleFactor:profile.pixelRatio??1});page.setDefaultTimeout(45000);
 page.on('pageerror',e=>errors.push(String(e)));if(offline)await page.route('http**/*',r=>r.abort());
}
async function drawing(button){
 await page.locator(button).click();
 await page.waitForFunction(()=>document.querySelector('#r827PlanImage').complete&&document.querySelector('#r827PlanImage').naturalWidth>0);
 ck('Current plan loads through '+button,await page.locator('#r827PlanDialog').evaluate(d=>d.open));
 await page.locator('#r827PlanClose').click();
}
async function lightingCounts(specialist){
 return page.evaluate(specialist=>{
  const a=specialist?window.HAIXU_R828_SPECIAL:window.HAI_XU_MASTER;
  const model=specialist?a.models[a.state.id]:a.models[a.state.view];let total=0,visible=0;
  model.traverse(o=>{if(!o.isMesh)return;let category=null,isCurrent=false,shown=true;
   for(let p=o;p;p=p.parent){if(!category&&p.userData.category)category=p.userData.category;if(/^R828/.test(p.name)||p.userData.r828)isCurrent=true;if(!p.visible)shown=false;}
   if(category==='lighting'&&isCurrent){total++;if(shown)visible++;}
  });return{total,visible,lighting:a.state.lighting,ceiling:a.state.ceiling};
 },specialist);
}
try{
 await fresh();await page.goto(offline?pathToFileURL(root+'/专项查看器/'+special).href:base+'/special/'+encodeURIComponent(special),{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>document.body.dataset.r828Ready==='true'||document.body.dataset.error,undefined,{timeout:180000});
 ck('R8210 specialist preserves the current model and real performance controller',await page.evaluate(()=>window.R8210_DATA?.version==='R8.2.10'&&window.R829_DATA?.version==='R8.2.9'&&!!window.HAIXU_R829_SPECIAL?.quality&&window.HAIXU_R829_SPECIAL.scene.children.filter(o=>o.isGroup&&o.visible).length===1));
 if(offline)ck('Offline specialist only decompresses its requested first model',await page.evaluate(()=>{const s=window.HAIXU_OFFLINE_RUNTIME.report();return s.decompressed===1&&s.decompressed<s.manifestAssets;}));
 ck('Current specialist initializes without runtime error',await page.evaluate(()=>!!window.HAIXU_R828_SPECIAL&&!document.body.dataset.error));
 ck('Rejected shaft is marked withdrawn rather than accepted',await page.locator('#withdrawal').textContent().then(s=>/已撤回|保持撤回/.test(s))&&await page.evaluate(()=>window.R828_DATA.shaftStatus==='WITHDRAWN'));
 ck('Professional confirmation remains pending',await page.locator('#professional').textContent().then(s=>s.includes('待结构/消防/电梯专业确认')));
 ck('Retained bridges are not necessary egress',await page.locator('#egress').textContent().then(s=>s.includes('不计为必要疏散出口')));
 ck('22/23/24 floor coverage limit retained',await page.locator('#uncovered').textContent().then(s=>[22,23,24].every(f=>s.includes(String(f)))&&s.includes('不作为已完成')));
 const options=await page.locator('#floor option').evaluateAll(os=>os.map(o=>o.value));
 ck('Every office floor has recorded interior changes',offices.length===32&&['A1','A2'].every(t=>offices.filter(p=>p.tower===t).length===16));
 ck('Specialist offers one overview and every current floor, without duplicate resource menu',options.length===51&&new Set(options).size===51&&!options.includes('p0special'));
 const race=await page.evaluate(async()=>{const a=window.HAIXU_R829_SPECIAL,n=a.modelCache.stats.loads;await Promise.all([a.select('a2f7'),a.select('a2f7')]);const same=a.modelCache.stats.loads-n;await Promise.all([a.select('a2f7'),a.select('a2f20')]);return{same,id:a.state.id,active:a.scene.children.filter(o=>o.isGroup&&o.visible).length};});
 ck('Rapid specialist selections share loading and commit only the current model',race.same===1&&race.id==='a2f20'&&race.active===1,race);
 for(const id of options){
  await page.selectOption('#floor',id);await page.waitForFunction(id=>document.body.dataset.floor===id&&document.body.dataset.ready==='true',id);
  ck('Current specialist view '+id,await page.evaluate(id=>{const a=window.HAIXU_R828_SPECIAL;return a.models[id]?.visible&&[...a.camera.position.toArray(),...a.controls.target.toArray()].every(Number.isFinite)},id));
  const plan=offices.find(p=>p.id===id);
  if(plan){
   ck('Specialist records actual changes '+id,await page.locator('#r828InteriorUpdates').evaluate((e,n)=>Number(e.dataset.updateCount)===n,plan.interiorUpdates.length));
   const lights=await lightingCounts(true);ck('Current office lighting is visible without ceiling '+id,lights.total>0&&lights.visible>0&&lights.lighting===true&&lights.ceiling===false,lights);
  }
 }
 for(const id of ['a1f7','a2f7','a2f20']){
  await page.selectOption('#floor',id);await page.waitForFunction(id=>document.body.dataset.floor===id&&document.body.dataset.ready==='true',id);
  await page.locator('#r827Layers').click();await page.locator('[data-layer=ceiling]').setChecked(false);
  await page.locator('[data-layer=lighting]').setChecked(false);const off=await lightingCounts(true);
  await page.locator('[data-layer=lighting]').setChecked(true);const on=await lightingCounts(true);
  ck('Specialist lighting switches actual meshes independently '+id,off.total>0&&off.visible===0&&on.visible>0&&!on.ceiling,{off,on});
  await page.locator('#specialPanelClose').click();await page.locator('#focus').click();
  ck('Interior near view targets current update '+id,await page.locator('body').getAttribute('data-focus').then(s=>s==='INTERIOR'));
 }
 await page.selectOption('#floor','link22');await page.waitForFunction(()=>document.body.dataset.floor==='link22'&&document.body.dataset.ready==='true');
 await page.locator('#focus').click();ck('Bridge near view targets bridge rather than former shaft',await page.locator('body').getAttribute('data-focus').then(s=>s==='BRIDGE'));
 await drawing('#drawing');
 await page.locator('#r827Layers').click();
 for(const layer of['walls','glass','furniture','ceiling','mep','routes','core'])for(const checked of[false,true]){
  await page.locator('[data-layer='+layer+']').setChecked(checked);ck('Specialist layer '+layer+' '+checked,await page.evaluate(([k,v])=>window.HAIXU_R828_SPECIAL.state[k]===v,[layer,checked]));
 }
 await page.locator('#specialPanelClose').click();await page.selectOption('#floor','p0overview');await page.waitForFunction(()=>document.body.dataset.floor==='p0overview'&&document.body.dataset.ready==='true');
 if(capture)await page.screenshot({path:root+'/预览图/R8210/桥廊专项.png'});
 console.log(JSON.stringify({phase:'SPECIAL',checks:checks.length}));

 await fresh();await page.goto(offline?pathToFileURL(root+'/'+main).href:base+'/',{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>document.body.dataset.r7Ready==='true'&&document.body.dataset.r828Ready==='true'||document.body.dataset.r7Error,undefined,{timeout:240000,polling:250});
 console.log(JSON.stringify({phase:'MAIN_READY',checks:checks.length}));
 ck('R8210 main exposes its current viewer manifest',await page.evaluate(()=>window.R8210_DATA?.version==='R8.2.10'));
 ck('R8210 keeps inactive models cached outside the render scene',await page.evaluate(()=>!!window.HAIXU_R829_UI&&window.HAIXU_R829_UI.scope.stats.activeRoots===1&&window.HAIXU_R829_UI.scope.stats.cachedRoots>30));
 if(offline)ck('Offline main leaves unrequested metadata and floor resources compressed',await page.evaluate(()=>{const s=window.HAIXU_OFFLINE_RUNTIME.report();return s.decompressed>0&&s.decompressed<s.manifestAssets&&s.decompressed<40;}));
 ck('Main viewer uses R828 interior model and actual initialization',await page.evaluate(()=>window.R828_DATA?.version==='R8.2.8'&&window.R827_DATA===null&&window.R826_DATA===null&&!document.body.dataset.r7Error));
 ck('Main whole asset matches current accepted interior build',await page.evaluate(async([url,digest,isOffline])=>{
  const asset=window.ASSETS['whole.glb'];
  if(!isOffline)return asset===url;
  if(asset!==window.HAIXU_OFFLINE_ASSETS[digest]||asset!=='haixu-offline:'+digest)return false;
  const blob=await window.HAIXU_OFFLINE_RUNTIME.resolve(digest),hash=await crypto.subtle.digest('SHA-256',await blob.arrayBuffer());
  return Array.from(new Uint8Array(hash),v=>v.toString(16).padStart(2,'0')).join('')===digest;
 },[build.whole,build.whole.split('/').pop().replace('.glb',''),offline]));
 ck('Removed SV1 UI cannot be activated from current page',await page.locator('#r826P0,#r826Landing,#r826Overview').count()===0);
 ck('Default desktop canvas uses nearly full viewport',await page.locator('#stage').evaluate(e=>e.getBoundingClientRect().width>=innerWidth-8));
 ck('Old shaft candidate data is disabled',await page.evaluate(()=>window.R82_DATA.shafts.candidates.length===0&&window.R82_DATA.shafts.floors.length===0));

 await page.waitForFunction(()=>document.body.dataset.r8210Ready==='true',undefined,{timeout:120000});
 const overviewProof=await page.evaluate(()=>{
  const a=window.HAI_XU_MASTER,ui=window.HAIXU_R8210_UI,q=window.HAIXU_R829_UI.quality,m=a.models.whole,scene=m.parent,children=m.children.filter(o=>!o.userData.r829FurnitureBatch),rootOrder=[...scene.children],first=m.children[0],firstMatrix=first.matrix.clone();
  q.setMode('auto');a.renderer.render(scene,a.camera);const exterior={...a.renderer.info.render},proxy=ui.controller(m).proxy;let proxyMeshes=0;proxy.traverse(o=>{if(o.isMesh)proxyMeshes++;});
  q.setMode('detail');a.renderer.render(scene,a.camera);const full={...a.renderer.info.render};q.setMode('auto');a.renderer.render(scene,a.camera);
  const restored=m.parent===scene&&proxy.parent===null&&m.children.filter(o=>!o.userData.r829FurnitureBatch).length===children.length&&children.every((o,i)=>m.children.filter(o=>!o.userData.r829FurnitureBatch)[i]===o)&&scene.children.length===rootOrder.length&&rootOrder.every((o,i)=>scene.children[i]===o)&&first.matrix.equals(firstMatrix);
  return{exterior,full,proxyMeshes,restored,display:document.body.dataset.r8210Display,status:document.querySelector('#r8210OverviewStatus').textContent,mode:ui.stats.lastMode};
 });
 ck('Whole exterior reduces real draw submissions and keeps an explicit display label',overviewProof.exterior.calls<5000&&overviewProof.exterior.calls<overviewProof.full.calls/5&&overviewProof.display==='exterior'&&overviewProof.mode==='exterior'&&overviewProof.status.includes('建筑外观'),overviewProof);
 ck('Complete detail actually renders the preserved whole interior geometry',overviewProof.full.triangles>overviewProof.exterior.triangles*5,overviewProof);
 ck('Exterior render restores all original root references and scene order',overviewProof.restored,overviewProof);
 await page.evaluate(()=>window.HAIXU_R828_UI.select('a2f20'));
 const cadenceBefore=await page.evaluate(()=>({...window.HAIXU_R828_UI.renderCadence.stats}));
 await page.waitForFunction(before=>window.HAIXU_R828_UI.renderCadence.stats.skipped>before, cadenceBefore.skipped,{timeout:45000,polling:250});
 const cadenceAfter=await page.evaluate(()=>({...window.HAIXU_R828_UI.renderCadence.stats}));
 ck('Static model yields frames without repeated heavy drawing',cadenceAfter.skipped>cadenceBefore.skipped,{before:cadenceBefore,after:cadenceAfter});
 const views=['whole','a1whole','a2whole','a2f1','a2f2','a2f4','a2f20','a2f22','a2f23','a2f24','a2f26','link22','link25','p0overview'];
 views.push(...offices.filter(p=>[5,7,12,20].includes(p.floor)).map(p=>p.viewId||p.id).filter(id=>!views.includes(id)));
 for(const id of views){
  await page.evaluate(id=>window.HAIXU_R828_UI.select(id),id);
  ck('Current main view '+id,await page.evaluate(id=>{const a=window.HAI_XU_MASTER;return a.state.view===id&&a.models[id]?.visible&&[...a.camera.position.toArray(),...a.controls.target.toArray()].every(Number.isFinite)},id));
  if(['whole','a1whole','a2whole','a2f7'].includes(id)){const proof=await page.evaluate(()=>{const a=window.HAI_XU_MASTER;a.renderer.render(a.models[a.state.view].parent,a.camera);return{mode:window.HAIXU_R8210_UI.stats.lastMode,calls:a.renderer.info.render.calls};});ck('Exterior applies only to overview '+id,proof.mode===(id.endsWith('whole')?'exterior':'full'),proof);}
 }
 await page.selectOption('#r827Tower','a1');
 console.log(JSON.stringify({phase:'MAIN_VIEWS',checks:checks.length}));
 ck('A1 floor menu has no duplicate entries',await page.locator('#r827Floor option').evaluateAll(os=>new Set(os.map(o=>o.value)).size===os.length));
 for(const id of ['client7','a2f7','a2f20']){
  await page.evaluate(id=>window.HAIXU_R828_UI.select(id),id);
  const plan=offices.find(p=>(p.viewId||p.id)===id);
  ck('Main update list matches actual floor '+id,await page.locator('#r828InteriorUpdates').evaluate((e,n)=>Number(e.dataset.updateCount)===n,plan.interiorUpdates.length));
  await page.locator('#r827Layers').click();await page.locator('#r828Lighting').setChecked(false);const off=await lightingCounts(false);
  await page.locator('#r828Lighting').setChecked(true);const on=await lightingCounts(false);
  ck('Main lighting switches actual meshes independently '+id,off.total>0&&off.visible===0&&on.visible>0&&!on.ceiling,{off,on});
  await page.locator('#r827InfoClose').click();await page.locator('#r827Info').click();await page.locator('#r828InteriorFocus').click();
  ck('Main interior focus uses current update '+id,await page.locator('body').getAttribute('data-r828-focus').then(s=>s==='INTERIOR'));
  await page.locator('#r827InfoClose').click();
 }
 await page.selectOption('#r827Tower','a2');await page.selectOption('#r827Floor','a2f20');
 console.log(JSON.stringify({phase:'MAIN_INTERIOR',checks:checks.length}));
 ck('Top floor selector uses actual headquarters purpose',await page.locator('#r827CurrentTitle').textContent().then(s=>s.includes('20F')&&!s.includes('静澜酒店')));
 await page.selectOption('#r827Floor','a2f4');
 ck('Staff restaurant is named in the main toolbar',await page.locator('#r827CurrentTitle').textContent().then(s=>s.includes('餐厅')&&/(员工|内部)/.test(s)));
 await page.selectOption('#r827Floor','a2f26');
 ck('Hotel layer points to the current specialist',await page.locator('#detail').getAttribute('href').then(s=>s.includes('R8.2.10')&&s.endsWith('#a2f26')));
 for(const [button,mode]of[['#r827Top','top'],['#r827Front','south'],['#r827Perspective','persp'],['#r827Reset','persp']]){
  await page.locator(button).click();ck('Camera action '+button,await page.locator('body').getAttribute('data-r827-camera').then(s=>s===mode));
 }
 await drawing('#r827Plan');
 for(const id of ['link13','link23','link24']){
  await page.evaluate(id=>window.HAIXU_R828_UI.select(id),id);
  const available=!(await page.locator('#r827Plan').isDisabled());
  if(available)await drawing('#r827Plan');
  ck('Legacy bridge '+id+' has a real drawing or explicitly unavailable plan',!available||await page.locator('#r827PlanImage').evaluate(e=>e.complete&&e.naturalWidth>0));
 }
 await page.evaluate(()=>window.HAIXU_R828_UI.select('a2f26'));
 await page.locator('#r827Info').click();
 ck('Details retain withdrawal and engineering limits',await page.locator('#viewDetails').textContent().then(s=>s.includes('撤回')&&s.includes('待结构/消防/电梯专业确认')&&s.includes('不计为必要疏散出口')));
 await page.locator('#r827InfoClose').click();
 await page.evaluate(()=>window.HAIXU_R828_UI.select('whole'));
 ck('Whole scene has no active rejected shaft or landing meshes',await page.evaluate(()=>{let bad=0;window.HAI_XU_MASTER.models.whole.traverse(o=>{if(o.isMesh&&/R826_(?:SV1|ROUTE_.*SV1)|SV1_(?:SHAFT|PIT|HEADROOM)/.test(o.name))bad++;});return bad===0;}));
 if(capture)await page.screenshot({path:root+'/预览图/R8210/主查看器.png'});
 await page.setViewportSize({width:390,height:844});await page.waitForFunction(()=>document.querySelector('#stage').getBoundingClientRect().width>=innerWidth-8);
 ck('Mobile page does not overflow horizontally',await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
 ck('Mobile floor selectors remain available',await page.locator('#r827Tower').isVisible()&&await page.locator('#r827Floor').isVisible());
 const closedHeight=await page.locator('#stage').evaluate(e=>e.getBoundingClientRect().height);await page.locator('#r827Info').click();
 const bounds=await page.evaluate(()=>{const c=document.querySelector('#stage').getBoundingClientRect(),p=document.querySelector('#r827InformationPanel').getBoundingClientRect();return {height:c.height,overlap:Math.max(0,Math.min(c.bottom,p.bottom)-Math.max(c.top,p.top))};});
 ck('Mobile detail sheet gives the model its own space',bounds.height>=150&&bounds.overlap<2,bounds);
 await page.locator('#r827InfoClose').click();
 ck('Closing mobile details restores the canvas',await page.locator('#stage').evaluate((e,h)=>e.getBoundingClientRect().height>=h-2,closedHeight));
 if(capture)await page.screenshot({path:root+'/预览图/R8210/手机查看器.png'});
 const capturePNG=await page.evaluate(()=>{const a=window.HAI_XU_MASTER;a.renderer.render(a.models[a.state.view].parent,a.camera);return a.renderer.domElement.toDataURL('image/png').length;});
 ck('Explicit capture still yields a populated PNG without a persistent drawing buffer',capturePNG>10000,capturePNG);
 ck('No runtime errors',errors.length===0,errors);
 const report={version:'R8.2.10',mode:offline?'OFFLINE':'LOCAL',passed:checks.every(c=>c.pass),validatedWholeSHA:build.whole.split('/').pop().replace('.glb',''),checks,errors,professionalApproval:false};
 await fs.writeFile(root+'/验证/R8210/'+(offline?'offline-browser':'local-browser')+'.json',JSON.stringify(report,null,2)+'\n');
 console.log(JSON.stringify({mode:report.mode,passed:report.passed,checks:checks.length,failed:checks.filter(c=>!c.pass),errors}));
 if(!report.passed)process.exitCode=1;
}catch(e){await fs.writeFile(root+'/验证/R8210/browser-failure.json',JSON.stringify({error:String(e),url:page?.url(),checks,errors,state:await page?.evaluate(()=>({...document.body.dataset})).catch(()=>({}))},null,2)+'\n');throw e;}finally{await browser?.close();}
