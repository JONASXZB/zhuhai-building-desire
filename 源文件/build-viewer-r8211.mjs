import fs from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {validateR8211Model} from '../scripts/build-web.mjs';
import {specialViewerHTML} from './r828-viewer-shell.mjs';
const root=import.meta.dirname+'/..',read=async p=>JSON.parse(await fs.readFile(root+'/'+p,'utf8'));
if(!await validateR8211Model(root))throw Error('R8211 accepted model required');
const build=await read('数据/R8211/build.json'),plans=await read('数据/R8211/plans.json'),toiletStudy=await read('数据/R8211/toilet-study.json');
const archived=['r828-special.js','r828-special-data.js','海序_R8.2.8_办公室内环境_专项查看器.html','r829-special.js','r829-special-data.js','海序_R8.2.9_流畅查看_专项查看器.html','海序_R8.2.10_整栋流畅查看_专项查看器.html'];
const snapshot=await Promise.all(archived.map(async n=>[n,await fs.readFile(root+'/发布/special/'+n)]));
try{execFileSync(process.execPath,[root+'/源文件/build-viewer-r8210.mjs'],{cwd:root,stdio:'inherit'});}
finally{await Promise.all(snapshot.map(([n,b])=>fs.writeFile(root+'/发布/special/'+n,b)));}
let s=await fs.readFile(root+'/发布/data.js','utf8');
const old=JSON.parse(s.match(/window.R828_DATA=(\{.*?\});/s)[1]),assets={...old.assets,...build.assetUpdates};
for(const p of plans){const a=assets[p.id]||assets[p.viewId];if(!a)throw Error('Current toilet floor asset missing '+p.id);assets[p.id]=a;}
const updated=new Set(toiletStudy.updatedFloors.map(p=>p.id)),data={...old,version:'R8.2.11',modelVersion:'R8.2.11',whole:build.whole,wholeSHA:build.whole.split('/').pop().replace('.glb',''),plans:plans.map(p=>({...p,drawingUrl:updated.has(p.id)?'/drawings/R8211/'+p.id+'.svg':p.drawingUrl||'/drawings/R828/'+p.id+'.svg'})),assets,toiletStudy,note:'待建筑/给排水/机电/无障碍专业确认；待结构/消防/电梯专业确认'};
const mainAssets=JSON.parse(s.match(/window.ASSETS=(\{.*?\});/s)[1]);mainAssets['whole.glb']=build.whole;s=s.replace(/window.ASSETS=\{.*?\};/s,'window.ASSETS='+JSON.stringify(mainAssets)+';');
s+='\nwindow.R8211_DATA='+JSON.stringify(data)+';\nwindow.R828_DATA=window.R8211_DATA;';
s+='\nif(window.R824_DATA)window.R824_DATA.plans=window.R824_DATA.plans.map(p=>{const current=window.R8211_DATA.plans.find(q=>q.id===p.id);return current?{...p,...current}:p;});';
const entry='海序_R8.2.11_A2公共卫生间_专项查看器.html',specials=JSON.parse(s.match(/window.CAMPUS_SPECIAL=(\[.*?\]);/s)[1]);specials.unshift({cn:'R8.2.11 A2公共卫生间',url:'/special/'+entry});s=s.replace(/window.CAMPUS_SPECIAL=\[.*?\];/s,'window.CAMPUS_SPECIAL='+JSON.stringify(specials)+';');await fs.writeFile(root+'/发布/data.js',s);
let html=await fs.readFile(root+'/发布/index.html','utf8');html=html.replaceAll('R8.2.10','R8.2.11').replace(/<title>[^<]*<\/title>/,'<title>海序 R8.2.11 · A2公共卫生间</title>').replace('<body data-r8210-shell="true"','<body data-r8211-shell="true" data-r8210-shell="true"');await fs.writeFile(root+'/发布/index.html',html);
const css=await fs.readFile(root+'/源文件/r827-viewer-shell.css','utf8');let special=specialViewerHTML({data,css}).replaceAll('r828-special-data.js','r8211-special-data.js').replaceAll('r828-special.js','r8211-special.js').replaceAll('R8.2.8','R8.2.11').replace(/<title>[^<]*<\/title>/,'<title>海序 R8.2.11 · A2公共卫生间专项</title>');
special=special.replace('<body data-r827-shell="true"','<body data-r8211-shell="true" data-r827-shell="true"');
await fs.writeFile(root+'/发布/special/r8211-special-data.js','window.R8211_DATA='+JSON.stringify(data)+';window.R828_DATA=window.R8211_DATA;');await fs.writeFile(root+'/发布/special/'+entry,special);
await createRequire(import.meta.url)('esbuild').build({entryPoints:[root+'/源文件/r829-special-viewer.mjs'],bundle:true,format:'iife',minify:true,target:'es2022',outfile:root+'/发布/special/r8211-special.js'});
let text=await fs.readFile(root+'/发布/drawings-index.js','utf8'),rows=JSON.parse(text.match(/window.FLOOR_DRAWINGS=(\[.*?\]);/s)[1]);
for(const p of data.plans.filter(p=>updated.has(p.id))){const row={id:p.viewId||p.id,floor:'A2 '+(p.floor<0?'B'+Math.abs(p.floor):p.floor+'F'),elevation:p.elevation,title:'R8.2.11 / 公共卫生间概念',url:p.drawingUrl,drawingVersion:'R8.2.11',modelVersion:'R8.2.11',type:'概念平面 / 待建筑/给排水/机电/无障碍专业确认',projection:'Metres; north=-Z'};const previous=rows.find(q=>q.id===row.id);if(previous)Object.assign(previous,row);else rows.push(row);}
await fs.writeFile(root+'/发布/drawings-index.js',text.replace(/window.FLOOR_DRAWINGS=\[.*?\];/s,'window.FLOOR_DRAWINGS='+JSON.stringify(rows)+';'));
console.log(JSON.stringify({version:data.version,wholeSHA:data.wholeSHA,updatedToiletFloors:updated.size,archivedSpecialistsPreserved:archived.length,geometryRebuilt:false}));
