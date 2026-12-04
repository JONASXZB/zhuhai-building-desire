import {annotateP0} from '../源文件/r826-plan-annotations.mjs';
import {guardR826FirstFrame} from '../源文件/r826-render-readiness.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {selectViewerVersion} from './build-web.mjs';
import {auditPreservation,auditShaftCoverage,auditWetZoneScope,auditRawTransforms,replayBoxHits,replayRouteSegments,boxFromProbe} from '../源文件/validate-r826.mjs';
import {indexScene} from '../源文件/r82-geometry.mjs';

const passed=checks=>checks.every(c=>c.pass);
function resourceFixture(){
  return {j:{nodes:[{name:'Original furniture',mesh:0,translation:[0,0,0],extras:{category:'furniture'}},{name:'Original floor',children:[0]}],meshes:[{primitives:[]}],accessors:[],bufferViews:[],materials:[{name:'Original finish',pbrMetallicRoughness:{baseColorFactor:[.5,.5,.5,1]}}],textures:[],images:[],samplers:[]},bin:Buffer.from('original binary payload')};
}
const copy=part=>({j:structuredClone(part.j),bin:Buffer.from(part.bin)});
test('R826 takes precedence over frozen R824 during Vercel viewer selection',async t=>{
  const root=await fs.mkdtemp(path.join(os.tmpdir(),'haixu-r826-version-'));t.after(()=>fs.rm(root,{recursive:true,force:true}));
  for(const version of ['R824','R826']){await fs.mkdir(path.join(root,'数据',version),{recursive:true});await fs.writeFile(path.join(root,'数据',version,'build.json'),'{}');}
  assert.deepEqual(await selectViewerVersion(root),{key:'R826',version:'R8.2.6',builder:'build-viewer-r826.mjs'});
  await fs.rm(path.join(root,'数据/R826'),{recursive:true});assert.equal((await selectViewerVersion(root)).version,'R8.2.4');
});
test('Declared relocation and child detachment preserve original resources',()=>{
  const base=resourceFixture(),next=copy(base);next.j.nodes[0].translation=[4,0,0];next.j.nodes[1].children=[];
  assert.equal(passed(auditPreservation(base,next,{mutableNodes:[0,1]})),true);
});
test('An undeclared relocation cannot pass the preservation gate',()=>{
  const base=resourceFixture(),next=copy(base);next.j.nodes[0].translation=[4,0,0];
  assert.equal(passed(auditPreservation(base,next,{mutableNodes:[]})),false);
});
test('Declaring a node mutable does not authorize replacing its mesh or metadata',()=>{
  for(const mutate of [n=>n.mesh=1,n=>n.extras.category='structure',n=>n.name='Replacement']){
    const base=resourceFixture(),next=copy(base);mutate(next.j.nodes[0]);
    assert.equal(passed(auditPreservation(base,next,{mutableNodes:[0]})),false);
  }
});
test('Deleting resources, changing original materials, or rewriting binary bytes is rejected',()=>{
  for(const mutate of [p=>p.j.meshes.pop(),p=>p.j.materials[0].pbrMetallicRoughness.baseColorFactor[0]=1,p=>p.bin[0]=0]){
    const base=resourceFixture(),next=copy(base);mutate(next);
    assert.equal(passed(auditPreservation(base,next,{mutableNodes:[]})),false);
  }
});
function shaftFixture(){
  const floors=[...Array.from({length:20},(_,i)=>i+1),26,27,28,29],legacy={floors:floors.map(floor=>({candidate:'SV1',floor,status:'CONFLICT',conflicts:['conflict-'+floor]}))};
  const study={shaft:{id:'SV1',rect:[69,-16,72,-13]},professionalApproval:false,uncovered:[22,23,24].map(floor=>({floor,status:'UNASSESSED',reason:'Complete plan unavailable'})),relocations:floors.map(floor=>({floor,legacyConflicts:['conflict-'+floor],pass:true,moves:[{node:floor}],clearanceProbe:{rect:[69,-16,72,-13],y:[0,2.2]},furnitureHitsAfter:[]}))};
  return {legacy,study};
}
test('The coverage gate rejects missing conflicts and false 22–24F coverage',()=>{
  const {legacy,study}=shaftFixture();assert.equal(passed(auditShaftCoverage(legacy,study)),true);
  const missing=structuredClone(study);missing.relocations.pop();assert.equal(passed(auditShaftCoverage(legacy,missing)),false);
  const falseCoverage=structuredClone(study);falseCoverage.uncovered[0].status='PASSED';assert.equal(passed(auditShaftCoverage(legacy,falseCoverage)),false);
});
test('A residual furniture hit cannot pass even when the relocation record says pass',()=>{
  const {legacy,study}=shaftFixture();study.relocations[0].furnitureHitsAfter=[{node:99}];
  assert.equal(passed(auditShaftCoverage(legacy,study)),false);
});
function cubeFixture(){
  const positions=new Float32Array([0,0,0,1,0,0,1,1,0,0,1,0,0,0,1,1,0,1,1,1,1,0,1,1]),indices=new Uint16Array([0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,3,7,6,3,6,2,0,4,7,0,7,3,1,2,6,1,6,5]);
  const bin=Buffer.concat([Buffer.from(positions.buffer),Buffer.from(indices.buffer)]);
  return {j:{scene:0,scenes:[{nodes:[0]}],nodes:[{name:'Box obstacle',mesh:0,extras:{category:'furniture'}}],meshes:[{primitives:[{attributes:{POSITION:0},indices:1}]}],accessors:[{bufferView:0,componentType:5126,type:'VEC3',count:8,min:[0,0,0],max:[1,1,1]},{bufferView:1,componentType:5123,type:'SCALAR',count:36}],bufferViews:[{buffer:0,byteOffset:0,byteLength:positions.byteLength},{buffer:0,byteOffset:positions.byteLength,byteLength:indices.byteLength}]},bin};
}
test('Geometry replay checks current world placement and catches a contained furniture mesh',()=>{
  const part=cubeFixture(),probe={rect:[-.1,-.1,1.1,1.1],y:[-.1,1.1]},before=indexScene(part.j);
  assert.equal(replayBoxHits(part,before,probe,[0],{categories:['furniture']}).length,1);
  const moved={j:structuredClone(part.j),bin:part.bin};moved.j.nodes[0].translation=[4,0,0];
  assert.equal(replayBoxHits(moved,indexScene(moved.j),probe,[0],{categories:['furniture']}).length,0);
  assert.throws(()=>boxFromProbe({rect:[1,1,0,0],y:[0,2]}),/Invalid metre geometry probe/);
});
test('A broad merged-envelope box does not fabricate a physical intersection',()=>{
  const part=cubeFixture();part.j.nodes[0].extras.category='structure';part.j.accessors[0].max=[20,20,20];
  assert.equal(replayBoxHits(part,indexScene(part.j),{rect:[5,5,6,6],y:[5,6]},[0]).length,0);
});
test('Freight route replay catches an obstacle even if stored route checks say clear',()=>{
  const part=cubeFixture(),route={points:[[-1,.5],[2,.5]],width:.8,elevation:0,pass:true,checks:[{pass:true}]};
  assert.equal(replayRouteSegments(part,indexScene(part.j),route,[0])[0].pass,false);
  const moved={j:structuredClone(part.j),bin:part.bin};moved.j.nodes[0].translation=[0,0,3];
  assert.equal(replayRouteSegments(moved,indexScene(moved.j),route,[0])[0].pass,true);
});

test('The wet-zone exception cannot expand to another room or intrude intoSV1',()=>{
 const rows=[26,27,28,29].map(floor=>({floor,room:String(floor)+'06',newRect:[67.15,-17.7,68.8,-13.6],professionalApproval:false}));
 assert.equal(passed(auditWetZoneScope({wetZoneReplans:rows})),true);
 const extra=structuredClone(rows);extra[0].room='2605';assert.equal(passed(auditWetZoneScope({wetZoneReplans:extra})),false);
 const clash=structuredClone(rows);clash[0].newRect[2]=69.1;assert.equal(passed(auditWetZoneScope({wetZoneReplans:clash})),false);
});

test('A null serialized transform cannot masquerade as a finite composed world matrix',()=>{
 const base=resourceFixture();base.j.nodes[0].matrix=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];assert.equal(passed(auditRawTransforms(base.j)),true);
 base.j.nodes[0].matrix[0]=null;assert.equal(passed(auditRawTransforms(base.j)),false);
});

test('Current furniture labels follow relocation exactly once across repeated viewer builds',()=>{
 const p={id:'a2f20',floor:20,elevation:75,items:[{id:'CTO_DESK',rect:[75.2,-16,78.3,-13]}],labels:[{cn:'技术主管办公室',at:[72,77,-14.4]}]};
 const s={relocations:[{floor:20,moves:[{assetId:'CTO_DESK',delta:[5,0,0]}]}]};
 annotateP0(p,s);annotateP0(p,s);assert.equal(p.labels[0].at[0],77);assert.ok(p.focusViews.FOCUS.target[0]>75);
});

test('Bridge plan symbols leave both 2.64m fire openings and distinguish joints from sliding bearings',async()=>{
 const source=await fs.readFile(new URL('../源文件/draw-r826.mjs',import.meta.url),'utf8'),start=source.indexOf('for(const floor of[22,25]){'),end=source.indexOf("let s='<text x=\"40\" y=\"44\" font-size=\"25\">R8.2.6 / P0井道");
 assert.ok(start>=0&&end>start,'Isolate the actual bridge drawing block without running the drawing pipeline');
 const outputs=new Map(),AsyncFunction=Object.getPrototypeOf(async function(){}).constructor;
 await new AsyncFunction('bridges','save',source.slice(start,end))({bridges:[22,25].map(floor=>({floor,elevation:floor===22?82.8:94.5,fireSeparations:[{end:'A1',x:16.3,grossOpeningWidth:2.64},{end:'A2',x:45.7,grossOpeningWidth:2.64}]}))},async(name,svg)=>outputs.set(name,svg));
 assert.equal(outputs.size,2);
 for(const svg of outputs.values()){
  const openings=[...svg.matchAll(/data-role="fire-separation"[^>]*data-opening-width="2\.64"[^>]*d="([^"]+)"/g)];assert.equal(openings.length,2);
  for(const [,path]of openings){const n=path.match(/-?\d+(?:\.\d+)?/g).map(Number);assert.ok(Math.abs((n[5]-n[3])/35-2.64)<1e-8,'Actual red partition path leaves a 2.64m opening');assert.ok(n[3]<378&&n[5]>462,'The 2.4m net circulation band remains entirely inside the opening');}
  assert.equal((svg.match(/data-role="expansion-joint"/g)||[]).length,2);assert.equal((svg.match(/data-role="sliding-bearing-symbol"/g)||[]).length,2);
  assert.ok(svg.includes('stroke-dasharray="4 4"')&&svg.includes('不按比例')&&svg.includes('桥廊不计为必要疏散出口'));
 }
});

test('R826 first-frame guard always schedules and waits only for unfinished R826 initialization',()=>{
 const source='function sn(b){requestAnimationFrame(sn);update(b),render();}',guarded=guardR826FirstFrame(source);
 for(const [label,window,dataset,expected]of[
  ['unfinished R826',{R826_DATA:{}},{},['schedule']],
  ['explicitly pending R826',{R826_DATA:{}},{r7Ready:'false'},['schedule']],
  ['ready R826',{R826_DATA:{}},{r7Ready:'true'},['schedule','update:123','render']],
  ['failed initialization',{R826_DATA:{}},{r7Error:'diagnostic error'},['schedule','update:123','render']],
  ['older viewer',{}, {},['schedule','update:123','render']]
 ]){
  const calls=[],document={body:{dataset}},before=structuredClone(dataset);
  new Function('window','document','requestAnimationFrame','update','render',guarded+'sn(123);')(window,document,()=>calls.push('schedule'),v=>calls.push('update:'+v),()=>calls.push('render'));
  assert.deepEqual(calls,expected,label);assert.deepEqual(dataset,before,'The guard never changes any readiness/error state');
 }
 assert.equal(guardR826FirstFrame(guarded),guarded,'Repeated viewer builds are idempotent');
 assert.equal((guarded.match(/R826_FIRST_FRAME_READINESS/g)||[]).length,1);
});

test('R826 first-frame guard preserves unrelated handlers and fails closed on changed bundle anchors',async()=>{
 const other='function sn(){stopXR();}',comma='function sn(){requestAnimationFrame(sn),update(),render();}',guarded=guardR826FirstFrame(other+comma);
 assert.ok(guarded.startsWith(other),'The Three.js sn handler remains unchanged');
 const calls=[];new Function('window','document','requestAnimationFrame','update','render',guarded+'sn();')({R826_DATA:{}},{body:{dataset:{r7Ready:'true'}}},()=>calls.push('schedule'),()=>calls.push('update'),()=>calls.push('render'));
 assert.deepEqual(calls,['schedule','update','render'],'Comma-prefix bundles retain their ready-state execution');
 assert.throws(()=>guardR826FirstFrame(other),/exactly once; found 0/);
 assert.throws(()=>guardR826FirstFrame(comma+comma),/exactly once; found 2/);
 assert.throws(()=>guardR826FirstFrame(comma+'/*R826_FIRST_FRAME_READINESS*/'),/duplicated or misplaced/);
 const real=await fs.readFile(new URL('../发布/app.js',import.meta.url),'utf8'),patched=guardR826FirstFrame(real);
 assert.equal(guardR826FirstFrame(patched),patched,'The current tracked main-loop shape is recognized without writing an artifact');
});
