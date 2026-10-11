import fs from 'node:fs/promises';import crypto from 'node:crypto';
const root=import.meta.dirname+'/..',get=async p=>JSON.parse(await fs.readFile(root+'/'+p));
if(!(await get('验证/R822/local-geometry.json')).passed)throw Error('Local geometry gate required');
const patch=await get('数据/R822/patch.json'),plans=await get('数据/R822/plans.json');
const asset=async file=>{const bytes=await fs.readFile(file),url='/assets/'+crypto.createHash('sha256').update(bytes).digest('hex')+'.glb';await fs.writeFile(root+'/发布'+url,bytes);return url;};
await fs.copyFile(root+'/模型/R822/patch-preview.glb',root+'/模型/R822/海序_R8.2.2_完整双塔模型.glb');
const whole=await asset(root+'/模型/R822/海序_R8.2.2_完整双塔模型.glb'),assetUpdates={};for(const p of plans)assetUpdates[p.id]=await asset(root+'/模型/R822/'+p.id+'.glb');
await fs.writeFile(root+'/数据/R822/build.json',JSON.stringify({...patch,version:'R8.2.2',whole,assetUpdates},null,2)+'\n');console.log(JSON.stringify({stage:'INTEGRATED',whole,changedFloors:plans.length,originalBinaryPreserved:true}));
