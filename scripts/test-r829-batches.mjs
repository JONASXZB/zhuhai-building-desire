import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import * as Foreign from 'three/src/Three.Core.js';
import {getFurnitureBatches} from '../源文件/r829-furniture-batches.mjs';

function fixture(count=6){
 const scene=new T.Scene(),model=new T.Group(),furniture=new T.Group(),geometry=new T.BoxGeometry(1,2,3),material=new T.MeshStandardMaterial();
 model.position.set(12,3,-8);model.rotation.y=.35;model.userData.stage='ARCHITECTURAL_SHELL_WITH_FIVE_LIFT_CORE';furniture.userData.category='furniture';scene.add(model);model.add(furniture);
 const meshes=Array.from({length:count},(_,i)=>{const mesh=new T.Mesh(geometry,material);mesh.position.set(i*3,i%2,-i);mesh.rotation.y=i*.1;furniture.add(mesh);return mesh;});
 return{scene,model,furniture,geometry,material,meshes};
}
const closeMatrix=(a,b)=>a.elements.forEach((value,i)=>assert.ok(Math.abs(value-b.elements[i])<1e-5,`matrix ${i}: ${value} vs ${b.elements[i]}`));

test('Only the render transaction uses shared furniture instances; matrices, references and source visibility survive',()=>{
 const f=fixture(),positions=f.meshes.map(m=>m.position.clone()),attributes={...f.geometry.attributes},beforeMaterial=JSON.stringify(f.material.toJSON()),controller=getFurnitureBatches(f.model);
 assert.equal(getFurnitureBatches(f.model),controller);assert.equal(controller.root.visible,false);assert.equal(controller.stats.groupCount,1);assert.equal(controller.stats.groupedMeshes,6);assert.equal(f.geometry.boundingBox,null);assert.equal(f.geometry.boundingSphere,null);
 const value=controller.render((a,b)=>{
  assert.equal(controller.root.visible,true);assert.equal(controller.stats.activeInstances,6);const batch=controller.batches[0];assert.equal(batch.visible,true);assert.equal(batch.count,6);assert.equal(batch.geometry,f.geometry);assert.equal(batch.material,f.material);
  batch.updateWorldMatrix(true,false);
  f.meshes.forEach((mesh,i)=>{assert.equal(mesh.visible,false);const instance=new T.Matrix4();batch.getMatrixAt(i,instance);closeMatrix(new T.Matrix4().multiplyMatrices(batch.matrixWorld,instance),mesh.matrixWorld);});return a+b;
 },4,8);
 assert.equal(value,12);assert.equal(controller.stats.estimatedDrawCallsSaved,5);assert.equal(controller.stats.lastInstances,6);assert.equal(controller.stats.activeInstances,0);assert.equal(controller.root.visible,false);assert.equal(controller.batches[0].count,0);assert.equal(controller.batches[0].boundingBox.isEmpty(),true);
 f.meshes.forEach((mesh,i)=>{assert.equal(mesh.visible,true);assert.equal(mesh.geometry,f.geometry);assert.equal(mesh.material,f.material);assert.ok(mesh.position.equals(positions[i]));});for(const [name,attribute]of Object.entries(attributes))assert.equal(f.geometry.attributes[name],attribute);
 assert.equal(f.geometry.boundingBox,null);assert.equal(f.geometry.boundingSphere,null);assert.equal(JSON.stringify(f.material.toJSON()),beforeMaterial);assert.equal(f.furniture.children.length,6);
});

test('Visibility and hidden ancestors choose the instance subset without changing layer state',()=>{
 const f=fixture(9),hiddenParent=new T.Group();f.furniture.add(hiddenParent);for(const mesh of f.meshes.slice(6))hiddenParent.add(mesh);hiddenParent.visible=false;f.meshes[0].visible=false;
 const controller=getFurnitureBatches(f.model);controller.render(()=>{assert.equal(controller.stats.activeInstances,5);assert.equal(controller.batches[0].count,5);assert.equal(hiddenParent.visible,false);assert.equal(f.meshes[0].visible,false);assert.equal(f.meshes[6].visible,true);});
 assert.equal(f.meshes[0].visible,false);assert.equal(f.meshes[6].visible,true);assert.equal(hiddenParent.visible,false);
 f.furniture.visible=false;controller.render(()=>{assert.equal(controller.stats.activeInstances,0);assert.equal(controller.root.visible,false);assert.equal(f.meshes[1].visible,true);});assert.equal(f.furniture.visible,false);
 f.furniture.visible=true;f.meshes.slice(1,5).forEach(mesh=>{mesh.visible=false;});controller.render(()=>{assert.equal(controller.stats.activeInstances,0);assert.equal(f.meshes[5].visible,true);});
});

test('Render errors and nested render calls always restore the original scene',()=>{
 const f=fixture(),controller=getFurnitureBatches(f.model);
 assert.throws(()=>controller.render(()=>{assert.equal(controller.stats.activeInstances,6);throw Error('GPU render failed');}),/GPU render failed/);
 assert.ok(f.meshes.every(m=>m.visible));assert.equal(controller.root.visible,false);assert.equal(controller.batches[0].count,0);
 controller.render(()=>{controller.render(()=>assert.ok(f.meshes.every(m=>!m.visible)));assert.ok(f.meshes.every(m=>!m.visible));});assert.ok(f.meshes.every(m=>m.visible));
 controller.prepare();controller.render(()=>assert.ok(f.meshes.every(m=>!m.visible)));assert.ok(f.meshes.every(m=>!m.visible));controller.restore();assert.ok(f.meshes.every(m=>m.visible));
});

test('Dynamic, operable, animated, transparent and unsupported source meshes remain original objects',()=>{
 const f=fixture(3);
 function addTriplet({parent=new T.Group(),geometry=f.geometry,material=f.material,change=()=>{}}={}){f.furniture.add(parent);for(let i=0;i<3;i++){const mesh=new T.Mesh(geometry,material);change(mesh);parent.add(mesh);}return parent;}
 for(const name of ['Door assembly','Lift car','升降门']){const parent=new T.Group();parent.name=name;addTriplet({parent});}
 for(const data of [{dynamic:true},{operable:true},{role:'interactive handle'},{nested:{animation:{active:true}}}]){const parent=new T.Group();parent.userData=data;addTriplet({parent});}
 const animated=new T.Group();animated.animations=[new T.AnimationClip('moving',1,[])];addTriplet({parent:animated});
 const hooked=new T.Group();hooked.onBeforeRender=()=>{};addTriplet({parent:hooked});
 addTriplet({material:new T.MeshStandardMaterial({transparent:true,opacity:.8})});addTriplet({material:new T.MeshPhysicalMaterial({transmission:.5})});addTriplet({material:new T.MeshStandardMaterial({depthWrite:false})});
 addTriplet({change:mesh=>{mesh.scale.x=-1;}});addTriplet({change:mesh=>{mesh.onBeforeRender=()=>{};}});addTriplet({change:mesh=>{mesh.customDepthMaterial=new T.MeshDepthMaterial();}});addTriplet({change:mesh=>{mesh.add(new T.Group());}});
 const morph=f.geometry.clone();morph.morphAttributes.position=[f.geometry.attributes.position.clone()];addTriplet({geometry:morph});
 const lights=addTriplet();lights.userData.category='lighting';const glass=addTriplet();glass.userData.facadeGlass=true;
 f.furniture.add(new T.SkinnedMesh(f.geometry,f.material),new T.InstancedMesh(f.geometry,f.material,3));
 const controller=getFurnitureBatches(f.model);assert.equal(controller.stats.eligibleMeshes,3);assert.equal(controller.stats.groupedMeshes,3);controller.render(()=>assert.equal(controller.stats.activeInstances,3));
 const negative=fixture(3);negative.model.scale.x=-1;assert.equal(getFurnitureBatches(negative.model).stats.groupCount,0);
});

test('Geometry, material, layers, shadows, mesh ordering and ancestor group ordering define separate batches',()=>{
 const f=fixture(0),sets=[];
 function add(change=()=>{},geometry=f.geometry,material=f.material,groupOrder=0){const parent=new T.Group();parent.renderOrder=groupOrder;f.furniture.add(parent);const meshes=[];for(let i=0;i<3;i++){const mesh=new T.Mesh(geometry,material);change(mesh);parent.add(mesh);meshes.push(mesh);}sets.push(meshes);}
 add();add(mesh=>mesh.layers.set(2));add(mesh=>{mesh.renderOrder=3;});add(mesh=>{mesh.castShadow=true;mesh.receiveShadow=true;});add(()=>{},f.geometry.clone());add(()=>{},f.geometry,f.material.clone());add(()=>{},f.geometry,f.material,7);
 const controller=getFurnitureBatches(f.model);assert.equal(controller.stats.groupCount,7);assert.equal(controller.stats.groupedMeshes,21);
 controller.render(()=>{assert.equal(controller.stats.activeGroups,7);assert.equal(controller.stats.activeInstances,21);assert.ok(controller.batches.some(b=>b.layers.mask===4));assert.ok(controller.batches.some(b=>b.renderOrder===3));assert.ok(controller.batches.some(b=>b.castShadow&&b.receiveShadow));assert.ok(controller.batches.some(b=>b.parent.renderOrder===7));});
 const tooFew=fixture(2),small=getFurnitureBatches(tooFew.model);assert.equal(small.stats.groupCount,0);assert.equal(small.root.parent,null);small.render(()=>assert.ok(tooFew.meshes.every(mesh=>mesh.visible)));
});

test('A changed transform, callback, render layer or material safely falls back to unbatched geometry',()=>{
 const f=fixture(7),controller=getFurnitureBatches(f.model);f.meshes[0].position.x+=1;f.meshes[1].layers.set(4);f.meshes[2].onBeforeRender=()=>{};f.meshes[3].userData.dynamic=true;
 controller.render(()=>{assert.equal(controller.stats.activeInstances,3);for(const mesh of f.meshes.slice(0,4))assert.equal(mesh.visible,true);assert.ok(f.meshes.slice(4).every(mesh=>!mesh.visible));});assert.ok(f.meshes.every(mesh=>mesh.visible));
 f.material.transparent=true;controller.render(()=>{assert.equal(controller.stats.activeInstances,0);assert.ok(f.meshes.every(mesh=>mesh.visible));});
 const edited=fixture(),editedController=getFurnitureBatches(edited.model);edited.geometry.attributes.position.needsUpdate=true;editedController.render(()=>{assert.equal(editedController.stats.activeInstances,0);assert.equal(editedController.stats.lastSkippedChanged,6);});
});

test('Ordinary whole-model bounds are unchanged before and after temporary batches render',()=>{
 const f=fixture(),before=new T.Box3().setFromObject(f.model),controller=getFurnitureBatches(f.model);
 assert.ok(new T.Box3().setFromObject(f.model).equals(before));controller.render(()=>{});assert.ok(new T.Box3().setFromObject(f.model).equals(before));
 f.model.position.add(new T.Vector3(5,0,2));f.model.rotation.y+=.2;f.model.updateWorldMatrix(true,true);
 controller.render(()=>{const batch=controller.batches[0];batch.updateWorldMatrix(true,false);for(let i=0;i<f.meshes.length;i++){const m=new T.Matrix4();batch.getMatrixAt(i,m);closeMatrix(new T.Matrix4().multiplyMatrices(batch.matrixWorld,m),f.meshes[i].matrixWorld);}});
});

test('Disposing only removes auxiliary objects and releases their instance buffers',()=>{
 const f=fixture(),controller=getFurnitureBatches(f.model);let geometryDisposed=0,materialDisposed=0,batchDisposed=0;f.geometry.addEventListener('dispose',()=>geometryDisposed++);f.material.addEventListener('dispose',()=>materialDisposed++);controller.batches[0].addEventListener('dispose',()=>batchDisposed++);
 controller.prepare();controller.dispose();assert.ok(f.meshes.every(mesh=>mesh.visible));assert.equal(controller.root.parent,null);assert.equal(geometryDisposed,0);assert.equal(materialDisposed,0);assert.equal(batchDisposed,1);assert.notEqual(getFurnitureBatches(f.model),controller);
});

test('Default hooks from a genuinely independent Three copy can batch without changing resource identities',()=>{
 assert.notEqual(Foreign.Object3D.prototype,T.Object3D.prototype);assert.notEqual(Foreign.Material.prototype,T.Material.prototype);
 const model=new Foreign.Group(),furniture=new Foreign.Group(),geometry=new Foreign.BoxGeometry(1,1,1),material=new Foreign.MeshStandardMaterial();furniture.userData.category='furniture';model.add(furniture);
 assert.notEqual(material.onBeforeCompile,T.Material.prototype.onBeforeCompile);
 const meshes=Array.from({length:5},(_,i)=>{const mesh=new Foreign.Mesh(geometry,material);mesh.position.x=i*2;furniture.add(mesh);return mesh;});assert.notEqual(meshes[0].onBeforeRender,T.Object3D.prototype.onBeforeRender);
 const controller=getFurnitureBatches(model);assert.equal(controller.stats.groupCount,1);assert.equal(controller.stats.groupedMeshes,5);
 controller.render(()=>{assert.equal(controller.stats.activeInstances,5);assert.equal(controller.batches[0].geometry,geometry);assert.equal(controller.batches[0].material,material);assert.ok(meshes.every(mesh=>!mesh.visible));});assert.ok(meshes.every(mesh=>mesh.visible));
});

test('Foreign custom hooks remain excluded even when their function bodies are empty',()=>{
 const model=new Foreign.Group(),furniture=new Foreign.Group(),geometry=new Foreign.BoxGeometry(1,1,1),material=new Foreign.MeshStandardMaterial();furniture.userData.category='furniture';model.add(furniture);
 const defaults=Array.from({length:3},()=>{const mesh=new Foreign.Mesh(geometry,material);furniture.add(mesh);return mesh;});
 class HookedMesh extends Foreign.Mesh{onBeforeRender(){}}
 class HookedMaterial extends Foreign.MeshStandardMaterial{onBeforeCompile(){}}
 class HookedGroup extends Foreign.Group{onBeforeRender(){}}
 const custom=[];
 for(let i=0;i<3;i++){
  const own=new Foreign.Mesh(geometry,material);own.onBeforeRender=()=>{};custom.push(own);furniture.add(own);
  const inherited=new HookedMesh(geometry,material);custom.push(inherited);furniture.add(inherited);
  const shader=new Foreign.Mesh(geometry,new HookedMaterial());custom.push(shader);furniture.add(shader);
  const parent=new HookedGroup(),child=new Foreign.Mesh(geometry,material);parent.add(child);custom.push(child);furniture.add(parent);
 }
 const controller=getFurnitureBatches(model);assert.equal(controller.stats.eligibleMeshes,3);assert.equal(controller.stats.groupedMeshes,3);
 controller.render(()=>{assert.ok(defaults.every(mesh=>!mesh.visible));assert.ok(custom.every(mesh=>mesh.visible));});assert.ok([...defaults,...custom].every(mesh=>mesh.visible));
 defaults[0].onAfterRender=()=>{};controller.render(()=>assert.equal(controller.stats.activeInstances,0));assert.ok(defaults.every(mesh=>mesh.visible));
});
