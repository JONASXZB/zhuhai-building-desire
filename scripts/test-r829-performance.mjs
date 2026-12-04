import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import * as T from 'three';
import {patchR829App,unpatchR829App} from '../源文件/r829-app-performance.mjs';
import {attachAdaptiveQuality,createSceneModelScope,createLightingIndex} from '../源文件/r829-performance.mjs';
import {createRenderCadence} from '../源文件/r827-render-cadence.mjs';

test('Inactive models leave the render scene and return with their original resources and transforms',()=>{
 const scene=new T.Scene(),cache=new T.Group(),a=new T.Group(),b=new T.Group(),mesh=new T.Mesh(new T.BoxGeometry(),new T.MeshBasicMaterial());a.add(mesh);a.position.set(3,4,5);scene.add(a,b);a.visible=true;b.visible=false;
 const models={a,b,alias:a},scope=createSceneModelScope({models,scene,cache}),geometry=mesh.geometry;scene.updateMatrixWorld();scope.sync();assert.equal(a.parent,scene);assert.equal(b.parent,cache);assert.equal(scope.stats.activeRoots,1);
 a.visible=false;b.visible=true;scope.sync();assert.equal(a.parent,cache);assert.equal(b.parent,scene);assert.equal(models.a,a);assert.equal(mesh.geometry,geometry);assert.deepEqual(a.position.toArray(),[3,4,5]);
 a.visible=true;b.visible=false;scope.sync();scene.updateMatrixWorld();assert.deepEqual(mesh.getWorldPosition(new T.Vector3()).toArray(),[3,4,5]);scope.restore();assert.equal(b.parent,scene);
});

test('Lighting indexes only the selected model once and never changes furniture or ceiling',()=>{
 const a=new T.Group(),lights=new T.Group(),ceiling=new T.Group(),furniture=new T.Group();lights.userData={r828:true,role:'interiorLighting'};a.add(lights,ceiling,furniture);ceiling.visible=false;const index=createLightingIndex();index.apply(a,false);const visited=index.stats.indexedNodes;index.apply(a,true);assert.equal(index.stats.indexedNodes,visited);assert.equal(index.stats.indexedModels,1);assert.equal(lights.visible,true);assert.equal(furniture.visible,true);assert.equal(ceiling.visible,false);
});

test('Moving quality lowers pixel cost, restores exact resting detail, and respects detail mode',()=>{
 let t=0,ratio=1.5,timer=null;const renderer={getPixelRatio:()=>ratio,setPixelRatio:v=>{ratio=v;},render:()=>{t+=40;}},oldRender=renderer.render,controls=new T.EventDispatcher(),cadence={invalidate(){}};
 const q=attachAdaptiveQuality({renderer,controls,cadence,now:()=>t,schedule:f=>{timer=f;return 1;},cancel:()=>{timer=null;}});
 controls.dispatchEvent({type:'start'});assert.equal(ratio,1);renderer.render();renderer.render();renderer.render();assert.equal(ratio,1);assert.equal(q.stats.ratioChanges,1);controls.dispatchEvent({type:'end'});timer();assert.equal(ratio,1.5);assert.equal(q.stats.interacting,false);
 q.setMode('detail');controls.dispatchEvent({type:'start'});for(let i=0;i<4;i++)renderer.render();assert.equal(ratio,1.5);assert.throws(()=>q.setMode('hidden-geometry'));q.dispose();assert.equal(renderer.render,oldRender);assert.equal(ratio,1.5);
});

test('R829 can remove the legacy 25fps ceiling without changing historical default cadence',()=>{
 const c=createRenderCadence({minFrameInterval:40});assert.equal(c.shouldRender(0),true);c.invalidate();assert.equal(c.shouldRender(17),false);c.setMinFrameInterval(0);assert.equal(c.shouldRender(17),true);c.invalidate();assert.equal(c.shouldRender(34),true);assert.throws(()=>c.setMinFrameInterval(-1));assert.equal(c.shouldRender(51),false);
});

test('The real legacy app optimization is reversible, idempotent, and rejects changed anchors',()=>{
 const file=new URL('../发布/app.js',import.meta.url),current=fs.readFileSync(file,'utf8'),old=current.includes('/*R829_VISIBLE_LAYER_SCOPE*/')?unpatchR829App(current):current,patched=patchR829App(old);
 assert.equal(unpatchR829App(patched),old);assert.equal(patchR829App(patched),patched);new vm.Script(patched);assert.throws(()=>patchR829App(old.replace('Ce(),pe(),qe(),D(),ee(b)','Ce(),unknown(),ee(b)')));
 const helper=patched.match(/function \$r829Scope\(m\)\{[^}]*\{\[k.view\]:m\[k.view\]\}:m;\}/)?.[0];assert.ok(helper);const a={},b={},models={a,b},ctx={window:{R829_DATA:{}},k:{view:'b'},models};vm.runInNewContext(helper+';result=$r829Scope(models)',ctx);assert.deepEqual(Object.keys(ctx.result),['b']);assert.equal(ctx.result.b,b);ctx.window.R829_DATA=null;vm.runInNewContext('result=$r829Scope(models)',ctx);assert.equal(ctx.result,models);
});
