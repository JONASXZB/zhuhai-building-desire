import * as T from 'three';
import {descendants,ancestorCategory,meshBounds,meshIntersectsBox} from './r82-geometry.mjs';
export const R828_VERSION='R8.2.8';
export const R828_NOTE='待结构/消防/电梯专业确认';
export const roundR828=x=>Math.round(x*1e5)/1e5;
export const rectR828=b=>[b.min.x,b.min.z,b.max.x,b.max.z].map(roundR828);
export const overlapsR828=(a,b,m=0)=>a[0]<b[2]-m&&a[2]>b[0]+m&&a[1]<b[3]-m&&a[3]>b[1]+m;
export const containsR828=(a,b,t=.0001)=>b[0]>=a[0]-t&&b[1]>=a[1]-t&&b[2]<=a[2]+t&&b[3]<=a[3]+t;
export function officePlansR828(current,original){
 const plans=current.map(p=>structuredClone(p));
 for(const p of original.filter(p=>p.tower==='A1'&&p.floor>=5&&p.floor<=20))if(!plans.some(q=>q.id===p.id))plans.push(structuredClone(p));
 for(const p of plans){p.version=R828_VERSION;p.p0={...(p.p0||{}),shaftStatus:'WITHDRAWN',professionalApproval:false,note:R828_NOTE};}
 return plans;
}
export function candidateAmenitiesR828(p,original){
 if(p.id==='a2f20')return ['VIP_LOUNGE_A','VIP_LOUNGE_B','EXEC_LIBRARY','EXEC_LOUNGE','EXEC_ARCHIVE'].map(id=>{const a=original.items.find(a=>a.id===id);return a&&{...a,type:id.includes('ARCHIVE')?'storage':'reading',operationRect:a.operationRect||[a.rect[0]-.20,a.rect[1]-.25,a.rect[2]+.20,a.rect[3]+.35]};}).filter(Boolean);
 const choices=(original.newFeatures||[]).filter(f=>['reading','studio','social','bench','storage','display'].includes(f.type));
 // Start with a seated assembly, then a different type. Rotation makes the
 // chosen bays depend on each floor's existing theme and available footprint.
 const seated=choices.filter(f=>f.sharedSeats>0),other=choices.filter(f=>!f.sharedSeats),offset=p.floor%Math.max(1,seated.length);
 return [...seated.slice(offset),...seated.slice(0,offset),...other].filter((f,i,a)=>a.findIndex(q=>q.id===f.id)===i);
}
export function protectedRoutesR828(p){
 const out=[];
 for(const r of p.routes||[]){const width=r.width||1.2;for(let k=1;k<(r.points||[]).length;k++){const a=r.points[k-1],b=r.points[k],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);if(!len)continue;const angle=Math.atan2(-dz,dx),world=new T.Matrix4().makeTranslation((a[0]+b[0])/2,p.elevation+1.1,(a[1]+b[1])/2).multiply(new T.Matrix4().makeRotationY(angle));out.push({id:r.id,box:new T.Box3(new T.Vector3(-len/2,-1,-width/2),new T.Vector3(len/2,1.1,width/2)),world,width});}}
 return out;
}
export function sourceSolidsR828(source,ix){
 return ix.active.filter(i=>source.j.nodes[i].mesh!==undefined&&!['routes','clearances','risk','signage','slabs'].includes(ancestorCategory(source.j,i,ix))).map(i=>({node:i,box:meshBounds(source.j,i,ix),category:ancestorCategory(source.j,i,ix)}));
}
/** Existing triangle surfaces are tested against tight proposed mesh bounds. */
export function geometryHitsR828(source,ix,solids,boxes,excluded=new Set()){
 const out=new Set();for(const s of solids){if(excluded.has(s.node)||!boxes.some(b=>s.box.intersectsBox(b)))continue;for(const b of boxes)if(s.box.intersectsBox(b)&&meshIntersectsBox(source,s.node,ix,b)){out.add(s.node);break;}}
 return [...out];
}
export function objectMeshBoxesR828(object,elevation=0){object.updateMatrixWorld(true);const out=[];object.traverse(o=>{if(o.isMesh){o.geometry.computeBoundingBox();const b=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);b.translate(new T.Vector3(0,elevation,0));out.push(b);}});return out;}
export function sourceTreeIdsR828(j,i){return new Set(descendants(j,i));}
