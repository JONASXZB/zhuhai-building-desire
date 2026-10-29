import fs from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {validateR83Viewer} from '../scripts/build-web.mjs';
const root=import.meta.dirname+'/..';
if(!await validateR83Viewer(root))throw Error('R8.3 requires the accepted R8.2.14 model');
execFileSync(process.execPath,[root+'/源文件/build-viewer-r8214.mjs'],{cwd:root,stdio:'inherit'});
for(const script of ['build-r83-form-options.mjs','audit-r83-a2-plans.mjs','build-r83-service-transport.mjs','build-r83-bridge-fire-review.mjs','build-r83-priorities.mjs'])
 execFileSync(process.execPath,[root+'/scripts/'+script],{cwd:root,stdio:'inherit'});
const spec=JSON.parse(await fs.readFile(root+'/数据/R83/viewer.json','utf8'));
await fs.appendFile(root+'/发布/data.js','\nwindow.R83_DATA='+JSON.stringify(spec)+';\n');
const bridgeReview=JSON.parse(await fs.readFile(root+'/数据/R83/bridge-fire-review.json','utf8'));
await fs.appendFile(root+'/发布/data.js','\nwindow.R83_BRIDGE_FIRE='+JSON.stringify(bridgeReview)+';\n');
let html=await fs.readFile(root+'/发布/index.html','utf8');html=html.replace(/<title>[^<]*<\/title>/,'<title>海序 R8.3 · 未来科技地标</title>').replace('<i class="web-version">R8.2.14</i>','<i class="web-version">R8.3</i>').replace('<body ','<body data-r83-shell="true" ');await fs.writeFile(root+'/发布/index.html',html);
console.log(JSON.stringify({viewerVersion:'R8.3',modelVersion:spec.modelVersion,wholeSHA:spec.wholeSHA,geometryRebuilt:false}));
