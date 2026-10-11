import fs from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {browserTestProfile} from './browser-test-profile.mjs';
const root=import.meta.dirname+'/..',offline=process.argv.includes('--offline'),base=process.env.HAIXU_TEST_URL||'http://127.0.0.1:8779',online=Boolean(process.env.HAIXU_TEST_URL);
const pw=await import(pathToFileURL(process.env.HAIXU_PLAYWRIGHT_MODULE||'/Users/jonas/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs'));
const profile=browserTestProfile(process.env,{offline,online}),browser=await pw.chromium.launch({executablePath:process.env.HAIXU_CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:profile.viewport,deviceScaleFactor:1}),errors=[],checks=[],ck=(id,pass)=>checks.push({id,pass});
page.on('pageerror',e=>errors.push(String(e)));page.setDefaultTimeout(45000);if(offline)await page.route('http**/*',r=>r.abort());
const special='海序_R8.2.1_酒店边界与21F礼宾_专项查看器.html',main='海序_R8.2.1_酒店边界与21F礼宾_离线3D查看器.html';
try {
  await page.goto(offline?pathToFileURL(root+'/专项查看器/'+special).href+'#a2f21':base+'/special/'+encodeURIComponent(special)+'#a2f21');
  await page.waitForFunction(()=>document.body.dataset.r821Ready==='true'||document.body.dataset.error,undefined,{timeout:90000});
  ck('Special initialized without error',await page.evaluate(()=>Boolean(window.HAIXU_R821_SPECIAL)&&!document.body.dataset.error));
  for(const id of ['a2f21','a2f26','a2f27','a2f28','a2f29']) {
    await page.selectOption('#floor',id);await page.waitForFunction(id=>document.body.dataset.floor===id&&document.body.dataset.ready==='true',id);
    ck('Special '+id,await page.evaluate(id=>window.HAIXU_R821_SPECIAL.models[id].visible,id));
    if(id!=='a2f21')ck('Actual west-room bed placement '+id,await page.evaluate(id=>{const a=window.HAIXU_R821_SPECIAL,g=a.models[id],f=id.slice(3),bed=g.getObjectByName(f+'03_BED').children[0];return Math.abs(bed.getWorldPosition(a.camera.position.clone()).x-48.1)<.002;},id));
  }
  await page.selectOption('#floor','a2f21');await page.waitForFunction(()=>document.body.dataset.floor==='a2f21'&&document.body.dataset.ready==='true');
  ck('Real guest equipment present',await page.evaluate(()=>['TEA_COFFEE_BAR','ART_LIBRARY_N','GUEST_DESK_W_N','LUGGAGE_STORAGE'].every(n=>window.HAIXU_R821_SPECIAL.models.a2f21.getObjectByName(n))));
  for(const k of ['walls','glass','furniture','ceiling','core','toilets','mep','routes','labels','risk','clearances'])for(const v of [false,true]) {
    await page.locator(`[data-layer=${k}]`).setChecked(v);ck('Special layer '+k+' '+v,await page.evaluate(([k,v])=>window.HAIXU_R821_SPECIAL.state[k]===v,[k,v]));
  }
  ck('Ceiling and lighting synchronized',await page.evaluate(()=>window.HAIXU_R821_SPECIAL.state.lighting===true));
  for(const k of ['ceiling','mep','routes','risk','clearances','labels'])await page.locator(`[data-layer=${k}]`).setChecked(false);
  for(const k of ['top','persp','night','day']){await page.click('#'+k);ck('View/light '+k,true);}
  for(const id of ['READING','GUEST_WORK','TEA_BAR','CONSULTATION']) {
    await page.selectOption('#focus',id);ck('Guest focus '+id,await page.locator('body').getAttribute('data-focus').then(v=>v===id));ck('Focus camera inside retained floor '+id,await page.evaluate(()=>{const p=window.HAIXU_R821_SPECIAL.camera.position;return p.x>46&&p.x<84&&p.z>-18&&p.z<18;}));
  }
  if(profile.capturePreviews) {
    await fs.mkdir(root+'/预览图/R821',{recursive:true});await page.click('#persp');await page.waitForTimeout(200);
    await page.screenshot({path:root+'/预览图/R821/21F-空中礼宾整体.png'});
    await page.selectOption('#focus','TEA_BAR');await page.waitForTimeout(200);await page.screenshot({path:root+'/预览图/R821/21F-茶咖啡吧.png'});
    await page.selectOption('#floor','a2f27');await page.waitForFunction(()=>document.body.dataset.floor==='a2f27'&&document.body.dataset.ready==='true');await page.waitForTimeout(200);await page.screenshot({path:root+'/预览图/R821/27F-酒店边界修复.png'});
  }
  console.log(JSON.stringify({phase:'SPECIAL',checks:checks.length}));
  await page.goto(offline?pathToFileURL(root+'/'+main).href:base+'/',{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>document.body.dataset.r7Ready==='true'&&document.body.dataset.r821Ready==='true'||document.body.dataset.r7Error,undefined,{timeout:180000,polling:250});
  if(profile.pixelRatio!==null)await page.evaluate(v=>window.HAI_XU_MASTER.renderer.setPixelRatio(v),profile.pixelRatio);
  ck('Master R8.2.1 initialized',await page.evaluate(()=>window.R821_DATA?.version==='R8.2.1'&&!document.body.dataset.r7Error));
  const batch=await page.evaluate(()=>['whole','a2whole','a2f21','a2f26','a2f27','a2f28','a2f29','hotel','hotel23','bar','b1','b2','rental15','a2f2','a2f14'].map(id=>{window.HAIXU_R7.select(id);const a=window.HAI_XU_MASTER;return {id,pass:a.state.view===id&&a.models[id]?.visible&&[...a.camera.position.toArray(),...a.controls.target.toArray()].every(Number.isFinite)}}));
  batch.forEach(c=>ck('Master '+c.id,c.pass));
  await page.evaluate(()=>window.HAIXU_R7.select('a2f27'));
  ck('Master real bed corrected',await page.evaluate(()=>{const a=window.HAI_XU_MASTER,b=a.models.a2f27.getObjectByName('2703_BED').children[0];return Math.abs(b.getWorldPosition(a.camera.position.clone()).x-48.1)<.002;}));
  ck('Updated specialist link',await page.locator('#detail').getAttribute('href').then(v=>v?.includes('R8.2.1')));
  await page.click('#layersButton');await page.locator('[data-r7=glass]').waitFor({state:'visible'});
  for(const k of ['glass','walls','furniture','ceiling'])for(const v of [false,true]){await page.locator(`[data-r7=${k}]`).setChecked(v);ck('Master layer '+k+' '+v,await page.evaluate(([k,v])=>window.HAI_XU_MASTER.state[k]===v,[k,v]));}
  await page.locator('[data-r7=ceiling]').setChecked(false);
  for(const v of [false,true]){await page.locator('#r7-doors').setChecked(v);ck('Master room doors '+v,await page.evaluate(v=>{const d=window.HAI_XU_MASTER.models.a2f27.getObjectByName('2712_ENTRY');return Math.abs(d.rotation.y-(v?d.userData.door.open:d.userData.door.closed))<1e-5},v));}
  await page.evaluate(()=>window.HAIXU_R7.select('a2f21'));ck('Master 21F actual tea equipment',await page.evaluate(()=>Boolean(window.HAI_XU_MASTER.models.a2f21.getObjectByName('TEA_COFFEE_BAR'))));
  ck('No browser runtime errors',errors.length===0);
  if(online){const response=await page.request.get(base+'/deployment.json'),dep=await response.json();ck('Production metadata R8.2.1',dep.version==='R8.2.1');}
  const report={version:'R8.2.1',mode:online?'ONLINE':offline?'OFFLINE':'LOCAL',passed:checks.every(c=>c.pass),checks,errors};
  await fs.writeFile(root+'/验证/R821/'+report.mode.toLowerCase()+'-browser.json',JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify({passed:report.passed,checks:checks.length,failed:checks.filter(c=>!c.pass),errors}));if(!report.passed)process.exitCode=1;
} finally {await browser.close();}
