import fs from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {validateR8210Viewer} from '../scripts/build-web.mjs';

const root=import.meta.dirname+'/..';
if(!await validateR8210Viewer(root))throw Error('R8210 viewer manifest required');
const manifest=JSON.parse(await fs.readFile(root+'/数据/R8210/viewer.json','utf8'));
const gate=JSON.parse(await fs.readFile(root+'/验证/R828/validation-report.json','utf8'));
if(!gate.passed||gate.validatedWholeSHA!==manifest.wholeSHA)throw Error('R8210 requires the exact accepted R828 validation gate');

// The previous builder is the supported compatibility path. Its archived
// specialist outputs are restored byte-for-byte, even if that build fails.
const archived=['r828-special.js','r828-special-data.js','海序_R8.2.8_办公室内环境_专项查看器.html',
  'r829-special.js','r829-special-data.js','海序_R8.2.9_流畅查看_专项查看器.html'];
const snapshot=await Promise.all(archived.map(async name=>[name,await fs.readFile(root+'/发布/special/'+name)]));
try{
  execFileSync(process.execPath,[root+'/源文件/build-viewer-r829.mjs'],{cwd:root,stdio:'inherit'});
}finally{
  await Promise.all(snapshot.map(([name,bytes])=>fs.writeFile(root+'/发布/special/'+name,bytes)));
}

const entry='海序_R8.2.10_整栋流畅查看_专项查看器.html';
let data=await fs.readFile(root+'/发布/data.js','utf8');
data+='\nwindow.R8210_DATA='+JSON.stringify(manifest)+';';
const specials=JSON.parse(data.match(/window.CAMPUS_SPECIAL=(\[.*?\]);/s)[1]);
specials.unshift({cn:'R8.2.10 整栋流畅查看',url:'/special/'+entry});
data=data.replace(/window.CAMPUS_SPECIAL=\[.*?\];/s,'window.CAMPUS_SPECIAL='+JSON.stringify(specials)+';');
await fs.writeFile(root+'/发布/data.js',data);

let html=await fs.readFile(root+'/发布/index.html','utf8');
html=html.replaceAll('R8.2.9','R8.2.10')
  .replace(/<title>[^<]*<\/title>/,'<title>海序 R8.2.10 · 整栋流畅查看</title>')
  .replace('<body data-r829-shell="true"','<body data-r8210-shell="true" data-r829-shell="true"');
await fs.writeFile(root+'/发布/index.html',html);

let specialist=await fs.readFile(root+'/发布/special/海序_R8.2.9_流畅查看_专项查看器.html','utf8');
specialist=specialist.replaceAll('R8.2.9','R8.2.10')
  .replace(/<title>[^<]*<\/title>/,'<title>海序 R8.2.10 · 整栋流畅查看专项</title>')
  .replace('</head>','<script>window.R8210_DATA='+JSON.stringify(manifest)+';</script></head>');
await fs.writeFile(root+'/发布/special/'+entry,specialist);
console.log(JSON.stringify({version:manifest.version,modelVersion:manifest.modelVersion,
  wholeSHA:manifest.wholeSHA,geometryRebuilt:false,archivedSpecialistsPreserved:archived.length}));
