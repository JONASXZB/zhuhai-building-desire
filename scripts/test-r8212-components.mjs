import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {executiveDesk} from '../源文件/r824-components.mjs';
import {executiveMonitor, filingCabinet, meetingFour, strategyAV, boardCredenza, componentBoundsR8212, R8212_PROFESSIONAL_NOTE} from '../源文件/r8212-components.mjs';

const near = (a,b) => assert.ok(Math.abs(a-b)<1e-5, `${a} != ${b}`);
function meshes(g) { const out=[]; g.traverse(o=>{if(o.isMesh)out.push(o);}); return out; }
function checkBounds(g, expected) { const actual=componentBoundsR8212(g); actual.forEach((v,i)=>near(v,expected[i])); assert.deepEqual(g.userData.bounds,actual); }

test('four-seat meeting includes four independently located physical chairs',()=>{
 const g=meetingFour(), chairs=g.children.filter(o=>o.userData.role==='meeting-chair');
 assert.equal(chairs.length,4); assert.equal(g.userData.seats,4); assert.equal(g.userData.fixedWorkstations,0);
 assert.equal(new Set(chairs.map(c=>c.userData.seatId)).size,4);
 for(const c of chairs){
  assert.ok(meshes(c).length>=3);
  assert.ok(meshes(c).every(o=>o.geometry.getAttribute('position').count>=18));
  near(Math.hypot(c.position.x,c.position.z),.9);
  const facing=new T.Vector3(0,0,-1).applyQuaternion(c.quaternion), inward=c.position.clone().multiplyScalar(-1).normalize();
  assert.ok(facing.dot(inward)>.999999);
  const b=new T.Box3().setFromObject(c); assert.ok(b.max.y>.99&&b.max.y<1.1);
 }
 const top=g.getObjectByName('MEETING_ROUND_TOP'), b=new T.Box3().setFromObject(top);
 near(b.max.x-b.min.x,1.05); near(b.max.z-b.min.z,1.05);
 const s=new T.Box3().setFromObject(chairs.find(c=>c.userData.seatId==='S'));
 const n=new T.Box3().setFromObject(chairs.find(c=>c.userData.seatId==='N'));
 assert.ok(s.min.z>.525&&n.max.z<-.525,'chairs clear the table edge');
 assert.equal(g.userData.operationProbes.length,4);
 for(const p of g.userData.operationProbes){near(p.distance,.5);const dx=p.bounds[3]-p.bounds[0],dz=p.bounds[5]-p.bounds[2];near(Math.min(dx,dz),.5);}
});

test('display has an actual screen and only declared worktop installation contacts',()=>{
 const monitor=executiveMonitor(), desk=executiveDesk('test');
 assert.equal(monitor.userData.screens,1); assert.equal(monitor.userData.installationContacts.length,2);
 const base=monitor.getObjectByName('MONITOR_BASE'), cable=monitor.getObjectByName('CABLE_BOX');
 for(const part of[base,cable])near(new T.Box3().setFromObject(part).min.y,.7925);
 const screen=monitor.getObjectByName('MONITOR_SCREEN'), sb=new T.Box3().setFromObject(screen);
 near(sb.max.x-sb.min.x,.638);near(sb.max.y-sb.min.y,.354);
 assert.ok(sb.min.y>.99);assert.ok(sb.min.z>.21);
 // Use the original desk's real triangles rather than its merged-material AABBs.
 // Contract the proposed minimum Y a fraction of a millimetre to omit only the
 // two bases' documented coplanar mounting contact on the original worktop.
 desk.updateMatrixWorld(true);const triangles=[];
 for(const o of meshes(desk)){
  const a=o.geometry.getAttribute('position'),idx=o.geometry.index;
  const v=k=>new T.Vector3().fromBufferAttribute(a,idx?idx.getX(k):k).applyMatrix4(o.matrixWorld);
  for(let k=0;k<(idx?idx.count:a.count);k+=3)triangles.push(new T.Triangle(v(k),v(k+1),v(k+2)));
 }
 for(const o of meshes(monitor)){
  const box=new T.Box3().setFromObject(o);box.min.y+=.0001;
  assert.ok(!triangles.some(t=>box.intersectsTriangle(t)),`${o.name} meets retained desk/lamp/input geometry`);
 }
 assert.equal(monitor.userData.retainedTaskLamp,true);
});

test('practical cabinet stays within its dimensional envelope and has doors, pulls and shelves',()=>{
 const g=filingCabinet();checkBounds(g,[-.6,0,-.25,.6,1.38,.25]);
 assert.equal(g.userData.lowerDoors,2);assert.equal(g.userData.recessedPulls,2);assert.equal(g.userData.shelves,3);
 for(const prefix of['CABINET_LOWER_DOOR_','CABINET_RECESSED_PULL_'])assert.equal(meshes(g).filter(o=>o.name.startsWith(prefix)).length,2);
 assert.equal(meshes(g).filter(o=>o.name.startsWith('CABINET_SHELF_')&&o.name!=='CABINET_SHELF_DIFFUSER').length,3);
 const light=g.getObjectByName('CABINET_SHELF_DIFFUSER');assert.ok(light.material.emissive.toArray().some(v=>v>0));
 assert.equal(g.userData.lighting.length,1);assert.equal(g.userData.lighting[0].luminousGeometryOnly,true);assert.equal(g.userData.photometryVerified,false);
 assert.throws(()=>filingCabinet({height:NaN}),/Invalid/);
});

test('board credenza and strategy AV retain the prechecked local envelopes',()=>{
 const credenza=boardCredenza();checkBounds(credenza,[-.225,0,-.9,.225,1.08,.9]);
 for(const cabinet of[filingCabinet(),credenza]){
  const shelves=meshes(cabinet).filter(o=>o.name.startsWith('CABINET_SHELF_')&&o.name!=='CABINET_SHELF_DIFFUSER').map(o=>new T.Box3().setFromObject(o));
  for(const book of meshes(cabinet).filter(o=>o.name.startsWith('CABINET_REFERENCE_VOLUME_'))){
   const box=new T.Box3().setFromObject(book);assert.ok(shelves.every(s=>box.max.y<s.min.y||box.min.y>s.max.y),'reference volumes sit between the actual shelves');
  }
 }
 const av=strategyAV(), b=componentBoundsR8212(av);
 assert.ok(b[0]>=-1.105001&&b[3]<=1.105001);assert.ok(b[1]>=.84749&&b[4]<=2.19401);
 assert.ok(b[2]>=-.03651&&b[5]<=.03751);
 assert.equal(av.userData.displays,1);assert.equal(av.userData.systemConnected,false);
});

test('repeated assemblies reuse geometry and material resources without losing seat geometry',()=>{
 const a=meetingFour(),b=meetingFour(),ma=meshes(a),mb=meshes(b);
 assert.equal(ma.length,mb.length);for(let k=0;k<ma.length;k++){assert.equal(ma[k].geometry,mb[k].geometry);assert.equal(ma[k].material,mb[k].material);}
 const all=[...ma,...meshes(filingCabinet()),...meshes(executiveMonitor()),...meshes(boardCredenza()),...meshes(strategyAV())];
 assert.ok(new Set(all.map(o=>o.geometry)).size<=9);assert.ok(new Set(all.map(o=>o.material)).size<=12);
 for(const o of all){assert.ok(o.geometry.getAttribute('position').count>0);assert.equal(o.userData.professionalApproval,false);}
});

test('component metadata retains concept and professional-review limits',()=>{
 assert.match(R8212_PROFESSIONAL_NOTE,/待.*专业确认/);assert.match(R8212_PROFESSIONAL_NOTE,/未计算照度/);
 for(const g of[executiveMonitor(),filingCabinet(),meetingFour(),strategyAV(),boardCredenza()]){
  assert.equal(g.userData.professionalApproval,false);assert.equal(g.userData.photometryVerified,false);
  assert.ok(g.userData.bounds.every(Number.isFinite));assert.equal(g.userData.fixedWorkstations,0);
 }
});
