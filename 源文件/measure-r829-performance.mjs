import fs from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
const root=import.meta.dirname+'/..',arg=name=>{const i=process.argv.indexOf('--'+name);return i<0?null:process.argv[i+1];};
const label=arg('label')||'after',target=arg('target')||'main',base=process.env.HAIXU_TEST_URL||'http://127.0.0.1:8789';
const {chromium}=await import(pathToFileURL(process.env.HAIXU_PLAYWRIGHT_MODULE||'/Users/jonas/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs'));
const browser=await chromium.launch({executablePath:process.env.HAIXU_CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:960,height:640},deviceScaleFactor:1}),errors=[];
page.on('pageerror',e=>errors.push(String(e)));page.setDefaultTimeout(60000);
await page.addInitScript(()=>{window.__R829_MEASURE={longTasks:[],frames:[]};try{new PerformanceObserver(list=>{for(const e of list.getEntries())window.__R829_MEASURE.longTasks.push({start:e.startTime,duration:e.duration});}).observe({type:'longtask',buffered:true});}catch{}});
const specialist=target.includes('special'),offline=target.startsWith('offline'),version=label==='before'?'8':'9',special='海序_R8.2.'+version+'_'+(version==='8'?'办公室内环境':'流畅查看')+'_专项查看器.html';
if(offline)await page.route('http**/*',r=>r.abort());
const main='海序_R8.2.'+version+'_'+(version==='8'?'办公室内环境':'流畅查看')+'_离线3D查看器.html';
const url=offline?pathToFileURL(root+'/'+(specialist?'专项查看器/'+special:main)).href:specialist?base+'/special/'+encodeURIComponent(special)+'#a2f7':base+'/';
const results=[];
try{
 await page.goto(url,{waitUntil:'domcontentloaded'});
 await page.waitForFunction(s=>document.body.dataset.error||document.body.dataset.r7Error||(s?document.body.dataset.r828Ready==='true':document.body.dataset.r7Ready==='true'&&document.body.dataset.r828Ready==='true'),specialist,{timeout:240000});
 const initError=await page.evaluate(()=>document.body.dataset.error||document.body.dataset.r7Error);if(initError)throw Error(initError);
 const apiReadyMs=await page.evaluate(()=>performance.now());
 await page.waitForFunction(s=>(s?window.HAIXU_R828_SPECIAL:window.HAI_XU_MASTER).renderer.info.render.calls>0,specialist,{timeout:120000});
 const startup=await page.evaluate(s=>{
  const a=s?window.HAIXU_R828_SPECIAL:window.HAI_XU_MASTER,m=window.__R829_MEASURE,r=a.renderer,gl=r.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info');
  const render=r.render.bind(r);r.render=(scene,camera)=>{const start=performance.now();const result=render(scene,camera),id=s?a.state.id:a.state.view,view=a.models[id]?.parent===scene&&a.models[id].visible?id:Object.entries(a.models).find(([,g])=>g.parent===scene&&g.visible)?.[0];m.frames.push({view,start,duration:performance.now()-start,calls:r.info.render.calls,triangles:r.info.render.triangles,ratio:r.getPixelRatio()});return result;};
  return{readyMs:performance.now(),longTasks:m.longTasks.slice(),hardware:ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER),offline:window.HAIXU_OFFLINE_RUNTIME?.report()||(window.HAIXU_OFFLINE_ASSETS?{legacyEagerAssets:Object.keys(window.HAIXU_OFFLINE_ASSETS).length,dataUriCharacters:Object.values(window.HAIXU_OFFLINE_ASSETS).reduce((n,s)=>n+String(s).length,0)}:null)};
 },specialist);
 startup.apiReadyMs=apiReadyMs;console.log(JSON.stringify({phase:'ready',label,target,readyMs:startup.readyMs,apiReadyMs}));
 const ids=arg('startup-only')==='true'?[]:specialist?['a2f7','a2f20','a1f7','a2f7']:['a2f7','a2f20','client7','a2f7'];
 for(const id of ids){
  const begin=await page.evaluate(async({id,specialist})=>{const m=window.__R829_MEASURE,t=performance.now(),before=m.frames.length;await(specialist?window.HAIXU_R828_SPECIAL.select(id):window.HAIXU_R828_UI.select(id));return{start:t,selectMs:performance.now()-t,before};},{id,specialist});
  await page.waitForFunction(({n,id})=>window.__R829_MEASURE.frames.slice(n).some(f=>f.view===id),{n:begin.before,id},{timeout:120000});
  const row=await page.evaluate(({id,specialist,begin})=>{const m=window.__R829_MEASURE,a=specialist?window.HAIXU_R828_SPECIAL:window.HAI_XU_MASTER,g=a.models[id];let modelNodes=0,visibleMeshes=0,sceneNodes=0;g.traverse(o=>{modelNodes++;if(o.isMesh){for(let p=o;p;p=p.parent)if(!p.visible)return;visibleMeshes++;}});const scene=specialist?(a.scene||g.parent):g.parent;scene?.traverse(()=>sceneNodes++);const frame=m.frames.slice(begin.before).find(f=>f.view===id);return{id,selectMs:begin.selectMs,firstFrameMs:frame.start+frame.duration-begin.start,renderMs:frame.duration,drawCalls:frame.calls,triangles:frame.triangles,modelNodes,visibleMeshes,sceneNodes,longTasks:m.longTasks.filter(t=>t.start>=begin.start)};},{id,specialist,begin});
  results.push(row);console.log(JSON.stringify({phase:'switch',...row,longTasks:row.longTasks.length}));
 }
 const motion=await page.evaluate(async s=>{const a=s?window.HAIXU_R828_SPECIAL:window.HAI_XU_MASTER,m=window.__R829_MEASURE,start=performance.now(),n=m.frames.length;if(s){a.controls.autoRotate=true;const tick=()=>{if(a.controls.autoRotate){a.controls.update();a.renderCadence.invalidate('measured-rotation');requestAnimationFrame(tick);}};requestAnimationFrame(tick);}else{a.state.rotate=true;window.HAIXU_R828_UI.renderCadence.invalidate('measured-rotation');}
  await new Promise(r=>setTimeout(r,3000));if(s)a.controls.autoRotate=false;else a.state.rotate=false;const elapsed=performance.now()-start,f=m.frames.slice(n),intervals=f.slice(1).map((x,i)=>x.start-f[i].start).sort((a,b)=>a-b),durations=f.map(x=>x.duration).sort((a,b)=>a-b),pct=(xs,p)=>xs.length?xs[Math.min(xs.length-1,Math.ceil(xs.length*p)-1)]:null;
  return{elapsedMs:elapsed,frames:f.length,fps:f.length/elapsed*1000,p50FrameIntervalMs:pct(intervals,.5),p95FrameIntervalMs:pct(intervals,.95),p95RenderMs:pct(durations,.95),pixelRatios:[...new Set(f.map(f=>f.ratio))],longTasks:m.longTasks.filter(x=>x.start>=start)};
 },specialist);
 const offlineStats=await page.evaluate(()=>window.HAIXU_OFFLINE_RUNTIME?.report()||(window.HAIXU_OFFLINE_ASSETS?{legacyEagerAssets:Object.keys(window.HAIXU_OFFLINE_ASSETS).length,dataUriCharacters:Object.values(window.HAIXU_OFFLINE_ASSETS).reduce((n,s)=>n+String(s).length,0)}:null));
 let drag=null;
 if(arg('startup-only')!=='true'){
  const b=await page.locator(specialist?'#canvas':'#stage').boundingBox(),mark=await page.evaluate(()=>({start:performance.now(),n:window.__R829_MEASURE.frames.length}));
  await page.mouse.move(b.x+b.width*.45,b.y+b.height*.5);await page.mouse.down();const gestureStart=Date.now();
  for(let i=1;i<=20;i++){await page.mouse.move(b.x+b.width*(.45+.2*i/20),b.y+b.height*(.5-.06*i/20));const remaining=gestureStart+i*50-Date.now();if(remaining>0)await new Promise(r=>setTimeout(r,remaining));}
  await page.mouse.up();
  drag=await page.evaluate(mark=>{const m=window.__R829_MEASURE,frames=m.frames.slice(mark.n),gaps=frames.slice(1).map((x,i)=>x.start-frames[i].start).sort((a,b)=>a-b);return{elapsedMs:performance.now()-mark.start,frames:frames.length,p95FrameIntervalMs:gaps.length?gaps[Math.ceil(gaps.length*.95)-1]:null,pixelRatios:[...new Set(frames.map(f=>f.ratio))],longTasks:m.longTasks.filter(t=>t.start>=mark.start)};},mark);
 }
 const report={version:'R8.2.9',label,target,method:'Same local Chrome SwiftShader, 960x640, deviceScaleFactor 1; real model first frame and matching model-switch frame, existing auto rotation, and 20 pointer steps scheduled over 1000ms (slow input acknowledgement may exceed that duration). Software-rendering evidence, not a hardware FPS guarantee.',url,startup,switches:results,motion,drag,offlineStats,errors,measuredAt:new Date().toISOString()};
 await fs.mkdir(root+'/验证/R829',{recursive:true});await fs.writeFile(root+'/验证/R829/performance-'+label+'-'+target+'.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({phase:'complete',label,target,motion:{...motion,longTasks:motion.longTasks.length},errors}));
 if(errors.length)throw Error(errors.join('\n'));
}finally{await browser.close();}
