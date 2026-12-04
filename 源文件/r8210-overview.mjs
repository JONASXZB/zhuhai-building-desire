import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// An appearance view, never a replacement for the retained building model.
// Selection follows the measured R828 shell profile, with named facade and
// bridge roots kept even where old assets have no category metadata.
const shellCategories=new Set(['facade','garden','glass','ground','landscape','paving','planting','platform','roads','slabs','structure']);
const shellName=/^(?:Facade_\d+_F\d+|Vertical_facade_fins|A2_FUTURE_FACADE_RIBBONS|A2_120m_FACETED_CROWN|HAIXU_CAMPUS_LANDSCAPE_R71|Floor_slab_|Roof_deck_|Ground_structural_slab_)/i;
const bridgeName=/^(?:R826_bridge(?:22|25)(?:\b|_)|LINK_\d+F(?:\b|_))/i;
const basementName=/(?:^|_)(?:B1|B2)(?:_|$)|^Parking_structural_slab|^Parking_|^A2_basement/i;
const interiorName=/(?:Fitout|INTERIOR_FINISHES|Public_WC|WC_furniture|WC_walls)/i;
const dynamicName=/door|lift|elevator|hinge|operab|animat|dynamic|motor|mechanism|toggle|swing|门|电梯|动态|动画/i;
const metadataKeys=['category','ceiling','facadeGlass','exteriorGlazing','haixuExteriorGlazing','campusLandscape','r829FurnitureBatch','r8210OverviewProxy','a2CoreRoot','role','type','dynamic','animated','liftDoor','door'];
const objectHooks=['onBeforeRender','onAfterRender','onBeforeShadow','onAfterShadow'];
const objectBases=new WeakMap(),materialBases=new WeakMap();
function defaultHooks(object){
 const direct=Object.getPrototypeOf(object);let base=objectBases.get(direct);
 if(!base){for(let p=direct;p;p=Object.getPrototypeOf(p))if(Object.hasOwn(p,'traverse')&&Object.hasOwn(p,'updateMatrixWorld'))base=p;objectBases.set(direct,base);}
 return!!base&&objectHooks.every(k=>object[k]===base[k]);
}
function defaultMaterialHook(material){
 const direct=Object.getPrototypeOf(material);let base=materialBases.get(direct);
 if(!base){for(let p=direct;p;p=Object.getPrototypeOf(p))if(Object.hasOwn(p,'setValues')&&Object.hasOwn(p,'onBeforeCompile'))base=p;materialBases.set(direct,base);}
 return!!base&&material.onBeforeCompile===base.onBeforeCompile;
}
function metadataSnapshot(object){return metadataKeys.map(k=>object.userData?.[k]);}
function category(object,inherited){return object.userData?.ceiling?'ceiling':object.userData?.facadeGlass||object.userData?.exteriorGlazing||object.userData?.haixuExteriorGlazing?'glass':object.userData?.category||inherited;}
function sourceRecord(object){
 return{object,parent:object.parent,children:[...object.children],name:object.name,visible:object.visible,metadata:metadataSnapshot(object),matrix:object.matrix.clone(),position:object.position.clone(),quaternion:object.quaternion.clone(),scale:object.scale.clone(),matrixAutoUpdate:object.matrixAutoUpdate,renderOrder:object.renderOrder,layers:object.layers.mask,castShadow:object.castShadow,receiveShadow:object.receiveShadow,frustumCulled:object.frustumCulled,hooks:objectHooks.map(k=>object[k])};
}
function sourceUnchanged(record,model){
 const o=record.object;
 return(o===model||o.parent===record.parent)&&o.children.length===record.children.length&&record.children.every((child,i)=>o.children[i]===child)&&o.name===record.name&&o.visible===record.visible&&metadataKeys.every((k,i)=>o.userData?.[k]===record.metadata[i])&&o.matrixAutoUpdate===record.matrixAutoUpdate&&o.matrix.equals(record.matrix)&&(!o.matrixAutoUpdate||(o.position.equals(record.position)&&o.quaternion.equals(record.quaternion)&&o.scale.equals(record.scale)))&&o.renderOrder===record.renderOrder&&o.layers.mask===record.layers&&o.castShadow===record.castShadow&&o.receiveShadow===record.receiveShadow&&o.frustumCulled===record.frustumCulled&&objectHooks.every((k,i)=>o[k]===record.hooks[i]);
}
function geometryRecord(geometry){
 const attribute=(name,a)=>({name,attribute:a,array:a.array,version:a.version,dataVersion:a.data?.version,itemSize:a.itemSize,normalized:a.normalized,count:a.count,gpuType:a.gpuType});
 return{geometry,index:geometry.index,indexArray:geometry.index?.array,indexVersion:geometry.index?.version,attributes:Object.entries(geometry.attributes||{}).map(([name,a])=>attribute(name,a)),groups:JSON.stringify(geometry.groups),start:geometry.drawRange?.start,count:geometry.drawRange?.count,morph:geometry.morphAttributes,morphKeys:Object.keys(geometry.morphAttributes||{}),morphAttributes:Object.entries(geometry.morphAttributes||{}).flatMap(([name,list])=>list.map((a,i)=>({...attribute(name,a),i})))};
}
function geometryUnchanged(record){
 const g=record.geometry;
 const attributeUnchanged=(a,r)=>a===r.attribute&&a.array===r.array&&a.version===r.version&&a.data?.version===r.dataVersion&&a.itemSize===r.itemSize&&a.normalized===r.normalized&&a.count===r.count&&a.gpuType===r.gpuType;
 return g.index===record.index&&g.index?.array===record.indexArray&&g.index?.version===record.indexVersion&&Object.keys(g.attributes||{}).length===record.attributes.length&&record.attributes.every(r=>attributeUnchanged(g.attributes[r.name],r))&&JSON.stringify(g.groups)===record.groups&&g.drawRange?.start===record.start&&g.drawRange?.count===record.count&&g.morphAttributes===record.morph&&Object.keys(g.morphAttributes||{}).length===record.morphKeys.length&&record.morphKeys.every(k=>Object.hasOwn(g.morphAttributes,k))&&record.morphAttributes.every(r=>attributeUnchanged(g.morphAttributes[r.name]?.[r.i],r))&&Object.values(g.morphAttributes||{}).reduce((sum,list)=>sum+list.length,0)===record.morphAttributes.length;
}
function triangles(mesh){const g=mesh.geometry;if(!g?.attributes?.position)return 0;const n=g.index?.count??g.attributes.position.count;return Math.floor(Math.max(0,Math.min(n-(g.drawRange?.start||0),g.drawRange?.count??Infinity))/3)*(mesh.isInstancedMesh?mesh.count:1);}
function schema(geometry){return Object.entries(geometry.attributes).sort(([a],[b])=>a.localeCompare(b)).map(([name,a])=>[name,a.array.constructor.name,a.itemSize,a.normalized,a.gpuType].join(':')).join('|')+';index='+!!geometry.index;}
function mergeable(mesh,matrix,unsafeAncestor){
 const g=mesh.geometry,m=mesh.material,p=g?.attributes?.position;
 return!unsafeAncestor&&defaultHooks(mesh)&&!mesh.isSkinnedMesh&&!mesh.isInstancedMesh&&!mesh.isBatchedMesh&&!mesh.isLOD&&!mesh.animations?.length&&!dynamicName.test(mesh.name)&&!mesh.userData?.dynamic&&!mesh.userData?.animated&&!mesh.userData?.door&&!mesh.userData?.liftDoor&&!mesh.customDepthMaterial&&!mesh.customDistanceMaterial&&!mesh.morphTargetInfluences?.length&&g?.isBufferGeometry&&!g.isInstancedBufferGeometry&&p&&p.itemSize===3&&(p.array instanceof Float32Array||p.array instanceof Float64Array)&&!Object.values(g.morphAttributes||{}).some(a=>a.length)&&Object.values(g.attributes).every(a=>!a.isInterleavedBufferAttribute&&!a.isInstancedBufferAttribute&&a.count===p.count)&&(!g.drawRange||g.drawRange.start===0&&g.drawRange.count>=(g.index?.count??p.count))&&matrix.determinant()>1e-12&&!Array.isArray(m)&&m?.isMaterial&&!m.transparent&&!(m.transmission>0)&&!m.isShaderMaterial&&!m.isRawShaderMaterial&&defaultMaterialHook(m)&&!m.displacementMap&&!(m.normalMap&&m.normalMapType===T.ObjectSpaceNormalMap);
}
const materialFlags=m=>[m?.transparent,m?.transmission,m?.visible,m?.onBeforeCompile,m?.displacementMap,m?.normalMap,m?.normalMapType];
function materialRecord(mesh){const list=Array.isArray(mesh.material)?mesh.material:[mesh.material];return{mesh,geometry:mesh.geometry,material:mesh.material,list:[...list],flags:list.map(materialFlags),depth:mesh.customDepthMaterial,distance:mesh.customDistanceMaterial,instanceMatrix:mesh.instanceMatrix,instanceColor:mesh.instanceColor,count:mesh.count,morph:mesh.morphTargetInfluences,skeleton:mesh.skeleton};}
function materialUnchanged(record){const o=record.mesh,list=Array.isArray(o.material)?o.material:[o.material];return o.geometry===record.geometry&&o.material===record.material&&list.length===record.list.length&&list.every((m,i)=>m===record.list[i]&&materialFlags(m).every((v,j)=>v===record.flags[i][j]))&&o.customDepthMaterial===record.depth&&o.customDistanceMaterial===record.distance&&o.instanceMatrix===record.instanceMatrix&&o.instanceColor===record.instanceColor&&o.count===record.count&&o.morphTargetInfluences===record.morph&&o.skeleton===record.skeleton;}

export function createOverviewRenderer({model,cacheLimit=2}={}){
 if(!model?.isObject3D)throw TypeError('An original overview model is required');
 if(!Number.isInteger(cacheLimit)||cacheLimit<1)throw TypeError('cacheLimit must be a positive integer');
 const cache=new Map(),identities=new WeakMap();let nextIdentity=0,current=null,active=0,disposed=false;
 const stats={builds:0,cacheHits:0,cacheMisses:0,invalidations:0,renders:0,nestedRenders:0,bypasses:0,restores:0,disposedGeometries:0,sourceNodes:0,sourceMeshes:0,candidateMeshes:0,visibleCandidates:0,mergedSources:0,fallbackMeshes:0,proxyMeshes:0,triangles:0,signature:null};
 const identity=o=>{if(!identities.has(o))identities.set(o,++nextIdentity);return identities.get(o);};
 function release(entry){entry.proxy.removeFromParent();for(const geometry of entry.derived){geometry.dispose();stats.disposedGeometries++;}entry.proxy.clear();}
 function build(signature){
  model.updateWorldMatrix(true,true);
  const inverse=model.matrixWorld.clone().invert(),records=[sourceRecord(model)],recorded=new Set([model]),geometries=new Map(),materials=[],groups=new Map(),fallbacks=[],derived=[];
  const proxy=new T.Group();proxy.name='R8210 cached overview appearance';proxy.userData={r8210OverviewProxy:true};proxy.matrixAutoUpdate=false;proxy.matrix.copy(model.matrix);proxy.visible=model.visible;proxy.renderOrder=model.renderOrder;proxy.layers.mask=model.layers.mask;proxy.raycast=()=>{};
  const counts={sourceNodes:0,sourceMeshes:0,candidateMeshes:0,visibleCandidates:0,mergedSources:0,fallbackMeshes:0,proxyMeshes:0,triangles:0};
  function visit(o,context={cat:null,named:false,bridge:false,basement:false,interior:false,hidden:false,unsafe:false,groupOrder:0}){
   if(o.userData?.r829FurnitureBatch||o.userData?.r8210OverviewProxy)return;
   counts.sourceNodes++;
   const cat=category(o,context.cat),bridge=context.bridge||bridgeName.test(o.name),basement=context.basement||basementName.test(o.name),interior=context.interior||interiorName.test(o.name),named=context.named||shellName.test(o.name),hidden=context.hidden||!o.visible,unsafe=context.unsafe||!defaultHooks(o)||!!o.animations?.length||!!o.userData?.dynamic||!!o.userData?.animated,groupOrder=o.isGroup?o.renderOrder:context.groupOrder;
   if(o.isMesh||o.isLine||o.isPoints){
    counts.sourceMeshes++;
    const keep=!basement&&(bridge||named||o.userData?.campusLandscape||(!interior&&shellCategories.has(cat)));
    if(keep&&o.geometry){
     // Only exterior candidates and their shared ancestor paths need frame
     // validation. Unrelated retained interiors never enter the draw cache.
     for(let node=o;node;node=node===model?null:node.parent)if(!recorded.has(node)){recorded.add(node);records.push(sourceRecord(node));}
     counts.candidateMeshes++;materials.push(materialRecord(o));if(!geometries.has(o.geometry))geometries.set(o.geometry,geometryRecord(o.geometry));
     if(!hidden){
      counts.visibleCandidates++;counts.triangles+=triangles(o);
      const matrix=new T.Matrix4().multiplyMatrices(inverse,o.matrixWorld);
      if(o.isMesh&&mergeable(o,matrix,unsafe)){
       const key=[identity(o.material),schema(o.geometry),o.layers.mask,o.renderOrder,groupOrder,!!o.castShadow,!!o.receiveShadow,!!o.frustumCulled].join(';');
       if(!groups.has(key))groups.set(key,{source:o,groupOrder,entries:[]});groups.get(key).entries.push({source:o,matrix});
      }else fallbacks.push({source:o,matrix,groupOrder});
     }
    }
   }
   const next={cat,named,bridge,basement,interior,hidden,unsafe,groupOrder};for(const child of o.children)visit(child,next);
  }
  function attach(object,source,groupOrder){
   const container=new T.Group();container.renderOrder=groupOrder;container.matrixAutoUpdate=false;container.raycast=()=>{};
   object.name='R8210 appearance '+source.name;object.userData={...object.userData,r8210OverviewProxy:true};object.layers.mask=source.layers.mask;object.renderOrder=source.renderOrder;object.castShadow=source.castShadow;object.receiveShadow=source.receiveShadow;object.frustumCulled=source.frustumCulled;object.raycast=()=>{};container.add(object);proxy.add(container);counts.proxyMeshes++;
  }
  function fallback({source,matrix,groupOrder}){
   const copy=source.clone(false);copy.geometry=source.geometry;copy.material=source.material;copy.matrixAutoUpdate=false;copy.matrix.copy(matrix);
   // Dynamic buffers and skinning state remain live shared inputs. A fallback
   // never owns or disposes any of these resources.
   if(source.isInstancedMesh){copy.instanceMatrix=source.instanceMatrix;copy.instanceColor=source.instanceColor;copy.count=source.count;}
   if(source.morphTargetInfluences)copy.morphTargetInfluences=source.morphTargetInfluences;
   if(source.isSkinnedMesh){copy.skeleton=source.skeleton;copy.bindMatrix.copy(source.bindMatrix);copy.bindMatrixInverse.copy(source.bindMatrixInverse);}
   copy.customDepthMaterial=source.customDepthMaterial;copy.customDistanceMaterial=source.customDistanceMaterial;
   for(const hook of objectHooks)copy[hook]=source[hook];
   attach(copy,source,groupOrder);counts.fallbackMeshes++;
  }
  try{
   visit(model);
   for(const group of groups.values()){
    if(group.entries.length===1){fallback(group.entries[0].groupOrder===undefined?{...group.entries[0],groupOrder:group.groupOrder}:group.entries[0]);continue;}
    const transformed=[];let merged;
    try{for(const {source,matrix} of group.entries)transformed.push(source.geometry.clone().applyMatrix4(matrix));merged=mergeGeometries(transformed,false);}finally{for(const geometry of transformed)geometry.dispose();}
    if(!merged){for(const entry of group.entries)fallback({...entry,groupOrder:group.groupOrder});continue;}
    derived.push(merged);merged.computeBoundingBox();merged.computeBoundingSphere();const object=new T.Mesh(merged,group.source.material);object.matrixAutoUpdate=false;attach(object,group.source,group.groupOrder);counts.mergedSources+=group.entries.length;
   }
   for(const entry of fallbacks)fallback(entry);
   const entry={signature,proxy,derived,records,geometries:[...geometries.values()],materials,counts};stats.builds++;return entry;
  }catch(error){release({proxy,derived});throw error;}
 }
 function valid(entry){return entry.records.every(r=>sourceUnchanged(r,model))&&entry.geometries.every(geometryUnchanged)&&entry.materials.every(materialUnchanged);}
 function get(signature){
  let entry=cache.get(signature);
  if(entry&&!valid(entry)){cache.delete(signature);release(entry);entry=null;stats.invalidations++;}
  if(entry){stats.cacheHits++;cache.delete(signature);}else{stats.cacheMisses++;entry=build(signature);}
  cache.set(signature,entry);while(cache.size>cacheLimit){const key=cache.keys().next().value,old=cache.get(key);cache.delete(key);release(old);}current=entry;Object.assign(stats,entry.counts,{signature});return entry;
 }
 function render(scene,camera,draw,{signature=''}={}){
  if(typeof draw!=='function')throw TypeError('draw must render the supplied scene and camera');
  if(disposed||!model.visible||(!active&&model.parent!==scene)){stats.bypasses++;return draw(scene,camera);}
  if(active){stats.nestedRenders++;return draw(scene,camera);}
  const entry=get(signature),parent=model.parent,index=parent.children.indexOf(model),visible=model.visible;
  active++;stats.renders++;
  try{
   parent.remove(model);parent.add(entry.proxy);parent.children.splice(parent.children.indexOf(entry.proxy),1);parent.children.splice(index,0,entry.proxy);
   return draw(scene,camera);
  }finally{
   entry.proxy.removeFromParent();model.removeFromParent();parent.add(model);parent.children.splice(parent.children.indexOf(model),1);parent.children.splice(Math.min(index,parent.children.length),0,model);model.visible=visible;active--;stats.restores++;
   if(disposed){for(const cached of cache.values())release(cached);cache.clear();current=null;}
  }
 }
 return{render,stats,get proxy(){return current?.proxy||null;},dispose(){if(disposed)return;disposed=true;if(!active){for(const entry of cache.values())release(entry);cache.clear();current=null;}}};
}
