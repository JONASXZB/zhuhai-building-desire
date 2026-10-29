import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {createR83FacadeAccent} from '../源文件/r83-facade.mjs';

function fixture(){
 const scene=new T.Scene(),model=new T.Group(),fins=new T.Group(),sails=new T.Group();fins.name='Vertical_facade_fins';sails.name='A2_FUTURE_FACADE_RIBBONS';
 const material=new T.MeshStandardMaterial();
 for(const z of[-16,16])for(const x of[-12.8,-6.4,6.4,12.8]){const o=new T.Mesh(new T.BoxGeometry(.2,98,.2),material);o.name='Vertical_aluminium_fin';o.position.set(x,49,z);fins.add(o);}
 for(const z of[-19,19])for(const y of[12,36,60]){const o=new T.Mesh(new T.BoxGeometry(38,24,.2),material);o.name=z<0?'North silver sail':'South silver sail';o.position.set(64,y,z);sails.add(o);}
 model.add(fins,sails);scene.add(model);return {scene,model,fins,sails};
}
test('R8.3 facade layer derives fixtures from real source features without mutating them',()=>{
 const {scene,model,fins,sails}=fixture(),original=model.children.slice(),finsChildren=fins.children.slice(),sailsChildren=sails.children.slice(),r=createR83FacadeAccent({model,scene});
 assert.equal(r.stats.a1,8);assert.equal(r.stats.a2,12);assert.equal(r.stats.fixtures,20);assert.deepEqual(model.children,original);assert.deepEqual(fins.children,finsChildren);assert.deepEqual(sails.children,sailsChildren);assert.equal(r.stats.sourceGeometryModified,false);assert.equal(r.stats.professionalApproval,false);
 assert.equal(r.stats.daytimeCandidates,20);assert.ok(r.stats.daytimeRecords.every(v=>v.status==='VISUAL_CANDIDATE'&&v.fixing==='UNASSESSED'&&v.points.length===5));
 assert.equal(r.group.parent,scene);assert.ok(r.stats.records.every(v=>v.length>0&&v.position.every(Number.isFinite)));r.dispose();assert.equal(r.group.parent,null);assert.deepEqual(model.children,original);
});
test('Night appearance and view visibility are reversible across towers and floors',()=>{
 const {scene,model}=fixture(),r=createR83FacadeAccent({model,scene});assert.equal(r.mode,'day');
 r.setMode('night');assert.equal(r.mode,'night');assert.ok(r.group.children[0].children[0].material.emissiveIntensity>1);r.setMode('day');assert.ok(r.group.children[0].children[0].material.emissiveIntensity<.3);
 const dayA1=r.group.getObjectByName('R83_A1_DAYTIME_SECOND_SKIN');assert.equal(dayA1.visible,true);
 r.setDaytimeEnabled(false);assert.equal(dayA1.visible,false);r.setDaytimeEnabled(true);assert.equal(dayA1.visible,true);
 r.setMode('night');assert.equal(dayA1.visible,false);r.setMode('day');assert.equal(dayA1.visible,true);
 r.setView('a1whole');assert.equal(r.group.visible,true);assert.equal(r.group.children[0].visible,true);assert.equal(r.group.children[1].visible,false);r.setView('a2whole');assert.equal(r.group.children[0].visible,false);assert.equal(r.group.children[1].visible,true);r.setView('a2f4');assert.equal(r.group.visible,false);r.setView('whole');assert.ok(r.group.visible&&r.group.children.every(o=>o.visible));assert.throws(()=>r.setMode('invalid'));r.dispose();r.dispose();
});
test('Missing source facade fails rather than fabricating a tower',()=>{const scene=new T.Scene(),model=new T.Group();assert.throws(()=>createR83FacadeAccent({model,scene}),/actual A1 fins and A2 sail/);});
