import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import {restoreViewerInputs,validateWebAssets,restoreR81Inputs} from './build-web.mjs';
async function fixture(t) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(),'haixu-web-'));
  t.after(()=>fs.rm(root,{recursive:true,force:true}));
  await fs.mkdir(path.join(root,'发布/assets'),{recursive:true});
  await fs.mkdir(path.join(root,'发布/special'),{recursive:true});
  await fs.mkdir(path.join(root,'artifacts'),{recursive:true});
  const bytes = Buffer.alloc(12);bytes.write('glTF');bytes.writeUInt32LE(2,4);bytes.writeUInt32LE(12,8);
  const sha = crypto.createHash('sha256').update(bytes).digest('hex');
  const name = sha+'.glb'; await fs.writeFile(path.join(root,'发布/assets',name),bytes);
  await fs.writeFile(path.join(root,'发布/special/r79-special-data.js'),
    'window.R79_SPECIAL='+JSON.stringify({assets:{1:'/assets/'+name,2:'/assets/'+name}})+';');
  await fs.writeFile(path.join(root,'artifacts/asset-manifest.json'),JSON.stringify({files:
    ['模型/A2-1f-r79.glb','模型/A2-2f-fine-dining-r79.glb'].map(p=>({path:p,asset:name,bytes:12,sha256:sha}))}));
  return {root,bytes,name};
}
test('fresh clone restores only two existing viewer input models',async t=>{
  const {root,bytes}=await fixture(t);await restoreViewerInputs(root);
  assert.deepEqual(await fs.readFile(path.join(root,'模型/A2-1f-r79.glb')),bytes);
  assert.equal((await fs.readdir(path.join(root,'模型'))).length,2);
});
test('preflight checks binary integrity while final validation rejects stale viewer references',async t=>{
 const {root}=await fixture(t);await fs.writeFile(path.join(root,'发布/data.js'),'window.ASSETS={whole:"/assets/'+ '0'.repeat(64)+'.glb"};');
 assert.equal(await validateWebAssets(root,{checkReferences:false}),1);
 await assert.rejects(validateWebAssets(root),/Missing referenced model/);
});
test('changed local input is preserved',async t=>{
  const {root}=await fixture(t);await restoreViewerInputs(root);
  const p=path.join(root,'模型/A2-1f-r79.glb');await fs.writeFile(p,'local edit');
  await assert.rejects(restoreViewerInputs(root),/Preserve changed local model/);
  assert.equal(await fs.readFile(p,'utf8'),'local edit');
});
test('new floor metadata takes precedence over frozen release history',async t=>{
  const {root,bytes,name}=await fixture(t);
  const next=Buffer.alloc(16);bytes.copy(next);next.writeUInt32LE(16,8);
  const sha=crypto.createHash('sha256').update(next).digest('hex');
  await fs.writeFile(path.join(root,'发布/assets',sha+'.glb'),next);
  await fs.writeFile(path.join(root,'发布/special/r79-special-data.js'),
    'window.R79_SPECIAL='+JSON.stringify({assets:{1:'/assets/'+sha+'.glb',2:'/assets/'+name}})+';');
  await restoreViewerInputs(root);
  assert.deepEqual(await fs.readFile(path.join(root,'模型/A2-1f-r79.glb')),next);
  assert.deepEqual(await fs.readFile(path.join(root,'模型/A2-2f-fine-dining-r79.glb')),bytes);
});
test('missing browser model reference rejects deployment',async t=>{
  const {root}=await fixture(t);
  await fs.writeFile(path.join(root,'发布/data.js'),'/assets/'+('0'.repeat(64))+'.glb');
  await assert.rejects(validateWebAssets(root),/Missing referenced model/);
});
test('corrupt hash rejects deployment',async t=>{
  const {root,name,bytes}=await fixture(t);bytes.writeUInt32LE(3,4);
  await fs.writeFile(path.join(root,'发布/assets',name),bytes);
  await assert.rejects(validateWebAssets(root),/Unreadable static GLB/);
});

test('R8 viewer inputs restore both sample floors without changing R79',async t=>{
 const {root,bytes,name}=await fixture(t);
 await fs.writeFile(path.join(root,'发布/special/r80-special-data.js'),'window.R80_SPECIAL='+JSON.stringify({assets:{14:'/assets/'+name,26:'/assets/'+name}})+';');
 await restoreViewerInputs(root);
 assert.deepEqual(await fs.readFile(path.join(root,'模型/A2-14f-r80.glb')),bytes);
 assert.deepEqual(await fs.readFile(path.join(root,'模型/A2-26f-r80.glb')),bytes);
 assert.equal((await fs.readdir(path.join(root,'模型'))).length,4);
});

 test('R81 restores frozen R80 only and protects edited inputs',async t=>{
 const {root,bytes,name}=await fixture(t);await fs.mkdir(path.join(root,'基线/R80'),{recursive:true});await fs.writeFile(path.join(root,'基线/R80/manifest.json'),JSON.stringify({files:[{path:'模型/R80.glb',sha256:name.slice(0,64)}]}));await restoreR81Inputs(root);assert.deepEqual(await fs.readFile(path.join(root,'模型/R80.glb')),bytes);await fs.writeFile(path.join(root,'模型/R80.glb'),'user edit');await assert.rejects(restoreR81Inputs(root),/Preserve changed R80 input/);
 });

test('R82 viewer never restores its patched whole model under the frozen R81 filename',async t=>{
 const {root,bytes,name}=await fixture(t);
 await fs.mkdir(path.join(root,'基线/R80'),{recursive:true});
 await fs.mkdir(path.join(root,'基线/R81'),{recursive:true});
 await fs.writeFile(path.join(root,'基线/R80/manifest.json'),JSON.stringify({files:[]}));
 await fs.writeFile(path.join(root,'基线/R81/data.js'),'window.ASSETS='+JSON.stringify({'whole.glb':'/assets/'+name})+';window.R81_DATA={};');
 await fs.writeFile(path.join(root,'发布/data.js'),'window.ASSETS={"whole.glb":"/assets/'+('0'.repeat(64))+'.glb"};window.R81_DATA={};window.R82_DATA={};');
 await restoreR81Inputs(root);
 assert.deepEqual(await fs.readFile(path.join(root,'模型/海序_R8.1_完整双塔模型.glb')),bytes);
});
