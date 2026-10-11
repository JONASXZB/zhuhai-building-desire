import fs from 'node:fs/promises';import crypto from 'node:crypto';import * as T from 'three';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {read,write,append} from './glb-append.mjs';import {saveSubset} from './glb-subset.mjs';
import {indexScene,descendants,subtreeBounds} from './r82-geometry.mjs';
import {latestPlans} from './r822-audit.mjs';import {departmentAdditions} from './r822-components.mjs';
const root=import.meta.dirname+'/..',get=async p=>JSON.parse(await fs.readFile(root+'/'+p));
const base=await get('数据/R821/build.json'),part=await read(root+'/发布'+base.whole),j=part.j,before=structuredClone(j),bins=[part.bin];
const plans=(await latestPlans()).filter(p=>p.tower==='A1'||p.tower==='A2'&&p.floor>=3&&p.floor<=20).map(p=>structuredClone(p)),audit=await get('验证/R822/before-audit.json');
const changed=new Set(),changes=[],extras=new T.Group();extras.name='R822_ADDON_EXPORT';globalThis.FileReader=class{readAsArrayBuffer(b){b.arrayBuffer().then(v=>{this.result=v;this.onloadend?.()})}};
for(const folder of['模型/R822','数据/R822','验证/R822'])await fs.mkdir(root+'/'+folder,{recursive:true});
let idx=indexScene(j);
function move(i,dx,dz){const n=j.nodes[i];if(n.matrix){n.matrix[12]+=dx;n.matrix[14]+=dz;}else{n.translation??=[0,0,0];n.translation[0]+=dx;n.translation[2]+=dz;}changed.add(i);}
function record(p,id,action,before,after,reason){changes.push({floor:p.id,id,action,before,after,reason});}
for(const p of plans){
 p.version='R8.2.2';const fit=idx.find(`${p.tower}_${p.floor}F_R81_Fitout`),ids=descendants(j,fit),found=id=>ids.find(i=>j.nodes[i].extras?.assetId===id);
 // Shared glass must be a single physical partition. Keep all original mesh
 // resources and detach only the duplicate panel/frame/sill assembly.
 for(const d of audit.floors.find(a=>a.id===p.id).duplicateGlassPanels){const wallGroup=idx.parent.get(d.b),parent=idx.parent.get(wallGroup);if(!j.nodes[wallGroup].name.includes('smoke-blue partition'))throw Error('Unexpected duplicate assembly');j.nodes[parent].children=j.nodes[parent].children.filter(i=>i!==wallGroup);changed.add(parent);record(p,j.nodes[wallGroup].name,'reuse shared partition',d.names,'one retained assembly','Avoid coincident glass, frames and sills; room boundaries unchanged');}
 const discussion=found('PROJECT_DISCUSSION');
 if(discussion!==undefined&&p.tower==='A2'&&p.floor>=18){move(discussion,0,-.8);record(p,'PROJECT_DISCUSSION','translate',[0,0,0],[0,0,-.8],'Keep mobile whiteboard clear of the internal project-room entrance approach');}
 if(discussion!==undefined&&p.tower==='A1'){
  move(discussion,0,-.3);record(p,'PROJECT_DISCUSSION','translate',[0,0,0],[0,0,-.3],'Retain all chairs while clearing the 1.2m entry turning probe');
  const parts=descendants(j,discussion).filter(i=>/Mobile pin-up|Whiteboard wheeled/.test(j.nodes[i].name||''));if(parts.length!==3)throw Error('Whiteboard component count changed');
  const delta=new T.Matrix4().makeTranslation(3.25,0,0).multiply(new T.Matrix4().makeRotationY(Math.PI/2)).multiply(new T.Matrix4().makeTranslation(0,0,-2.08));
  for(const i of parts){const n=j.nodes[i],local=n.matrix?new T.Matrix4().fromArray(n.matrix):new T.Matrix4().compose(new T.Vector3(...n.translation),new T.Quaternion(...(n.rotation||[0,0,0,1])),new T.Vector3(...(n.scale||[1,1,1])));n.matrix=delta.clone().multiply(local).toArray();delete n.translation;delete n.rotation;delete n.scale;changed.add(i);}
  record(p,'PROJECT_DISCUSSION_WHITEBOARD','rotate and relocate',{side:'entry',local:[0,2.08]},{side:'east',local:[3.25,0],rotation:90},'Small A1 project rooms retain seating; side-wall board leaves the entry open without moving structure');
 }
 if(p.tower==='A2'&&p.floor>=5){
  move(found('FOCUS_WORK'),.4,-.4);extras.add(departmentAdditions(p));
  p.focusSharedSeats=2;for(const l of p.labels.filter(l=>l.zone==='FOCUS')){l.cn='双席共享专注';l.en='TWO SHARED FOCUS SEATS';}p.additionalSeatsClassification='Shared short-duration focus seats; not additional fixed headcount';
  p.focusViews={FOCUS:{position:[70.85,p.elevation+5.4,-11.1],target:[72.25,p.elevation+.65,-14.9]},PROJECT:{position:[55.45,p.elevation+2.6,-11.7],target:[58,p.elevation+.9,-15.2]}};
  p.amenitySubzones=[{id:'FOCUS',name:['双席专注与短时视频','Two shared focus positions'],poly:p.zones.find(z=>z.id==='FOCUS').poly},{id:'PROJECT',name:['项目协作与部门储物','Project collaboration & storage'],poly:p.zones.find(z=>z.id==='PROJECT').poly}];
  p.routes.push({id:'FOCUS_SIDE_CLEARANCE',width:1.2,points:[[70.8,-11.6],[70.8,Math.min(...p.polygon.map(v=>v[1]))+2.2]]});
  record(p,'FOCUS','furnish existing area',{sharedSeats:1},{sharedSeats:2,sideAisle:1.2,screen:true},'Use the existing 32–36m² room while retaining a clear side approach; shared seats do not increase fixed workstations');
  record(p,'DEPARTMENT_STORAGE','add',null,{zone:'PROJECT',width:.65,depth:.5},p.floor<=6?'Low-power network equipment reservation; no server-room claim':[17,18].includes(p.floor)?'Provide lockable HR / legal / financial record storage':'Provide project equipment and archive storage');
 }
 if(p.tower==='A2'&&[17,18].includes(p.floor)){
  let count=0;for(const i of ids.filter(i=>j.nodes[i].mesh!==undefined&&j.nodes[i].extras?.solid==='wall')){const parentName=j.nodes[idx.parent.get(i)].name;if(!/^(PROJECT|MEET|FOCUS) /.test(parentName)||!descendants(j,fit).includes(i))continue;const m=structuredClone(j.meshes[j.nodes[i].mesh]);let touched=false;for(const prim of m.primitives){const original=j.materials[prim.material];if(!original?.name?.includes('smoke-blue glass'))continue;const privacy=structuredClone(original);privacy.name='R822 Privacy-diffusing smoke-blue glass';privacy.pbrMetallicRoughness={...privacy.pbrMetallicRoughness,roughnessFactor:.8,baseColorFactor:[.65,.76,.75,.93]};privacy.alphaMode='BLEND';j.materials.push(privacy);prim.material=j.materials.length-1;touched=true;}if(touched){j.meshes.push(m);j.nodes[i].mesh=j.meshes.length-1;changed.add(i);count++;}}
  p.privacyIntent='Diffusing private-room glazing and lockable files. Speech isolation not calculated.';record(p,'CONFIDENTIAL_ROOMS','local material substitution','Clear meeting/project glass',{panels:count,glazing:'privacy-diffusing'},'Protect sensitive HR, finance and legal discussions without changing the open team areas');
 }
}
if(extras.children.length){const buffer=Buffer.from(await new GLTFExporter().parseAsync(extras,{binary:true}));await fs.writeFile(root+'/模型/R822/department-addons.glb',buffer);const added=append(j,await read(root+'/模型/R822/department-addons.glb'),bins),top=j.nodes[added.roots[0]];for(const i of top.children){const id=j.nodes[i].name.replace('R822_EXTRAS_',''),p=plans.find(p=>p.id===id),fit=idx.find(`${p.tower}_${p.floor}F_R81_Fitout`);j.nodes[fit].children.push(i);changed.add(fit);}}
idx=indexScene(j);const round=n=>Math.round(n*1e5)/1e5;
for(const p of plans){const fit=idx.find(`${p.tower}_${p.floor}F_R81_Fitout`),floor=idx.parent.get(fit);p.items=descendants(j,fit).filter(i=>j.nodes[i].extras?.assetId).map(i=>{const n=j.nodes[i],b=subtreeBounds(j,i,idx),old=p.items.find(v=>v.id===n.extras.assetId);return {...old,id:n.extras.assetId,zone:n.extras.zoneId,rect:[b.min.x,b.min.z,b.max.x,b.max.z].map(round),y:[b.min.y-p.elevation,b.max.y-p.elevation].map(round),dimensionBasis:'Actual exported metre geometry; vendor and professional review pending'};});p.layoutChanges=changes.filter(c=>c.floor===p.id);p.projectEntryReview={approachClearanceTarget:1.2,method:'Door-leaf sweep plus obstacle-free approach probe; clear hardware width remains vendor-dependent'};const old=structuredClone(j.nodes[floor]);delete j.nodes[floor].translation;delete j.nodes[floor].rotation;delete j.nodes[floor].scale;j.nodes[floor].matrix=idx.world.get(floor).toArray();await saveSubset(root+'/模型/R822/'+p.id+'.glb',{j,bin:Buffer.concat(bins)},[floor]);j.nodes[floor]=old;await fs.writeFile(root+'/数据/R822/'+p.id+'-plan.json',JSON.stringify(p,null,2)+'\n');}
const sourceSHA=crypto.createHash('sha256').update(part.b).digest('hex'),mutableNodes=[...changed];
for(const key of['nodes','meshes','accessors','bufferViews','materials','textures','images','samplers'])if(!(before[key]||[]).every((n,i)=>key==='nodes'&&changed.has(i)||JSON.stringify(n)===JSON.stringify(j[key][i])))throw Error('Unlisted preservation change '+key);
await fs.writeFile(root+'/数据/R822/plans.json',JSON.stringify(plans,null,2)+'\n');await fs.writeFile(root+'/数据/R822/changes.json',JSON.stringify({version:'R8.2.2',sourceVersion:'R8.2.1',sourceSHA,changes,professionalApproval:false},null,2)+'\n');
await write(root+'/模型/R822/patch-preview.glb',j,Buffer.concat(bins));
await fs.writeFile(root+'/数据/R822/patch.json',JSON.stringify({sourceWhole:base.whole,sourceSHA,mutableNodes,changedFloors:plans.map(p=>p.id),fixedWorkstationsUnchanged:true},null,2)+'\n');
console.log(JSON.stringify({stage:'LOCAL',floors:plans.length,changes:changes.length,sourcePreserved:true}));
