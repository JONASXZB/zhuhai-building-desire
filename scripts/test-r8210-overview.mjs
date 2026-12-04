import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import * as Foreign from 'three/src/Three.Core.js';
import {createOverviewRenderer} from '../源文件/r8210-overview.mjs';

function setup(){const scene=new T.Scene(),model=new T.Group(),before=new T.Group(),after=new T.Group();scene.add(before,model,after);return{scene,model,before,after,camera:new T.PerspectiveCamera()};}
function mesh(parent,name='shell',category='structure',material=new T.MeshBasicMaterial(),geometry=new T.BoxGeometry()){
 const object=new T.Mesh(geometry,material);object.name=name;if(category)object.userData.category=category;parent.add(object);return object;
}
function leaves(proxy){const result=[];proxy.traverse(o=>{if(o.isMesh||o.isLine||o.isPoints)result.push(o);});return result;}
function render(controller,env,callback=()=>{}){return controller.render(env.scene,env.camera,callback,{signature:'layers'});}

test('Overview merges compatible originals in model coordinates and preserves the source graph and resources',()=>{
 const env=setup(),material=new T.MeshStandardMaterial(),geometry=new T.BoxGeometry(),a=mesh(env.model,'a','structure',material,geometry),b=mesh(env.model,'b','structure',material,geometry);a.position.x=3;b.position.x=-3;env.model.position.set(6,7,8);env.scene.position.set(1,2,3);const controller=createOverviewRenderer({model:env.model});const originalChildren=[...env.scene.children];
 const result=render(controller,env,(scene,camera)=>{assert.equal(scene,env.scene);assert.equal(camera,env.camera);assert.equal(env.model.parent,null);assert.equal(scene.children[1],controller.proxy);const objects=leaves(controller.proxy);assert.equal(objects.length,1);assert.equal(objects[0].material,material);assert.notEqual(objects[0].geometry,geometry);assert.deepEqual(controller.proxy.matrix.elements,env.model.matrix.elements);objects[0].geometry.computeBoundingBox();assert.deepEqual(objects[0].geometry.boundingBox.min.toArray(),[-3.5,-.5,-.5]);return 42;});
 assert.equal(result,42);assert.deepEqual(env.scene.children,originalChildren);assert.equal(env.model.parent,env.scene);assert.equal(a.geometry,geometry);assert.equal(b.geometry,geometry);assert.equal(a.material,material);assert.equal(controller.stats.mergedSources,2);assert.equal(controller.stats.triangles,24);assert.equal(controller.proxy.parent,null);assert.deepEqual(a.position.toArray(),[3,0,0]);controller.dispose();
});

test('Facade names retain A1 spandrels and fins while A2 shell, crown, ribbons, bridges and outdoors remain represented',()=>{
 const env=setup();
 for(const name of ['Facade_0_F22','Vertical_facade_fins','A2_FUTURE_FACADE_RIBBONS','A2_120m_FACETED_CROWN','HAIXU_CAMPUS_LANDSCAPE_R71','R826_bridge22 待结构/消防/电梯专业确认','R826_bridge25 待结构/消防/电梯专业确认','LINK_22F']){const group=new T.Group();group.name=name;env.model.add(group);mesh(group,name==='Facade_0_F22'?'Horizontal_spandrel':'retained member',null);}
 const a2=new T.Group();a2.name='A2_07F';env.model.add(a2);for(const category of ['structure','slabs','glass'])mesh(a2,category,category);
 mesh(env.model,'Office chair','furniture');mesh(env.model,'Luminaire','lighting');const c=createOverviewRenderer({model:env.model});render(c,env);assert.equal(c.stats.candidateMeshes,11);assert.equal(c.stats.visibleCandidates,11);assert.equal(c.stats.sourceMeshes,13);c.dispose();
});

test('Basements and interior fitout finishes are excluded without removing their original resources',()=>{
 const env=setup(),basement=new T.Group(),interior=new T.Group();basement.name='A2_B1';interior.name='A1_7F_R81_Fitout';env.model.add(basement,interior);mesh(basement,'slab','slabs');mesh(interior,'R824_INTERIOR_FINISHES','slabs');mesh(env.model,'outer wall','structure');const c=createOverviewRenderer({model:env.model});render(c,env);assert.equal(c.stats.sourceMeshes,3);assert.equal(c.stats.candidateMeshes,1);assert.equal(basement.children.length,1);assert.equal(interior.children.length,1);c.dispose();
});

test('A hidden ancestor and user layer masks are respected, including signature changes and return to a cached mode',()=>{
 const env=setup(),group=new T.Group();env.model.add(group);const a=mesh(group),b=mesh(env.model);a.layers.set(3);b.layers.set(4);group.visible=false;const c=createOverviewRenderer({model:env.model});render(c,env);assert.equal(c.stats.visibleCandidates,1);assert.equal(leaves(c.proxy)[0].layers.mask,b.layers.mask);const builds=c.stats.builds;render(c,env);assert.equal(c.stats.builds,builds);assert.equal(c.stats.cacheHits,1);
 group.visible=true;c.render(env.scene,env.camera,()=>{},{signature:'show'});assert.equal(c.stats.visibleCandidates,2);assert.deepEqual(leaves(c.proxy).map(o=>o.layers.mask).sort(),[a.layers.mask,b.layers.mask].sort());assert.equal(a.layers.mask,8);assert.equal(b.layers.mask,16);group.visible=false;render(c,env);assert.equal(c.stats.builds,2);assert.equal(c.stats.cacheHits,2);c.dispose();
});

test('A thrown or nested renderer restores the source parent, sibling index, visibility and detached proxy',()=>{
 const env=setup();mesh(env.model);const c=createOverviewRenderer({model:env.model}),original=[...env.scene.children];let nested=0;
 assert.throws(()=>render(c,env,()=>{c.render(env.scene,env.camera,()=>{nested++;assert.equal(env.scene.children[1],c.proxy);assert.equal(env.model.parent,null);});env.model.visible=false;throw Error('GPU exception');}),/GPU exception/);
 assert.equal(nested,1);assert.equal(c.stats.nestedRenders,1);assert.equal(c.stats.restores,1);assert.deepEqual(env.scene.children,original);assert.equal(env.model.visible,true);assert.equal(env.model.parent,env.scene);assert.equal(c.proxy.parent,null);c.dispose();
});

test('Hidden or differently parented sources bypass the appearance transaction',()=>{
 const env=setup();mesh(env.model);const c=createOverviewRenderer({model:env.model});env.model.visible=false;let draws=0;render(c,env,()=>draws++);env.model.visible=true;const other=new T.Group();other.add(env.model);render(c,env,()=>draws++);assert.equal(draws,2);assert.equal(c.stats.builds,0);assert.equal(c.stats.bypasses,2);assert.equal(env.model.parent,other);c.dispose();
});

test('Transparent, negative determinant, multi-material and instanced objects retain separate original-resource fallbacks',()=>{
 const env=setup(),transparent=new T.MeshPhysicalMaterial({transparent:true,opacity:.42,transmission:.18}),glass=mesh(env.model,'glass','glass',transparent),negative=mesh(env.model,'mirrored','structure'),multi=mesh(env.model,'array material','structure',[new T.MeshBasicMaterial(),new T.MeshBasicMaterial()]);negative.scale.x=-1;const instanced=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),2);instanced.name='columns';instanced.userData.category='structure';instanced.setMatrixAt(0,new T.Matrix4());instanced.setMatrixAt(1,new T.Matrix4().makeTranslation(3,0,0));env.model.add(instanced);
 const c=createOverviewRenderer({model:env.model});render(c,env);const objects=leaves(c.proxy);assert.equal(objects.length,4);for(const source of [glass,negative,multi,instanced]){const copy=objects.find(o=>o.geometry===source.geometry);assert.ok(copy);assert.equal(copy.material,source.material);assert.equal(copy.raycast({ray:{}},[]),undefined);}
 assert.equal(objects.find(o=>o.geometry===negative.geometry).matrix.determinant(),-1);const copy=objects.find(o=>o.isInstancedMesh);assert.equal(copy.instanceMatrix,instanced.instanceMatrix);assert.equal(copy.count,2);assert.equal(glass.material.opacity,.42);assert.equal(glass.material.transmission,.18);assert.equal(c.stats.mergedSources,0);c.dispose();
});

test('Fallback live instance count changes, transform changes and newly added shell geometry invalidate stale proxies',()=>{
 const env=setup(),group=new T.Group();env.model.add(group);const a=mesh(group),b=mesh(group,'same','structure',a.material,a.geometry);b.position.x=2;const c=createOverviewRenderer({model:env.model});render(c,env);group.position.x=5;render(c,env);assert.equal(c.stats.invalidations,1);leaves(c.proxy)[0].geometry.computeBoundingBox();assert.equal(leaves(c.proxy)[0].geometry.boundingBox.min.x,4.5);
 mesh(group,'new column','structure',a.material,a.geometry);render(c,env);assert.equal(c.stats.invalidations,2);assert.equal(c.stats.visibleCandidates,3);const instances=new T.InstancedMesh(a.geometry,a.material,3);instances.userData.category='structure';group.add(instances);render(c,env);instances.count=1;render(c,env);assert.equal(leaves(c.proxy).find(o=>o.isInstancedMesh).count,1);c.dispose();
});

test('Geometry attribute versions, resource replacement and material transparency changes trigger safe rebuilds',()=>{
 const env=setup(),a=mesh(env.model),b=mesh(env.model,'b','structure',a.material,a.geometry);const c=createOverviewRenderer({model:env.model});render(c,env);const first=c.proxy;a.geometry.attributes.position.needsUpdate=true;render(c,env);assert.notEqual(c.proxy,first);assert.equal(c.stats.invalidations,1);a.geometry=new T.SphereGeometry();render(c,env);assert.equal(c.stats.invalidations,2);a.material=new T.MeshBasicMaterial();render(c,env);assert.equal(c.stats.invalidations,3);b.material.transparent=true;render(c,env);assert.equal(c.stats.invalidations,4);assert.ok(leaves(c.proxy).some(o=>o.geometry===b.geometry&&o.material===b.material));c.dispose();
});

test('Attribute schemas, group orders, mesh orders and layer masks never get merged together',()=>{
 const env=setup(),material=new T.MeshBasicMaterial(),geometry=new T.BoxGeometry();const a=mesh(env.model,'a','structure',material,geometry),b=mesh(env.model,'b','structure',material,geometry),c=mesh(env.model,'c','structure',material,geometry.clone());c.geometry.deleteAttribute('uv');b.layers.set(2);const group=new T.Group();group.renderOrder=7;env.model.add(group);mesh(group,'ordered','structure',material,geometry);const e=mesh(env.model,'mesh order','structure',material,geometry);e.renderOrder=6;const controller=createOverviewRenderer({model:env.model});render(controller,env);assert.equal(controller.stats.proxyMeshes,5);assert.equal(controller.stats.mergedSources,0);assert.equal(leaves(controller.proxy).find(o=>o.renderOrder===6).renderOrder,6);assert.equal(leaves(controller.proxy).find(o=>o.parent.renderOrder===7).parent.renderOrder,7);assert.equal(a.renderOrder,0);controller.dispose();
});

test('Unsupported draw ranges and custom dynamic hooks fall back without editing source geometry',()=>{
 const env=setup(),a=mesh(env.model),b=mesh(env.model,'partial','structure',a.material,a.geometry.clone());b.geometry.setDrawRange(3,6);a.userData.dynamic=true;a.onBeforeRender=function(){this.userData.rendered=true;};const c=createOverviewRenderer({model:env.model});render(c,env);const objects=leaves(c.proxy);assert.equal(c.stats.mergedSources,0);assert.equal(objects.find(o=>o.geometry===b.geometry).geometry.drawRange.start,3);assert.equal(objects.find(o=>o.geometry===a.geometry).onBeforeRender,a.onBeforeRender);assert.equal(a.userData.rendered,undefined);c.dispose();
});

test('Cache eviction and disposal release only derived geometries, never source materials or geometry',()=>{
 const env=setup(),a=mesh(env.model);mesh(env.model,'b','structure',a.material,a.geometry);let originalGeometryDisposals=0,materialDisposals=0,derivedDisposals=0;a.geometry.addEventListener('dispose',()=>originalGeometryDisposals++);a.material.addEventListener('dispose',()=>materialDisposals++);const c=createOverviewRenderer({model:env.model,cacheLimit:1});render(c,env);leaves(c.proxy)[0].geometry.addEventListener('dispose',()=>derivedDisposals++);c.render(env.scene,env.camera,()=>{},{signature:'second'});assert.equal(derivedDisposals,1);assert.equal(c.stats.disposedGeometries,1);c.dispose();c.dispose();assert.equal(originalGeometryDisposals,0);assert.equal(materialDisposals,0);assert.equal(c.proxy,null);assert.equal(env.model.parent,env.scene);assert.equal(a.geometry.attributes.position.count,24);
});

test('Disposing during rendering delays proxy release until source restoration',()=>{
 const env=setup();mesh(env.model);const c=createOverviewRenderer({model:env.model});render(c,env,()=>{c.dispose();assert.equal(c.proxy.parent,env.scene);});assert.equal(env.model.parent,env.scene);assert.equal(c.proxy,null);assert.equal(c.stats.restores,1);let draws=0;render(c,env,()=>draws++);assert.equal(draws,1);
});

test('Independent Three bundles merge default static mesh hooks and preserve foreign resource identities',()=>{
 assert.notEqual(Foreign.Object3D.prototype,T.Object3D.prototype);const scene=new Foreign.Scene(),model=new Foreign.Group(),geometry=new Foreign.BoxGeometry(),material=new Foreign.MeshBasicMaterial();scene.add(model);for(let i=0;i<3;i++){const object=new Foreign.Mesh(geometry,material);object.userData.category='structure';object.position.x=i;model.add(object);}const c=createOverviewRenderer({model});c.render(scene,new Foreign.PerspectiveCamera(),()=>{assert.equal(leaves(c.proxy).length,1);assert.equal(leaves(c.proxy)[0].material,material);});assert.equal(c.stats.mergedSources,3);assert.equal(model.children[0].geometry,geometry);c.dispose();
});

test('An initially empty exterior cache notices a new direct shell child',()=>{
 const env=setup(),c=createOverviewRenderer({model:env.model});render(c,env);assert.equal(c.stats.proxyMeshes,0);mesh(env.model);render(c,env);assert.equal(c.stats.proxyMeshes,1);assert.equal(c.stats.invalidations,1);c.dispose();
});

test('Adding morph attributes after caching cannot retain baked geometry from an earlier schema',()=>{
 const env=setup(),a=mesh(env.model);mesh(env.model,'b','structure',a.material,a.geometry);const c=createOverviewRenderer({model:env.model});render(c,env);assert.equal(c.stats.mergedSources,2);a.geometry.morphAttributes.position=[a.geometry.attributes.position.clone()];render(c,env);assert.equal(c.stats.invalidations,1);assert.equal(c.stats.mergedSources,0);assert.equal(c.stats.fallbackMeshes,2);assert.equal(leaves(c.proxy)[0].geometry,a.geometry);c.dispose();
});

test('Material programs that depend on per-object space retain original geometry fallbacks',()=>{
 const env=setup(),custom=new T.MeshStandardMaterial(),displacement=new T.MeshStandardMaterial({displacementMap:new T.Texture()}),normal=new T.MeshStandardMaterial({normalMap:new T.Texture(),normalMapType:T.ObjectSpaceNormalMap});custom.onBeforeCompile=()=>{};for(const material of [custom,displacement,normal])for(let i=0;i<2;i++)mesh(env.model,'per object shading','structure',material);const c=createOverviewRenderer({model:env.model});render(c,env);assert.equal(c.stats.mergedSources,0);assert.equal(c.stats.fallbackMeshes,6);assert.ok(leaves(c.proxy).every(o=>[custom,displacement,normal].includes(o.material)));c.dispose();
});
