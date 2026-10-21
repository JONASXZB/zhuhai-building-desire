import fs from 'node:fs/promises';
import {publicWcDrawingSummaryR8211,renderPublicToiletsR8211} from './r8211-plan-svg.mjs';

const root = import.meta.dirname + '/..';
const study = JSON.parse(await fs.readFile(root + '/数据/R8211/toilet-study.json','utf8'));
const plans = JSON.parse(await fs.readFile(root + '/数据/R8211/plans.json','utf8'));
const floors = study.updatedFloors;
if (!Array.isArray(floors) || floors.length !== 29 || new Set(floors.map(floor=>floor.id)).size !== 29) throw Error('R8211 drawings require the 29 recorded public WC floor updates');
if (floors.some(floor=>floor.tower !== 'A2' || [0,22,23,24].includes(floor.floor))) throw Error('R8211 drawings cannot include an unassessed floor');
const directories = ['图纸/R8211','发布/drawings/R8211','预览图/R8211','发布/previews/R8211'];
for (const directory of directories) await fs.mkdir(root + '/' + directory,{recursive:true});
const standard = renderPublicToiletsR8211(study.template,{updatedFloors:floors.map(floor=>floor.floor)});
await fs.writeFile(root+'/预览图/R8211/a2-public-wc-plan.svg',standard);
await fs.writeFile(root+'/发布/previews/R8211/a2-public-wc-plan.svg',standard);
const records=[];
for (const floor of floors) {
  if (!/^a2(?:f\d+|b[12])$/.test(floor.id)) throw Error('Unsafe R8211 floor drawing ID: '+floor.id);
  const actualTemplate=plans.find(plan=>plan.id===floor.id)?.publicToilets;
  if (!actualTemplate) throw Error('R8211 drawing missing actual per-floor WC metadata: '+floor.id);
  const retainedRooms=study.template.rooms.filter(room=>!actualTemplate.rooms.some(active=>active.id===room.id));
  const svg=renderPublicToiletsR8211(actualTemplate,{floorId:floor.id,floor:floor.floor,coverage:floor.coverage,retainedRooms});
  await fs.writeFile(root+'/图纸/R8211/'+floor.id+'.svg',svg);
  await fs.writeFile(root+'/发布/drawings/R8211/'+floor.id+'.svg',svg);
  records.push({id:floor.id,floor:floor.floor,coverage:floor.coverage,drawing:'图纸/R8211/'+floor.id+'.svg',url:'/drawings/R8211/'+floor.id+'.svg',...publicWcDrawingSummaryR8211(actualTemplate)});
}
const report={version:'R8.2.11',source:'数据/R8211/toilet-study.json',standardDrawing:'预览图/R8211/a2-public-wc-plan.svg',drawings:records.length+1,updatedFloors:floors.length,publicRooms:records.reduce((sum,record)=>sum+record.rooms,0),accessibleFloors:[1],excludedFloors:[22,23,24],...publicWcDrawingSummaryR8211(study.template),records};
await fs.mkdir(root+'/验证/R8211',{recursive:true});
await fs.writeFile(root+'/验证/R8211/drawings.json',JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({...report,records:undefined}));
