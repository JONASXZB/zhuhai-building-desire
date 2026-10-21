import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {TOILET_ROOMS,toiletFocus,toiletFloorRows,availableToiletRooms,setToiletDoors,toiletSightlines} from '../源文件/r8211-ui.mjs';
test('Toilet focus follows real floor elevation and rejects unknown rooms',()=>{
 const low=toiletFocus({elevation:-8},'A'),high=toiletFocus({elevation:108},'A');
 assert.equal(high.target[1]-low.target[1],116);assert.equal(high.position[1]-low.position[1],116);assert.deepEqual(high.target.filter((_,i)=>i!==1),low.target.filter((_,i)=>i!==1));
 for(const room of ['ALL','M','F','A'])assert.ok(toiletFocus({elevation:0},room).position.every(Number.isFinite));
 assert.throws(()=>toiletFocus({elevation:0},'SV1'));assert.throws(()=>toiletFocus({},'A'));
});
test('All room corners fit desktop and narrow mobile close-ups at every elevation',()=>{
 for(const aspect of [1440/900,390/844])for(const elevation of [-8,0,108])for(const room of ['ALL','M','F','A']){
  const view=toiletFocus({elevation},room,{aspect,fov:48}),camera=new T.PerspectiveCamera(48,aspect,.05,1000);camera.position.fromArray(view.position);camera.lookAt(new T.Vector3().fromArray(view.target));camera.updateMatrixWorld(true);
  for(const x of [-TOILET_ROOMS[room].width/2,TOILET_ROOMS[room].width/2])for(const y of [-.05,2.75])for(const z of [-1.175,1.575]){const point=new T.Vector3(TOILET_ROOMS[room].x+x,elevation+y,z).project(camera);assert.ok(Math.abs(point.x)<1&&Math.abs(point.y)<1&&Math.abs(point.z)<1,`${room} aspect ${aspect} corner ${point.toArray()}`);}
 }
 assert.throws(()=>toiletFocus({elevation:0},'ALL',{aspect:0}));assert.throws(()=>toiletFocus({elevation:0},'ALL',{fov:NaN}));
});
test('Covered public WC choices omit A1 and missing 22 through 24 floor plans',()=>{
 const rows=toiletFloorRows({toiletStudy:{updatedFloors:[{id:'a1f7',tower:'A1',floor:7},...[-2,-1,1,21,22,23,24,25,26,30].map(floor=>({id:'a2'+floor,tower:'A2',floor}))]}});
 assert.deepEqual(rows.map(p=>p.floor),[-2,-1,1,21,25,26,30]);assert.deepEqual(toiletFloorRows({}),[]);
});
test('Independent accessible toilet is offered only on the actual 1F update',()=>{
 assert.deepEqual(availableToiletRooms({floor:1,publicToilets:{rooms:['M','F','A']}}),['ALL','M','F','A']);
 assert.deepEqual(availableToiletRooms({floor:1,publicToilets:{rooms:[{id:'M'},{id:'F'},{id:'A'}]}}),['ALL','M','F','A']);
 for(const floor of [-2,2,7,21,25,26,30])assert.deepEqual(availableToiletRooms({floor,publicToilets:{rooms:['M','F']}}),['ALL','M','F']);
 assert.deepEqual(availableToiletRooms({floor:1,publicToilets:{rooms:['M','F']}}),['ALL','M','F']);
 assert.deepEqual(availableToiletRooms({floor:1}),['ALL','M','F']);
});
test('Fixture sightline check rejects opaque wall occlusion and hidden fixtures',()=>{
 const model=new T.Group(),fixture=new T.Mesh(new T.BoxGeometry(.6,1,.7),new T.MeshBasicMaterial());fixture.position.y=.5;fixture.userData={r8211:true,fixtureId:'WC',room:'A',role:'toilet'};model.add(fixture);
 const wall=new T.Mesh(new T.BoxGeometry(3,3,.2),new T.MeshBasicMaterial());wall.position.set(0,2.25,2);model.add(wall);model.updateMatrixWorld(true);
 const camera=new T.PerspectiveCamera(48,1,.05,100);camera.position.set(0,4,4);camera.lookAt(0,.5,0);camera.updateMatrixWorld(true);
 assert.equal(toiletSightlines(model,camera,'A')[0].visible,false);wall.visible=false;assert.equal(toiletSightlines(model,camera,'A')[0].visible,true);
 fixture.visible=false;assert.equal(toiletSightlines(model,camera,'A')[0].visible,false);assert.deepEqual(toiletSightlines(model,camera,'F'),[]);
});
test('Fixture sightlines sample real open-rim surfaces rather than their empty centres',()=>{
 const model=new T.Group(),rim=new T.Mesh(new T.TorusGeometry(.3,.045,6,24),new T.MeshBasicMaterial());rim.name='accessible_toilet_rim';rim.rotation.x=-Math.PI/2;rim.position.y=.45;rim.userData={r8211:true,fixtureId:'A_WC',room:'A',role:'toilet'};model.add(rim);model.updateMatrixWorld(true);
 const camera=new T.PerspectiveCamera(48,1,.05,100);camera.position.set(0,4,.05);camera.lookAt(0,.45,0);camera.updateMatrixWorld(true);assert.equal(toiletSightlines(model,camera,'A')[0].visible,true);
 const cover=new T.Mesh(new T.BoxGeometry(2,.1,2),new T.MeshBasicMaterial());cover.position.y=2;model.add(cover);model.updateMatrixWorld(true);assert.equal(toiletSightlines(model,camera,'A')[0].visible,false);
});
test('New door controls move only tagged WC doors and update frozen specialist descendants',()=>{
 const model=new T.Group(),floor=new T.Group();floor.position.set(0,42,0);model.add(floor);
 const slider=new T.Group();slider.userData={r8211:true,wcDoor:true,liftDoor:{closedX:65.7,openX:65.2}};slider.position.set(65.7,1,-1.02);floor.add(slider);
 const leaf=new T.Mesh(new T.BoxGeometry(.5,2,.03));leaf.position.y=1;slider.add(leaf);
 const pivot=new T.Group();pivot.userData={r8211:true,wcDoor:true,door:{closed:0,open:Math.PI/2}};floor.add(pivot);
 const old=new T.Group();old.userData={liftDoor:{closedX:2,openX:3}};old.position.x=2;floor.add(old);
 model.updateMatrixWorld(true);model.traverse(o=>{o.matrixAutoUpdate=false;o.matrixWorldAutoUpdate=false;});
 assert.equal(setToiletDoors(model,true),2);assert.equal(slider.position.x,65.2);assert.equal(pivot.rotation.y,Math.PI/2);assert.equal(old.position.x,2);
 assert.equal(leaf.matrixWorld.elements[12],65.2);assert.equal(leaf.matrixWorld.elements[13],44);
 setToiletDoors(model,false);assert.equal(leaf.matrixWorld.elements[12],65.7);assert.equal(pivot.rotation.y,0);assert.equal(old.position.x,2);
});
