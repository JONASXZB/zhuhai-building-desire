import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {gzipSync} from 'node:zlib';
import {fileURLToPath} from 'node:url';
import {R827_VERSION} from './r827-withdrawal.mjs';
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');

export async function integrateR827(root){
 const get=async p=>JSON.parse(await fs.readFile(path.join(root,p),'utf8')),gate=await get('验证/R827/local-geometry.json'),bytes=await fs.readFile(path.join(root,'模型/R827/patch-preview.glb'));
 if(!gate.passed||gate.validatedWholeSHA!==sha(bytes))throw Error('Current R827 local geometry gate required');
 const patch=await get('数据/R827/patch.json'),plans=await get('数据/R827/plans.json'),assetUpdates={};
 const asset=async file=>{const b=await fs.readFile(file),url='/assets/'+sha(b)+'.glb';await fs.writeFile(root+'/发布'+url,b);return url;};
 const wholeFile=path.join(root,'模型/R827/海序_R8.2.7_完整双塔模型.glb');await fs.writeFile(wholeFile,bytes);
 const whole=await asset(wholeFile);for(const p of plans)assetUpdates[p.id]=await asset(path.join(root,'模型/R827/'+p.id+'.glb'));
 assetUpdates.p0overview=await asset(path.join(root,'模型/R827/bridge-overview.glb'));assetUpdates.p0special=await asset(path.join(root,'模型/R827/bridge-special.glb'));
 const wholeCompressedSource='数据/R827/whole-source.glb.gz';await fs.writeFile(path.join(root,wholeCompressedSource),gzipSync(bytes));
 const bridge=await get('数据/R827/bridge-study.json'),build={...patch,version:R827_VERSION,whole,assetUpdates,wholeCompressedSource,overviewRootNames:bridge.bridges.map(b=>b.rootName),shaftStatus:'WITHDRAWN',professionalApproval:false};
 await fs.writeFile(path.join(root,'数据/R827/build.json'),JSON.stringify(build,null,2)+'\n');
 const ignore=path.join(root,'.gitignore'),line='发布'+whole;if(!(await fs.readFile(ignore,'utf8')).includes(line))await fs.appendFile(ignore,'\n'+line+'\n');
 return {stage:'INTEGRATED',version:R827_VERSION,whole,floors:plans.length,shaftStatus:'WITHDRAWN',retainedBaseline:true};
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===path.resolve(process.argv[1]))console.log(JSON.stringify(await integrateR827(path.resolve(import.meta.dirname,'..'))));
