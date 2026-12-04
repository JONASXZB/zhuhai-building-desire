import * as T from 'three';

const controllers=new WeakMap(),minimum=3;
const objectBases=new WeakMap(),materialBases=new WeakMap(),objectHooks=['onBeforeRender','onAfterRender','onBeforeShadow','onAfterShadow'];
const dynamicPattern=/door|lift|elevator|hinge|sliding|operab|interact|actuat|animat|dynamic|motor|mechanism|toggle|swing|onclick|onpointer|motion|morph|门|电梯|升降|可操作|动态|动画|活动/i;
const isEnabled=value=>value!==undefined&&value!==null&&value!==false&&value!==0&&value!==''&&value!=='false';

function basePrototype(object,cache,methods){
 const direct=Object.getPrototypeOf(object);if(!direct)return null;
 if(cache.has(direct))return cache.get(direct);
 let base=null;
 for(let prototype=direct;prototype;prototype=Object.getPrototypeOf(prototype)){
  // Keep the lowest matching base, so subclass overrides are still custom.
  if(methods.every(name=>typeof Object.getOwnPropertyDescriptor(prototype,name)?.value==='function'))base=prototype;
 }
 cache.set(direct,base);return base;
}
function defaultObjectHooks(object){
 // app.js and twin.js contain independent Three bundles. Compare a source
 // object's own Object3D defaults, never this helper's imported copy or the
 // text of an arbitrary empty function.
 const base=basePrototype(object,objectBases,['traverse','updateMatrixWorld']);
 return!!base&&objectHooks.every(name=>object[name]===base[name]);
}
function defaultMaterialHook(material){
 const base=basePrototype(material,materialBases,['setValues','onBeforeCompile']);
 return!!base&&material.onBeforeCompile===base.onBeforeCompile;
}

function unsafeMetadata(data,seen=new WeakSet()){
 if(!data||typeof data!=='object'||seen.has(data))return false;
 seen.add(data);
 for(const [key,value] of Object.entries(data)){
  if(dynamicPattern.test(key)&&isEnabled(value))return true;
  // A floor may describe its architectural shell as containing a lift core.
  // Only semantic object/behaviour fields identify an operable ancestor; prose
  // such as `stage` or `description` does not turn the entire floor dynamic.
  if(typeof value==='string'&&/^(name|role|category|type|kind|behaviou?r|action|component|mechanism|function|control)$/i.test(key)&&dynamicPattern.test(value))return true;
  if(value&&typeof value==='object'&&unsafeMetadata(value,seen))return true;
 }
 return false;
}
function unsafeObject(object){
 return object.isBone||object.isSkinnedMesh||object.isLOD||object.animations?.length>0||dynamicPattern.test(object.name)||unsafeMetadata(object.userData)||!defaultObjectHooks(object);
}
function ownCategory(object){
 if(object.userData.ceiling)return'ceiling';
 if(object.userData.facadeGlass||object.userData.exteriorGlazing)return'glass';
 return object.userData.category||null;
}
function safeMaterial(material){
 const list=Array.isArray(material)?material:[material];
 return list.length>0&&list.every(m=>m?.isMaterial&&!m.transparent&&m.opacity===1&&!(m.transmission>0)&&m.visible&&m.depthTest&&m.depthWrite&&!m.stencilWrite&&!m.alphaHash&&!m.isShaderMaterial&&!m.isRawShaderMaterial&&(m.blending===T.NormalBlending||m.blending===T.NoBlending)&&defaultMaterialHook(m));
}
function safeMesh(mesh){
 const geometry=mesh.geometry;
 return mesh.isMesh&&!mesh.isSkinnedMesh&&!mesh.isInstancedMesh&&!mesh.isBatchedMesh&&mesh.children.length===0&&geometry?.isBufferGeometry&&!geometry.isInstancedBufferGeometry&&geometry.attributes.position&&!geometry.attributes.skinIndex&&!geometry.attributes.skinWeight&&!Object.values(geometry.attributes).some(a=>a.isInstancedBufferAttribute)&&!Object.values(geometry.morphAttributes).some(a=>a.length>0)&&!mesh.morphTargetInfluences?.length&&!mesh.customDepthMaterial&&!mesh.customDistanceMaterial&&defaultObjectHooks(mesh)&&safeMaterial(mesh.material);
}
function transformSnapshot(object){
 return{object,parent:object.parent,name:object.name,category:ownCategory(object),groupOrder:object.isGroup?object.renderOrder:null,matrix:object.matrix.clone(),position:object.position.clone(),quaternion:object.quaternion.clone(),scale:object.scale.clone(),frame:-1,unchanged:true};
}
function transformUnchanged(record){
 const o=record.object;
 return o.parent===record.parent&&o.name===record.name&&ownCategory(o)===record.category&&(!o.isGroup||o.renderOrder===record.groupOrder)&&!unsafeObject(o)&&o.matrix.equals(record.matrix)&&(!o.matrixAutoUpdate||(o.position.equals(record.position)&&o.quaternion.equals(record.quaternion)&&o.scale.equals(record.scale)));
}
function geometrySnapshot(geometry){
 return{index:geometry.index,indexVersion:geometry.index?.version,attributes:Object.entries(geometry.attributes).map(([name,attribute])=>({name,attribute,version:attribute.version})),drawStart:geometry.drawRange.start,drawCount:geometry.drawRange.count,groups:JSON.stringify(geometry.groups)};
}
function geometryUnchanged(geometry,record){
 return geometry.index===record.index&&geometry.index?.version===record.indexVersion&&Object.keys(geometry.attributes).length===record.attributes.length&&record.attributes.every(({name,attribute,version})=>geometry.attributes[name]===attribute&&attribute.version===version)&&geometry.drawRange.start===record.drawStart&&geometry.drawRange.count===record.drawCount&&JSON.stringify(geometry.groups)===record.groups;
}

// Only furniture gets temporary instancing. Originals remain the source of truth
// for picking, layers, plans, bounds and subsequent frames; neither materials nor
// geometry are cloned/edited. Calling render() always restores visibility, even
// if a WebGL render throws. The WeakMap does not retain abandoned floor models.
export function getFurnitureBatches(model){
 if(controllers.has(model))return controllers.get(model);
 const stats={scannedMeshes:0,eligibleMeshes:0,groupCount:0,groupedMeshes:0,prepareCount:0,restoreCount:0,activeGroups:0,activeInstances:0,lastGroups:0,lastInstances:0,estimatedDrawCallsSaved:0,lastSkippedHidden:0,lastSkippedMoved:0,lastSkippedChanged:0};
 const batchRoot=new T.Group();batchRoot.name='R829 temporary furniture batches';batchRoot.userData={r829FurnitureBatch:true,category:'furniture'};batchRoot.visible=false;
 const groups=[],groupMap=new Map(),transformRecords=new Map(),visibilityMemo=new WeakMap(),hidden=[];
 const identities=new WeakMap();let nextIdentity=0,frame=0,prepared=false,disposed=false;
 const identity=object=>{if(!identities.has(object))identities.set(object,++nextIdentity);return identities.get(object);};
 model.updateWorldMatrix(true,true);const inverse=model.matrixWorld.clone().invert(),rootDeterminant=model.matrixWorld.determinant();
 function snapshot(object){if(!transformRecords.has(object))transformRecords.set(object,transformSnapshot(object));return transformRecords.get(object);}
 function visit(object,inheritedCategory=null,unsafeParent=false,groupOrder=0,path=[]){
  const category=ownCategory(object)||inheritedCategory,unsafe=unsafeParent||unsafeObject(object),order=object.isGroup?object.renderOrder:groupOrder;
  const nextPath=object===model?[]:[...path,object];
  if(object.isMesh){
   stats.scannedMeshes++;
   if(category==='furniture'&&!unsafe&&safeMesh(object)&&rootDeterminant>1e-12&&object.matrixWorld.determinant()>1e-12){
    const localMatrix=new T.Matrix4().multiplyMatrices(inverse,object.matrixWorld);
    if(localMatrix.determinant()>1e-12){
     stats.eligibleMeshes++;const key=[identity(object.geometry),identity(object.material),object.renderOrder,order,object.layers.mask,object.castShadow?1:0,object.receiveShadow?1:0,object.frustumCulled?1:0].join(':');
     if(!groupMap.has(key))groupMap.set(key,{geometry:object.geometry,material:object.material,renderOrder:object.renderOrder,groupOrder:order,layers:object.layers.mask,castShadow:object.castShadow,receiveShadow:object.receiveShadow,frustumCulled:object.frustumCulled,entries:[]});
     groupMap.get(key).entries.push({mesh:object,matrix:localMatrix,path:nextPath.map(snapshot)});
    }
   }
  }
  for(const child of object.children)visit(child,category,unsafe,order,nextPath);
 }
 visit(model);
 for(const group of groupMap.values()){
  if(group.entries.length<minimum)continue;
  const container=new T.Group();container.renderOrder=group.groupOrder;container.userData={r829FurnitureBatch:true,category:'furniture'};
  const batch=new T.InstancedMesh(group.geometry,group.material,group.entries.length);batch.name='R829 temporary furniture instances';batch.userData={r829FurnitureBatch:true,category:'furniture'};batch.visible=false;batch.count=0;batch.renderOrder=group.renderOrder;batch.layers.mask=group.layers;batch.castShadow=group.castShadow;batch.receiveShadow=group.receiveShadow;batch.frustumCulled=group.frustumCulled;batch.matrixAutoUpdate=false;batch.instanceMatrix.setUsage(T.DynamicDrawUsage);
  // Picking remains attached to the original mesh identities, including while
  // a caller performs nested work inside a render transaction.
  batch.raycast=()=>{};batch.boundingBox=new T.Box3();batch.boundingSphere=new T.Sphere().makeEmpty();container.add(batch);batchRoot.add(container);
  const geometryBox=new T.Box3().setFromBufferAttribute(group.geometry.attributes.position);
  groups.push({...group,batch,geometryBox,tempBox:new T.Box3(),geometryState:geometrySnapshot(group.geometry)});stats.groupedMeshes+=group.entries.length;
 }
 stats.groupCount=groups.length;
 if(groups.length)model.add(batchRoot);
 function visible(object){
  if(!object)return true;
  let record=visibilityMemo.get(object);if(record?.frame===frame)return record.visible;
  if(!record){record={frame:-1,visible:true};visibilityMemo.set(object,record);}
  record.frame=frame;record.visible=object.visible&&visible(object.parent);return record.visible;
 }
 function staticPath(path){
  for(const record of path){
   if(record.frame!==frame){record.frame=frame;record.unchanged=transformUnchanged(record);}
   if(!record.unchanged)return false;
  }
  return true;
 }
 function unchangedMesh(mesh,group){
  return mesh.geometry===group.geometry&&mesh.material===group.material&&mesh.renderOrder===group.renderOrder&&mesh.layers.mask===group.layers&&mesh.castShadow===group.castShadow&&mesh.receiveShadow===group.receiveShadow&&mesh.frustumCulled===group.frustumCulled&&defaultObjectHooks(mesh)&&!mesh.customDepthMaterial&&!mesh.customDistanceMaterial;
 }
 function restore(){
  if(!prepared)return;
  for(const {mesh,visible:value} of hidden)mesh.visible=value;
  hidden.length=0;for(const {batch} of groups){batch.visible=false;batch.count=0;batch.boundingBox.makeEmpty();batch.boundingSphere.makeEmpty();}batchRoot.visible=false;prepared=false;stats.activeGroups=0;stats.activeInstances=0;stats.restoreCount++;
 }
 function prepare(){
  if(prepared||disposed)return false;
  prepared=true;frame++;stats.prepareCount++;stats.lastGroups=0;stats.lastInstances=0;stats.estimatedDrawCallsSaved=0;stats.lastSkippedHidden=0;stats.lastSkippedMoved=0;stats.lastSkippedChanged=0;
  try{
   if(unsafeObject(model))return true;
   for(const group of groups){
    const {batch}=group;let count=0;batch.boundingBox.makeEmpty();
    if(!safeMaterial(group.material)||!geometryUnchanged(group.geometry,group.geometryState)){stats.lastSkippedChanged+=group.entries.length;continue;}
    const selected=[];
    for(const entry of group.entries){
     if(!visible(entry.mesh)){stats.lastSkippedHidden++;continue;}
     if(!staticPath(entry.path)){stats.lastSkippedMoved++;continue;}
     if(!unchangedMesh(entry.mesh,group)){stats.lastSkippedChanged++;continue;}
     selected.push(entry);
    }
    if(selected.length<minimum)continue;
    for(const entry of selected){batch.setMatrixAt(count++,entry.matrix);batch.boundingBox.union(group.tempBox.copy(group.geometryBox).applyMatrix4(entry.matrix));hidden.push({mesh:entry.mesh,visible:entry.mesh.visible});entry.mesh.visible=false;}
    batch.count=count;batch.instanceMatrix.needsUpdate=true;batch.boundingBox.getBoundingSphere(batch.boundingSphere);batch.visible=true;stats.lastGroups++;stats.lastInstances+=count;
    const segments=Array.isArray(group.material)?group.geometry.groups.length:1;stats.estimatedDrawCallsSaved+=(count-1)*segments;
   }
   batchRoot.visible=stats.lastGroups>0;stats.activeGroups=stats.lastGroups;stats.activeInstances=stats.lastInstances;return true;
  }catch(error){restore();throw error;}
 }
 function render(renderFn,...args){
  const owner=!prepared;
  try{if(owner)prepare();return renderFn(...args);}finally{if(owner)restore();}
 }
 function dispose(){restore();batchRoot.removeFromParent();for(const {batch} of groups)batch.dispose();disposed=true;controllers.delete(model);}
 const controller={render,prepare,restore,dispose,stats,root:batchRoot,batches:groups.map(group=>group.batch)};controllers.set(model,controller);return controller;
}
