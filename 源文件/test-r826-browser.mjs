import fs from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {browserTestProfile} from './browser-test-profile.mjs';
const root=import.meta.dirname+'/..',offline=process.argv.includes('--offline'),online=!!process.env.HAIXU_TEST_URL,base=process.env.HAIXU_TEST_URL||'http://127.0.0.1:8779',profile=browserTestProfile(process.env,{offline,online});
const capturePreviews=profile.capturePreviews||process.env.HAIXU_R826_CAPTURE_PREVIEWS==='true';
const pw=await import(pathToFileURL(process.env.HAIXU_PLAYWRIGHT_MODULE||'/Users/jonas/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs'));
const plans=JSON.parse(await fs.readFile(root+'/数据/R826/plans.json')),build=JSON.parse(await fs.readFile(root+'/数据/R826/build.json')),checks=[],errors=[],ck=(id,pass)=>checks.push({id,pass});
await fs.mkdir(root+'/验证/R826',{recursive:true});await fs.mkdir(root+'/预览图/R826',{recursive:true});
let browser,page;const special='海序_R8.2.6_P0实施_专项查看器.html',main='海序_R8.2.6_P0实施_离线3D查看器.html';
async function fresh(){await browser?.close();browser=await pw.chromium.launch({executablePath:process.env.HAIXU_CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:process.env.HAIXU_BROWSER_HARDWARE==='true'?[]:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});page=await browser.newPage({viewport:profile.viewport,deviceScaleFactor:profile.pixelRatio??1});page.setDefaultTimeout(45000);page.on('pageerror',e=>errors.push(String(e)));if(offline)await page.route('http**/*',r=>r.abort());}
try{
 await fresh();await page.goto(offline?pathToFileURL(root+'/专项查看器/'+special).href:base+'/special/'+encodeURIComponent(special),{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>document.body.dataset.r826Ready==='true'||document.body.dataset.error,undefined,{timeout:180000});
 ck('P0 specialist initializes',await page.evaluate(()=>!!window.HAIXU_R826_SPECIAL&&!document.body.dataset.error));
 ck('Professional pending statement present',await page.locator('#professional').textContent().then(x=>x.includes('待结构/消防/电梯专业确认')));
 ck('Missing floor scope visible',await page.locator('#uncovered').textContent().then(x=>[22,23,24].every(f=>x.includes(String(f)))&&x.includes('未覆盖')));
 ck('Bridge not necessary egress',await page.locator('#egress').textContent().then(x=>x.includes('不计为必要疏散出口')));
 for(const id of Object.keys(build.assetUpdates)){
  await page.selectOption('#floor',id);await page.waitForFunction(id=>document.body.dataset.floor===id&&document.body.dataset.ready==='true',id);
  ck('P0 specialist model '+id,await page.evaluate(id=>{const a=window.HAIXU_R826_SPECIAL;return a.models[id]?.visible&&[...a.camera.position.toArray(),...a.controls.target.toArray()].every(Number.isFinite)},id));
 }
 for(const id of['p0overview','link22','link25','a2f2','a2f26'].filter(id=>build.assetUpdates[id])){
  await page.selectOption('#floor',id);await page.waitForFunction(id=>document.body.dataset.floor===id&&document.body.dataset.ready==='true',id);await page.click('#focus');
  ck('Special focus '+id,await page.locator('body').getAttribute('data-focus').then(v=>v==='P0'));
  if(capturePreviews)await page.screenshot({path:root+'/预览图/R826/'+id+'.png'});
 }
 for(const layer of['walls','glass','furniture','ceiling','mep','routes','core'])for(const value of[false,true]){await page.locator('[data-layer='+layer+']').setChecked(value);ck('P0 specialist layer '+layer+' '+value,await page.evaluate(([k,v])=>window.HAIXU_R826_SPECIAL.state[k]===v,[layer,value]));}
 console.log(JSON.stringify({phase:'SPECIAL',checks:checks.length}));
 await fresh();await page.goto(offline?pathToFileURL(root+'/'+main).href:base+'/',{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>Boolean(window.HAI_XU_MASTER),undefined,{timeout:180000});console.log(JSON.stringify({phase:'MASTER_CORE',state:await page.evaluate(()=>({ready:document.body.dataset.ready,panelDisabled:document.querySelector('#panelToggle')?.disabled,r7Controls:!!document.querySelector('#r7-controls'),p0Controls:!!document.querySelector('#r826P0'),r7API:!!window.HAIXU_R7,error:document.body.dataset.r7Error}))}));
 await page.waitForFunction(()=>document.body.dataset.r7Ready==='true'&&document.body.dataset.r826Ready==='true'||document.body.dataset.r7Error,undefined,{timeout:180000,polling:250});
 console.log(JSON.stringify({phase:'MASTER_READY'}));
 ck('Master R826 current version',await page.evaluate(()=>window.R826_DATA?.version==='R8.2.6'&&!document.body.dataset.r7Error));
 ck('Master R824 resource carried forward',await page.evaluate(()=>window.R824_DATA?.version==='R8.2.4'));
 for(const id of [...new Set([...plans.map(p=>p.viewId),'p0overview','whole','a2whole','link22','link25','b1','b2','a2f22','a2f23','a2f24'])]){
  await page.evaluate(id=>window.HAIXU_R7.select(id),id);
  ck('Master view '+id,await page.evaluate(id=>{const a=window.HAI_XU_MASTER;return a.state.view===id&&a.models[id]?.visible&&[...a.camera.position.toArray(),...a.controls.target.toArray()].every(Number.isFinite)},id));
 }
 await page.evaluate(()=>window.HAIXU_R7.select('a2f26'));
 ck('Latest P0 link from hotel',await page.locator('#detail').getAttribute('href').then(x=>x?.includes('R8.2.6')));
 if(!await page.locator('[data-panel-tab=details]').isVisible())await page.locator('#panelToggle').click();
 await page.locator('[data-panel-tab=details]').click();await page.locator('#r826Landing').click();
 ck('Master shaft landing camera',await page.locator('body').getAttribute('data-r826-focus').then(v=>v==='SV1'));
 await page.locator('#r826Plan').click();await page.waitForFunction(()=>document.querySelector('#r826PlanImage').complete&&document.querySelector('#r826PlanImage').naturalWidth>0);
 ck('Updated P0 drawing loads',await page.locator('#r826PlanDialog').evaluate(d=>d.open));await page.click('#r826PlanClose');
 ck('Current floor clone matches latest whole shaft additions',await page.evaluate(()=>{const d=window.R826_DATA,a=window.HAI_XU_MASTER,p=d.plans.find(p=>p.id==='a2f26');let count=0;a.models[p.viewId].traverse(o=>{if(o.userData.r826||o.name.startsWith('R826'))count++});return count>0;}));
 await page.evaluate(()=>window.HAIXU_R7.select('p0overview'));
 ck('P0 overview is categorized as specialist rather than A1',await page.locator('#campusBreadcrumb').textContent().then(v=>v.includes('专项')));
 ck('P0 overview has additive model geometry',await page.evaluate(()=>window.HAI_XU_MASTER.models.p0overview.children.length>0));
 ck('P0 overview includes both actual Scheme A truss roots',await page.evaluate(()=>{let n=0;window.HAI_XU_MASTER.models.p0overview.traverse(o=>{if(o.userData.scheme==='A'&&o.userData.r826)n++;});return n===2;}));
 for(const floor of[22,25])ck('Master bridge'+floor+' includes actual added truss',await page.evaluate(f=>{let found=false;window.HAI_XU_MASTER.models['link'+f].traverse(o=>{if(o.userData.scheme==='A'&&o.userData.r826)found=true;});return found;},floor));

 if(capturePreviews)await page.screenshot({path:root+'/预览图/R826/master-overview.png'});
 if(online){const res=await page.request.get(base+'/deployment.json'),d=await res.json();ck('Deployment metadata R826 exact branch commit',d.version==='R8.2.6'&&(!process.env.HAIXU_EXPECT_COMMIT||d.commit===process.env.HAIXU_EXPECT_COMMIT));}
 ck('No runtime errors',errors.length===0);
 const mode=online?'ONLINE':offline?'OFFLINE':'LOCAL',report={version:'R8.2.6',mode,passed:checks.every(x=>x.pass),checks,errors,professionalApproval:false};
 await fs.writeFile(root+'/验证/R826/'+mode.toLowerCase()+'-browser.json',JSON.stringify(report,null,2)+'\n');
 console.log(JSON.stringify({mode,passed:report.passed,checks:checks.length,failed:checks.filter(x=>!x.pass),errors}));if(!report.passed)process.exitCode=1;
}catch(e){await fs.writeFile(root+'/验证/R826/browser-failure.json',JSON.stringify({offline,online,error:String(e),state:await page?.evaluate(()=>({...document.body.dataset,panelDisabled:document.querySelector('#panelToggle')?.disabled,r7Controls:!!document.querySelector('#r7-controls'),p0Controls:!!document.querySelector('#r826P0'),r7API:!!window.HAIXU_R7})).catch(()=>({})),errors,checks},null,2)+'\n');throw e;}finally{await browser?.close();}
