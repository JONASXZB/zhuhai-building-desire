// Build viewer code from committed static assets; never regenerate the building.
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {restoreR823Whole} from '../源文件/r823-resource.mjs';

const root = path.resolve(import.meta.dirname, '..');
const hash = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
export async function restoreViewerInputs(base) {
  const profiles=[['r79','R79',[[1,'A2-1f-r79.glb'],[2,'A2-2f-fine-dining-r79.glb']]],['r80','R80',[[14,'A2-14f-r80.glb'],[26,'A2-26f-r80.glb']]]];
  for(const [tag,key,names] of profiles){
    let text;try{text=(await fs.readFile(path.join(base,'发布/special/'+tag+'-special-data.js'),'utf8')).trim()}catch(e){if(e.code==='ENOENT'&&tag==='r80')continue;throw e;}
    const prefix='window.'+key+'_SPECIAL=';
    if(!text.startsWith(prefix)||!text.endsWith(';'))throw new Error('Invalid current viewer metadata');
    const current=JSON.parse(text.slice(prefix.length,-1));
    for(const [f,name] of names){const asset=current.assets?.[f];if(!/^\/assets\/[a-f0-9]{64}\.glb$/.test(asset||''))throw new Error('Missing viewer input: '+name);const digest=path.basename(asset).slice(0,64),bytes=await fs.readFile(path.join(base,'发布',asset.slice(1)));if(hash(bytes)!==digest)throw new Error('Viewer input checksum: '+name);const dest=path.join(base,'模型',name);let old;try{old=await fs.readFile(dest)}catch(e){if(e.code!=='ENOENT')throw e}if(old&&hash(old)!==digest)throw new Error('Preserve changed local model: '+name);if(!old){await fs.mkdir(path.dirname(dest),{recursive:true});await fs.writeFile(dest,bytes);}}
  }
}
export async function restoreR80Baseline(base){
 const file=path.join(base,'基线/R79/manifest.json');let entries;try{entries=JSON.parse(await fs.readFile(file,'utf8'))}catch(e){if(e.code==='ENOENT')return;throw e}
 for(const e of entries.filter(v=>v.frozen.endsWith('.glb'))){const bytes=await fs.readFile(path.join(base,'发布/assets',e.sha256+'.glb'));if(hash(bytes)!==e.sha256)throw Error('Frozen R79 baseline checksum');const dest=path.join(base,e.frozen);let old;try{old=await fs.readFile(dest)}catch(err){if(err.code!=='ENOENT')throw err}if(old&&hash(old)!==e.sha256)throw Error('Preserve changed R79 baseline');if(!old){await fs.mkdir(path.dirname(dest),{recursive:true});await fs.writeFile(dest,bytes)}}
}
export async function restoreR81Inputs(base){
 let m;try{m=JSON.parse(await fs.readFile(path.join(base,'基线/R80/manifest.json'),'utf8'))}catch(e){if(e.code==='ENOENT')return;throw e}
 const copies=m.files.filter(f=>f.path.endsWith('.glb'));let current;try{current=await fs.readFile(path.join(base,'发布/data.js'),'utf8')}catch(e){if(e.code!=='ENOENT')throw e}if(current?.includes('window.R82_DATA='))current=await fs.readFile(path.join(base,'基线/R81/data.js'),'utf8');if(current?.includes('window.R81_DATA=')){const a=JSON.parse(current.match(/window.ASSETS=(\{.*?\});/s)[1]);copies.push({path:'模型/海序_R8.1_完整双塔模型.glb',sha256:path.basename(a['whole.glb'],'.glb')});}
 for(const f of copies){const bytes=await fs.readFile(path.join(base,'发布/assets',f.sha256+'.glb'));if(hash(bytes)!==f.sha256)throw Error('Frozen R80 input checksum');const dest=path.join(base,f.path);let old;try{old=await fs.readFile(dest)}catch(e){if(e.code!=='ENOENT')throw e}if(old&&hash(old)!==f.sha256)throw Error('Preserve changed R80 input');if(!old){await fs.mkdir(path.dirname(dest),{recursive:true});await fs.writeFile(dest,bytes)}}
}
export async function validateWebAssets(base, {checkReferences = true} = {}) {
  const published = path.join(base, '发布');
  const folder = path.join(published, 'assets');
  const names = await fs.readdir(folder);
  const assets = new Set();
  for (const name of names.filter(n => n.endsWith('.glb'))) {
    if (!/^[a-f0-9]{64}\.glb$/.test(name)) throw new Error('Unexpected static asset name: '+name);
    const bytes = await fs.readFile(path.join(folder,name));
    if (bytes.toString('ascii',0,4) !== 'glTF' || bytes.readUInt32LE(4) !== 2 || bytes.readUInt32LE(8) !== bytes.length)
      throw new Error('Unreadable static GLB: '+name);
    if (hash(bytes) !== name.slice(0,64)) throw new Error('Static asset checksum: '+name);
    assets.add(name);
  }
  for (const dir of checkReferences ? [published,path.join(published,'special')] : []) {
    for (const name of await fs.readdir(dir)) {
      if (!/\.(js|html)$/.test(name)) continue;
      const text = await fs.readFile(path.join(dir,name),'utf8');
      for (const m of text.matchAll(/\/assets\/([a-f0-9]{64}\.glb)/g))
        if (!assets.has(m[1])) throw new Error('Missing referenced model: '+m[1]);
    }
  }
  return assets.size;
}
// A viewer-only release pins the existing model instead of introducing another geometry version.
export async function validateR829Viewer(base) {
  let spec;
  try { spec = JSON.parse(await fs.readFile(path.join(base,'数据/R829/viewer.json'),'utf8')); }
  catch (e) { if (e.code === 'ENOENT') return false; throw e; }
  const expected = '33ab4de2c5509c2273eefeea7585a530e1727aff5894352f2089c493a5457a9b';
  if (spec.version !== 'R8.2.9' || spec.modelVersion !== 'R8.2.8' ||
      spec.modelBuild !== '数据/R828/build.json' || spec.wholeSHA !== expected || spec.geometryRebuilt !== false)
    throw new Error('Invalid R829 viewer-only metadata');
  let model;
  try { model = JSON.parse(await fs.readFile(path.join(base,spec.modelBuild),'utf8')); }
  catch (e) { if (e.code === 'ENOENT') throw new Error('R829 requires the committed R828 model gate'); throw e; }
  if (model.version !== spec.modelVersion || model.whole !== '/assets/'+expected+'.glb')
    throw new Error('R829 pinned R828 model gate differs');
  return true;
}
export async function validateR8210Viewer(base) {
  let spec;
  try { spec = JSON.parse(await fs.readFile(path.join(base,'数据/R8210/viewer.json'),'utf8')); }
  catch (e) { if (e.code === 'ENOENT') return false; throw e; }
  const expected = '33ab4de2c5509c2273eefeea7585a530e1727aff5894352f2089c493a5457a9b';
  if (spec.version !== 'R8.2.10' || spec.modelVersion !== 'R8.2.8' ||
      spec.modelBuild !== '数据/R828/build.json' || spec.wholeSHA !== expected || spec.geometryRebuilt !== false)
    throw new Error('Invalid R8210 viewer-only metadata');
  let model;
  try { model = JSON.parse(await fs.readFile(path.join(base,spec.modelBuild),'utf8')); }
  catch (e) { if (e.code === 'ENOENT') throw new Error('R8210 requires the committed R828 model gate'); throw e; }
  if (model.version !== spec.modelVersion || model.whole !== '/assets/'+expected+'.glb')
    throw new Error('R8210 pinned R828 model gate differs');
  return true;
}
// The newest valid viewer wins; archived releases remain available to the viewer builders.
export async function validateR8211Model(base) {
  let model;
  try { model=JSON.parse(await fs.readFile(path.join(base,'数据/R8211/build.json'),'utf8')); }
  catch(e) { if(e.code==='ENOENT')return false;throw e; }
  const source='/assets/33ab4de2c5509c2273eefeea7585a530e1727aff5894352f2089c493a5457a9b.glb';
  if(model.version!=='R8.2.11'||!/^\/assets\/[a-f0-9]{64}\.glb$/.test(model.whole||'')||
      model.whole===source||model.sourceWholeR828!==source||model.wholeCompressedSource!=='数据/R8211/whole-source.glb.gz')
    throw Error('Invalid R8211 current model metadata');
  let gate;
  try { gate=JSON.parse(await fs.readFile(path.join(base,'验证/R8211/validation-report.json'),'utf8')); }
  catch(e) { if(e.code==='ENOENT')throw Error('R8211 requires the committed geometry validation gate');throw e; }
  if(!gate.passed||gate.validatedWholeSHA!==path.basename(model.whole,'.glb'))throw Error('R8211 geometry gate differs');
  return true;
}
export async function validateR8212Model(base) {
  let model;
  try { model=JSON.parse(await fs.readFile(path.join(base,'数据/R8212/build.json'),'utf8')); }
  catch(e) { if(e.code==='ENOENT')return false;throw e; }
  const source='/assets/d4f00663d808ac93285ffec2fd725a902f6b9923727a3946bd8132f2e75e4077.glb';
  if(model.version!=='R8.2.12'||!/^\/assets\/[a-f0-9]{64}\.glb$/.test(model.whole||'')||
      model.whole===source||model.sourceWholeR8211!==source||model.wholeCompressedSource!=='数据/R8212/whole-source.glb.gz')
    throw Error('Invalid R8212 current model metadata');
  let gate;
  try { gate=JSON.parse(await fs.readFile(path.join(base,'验证/R8212/validation-report.json'),'utf8')); }
  catch(e) { if(e.code==='ENOENT')throw Error('R8212 requires the committed geometry validation gate');throw e; }
  if(!gate.passed||gate.validatedWholeSHA!==path.basename(model.whole,'.glb'))throw Error('R8212 geometry gate differs');
  return true;
}
export async function validateR8213Model(base) {
  let model;
  try { model=JSON.parse(await fs.readFile(path.join(base,'数据/R8213/build.json'),'utf8')); }
  catch(e) { if(e.code==='ENOENT')return false;throw e; }
  const source='/assets/0ee622d2401e036b9366793427ca83187b353571ca6154ce9a39487b7802cf52.glb';
  if(model.version!=='R8.2.13'||!/^\/assets\/[a-f0-9]{64}\.glb$/.test(model.whole||'')||
      model.whole===source||model.sourceWholeR8212!==source||model.wholeCompressedSource!=='数据/R8213/whole-source.glb.gz')
    throw Error('Invalid R8213 current model metadata');
  let gate;
  try { gate=JSON.parse(await fs.readFile(path.join(base,'验证/R8213/validation-report.json'),'utf8')); }
  catch(e) { if(e.code==='ENOENT')throw Error('R8213 requires the committed geometry validation gate');throw e; }
  if(!gate.passed||gate.validatedWholeSHA!==path.basename(model.whole,'.glb'))throw Error('R8213 geometry gate differs');
  return true;
}
export async function validateR8214Model(base) {
 let model;try{model=JSON.parse(await fs.readFile(path.join(base,'数据/R8214/build.json'),'utf8'));}catch(e){if(e.code==='ENOENT')return false;throw e;}
 const gate=JSON.parse(await fs.readFile(path.join(base,'验证/R8214/validation-report.json'),'utf8'));
 if(model.version!=='R8.2.14'||model.modelVersion!=='R8.2.14'||model.sourceSHA!=='0febaa4dfd25961926215c409b7f4edab0c3db244086ce20b918471b38211cd4'||model.wholeCompressedSource!=='数据/R8214/whole-source.glb.gz'||!/^\/assets\/[a-f0-9]{64}\.glb$/.test(model.whole||'')||!gate.passed||gate.validatedWholeSHA!==path.basename(model.whole,'.glb'))throw Error('Invalid R8214 exact geometry gate');
 return true;
}
export async function validateR83Viewer(base) {
 let spec;try{spec=JSON.parse(await fs.readFile(path.join(base,'数据/R83/viewer.json'),'utf8'));}catch(e){if(e.code==='ENOENT')return false;throw e;}
 const model=JSON.parse(await fs.readFile(path.join(base,'数据/R8214/build.json'),'utf8'));
 if(spec.version!=='R8.3'||spec.modelVersion!=='R8.2.14'||spec.modelBuild!=='数据/R8214/build.json'||spec.geometryRebuilt!==false||spec.wholeSHA!==model.wholeSHA||model.whole!=='/assets/'+spec.wholeSHA+'.glb'||!await validateR8214Model(base))throw Error('Invalid R8.3 pinned model');
 return true;
}
export async function selectViewerVersion(base) {
  if(await validateR83Viewer(base))return {key:'R83',version:'R8.3',builder:'build-viewer-r83.mjs'};
  if(await validateR8214Model(base))return {key:'R8214',version:'R8.2.14',builder:'build-viewer-r8214.mjs'};
  if (await validateR8213Model(base)) return {key:'R8213',version:'R8.2.13',builder:'build-viewer-r8213.mjs'};
  if (await validateR8212Model(base)) return {key:'R8212',version:'R8.2.12',builder:'build-viewer-r8212.mjs'};
  if (await validateR8211Model(base)) return {key:'R8211',version:'R8.2.11',builder:'build-viewer-r8211.mjs'};
  if (await validateR8210Viewer(base)) return {key:'R8210',version:'R8.2.10',builder:'build-viewer-r8210.mjs'};
  if (await validateR829Viewer(base)) return {key:'R829',version:'R8.2.9',builder:'build-viewer-r829.mjs'};
  for (const [key, version] of [['R828','R8.2.8'],['R827','R8.2.7'],['R826','R8.2.6'],['R824','R8.2.4'],['R823','R8.2.3'],['R822','R8.2.2'],['R821','R8.2.1'],['R82','R8.2']]) {
    if (await fs.stat(path.join(base,'数据',key,'build.json')).then(()=>true,e=>{if(e.code==='ENOENT')return false;throw e;}))
      return {key,version,builder:'build-viewer-'+key.toLowerCase()+'.mjs'};
  }
  return {key:'R81',version:'R8.1',builder:'build-viewer-r81.mjs'};
}
export async function restoreCommittedWholeModels(base) {
  for (const key of ['R8214','R8213','R8212','R8211','R828','R827','R826','R824','R823'])
    await restoreR823Whole(base,'数据/'+key+'/build.json');
}
if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const current = await selectViewerVersion(root);
  await restoreCommittedWholeModels(root);
  // Previous generated data may reference an archived iteration; validate fresh references after rebuilding.
  await validateWebAssets(root,{checkReferences:false});
  await restoreViewerInputs(root);
  await restoreR80Baseline(root);
  await restoreR81Inputs(root);
  execFileSync(process.execPath,[path.join(root,'源文件',current.builder)],{cwd:root,stdio:'inherit'});
  const count = await validateWebAssets(root);
  await fs.writeFile(path.join(root,'发布/deployment.json'),JSON.stringify({
    version:current.version,project:'haixu-building-explorer-2',
    commit:process.env.VERCEL_GIT_COMMIT_SHA || execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim(),
    staticModels:count,build:'viewer only; committed model geometry unchanged'
  },null,2)+'\n');
  console.log(JSON.stringify({webBuild:'PASS',staticModels:count,geometryRebuilt:false}));
}
