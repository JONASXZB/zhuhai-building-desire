import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import {indexScene} from '../源文件/r82-geometry.mjs';
import {executiveBoxHitsR8212,executiveProbeBoxR8212} from '../源文件/validate-r8212.mjs';
import {artTrianglesR8213,raycastArtSupportR8213,auditArtPlansR8213,auditArtPreservationR8213,auditArtPublishR8213,R8213_VALIDATION_SOURCE_SHA} from '../源文件/validate-r8213.mjs';

function cubeFixture({inflated=false}={}){
 const positions=new Float32Array([0,0,0,1,0,0,1,1,0,0,1,0,0,0,1,1,0,1,1,1,1,0,1,1]),indices=new Uint16Array([0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,3,7,6,3,6,2,0,4,7,0,7,3,1,2,6,1,6,5]);
 const bin=Buffer.concat([Buffer.from(positions.buffer),Buffer.from(indices.buffer)]),j={scene:0,scenes:[{nodes:[0]}],nodes:[{name:'Root',children:[1]},{name:'Actual support',mesh:0,extras:{category:'furniture'}}],meshes:[{primitives:[{attributes:{POSITION:0},indices:1}]}],accessors:[{bufferView:0,componentType:5126,type:'VEC3',count:8,min:inflated?[-100,-100,-100]:[0,0,0],max:inflated?[100,100,100]:[1,1,1]},{bufferView:1,componentType:5123,type:'SCALAR',count:36}],bufferViews:[{buffer:0,byteOffset:0,byteLength:positions.byteLength},{buffer:0,byteOffset:positions.byteLength,byteLength:indices.byteLength}]};return{j,bin};
}
const box=a=>executiveProbeBoxR8212({type:'box',bounds:a});
function find(checks,id){const c=checks.find(c=>c.id===id);assert.ok(c,id);return c;}

test('support rays hit actual horizontal and vertical source triangle planes',()=>{
 const f=cubeFixture(),ix=indexScene(f.j);assert.equal(artTrianglesR8213(f,1,ix).length,12);
 for(const point of[[.01,1,.01],[.99,1,.99],[.5,1,.5]]){const hit=raycastArtSupportR8213(f,ix,[1],point,[0,1,0]);assert.ok(hit.length);assert.equal(hit[0].node,1);assert.ok(Math.abs(hit[0].point[1]-1)<1e-9);}
 assert.ok(raycastArtSupportR8213(f,ix,[1],[1,.5,.5],[1,0,0]).length);
 assert.equal(raycastArtSupportR8213(f,ix,[1],[.5,1.011,.5],[0,1,0]).length,0,'a falsely raised plane has no support');
 assert.equal(raycastArtSupportR8213(f,ix,[1],[.5,.9,.5],[0,1,0]).length,0,'a buried plane cannot substitute for the top');
});

test('inflated accessor bounds cannot create mounting support in empty space',()=>{
 const f=cubeFixture({inflated:true}),ix=indexScene(f.j);
 assert.equal(raycastArtSupportR8213(f,ix,[1],[2,1,2],[0,1,0]).length,0);
 assert.ok(raycastArtSupportR8213(f,ix,[1],[.5,1,.5],[0,1,0]).length);
 assert.equal(raycastArtSupportR8213(f,ix,[1],[1,.5,.5],[0,1,0]).length,0,'side triangles cannot prove horizontal support');
});

test('cabinet contact is permitted by a small interior epsilon without excluding its source mesh',()=>{
 const f=cubeFixture(),ix=indexScene(f.j),touch=box([.2,1,.2,.4,1.5,.4]).expandByScalar(-.0001),buried=box([.2,.99,.2,.4,1.5,.4]).expandByScalar(-.0001);
 assert.equal(executiveBoxHitsR8212(f,ix,[1],[touch]).length,0);
 assert.equal(executiveBoxHitsR8212(f,ix,[1],[buried]).length,1,'a 10 mm cabinet penetration still fails');
 assert.equal(executiveBoxHitsR8212(f,ix,[1],[box([.2,.2,.2,.4,.4,.4])]).length,1,'fully contained artwork cannot evade triangle/solid replay');
});

test('support rays reject malformed normals points distances and unsupported primitive streams',()=>{
 const f=cubeFixture(),ix=indexScene(f.j);
 for(const[ids,p,n,options]of[[[],[.5,1,.5],[0,1,0],{}],[[1],[.5,1,.5],[0,2,0],{}],[[1],[NaN,1,.5],[0,1,0],{}],[[1],[.5,1,.5],[0,1,0],{distance:0}],[[1],[.5,1,.5],[0,1,0],{tolerance:0}]])assert.throws(()=>raycastArtSupportR8213(f,ix,ids,p,n,options),/Invalid R8213 support ray/);
 const g=cubeFixture();g.j.meshes[0].primitives[0].mode=1;assert.throws(()=>artTrianglesR8213(g,1,indexScene(g.j)),/Non-triangle/);
 const h=cubeFixture();h.j.accessors[0].sparse={};assert.throws(()=>artTrianglesR8213(h,1,indexScene(h.j)),/Unsupported/);
});

function planFixture(){
 const sourcePlans=[...Array.from({length:20},(_,k)=>({id:'a1f'+(k+1),tower:'A1',floor:k+1})),...Array.from({length:30},(_,k)=>({id:'a2f'+(k+1),tower:'A2',floor:k+1}))].map(p=>({...p,version:'R8.2.12',rootName:p.tower+'_'+p.floor+'F',publicToilets:{original:p.id},p0:{planCoverage:p.tower==='A2'&&[22,23,24].includes(p.floor)?'UNASSESSED':'DATA'}}));
 const p=sourcePlans.find(p=>p.id==='a2f20');Object.assign(p,{fixedWorkstations:10,executiveOffices:8,boardroomSeats:16,workstations:[{id:'retained-jobs',seats:10}],items:[{id:'BOARDROOM_16',seats:16},{id:'STRATEGY_12',seats:12},{id:'CEO_MEETING_4',seats:4}],zones:[],doors:[],core:[56,-8,72,8]});
 const plans=structuredClone(sourcePlans),q=plans.find(p=>p.id==='a2f20');q.version='R8.2.13';q.artUpgrade={professionalApproval:false};q.items.push(...Array.from({length:11},(_,k)=>({id:'ART_'+k,seats:0})));return{sourcePlans,plans};
}

test('20F scope protects all 49 other plans WC records and original office infrastructure',()=>{
 const f=planFixture();assert.ok(auditArtPlansR8213(f.sourcePlans,f.plans).every(c=>c.pass));
 f.plans.find(p=>p.id==='a2f19').version='R8.2.13';assert.equal(find(auditArtPlansR8213(f.sourcePlans,f.plans),'Exactly 50 unique plan IDs and only a2f20 plan changes').pass,false);
 const g=planFixture();g.plans.find(p=>p.id==='a2f20').publicToilets.modified=true;assert.equal(find(auditArtPlansR8213(g.sourcePlans,g.plans),'Every public WC record remains deeply identical').pass,false);
 const h=planFixture();h.plans.find(p=>p.id==='a2f20').core[0]++;assert.equal(find(auditArtPlansR8213(h.sourcePlans,h.plans),'20F plan changes only version appended items and artUpgrade').pass,false);
});

test('retained item order capacity and workstation records cannot be changed by an art update',()=>{
 const f=planFixture(),p=f.plans.find(p=>p.id==='a2f20');p.items[0].seats=18;assert.equal(find(auditArtPlansR8213(f.sourcePlans,f.plans),'Every retained 20F item remains deeply identical and in its original order').pass,false);assert.equal(find(auditArtPlansR8213(f.sourcePlans,f.plans),'Ten jobs eight offices and original meeting capacities remain').pass,false);
 const g=planFixture();g.plans.find(p=>p.id==='a2f20').items.reverse();assert.equal(find(auditArtPlansR8213(g.sourcePlans,g.plans),'Every retained 20F item remains deeply identical and in its original order').pass,false);
 const h=planFixture();h.plans.find(p=>p.id==='a2f20').workstations[0].center=[1,1];assert.equal(find(auditArtPlansR8213(h.sourcePlans,h.plans),'Ten jobs eight offices and original meeting capacities remain').pass,false);
});

function preservationFixture(){
 const f=planFixture(),j={scene:0,scenes:[{nodes:[0]}],nodes:[{name:'Building',children:[1]},{name:'A2_20F',translation:[0,75,0],children:[2]},{name:'Retained structure',translation:[48,0,0]}]},source={j,bin:Buffer.from([1,2,3,4])},whole={j:structuredClone(j),bin:Buffer.from([1,2,3,4,5])};
 whole.j.nodes.push({name:'Appended art',translation:[49,2,-13]});whole.j.nodes[1].children.push(3);
 const patch={sourceSHA:R8213_VALIDATION_SOURCE_SHA,sourceVersion:'R8.2.12',mutableNodes:[1],removedReferences:[],changedFloors:['a2f20']},study={sourceSHA:R8213_VALIDATION_SOURCE_SHA,addedComponents:[{id:'ART',rootNode:3}]};return{...f,source,whole,patch,study};
}
const preservation=f=>auditArtPreservationR8213(f.source,f.whole,f.patch,f.study,f.sourcePlans,f.plans);

test('only actual floor children may change and source resources/binary remain protected',()=>{
 const f=preservationFixture();assert.ok(preservation(f).every(c=>c.pass));
 f.patch.mutableNodes.push(2);f.whole.j.nodes[2].translation=[49,0,0];assert.equal(find(preservation(f),'Only the actual 20F floor root is declared mutable').pass,false);assert.equal(find(preservation(f),'Every original active world transform and scene remains unchanged').pass,false);
 const g=preservationFixture();g.whole.bin[0]=9;assert.equal(find(preservation(g),'Original binary prefix retained').pass,false);
 const h=preservationFixture();h.whole.j.nodes[1].translation=[0,76,0];assert.equal(find(preservation(h),'Every original active world transform and scene remains unchanged').pass,false);
});

test('floor unreference hidden appended nodes and animation/real-light additions fail preservation',()=>{
 const f=preservationFixture();f.whole.j.nodes[1].children=[3];assert.equal(find(preservation(f),'Floor root changes only by appending declared art roots').pass,false);
 const g=preservationFixture();g.whole.j.nodes.push({name:'Hidden extra'});assert.equal(find(preservation(g),'Every appended node belongs to exactly the declared floor art').pass,false);
 const h=preservationFixture();h.whole.j.nodes[3].extensions={KHR_lights_punctual:{light:0}};assert.equal(find(preservation(h),'No animation camera skin light or luminous material is added').pass,false);
 const i=preservationFixture();i.whole.j.animations=[{name:'Unexpected motion'}];assert.equal(find(preservation(i),'No animation camera skin light or luminous material is added').pass,false);
});

test('only one inert exporter container may remain inactive beside the declared art roots',()=>{
 const f=preservationFixture();f.whole.j.nodes.push({children:[3]});assert.ok(find(preservation(f),'Every appended node belongs to exactly the declared floor art').pass);
 const g=preservationFixture();g.whole.j.nodes.push({children:[3],translation:[1,0,0]});assert.equal(find(preservation(g),'Every appended node belongs to exactly the declared floor art').pass,false);
 const h=preservationFixture();h.whole.j.nodes.push({children:[2,3]});assert.equal(find(preservation(h),'Every appended node belongs to exactly the declared floor art').pass,false);
});

function publishedFixture(){
 const digest=b=>crypto.createHash('sha256').update(b).digest('hex'),whole={b:Buffer.from('new whole')},floor={b:Buffer.from('new 20F'),j:{scene:0,scenes:[{nodes:[0]}],nodes:[{name:'Current 20F'}]},bin:Buffer.from([7,8])},previous={whole:'/assets/'+R8213_VALIDATION_SOURCE_SHA+'.glb',assetUpdates:{a2f20:'/assets/old.glb',a2f19:'/assets/keep.glb',historical:'/assets/retain-alias.glb'},overviewRootNames:['Keep bridge22','Keep bridge25']},build={version:'R8.2.13',modelVersion:'R8.2.13',sourceVersion:'R8.2.12',sourceWhole:previous.whole,sourceWholeR8212:previous.whole,sourceSHA:R8213_VALIDATION_SOURCE_SHA,changedFloors:['a2f20'],updatedFloors:1,shaftStatus:'WITHDRAWN',professionalApproval:false,overviewRootNames:previous.overviewRootNames,whole:'/assets/'+digest(whole.b)+'.glb',wholeSHA:digest(whole.b),assetUpdates:{...previous.assetUpdates,a2f20:'/assets/'+digest(floor.b)+'.glb'}};
 return{previous,build,patch:{sourceWhole:previous.whole},plans:[{id:'a2f20'}],whole,floor,expected:{j:structuredClone(floor.j),bin:Buffer.from(floor.bin)}};
}
const publish=f=>auditArtPublishR8213(f.previous,f.build,f.patch,f.plans,f.whole,f.floor,f.expected);

test('published inventory preserves every alias except exact 20F and pins accepted source',()=>{
 const f=publishedFixture();assert.ok(publish(f).every(c=>c.pass));f.build.assetUpdates.historical='/assets/change.glb';assert.equal(find(publish(f),'Every published alias except A2 20F remains deeply identical').pass,false);
 const g=publishedFixture();g.build.assetUpdates.newAlias='/assets/new.glb';assert.equal(find(publish(g),'Published alias keys exactly preserve the accepted alias inventory').pass,false);
 const h=publishedFixture();h.build.sourceWholeR8212='/assets/other.glb';assert.equal(find(publish(h),'Published source scope version and review flags are exact').pass,false);
});

test('published whole and 20F require matching bytes content-addresses and exact current subset',()=>{
 const f=publishedFixture();f.build.wholeSHA='wrong';assert.equal(find(publish(f),'Published whole bytes match content address and wholeSHA').pass,false);
 const g=publishedFixture();g.floor.b=Buffer.from('stale 20F');assert.equal(find(publish(g),'Current 20F alias changes and names its actual floor bytes').pass,false);
 const h=publishedFixture();h.floor.j.nodes[0].name='Old floor';assert.equal(find(publish(h),'Published 20F exactly matches the current whole subset and retained core').pass,false);
 const i=publishedFixture();i.floor.bin[0]=0;assert.equal(find(publish(i),'Published 20F exactly matches the current whole subset and retained core').pass,false);
});
