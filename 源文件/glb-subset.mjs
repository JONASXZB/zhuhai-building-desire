import {write} from './glb-append.mjs';
// Compact a static scene selection without decoding or re-exporting its textures.
export function subset(part,roots){
 const source=part.j,sets={nodes:new Set(),meshes:new Set(),accessors:new Set(),bufferViews:new Set(),materials:new Set(),textures:new Set(),images:new Set(),samplers:new Set()};
 const visit=i=>{if(sets.nodes.has(i))return;sets.nodes.add(i);const n=source.nodes[i];if(n.mesh!==undefined)sets.meshes.add(n.mesh);for(const c of n.children||[])visit(c)};roots.forEach(visit);
 for(const i of sets.meshes)for(const p of source.meshes[i].primitives){Object.values(p.attributes).forEach(v=>sets.accessors.add(v));if(p.indices!==undefined)sets.accessors.add(p.indices);if(p.material!==undefined)sets.materials.add(p.material);for(const t of p.targets||[])Object.values(t).forEach(v=>sets.accessors.add(v))}
 const textureRefs=o=>{if(!o||typeof o!=='object')return;for(const[k,v]of Object.entries(o))if(v&&typeof v==='object'){if(/Texture$/.test(k)&&v.index!==undefined)sets.textures.add(v.index);else textureRefs(v)}};
 for(const i of sets.materials)textureRefs(source.materials[i]);for(const i of sets.textures){const t=source.textures[i];if(t.source!==undefined)sets.images.add(t.source);if(t.sampler!==undefined)sets.samplers.add(t.sampler)}
 for(const i of sets.images)if(source.images[i].bufferView!==undefined)sets.bufferViews.add(source.images[i].bufferView);
 for(const i of sets.accessors){const a=source.accessors[i];if(a.bufferView!==undefined)sets.bufferViews.add(a.bufferView);if(a.sparse){sets.bufferViews.add(a.sparse.indices.bufferView);sets.bufferViews.add(a.sparse.values.bufferView)}}
 const maps={},j={asset:{version:'2.0',generator:'HAIXU existing component subset'},scene:0,scenes:[{nodes:[]}],buffers:[{byteLength:0}]};for(const[k,s]of Object.entries(sets)){const ids=[...s].sort((a,b)=>a-b);maps[k]=new Map(ids.map((v,i)=>[v,i]));j[k]=ids.map(i=>structuredClone(source[k][i]))}
 const bins=[];let offset=0;for(const v of j.bufferViews){const b=part.bin.subarray(v.byteOffset||0,(v.byteOffset||0)+v.byteLength),pad=Buffer.alloc((4-b.length%4)%4);v.buffer=0;v.byteOffset=offset;bins.push(b,pad);offset+=b.length+pad.length}
 for(const a of j.accessors){if(a.bufferView!==undefined)a.bufferView=maps.bufferViews.get(a.bufferView);if(a.sparse){a.sparse.indices.bufferView=maps.bufferViews.get(a.sparse.indices.bufferView);a.sparse.values.bufferView=maps.bufferViews.get(a.sparse.values.bufferView)}}
 for(const i of j.images)if(i.bufferView!==undefined)i.bufferView=maps.bufferViews.get(i.bufferView);for(const t of j.textures){if(t.source!==undefined)t.source=maps.images.get(t.source);if(t.sampler!==undefined)t.sampler=maps.samplers.get(t.sampler)}
 const patch=o=>{if(!o||typeof o!=='object')return;for(const[k,v]of Object.entries(o))if(v&&typeof v==='object'){if(/Texture$/.test(k)&&v.index!==undefined)v.index=maps.textures.get(v.index);else patch(v)}};j.materials.forEach(patch);
 for(const m of j.meshes)for(const p of m.primitives){for(const k of Object.keys(p.attributes))p.attributes[k]=maps.accessors.get(p.attributes[k]);if(p.indices!==undefined)p.indices=maps.accessors.get(p.indices);if(p.material!==undefined)p.material=maps.materials.get(p.material);for(const t of p.targets||[])for(const k of Object.keys(t))t[k]=maps.accessors.get(t[k])}
 for(const n of j.nodes){if(n.children)n.children=n.children.map(i=>maps.nodes.get(i));if(n.mesh!==undefined)n.mesh=maps.meshes.get(n.mesh)}j.scenes[0].nodes=roots.map(i=>maps.nodes.get(i));j.buffers[0].byteLength=offset;for(const k of ['extensionsUsed','extensionsRequired'])if(source[k])j[k]=source[k];return{j,bin:Buffer.concat(bins),maps};
}
export async function saveSubset(file,part,roots){const p=subset(part,roots);await write(file,p.j,p.bin);return p}
