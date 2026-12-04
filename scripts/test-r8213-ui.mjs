import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import * as T from 'three';
import {artItems,artFocus,artRoomFocus,artSightlines,artForegroundPartitions} from '../源文件/r8213-ui.mjs';
const plan=JSON.parse(await fs.readFile(new URL('../数据/R8212/plans.json',import.meta.url),'utf8')).find(p=>p.id==='a2f20');
const item={id:'RELIEF',zone:'PROJECT',role:'parametric-relief',rootName:'Relief frame',titleCN:'参数潮汐',bounds:[54.1,76,-15.5,54.2,77.2,-14],mount:{normal:[1,0,0]}},study={addedComponents:[item]};
test('Artwork cameras face the installed artwork and keep full metre bounds on desktop and mobile',()=>{
 for(const normal of [[1,0,0],[0,0,-1],[0,0,1]])for(const aspect of [1.6,720/480,390/844]){const record={...item,mount:{normal}},v=artFocus(record,{aspect,fov:48}),camera=new T.PerspectiveCamera(48,aspect,.05,1000);camera.position.fromArray(v.position);camera.lookAt(new T.Vector3(...v.target));camera.updateMatrixWorld(true);assert.ok(camera.position.clone().sub(new T.Vector3(...v.target)).dot(new T.Vector3(...normal))>0);for(const x of [item.bounds[0],item.bounds[3]])for(const y of [item.bounds[1],item.bounds[4]])for(const z of [item.bounds[2],item.bounds[5]]){const p=new T.Vector3(x,y,z).project(camera);assert.ok(Math.abs(p.x)<1&&Math.abs(p.y)<1&&Math.abs(p.z)<1);}}
 assert.throws(()=>artFocus({...item,bounds:[0,0,0,0,0,0]}));assert.throws(()=>artFocus({...item,mount:{normal:[0,0,0]}}));assert.throws(()=>artFocus(item,{aspect:0}));
});
test('R8213 room cameras fit the actual retained room and choose its artwork face',()=>{
 for(const area of ['ALL','CEO','CTO','DIRECTOR_0','DIRECTOR_5','STRATEGY','BOARD'])for(const aspect of [1.6,390/844]){const view=artRoomFocus(plan,study,area,{aspect}),camera=new T.PerspectiveCamera(48,aspect,.05,1000);camera.position.fromArray(view.position);camera.lookAt(new T.Vector3(...view.target));camera.updateMatrixWorld(true);for(const x of [view.region.min[0],view.region.max[0]])for(const y of [view.region.min[1],view.region.max[1]])for(const z of [view.region.min[2],view.region.max[2]]){const v=new T.Vector3(x,y,z).project(camera);assert.ok(Math.abs(v.x)<1&&Math.abs(v.y)<1&&Math.abs(v.z)<1);}}
 assert.equal(artItems(study,['PROJECT']).length,1);assert.equal(artItems(study,['FOCUS']).length,0);assert.throws(()=>artItems({}));
});
test('Art proof rejects hidden artwork and core obstruction; only foreground executive partition leaves may hide',()=>{
 const model=new T.Group(),feature=new T.Group();feature.name=item.rootName;model.add(feature);const mesh=new T.Mesh(new T.BoxGeometry(.1,1.2,1.5),new T.MeshBasicMaterial());mesh.position.set(54.15,76.6,-14.75);feature.add(mesh);model.updateMatrixWorld(true);const view=artFocus(item),camera=new T.PerspectiveCamera(48,1.6,.05,1000);camera.position.fromArray(view.position);camera.lookAt(new T.Vector3(...view.target));camera.updateMatrixWorld(true);assert.equal(artSightlines(model,camera,study)[0].visible,true);
 const partition=new T.Group();partition.userData={r824:true,zoneId:'MULTI',category:'walls'};model.add(partition);const wall=new T.Mesh(new T.BoxGeometry(.1,4,4),new T.MeshBasicMaterial());wall.position.set(54.7,76.6,-14.75);partition.add(wall);model.updateMatrixWorld(true);assert.equal(artSightlines(model,camera,study)[0].visible,false);assert.deepEqual(artForegroundPartitions(model,camera,[item]),[wall]);assert.equal(artSightlines(model,camera,study)[0].visible,true);wall.visible=true;partition.userData.r824=false;assert.deepEqual(artForegroundPartitions(model,camera,[item]),[]);assert.equal(artSightlines(model,camera,study)[0].visible,false);wall.visible=false;feature.visible=false;assert.equal(artSightlines(model,camera,study)[0].visible,false);
});
test('All thirteen archived web specialist files stay byte-for-byte at their accepted releases',async()=>{
 const hashes={
 'r828-special.js':'4fb843931701d272fb0d87778dc15138c7ff168ddfc09663aba29452c9d26a57','r828-special-data.js':'3fc6fb785f7614dd449cf8e91c112f7b65357b0409f44f7d5011c34ff4b568d3','海序_R8.2.8_办公室内环境_专项查看器.html':'b079a10bba3dd9d89c6a78cddb6ee4ded13d3098946ce2a593fee974eb400b22',
 'r829-special.js':'65e346e87e96dbebda00114035cf968bd94c1dd4330cbfd5d64a458625ef7f81','r829-special-data.js':'ee43cf5f88cd96144f1ebf74b8fe54e7990c67ce93be6b4bb0a66859a5ff7d90','海序_R8.2.9_流畅查看_专项查看器.html':'2db2596bbfb1efaf0a45f4b99fbf625975589cb252e89b7b50df310d1cb3cff4','海序_R8.2.10_整栋流畅查看_专项查看器.html':'f379ea76237aeb094d5a90489049adf027070808b20ae32da856c54208fc5807',
 'r8211-special.js':'fb7cefa22dacd93314de0f5a3ca02e2a9262516ffa3342b712d1b3972d2bd241','r8211-special-data.js':'951c6e94c1f0b8547974de8fe35c05d9287c54d7a8a52e4ee08b5200002f3ec5','海序_R8.2.11_A2公共卫生间_专项查看器.html':'301ce2a167b5c7b7898ab2ec01ce3fdfd5edb8474fcddd53c07affae5c6f1a80',
 'r8212-special.js':'4d96ad0e744263d37613e021115880e895ae2b1cb0922672b587c65d555713d4','r8212-special-data.js':'caaf046f1a8e1f6a66ee1bad74b92ed58065b09176bb083447e4343487980aeb','海序_R8.2.12_20F高管办公室优化_专项查看器.html':'f9599703d15c28b5c8a13d7bd8777a70fda87339fc5ad6bd6289d1963a1bdc43'};
 for(const [name,sha] of Object.entries(hashes)){const bytes=await fs.readFile(new URL('../发布/special/'+name,import.meta.url));assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),sha,name);}
});
