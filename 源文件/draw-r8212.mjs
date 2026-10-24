import fs from 'node:fs/promises';
import {executiveDrawingSummaryR8212,renderExecutivePlanR8212} from './r8212-plan-svg.mjs';

const root=import.meta.dirname+'/..';
const plans=JSON.parse(await fs.readFile(root+'/数据/R8212/plans.json','utf8'));
const study=JSON.parse(await fs.readFile(root+'/数据/R8212/executive-study.json','utf8'));
if(!Array.isArray(plans)||plans.length!==50||plans.filter(plan=>plan.id==='a2f20').length!==1) throw Error('R8212 drawing input must retain 50 records with one A2 20F');
const plan=plans.find(plan=>plan.id==='a2f20'),summary=executiveDrawingSummaryR8212(plan,study),svg=renderExecutivePlanR8212(plan,study);
const targets=['图纸/R8212/a2f20.svg','发布/drawings/R8212/a2f20.svg','预览图/R8212/a2f20-plan.svg','发布/previews/R8212/a2f20-plan.svg'];
for(const target of targets){await fs.mkdir(root+'/'+target.slice(0,target.lastIndexOf('/')),{recursive:true});await fs.writeFile(root+'/'+target,svg);}
const report={...summary,source:'数据/R8212/plans.json',study:'数据/R8212/executive-study.json',drawing:'图纸/R8212/a2f20.svg',url:'/drawings/R8212/a2f20.svg',preview:'预览图/R8212/a2f20-plan.svg',copies:targets,otherFloorDrawings:'RETAINED_UNCHANGED'};
await fs.mkdir(root+'/验证/R8212',{recursive:true});
await fs.writeFile(root+'/验证/R8212/drawings.json',JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report));
