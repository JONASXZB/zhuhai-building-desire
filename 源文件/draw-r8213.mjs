import fs from 'node:fs/promises';
import {artDrawingSummaryR8213,renderArtPlanR8213} from './r8213-plan-svg.mjs';
const root=import.meta.dirname+'/..',get=async p=>JSON.parse(await fs.readFile(root+'/'+p,'utf8'));
const plans=await get('数据/R8213/plans.json'),old=await get('数据/R8212/plans.json'),study=await get('数据/R8213/art-study.json'),executive=await get('数据/R8212/executive-study.json'),plan=plans.find(p=>p.id==='a2f20');
const summary=artDrawingSummaryR8213(plan,study),svg=renderArtPlanR8213(plan,study,old.find(p=>p.id==='a2f20'),executive),copies=['图纸/R8213/a2f20.svg','发布/drawings/R8213/a2f20.svg','预览图/R8213/a2f20-plan.svg','发布/previews/R8213/a2f20-plan.svg'];
for(const p of copies){await fs.mkdir(root+'/'+p.slice(0,p.lastIndexOf('/')),{recursive:true});await fs.writeFile(root+'/'+p,svg);}
const report={...summary,source:'数据/R8213/art-study.json',copies,otherFloorDrawings:'RETAINED_UNCHANGED',url:'/drawings/R8213/a2f20.svg'};await fs.writeFile(root+'/验证/R8213/drawings.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report));
