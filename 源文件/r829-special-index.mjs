import * as T from 'three';

function ownCategory(object){
 const data=object.userData;
 if(data.ceiling)return'ceiling';
 if(data.facadeGlass||data.exteriorGlazing)return'glass';
 return data.category||null;
}

// These GLBs contain static architectural geometry. Resolve inherited categories
// and world bounds once, instead of walking ancestors on every fit/layer toggle.
export function createSpecialModelIndex(model){
 model.updateWorldMatrix(true,true);
 const records=[],byObject=new Map(),boundsCache=new Map(),stats={indexedNodes:0,indexedMeshes:0,layerPasses:0,layerNodes:0,boundsBuilds:0,boundsHits:0};
 model.traverse(object=>{
  const parent=byObject.get(object.parent),record={object,parent,category:ownCategory(object)||parent?.category||null,initialVisible:object.visible,box:null,effectiveVisible:true};
  if(object.isMesh&&object.geometry){
   if(object.isInstancedMesh){if(!object.boundingBox)object.computeBoundingBox();record.box=object.boundingBox.clone().applyMatrix4(object.matrixWorld);}
   else{if(!object.geometry.boundingBox)object.geometry.computeBoundingBox();record.box=object.geometry.boundingBox.clone().applyMatrix4(object.matrixWorld);}
   stats.indexedMeshes++;
  }
  object.matrixAutoUpdate=false;object.matrixWorldAutoUpdate=false;records.push(record);byObject.set(object,record);
 });
 stats.indexedNodes=records.length;let signature=null;
 const layerKeys=['glass','ceiling','routes','mep','core','walls','furniture','lighting'];
 function key(state,id){return layerKeys.map(name=>state[name]?'1':'0').join('')+(['p0overview','link22','link25'].includes(id)?':bridge':':floor');}
 function apply(state,id){
  const next=key(state,id);if(signature===next)return false;
  signature=next;stats.layerPasses++;
  for(const record of records){
   const {object,category}=record;
   if(object===model)continue;
   let visible=record.initialVisible;
   if(category in state)visible=!!state[category];
   if(category==='risk'||category==='clearances')visible=['p0overview','link22','link25'].includes(id)&&!!object.userData.r826;
   object.visible=visible;stats.layerNodes++;
  }
  return true;
 }
 function visibleBounds(){
  if(boundsCache.has(signature)){stats.boundsHits++;return boundsCache.get(signature).clone();}
  const box=new T.Box3();
  for(const record of records){
   record.effectiveVisible=record.object.visible&&(record.parent?.effectiveVisible??true);
   if(record.box&&record.effectiveVisible)box.union(record.box);
  }
  // Layer permutations are cheap to revisit but need not grow without limit.
  if(boundsCache.size>=16)boundsCache.delete(boundsCache.keys().next().value);
  boundsCache.set(signature,box.clone());stats.boundsBuilds++;return box;
 }
 return{apply,visibleBounds,stats};
}
