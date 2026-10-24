import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {gzipSync} from 'node:zlib';
import {fileURLToPath} from 'node:url';
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
export async function integrateR8212(root){
 const get=async p=>JSON.parse(await fs.readFile(path.join(root,p),'utf8')),gate=await get('验证/R8212/validation-report.json'),bytes=await fs.readFile(path.join(root,'模型/R8212/patch-preview.glb'));
 if(!gate.passed||gate.validatedWholeSHA!==sha(bytes))throw Error('Exact current R8212 geometry gate required');
 const patch=await get('数据/R8212/patch.json'),plans=await get('数据/R8212/plans.json'),previous=await get('数据/R8211/build.json'),assetUpdates={...previous.assetUpdates},p=plans.find(p=>p.id==='a2f20');
 const asset=async file=>{const b=await fs.readFile(file),url='/assets/'+sha(b)+'.glb';await fs.mkdir(path.join(root,'发布/assets'),{recursive:true});await fs.writeFile(root+'/发布'+url,b);return url;};
 const whole=await asset(path.join(root,'模型/R8212/patch-preview.glb')),floor=await asset(path.join(root,'模型/R8212/a2f20.glb'));assetUpdates[p.id]=floor;assetUpdates[p.viewId||p.id]=floor;
 const wholeCompressedSource='数据/R8212/whole-source.glb.gz';await fs.writeFile(path.join(root,wholeCompressedSource),gzipSync(bytes));
 const build={...patch,whole,wholeSHA:sha(bytes),modelVersion:'R8.2.12',sourceWholeR8211:patch.sourceWhole,wholeCompressedSource,assetUpdates,updatedFloors:1,overviewRootNames:previous.overviewRootNames,shaftStatus:'WITHDRAWN',professionalApproval:false};
 await fs.writeFile(path.join(root,'数据/R8212/build.json'),JSON.stringify(build,null,2)+'\n');
 const ignore=path.join(root,'.gitignore'),line='发布'+whole;if(!(await fs.readFile(ignore,'utf8')).includes(line))await fs.appendFile(ignore,'\n'+line+'\n');
 return {version:build.version,whole,floor,updatedFloors:1};
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===path.resolve(process.argv[1]))console.log(JSON.stringify(await integrateR8212(path.resolve(import.meta.dirname,'..'))));
