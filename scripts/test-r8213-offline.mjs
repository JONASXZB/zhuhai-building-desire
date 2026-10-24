import test from'node:test';import assert from'node:assert/strict';import vm from'node:vm';import{execFileSync}from'node:child_process';import{fileURLToPath}from'node:url';
test('R8213 packed specialist head executes metadata before runtime without awaiting an undefined Promise',()=>{
 const root=fileURLToPath(new URL('../',import.meta.url));
 const python=`import runpy\nfrom pathlib import Path\nm=runpy.run_path('源文件/build-offline-r8213.py')\nhtml='<html><head><script>window.R8213_DATA={"version":"R8.2.13"};</script></head><body></body></html>'\nprint(m['pack'](html,m['web'])[0])\n`;
 const html=execFileSync('python3',['-c',python],{cwd:root,encoding:'utf8'}),ctx={fetch,Blob,Response,Request,URL,DecompressionStream,setTimeout,clearTimeout,atob};ctx.window=ctx;vm.createContext(ctx);
 const scripts=[...html.split('</head>')[0].matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);assert.equal(scripts.length,2);
 for(const source of scripts)vm.runInContext(source,ctx);
 assert.equal(ctx.R8213_DATA.version,'R8.2.13');assert.equal(typeof ctx.HAIXU_OFFLINE_READY.then,'function');assert.equal(ctx.HAIXU_OFFLINE_RUNTIME.report().decompressed,0);
});
