import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
(async()=>{
 const d=window.R826_DATA,root=document.querySelector('#canvas'),scene=new T.Scene(),camera=new T.PerspectiveCamera(48,1,.05,1200),renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true}),models={};
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setClearColor('#e6ebe7');renderer.outputColorSpace=T.SRGBColorSpace;root.append(renderer.domElement);
 const controls=new OrbitControls(camera,renderer.domElement);scene.add(new T.HemisphereLight('#fff6e7','#899fac',2),new T.AmbientLight('#dfe8f6',.55));const sun=new T.DirectionalLight('#fff5e4',2.3);sun.position.set(0,160,80);scene.add(sun);
 const requested=location.hash.slice(1),state={id:d.assets[requested]?requested:'p0overview',glass:true,ceiling:false,routes:true,mep:true,core:true,walls:true,furniture:true};
 function apply(){for(const[id,g]of Object.entries(models)){g.visible=id===state.id;g.traverse(o=>{for(let a=o;a;a=a.parent)if(a.userData.category){const c=a.userData.category;if(c in state)o.visible=state[c];break;}});}}
 function fit(){const b=new T.Box3().setFromObject(models[state.id]),c=b.getCenter(new T.Vector3()),s=b.getSize(new T.Vector3()),dist=Math.max(s.x/camera.aspect,s.z,s.y)*1.65;controls.target.copy(c);camera.position.copy(c).addScaledVector(new T.Vector3(-.8,.7,1).normalize(),dist);camera.lookAt(c);controls.update();}
 async function select(id){state.id=id;document.body.dataset.ready='false';if(!models[id]){models[id]=(await new GLTFLoader().loadAsync(d.assets[id])).scene;scene.add(models[id]);}apply();fit();document.querySelector('#floor').value=id;const p=d.plans.find(p=>p.id===id);document.querySelector('#info').textContent=id.startsWith('link')?'桥廊方案A · '+id.slice(4)+'F · 2.4m通行带 · 两端滑动支座':p?(p.name?.[0]||p.id)+' · '+p.elevation.toFixed(2)+'m · '+(p.p0?.status==='UNASSESSED'?'井道冲突及净空未覆盖':'SV1移位与厅门概念'):'P0几何专项总览 · SV1井道 / 22F与25F桥廊方案A';document.querySelector('#drawing').href=p?.drawingUrl||'/drawings/R826/'+(id==='p0overview'?'p0-overview':id)+'.svg';history.replaceState(null,'','#'+id);document.body.dataset.floor=id;document.body.dataset.ready='true';document.body.dataset.r826Ready='true';}
 document.querySelector('#floor').onchange=e=>select(e.target.value).catch(fail);
 document.querySelectorAll('[data-layer]').forEach(e=>e.onchange=()=>{state[e.dataset.layer]=e.checked;apply();});
 document.querySelector('#persp').onclick=fit;document.querySelector('#top').onclick=()=>{fit();const c=controls.target.clone(),dist=c.distanceTo(camera.position);camera.position.copy(c).add(new T.Vector3(0,dist,.001));camera.lookAt(c);controls.update();};
 document.querySelector('#focus').onclick=()=>{const p=d.plans.find(p=>p.id===state.id);if(p&&!state.id.startsWith('link')){const north=p.p0?.landing?.door?.face==='NORTH';controls.target.set(70.5,p.elevation+1.5,north?-16:-14.5);camera.position.set(76,p.elevation+8,north?-21:-9);}else if(state.id==='p0overview'){fit();}else{const level=state.id==='link25'?94.5:82.8;controls.target.set(31,level,-5);camera.position.set(31,level+8,12);}camera.lookAt(controls.target);controls.update();document.body.dataset.focus='P0';};
 new ResizeObserver(()=>{const b=root.getBoundingClientRect();renderer.setSize(b.width,b.height);camera.aspect=b.width/b.height;camera.updateProjectionMatrix();}).observe(root);
 window.HAIXU_R826_SPECIAL={models,state,select,apply,fit,camera,controls,renderer};
 function fail(e){document.body.dataset.error=String(e);document.querySelector('#info').textContent=String(e);}
 await select(state.id);function frame(){requestAnimationFrame(frame);controls.update();renderer.render(scene,camera);}frame();
})().catch(e=>{document.body.dataset.error=String(e)});
