import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {moveDeltaR8212,moveRectR8212,retainedMeetingChairsR8212} from '../源文件/build-r8212.mjs';
import {boardroom} from '../源文件/r824-components.mjs';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {indexScene} from '../源文件/r82-geometry.mjs';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import {integrateR8212} from '../源文件/integrate-r8212.mjs';

test('CEO relocation rotates existing group about its desk centre while retaining floor height',()=>{
 const delta=moveDeltaR8212([58,-14.8],[58,-15.1],Math.PI);
 const centre=new T.Vector3(58,75,-14.8).applyMatrix4(delta);
 assert.ok(centre.distanceTo(new T.Vector3(58,75,-15.1))<1e-10);
 assert.deepEqual(moveRectR8212([57.5,-13.8,58.5,-12.8],delta),[57.5,-17.1,58.5,-16.1]);
 const chair=new T.Vector3(58,75,-13.85).applyMatrix4(delta);assert.ok(Math.abs(chair.z+16.05)<1e-10);
});
test('integration rejects stale validation and only replaces the selected floor asset aliases',async()=>{
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'haixu-r8212-integrate-'));
 try{
  for(const d of ['验证/R8212','数据/R8212','数据/R8211','模型/R8212'])await fs.mkdir(path.join(root,d),{recursive:true});
  const put=(p,v)=>fs.writeFile(path.join(root,p),JSON.stringify(v)),bytes=Buffer.from('exact-reviewed-whole'),hash=crypto.createHash('sha256').update(bytes).digest('hex');
  await fs.writeFile(root+'/.gitignore','');await fs.writeFile(root+'/模型/R8212/patch-preview.glb',bytes);await fs.writeFile(root+'/模型/R8212/a2f20.glb','updated-floor-only');
  await put('验证/R8212/validation-report.json',{passed:true,validatedWholeSHA:'stale'});
  await assert.rejects(()=>integrateR8212(root),/Exact current/);
  await put('验证/R8212/validation-report.json',{passed:true,validatedWholeSHA:hash});
  await put('数据/R8212/patch.json',{version:'R8.2.12',sourceWhole:'/assets/frozen-whole.glb',changedFloors:['a2f20']});
  await put('数据/R8212/plans.json',[{id:'a2f20',viewId:'20f'}]);
  await put('数据/R8211/build.json',{assetUpdates:{a2f19:'/assets/frozen19.glb',a2f20:'/assets/old20.glb','20f':'/assets/old20.glb',a2f21:'/assets/frozen21.glb'},overviewRootNames:['A1','A2']});
  const result=await integrateR8212(root),build=JSON.parse(await fs.readFile(root+'/数据/R8212/build.json','utf8'));
  assert.equal(result.updatedFloors,1);assert.equal(build.assetUpdates.a2f19,'/assets/frozen19.glb');assert.equal(build.assetUpdates.a2f21,'/assets/frozen21.glb');assert.equal(build.assetUpdates.a2f20,build.assetUpdates['20f']);assert.notEqual(build.assetUpdates.a2f20,'/assets/old20.glb');assert.equal(build.wholeSHA,hash);
 }finally{await fs.rm(root,{recursive:true,force:true});}
});
test('historical chair recovery verifies the complete retained position stream and rejects geometry tampering',async()=>{
 globalThis.FileReader=class{readAsArrayBuffer(b){b.arrayBuffer().then(v=>{this.result=v;this.onloadend?.()})}};
 const g=boardroom(12),b=Buffer.from(await new GLTFExporter().parseAsync(g,{binary:true})),len=b.readUInt32LE(12),j=JSON.parse(b.toString('utf8',20,20+len)),off=20+len,bin=b.subarray(off+8),source={j,bin},ix=indexScene(j),id=j.scenes[0].nodes[0];
 const recovered=retainedMeetingChairsR8212(source,id,12,ix);assert.equal(recovered.chairs.length,12);assert.ok(recovered.chairs.every(c=>c.reconstructionVerified&&c.bounds.every(Number.isFinite)));
 const primitive=j.meshes[j.nodes[j.nodes[id].children[0]].mesh].primitives[0],a=j.accessors[primitive.attributes.POSITION],v=j.bufferViews[a.bufferView],pos=(v.byteOffset||0)+(a.byteOffset||0);bin.writeFloatLE(bin.readFloatLE(pos)+.1,pos);
 assert.throws(()=>retainedMeetingChairsR8212(source,id,12,ix),/differs/);
});
