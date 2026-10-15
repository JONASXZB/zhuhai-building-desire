import fs from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {guardR827FirstFrame,downgradeR827FirstFrame} from './r827-render-readiness.mjs';
import {specialViewerHTML,R827_LOADING_HELPER} from './r827-viewer-shell.mjs';

const root=import.meta.dirname+'/..',get=async p=>JSON.parse(await fs.readFile(root+'/'+p));
const gate=await get('验证/R827/validation-report.json'),b=await get('数据/R827/build.json');
if(!gate.passed||gate.validatedWholeSHA!==b.whole.split('/').pop().replace('.glb',''))throw Error('Current R827 published geometry gate required');
const plans=await get('数据/R827/plans.json'),bridge=await get('数据/R827/bridge-study.json'),withdrawal=await get('数据/R827/withdrawal-study.json');
// Legacy builds can reuse cached app.js. Restore this version's valid guard to
// its predecessor before invoking that builder, then upgrade it exactly once.
const previousApp=await fs.readFile(root+'/发布/app.js','utf8');
if(previousApp.includes('/*R827_FIRST_FRAME_READINESS*/'))await fs.writeFile(root+'/发布/app.js',downgradeR827FirstFrame(previousApp));
execFileSync(process.execPath,[root+'/源文件/build-viewer-r826.mjs'],{cwd:root,stdio:'inherit'});
const data={version:'R8.2.7',plans:plans.map(p=>({...p,drawingUrl:'/drawings/R827/'+p.id+'.svg'})),assets:b.assetUpdates,bridge,withdrawal,overviewRootNames:b.overviewRootNames,approved:false,note:'待结构/消防/电梯专业确认',shaftStatus:'WITHDRAWN',uncoveredFloors:[22,23,24]};
let s=await fs.readFile(root+'/发布/data.js','utf8'),assets=JSON.parse(s.match(/window.ASSETS=(\{.*?\});/s)[1]);assets['whole.glb']=b.whole;s=s.replace(/window.ASSETS=\{.*?\};/s,'window.ASSETS='+JSON.stringify(assets)+';');
// Historical script files remain available. Only this current page's runtime
// payload disables old SV1/candidate controls and installs restored plans.
s+='\nwindow.R826_DATA=null;\nwindow.R827_DATA='+JSON.stringify(data)+';';
s+='\nif(window.R82_DATA)window.R82_DATA={...window.R82_DATA,shafts:{...window.R82_DATA.shafts,candidates:[],floors:[]}};';
s+='\nif(window.R824_DATA)window.R824_DATA.plans=window.R824_DATA.plans.map(p=>{const current=window.R827_DATA.plans.find(q=>q.id===p.id);return current?{...p,...current}:p;});';
const currentSpecial={cn:'R8.2.7 桥廊与楼层查看器',url:'/special/海序_R8.2.7_桥廊与楼层_专项查看器.html'},historical=JSON.parse(s.match(/window.CAMPUS_SPECIAL=(\[.*?\]);/s)[1]).filter(p=>/R8\.2\.4|R8\.1_|R7\.4_/.test(p.url));
s=s.replace(/window.CAMPUS_SPECIAL=\[.*?\];/s,'window.CAMPUS_SPECIAL='+JSON.stringify([currentSpecial,...historical])+';');
await fs.writeFile(root+'/发布/data.js',s);await fs.writeFile(root+'/发布/app.js',guardR827FirstFrame(await fs.readFile(root+'/发布/app.js','utf8')));
let drawingText=await fs.readFile(root+'/发布/drawings-index.js','utf8');const drawingRows=JSON.parse(drawingText.match(/window.FLOOR_DRAWINGS=(\[.*?\]);/s)[1]);
for(const p of data.plans){const row={id:p.viewId||p.id,floor:p.tower==='LINK'?'双塔 '+p.floor+'F':(p.tower||'A2')+' '+(p.floor<0?'B'+Math.abs(p.floor):p.floor+'F'),elevation:p.elevation,title:'R8.2.7 / '+p.name[0],url:p.drawingUrl,drawingVersion:'R8.2.7',modelVersion:'R8.2.7',type:'概念平面 / 待结构/消防/电梯专业确认',projection:'Metres; north=-Z'};const old=drawingRows.find(q=>q.id===row.id);if(old)Object.assign(old,row);else drawingRows.push(row);}
await fs.writeFile(root+'/发布/drawings-index.js',drawingText.replace(/window.FLOOR_DRAWINGS=\[.*?\];/s,'window.FLOOR_DRAWINGS='+JSON.stringify(drawingRows)+';'));
const css=await fs.readFile(root+'/源文件/r827-viewer-shell.css','utf8');let index=await fs.readFile(root+'/发布/index.html','utf8');index=index.replaceAll('R8.2.6','R8.2.7').replace('<body>','<body data-r827-shell="true">').replace('</head>','<style>'+css+'</style></head>').replace('<script src="/data.js">',R827_LOADING_HELPER+'<script src="/data.js">').replace('正在载入海序建筑…','正在读取海序建筑模型…').replace('首次打开需读取三维模型，请稍候','模型较大；加载完成后可按塔楼与用途选择楼层');
await fs.writeFile(root+'/发布/index.html',index);
await fs.writeFile(root+'/发布/special/r827-special-data.js','window.R827_DATA='+JSON.stringify(data)+';');
await fs.writeFile(root+'/发布/special/海序_R8.2.7_桥廊与楼层_专项查看器.html',specialViewerHTML({data,css}));
await createRequire(import.meta.url)('esbuild').build({entryPoints:[root+'/源文件/r827-special-viewer.mjs'],bundle:true,format:'iife',minify:true,target:'es2022',outfile:root+'/发布/special/r827-special.js'});
console.log(JSON.stringify({version:data.version,plans:plans.length,shaftStatus:data.shaftStatus,geometryRebuilt:false}));
