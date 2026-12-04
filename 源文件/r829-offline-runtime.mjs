// The offline manifest contains only tiny URLs. Compressed resource scripts and
// their GLBs are read when fetch actually requests them, never during bootstrap.
export function installR829OfflineRuntime({target=globalThis,manifest={},loadPacked,decodePacked}={}){
 if(target.HAIXU_OFFLINE_RUNTIME?.version==='R8.2.9')return target.HAIXU_OFFLINE_RUNTIME;
 const nativeFetch=target.fetch,cache=new Map(),records=new Map(),started=()=>target.performance?.now?.()??Date.now();
 if(typeof nativeFetch!=='function')throw new Error('离线查看器需要浏览器 fetch 支持');
 target.HAIXU_OFFLINE_PACKED??={};
 const stats={requests:0,loadAttempts:0,scriptLoads:0,cacheHits:0,decompressed:0,compressedBytes:0,decompressedBytes:0,errors:0,inFlight:0};
 const assetURLs=Object.fromEntries(Object.keys(manifest).map(id=>[id,'haixu-offline:'+id]));
 target.HAIXU_OFFLINE_ASSETS=Object.freeze(assetURLs);
 const pause=()=>new Promise(resolve=>target.setTimeout(resolve,0));
 const abortError=()=>new target.DOMException('离线资源请求已取消','AbortError');
 const readPacked=loadPacked||((id,url)=>{
  if(typeof target.HAIXU_OFFLINE_PACKED[id]==='string')return Promise.resolve(target.HAIXU_OFFLINE_PACKED[id]);
  return new Promise((resolve,reject)=>{
   const script=target.document.createElement('script');script.src=url;script.async=true;
   const clean=()=>{script.onload=null;script.onerror=null;script.remove();};
   script.onload=()=>{const value=target.HAIXU_OFFLINE_PACKED[id];clean();typeof value==='string'?resolve(value):reject(new Error('离线资源未注册：'+id));};
   script.onerror=()=>{clean();reject(new Error('离线资源读取失败：'+id));};
   stats.scriptLoads++;records.get(id).scriptLoads++;target.document.head.append(script);
  });
 });
 const unpack=decodePacked||(async packed=>{
  if(typeof target.DecompressionStream!=='function')throw new Error('此浏览器不支持离线 gzip 解压，请使用新版 Chrome、Edge 或 Safari');
  const chunks=[];
  // Bound synchronous base64 work and yield between groups, including while a
  // large whole-building resource is being decoded on slower devices.
  for(let offset=0;offset<packed.length;offset+=65536){
   const decoded=target.atob(packed.slice(offset,offset+65536)),bytes=new Uint8Array(decoded.length);
   for(let i=0;i<decoded.length;i++)bytes[i]=decoded.charCodeAt(i);chunks.push(bytes);
   if(offset>0&&offset%(65536*16)===0)await pause();
  }
  const compressed=new target.Blob(chunks),raw=await new target.Response(compressed.stream().pipeThrough(new target.DecompressionStream('gzip'))).blob();
  return {body:new target.Blob([raw],{type:'model/gltf-binary'}),compressedBytes:compressed.size};
 });
 function resolve(id){
  if(!Object.hasOwn(manifest,id))return Promise.reject(new Error('离线资源未包含在此查看器中：'+id));
  let record=records.get(id);if(!record){record={id,url:manifest[id],requests:0,attempts:0,scriptLoads:0,failures:0,status:'idle',compressedBytes:0,decompressedBytes:0,durationMs:0};records.set(id,record);}
  record.requests++;stats.requests++;
  if(cache.has(id)){stats.cacheHits++;return cache.get(id);}
  const begin=started();record.attempts++;record.status='loading';delete record.lastError;stats.loadAttempts++;stats.inFlight++;
  // Defer work by one microtask so concurrent callers share this same promise,
  // including when an injected loader rejects or throws synchronously.
  const pending=Promise.resolve().then(()=>readPacked(id,manifest[id])).then(packed=>unpack(packed,id)).then(result=>{
   if(!result?.body||typeof result.body.size!=='number')throw new Error('离线解压未返回有效 Blob：'+id);
   record.status='ready';record.compressedBytes=Number(result.compressedBytes)||0;record.decompressedBytes=result.body.size;
   stats.decompressed++;stats.compressedBytes+=record.compressedBytes;stats.decompressedBytes+=record.decompressedBytes;return result.body;
  }).catch(error=>{
   cache.delete(id);record.status='error';record.failures++;record.lastError=String(error);stats.errors++;throw error;
  }).finally(()=>{delete target.HAIXU_OFFLINE_PACKED[id];stats.inFlight--;record.durationMs=started()-begin;});
  cache.set(id,pending);return pending;
 }
 async function waitForResource(pending,signal){
  if(!signal)return pending;if(signal.aborted)throw abortError();
  let listener;
  try{return await Promise.race([pending,new Promise((_,reject)=>{listener=()=>reject(abortError());signal.addEventListener('abort',listener,{once:true});})]);}
  finally{if(listener)signal.removeEventListener('abort',listener);}
 }
 async function offlineFetch(input,init){
  const url=typeof input==='string'?input:input?.url??String(input),match=/^haixu-offline:([0-9a-f]{64})$/.exec(url);
  if(!match)return nativeFetch.call(target,input,init);
  const method=(init?.method||input?.method||'GET').toUpperCase();
  if(!['GET','HEAD'].includes(method))throw new Error('离线模型仅支持 GET 或 HEAD');
  const signal=init?.signal??input?.signal;if(signal?.aborted)throw abortError();
  const blob=await waitForResource(resolve(match[1]),signal);
  return new target.Response(method==='HEAD'?null:blob,{status:200,headers:{'Content-Type':'model/gltf-binary','Content-Length':String(blob.size)}});
 }
 const api={version:'R8.2.9',stats,resolve,report:()=>({version:'R8.2.9',manifestAssets:Object.keys(manifest).length,...stats,resources:[...records.values()].map(record=>({...record}))})};
 target.fetch=offlineFetch;target.HAIXU_OFFLINE_RUNTIME=api;
 // Registration order stays compatible with the existing inline scripts. This
 // does not set model, renderer, first-frame or viewer readiness attributes.
 target.HAIXU_OFFLINE_READY=Promise.resolve();return api;
}
