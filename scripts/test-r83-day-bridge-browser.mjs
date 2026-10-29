import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
const {chromium}=await import(pathToFileURL(process.env.HAIXU_PLAYWRIGHT_MODULE||'/opt/codex/runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs'));
const browser=await chromium.launch({executablePath:process.env.HAIXU_CHROME||'/usr/bin/chromium',headless:true,args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:390,height:844}}),errors=[];
page.on('pageerror',e=>errors.push(String(e)));
try {
 await page.goto((process.env.HAIXU_TEST_URL||'http://127.0.0.1:8781')+'/index.html',{waitUntil:'domcontentloaded',timeout:120000});
 await page.waitForFunction(()=>document.body.dataset.r7Ready==='true',null,{timeout:120000});
 const button=page.locator('#r83DaytimeFacadeToggle');
 assert.ok(await button.isVisible());
 assert.ok(await page.evaluate(()=>window.HAIXU_R83_FACADE.stats.daytimeCandidates>=8));
 await button.click(); assert.equal(await button.getAttribute('aria-pressed'),'false');
 await button.click(); assert.equal(await button.getAttribute('aria-pressed'),'true');
 await page.evaluate(()=>window.HAI_XU_MASTER.select('link22'));
 await page.waitForFunction(()=>!document.getElementById('r83BridgeFireNotice').hidden);
 assert.match(await page.locator('#r83BridgeFireNotice').innerText(),/STR-01.*ARC-01/s);
 assert.equal(await page.locator('#r83DaytimeFacadeControl').isVisible(),false);
 await page.evaluate(()=>window.HAI_XU_MASTER.select('link25'));
 await page.waitForFunction(()=>document.querySelector('#r83BridgeFireNotice strong').textContent.includes('25F'));
 assert.doesNotMatch(await page.locator('#r83BridgeFireNotice').innerText(),/ARC-01/);
 await page.evaluate(()=>window.HAI_XU_MASTER.select('whole'));
 await page.waitForFunction(()=>document.getElementById('r83BridgeFireNotice').hidden);
 assert.ok(await button.isVisible());
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
 assert.deepEqual(errors,[]);
 console.log(JSON.stringify({passed:true,daytimeToggle:true,bridge22:true,bridge25:true,mobileWidth:390,errors}));
} finally {await browser.close();}
