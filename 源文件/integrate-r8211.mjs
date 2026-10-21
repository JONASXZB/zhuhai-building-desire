import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {gzipSync} from 'node:zlib';
import {fileURLToPath} from 'node:url';
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
export async function integrateR8211(root){
 const get=async p=>JSON.parse(await fs.readFile(path.join(root,p),'utf8')),gate=await get('验证/R8211/local-geometry.json'),bytes=await fs.readFile(path.join(root,'模型/R8211/patch-preview.glb'));
 if(!gate.passed||gate.validatedWholeSHA!==sha(bytes))throw Error('Exact current R8211 local geometry gate required');
 const patch=await get('数据/R8211/patch.json'),plans=await get('数据/R8211/plans.json'),study=await get('数据/R8211/toilet-study.json'),previous=await get('数据/R828/build.json'),assetUpdates={...previous.assetUpdates};
 const asset=async file=>{const b=await fs.readFile(file),url='/assets/'+sha(b)+'.glb';await fs.mkdir(path.join(root,'发布/assets'),{recursive:true});await fs.writeFile(root+'/发布'+url,b);return url;};
 const whole=await asset(path.join(root,'模型/R8211/patch-preview.glb'));
 for(const p of plans){const url=await asset(path.join(root,'模型/R8211/'+p.id+'.glb'));assetUpdates[p.id]=url;assetUpdates[p.viewId||p.id]=url;}
 const wholeCompressedSource='数据/R8211/whole-source.glb.gz';await fs.writeFile(path.join(root,wholeCompressedSource),gzipSync(bytes));
 const build={...patch,whole,wholeSHA:sha(bytes),modelVersion:'R8.2.11',sourceWholeR828:patch.sourceWhole,wholeCompressedSource,assetUpdates,updatedFloors:study.actualUpdatedFloors,publicRooms:study.publicRooms,overviewRootNames:previous.overviewRootNames,shaftStatus:'WITHDRAWN',privateHotelBathroomsRetained:48,professionalApproval:false};
 await fs.writeFile(path.join(root,'数据/R8211/build.json'),JSON.stringify(build,null,2)+'\n');
 const ignore=path.join(root,'.gitignore'),line='发布'+whole;if(!(await fs.readFile(ignore,'utf8')).includes(line))await fs.appendFile(ignore,'\n'+line+'\n');
 return {version:build.version,whole,updatedFloors:build.updatedFloors,publicRooms:build.publicRooms};
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===path.resolve(process.argv[1]))console.log(JSON.stringify(await integrateR8211(path.resolve(import.meta.dirname,'..'))));
