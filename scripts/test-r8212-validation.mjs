import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import * as T from 'three';
import {indexScene,subtreeBounds} from '../源文件/r82-geometry.mjs';
import {executiveProbeBoxR8212,executiveDoorSweepR8212,executiveBoxHitsR8212,allowedExecutiveChangesR8212,auditExecutivePlansR8212,auditExecutivePreservationR8212,auditExecutiveItemsR8212,auditExecutivePublishR8212,chairWithdrawalProbeR8212,R8212_VALIDATION_SOURCE_SHA} from '../源文件/validate-r8212.mjs';

test('metre probes reject absent, reversed, nonfinite and nonnumeric geometry',()=>{
 const valid={id:'CLEAR',type:'box',bounds:[1,.1,2,3,2.1,4]};assert.deepEqual(executiveProbeBoxR8212(valid).min.toArray(),[1,.1,2]);
 for(const value of[null,{}, {...valid,type:'circle'}, {...valid,bounds:[1,2,3]}, {...valid,bounds:[3,.1,2,1,2.1,4]}, {...valid,bounds:[1,.1,2,1,2.1,4]}, {...valid,bounds:[1,3,2,3,2.1,4]}, {...valid,bounds:[1,.1,4,3,2.1,2]}, {...valid,bounds:[1,.1,2,NaN,2.1,4]}, {...valid,bounds:[null,.1,2,3,2.1,4]}, {...valid,bounds:[1,.1,2,3,Infinity,4]}])assert.throws(()=>executiveProbeBoxR8212(value),/Invalid R8212 metre box/);
});

test('door sweep covers continuous intermediate angles, actual leaf height and projecting lever',()=>{
 const d={id:'DOOR',hinge:[57.35,-10],width:1.3,closed:0,open:Math.PI/2,sliding:false},boxes=executiveDoorSweepR8212(d,75);
 assert.equal(boxes.length,64);
 for(let k=0;k<=1024;k++)for(const x of[.01,1.29])for(const z of[-.025,.070]){
  const a=Math.PI/2*k/1024,p=new T.Vector3(d.hinge[0]+x*Math.cos(a)+z*Math.sin(a),77.369,d.hinge[1]-x*Math.sin(a)+z*Math.cos(a));
  assert.ok(boxes.some(b=>b.clone().expandByScalar(1e-10).containsPoint(p)),`continuous leaf/lever envelope angle ${k}`);
 }
 assert.ok(boxes.every(b=>b.min.y===75.01&&b.max.y===77.37));
 for(const bad of[{...d,width:0},{...d,hinge:[NaN,0]},{...d,open:NaN},{...d,sliding:true}])assert.throws(()=>executiveDoorSweepR8212(bad,75),/Invalid R8212 hinged door/);
});

function cubeFixture({inflated=false}={}){
 const positions=new Float32Array([0,0,0,1,0,0,1,1,0,0,1,0,0,0,1,1,0,1,1,1,1,0,1,1]),indices=new Uint16Array([0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,3,7,6,3,6,2,0,4,7,0,7,3,1,2,6,1,6,5]);
 const bin=Buffer.concat([Buffer.from(positions.buffer),Buffer.from(indices.buffer)]),j={scene:0,scenes:[{nodes:[0]}],nodes:[{name:'ROOT',children:[1]},{name:'Closed original wall',mesh:0,extras:{category:'walls'}}],meshes:[{primitives:[{attributes:{POSITION:0},indices:1}]}],accessors:[{bufferView:0,componentType:5126,type:'VEC3',count:8,min:inflated?[-10,-10,-10]:[0,0,0],max:inflated?[10,10,10]:[1,1,1]},{bufferView:1,componentType:5123,type:'SCALAR',count:36}],bufferViews:[{buffer:0,byteOffset:0,byteLength:positions.byteLength},{buffer:0,byteOffset:positions.byteLength,byteLength:indices.byteLength}]};
 return {j,bin};
}
const box=a=>executiveProbeBoxR8212({type:'box',bounds:a});

test('actual triangles reject penetrating and entirely contained additions',()=>{
 const f=cubeFixture(),ix=indexScene(f.j);
 assert.equal(executiveBoxHitsR8212(f,ix,[1],[box([.8,.2,.2,1.2,.4,.4])]).length,1);
 assert.equal(executiveBoxHitsR8212(f,ix,[1],[box([.2,.2,.2,.4,.4,.4])]).length,1,'entirely inside a thick solid still fails');
 assert.equal(executiveBoxHitsR8212(f,ix,[1],[box([-1,-1,-1,2,2,2])]).length,1,'complete obstacle enclosed by probe still fails');
 assert.equal(executiveBoxHitsR8212(f,ix,[1],[box([.2,.2,.2,.4,.4,.4])],{exclude:new Set([1])}).length,0);
});

test('floor-wide merged AABBs do not fabricate collisions in genuinely empty space',()=>{
 const f=cubeFixture({inflated:true}),ix=indexScene(f.j);
 assert.equal(executiveBoxHitsR8212(f,ix,[1],[box([2,.2,2,3,.4,3])]).length,0);
 assert.equal(executiveBoxHitsR8212(f,ix,[1],[box([.2,.2,.2,.4,.4,.4])]).length,1,'inflated bounds cannot conceal genuine closed-solid containment');
});

function planFixture(){
 const plans=[...Array.from({length:20},(_,k)=>({id:'a1f'+(k+1),tower:'A1',floor:k+1})),...Array.from({length:30},(_,k)=>({id:'a2f'+(k+1),tower:'A2',floor:k+1}))].map(p=>({...p,version:'R8.2.11',rootName:p.tower+'_'+p.floor+'F',publicToilets:{scope:'unchanged-'+p.id},p0:{planCoverage:[22,23,24].includes(p.floor)?'UNASSESSED':'DATA'}}));
 const p=plans.find(p=>p.id==='a2f20');Object.assign(p,{area:1342,polygon:[[46,-18],[84,-18],[84,18],[46,18]],columns:[],core:[56,-8,72,8],coreBounds:[54,-8,74,8],zones:[],doors:[],routes:[],interiorUpdates:[],interiorLighting:[],fixedWorkstations:10,executiveOffices:8,boardroomSeats:16,workstations:[...['CEO_DESK','CTO_DESK',...Array.from({length:6},(_,k)=>'DIRECTOR_'+k+'_DESK')].map(id=>({id,seats:1,center:id==='CEO_DESK'?[58,-14.8]:[0,0]})),{id:'ASSISTANTS',seats:2,center:[79,-2.15]}],items:[{id:'BOARDROOM_16',seats:16},{id:'STRATEGY_12',seats:12},{id:'CEO_MEETING_4',seats:4}],amenitySubzones:[{id:'PROJECT',name:['old']},{id:'FOCUS',name:['old']}]});
 const current=structuredClone(plans),q=current.find(p=>p.id==='a2f20');q.version='R8.2.12';q.workstations.find(w=>w.id==='CEO_DESK').center=[58,-15.1];q.amenitySubzones[0].name=['CEO办公室'];q.amenitySubzones[1].name=['CTO办公室'];return {sourcePlans:plans,plans:current};
}
function find(checks,id){const c=checks.find(c=>c.id===id);assert.ok(c,id);return c;}

test('only 20F plan can change and every WC record remains independently protected',()=>{
 const f=planFixture();assert.ok(auditExecutivePlansR8212(f.sourcePlans,f.plans).every(c=>c.pass));
 f.plans.find(p=>p.id==='a2f19').unrelatedChange=true;
 assert.equal(find(auditExecutivePlansR8212(f.sourcePlans,f.plans),'Exactly 50 unique plan IDs and only a2f20 plan changes').pass,false);
 const g=planFixture();g.plans.find(p=>p.id==='a2f20').publicToilets.scope='modified';
 assert.equal(find(auditExecutivePlansR8212(g.sourcePlans,g.plans),'Every public WC record remains deeply identical').pass,false);
});

test('seat metadata cannot silently increase fixed jobs or retain the old CEO job position',()=>{
 const f=planFixture();f.plans.find(p=>p.id==='a2f20').workstations[0].seats=2;
 assert.equal(find(auditExecutivePlansR8212(f.sourcePlans,f.plans),'Ten fixed jobs, eight offices and retained conference capacities remain').pass,false);
 const g=planFixture();g.plans.find(p=>p.id==='a2f20').workstations[0].center=[58,-14.8];
 assert.equal(find(auditExecutivePlansR8212(g.sourcePlans,g.plans),'CEO workstation location follows its actual moved desk; other jobs remain').pass,false);
});

function preservationFixture(){
 const f=planFixture(),j={scene:0,scenes:[{nodes:[0]}],nodes:[{name:'Building',children:[1]},{name:'A2_20F',translation:[0,75,0],children:[2,3,4,5,6]},{name:'CEO desk',translation:[58,0,-14.8],extras:{assetId:'CEO_DESK'},children:[7]},{name:'CEO guests',translation:[55.25,0,-16.6],extras:{assetId:'CEO_GUESTS'}},{name:'Strategy twelve',translation:[66,0,-14.2],extras:{assetId:'STRATEGY_12'}},{name:'Old meeting table',extras:{assetId:'CEO_MEETING_4'}},{name:'Protected structure',translation:[80,0,0]},{name:'Original desk child',translation:[0,1,0]}]},source={j,bin:Buffer.from([1,2,3,4])},whole={j:structuredClone(j),bin:Buffer.from([1,2,3,4,5])},ix=indexScene(j),moves=[];
 const specs=[['CEO_DESK',2,[58,-14.8],[58,-15.1],Math.PI],['CEO_GUESTS',3,[55.25,-16.6],[55.25,-11.9],0],['STRATEGY_12',4,[66,-14.2],[67.25,-13.8],0]];
 for(const[assetId,node,from,to,angle]of specs){const d=new T.Matrix4().makeTranslation(to[0],0,to[1]).multiply(new T.Matrix4().makeRotationY(angle)).multiply(new T.Matrix4().makeTranslation(-from[0],0,-from[1])),world=d.multiply(ix.world.get(node)),local=ix.world.get(1).clone().invert().multiply(world);whole.j.nodes[node].matrix=local.toArray();delete whole.j.nodes[node].translation;moves.push({assetId,sourceNode:node,from,to,angle,worldMatrix:world.toArray()});}
 whole.j.nodes[1].children=whole.j.nodes[1].children.filter(i=>i!==5);
 const patch={sourceSHA:R8212_VALIDATION_SOURCE_SHA,sourceVersion:'R8.2.11',mutableNodes:[1,2,3,4],removedReferences:[{oldNode:5,parent:1}],changedFloors:['a2f20']};return {...f,source,whole,patch,study:{moves}};
}
const preservation=f=>auditExecutivePreservationR8212(f.source,f.whole,f.patch,f.study,f.sourcePlans,f.plans);

test('mutable source IDs derive from actual source assets and cannot authorize structural edits',()=>{
 const f=preservationFixture();assert.deepEqual([...allowedExecutiveChangesR8212(f.source,f.sourcePlans).mutable].sort(),[1,2,3,4]);assert.ok(preservation(f).every(c=>c.pass));
 f.patch.mutableNodes.push(6);f.whole.j.nodes[6].translation=[81,0,0];
 assert.equal(find(preservation(f),'Only source-derived executive nodes are declared mutable').pass,false);
 assert.equal(find(preservation(f),'All other original world transforms remain unchanged').pass,false);
});

test('source resources, original binary prefix and exact agreed movement are independently checked',()=>{
 const f=preservationFixture();f.whole.bin[0]=99;
 assert.equal(find(preservation(f),'Original binary prefix retained').pass,false);
 const g=preservationFixture();g.whole.j.nodes[2].matrix[12]+=1;
 assert.equal(find(preservation(g),'CEO_DESK_PRECISE_AUTHORIZED_MOVE').pass,false);
 const h=preservationFixture();h.whole.j.nodes[7].translation=[0,2,0];
 assert.equal(find(preservation(h),'Original nodes resource entries retained').pass,false);
});

test('chair withdrawal uses actual physical rear bounds in all four directions',()=>{
 const chair={id:'S',bounds:[-.29,75.03,.665,.29,76.07,1.135],back:[0,0,1]},p=chairWithdrawalProbeR8212(chair);
 assert.deepEqual(p.bounds,[-.3245,75.08,1.135,.3245,77.1,1.635]);
 for(const back of[[1,0,0],[-1,0,0],[0,0,-1]]){const q=chairWithdrawalProbeR8212({...chair,back});assert.ok(q.bounds.every(Number.isFinite));assert.equal(q.distance,.5);}
 assert.throws(()=>chairWithdrawalProbeR8212({...chair,back:[.5,0,.5]}),/Invalid R8212 cardinal chair/);
 assert.throws(()=>chairWithdrawalProbeR8212(chair,{distance:0}),/Invalid/);
});

function publishedFixture(){
 const digest=b=>crypto.createHash('sha256').update(b).digest('hex'),whole={b:Buffer.from('new whole')},floor={b:Buffer.from('current 20F'),j:{scene:0,scenes:[{nodes:[0]}],nodes:[{name:'current 20F'}]},bin:Buffer.from([8,9])};
 const previous={whole:'/assets/'+R8212_VALIDATION_SOURCE_SHA+'.glb',assetUpdates:{a2f20:'/assets/old20.glb',a2f19:'/assets/retained19.glb',wholeHistorical:'/assets/historical.glb'},overviewRootNames:['retained bridge22','retained bridge25']};
 const build={version:'R8.2.12',modelVersion:'R8.2.12',sourceVersion:'R8.2.11',sourceWhole:previous.whole,sourceWholeR8211:previous.whole,sourceSHA:R8212_VALIDATION_SOURCE_SHA,changedFloors:['a2f20'],updatedFloors:1,shaftStatus:'WITHDRAWN',professionalApproval:false,overviewRootNames:previous.overviewRootNames,whole:'/assets/'+digest(whole.b)+'.glb',wholeSHA:digest(whole.b),assetUpdates:{...previous.assetUpdates,a2f20:'/assets/'+digest(floor.b)+'.glb'}};
 return{previous,build,patch:{sourceWhole:previous.whole},plans:[{id:'a2f20',viewId:'a2f20'}],whole,floor,expected:{j:structuredClone(floor.j),bin:Buffer.from(floor.bin)}};
}
const published=f=>auditExecutivePublishR8212(f.previous,f.build,f.patch,f.plans,f.whole,f.floor,f.expected);

test('published aliases preserve exact prior values and keys beyond simple floor existence',()=>{
 const f=publishedFixture();assert.ok(published(f).every(c=>c.pass));
 f.build.assetUpdates.a2f19='/assets/wrong.glb';assert.equal(find(published(f),'Every published alias except A2 20F remains deeply identical').pass,false);
 const g=publishedFixture();g.build.assetUpdates.extra='/assets/new.glb';assert.equal(find(published(g),'Published alias keys exactly preserve the accepted alias inventory').pass,false);
 const h=publishedFixture();h.build.sourceWholeR8211='/assets/unrelated.glb';assert.equal(find(published(h),'Published version, pinned source, one-floor scope and review flags are exact').pass,false);
});

test('published 20F must match content address and exact current whole subset',()=>{
 const f=publishedFixture();f.floor.b=Buffer.from('stale floor');assert.equal(find(published(f),'Current 20F alias is changed and names the actual floor bytes').pass,false);
 const g=publishedFixture();g.floor.j.nodes[0].name='old 20F';assert.equal(find(published(g),'Published 20F is exactly the current whole subset including its retained core').pass,false);
 const h=publishedFixture();h.floor.bin[0]=0;assert.equal(find(published(h),'Published 20F is exactly the current whole subset including its retained core').pass,false);
 const i=publishedFixture();i.build.wholeSHA='invalid';assert.equal(find(published(i),'Published whole bytes match both content address and wholeSHA').pass,false);
});

function itemFixture(){
 const f=preservationFixture(),original=f.sourcePlans.find(p=>p.id==='a2f20'),current=f.plans.find(p=>p.id==='a2f20');original.elevation=75;current.elevation=75;
 for(const part of[f.source,f.whole]){
  part.j.meshes=[{primitives:[{attributes:{POSITION:0}}]}];part.j.accessors=[{min:[0,0,0],max:[1,1,1]}];for(const i of[2,3,4,5,6])part.j.nodes[i].mesh=0;
 }
 const describe=(part,node)=>{const b=subtreeBounds(part.j,node,indexScene(part.j)),round=v=>Number(v.toFixed(6));return {bounds:[...b.min.toArray(),...b.max.toArray()].map(round),rect:[b.min.x,b.min.z,b.max.x,b.max.z].map(round),y:[b.min.y,b.max.y].map(round),localY:[b.min.y-75,b.max.y-75].map(round)};};
 original.items=[['CEO_DESK',2],['CEO_GUESTS',3],['STRATEGY_12',4],['CEO_MEETING_4',5],['UNCHANGED',6]].map(([id,node])=>{const a=describe(f.source,node);return{id,sourceNode:node,rect:a.rect,y:a.localY,zone:'PROJECT',seats:id==='CEO_MEETING_4'?4:0,...(id==='CEO_DESK'?{operationRect:[57.5,-13.8,58.5,-12.8]}:{})};});
 current.items=structuredClone(original.items);
 for(const move of f.study.moves){const old=original.items.find(i=>i.id===move.assetId),item=current.items.find(i=>i.id===move.assetId),a=describe(f.whole,move.sourceNode);item.rect=a.rect;item.y=a.localY;move.fromRect=old.rect;move.toRect=a.rect;if(old.operationRect){const r=old.operationRect,m=new T.Matrix4().makeTranslation(move.to[0],0,move.to[1]).multiply(new T.Matrix4().makeRotationY(move.angle)).multiply(new T.Matrix4().makeTranslation(-move.from[0],0,-move.from[1])),b=new T.Box3(new T.Vector3(r[0],0,r[1]),new T.Vector3(r[2],0,r[3])).applyMatrix4(m);item.operationRect=[b.min.x,b.min.z,b.max.x,b.max.z];}}
 f.whole.j.nodes.push({name:'New CEO four-seat meeting',mesh:0,translation:[60.15,0,-12.1]},{name:'New display',mesh:0,translation:[58,.8,-15.1],scale:[.68,.4,.045]});f.whole.j.nodes[1].children.push(8,9);
 f.study.addedComponents=[{id:'CEO_MEETING_4',rootNode:8,kind:'meeting-four',seats:4,zone:'PROJECT'},{id:'CEO_DESK_MONITOR',rootNode:9,kind:'monitor',seats:0,zone:'PROJECT'}].map(r=>{const a=describe(f.whole,r.rootNode);return{...r,bounds:a.bounds,rect:a.rect,y:a.y};});
 for(const row of f.study.addedComponents){const a=describe(f.whole,row.rootNode);if(row.id==='CEO_MEETING_4'){const item=current.items.find(i=>i.id===row.id);Object.assign(item,{sourceNode:row.rootNode,rect:a.rect,y:a.localY,seats:4,r8212:true,originalSourceNode:5});}else current.items.push({id:row.id,sourceNode:row.rootNode,zone:row.zone,rect:a.rect,y:a.localY,kind:row.kind,seats:0,r8212:true,fixedWorkstations:0});}
 return {...f,original,current};
}
const itemChecks=f=>auditExecutiveItemsR8212(f.source,f.whole,f.original,f.current,f.study);

test('20F retained item metadata cannot change independently of its untouched source geometry',()=>{
 const f=itemFixture();assert.ok(itemChecks(f).every(c=>c.pass));
 f.current.items.find(i=>i.id==='UNCHANGED').rect[0]-=1;
 assert.equal(find(itemChecks(f),'Every other retained 20F item record remains deeply identical').pass,false);
 const g=itemFixture();g.current.items.push({...g.current.items[0]});
 assert.equal(find(itemChecks(g),'20F item inventory retains every old ID and exactly the declared additions').pass,false);
});

test('moved and appended plan items use actual rectangles, floor-relative heights and correct operation transforms',()=>{
 const f=itemFixture();f.current.items.find(i=>i.id==='CEO_DESK').operationRect=[0,0,1,1];
 assert.equal(find(itemChecks(f),'CEO_DESK_PLAN_ITEM_ACTUAL_RECT_LOCAL_Y_AND_OPERATION').pass,false);
 const g=itemFixture();g.current.items.find(i=>i.id==='CEO_DESK_MONITOR').y=[75.8,76.2];
 assert.equal(find(itemChecks(g),'CEO_DESK_MONITOR_STUDY_PLAN_AND_REAL_COMPONENT_AGREE').pass,false);
 const h=itemFixture();h.study.addedComponents.find(i=>i.id==='CEO_MEETING_4').rect[0]-=1;
 assert.equal(find(itemChecks(h),'CEO_MEETING_4_STUDY_PLAN_AND_REAL_COMPONENT_AGREE').pass,false);
});
