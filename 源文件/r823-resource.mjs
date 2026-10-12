import fs from 'node:fs/promises';
import path from 'node:path';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
const sha=b=>createHash('sha256').update(b).digest('hex');
export async function restoreR823Whole(root,metadataPath='数据/R823/build.json'){
  const metadata=path.join(root,metadataPath);
  let spec;
  try{spec=JSON.parse(await fs.readFile(metadata,'utf8'));}catch(e){if(e.code==='ENOENT')return false;throw e;}
  if(!spec.wholeCompressedSource)return false;
  const target=path.join(root,'发布',spec.whole),expected=path.basename(spec.whole,'.glb');
  try{
    const old=await fs.readFile(target);
    if(sha(old)!==expected)throw Error('Refuse to replace changed published model');
    return false;
  }catch(e){if(e.code!=='ENOENT')throw e;}
  const bytes=gunzipSync(await fs.readFile(path.join(root,spec.wholeCompressedSource)));
  if(sha(bytes)!==expected)throw Error('Restored model checksum differs');
  await fs.mkdir(path.dirname(target),{recursive:true});
  await fs.writeFile(target,bytes);
  return true;
}
