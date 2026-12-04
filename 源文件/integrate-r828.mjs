import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {gzipSync} from 'node:zlib';
import {fileURLToPath} from 'node:url';
import {R828_VERSION} from './r828-interior.mjs';
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
export async function integrateR828(root){
 const get=async p=>JSON.parse(await fs.readFile(path.join(root,p),'utf8')),gate=await get('验证/R828/local-geometry.json'),bytes=await fs.readFile(path.join(root,'模型/R828/patch-preview.glb'));
 if(!gate.passed||gate.validatedWholeSHA!==sha(bytes))throw Error('Current R828 local geometry gate required');
 const patch=await get('数据/R828/patch.json'),plans=await get('数据/R828/plans.json'),study=await get('数据/R828/interior-study.json'),bridge=await get('数据/R828/bridge-study.json'),assetUpdates={};
 const asset=async file=>{const b=await fs.readFile(file),url='/assets/'+sha(b)+'.glb';await fs.mkdir(path.join(root,'发布/assets'),{recursive:true});await fs.writeFile(root+'/发布'+url,b);return url;};
 const wholeFile=path.join(root,'模型/R828/海序_R8.2.8_完整双塔模型.glb');await fs.writeFile(wholeFile,bytes);
 const whole=await asset(wholeFile);for(const p of plans){const url=await asset(path.join(root,'模型/R828/'+p.id+'.glb'));assetUpdates[p.id]=url;assetUpdates[p.viewId||p.id]=url;}
 assetUpdates.p0overview=await asset(path.join(root,'模型/R828/bridge-overview.glb'));assetUpdates.p0special=await asset(path.join(root,'模型/R828/bridge-special.glb'));
 const wholeCompressedSource='数据/R828/whole-source.glb.gz';await fs.writeFile(path.join(root,wholeCompressedSource),gzipSync(bytes));
 const build={...patch,version:R828_VERSION,whole,assetUpdates,wholeCompressedSource,overviewRootNames:bridge.bridges.map(b=>b.rootName),shaftStatus:'WITHDRAWN',updatedFloors:study.actualUpdatedFloors,furnitureAssemblies:study.actualFurnitureAssemblies,lightGroups:study.actualLightGroups,lightFixtures:study.actualLightFixtures,professionalApproval:false};
 await fs.writeFile(path.join(root,'数据/R828/build.json'),JSON.stringify(build,null,2)+'\n');
 const ignore=path.join(root,'.gitignore'),line='发布'+whole;if(!(await fs.readFile(ignore,'utf8')).includes(line))await fs.appendFile(ignore,'\n'+line+'\n');
 return {stage:'INTEGRATED',version:R828_VERSION,whole,plans:plans.length,updatedFloors:study.actualUpdatedFloors,assemblies:study.actualFurnitureAssemblies,fixtures:study.actualLightFixtures,shaftStatus:'WITHDRAWN'};
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===path.resolve(process.argv[1]))console.log(JSON.stringify(await integrateR828(path.resolve(import.meta.dirname,'..'))));
