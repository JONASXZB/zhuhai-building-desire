import fs from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
const root=import.meta.dirname+'/..',base=process.env.HAIXU_TEST_URL||'http://127.0.0.1:8789';
const get=async p=>JSON.parse(await fs.readFile(root+'/'+p,'utf8'));
const plans=await get('数据/R828/plans.json'),before=await get('数据/R827/build.json'),older=await get('数据/R824/build.json'),current=await get('数据/R828/build.json');
const {chromium}=await import(pathToFileURL(process.env.HAIXU_PLAYWRIGHT_MODULE||'/Users/jonas/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs'));
const browser=await chromium.launch({executablePath:process.env.HAIXU_CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']}),records=[],errors=[];
await fs.mkdir(root+'/预览图/R828',{recursive:true});
try{
 for(const id of ['a1f7','a2f7','a2f20']){
  const p=plans.find(p=>p.id===id),oldAsset=before.assetUpdates[id]||older.assetUpdates[id]||older.assetUpdates[p.viewId];
  if(!oldAsset)throw Error('Missing actual pre-update asset '+id);
  const page=await browser.newPage({viewport:{width:1300,height:900},deviceScaleFactor:1});page.setDefaultTimeout(60000);page.on('pageerror',e=>errors.push(String(e)));
  await page.goto(base+'/special/'+encodeURIComponent('海序_R8.2.8_办公室内环境_专项查看器.html')+'#'+id,{waitUntil:'domcontentloaded'});
  await page.waitForFunction(id=>document.body.dataset.r828Ready==='true'&&document.body.dataset.floor===id,id,{timeout:180000});
  const afterAsset=await page.evaluate(id=>window.R828_DATA.assets[id],id);
  const camera={position:[p.focusViews.INTERIOR.target[0]+2.8,p.elevation+3.3,p.focusViews.INTERIOR.target[2]-3.6],target:[p.focusViews.INTERIOR.target[0],p.elevation+1.15,p.focusViews.INTERIOR.target[2]]};
  async function capture(label){
   const rendered=await page.evaluate(camera=>{const a=window.HAIXU_R828_SPECIAL;a.state.ceiling=false;a.state.glass=false;a.state.walls=false;a.state.core=false;a.state.mep=false;a.state.lighting=true;a.apply();a.controls.target.fromArray(camera.target);a.camera.position.fromArray(camera.position);a.camera.lookAt(a.controls.target);a.controls.update();a.renderCadence.invalidate('actual-model-comparison');return a.renderCadence.stats.rendered;},camera);
   await page.waitForFunction(n=>window.HAIXU_R828_SPECIAL.renderCadence.stats.rendered>n,rendered,{timeout:60000,polling:100});
   const path='预览图/R828/'+id+'-'+label+'.png';await page.locator('#canvas canvas').screenshot({path:root+'/'+path});return path;
  }
  const afterImage=await capture('after');
  await page.evaluate(async({id,url})=>{const a=window.HAIXU_R828_SPECIAL,old=a.models[id];old.parent.remove(old);delete a.models[id];window.R828_DATA.assets[id]=url;await a.select(id);},{id,url:oldAsset});
  const beforeImage=await capture('before');
  records.push({id,beforeAsset:oldAsset,afterAsset,camera,beforeImage,afterImage,sourceMode:'Actual retained GLB resources, same viewer/camera/layers; comparison-page runtime asset override only',visuallyReviewed:false});
  await page.close();console.log(JSON.stringify({captured:id,before:oldAsset,after:afterAsset}));
 }
}finally{await browser.close();}
await fs.writeFile(root+'/验证/R828/interior-comparison.json',JSON.stringify({version:'R8.2.8',validatedWholeSHA:current.whole.split('/').pop().replace('.glb',''),records,errors,professionalApproval:false},null,2)+'\n');
if(errors.length)throw Error(errors.join('\n'));
