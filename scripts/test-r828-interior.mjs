import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {interiorAssembly,interiorLighting} from '../源文件/r828-components.mjs';
import {officePlansR828,containsR828,rectR828,candidateAmenitiesR828,protectedRoutesR828,geometryHitsR828} from '../源文件/r828-interior.mjs';
import {auditInteriorPreservation} from '../源文件/validate-r828.mjs';
import {indexScene} from '../源文件/r82-geometry.mjs';

test('office merge retains current unavailable floors, A1 aliases and original history without mutating inputs',()=>{
 const current=[{id:'a2f22',tower:'A2',floor:22,rootName:'A2_22F',p0:{planCoverage:'UNASSESSED'}}],original=[{id:'a1f7',tower:'A1',floor:7,viewId:'client7',rootName:'Client_7F'},{id:'a1f4',tower:'A1',floor:4}],copy=JSON.stringify({current,original}),plans=officePlansR828(current,original);
 assert.equal(plans.length,2);assert.equal(plans[1].viewId,'client7');assert.equal(plans[0].p0.planCoverage,'UNASSESSED');assert.ok(plans.every(p=>p.p0.shaftStatus==='WITHDRAWN'&&!p.p0.professionalApproval));assert.equal(JSON.stringify({current,original}),copy);
});
test('new furniture changes real geometry within original occupied footprints and preserves shared seats',()=>{
 const meshes=[];for(const type of['reading','studio','social','bench','storage','display']){const a=interiorAssembly(type,1.75,1.49,1),bounds=new T.Box3().setFromObject(a.furniture);assert.ok(containsR828([-.875,-.745,.875,.745],rectR828(bounds)),type);assert.equal(a.seats,['storage','display'].includes(type)?0:2);assert.ok(a.furniture.children.every(m=>m.isMesh&&m.geometry.attributes.position.count>0));meshes.push(a.furniture.children.reduce((n,m)=>n+m.geometry.attributes.position.count,0));}assert.ok(new Set(meshes).size>3);assert.throws(()=>interiorAssembly('reading',.2,.1),/Unusable/);
});
test('three concept lights use independent lighting root and geometric task plus overhead assemblies',()=>{
 const a=interiorLighting(1.75,1.49,[.2,.76,-.2]);assert.equal(a.fixtureCount,3);assert.equal(a.group.userData.category,'lighting');assert.equal(a.group.children.length,2);const overhead=new T.Box3().setFromObject(a.group.children[1]);assert.ok(overhead.min.y>=2.5299&&overhead.max.y<2.6);assert.match(a.note,/未计算照度/);assert.ok(a.group.children.every(g=>g.children.some(m=>m.isMesh)));
});
test('executive selection only uses non-workstation lounge and library candidates',()=>{
 const choices=candidateAmenitiesR828({id:'a2f20'}, {items:[{id:'CEO_DESK',fixedWorkstations:1,rect:[0,0,2,1]},{id:'VIP_LOUNGE_A',rect:[0,0,1.75,1.49]},{id:'EXEC_LIBRARY',rect:[2,0,3.75,1.49]}]});assert.deepEqual(choices.map(c=>c.id),['VIP_LOUNGE_A','EXEC_LIBRARY']);assert.ok(choices.every(c=>c.type==='reading'));
});
test('declared routes form world-oriented envelopes without claiming a complete route network',()=>{
 const routes=protectedRoutesR828({elevation:20,routes:[{id:'arrival',width:1.2,points:[[10,2],[14,6]]}]});assert.equal(routes.length,1);const midpoint=new T.Vector3(12,21.1,4).applyMatrix4(routes[0].world.clone().invert());assert.ok(midpoint.length()<1e-8);assert.equal(protectedRoutesR828({elevation:0,routes:[]}).length,0);
});
test('triangle collision excludes only the selected original group, rejects real surfaces and tolerates empty merged bounds',()=>{
 const bin=Buffer.alloc(36),v=[0,0,0,2,0,0,0,2,0];v.forEach((x,i)=>bin.writeFloatLE(x,i*4));const part={j:{scene:0,scenes:[{nodes:[0]}],nodes:[{mesh:0}],meshes:[{primitives:[{attributes:{POSITION:0}}]}],bufferViews:[{buffer:0,byteOffset:0,byteLength:36}],accessors:[{bufferView:0,componentType:5126,type:'VEC3',count:3,min:[0,0,0],max:[2,2,0]}]},bin},ix=indexScene(part.j),solids=[{node:0,box:new T.Box3(new T.Vector3(0,0,0),new T.Vector3(2,2,0))}],hit=new T.Box3(new T.Vector3(.1,.1,-.1),new T.Vector3(.3,.3,.1)),empty=new T.Box3(new T.Vector3(1.7,1.7,-.1),new T.Vector3(1.9,1.9,.1));assert.deepEqual(geometryHitsR828(part,ix,solids,[hit]),[0]);assert.deepEqual(geometryHitsR828(part,ix,solids,[empty]),[]);assert.deepEqual(geometryHitsR828(part,ix,solids,[hit],new Set([0])),[]);
});
function preservationFixture(){
 const source={j:{scene:0,scenes:[{nodes:[0]}],nodes:[{name:'building',children:[1]},{name:'office',children:[2,3]},{name:'original amenity',extras:{assetId:'AMENITY_0',r824:true},children:[4]},{name:'fixed structural resource',translation:[1,0,0]},{name:'retained original child'}],meshes:[],materials:[]},bin:Buffer.from([1,2,3,4])},whole=structuredClone(source);whole.bin=Buffer.from([1,2,3,4,5,6,7,8]);whole.j.nodes[1].children=[3,5,6];whole.j.nodes.push({name:'R828 furniture'},{name:'R828 lighting'});return{source,whole,patch:{mutableNodes:[1]},study:{changes:[{oldNode:2,newNode:5,lightingNode:6}]}};
}
test('preservation allows only chosen parent child reference replacement and keeps old resources and bytes',()=>{
 const f=preservationFixture(),checks=auditInteriorPreservation(f.source,f.whole,f.patch,f.study);assert.ok(checks.every(c=>c.pass),JSON.stringify(checks.filter(c=>!c.pass)));assert.deepEqual(f.whole.j.nodes[2],f.source.j.nodes[2]);assert.deepEqual(f.whole.j.nodes[4],f.source.j.nodes[4]);
});
test('preservation fails when an unrelated original node is transformed or detached',()=>{
 const f=preservationFixture();f.whole.j.nodes[3].translation=[2,0,0];assert.ok(auditInteriorPreservation(f.source,f.whole,f.patch,f.study).some(c=>!c.pass));const g=preservationFixture();g.whole.j.nodes[1].children=[5,6];assert.ok(auditInteriorPreservation(g.source,g.whole,g.patch,g.study).some(c=>!c.pass));
});
