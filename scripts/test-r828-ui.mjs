import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import * as T from 'three';
import {guardR828FirstFrame,downgradeR828FirstFrame} from '../源文件/r828-render-readiness.mjs';
import {interiorSummary,applyR828Lighting} from '../源文件/r828-interior-display.mjs';
import {specialViewerHTML} from '../源文件/r828-viewer-shell.mjs';

test('R828 readiness waits for real initialization and consults the real drawing controller',()=>{
 const source=guardR828FirstFrame('function sn(){requestAnimationFrame(sn),draw()}');
 let admit=false;
 const c={window:{R826_DATA:null,R827_DATA:null,R828_DATA:{version:'R8.2.8'},HAIXU_R828_UI:{renderCadence:{shouldRender:()=>admit}}},document:{body:{dataset:{}}},scheduled:0,drawn:0};
 c.requestAnimationFrame=()=>c.scheduled++;c.draw=()=>c.drawn++;
 vm.runInNewContext(source+';sn()',c);assert.equal(c.drawn,0);assert.equal(c.scheduled,1);
 c.document.body.dataset.r7Ready='true';vm.runInNewContext('sn()',c);assert.equal(c.drawn,0);
 admit=true;vm.runInNewContext('sn()',c);assert.equal(c.drawn,1);
 assert.equal(guardR828FirstFrame(source),source);
});

test('Repeated R828 builds preserve one strictly validated predecessor and cadence guard',()=>{
 const current=guardR828FirstFrame('function sn(){requestAnimationFrame(sn),draw()}');
 assert.equal(guardR828FirstFrame(downgradeR828FirstFrame(current)),current);
 assert.equal(current.split('/*R828_RENDER_CADENCE*/').length,2);
 for(const broken of [current+current,current.replace('shouldRender()','bypass()'),current.replace('window.R828_DATA','window.OTHER_DATA')])assert.throws(()=>guardR828FirstFrame(broken));
 assert.throws(()=>guardR828FirstFrame('function other(){draw()}'));
});

test('Only recorded current interior changes count as this version updates',()=>{
 const old=interiorSummary({newFeatures:[{id:'AMENITY_0'},{id:'AMENITY_1'}],lightPoints:[[1,2,3,3500]]});
 assert.equal(old.updated,false);assert.match(old.text,/未修改/);
 const current=interiorSummary({interiorUpdates:[{id:'R828_A'},{id:'R828_B'}],interiorLighting:[{id:'R828_L'}]});
 assert.equal(current.updates.length,2);assert.equal(current.lights.length,1);assert.equal(current.updated,true);
});

test('New luminaires switch independently without changing ceilings or furniture',()=>{
 const previous=globalThis.document;globalThis.document={querySelector:()=>null};
 try{
  const model=new T.Group(),ceiling=new T.Group(),furniture=new T.Group(),lights=new T.Group();
  ceiling.visible=false;lights.userData={r828:true,role:'interiorLighting',category:'lighting'};model.add(ceiling,furniture,lights);
  const api={models:{floor:model},state:{lighting:false,ceiling:false}};
  applyR828Lighting({api});assert.equal(lights.visible,false);assert.equal(ceiling.visible,false);assert.equal(furniture.visible,true);
  api.state.lighting=true;applyR828Lighting({api});assert.equal(lights.visible,true);assert.equal(ceiling.visible,false);assert.equal(furniture.visible,true);
 }finally{if(previous===undefined)delete globalThis.document;else globalThis.document=previous;}
});

test('Specialist offers canonical floor choices and a separate default lighting control',()=>{
 const html=specialViewerHTML({data:{plans:[{id:'a1f7',viewId:'client7',tower:'A1',floor:7,name:['客户业务 & 协作','']},{id:'a2f7',tower:'A2',floor:7,name:['算法研究','']}],assets:{a1f7:'/a.glb',client7:'/a.glb',a2f7:'/b.glb'}},css:''});
 assert.equal((html.match(/<option /g)||[]).length,3);
 assert.match(html,/value="a1f7"/);assert.doesNotMatch(html,/value="client7"/);
 assert.match(html,/data-layer="lighting" checked/);assert.match(html,/data-layer="ceiling"/);
 assert.match(html,/客户业务 &amp; 协作/);assert.match(html,/r828InteriorUpdates/);
 assert.match(html,/待结构\/消防\/电梯专业确认/);assert.match(html,/不计为必要疏散出口/);
});

test('Published current data preserves R828 interiors, withdrawn shaft and uncovered floors across model updates',()=>{
 const root=new URL('../',import.meta.url),c={window:{}};
 vm.runInNewContext(fs.readFileSync(new URL('发布/data.js',root),'utf8'),c,{timeout:10000});
 const w=c.window,key=w.R8214_DATA?'R8214':w.R8213_DATA?'R8213':w.R8212_DATA?'R8212':w.R8211_DATA?'R8211':'R828',b=JSON.parse(fs.readFileSync(new URL('数据/'+key+'/build.json',root),'utf8'));
 assert.equal(w.R828_DATA.version,{R8214:'R8.2.14',R8213:'R8.2.13',R8212:'R8.2.12',R8211:'R8.2.11',R828:'R8.2.8'}[key]);if(w.R8213_DATA)assert.equal(w.R828_DATA,w.R8213_DATA);if(w.R8212_DATA)assert.equal(w.R828_DATA,w.R8212_DATA);if(w.R8211_DATA)assert.equal(w.R828_DATA,w.R8211_DATA);assert.equal(w.R827_DATA,null);assert.equal(w.R826_DATA,null);
 assert.equal(w.ASSETS['whole.glb'],b.whole);assert.equal(w.R82_DATA.shafts.candidates.length,0);assert.equal(w.R82_DATA.shafts.floors.length,0);
 assert.equal(w.R828_DATA.plans.filter(p=>p.interiorUpdates?.length).length,32);
 assert.ok(w.R828_DATA.plans.every(p=>p.p0.shaftStatus==='WITHDRAWN'&&!p.p0.landing&&!p.focusViews?.SV1));
 assert.deepEqual(Array.from(w.R828_DATA.uncoveredFloors),[22,23,24]);
 assert.ok(w.R828_DATA.plans.every(p=>w.R828_DATA.assets[p.id]));
 assert.ok(w.CAMPUS_SPECIAL.some(p=>p.url.includes('R8.2.8')));
 assert.ok(!w.CAMPUS_SPECIAL.some(p=>/R8\.2\.[67]/.test(p.url)));
 const archived={window:{}};vm.runInNewContext(fs.readFileSync(new URL('发布/special/r828-special-data.js',root),'utf8'),archived);
 const old=JSON.parse(fs.readFileSync(new URL('数据/R828/build.json',root),'utf8'));assert.equal(archived.window.R828_DATA.version,'R8.2.8');assert.equal(archived.window.R828_DATA.assets.a2f7,old.assetUpdates.a2f7);
 if(w.R8213_DATA){
  const prior={window:{}};vm.runInNewContext(fs.readFileSync(new URL('发布/special/r8212-special-data.js',root),'utf8'),prior);
  const source=JSON.parse(fs.readFileSync(new URL('数据/R8212/build.json',root),'utf8'));
  assert.equal(prior.window.R8212_DATA.version,'R8.2.12');assert.equal(prior.window.R8212_DATA.whole,source.whole);assert.equal(prior.window.R8212_DATA.assets.a2f20,source.assetUpdates.a2f20);
  assert.equal(prior.window.R8212_DATA.executiveStudy.addedComponents.length,17);assert.equal(prior.window.R8212_DATA.executiveStudy.moves.length,3);
  assert.equal(w.R8213_DATA.whole,b.whole);assert.notEqual(b.whole,source.whole);assert.equal(JSON.stringify(w.R8213_DATA.executiveStudy),JSON.stringify(prior.window.R8212_DATA.executiveStudy));
  const art=JSON.parse(fs.readFileSync(new URL('数据/R8213/art-study.json',root),'utf8'));assert.equal(JSON.stringify(w.R8213_DATA.artStudy),JSON.stringify(art));assert.equal(art.addedComponents.length,11);assert.equal(new Set(art.addedComponents.map(a=>a.id)).size,11);assert.ok(w.CAMPUS_SPECIAL.some(p=>p.url.includes('R8.2.13')));assert.ok(w.CAMPUS_SPECIAL.some(p=>p.url.includes('R8.2.12')));
 }
 if(w.R8212_DATA){
  const prior={window:{}};vm.runInNewContext(fs.readFileSync(new URL('发布/special/r8211-special-data.js',root),'utf8'),prior);
  const source=JSON.parse(fs.readFileSync(new URL('数据/R8211/build.json',root),'utf8'));
  assert.equal(prior.window.R8211_DATA.version,'R8.2.11');assert.equal(prior.window.R8211_DATA.whole,source.whole);assert.equal(prior.window.R8211_DATA.assets.a2f20,source.assetUpdates.a2f20);
  assert.equal(w.R8212_DATA.plans.find(p=>p.id==='a2f20').executiveUpgrade.fixedWorkstations,10);assert.equal(w.R8212_DATA.whole,b.whole);assert.notEqual(b.whole,source.whole);
 }
});
