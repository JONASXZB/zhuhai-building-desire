import * as T from 'three';
import * as O from './office-components.mjs';
import * as C from './r823-components.mjs';
export const TYPES=['reading','studio','bench','social','display','storage','green'];
const accents=['#71877e','#9a8069','#627e8d','#8c8473','#56796d','#7c7285'];
export function furnishing(type,variant=0){
 const g=O.group(null,'R824_'+type,'furniture'),accent=new T.MeshStandardMaterial({name:'R824 accent '+variant,color:accents[variant%accents.length],roughness:.82});
 const seat=(x,z,r=0)=>{const a=C.chairTemplate(false);a.position.set(x,0,z);a.rotation.y=r;g.add(a)};
 if(type==='reading'){
  O.sofa(g,0,.20,1.75);O.box(g,'Reading table',O.M.walnut,0,.45,-.65,1.1,.045,.43);O.cyl(g,'Table pedestal',O.M.metal,0,.22,-.65,.045,.42);
  for(let k=0;k<4;k++)O.box(g,'Reference volume',k%2?accent:O.M.wall,-.32+k*.2,.505,-.65,.14,.055,.28);
 }else if(type==='studio'){
  O.box(g,'Mobile collaboration worktop',O.M.walnut,0,.77,0,1.35,.06,.66);for(const x of[-.5,.5])O.box(g,'Mobile table leg',O.M.metal,x,.37,0,.04,.73,.5);
  seat(-.42,.80);seat(.42,.80);O.box(g,'Writable project board',O.M.wall,0,1.39,-.56,1.35,.8,.045);for(const x of[-.5,.5])O.box(g,'Board stand',O.M.metal,x,.54,-.56,.025,1.08,.04);
 }else if(type==='bench'){
  O.box(g,'Flexible upholstered perch',accent,0,.47,0,1.8,.16,.62);for(const x of[-.65,.65])O.box(g,'Timber bench support',O.M.walnut,x,.22,0,.12,.44,.51);
  O.cyl(g,'Side table',O.M.walnut,1.1,.50,0,.26,.04);O.cyl(g,'Table base',O.M.metal,1.1,.25,0,.025,.48);
 }else if(type==='social'){
  O.box(g,'Standing social counter',O.M.walnut,0,1.02,0,1.55,.06,.6);for(const x of[-.55,.55])O.box(g,'Counter support',O.M.metal,x,.5,0,.045,1,.48);
  for(const x of[-.45,.45]){O.cyl(g,'Upholstered stool',accent,x,.72,.70,.23,.08);O.cyl(g,'Stool stem',O.M.metal,x,.36,.70,.03,.69);O.cyl(g,'Stool base',O.M.metal,x,.025,.70,.24,.035)}
  O.box(g,'Shared USB/power insert',O.M.dark,0,1.058,0,.24,.018,.10);
 }else if(type==='display'){
  O.cabinet(g,'Team reference and materials cabinet',0,0,1.2,.44,.82);
  O.box(g,'Project reference display',O.M.screen,0,1.35,-.15,1.10,.61,.045);
  O.box(g,'Display support',O.M.metal,0,.96,-.15,.055,.36,.045);
  for(let k=0;k<3;k++)O.box(g,'Replaceable working model',accent,-.36+k*.36,.94,.09,.21,.18,.21);
 }else if(type==='storage'){
  O.cabinet(g,'Department supplies and prototype archive',0,0,1.15,.44,1.02);
  for(let k=0;k<6;k++)O.box(g,'Project dossier',k%2?accent:O.M.wall,-.42+k*.16,1.14,0,.105,.22,.27);
 }else{O.box(g,'Integrated planter and shelf',O.M.walnut,0,.30,0,1.1,.6,.40);O.plant(g,-.27,0);O.plant(g,.27,0);}
 g.userData={category:'furniture',r824:true,type,seats:{reading:2,studio:2,bench:2,social:2}[type]||0};return C.compact(g);
}
export function executiveDesk(role){
 const g=O.group(null,'R824 executive workspace','furniture');
 const top=C.meetingTop();top.name='Curved executive worktop';top.position.y=.76;top.scale.set(2.10,.065,.85);g.add(top);for(const x of[-.83,.83])O.box(g,'Sculpted desk pedestal',O.M.stone,x,.37,0,.18,.74,.66);
 const detail=C.deskDetail(.80,2.1,.85);g.add(detail);const chair=C.chairTemplate();chair.position.set(0,0,.95);g.add(chair);
 const visitor=C.chairTemplate(false);visitor.position.set(.58,0,-.94);visitor.rotation.y=Math.PI;g.add(visitor);
 O.cabinet(g,'Credenza / '+role,1.4,1.70,1.4,.42,.78);
 g.userData={category:'furniture',r824:true,seats:2,fixedWorkstations:1};return C.compact(g);
}
export function boardroom(seats=16){
 const g=O.group(null,'R824 boardroom','furniture');const side=(seats-2)/2,length=side*.74+.60;
 O.box(g,'Boardroom timber table',O.M.walnut,0,.76,0,1.35,.075,length);
 for(const z of[-length*.30,length*.30])O.box(g,'Concealed cable pedestal',O.M.stone,0,.37,z,.48,.74,.52);
 for(const x of[-1.10,1.10])for(let k=0;k<side;k++){const c=C.chairTemplate(false);c.position.set(x,0,(k-(side-1)/2)*.74);c.rotation.y=x<0?-Math.PI/2:Math.PI/2;g.add(c)}
 for(const z of[-length/2-.58,length/2+.58]){const c=C.chairTemplate(false);c.position.set(0,0,z);c.rotation.y=z<0?Math.PI:0;g.add(c)}
 O.box(g,'Flush table connectivity',O.M.dark,0,.81,0,.12,.02,1.15);
 g.userData={category:'furniture',r824:true,seats};return C.compact(g);
}
