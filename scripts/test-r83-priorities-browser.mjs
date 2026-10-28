import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {pathToFileURL} from 'node:url';

const {chromium}=await import(pathToFileURL(process.env.HAIXU_PLAYWRIGHT_MODULE||'/opt/codex/runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs'));
const root=new URL('../',import.meta.url),base=process.env.HAIXU_TEST_URL||'http://127.0.0.1:8780';
const browser=await chromium.launch({executablePath:process.env.HAIXU_CHROME||'/usr/bin/chromium',headless:true,args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:1280,height:800}}),errors=[];
page.on('pageerror',error=>errors.push(String(error)));
try{
 await page.goto(base+'/r83-priorities.html',{waitUntil:'domcontentloaded',timeout:30000});
 assert.match(await page.title(),/四项高优先级改进/);
 assert.equal(await page.locator('nav.grid a').count(),4);
 assert.ok(await page.locator('.figure img').evaluate(img=>img.complete&&img.naturalWidth>0),'Direction B comparison image missing');
 for(const href of ['direction-b-r83.html','a2-22-24-review-r83.html','service-transport-r83.html','bridge-fire-r83.html']){
  const response=await page.request.get(base+'/'+href);assert.equal(response.status(),200,href);
 }
 await page.goto(base+'/index.html',{waitUntil:'domcontentloaded',timeout:120000});
 await page.waitForFunction(()=>document.body.dataset.r83PrioritiesReady==='true',null,{timeout:65000});
 assert.ok(await page.locator('#r83PriorityOpen').isVisible());
 assert.equal(await page.locator('#r83PriorityOpen').getAttribute('href'),'./r83-priorities.html');
 await page.evaluate(()=>window.HAI_XU_MASTER.select('a2f22'));
 await page.waitForFunction(()=>document.body.dataset.view==='a2f22'&&!document.getElementById('r8214MissingPlanWarning')?.hidden,null,{timeout:120000});
 assert.match(await page.locator('#r8214MissingPlanWarning').innerText(),/完整活动平面/);
 await page.setViewportSize({width:390,height:844});
 assert.ok(await page.locator('#r83PriorityOpen').isVisible(),'Mobile priority entry hidden');
 assert.ok(await page.locator('#r8214MissingPlanWarning').isVisible(),'Mobile missing-plan warning hidden');
 const mobile=await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,warning:document.getElementById('r8214MissingPlanWarning').getBoundingClientRect().toJSON()}));
 assert.ok(mobile.scrollWidth<=mobile.width+1,'Mobile horizontal overflow');
 await page.evaluate(()=>window.HAI_XU_MASTER.select('whole'));
 await page.waitForFunction(()=>document.body.dataset.view==='whole'&&document.getElementById('r8214MissingPlanWarning')?.hidden,null,{timeout:120000});
 assert.deepEqual(errors,[]);
 const report={passed:true,boardCards:4,detailPages:4,mobileWidth:mobile.width,mobileScrollWidth:mobile.scrollWidth,a2WarningVisible:true,errors};
 await fs.writeFile(new URL('验证/R83/four-priority-browser.json',root),JSON.stringify(report,null,2)+'\n');
 console.log(JSON.stringify(report));
}finally{await browser.close();}
