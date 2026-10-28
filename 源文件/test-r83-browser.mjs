import {pathToFileURL} from 'node:url';
import fs from 'node:fs/promises';
const {chromium}=await import(pathToFileURL(process.env.HAIXU_PLAYWRIGHT_MODULE||'/opt/codex/runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs'));
const root=import.meta.dirname+'/..',offline=process.argv.includes('--offline');
const browser=await chromium.launch({executablePath:process.env.HAIXU_CHROME||'/usr/bin/chromium',headless:true,args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:1280,height:800}}),errors=[];page.on('pageerror',e=>errors.push(String(e)));
try{
 if(offline)await page.route('http**/*',r=>r.abort());
 const url=offline?pathToFileURL(root+'/海序_R8.3_未来科技地标_离线3D查看器.html').href:(process.env.HAIXU_TEST_URL||'http://127.0.0.1:8780')+'/';
 await page.goto(url,{waitUntil:'domcontentloaded',timeout:120000});try{await page.waitForFunction(()=>document.body.dataset.r83LightingReady==='true',null,{timeout:65000});}catch(e){console.log(JSON.stringify({errors,state:await page.evaluate(()=>({dataset:{...document.body.dataset},error:document.querySelector('#error')?.textContent,loading:document.querySelector('#loading')?.textContent}))}));throw e;}
 const before=await page.evaluate(()=>({version:window.R83_DATA.version,mode:window.HAIXU_R83_LIGHT.lighting.mode,stats:window.HAIXU_R83_FACADE.stats,model:window.R83_DATA.modelVersion}));
 if(before.version!=='R8.3'||before.model!=='R8.2.14'||before.stats.a1<4||before.stats.a2<4)throw Error(JSON.stringify(before));
 await page.locator('#r83NightToggle').click();const night=await page.evaluate(()=>({mode:window.HAIXU_R83_LIGHT.lighting.mode,display:window.HAIXU_R83_FACADE.group.visible}));
 if(night.mode!=='night'||!night.display)throw Error('night facade not visible');
 await page.waitForTimeout(1200);await fs.mkdir(root+'/预览图/R83',{recursive:true});await page.screenshot({path:root+'/预览图/R83/night.png'});
 await page.setViewportSize({width:390,height:844});if(!await page.locator('#r83NightToggle').isVisible())throw Error('mobile toggle hidden');
 await page.locator('#r83NightToggle').click();if(await page.evaluate(()=>window.HAIXU_R83_LIGHT.lighting.mode)!=='day')throw Error('day not restored');
 await page.evaluate(()=>window.HAI_XU_MASTER.select('a2f4'));await page.waitForFunction(()=>window.HAI_XU_MASTER.state.view==='a2f4',null,{timeout:120000});
 const floor=await page.evaluate(()=>{let n=0;window.HAI_XU_MASTER.models.a2f4.traverse(o=>{if(o.userData.role==='dining-chair')n++});return{chairs:n,accent:window.HAIXU_R83_FACADE.group.visible}});
 if(floor.chairs!==120||floor.accent||errors.length)throw Error(JSON.stringify({floor,errors}));
 const report={passed:true,offline,version:before.version,model:before.model,fixtures:before.stats.fixtures,night,floor,errors};await fs.mkdir(root+'/验证/R83',{recursive:true});await fs.writeFile(root+'/验证/R83/'+(offline?'offline-browser':'local-browser')+'.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report));
}finally{await browser.close();}
