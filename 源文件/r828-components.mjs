import * as T from 'three';
import {compact} from './r823-components.mjs';

// A small shared palette keeps the new assemblies light. Geometry, rather than
// recolouring historical furniture, expresses this revision.
const material=(name,color,extra={})=>new T.MeshStandardMaterial({name:'R828 '+name,color,roughness:.74,...extra});
export const R828_MATERIALS={wood:material('oak joinery','#bda487'),fabric:material('sage upholstery','#758f86'),blue:material('blue wool upholstery','#728795'),metal:material('graphite hardware','#354347',{metalness:.35}),paper:material('warm mineral surface','#e0dfd3'),diffuser:material('shielded diffuser','#fff0cb',{emissive:'#ffe8b2',emissiveIntensity:.7})};
const M=R828_MATERIALS;
function box(g,name,m,x,y,z,w,h,d){const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.name=name;o.position.set(x,y,z);g.add(o);return o;}
function cyl(g,name,m,x,y,z,r,h){const o=new T.Mesh(new T.CylinderGeometry(r,r,h,16),m);o.name=name;o.position.set(x,y,z);g.add(o);return o;}
function seat(g,x,z,w,d,variant,back=true){const f=variant%2?M.blue:M.fabric;box(g,'Independent upholstered seat',f,x,.48,z,w,.10,d);for(const dx of[-w*.34,w*.34])for(const dz of[-d*.33,d*.33])box(g,'Chair leg',M.metal,x+dx,.235,z+dz,.035,.43,.035);if(back)box(g,'Low upholstered back',f,x,.76,z+d*.43,w,.48,.065);}
function table(g,x,z,w,d,h=.66){box(g,'Shared work surface',M.wood,x,h,z,w,.045,d);for(const dx of[-w*.32,w*.32])box(g,'Table pedestal',M.metal,x+dx,h/2,z,.045,h-.035,.045);box(g,'Recessed power / USB concept insert',M.metal,x,h+.025,z,w*.24,.008,.055);return h+.026;}
function shelves(g,x,z,w,d,h=1.04,variant=0){for(const dx of[-w/2,w/2])box(g,'Open shelving side',M.wood,x+dx,h/2,z,.035,h,d);for(const yy of[.08,.40,.72,h])box(g,'Open shelf',M.wood,x,yy,z,w,.03,d);box(g,'Sliding lower storage bin',M.paper,x-w*.19,.235,z,w*.48,.25,d*.88);for(let k=0;k<4;k++)box(g,'Reference / materials file',k%2?M.fabric:M.paper,x-w*.30+k*w*.18,.56,z,.055,.27,d*.58);if(variant%2)box(g,'Vertical shelf divider',M.wood,x+w*.13,.86,z,.028,.26,d);}

/** Build inside the previously occupied physical footprint, in metres. */
export function interiorAssembly(type,width,depth,variant=0){
 if(!(width>.5&&depth>.3))throw Error('Unusable existing amenity footprint');
 const g=new T.Group();g.name='R828 furniture '+type;g.userData={category:'furniture'};
 const w=width-.08,d=depth-.08;let lamp=[0,1,0],description,seats=0;
 if(type==='reading'){
  const sw=Math.min(.54,w*.31),sd=Math.min(.58,d*.44),z=d*.20;
  for(const x of[-w*.31,w*.31])seat(g,x,z,sw,sd,variant,true);
  const h=table(g,0,-d*.27,Math.min(.62,w*.39),Math.min(.43,d*.30),.65);lamp=[w*.16,h,-d*.27];
  // The original single bench becomes two independent lounge seats and a
  // shared work surface; both shared seats remain represented.
  description='原双人阅读沙发改为两张独立低背椅、共享阅读桌及电源嵌件';seats=2;
 }else if(type==='studio'){
  const tw=Math.min(1.12,w*.92),td=Math.min(.48,d*.32),tz=-d*.26,h=table(g,0,tz,tw,td,.73);
  for(const x of[-w*.25,w*.25])seat(g,x,d*.23,Math.min(.49,w*.40),Math.min(.46,d*.31),variant,true);
  box(g,'Mobile collaboration pin rail',M.paper,0,1.15,-d*.45,tw,.65,.055);lamp=[tw*.33,h,tz];description='原工作坊组合重排为并列双席、共享任务桌、低位展示与充电配套';seats=2;
 }else if(type==='social'){
  for(const x of[-w*.28,w*.28])seat(g,x,d*.20,Math.min(.53,w*.40),Math.min(.51,d*.49),variant,true);
  const h=table(g,0,-d*.27,Math.min(1.05,w*.85),Math.min(.37,d*.34),.64);lamp=[w*.31,h,-d*.27];description='原站立社交吧与高脚凳改为分体对话双席、共用矮桌及供电';seats=2;
 }else if(type==='bench'){
  for(const x of[-w*.29,w*.29])seat(g,x,0,Math.min(.58,w*.31),d*.88,variant,false);
  const h=table(g,0,0,Math.min(.47,w*.24),d*.88,.64);lamp=[0,h,0];description='原连续长凳拆成两张独立坐凳，中间加入共享充电边桌';seats=2;
 }else if(type==='storage'){
  shelves(g,0,0,w*.94,d*.94,1.06,variant);lamp=[w*.30,1.078,0];description='原封闭矮柜改为开放分格资料架、滑移收纳盒和阅读灯';
 }else if(type==='display'){
  shelves(g,0,0,w*.94,d*.88,.77,variant);box(g,'Mobile collaboration whiteboard',M.paper,0,1.26,d*.10,w*.90,.72,.048);box(g,'Writing tools ledge',M.metal,0,.91,-d*.29,w*.82,.022,.10);lamp=[w*.32,.79,-d*.10];description='原展示架更新为带开放资料柜的协作书写板、笔槽和任务灯';
 }else throw Error('Unsupported revision type '+type);
 const furniture=compact(g);furniture.userData={category:'furniture',seats,seatsClassification:'SHARED_COLLABORATION_NOT_FIXED'};
 return {furniture,lamp,description,seats,width,depth};
}

export function interiorLighting(width,depth,lamp,variant=0,bottomHeight=2.53){
 const group=new T.Group();group.name='R828 task and overhead lighting';group.userData={category:'lighting'};
 const task=new T.Group(),[x,y,z]=lamp;
 cyl(task,'Task lamp weighted base',M.metal,x,y+.018,z,.045,.028);
 box(task,'Task lamp vertical support',M.metal,x,y+.17,z,.015,.29,.015);
 box(task,'Task lamp shielded arm',M.metal,x-.035,y+.32,z,.16,.025,.065);
 box(task,'Task lamp warm diffuser',M.diffuser,x-.035,y+.304,z,.135,.006,.045);
 const overhead=new T.Group(),linear=Math.max(.42,Math.min(1.45,width*.70));
 for(const dz of[-Math.min(.18,depth*.18),Math.min(.18,depth*.18)]){
  box(overhead,'Suspended linear housing',M.metal,0,bottomHeight+.029,dz,linear,.044,.060);
  box(overhead,'Linear downward diffuser',M.diffuser,0,bottomHeight+.005,dz,linear-.04,.010,.043);
 }
 const taskCompact=compact(task),overheadCompact=compact(overhead);taskCompact.name='R828 task-light assembly';overheadCompact.name='R828 overhead linear assembly';group.add(taskCompact,overheadCompact);
 return {group,fixtureCount:3,taskFixtures:1,overheadFixtures:2,bottomHeight,note:'造型与净高概念表达，未计算照度、眩光或配电；待专业确认'};
}
