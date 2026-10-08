// Build viewer code from committed static assets; never regenerate the building.
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const hash = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
export async function restoreViewerInputs(base) {
  // Use CURRENT committed viewer metadata, not the immutable historical Release.
  // Otherwise a future floor update could silently restore an older model.
  const text = (await fs.readFile(path.join(base,'发布/special/r79-special-data.js'),'utf8')).trim();
  const prefix='window.R79_SPECIAL=';
  if (!text.startsWith(prefix) || !text.endsWith(';')) throw new Error('Invalid current viewer metadata');
  const current = JSON.parse(text.slice(prefix.length,-1));
  const names=['模型/A2-1f-r79.glb', '模型/A2-2f-fine-dining-r79.glb'];
  for (const [i,name] of names.entries()) {
    const asset = current.assets?.[i+1];
    if (!/^\/assets\/[a-f0-9]{64}\.glb$/.test(asset || '')) throw new Error('Missing viewer input: '+name);
    const digest=path.basename(asset).slice(0,64);
    const bytes = await fs.readFile(path.join(base,'发布',asset.slice(1)));
    if (hash(bytes) !== digest) throw new Error('Viewer input checksum: '+name);
    const dest = path.join(base, name);
    let existing;
    try { existing = await fs.readFile(dest); } catch (e) { if (e.code !== 'ENOENT') throw e; }
    if (existing && hash(existing) !== digest) throw new Error('Preserve changed local model: '+name);
    if (!existing) { await fs.mkdir(path.dirname(dest), {recursive:true}); await fs.writeFile(dest, bytes); }
  }
}
export async function validateWebAssets(base) {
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
  for (const dir of [published,path.join(published,'special')]) {
    for (const name of await fs.readdir(dir)) {
      if (!/\.(js|html)$/.test(name)) continue;
      const text = await fs.readFile(path.join(dir,name),'utf8');
      for (const m of text.matchAll(/\/assets\/([a-f0-9]{64}\.glb)/g))
        if (!assets.has(m[1])) throw new Error('Missing referenced model: '+m[1]);
    }
  }
  return assets.size;
}
if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  await validateWebAssets(root);
  await restoreViewerInputs(root);
  execFileSync(process.execPath,[path.join(root,'源文件/build-viewer-r79.mjs')],{cwd:root,stdio:'inherit'});
  const count = await validateWebAssets(root);
  await fs.writeFile(path.join(root,'发布/deployment.json'),JSON.stringify({
    version:'R7.9',project:'haixu-building-explorer-2',
    commit:process.env.VERCEL_GIT_COMMIT_SHA || execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim(),
    staticModels:count,build:'viewer only; committed model geometry unchanged'
  },null,2)+'\n');
  console.log(JSON.stringify({webBuild:'PASS',staticModels:count,geometryRebuilt:false}));
}
