import fs from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {guardR828FirstFrame,downgradeR828FirstFrame} from './r828-render-readiness.mjs';
import {specialViewerHTML} from './r828-viewer-shell.mjs';

const root=import.meta.dirname+'/..',get=async p=>JSON.parse(await fs.readFile(root+'/'+p));
const gate=await get('验证/R828/validation-report.json'),b=await get('数据/R828/build.json');
if(!gate.passed||gate.validatedWholeSHA!==b.whole.split('/').pop().replace('.glb',''))throw Error('Current R828 published geometry gate required');
const plans=await get('数据/R828/plans.json'),bridge=await get('数据/R828/bridge-study.json'),withdrawal=await get('数据/R828/withdrawal-study.json'),interior=await get('数据/R828/interior-study.json');
// Legacy builds can reuse cached app.js. Restore this version's valid guard to
// its predecessor before invoking that builder, then upgrade it exactly once.
const previousApp=await fs.readFile(root+'/发布/app.js','utf8');
if(previousApp.includes('/*R828_FIRST_FRAME_READINESS*/'))await fs.writeFile(root+'/发布/app.js',downgradeR828FirstFrame(previousApp));
execFileSync(process.execPath,[root+'/源文件/build-viewer-r827.mjs'],{cwd:root,stdio:'inherit'});
const currentAssets={...b.assetUpdates};
for(const p of plans){const asset=currentAssets[p.id]||currentAssets[p.viewId];if(!asset)throw Error('R828 plan asset missing '+p.id+' / '+p.viewId);currentAssets[p.id]=asset;}
const data={version:'R8.2.8',plans:plans.map(p=>({...p,drawingUrl:'/drawings/R828/'+p.id+'.svg'})),assets:currentAssets,bridge,withdrawal,interior,overviewRootNames:b.overviewRootNames,approved:false,note:'待结构/消防/电梯专业确认',shaftStatus:'WITHDRAWN',uncoveredFloors:[22,23,24]};
let s=await fs.readFile(root+'/发布/data.js','utf8'),assets=JSON.parse(s.match(/window.ASSETS=(\{.*?\});/s)[1]);assets['whole.glb']=b.whole;s=s.replace(/window.ASSETS=\{.*?\};/s,'window.ASSETS='+JSON.stringify(assets)+';');
// Historical script files remain available. Only this current page's runtime
// payload disables old SV1/candidate controls and installs restored plans.
s+='\nwindow.R826_DATA=null;\nwindow.R827_DATA=null;\nwindow.R828_DATA='+JSON.stringify(data)+';';
s+='\nif(window.R82_DATA)window.R82_DATA={...window.R82_DATA,shafts:{...window.R82_DATA.shafts,candidates:[],floors:[]}};';
s+='\nif(window.R824_DATA)window.R824_DATA.plans=window.R824_DATA.plans.map(p=>{const current=window.R828_DATA.plans.find(q=>q.id===p.id);return current?{...p,...current}:p;});';
const currentSpecial={cn:'R8.2.8 办公室内环境查看器',url:'/special/海序_R8.2.8_办公室内环境_专项查看器.html'},historical=JSON.parse(s.match(/window.CAMPUS_SPECIAL=(\[.*?\]);/s)[1]).filter(p=>/R8\.2\.4|R8\.1_|R7\.4_/.test(p.url));
s=s.replace(/window.CAMPUS_SPECIAL=\[.*?\];/s,'window.CAMPUS_SPECIAL='+JSON.stringify([currentSpecial,...historical])+';');
await fs.writeFile(root+'/发布/data.js',s);await fs.writeFile(root+'/发布/app.js',guardR828FirstFrame(await fs.readFile(root+'/发布/app.js','utf8')));
let drawingText=await fs.readFile(root+'/发布/drawings-index.js','utf8');const drawingRows=JSON.parse(drawingText.match(/window.FLOOR_DRAWINGS=(\[.*?\]);/s)[1]);
for(const p of data.plans){const row={id:p.viewId||p.id,floor:p.tower==='LINK'?'双塔 '+p.floor+'F':(p.tower||'A2')+' '+(p.floor<0?'B'+Math.abs(p.floor):p.floor+'F'),elevation:p.elevation,title:'R8.2.8 / '+p.name[0],url:p.drawingUrl,drawingVersion:'R8.2.8',modelVersion:'R8.2.8',type:'概念平面 / 待结构/消防/电梯专业确认',projection:'Metres; north=-Z'};const old=drawingRows.find(q=>q.id===row.id);if(old)Object.assign(old,row);else drawingRows.push(row);}
await fs.writeFile(root+'/发布/drawings-index.js',drawingText.replace(/window.FLOOR_DRAWINGS=\[.*?\];/s,'window.FLOOR_DRAWINGS='+JSON.stringify(drawingRows)+';'));
const css=await fs.readFile(root+'/源文件/r827-viewer-shell.css','utf8');let index=await fs.readFile(root+'/发布/index.html','utf8');index=index.replaceAll('R8.2.7','R8.2.8').replace('<body data-r827-shell="true">','<body data-r827-shell="true" data-r828-shell="true">');
await fs.writeFile(root+'/发布/index.html',index);
await fs.writeFile(root+'/发布/special/r828-special-data.js','window.R828_DATA='+JSON.stringify(data)+';');
await fs.writeFile(root+'/发布/special/海序_R8.2.8_办公室内环境_专项查看器.html',specialViewerHTML({data,css}));
await createRequire(import.meta.url)('esbuild').build({entryPoints:[root+'/源文件/r828-special-viewer.mjs'],bundle:true,format:'iife',minify:true,target:'es2022',outfile:root+'/发布/special/r828-special.js'});
console.log(JSON.stringify({version:data.version,plans:plans.length,shaftStatus:data.shaftStatus,geometryRebuilt:false}));
