import {pathToFileURL} from 'node:url';
const {chromium}=await import(pathToFileURL(process.env.HAIXU_PLAYWRIGHT_MODULE||'/opt/codex/runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs')); 
import fs from 'node:fs/promises';
const root=import.meta.dirname+'/..',offline=process.argv.includes('--offline');
const browser=await chromium.launch({executablePath:process.env.HAIXU_CHROME||'/usr/bin/chromium',headless:true,args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:1100,height:750}}),errors=[];page.on('pageerror',e=>errors.push(String(e)));
try{
 if(offline)await page.route('http**/*',r=>r.abort());
 const url=offline?pathToFileURL(root+'/海序_R8.2.14_餐厅扩容与工程协调_离线3D查看器.html').href:(process.env.HAIXU_TEST_URL||'http://127.0.0.1:8779')+'/';
 await page.goto(url,{waitUntil:'domcontentloaded',timeout:120000});
 await page.waitForFunction(()=>document.body.dataset.r8214Ready==='true',null,{timeout:180000});
 await page.evaluate(()=>window.HAIXU_R8214_UI.focusDining());
 await page.waitForFunction(()=>window.HAI_XU_MASTER.state.view==='a2f4',null,{timeout:120000});
 const result=await page.evaluate(()=>{const a=window.HAI_XU_MASTER;let chairs=0;a.models.a2f4.traverse(o=>{if(o.userData.role==='dining-chair')chairs++});return {version:window.R8214_DATA.version,chairs,view:a.state.view,sha:window.R8214_DATA.wholeSHA};});
 if(result.version!=='R8.2.14'||result.chairs!==120||errors.length)throw Error(JSON.stringify({result,errors}));
 await fs.mkdir(root+'/验证/R8214',{recursive:true});await fs.writeFile(root+'/验证/R8214/'+(offline?'offline-browser':'local-browser')+'.json',JSON.stringify({passed:true,result,errors},null,2));console.log(JSON.stringify({passed:true,result}));
}finally{await browser.close();}
