import * as T from 'three';
export function indexScene(j){
 const world=new Map(),parent=new Map();
 function visit(i,p,m){const n=j.nodes[i],local=n.matrix?new T.Matrix4().fromArray(n.matrix):new T.Matrix4().compose(new T.Vector3(...(n.translation||[0,0,0])),new T.Quaternion(...(n.rotation||[0,0,0,1])),new T.Vector3(...(n.scale||[1,1,1])));const w=m.clone().multiply(local);world.set(i,w);parent.set(i,p);for(const c of n.children||[])visit(c,i,w)}
 j.scenes[j.scene||0].nodes.forEach(i=>visit(i,null,new T.Matrix4()));
 return {world,parent,active:[...world.keys()],find(name){const a=[...world.keys()].filter(i=>j.nodes[i].name===name);if(a.length!==1)throw Error('Active scene ambiguous '+name);return a[0]}};
}
export function descendants(j,id){const out=[];function v(i){out.push(i);for(const c of j.nodes[i].children||[])v(c)}v(id);return out;}
export function meshBounds(j,id,index){const out=new T.Box3();for(const p of j.meshes[j.nodes[id].mesh]?.primitives||[]){const a=j.accessors[p.attributes.POSITION];if(a.min&&a.max)out.union(new T.Box3(new T.Vector3(...a.min),new T.Vector3(...a.max)).applyMatrix4(index.world.get(id)))}return out;}
export function subtreeBounds(j,id,index){const out=new T.Box3();for(const i of descendants(j,id))out.union(meshBounds(j,i,index));return out;}
export function ancestorCategory(j,id,index){for(let i=id;i!==null&&i!==undefined;i=index.parent.get(i)){if(j.nodes[i].extras?.category)return j.nodes[i].extras.category}return '';}
// Merged facade/structure meshes have floor-wide bounding boxes. Test their actual
// triangles before rejecting an interior component as a collision.
const triangleCache=new WeakMap();
export function meshIntersectsBox(part,id,index,box,inversePose=null){
 let cache=triangleCache.get(part);if(!cache){cache=new Map();triangleCache.set(part,cache)}
 let primitives=cache.get(id);
 if(!primitives){
  const j=part.j,view=new DataView(part.bin.buffer,part.bin.byteOffset,part.bin.byteLength),sizes={5120:1,5121:1,5122:2,5123:2,5125:4,5126:4};
  function read(a,i,k=0){const v=j.bufferViews[a.bufferView],size=sizes[a.componentType],stride=v.byteStride||size*(a.type==='VEC3'?3:1),off=(v.byteOffset||0)+(a.byteOffset||0)+i*stride+k*size;return a.componentType===5126?view.getFloat32(off,true):a.componentType===5125?view.getUint32(off,true):a.componentType===5123?view.getUint16(off,true):a.componentType===5121?view.getUint8(off):a.componentType===5122?view.getInt16(off,true):view.getInt8(off)}
  primitives=(j.meshes[j.nodes[id].mesh]?.primitives||[]).map(p=>{const a=j.accessors[p.attributes.POSITION];if(a.sparse)throw Error('Sparse geometry requires dedicated collision reader');const points=Array.from({length:a.count},(_,i)=>new T.Vector3(read(a,i,0),read(a,i,1),read(a,i,2)).applyMatrix4(index.world.get(id)));const ia=p.indices===undefined?null:j.accessors[p.indices],indices=Array.from({length:ia?ia.count:a.count},(_,i)=>ia?read(ia,i):i);return {points,indices}});cache.set(id,primitives);
 }
 const t=new T.Triangle(),a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3();for(const {points,indices}of primitives)for(let i=0;i<indices.length;i+=3){if(inversePose)t.set(a.copy(points[indices[i]]).applyMatrix4(inversePose),b.copy(points[indices[i+1]]).applyMatrix4(inversePose),c.copy(points[indices[i+2]]).applyMatrix4(inversePose));else t.set(points[indices[i]],points[indices[i+1]],points[indices[i+2]]);if(box.intersectsTriangle(t))return true}return false;
}
