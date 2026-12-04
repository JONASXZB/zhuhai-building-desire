import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {createLatestModelCache} from '../源文件/r829-special-model-cache.mjs';
import {createSpecialModelIndex} from '../源文件/r829-special-index.mjs';

const deferred=()=>{let resolve,reject;const promise=new Promise((a,b)=>{resolve=a;reject=b;});return{promise,resolve,reject};};
const tick=()=>new Promise(resolve=>queueMicrotask(resolve));
function fixture(){
 const calls=[],attached=new Set(),requests=new Map();
 const cache=createLatestModelCache({load:(id,onProgress)=>{calls.push(id);const d=deferred();requests.set(id,{...d,onProgress});return d.promise;},attach:model=>attached.add(model),detach:model=>attached.delete(model)});
 return{cache,calls,attached,requests};
}

test('Same-id concurrent selections share one real load and latest progress callback',async()=>{
 const f=fixture(),progressA=[],progressB=[],a=f.cache.request('A',{onProgress:e=>progressA.push(e)}),b=f.cache.request('A',{onProgress:e=>progressB.push(e)});
 await tick();assert.deepEqual(f.calls,['A']);f.requests.get('A').onProgress(25);assert.deepEqual(progressA,[]);assert.deepEqual(progressB,[25]);
 const model={visible:true};f.requests.get('A').resolve(model);
 assert.equal((await a).status,'stale');assert.equal((await b).status,'committed');assert.equal(f.attached.size,1);assert.equal(model.visible,true);assert.equal(f.cache.stats.loads,1);assert.equal(f.cache.stats.inFlightHits,1);assert.equal(f.cache.pendingCount,0);
});

test('Late A cannot replace B or join the active scene after a rapid switch',async()=>{
 const f=fixture(),a=f.cache.request('A'),b=f.cache.request('B');await tick();
 const modelA={visible:true},modelB={visible:true};f.requests.get('B').resolve(modelB);assert.equal((await b).status,'committed');
 f.requests.get('A').resolve(modelA);assert.equal((await a).status,'stale');assert.equal(modelA.visible,false);assert.equal(f.cache.active.id,'B');assert.deepEqual([...f.attached],[modelB]);assert.equal(f.cache.models.get('A'),modelA);
});

test('A failed current selection preserves the prior floor and retries without a rejected promise cache',async()=>{
 const f=fixture(),first=f.cache.request('A');await tick();const modelA={visible:true};f.requests.get('A').resolve(modelA);await first;
 const failed=f.cache.request('B');await tick();f.requests.get('B').reject(Error('network failure'));await assert.rejects(failed,/network failure/);
 assert.equal(modelA.visible,true);assert.equal(f.cache.active.id,'A');assert.equal(f.cache.pendingCount,0);assert.equal(f.cache.requestedId,'B');
 const retry=f.cache.request('B');await tick();const modelB={visible:true};f.requests.get('B').resolve(modelB);await retry;
 assert.deepEqual(f.calls,['A','B','B']);assert.equal(modelA.visible,false);assert.equal(f.cache.active.id,'B');assert.deepEqual([...f.attached],[modelB]);
 await f.cache.request('A');assert.deepEqual(f.calls,['A','B','B']);assert.equal(modelB.visible,false);assert.deepEqual([...f.attached],[modelA]);
});

test('An obsolete load failure cannot overwrite a newer successful selection',async()=>{
 const f=fixture(),a=f.cache.request('A'),b=f.cache.request('B');await tick();const modelB={visible:true};f.requests.get('B').resolve(modelB);await b;
 f.requests.get('A').reject(Error('obsolete error'));const result=await a;assert.equal(result.status,'stale-error');assert.equal(f.cache.stats.failures,0);assert.equal(f.cache.stats.staleFailures,1);assert.equal(f.cache.active.id,'B');assert.deepEqual([...f.attached],[modelB]);
});

test('Preparation hides new geometry and remains subject to the latest selection token',async()=>{
 const preparations=new Map(),attached=new Set(),prepared=new Map();
 const cache=createLatestModelCache({load:async id=>({id,visible:true}),prepare:model=>{assert.equal(model.visible,false);const d=deferred();preparations.set(model.id,d);return d.promise;},attach:model=>attached.add(model),detach:model=>attached.delete(model),onPrepared:(model,id)=>prepared.set(id,model)});
 const a=cache.request('A');await tick();await tick();const b=cache.request('B');await tick();await tick();
 preparations.get('B').resolve();await b;preparations.get('A').resolve();await a;
 assert.equal(prepared.size,2);assert.equal(prepared.get('A').visible,false);assert.deepEqual([...attached].map(m=>m.id),['B']);
});

const layers={glass:true,ceiling:false,routes:false,mep:false,core:true,walls:true,furniture:true,lighting:true};
function box(x,category){const mesh=new T.Mesh(new T.BoxGeometry(2,2,2));mesh.position.x=x;if(category)mesh.userData.category=category;return mesh;}

test('Indexed visible bounds retain inherited categories, independent lighting and original hidden geometry',()=>{
 const model=new T.Group(),furniture=new T.Group(),ceiling=new T.Group(),lights=new T.Group(),hidden=new T.Group();
 furniture.userData.category='furniture';ceiling.userData.ceiling=true;lights.userData={r828:true,category:'lighting'};hidden.visible=false;
 furniture.add(box(0));ceiling.add(box(100));lights.add(box(10));hidden.add(box(200));model.add(furniture,ceiling,lights,hidden);
 const index=createSpecialModelIndex(model);index.apply(layers,'a2f7');let bounds=index.visibleBounds();assert.equal(bounds.min.x,-1);assert.equal(bounds.max.x,11);assert.equal(ceiling.visible,false);assert.equal(lights.visible,true);
 bounds.max.x=999;assert.equal(index.visibleBounds().max.x,11);assert.equal(index.stats.boundsBuilds,1);assert.equal(index.stats.boundsHits,1);
 assert.equal(index.apply({...layers},'a2f7'),false);assert.equal(index.stats.layerPasses,1);
 index.apply({...layers,lighting:false},'a2f7');assert.equal(index.visibleBounds().max.x,1);assert.equal(furniture.visible,true);
 index.apply({...layers,ceiling:true},'a2f7');assert.equal(index.visibleBounds().max.x,101);assert.equal(model.matrixAutoUpdate,false);
});

test('Static world boxes include transformed instances and revisit their cached layer bounds',()=>{
 const model=new T.Group(),instances=new T.InstancedMesh(new T.BoxGeometry(2,2,2),new T.MeshBasicMaterial(),2);
 model.position.set(5,2,0);instances.userData.category='furniture';instances.setMatrixAt(0,new T.Matrix4().makeTranslation(0,0,0));instances.setMatrixAt(1,new T.Matrix4().makeTranslation(20,0,0));model.add(instances);
 const index=createSpecialModelIndex(model);index.apply(layers,'a1f7');assert.deepEqual(index.visibleBounds().min.toArray(),[4,1,-1]);assert.deepEqual(index.visibleBounds().max.toArray(),[26,3,1]);
 index.apply({...layers,furniture:false},'a1f7');assert.equal(index.visibleBounds().isEmpty(),true);index.apply(layers,'a1f7');assert.equal(index.visibleBounds().max.x,26);assert.equal(index.stats.boundsBuilds,2);assert.equal(index.stats.boundsHits,2);
});

test('Applying the active index does not revisit a detached cached floor',async()=>{
 const scene=new T.Scene(),indexes=new WeakMap(),models={A:new T.Group(),B:new T.Group()};for(const model of Object.values(models))model.add(box(0,'furniture'));
 const cache=createLatestModelCache({load:async id=>models[id],prepare:model=>indexes.set(model,createSpecialModelIndex(model)),attach:model=>scene.add(model),detach:model=>scene.remove(model)});
 await cache.request('A');indexes.get(cache.active.model).apply(layers,'A');await cache.request('B');indexes.get(cache.active.model).apply(layers,'B');indexes.get(cache.active.model).apply({...layers,lighting:false},'B');
 assert.equal(indexes.get(models.A).stats.layerPasses,1);assert.equal(indexes.get(models.B).stats.layerPasses,2);assert.equal(scene.children.length,1);assert.equal(scene.children[0],models.B);assert.equal(models.A.parent,null);
});
