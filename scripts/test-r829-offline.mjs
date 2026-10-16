import test from 'node:test';
import assert from 'node:assert/strict';
import {installR829OfflineRuntime} from '../源文件/r829-offline-runtime.mjs';

const A='a'.repeat(64),B='b'.repeat(64),C='c'.repeat(64);
function setup({loadPacked=async id=>'packed:'+id,decodePacked=async value=>({body:new Blob([value]),compressedBytes:7})}={}){
 const forwarded=[],target={fetch:(...args)=>{forwarded.push(args);return Promise.resolve('native-response');},Blob,Response,DOMException,setTimeout,performance};
 const runtime=installR829OfflineRuntime({target,manifest:{[A]:'./A.js',[B]:'./B.js',[C]:'./C.js'},loadPacked,decodePacked});
 return {target,runtime,forwarded};
}

test('R829 offline bootstrap leaves every unrequested resource unloaded',async()=>{
 let loads=0;const {target,runtime}=setup({loadPacked:async()=>{loads++;return 'payload';}});
 await target.HAIXU_OFFLINE_READY;assert.equal(loads,0);assert.equal(runtime.stats.requests,0);assert.equal(runtime.stats.decompressedBytes,0);
 assert.equal(target.HAIXU_OFFLINE_ASSETS[A],'haixu-offline:'+A);assert.equal(target.document,undefined);
 await target.fetch(target.HAIXU_OFFLINE_ASSETS[A]);assert.equal(loads,1);assert.deepEqual(runtime.report().resources.map(row=>row.id),[A]);
 assert.equal(runtime.stats.decompressed,1);assert.equal(runtime.stats.compressedBytes,7);assert.equal(runtime.stats.decompressedBytes,7);
});

test('Concurrent requests and repeated requests share one load and decompressed Blob',async()=>{
 let loads=0,decodes=0,release;const blocked=new Promise(resolve=>{release=resolve;});
 const {target,runtime}=setup({loadPacked:async()=>{loads++;await blocked;return 'geometry';},decodePacked:async value=>{decodes++;return {body:new Blob([value]),compressedBytes:4};}});
 const first=target.fetch('haixu-offline:'+A),second=target.fetch(new Request('haixu-offline:'+A));
 await Promise.resolve();release();const [a,b]=await Promise.all([first,second]);assert.equal(await a.text(),'geometry');assert.equal(await b.text(),'geometry');
 const cached=await target.fetch('haixu-offline:'+A);assert.equal(await cached.text(),'geometry');assert.equal(loads,1);assert.equal(decodes,1);assert.equal(runtime.stats.cacheHits,2);assert.equal(runtime.stats.inFlight,0);
});

test('Failed scripts and failed decoding remain retryable without poisoning the cache',async()=>{
 let attempts=0;const {target,runtime}=setup({loadPacked:async()=>{if(++attempts===1)throw Error('missing resource');return 'valid';}});
 await assert.rejects(target.fetch('haixu-offline:'+A),/missing resource/);assert.equal(runtime.stats.inFlight,0);
 assert.equal(await (await target.fetch('haixu-offline:'+A)).text(),'valid');assert.equal(attempts,2);assert.equal(runtime.stats.errors,1);assert.equal(runtime.stats.decompressed,1);
 let decodes=0;const second=setup({decodePacked:async()=>{if(++decodes===1)throw Error('bad gzip');return {body:new Blob(['recovered']),compressedBytes:3};}});
 await assert.rejects(second.target.fetch('haixu-offline:'+B),/bad gzip/);await second.target.fetch('haixu-offline:'+B);assert.equal(second.runtime.report().resources[0].attempts,2);
});

test('Network, relative file, URL and Request inputs are forwarded unchanged',async()=>{
 const {target,forwarded}=setup(),request=new Request('https://example.test/model.glb'),options={cache:'no-store'};
 for(const input of ['https://example.test/a','./local.svg',new URL('https://example.test/b'),request])assert.equal(await target.fetch(input,options),'native-response');
 assert.equal(forwarded.length,4);assert.equal(forwarded[3][0],request);assert.equal(forwarded[3][1],options);
});

test('Invalid assets fail locally, and HEAD responses preserve the real decoded length',async()=>{
 const {target,forwarded,runtime}=setup();await assert.rejects(target.fetch('haixu-offline:'+'d'.repeat(64)),/未包含/);
 await assert.rejects(target.fetch('haixu-offline:'+A,{method:'POST'}),/GET/);assert.equal(runtime.stats.loadAttempts,0);assert.equal(forwarded.length,0);
 const response=await target.fetch('haixu-offline:'+A,{method:'HEAD'});assert.equal(await response.text(),'');assert.equal(response.headers.get('Content-Length'),String(('packed:'+A).length));
});

test('Aborting one consumer does not cancel a shared resource for another consumer',async()=>{
 let release,loads=0;const blocked=new Promise(resolve=>{release=resolve;}),controller=new AbortController();
 const {target,runtime}=setup({loadPacked:async()=>{loads++;await blocked;return 'shared';}});
 const aborted=target.fetch('haixu-offline:'+A,{signal:controller.signal}),live=target.fetch('haixu-offline:'+A);controller.abort();
 await assert.rejects(aborted,{name:'AbortError'});release();assert.equal(await (await live).text(),'shared');assert.equal(loads,1);assert.equal(runtime.stats.errors,0);
 const before=runtime.stats.requests;await assert.rejects(target.fetch('haixu-offline:'+B,{signal:controller.signal}),{name:'AbortError'});assert.equal(runtime.stats.requests,before);
});

test('The browser implementation actually creates only the requested script and decodes gzip into a Blob',async()=>{
 const original='actual binary payload',compressed=await new Response(new Blob([original]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer(),packed=Buffer.from(compressed).toString('base64'),scripts=[];
 const target={fetch:()=>{throw Error('unexpected network');},Blob,Response,DOMException,DecompressionStream,atob,setTimeout,performance,
  document:{createElement:()=>({remove(){this.removed=true;}}),head:{append(script){scripts.push(script);queueMicrotask(()=>{target.HAIXU_OFFLINE_PACKED[A]=packed;script.onload();});}}}};
 const runtime=installR829OfflineRuntime({target,manifest:{[A]:'./A.js',[B]:'./B.js'}}),response=await target.fetch('haixu-offline:'+A);
 assert.equal(await response.text(),original);assert.equal(scripts.length,1);assert.equal(scripts[0].src,'./A.js');assert.equal(scripts[0].removed,true);
 assert.equal(runtime.stats.scriptLoads,1);assert.equal(runtime.stats.compressedBytes,compressed.byteLength);assert.equal(runtime.stats.decompressedBytes,original.length);assert.equal(target.HAIXU_OFFLINE_PACKED[A],undefined);
});
