import fs from 'node:fs/promises';
import * as T from 'three';
import {read} from './glb-append.mjs';
import {indexScene,descendants,subtreeBounds,meshBounds,meshIntersectsBox,ancestorCategory} from './r82-geometry.mjs';
import {inside,corners} from './r821-geometry.mjs';
const root=import.meta.dirname+'/..';
export async function latestPlans(){const map=new Map();for(const v of ['R82','R821'])for(const p of JSON.parse(await fs.readFile(root+'/数据/'+v+'/plans.json')))map.set(p.id,p);return [...map.values()];}
export function auditOffice(part,p){
 const j=part.j,idx=indexScene(j),fit=idx.find(`${p.tower}_${p.floor}F_R81_Fitout`),floor=idx.parent.get(fit),ids=descendants(j,floor),fitIds=descendants(j,fit);
 const assets=fitIds.filter(i=>j.nodes[i].extras?.assetId).map(i=>({i,id:j.nodes[i].extras.assetId,b:subtreeBounds(j,i,idx)}));
 const walls=fitIds.filter(i=>j.nodes[i].mesh!==undefined&&j.nodes[i].extras?.solid==='wall');
 const columns=ids.filter(i=>j.nodes[i].mesh!==undefined&&/structure|column/i.test(j.nodes[i].name||'')&&['structure',''].includes(ancestorCategory(j,i,idx)));
 const outside=[],wallHits=[],columnHits=[],meta=[],overlaps=[];
 for(const a of assets){const r=[a.b.min.x,a.b.min.z,a.b.max.x,a.b.max.z],item=p.items.find(v=>v.id===a.id),z=p.zones.find(v=>v.id===item?.zone);if(!z||!corners(r).every(v=>inside(v,z.poly)))outside.push(a.id);if(item&&item.rect.some((v,k)=>Math.abs(v-r[k])>.002))meta.push(a.id);
  for(const k of descendants(j,a.i).filter(k=>j.nodes[k].mesh!==undefined)){const b=meshBounds(j,k,idx).expandByScalar(-.025);if(b.isEmpty())continue;for(const w of walls)if(meshBounds(j,w,idx).intersectsBox(b)&&meshIntersectsBox(part,w,idx,b))wallHits.push({asset:a.id,wall:j.nodes[w].name});for(const c of columns)if(meshBounds(j,c,idx).intersectsBox(b)&&meshIntersectsBox(part,c,idx,b))columnHits.push(a.id);}
 }
 for(let a=0;a<assets.length;a++)for(let b=a+1;b<assets.length;b++)if(assets[a].b.clone().expandByScalar(-.02).intersectsBox(assets[b].b.clone().expandByScalar(-.02)))overlaps.push([assets[a].id,assets[b].id]);
 const doorIds=fitIds.filter(i=>j.nodes[i].extras?.door),skipDoors=new Set(doorIds.flatMap(i=>descendants(j,i))),obs=ids.filter(i=>j.nodes[i].mesh!==undefined&&!skipDoors.has(i)&&!['ceiling','lighting','routes','risk','clearances','mep','structure','glass','slabs'].includes(ancestorCategory(j,i,idx))&&meshBounds(j,i,idx).max.y>p.elevation+.15&&meshBounds(j,i,idx).min.y<p.elevation+2.3);
 const doorHits=[];
 for(const d of doorIds){const data=j.nodes[d].extras.door,hits=new Set();for(let s=0;s<=12;s++){const m=idx.world.get(d).clone().multiply(new T.Matrix4().makeRotationY((data.open-data.closed)*s/12)),local=new T.Box3(new T.Vector3(.09,.065,-.014),new T.Vector3(data.width-.09,2.32,.014)),b=local.clone().applyMatrix4(m),inv=m.clone().invert();for(const o of obs)if(meshBounds(j,o,idx).intersectsBox(b)&&meshIntersectsBox(part,o,idx,local,inv))hits.add(j.nodes[o].name);}if(hits.size)doorHits.push({id:data.id,hits:[...hits]});}
 const duplicates=[];for(let a=0;a<walls.length;a++)for(let b=a+1;b<walls.length;b++){const x=meshBounds(j,walls[a],idx),y=meshBounds(j,walls[b],idx);if(x.min.distanceTo(y.min)<1e-4&&x.max.distanceTo(y.max)<1e-4)duplicates.push({a:walls[a],b:walls[b],names:[j.nodes[walls[a]].name,j.nodes[walls[b]].name]});}
 return {id:p.id,fixedWorkstations:p.fixedWorkstations,assets:assets.length,zoneOutside:outside,metadataMismatch:meta,wallHits:[...new Map(wallHits.map(v=>[JSON.stringify(v),v])).values()],columnHits:[...new Set(columnHits)],overlaps,doorHits,duplicateGlassPanels:duplicates};
}
if(process.argv[1]?.endsWith('r822-audit.mjs')){const b=JSON.parse(await fs.readFile(root+'/数据/R821/build.json')),part=await read(root+'/发布'+b.whole),plans=(await latestPlans()).filter(p=>p.tower==='A1'||p.tower==='A2'&&p.floor>=3&&p.floor<=20);const report={version:'R8.2.2',sourceVersion:'R8.2.1',scope:'21 office/community/hardware floors with machine-readable current fitout data; not a whole-building professional audit',floors:plans.map(p=>auditOffice(part,p)),professionalApproval:false};await fs.mkdir(root+'/验证/R822',{recursive:true});await fs.writeFile(root+'/验证/R822/before-audit.json',JSON.stringify(report,null,2)+'\n');for(const a of report.floors)console.log(JSON.stringify({id:a.id,wallHits:a.wallHits,doorHits:a.doorHits,outside:a.zoneOutside,columns:a.columnHits,overlaps:a.overlaps,duplicates:a.duplicateGlassPanels.length}));}
