import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import {gzipSync} from 'node:zlib';
import {restoreViewerInputs,validateWebAssets,restoreR81Inputs,selectViewerVersion,restoreCommittedWholeModels} from './build-web.mjs';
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

test('R827 viewer takes precedence while R826 remains available without current metadata',async t=>{
 const {root}=await fixture(t);
 for(const key of ['R824','R826','R827']){
  await fs.mkdir(path.join(root,'数据',key),{recursive:true});
  await fs.writeFile(path.join(root,'数据',key,'build.json'),'{}');
 }
 assert.deepEqual(await selectViewerVersion(root),{key:'R827',version:'R8.2.7',builder:'build-viewer-r827.mjs'});
 await fs.rm(path.join(root,'数据/R827'),{recursive:true});
 assert.deepEqual(await selectViewerVersion(root),{key:'R826',version:'R8.2.6',builder:'build-viewer-r826.mjs'});
});

test('R827 fresh clone restores current and archived whole models while preserving edited resources',async t=>{
 const {root,bytes}=await fixture(t),copies=[];
 for(const [key,size] of [['R826',16],['R827',20]]){
  const model=Buffer.alloc(size);bytes.copy(model);model.writeUInt32LE(size,8);
  const digest=crypto.createHash('sha256').update(model).digest('hex');
  const source='数据/'+key+'/whole-source.glb.gz',whole='assets/'+digest+'.glb';
  await fs.mkdir(path.join(root,'数据',key),{recursive:true});
  await fs.writeFile(path.join(root,source),gzipSync(model));
  await fs.writeFile(path.join(root,'数据',key,'build.json'),JSON.stringify({whole,wholeCompressedSource:source}));
  copies.push({key,model,target:path.join(root,'发布',whole)});
 }
 await restoreCommittedWholeModels(root);
 for(const {model,target} of copies)assert.deepEqual(await fs.readFile(target),model);
 await restoreCommittedWholeModels(root);
 await fs.writeFile(copies[1].target,'local edit');
 await assert.rejects(restoreCommittedWholeModels(root),/Refuse to replace changed published model/);
 assert.equal(await fs.readFile(copies[1].target,'utf8'),'local edit');
 assert.deepEqual(await fs.readFile(copies[0].target),copies[0].model);
});

test('R827 corrupted compressed source cannot create a published model',async t=>{
 const {root}=await fixture(t),digest='0'.repeat(64);
 await fs.mkdir(path.join(root,'数据/R827'),{recursive:true});
 await fs.writeFile(path.join(root,'数据/R827/whole-source.glb.gz'),gzipSync(Buffer.from('changed source')));
 await fs.writeFile(path.join(root,'数据/R827/build.json'),JSON.stringify({
  whole:'assets/'+digest+'.glb',wholeCompressedSource:'数据/R827/whole-source.glb.gz'
 }));
 await assert.rejects(restoreCommittedWholeModels(root),/Restored model checksum differs/);
 await assert.rejects(fs.access(path.join(root,'发布/assets',digest+'.glb')),e=>e.code==='ENOENT');
});

test('R828 current metadata takes precedence and its absence falls back to archived R827',async t=>{
 const {root}=await fixture(t);
 for(const key of ['R826','R827','R828']){
  await fs.mkdir(path.join(root,'数据',key),{recursive:true});
  await fs.writeFile(path.join(root,'数据',key,'build.json'),'{}');
 }
 assert.deepEqual(await selectViewerVersion(root),{key:'R828',version:'R8.2.8',builder:'build-viewer-r828.mjs'});
 await fs.rm(path.join(root,'数据/R828'),{recursive:true});
 assert.deepEqual(await selectViewerVersion(root),{key:'R827',version:'R8.2.7',builder:'build-viewer-r827.mjs'});
});

test('R828 fresh clone restores both versions and refuses to overwrite an edited current model',async t=>{
 const {root,bytes}=await fixture(t),copies=[];
 for(const [key,size] of [['R827',20],['R828',24]]){
  const model=Buffer.alloc(size);bytes.copy(model);model.writeUInt32LE(size,8);
  const digest=crypto.createHash('sha256').update(model).digest('hex');
  const source='数据/'+key+'/whole-source.glb.gz',whole='assets/'+digest+'.glb';
  await fs.mkdir(path.join(root,'数据',key),{recursive:true});
  await fs.writeFile(path.join(root,source),gzipSync(model));
  await fs.writeFile(path.join(root,'数据',key,'build.json'),JSON.stringify({whole,wholeCompressedSource:source}));
  copies.push({model,target:path.join(root,'发布',whole)});
 }
 await restoreCommittedWholeModels(root);
 for(const {model,target} of copies)assert.deepEqual(await fs.readFile(target),model);
 await restoreCommittedWholeModels(root);
 await fs.writeFile(copies[1].target,'edited current interior');
 await assert.rejects(restoreCommittedWholeModels(root),/Refuse to replace changed published model/);
 assert.equal(await fs.readFile(copies[1].target,'utf8'),'edited current interior');
 assert.deepEqual(await fs.readFile(copies[0].target),copies[0].model);
});

test('R828 checksum mismatch fails closed without publishing a partial current model',async t=>{
 const {root}=await fixture(t),digest='0'.repeat(64);
 await fs.mkdir(path.join(root,'数据/R828'),{recursive:true});
 await fs.writeFile(path.join(root,'数据/R828/whole-source.glb.gz'),gzipSync(Buffer.from('incorrect interior source')));
 await fs.writeFile(path.join(root,'数据/R828/build.json'),JSON.stringify({
  whole:'assets/'+digest+'.glb',wholeCompressedSource:'数据/R828/whole-source.glb.gz'
 }));
 await assert.rejects(restoreCommittedWholeModels(root),/Restored model checksum differs/);
 await assert.rejects(fs.access(path.join(root,'发布/assets',digest+'.glb')),e=>e.code==='ENOENT');
});

test('R828 invalid gzip fails closed without replacing an archived model',async t=>{
 const {root,bytes,name}=await fixture(t),digest='0'.repeat(64);
 await fs.mkdir(path.join(root,'数据/R828'),{recursive:true});
 await fs.writeFile(path.join(root,'数据/R828/whole-source.glb.gz'),'invalid gzip source');
 await fs.writeFile(path.join(root,'数据/R828/build.json'),JSON.stringify({
  whole:'assets/'+digest+'.glb',wholeCompressedSource:'数据/R828/whole-source.glb.gz'
 }));
 await assert.rejects(restoreCommittedWholeModels(root),{code:'Z_DATA_ERROR'});
 await assert.rejects(fs.access(path.join(root,'发布/assets',digest+'.glb')),e=>e.code==='ENOENT');
 assert.deepEqual(await fs.readFile(path.join(root,'发布/assets',name)),bytes);
});

const r829SHA='33ab4de2c5509c2273eefeea7585a530e1727aff5894352f2089c493a5457a9b';
async function viewer829Fixture(root) {
  const spec={version:'R8.2.9',modelVersion:'R8.2.8',modelBuild:'数据/R828/build.json',wholeSHA:r829SHA,geometryRebuilt:false};
  await fs.mkdir(path.join(root,'数据/R829'),{recursive:true});
  await fs.mkdir(path.join(root,'数据/R828'),{recursive:true});
  await fs.writeFile(path.join(root,'数据/R829/viewer.json'),JSON.stringify(spec));
  await fs.writeFile(path.join(root,'数据/R828/build.json'),JSON.stringify({version:'R8.2.8',whole:'/assets/'+r829SHA+'.glb'}));
  return spec;
}

test('R829 viewer release takes priority while retaining the R828 model identity',async t=>{
  const {root}=await fixture(t);await viewer829Fixture(root);
  assert.deepEqual(await selectViewerVersion(root),{key:'R829',version:'R8.2.9',builder:'build-viewer-r829.mjs'});
  await fs.rm(path.join(root,'数据/R829/viewer.json'));
  assert.deepEqual(await selectViewerVersion(root),{key:'R828',version:'R8.2.8',builder:'build-viewer-r828.mjs'});
});

test('R829 rejects altered model pins, geometry flags, and traversal metadata',async t=>{
  const {root}=await fixture(t),spec=await viewer829Fixture(root);
  for(const changed of [{version:'R8.2.8'},{modelVersion:'R8.2.7'},{modelBuild:'../outside.json'},
      {wholeSHA:'0'.repeat(64)},{geometryRebuilt:true},{geometryRebuilt:0}]) {
    await fs.writeFile(path.join(root,'数据/R829/viewer.json'),JSON.stringify({...spec,...changed}));
    await assert.rejects(selectViewerVersion(root),/Invalid R829 viewer-only metadata/);
  }
});

test('R829 missing, malformed, or changed R828 gate fails closed instead of silently falling back',async t=>{
  const {root}=await fixture(t);await viewer829Fixture(root);
  const gate=path.join(root,'数据/R828/build.json');
  await fs.rm(gate);await assert.rejects(selectViewerVersion(root),/requires the committed R828 model gate/);
  for(const model of [{version:'R8.2.7',whole:'/assets/'+r829SHA+'.glb'},
      {version:'R8.2.8',whole:'/assets/'+('0'.repeat(64))+'.glb'}]) {
    await fs.writeFile(gate,JSON.stringify(model));
    await assert.rejects(selectViewerVersion(root),/pinned R828 model gate differs/);
  }
  await fs.writeFile(gate,'{malformed');
  await assert.rejects(selectViewerVersion(root),SyntaxError);
});

test('R829 restores only committed model generations and never invents R829 geometry',async t=>{
  const {root,bytes,name}=await fixture(t),digest=name.slice(0,64);
  await fs.mkdir(path.join(root,'数据/R828'),{recursive:true});
  await fs.writeFile(path.join(root,'数据/R828/whole-source.glb.gz'),gzipSync(bytes));
  await fs.writeFile(path.join(root,'数据/R828/build.json'),JSON.stringify({
    version:'R8.2.8',whole:'/assets/'+name,wholeCompressedSource:'数据/R828/whole-source.glb.gz'
  }));
  await fs.mkdir(path.join(root,'数据/R829'),{recursive:true});
  await fs.writeFile(path.join(root,'数据/R829/build.json'),JSON.stringify({
    whole:'/assets/'+('0'.repeat(64))+'.glb',wholeCompressedSource:'do-not-read.glb.gz'
  }));
  await fs.rm(path.join(root,'发布/assets',name));
  await restoreCommittedWholeModels(root);
  assert.deepEqual(await fs.readFile(path.join(root,'发布/assets',name)),bytes);
  assert.equal(crypto.createHash('sha256').update(await fs.readFile(path.join(root,'发布/assets',name))).digest('hex'),digest);
  await assert.rejects(fs.access(path.join(root,'发布/assets',('0'.repeat(64))+'.glb')),e=>e.code==='ENOENT');
  await assert.rejects(fs.access(path.join(root,'模型/R829')),e=>e.code==='ENOENT');
});

test('R829 package aliases retain the previous viewer checks and R828 geometry validation',async()=>{
  const root=path.resolve(import.meta.dirname,'..'),pkg=JSON.parse(await fs.readFile(path.join(root,'package.json'),'utf8'));
  assert.equal(pkg.scripts['build:viewer:r829'],'node 源文件/build-viewer-r829.mjs');
  assert.equal(pkg.scripts['build:offline:r829'],'python3 源文件/build-offline-r829.py');
  assert.equal(pkg.scripts['test:browser:r829'],'node 源文件/test-r829-browser.mjs');
  assert.equal(pkg.scripts['test:offline:r829'],'node 源文件/test-r829-browser.mjs --offline');
  assert.match(pkg.scripts.test,/scripts\/test-r829-\*\.mjs/);
  assert.match(pkg.scripts.test,/源文件\/validate-r828\.mjs$/);
  assert.equal(pkg.scripts['build:viewer:r828'],'node 源文件/build-viewer-r828.mjs');
  assert.equal(pkg.scripts['test:browser:r828'],'node 源文件/test-r828-browser.mjs');
});

async function viewer8210Fixture(root) {
  const spec=await viewer829Fixture(root);
  await fs.mkdir(path.join(root,'数据/R8210'),{recursive:true});
  const current={...spec,version:'R8.2.10'};
  await fs.writeFile(path.join(root,'数据/R8210/viewer.json'),JSON.stringify(current));
  return current;
}
test('R8210 takes priority while preserving R829 fallback and the exact R828 model identity',async t=>{
  const {root}=await fixture(t);await viewer8210Fixture(root);
  assert.deepEqual(await selectViewerVersion(root),{key:'R8210',version:'R8.2.10',builder:'build-viewer-r8210.mjs'});
  await fs.rm(path.join(root,'数据/R8210/viewer.json'));
  assert.deepEqual(await selectViewerVersion(root),{key:'R829',version:'R8.2.9',builder:'build-viewer-r829.mjs'});
});
test('R8210 fails closed on altered model pins, flags, missing gates and malformed manifests',async t=>{
  const {root}=await fixture(t),spec=await viewer8210Fixture(root),file=path.join(root,'数据/R8210/viewer.json');
  for(const changed of [{version:'R8.2.9'},{modelVersion:'R8.2.7'},{modelBuild:'../outside.json'},
      {wholeSHA:'0'.repeat(64)},{geometryRebuilt:true},{geometryRebuilt:0}]){
    await fs.writeFile(file,JSON.stringify({...spec,...changed}));
    await assert.rejects(selectViewerVersion(root),/Invalid R8210 viewer-only metadata/);
  }
  await fs.writeFile(file,'{malformed');await assert.rejects(selectViewerVersion(root),SyntaxError);
  await fs.writeFile(file,JSON.stringify(spec));
  const gate=path.join(root,'数据/R828/build.json');
  await fs.rm(gate);await assert.rejects(selectViewerVersion(root),/requires the committed R828 model gate/);
  await fs.writeFile(gate,JSON.stringify({version:'R8.2.8',whole:'/assets/'+('0'.repeat(64))+'.glb'}));
  await assert.rejects(selectViewerVersion(root),/R8210 pinned R828 model gate differs/);
});
test('R8210 archived package aliases remain callable after the R8211 model update',async()=>{
  const root=path.resolve(import.meta.dirname,'..'),pkg=JSON.parse(await fs.readFile(path.join(root,'package.json'),'utf8'));
  assert.equal(pkg.scripts['build:viewer:r8210'],'node 源文件/build-viewer-r8210.mjs');
  assert.equal(pkg.scripts['build:offline:r8210'],'python3 源文件/build-offline-r8210.py');
  assert.equal(pkg.scripts['test:browser:r8210'],'node 源文件/test-r8210-browser.mjs');
  assert.equal(pkg.scripts['test:offline:r8210'],'node 源文件/test-r8210-browser.mjs --offline');
  assert.match(pkg.scripts.test,/scripts\/test-r8210-\*\.mjs/);
  assert.match(pkg.scripts.test,/源文件\/validate-r828\.mjs$/);
});

async function model8211Fixture(root){
 await viewer8210Fixture(root);await fs.mkdir(path.join(root,'数据/R8211'),{recursive:true});await fs.mkdir(path.join(root,'验证/R8211'),{recursive:true});
 const whole='/assets/'+('1'.repeat(64))+'.glb',spec={version:'R8.2.11',whole,sourceWholeR828:'/assets/'+r829SHA+'.glb',wholeCompressedSource:'数据/R8211/whole-source.glb.gz'};
 await fs.writeFile(path.join(root,'数据/R8211/build.json'),JSON.stringify(spec));await fs.writeFile(path.join(root,'验证/R8211/validation-report.json'),JSON.stringify({passed:true,validatedWholeSHA:'1'.repeat(64)}));return spec;
}
test('R8211 selects its accepted new geometry while R8210 remains a valid archived fallback',async t=>{
 const {root}=await fixture(t);await model8211Fixture(root);assert.deepEqual(await selectViewerVersion(root),{key:'R8211',version:'R8.2.11',builder:'build-viewer-r8211.mjs'});
 await fs.rm(path.join(root,'数据/R8211/build.json'));assert.equal((await selectViewerVersion(root)).key,'R8210');
});
test('R8211 rejects missing or mismatched acceptance gates and edited source identity',async t=>{
 const {root}=await fixture(t),spec=await model8211Fixture(root),file=path.join(root,'数据/R8211/build.json'),gate=path.join(root,'验证/R8211/validation-report.json');
 for(const changed of [{version:'R8.2.10'},{whole:spec.sourceWholeR828},{whole:'../outside.glb'},{sourceWholeR828:'/assets/'+('0'.repeat(64))+'.glb'},{wholeCompressedSource:'../source.gz'}]){await fs.writeFile(file,JSON.stringify({...spec,...changed}));await assert.rejects(selectViewerVersion(root),/Invalid R8211/);}
 await fs.writeFile(file,JSON.stringify(spec));await fs.writeFile(gate,JSON.stringify({passed:true,validatedWholeSHA:'2'.repeat(64)}));await assert.rejects(selectViewerVersion(root),/R8211 geometry gate differs/);
 await fs.rm(gate);await assert.rejects(selectViewerVersion(root),/R8211 requires the committed geometry validation gate/);
});
test('R8211 archived commands preserve geometry validation and accepted R828 checks',async()=>{
 const pkg=JSON.parse(await fs.readFile(path.resolve(import.meta.dirname,'../package.json'),'utf8'));assert.equal(pkg.scripts['build:viewer:r8211'],'node 源文件/build-viewer-r8211.mjs');assert.equal(pkg.scripts['build:offline:r8211'],'python3 源文件/build-offline-r8211.py');assert.equal(pkg.scripts['test:browser:r8211'],'node 源文件/test-r8211-browser.mjs');assert.match(pkg.scripts.test,/validate-r8211\.mjs/);assert.match(pkg.scripts.test,/validate-r828\.mjs$/);
});

async function model8212Fixture(root){
 await model8211Fixture(root);await fs.mkdir(path.join(root,'数据/R8212'),{recursive:true});await fs.mkdir(path.join(root,'验证/R8212'),{recursive:true});
 const whole='/assets/'+('3'.repeat(64))+'.glb',spec={version:'R8.2.12',whole,sourceWholeR8211:'/assets/d4f00663d808ac93285ffec2fd725a902f6b9923727a3946bd8132f2e75e4077.glb',wholeCompressedSource:'数据/R8212/whole-source.glb.gz'};
 await fs.writeFile(path.join(root,'数据/R8212/build.json'),JSON.stringify(spec));await fs.writeFile(path.join(root,'验证/R8212/validation-report.json'),JSON.stringify({passed:true,validatedWholeSHA:'3'.repeat(64)}));return spec;
}
test('R8212 selects exact accepted new geometry while R8211 remains an archived fallback',async t=>{
 const {root}=await fixture(t);await model8212Fixture(root);assert.deepEqual(await selectViewerVersion(root),{key:'R8212',version:'R8.2.12',builder:'build-viewer-r8212.mjs'});await fs.rm(path.join(root,'数据/R8212/build.json'));assert.equal((await selectViewerVersion(root)).key,'R8211');
});
test('R8212 rejects missing or mismatched gates and edited immutable R8211 source',async t=>{
 const {root}=await fixture(t),spec=await model8212Fixture(root),file=path.join(root,'数据/R8212/build.json'),gate=path.join(root,'验证/R8212/validation-report.json');
 for(const changed of [{version:'R8.2.11'},{whole:spec.sourceWholeR8211},{whole:'../outside.glb'},{sourceWholeR8211:'/assets/'+('0'.repeat(64))+'.glb'},{wholeCompressedSource:'../source.gz'}]){await fs.writeFile(file,JSON.stringify({...spec,...changed}));await assert.rejects(selectViewerVersion(root),/Invalid R8212/);}
 await fs.writeFile(file,JSON.stringify(spec));await fs.writeFile(gate,JSON.stringify({passed:false,validatedWholeSHA:'3'.repeat(64)}));await assert.rejects(selectViewerVersion(root),/R8212 geometry gate differs/);
 await fs.writeFile(gate,JSON.stringify({passed:true,validatedWholeSHA:'2'.repeat(64)}));await assert.rejects(selectViewerVersion(root),/R8212 geometry gate differs/);await fs.rm(gate);await assert.rejects(selectViewerVersion(root),/R8212 requires the committed geometry validation gate/);
});
test('R8212 archived commands preserve the full archived R8211 pipeline',async()=>{
 const pkg=JSON.parse(await fs.readFile(path.resolve(import.meta.dirname,'../package.json'),'utf8'));assert.equal(pkg.version,'8.3.0');
 for(const key of ['build:local','validate:local','integrate','draw','build:viewer','build:offline','test:browser','test:offline']){assert.match(pkg.scripts[key+':r8212'],/r8212/);assert.match(pkg.scripts[key+':r8211'],/r8211/);}
 assert.match(pkg.scripts.test,/validate-r8212\.mjs/);assert.match(pkg.scripts.test,/validate-r8211\.mjs/);assert.match(pkg.scripts.test,/validate-r828\.mjs$/);
});

async function model8213Fixture(root){
 await model8212Fixture(root);await fs.mkdir(path.join(root,'数据/R8213'),{recursive:true});await fs.mkdir(path.join(root,'验证/R8213'),{recursive:true});
 const whole='/assets/'+('4'.repeat(64))+'.glb',spec={version:'R8.2.13',whole,sourceWholeR8212:'/assets/0ee622d2401e036b9366793427ca83187b353571ca6154ce9a39487b7802cf52.glb',wholeCompressedSource:'数据/R8213/whole-source.glb.gz'};
 await fs.writeFile(path.join(root,'数据/R8213/build.json'),JSON.stringify(spec));await fs.writeFile(path.join(root,'验证/R8213/validation-report.json'),JSON.stringify({passed:true,validatedWholeSHA:'4'.repeat(64)}));return spec;
}
test('R8213 selects exact accepted art geometry while R8212 remains an archived fallback',async t=>{
 const {root}=await fixture(t);await model8213Fixture(root);assert.deepEqual(await selectViewerVersion(root),{key:'R8213',version:'R8.2.13',builder:'build-viewer-r8213.mjs'});await fs.rm(path.join(root,'数据/R8213/build.json'));assert.equal((await selectViewerVersion(root)).key,'R8212');
});
test('R8213 rejects missing or mismatched gates and edited immutable R8212 source',async t=>{
 const {root}=await fixture(t),spec=await model8213Fixture(root),file=path.join(root,'数据/R8213/build.json'),gate=path.join(root,'验证/R8213/validation-report.json');
 for(const changed of [{version:'R8.2.12'},{whole:spec.sourceWholeR8212},{whole:'../outside.glb'},{sourceWholeR8212:'/assets/'+('0'.repeat(64))+'.glb'},{wholeCompressedSource:'../source.gz'}]){await fs.writeFile(file,JSON.stringify({...spec,...changed}));await assert.rejects(selectViewerVersion(root),/Invalid R8213/);}
 await fs.writeFile(file,JSON.stringify(spec));await fs.writeFile(gate,JSON.stringify({passed:false,validatedWholeSHA:'4'.repeat(64)}));await assert.rejects(selectViewerVersion(root),/R8213 geometry gate differs/);
 await fs.writeFile(gate,JSON.stringify({passed:true,validatedWholeSHA:'3'.repeat(64)}));await assert.rejects(selectViewerVersion(root),/R8213 geometry gate differs/);await fs.rm(gate);await assert.rejects(selectViewerVersion(root),/R8213 requires the committed geometry validation gate/);
});
test('R8213 commands keep every existing versioned geometry and browser pipeline',async()=>{
 const pkg=JSON.parse(await fs.readFile(path.resolve(import.meta.dirname,'../package.json'),'utf8'));assert.equal(pkg.version,'8.3.0');
 for(const key of ['build:local','validate:local','integrate','draw','build:viewer','build:offline','test:browser','test:offline']){assert.match(pkg.scripts[key],['build:offline','test:browser','test:offline'].includes(key)?/r83/:/r8214/);assert.match(pkg.scripts[key+':r8213'],/r8213/);assert.match(pkg.scripts[key+':r8212'],/r8212/);}
 for(const version of ['8213','8212','8211','828'])assert.match(pkg.scripts.test,new RegExp('validate-r'+version+'\\.mjs'));
});
