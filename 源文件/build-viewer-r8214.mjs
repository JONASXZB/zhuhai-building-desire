import fs from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {specialViewerHTML} from './r828-viewer-shell.mjs';
const root=import.meta.dirname+'/..',get=async p=>JSON.parse(await fs.readFile(root+'/'+p,'utf8')),build=await get('数据/R8214/build.json'),gate=await get('验证/R8214/validation-report.json');
if(!gate.passed||gate.validatedWholeSHA!==build.wholeSHA)throw Error('Accepted R8214 published geometry required');
execFileSync('python3',[root+'/scripts/build-r8214-coordination.py'],{cwd:root,stdio:'inherit'});execFileSync('python3',[root+'/scripts/report-r8214.py'],{cwd:root,stdio:'inherit'});
const names=(await fs.readdir(root+'/发布/special')).filter(n=>!n.includes('r8214')&&!n.includes('R8.2.14')),snapshot=await Promise.all(names.map(async n=>[n,await fs.readFile(root+'/发布/special/'+n)]));
try{execFileSync(process.execPath,[root+'/源文件/build-viewer-r8213.mjs'],{cwd:root,stdio:'inherit'});}finally{for(const[n,b]of snapshot)await fs.writeFile(root+'/发布/special/'+n,b);}
let s=await fs.readFile(root+'/发布/data.js','utf8'),previous=JSON.parse(s.match(/window.R8213_DATA=(\{.*?\});/s)[1]);
const plans=await get('数据/R8214/plans.json'),coordination=await get('数据/R8214/coordination.json'),assets={...previous.assets,...build.assetUpdates},data={...previous,version:'R8.2.14',modelVersion:'R8.2.14',whole:build.whole,wholeSHA:build.wholeSHA,plans:plans.map(p=>p.id==='a2f4'?{...p,drawingUrl:'/drawings/R8214/a2f4.svg'}:p),assets,coordination};
const aliases='window.R8213_DATA=window.R8214_DATA;window.R8212_DATA=window.R8214_DATA;window.R8211_DATA=window.R8214_DATA;window.R828_DATA=window.R8214_DATA;';
const mainAssets=JSON.parse(s.match(/window.ASSETS=(\{.*?\});/s)[1]);mainAssets['whole.glb']=build.whole;
// Replace every known current whole/floor address, leaving archived specialist files intact.
s=s.replace(/window.ASSETS=\{.*?\};/s,'window.ASSETS='+JSON.stringify(mainAssets)+';');
s+='\nwindow.R8214_DATA='+JSON.stringify(data)+';'+aliases+'\n';
s+='if(window.R824_DATA)window.R824_DATA.plans=window.R824_DATA.plans.map(p=>window.R8214_DATA.plans.find(q=>q.id===p.id)||p);';
const specialName='海序_R8.2.14_餐厅扩容与工程协调_专项查看器.html',specials=JSON.parse(s.match(/window.CAMPUS_SPECIAL=(\[.*?\]);/s)[1]);specials.unshift({cn:'R8.2.14 餐厅扩容与工程协调',url:'/special/'+specialName});s=s.replace(/window.CAMPUS_SPECIAL=\[.*?\];/s,'window.CAMPUS_SPECIAL='+JSON.stringify(specials)+';');await fs.writeFile(root+'/发布/data.js',s);
let html=await fs.readFile(root+'/发布/index.html','utf8');html=html.replaceAll('R8.2.13','R8.2.14').replace(/<title>[^<]*<\/title>/,'<title>海序 R8.2.14 · 餐厅扩容与工程协调</title>').replace('<body ','<body data-r8214-shell="true" ');await fs.writeFile(root+'/发布/index.html',html);
let special=specialViewerHTML({data,css:await fs.readFile(root+'/源文件/r827-viewer-shell.css','utf8')}).replaceAll('r828-special-data.js','r8214-special-data.js').replaceAll('r828-special.js','r8214-special.js').replaceAll('R8.2.8','R8.2.14').replace('<body ','<body data-r8214-shell="true" data-r8213-shell="true" data-r8212-shell="true" ');
await fs.writeFile(root+'/发布/special/'+specialName,special);await fs.writeFile(root+'/发布/special/r8214-special-data.js','window.R8214_DATA='+JSON.stringify(data)+';'+aliases);
await createRequire(import.meta.url)('esbuild').build({entryPoints:[root+'/源文件/r829-special-viewer.mjs'],bundle:true,format:'iife',minify:true,target:'es2022',outfile:root+'/发布/special/r8214-special.js'});
let index=await fs.readFile(root+'/发布/drawings-index.js','utf8'),rows=JSON.parse(index.match(/window.FLOOR_DRAWINGS=(\[.*?\]);/s)[1]),p=plans.find(p=>p.id==='a2f4'),row={id:p.viewId||p.id,floor:'A2 4F',elevation:p.elevation,title:'R8.2.14 / 120席员工餐厅',url:'/drawings/R8214/a2f4.svg',drawingVersion:'R8.2.14',modelVersion:'R8.2.14',type:'概念平面 / 待专业复核',projection:'Metres; north=-Z'};
const old=rows.find(r=>r.id===row.id);if(old)Object.assign(old,row);else rows.push(row);await fs.writeFile(root+'/发布/drawings-index.js',index.replace(/window.FLOOR_DRAWINGS=\[.*?\];/s,'window.FLOOR_DRAWINGS='+JSON.stringify(rows)+';'));
console.log(JSON.stringify({version:'R8.2.14',modelSHA:build.wholeSHA,archivedSpecialFilesPreserved:names.length,geometryRebuilt:false}));
