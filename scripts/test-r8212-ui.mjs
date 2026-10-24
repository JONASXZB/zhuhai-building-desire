import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import * as T from 'three';
import {EXECUTIVE_AREAS,executiveRegion,executiveFocus,executiveSightlines} from '../源文件/r8212-ui.mjs';
const plans=JSON.parse(await fs.readFile(new URL('../数据/R8211/plans.json',import.meta.url),'utf8')),plan=plans.find(p=>p.id==='a2f20');
test('Executive near views use the actual eight offices and both meeting rooms',()=>{
 assert.equal(Object.keys(EXECUTIVE_AREAS).length,11);for(const key of Object.keys(EXECUTIVE_AREAS)){const r=executiveRegion(plan,key);assert.ok(r.max.every((v,i)=>v>r.min[i]));}
 assert.deepEqual(executiveRegion(plan,'CEO').min,[54,plan.elevation,-18]);assert.deepEqual(executiveRegion(plan,'CTO').max,[74,plan.elevation+2.75,-10]);
 assert.throws(()=>executiveRegion({...plan,id:'a2f19'},'CEO'));assert.throws(()=>executiveRegion({...plan,zones:[]},'CEO'));assert.throws(()=>executiveRegion(plan,'UNKNOWN'));
});
test('Executive cameras fit all real room corners on desktop and mobile',()=>{
 for(const aspect of [1.6,720/480,390/844])for(const area of Object.keys(EXECUTIVE_AREAS)){
  const view=executiveFocus(plan,area,{aspect,fov:48}),camera=new T.PerspectiveCamera(48,aspect,.05,1000);camera.position.fromArray(view.position);camera.lookAt(new T.Vector3().fromArray(view.target));camera.updateMatrixWorld(true);
  const r=view.region;for(const x of [r.min[0],r.max[0]])for(const y of [r.min[1],r.max[1]])for(const z of [r.min[2],r.max[2]]){const v=new T.Vector3(x,y,z).project(camera);assert.ok(Math.abs(v.x)<1&&Math.abs(v.y)<1&&Math.abs(v.z)<1,area+' '+aspect+' '+v.toArray());}
 }
 for(const options of [{aspect:0},{fov:180},{fov:NaN}])assert.throws(()=>executiveFocus(plan,'CEO',options));
});
test('Current viewer keeps WC close-ups and both resize priorities',async()=>{
 const root=new URL('../',import.meta.url),read=p=>fs.readFile(new URL(p,root),'utf8'),main=await read('源文件/r827-ui.mjs'),special=await read('源文件/r829-special-viewer.mjs');
 for(const [text,suffix]of [[main,'UI'],[special,'SPECIAL']])assert.ok(text.includes('HAIXU_R8212_'+suffix+'?.resizeFocus()&&!window.HAIXU_R8211_'+suffix+'?.resizeFocus()'));
 const ui=await read('源文件/r8212-ui.mjs');assert.match(ui,/api\.controls\.target\.distanceTo/);assert.match(ui,/待结构\/消防\/电梯专业确认/);
});

test('Executive feature proof rejects hidden or wall-occluded furniture',()=>{
 const model=new T.Group(),feature=new T.Group();feature.userData={r8212:true,role:'executive-monitor'};model.add(feature);const mesh=new T.Mesh(new T.BoxGeometry(.8,.5,.2),new T.MeshBasicMaterial());mesh.position.set(58,plan.elevation+1.2,-14);feature.add(mesh);model.updateMatrixWorld(true);
 const view=executiveFocus(plan,'CEO'),camera=new T.PerspectiveCamera(48,1.6,.05,1000);camera.position.fromArray(view.position);camera.lookAt(new T.Vector3().fromArray(view.target));camera.updateMatrixWorld(true);
 assert.equal(executiveSightlines(model,camera,plan,'CEO')[0].visible,true);const roof=new T.Mesh(new T.BoxGeometry(10,.1,10),new T.MeshBasicMaterial());roof.position.set(58,plan.elevation+3,-14);model.add(roof);model.updateMatrixWorld(true);assert.equal(executiveSightlines(model,camera,plan,'CEO')[0].visible,false);roof.visible=false;feature.visible=false;assert.deepEqual(executiveSightlines(model,camera,plan,'CEO'),[]);
});
