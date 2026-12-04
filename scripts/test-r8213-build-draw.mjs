import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import {integrateR8213} from '../源文件/integrate-r8213.mjs';
import {ART_PLACEMENTS_R8213} from '../源文件/build-r8213.mjs';
import {artDrawingSummaryR8213,renderArtPlanR8213} from '../源文件/r8213-plan-svg.mjs';
const get=async p=>JSON.parse(await fs.readFile(new URL('../'+p,import.meta.url),'utf8'));
test('Eleven placements cover each actual private office with retained solid supports',()=>{
 const art=ART_PLACEMENTS_R8213;assert.equal(art.length,11);assert.equal(new Set(art.map(a=>a.id)).size,11);assert.equal(new Set(art.filter(a=>a.kind==='relief').map(a=>a.zone)).size,8);assert.ok(art.every(a=>a.mount.sourceNodes.length===1));assert.ok(art.every(a=>a.zone!=='E1'));
});
test('Integration rejects stale review and preserves all other published floor aliases',async()=>{
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'haixu-r8213-'));
 try{
  for(const p of['验证/R8213','数据/R8213','数据/R8212','模型/R8213'])await fs.mkdir(path.join(root,p),{recursive:true});
  const bytes=Buffer.from('accepted-review-bytes'),hash=crypto.createHash('sha256').update(bytes).digest('hex'),put=(p,j)=>fs.writeFile(path.join(root,p),JSON.stringify(j));
  await fs.writeFile(root+'/.gitignore','');await fs.writeFile(root+'/模型/R8213/patch-preview.glb',bytes);await fs.writeFile(root+'/模型/R8213/a2f20.glb','only-current-20f');
  await put('验证/R8213/validation-report.json',{passed:true,validatedWholeSHA:'old'});await assert.rejects(()=>integrateR8213(root),/Exact current/);
  await put('验证/R8213/validation-report.json',{passed:true,validatedWholeSHA:hash});await put('数据/R8213/patch.json',{version:'R8.2.13',sourceWhole:'/assets/previous.glb'});await put('数据/R8213/plans.json',[{id:'a2f20'}]);await put('数据/R8212/build.json',{assetUpdates:{a2f20:'/assets/old20.glb',a2f19:'/assets/retained19.glb'}});
  await integrateR8213(root);const b=JSON.parse(await fs.readFile(root+'/数据/R8213/build.json','utf8'));assert.equal(b.assetUpdates.a2f19,'/assets/retained19.glb');assert.notEqual(b.assetUpdates.a2f20,'/assets/old20.glb');assert.equal(b.sourceWholeR8212,'/assets/previous.glb');assert.equal(b.wholeSHA,hash);
 }finally{await fs.rm(root,{recursive:true,force:true});}
});
test('Artwork drawing uses eleven real coordinates, preserved staffing and no historical move claims',async()=>{
 const plans=await get('数据/R8213/plans.json'),old=await get('数据/R8212/plans.json'),study=await get('数据/R8213/art-study.json'),executive=await get('数据/R8212/executive-study.json'),p=plans.find(p=>p.id==='a2f20');
 assert.equal(artDrawingSummaryR8213(p,study).artworks,11);const svg=renderArtPlanR8213(p,study,old.find(p=>p.id==='a2f20'),executive);
 assert.equal((svg.match(/data-role="artwork"/g)||[]).length,11);assert.equal((svg.match(/data-role="actual-meeting-chair"/g)||[]).length,32);assert.ok(study.addedComponents.every(a=>svg.includes('data-art-id="'+a.id+'"')));assert.doesNotMatch(svg,/data-role="before-move"/);assert.match(svg,/待结构\/消防\/电梯专业确认/);assert.throws(()=>artDrawingSummaryR8213({...p,id:'a2f22'},study));assert.throws(()=>artDrawingSummaryR8213(p,{...study,addedComponents:study.addedComponents.slice(1)}));
});
