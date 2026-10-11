import * as T from 'three';
import {indexScene, descendants, subtreeBounds, meshBounds, meshIntersectsBox, ancestorCategory} from './r82-geometry.mjs';

export function inside(point, poly, tolerance = .002) {
  let result = false;
  for (let i = 0, k = poly.length - 1; i < poly.length; k = i++) {
    const a = poly[i], b = poly[k];
    const cross = (b[0]-a[0])*(point[1]-a[1])-(b[1]-a[1])*(point[0]-a[0]);
    if (Math.abs(cross) <= tolerance && point[0] >= Math.min(a[0],b[0])-tolerance && point[0] <= Math.max(a[0],b[0])+tolerance && point[1] >= Math.min(a[1],b[1])-tolerance && point[1] <= Math.max(a[1],b[1])+tolerance) return true;
    if ((a[1]>point[1]) !== (b[1]>point[1]) && point[0] < (b[0]-a[0])*(point[1]-a[1])/(b[1]-a[1])+a[0]) result = !result;
  }
  return result;
}
export const corners = r => [[r[0],r[1]],[r[2],r[1]],[r[2],r[3]],[r[0],r[3]]];
const rectOf = b => [b.min.x,b.min.z,b.max.x,b.max.z];
const skip = new Set(['ceiling','lighting','routes','risk','clearances','mep']);
export function inspectFloor(part, plan) {
  const j=part.j, idx=indexScene(j), checks=[];
  const ck=(id,pass,detail)=>checks.push({id,pass,detail});
  const floor=idx.find('A2_'+String(plan.floor).padStart(2,'0')+'F'), ids=descendants(j,floor);
  const assets=ids.filter(i=>j.nodes[i].extras?.assetId && plan.items.some(a=>a.id===j.nodes[i].extras.assetId)).map(i=>({i,n:j.nodes[i],b:subtreeBounds(j,i,idx)}));
  const columns=ids.filter(i=>j.nodes[i].mesh!==undefined&&/A2 structure/.test(j.nodes[i].name||'')).map(i=>({i,b:meshBounds(j,i,idx)}));
  ck('Declared area and floor datum',plan.area===(plan.floor===21?1342:1279)&&Math.abs(idx.world.get(floor).elements[13]-plan.elevation)<1e-5);
  ck('All assets have unique readable geometry',assets.length===plan.items.length && new Set(assets.map(a=>a.n.extras.assetId)).size===assets.length);
  const outside=[],roomOutside=[],structural=[],metadata=[],overlaps=[],wallHits=[];
  const walls=ids.filter(i=>j.nodes[i].mesh!==undefined&&j.nodes[i].extras?.solid==='wall').map(i=>({i,b:meshBounds(j,i,idx)}));
  for(const a of assets) {
    const id=a.n.extras.assetId,r=rectOf(a.b),item=plan.items.find(i=>i.id===id),z=plan.zones.find(z=>z.id===item.zone);
    if(!corners(r).every(v=>inside(v,plan.polygon)))outside.push(id);
    if(!z||!corners(r).every(v=>inside(v,z.poly)))roomOutside.push(id);
    if(item.rect.some((v,i)=>Math.abs(v-r[i])>.002))metadata.push(id);
    const small=a.b.clone().expandByScalar(-.012);
    for(const c of columns)if(c.b.intersectsBox(small)&&meshIntersectsBox(part,c.i,idx,small))structural.push(id);
    // An entire bed/bedside-table group has empty corners in its union AABB.
    // Narrow the wall test to each physical mesh; don't treat those voids as bed.
    for(const k of descendants(j,a.i).filter(k=>j.nodes[k].mesh!==undefined)) {
      const body=meshBounds(j,k,idx).expandByScalar(-.025);
      if(body.isEmpty())continue;
      for(const w of walls)if(w.b.intersectsBox(body)&&meshIntersectsBox(part,w.i,idx,body))wallHits.push(id);
    }
  }
  for(let i=0;i<assets.length;i++)for(let k=i+1;k<assets.length;k++) {
    const a=assets[i],b=assets[k];
    if(a.b.clone().expandByScalar(-.02).intersectsBox(b.b.clone().expandByScalar(-.02)))overlaps.push([a.n.extras.assetId,b.n.extras.assetId]);
  }
  ck('Every item inside retained facade polygon',!outside.length,outside);
  ck('Every item inside its declared room / open zone',!roomOutside.length,roomOutside);
  ck('Actual geometry matches metre-coordinate metadata',!metadata.length,metadata);
  ck('No furniture / retained-column triangle intersection',!structural.length,[...new Set(structural)]);
  ck('No unexplained inter-asset volume overlap',!overlaps.length,overlaps);
  ck('No furnishing intrusion into nonstructural walls beyond 25mm attachment tolerance',!wallHits.length,[...new Set(wallHits)]);
  ck('Gross zones close without double counting subzones',Math.abs(plan.zones.reduce((s,z)=>s+z.area,0)-plan.area)<.001);
  ck('Active exported dimensions finite and nonzero',ids.filter(i=>j.nodes[i].mesh!==undefined).every(i=>{const b=meshBounds(j,i,idx),s=b.getSize(new T.Vector3);return [...b.min.toArray(),...b.max.toArray()].every(Number.isFinite)&&Math.max(s.x,s.y,s.z)>1e-6}));
  const doorNodes=ids.filter(i=>j.nodes[i].extras?.door);
  const excluded=new Set(doorNodes.flatMap(i=>descendants(j,i)));
  const obstacles=ids.filter(i=>j.nodes[i].mesh!==undefined&&!excluded.has(i)&&!skip.has(ancestorCategory(j,i,idx))).map(i=>({i,b:meshBounds(j,i,idx)}));
  const doorConflicts=[];
  if(plan.floor>=26) {
    const fit=idx.find(`A2_${plan.floor}F_R81_Hotel_Fitout`);
    ck('Hotel root contains only identity TRS; stale matrix removed',!j.nodes[fit].matrix&&j.nodes[fit].translation.every(v=>v===0));
    ck('12 rooms, 2 corner suites and accessible concept retained',plan.roomCount===12&&plan.suiteCount===2&&plan.zones.filter(z=>z.kind==='accessible').length===1);
    for(const i of doorNodes.filter(i=>j.nodes[i].extras.door.id.startsWith(String(plan.floor))||/LINEN_ENTRY|CLEANER_ENTRY/.test(j.nodes[i].extras.door.id))) {
      const d=j.nodes[i].extras.door,hits=new Set();
      for(let sample=0;sample<=12;sample++) {
        const pose=idx.world.get(i).clone().multiply(new T.Matrix4().makeRotationY((d.open-d.closed)*sample/12));
        // Exclude the first/last 90mm at the hinge/jamb, where door hardware
        // intentionally meets the 120mm partition; check the usable leaf body.
        const local=new T.Box3(new T.Vector3(.09,.065,-.014),new T.Vector3(d.width-.09,2.32,.014)),world=local.clone().applyMatrix4(pose),inverse=pose.clone().invert();
        for(const o of obstacles)if(o.b.intersectsBox(world)&&meshIntersectsBox(part,o.i,idx,local,inverse))hits.add(j.nodes[o.i].name);
      }
      if(hits.size)doorConflicts.push({id:d.id,hits:[...hits]});
    }
    ck('Sampled room and bathroom door sweeps',!doorConflicts.length,doorConflicts);
  } else {
    ck('Six defined guest services',plan.guestServices?.length===6);
    ck('Tea bar and luggage equipment actually exported',['TEA_COFFEE_BAR','TEA_BACKBAR','LUGGAGE_STORAGE','CONCIERGE_CONSULTATION'].every(id=>assets.some(a=>a.n.extras.assetId===id)));
    const circulation=[];
    for(const route of plan.routes.filter(r=>r.id!=='PUBLIC_RING'))for(let k=1;k<route.points.length;k++) {
      const a=route.points[k-1],b=route.points[k],h=route.width/2,vertical=a[0]===b[0];
      const box=new T.Box3(new T.Vector3(vertical?a[0]-h:Math.min(a[0],b[0]),plan.elevation+.12,vertical?Math.min(a[1],b[1]):a[1]-h),new T.Vector3(vertical?a[0]+h:Math.max(a[0],b[0]),plan.elevation+2.1,vertical?Math.max(a[1],b[1]):a[1]+h));
      for(const o of obstacles)if(o.b.intersectsBox(box)&&meshIntersectsBox(part,o.i,idx,box))circulation.push({route:route.id,obstacle:j.nodes[o.i].name});
    }
    ck('21F concierge, reading, work, queue and 1.2m staff aisle clearance',!circulation.length,circulation);
  }
  const routeConflicts=[];
  const ring=[ [54.1,-9.9,55.9,9.9],[72.1,-9.9,73.9,9.9],[56.1,-9.9,71.9,-8.1],[56.1,8.1,71.9,9.9] ];
  for(const a of assets)for(const rr of ring)if(a.b.intersectsBox(new T.Box3(new T.Vector3(rr[0],plan.elevation+.12,rr[1]),new T.Vector3(rr[2],plan.elevation+2.1,rr[3]))))routeConflicts.push(a.n.extras.assetId);
  ck('Retained 2m ring free of guest furnishings',!routeConflicts.length,[...new Set(routeConflicts)]);
  return {floor:plan.id,passed:checks.every(c=>c.pass),checks,assetCount:assets.length,doorCount:doorNodes.length};
}
