import * as T from 'three';
import * as K from './r81-kit.mjs';
export function departmentAdditions(p){
 const g=K.group(null,'R822_EXTRAS_'+p.id);g.userData={r822:true,tower:p.tower,floor:p.floor};
 const asset=(id,zone,fn,seats=0)=>{const a=K.group(g,id,'furniture');a.userData={assetId:id,zoneId:zone,category:'furniture',r822:true,seats};fn(a);return a;};
 asset('FOCUS_ADDITIONAL','FOCUS',a=>K.desk(a,72.4,-12.65),1);
 asset('FOCUS_PRIVACY_SCREEN','FOCUS',a=>{K.box(a,'Freestanding absorptive focus screen',K.KIT.teal,72.4,1.03,-14.62,1.3,1.44,.065);for(const x of[71.88,72.92])K.box(a,'Screen stable foot',K.KIT.silver,x,.05,-14.62,.055,.09,.32);});
 const network=p.floor<=6,confidential=[17,18].includes(p.floor);
 asset('DEPARTMENT_STORAGE','PROJECT',a=>{K.cabinet(a,network?'Light network equipment reservation':confidential?'Lockable confidential records':'Project equipment and archive storage',54.6,-14.9,.65,.5,1.8);if(network){for(let i=0;i<4;i++){K.box(a,'Low-power network panel / not server room',K.KIT.silver,54.6,.55+i*.21,-15.17,.52,.13,.025);for(let k=0;k<6;k++)K.box(a,'Data port',K.KIT.dark,54.43+k*.067,.55+i*.21,-15.19,.035,.035,.014);}}else{for(const y of[.57,1.2])K.box(a,'Keyed cabinet lock',K.KIT.dark,54.6,y,-15.18,.04,.04,.018);}});
 return g;
}
