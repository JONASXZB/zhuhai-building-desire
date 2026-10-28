/** Inventory existing A2 22–24F evidence without promoting model geometry to an approved plan. */
import fs from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {read} from '../源文件/glb-append.mjs';
import {indexScene,descendants} from '../源文件/r82-geometry.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const relative=p=>path.join(root,p);
const json=async p=>JSON.parse(await fs.readFile(relative(p),'utf8'));
const digest=async p=>createHash('sha256').update(await fs.readFile(relative(p))).digest('hex');
const plans=await json('数据/R8214/plans.json');
const build=await json('数据/R8214/build.json');
const coverage=await json('数据/R8214/floor-coverage.json');
const viewer=await json('数据/R83/viewer.json');
if(build.wholeSHA!==viewer.wholeSHA)throw Error('R8.3 viewer and R8.2.14 model differ');

const floors=[];
for(const floor of [22,23,24]){
 const id=`a2f${floor}`,plan=plans.find(p=>p.id===id),row=coverage.find(p=>p.id===id);
 if(!plan||!row||row.coverage!=='UNASSESSED_MISSING_FULL_PLAN')throw Error(`Current incomplete-plan status missing for ${id}`);
 const asset=build.assetUpdates[id];
 if(!asset)throw Error(`No active model asset for ${id}`);
 const model=await read(relative(`发布${asset}`));
 const rootNode=indexScene(model.j).find(`A2_${floor}F`);
 const taggedNodes={};
 for(const index of descendants(model.j,rootNode)){
  const tag=model.j.nodes[index].extras?.category;
  if(tag)taggedNodes[tag]=(taggedNodes[tag]||0)+1;
 }
 const planRecords={furnitureEnvelopes:plan.items?.length||0,zones:plan.zones?.length||0,columns:plan.columns?.length||0,doors:plan.doors?.length||0,routes:plan.routes?.length||0};
 if(!taggedNodes.walls||!taggedNodes.core)throw Error(`Expected existing model geometry missing for ${id}`);
 if(Object.values(planRecords).slice(1).some(Boolean))throw Error(`Reassess ${id}: current plan records changed`);
 floors.push({
  id,floor,elevation_m:plan.elevation,modelAsset:asset,modelAssetSHA256:await digest(`发布${asset}`),
  modelTaggedNodes:taggedNodes,
  activePlanRecords:planRecords,
  activePlanArea_m2:plan.area??null,
  activePlanUse:plan.name?.[0]||null,
  designPeakPopulation:row.fire_design_population,
  sourceStatus:'MODEL_GEOMETRY_PRESENT_FULL_PLAN_UNASSESSED',
  planCoverage:row.coverage,
  fireEgressVerified:false,
  accessibilityVerified:false,
  reviewGap:'3D类别节点只证明现有模型含相应示意；不能还原经核对的墙门柱尺寸、房间边界、机电与疏散路线。'
 });
}

const audit={
 version:'R8.3',basisModelSHA256:build.wholeSHA,
 sourcePlan:'数据/R8214/plans.json',sourcePlanSHA256:await digest('数据/R8214/plans.json'),
 sourceCoverage:'数据/R8214/floor-coverage.json',sourceCoverageSHA256:await digest('数据/R8214/floor-coverage.json'),
 status:'SOURCE_INVENTORIED_APPROVED_PLANS_REQUIRED',
 floors,
 intakeRequirements:[
  '逐层建筑平面：经核对的用途、面积、墙/柱/门/窗、核心筒、标高、世界坐标与版本。',
  '逐层机电与卫生设施：竖井、排水、空调/排烟/喷淋及门洞净尺寸。',
  '逐层运营人数与消防疏散：设计峰值人数、房间界限、出口、路线与桥廊使用条件。',
  '逐层无障碍：从电梯和楼梯厅到主要空间及厕所的连续路线。',
  '将获批图与现有3D节点对位，记录偏差并由相应专业复核。'
 ],
 acceptance:'取得三层逐层可核对活动平面与专业审查记录后，重新测量净空、碰撞、疏散和无障碍；在此之前保持UNASSESSED。'
};
const output=relative('数据/R83/a2-22-24-source-audit.json');
const rows=floors.map(f=>`<tr><th scope="row">A2 ${f.floor}F<br><small>+${f.elevation_m.toFixed(1)}m</small></th><td>${f.activePlanRecords.furnitureEnvelopes}项家具占位</td><td>墙体、核心筒、楼梯与电梯的3D示意节点</td><td>活动平面中分区、柱、门、路线均为0项；面积与设计峰值人数未核定</td><td><strong class="open">未评估</strong><br><a href="./special/海序_R8.2.14_餐厅扩容与工程协调_专项查看器.html#${f.id}">查看模型 ↗</a></td></tr>`).join('');
const html=`<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>海序 R8.3 · A2 22–24F 补图核对</title><style>
body{margin:0;background:#f5f7f4;color:#193c37;font:16px/1.7 system-ui,-apple-system,"Noto Sans CJK SC",sans-serif}
main{max-width:1060px;margin:auto;padding:36px 22px 70px}a{color:#096b66}h1{font-size:clamp(25px,4vw,38px);line-height:1.25;margin:12px 0}h2{font-size:21px;margin:34px 0 12px}p{max-width:78ch}
.eyebrow{color:#386a60;font-size:13px;letter-spacing:.08em;font-weight:700}.lead{font-size:18px}.notice{background:#fff3dc;border-left:5px solid #bd7c1d;border-radius:8px;padding:14px 18px;margin:22px 0}
.table-wrap{overflow:auto;border:1px solid #cddbd5;border-radius:12px;background:white}table{border-collapse:collapse;width:100%;min-width:760px}th,td{padding:15px 13px;text-align:left;vertical-align:top;border-bottom:1px solid #e2ebe7}thead{background:#e7f0eb}tbody tr:last-child th,tbody tr:last-child td{border-bottom:0}small{font-size:12px;font-weight:400;color:#59746a}.open{color:#9f5d0b}
ol{padding-left:24px;max-width:86ch}li{margin:8px 0}.source{font-size:13px;color:#58736a;overflow-wrap:anywhere}footer{margin-top:35px;border-top:1px solid #cddbd5;padding-top:15px;font-size:13px;color:#58736a}
</style></head><body><main><div class="eyebrow">HAI XU / R8.3 · SOURCE REVIEW</div><h1>A2 22–24F：补图与核对进度</h1>
<p class="lead">三层已有可查看的3D概念模型。本次核对把模型证据与活动平面缺口逐层对应；三层仍保持<strong>未评估</strong>。</p>
<div class="notice">模型中的墙体、楼梯、电梯和局部路线只是已有示意。它们不能直接证明房间边界、门洞尺寸、消防疏散、无障碍或机电条件已经完成核验。</div>
<h2>逐层现状</h2><div class="table-wrap"><table><thead><tr><th>楼层</th><th>活动平面已有</th><th>3D模型已有</th><th>待补可核对资料</th><th>状态</th></tr></thead><tbody>${rows}</tbody></table></div>
<h2>下一步需要的资料</h2><ol>${audit.intakeRequirements.map(x=>`<li>${x}</li>`).join('')}</ol>
<p>取得这些资料后，先核对与现有模型的坐标和用途差异，再逐层复核净空、碰撞、疏散及无障碍。完成前不关闭原有问题 P0-04。</p>
<footer>数据依据：R8.2.14 活动平面、楼层覆盖表及对应楼层3D模型。整栋模型 SHA-256：<span class="source">${build.wholeSHA}</span>。<br><a href="./index.html">返回海序查看器 ↗</a></footer>
</main></body></html>\n`;
const htmlOutput=relative('发布/a2-22-24-review-r83.html');
await fs.mkdir(path.dirname(output),{recursive:true});
if(process.argv.includes('--check')){
 const existing=JSON.parse(await fs.readFile(output,'utf8'));
 if(JSON.stringify(existing)!==JSON.stringify(audit))throw Error('A2 plan source audit is stale');
 if(await fs.readFile(htmlOutput,'utf8')!==html)throw Error('A2 plan review page is stale');
}else{
 await fs.writeFile(output,JSON.stringify(audit,null,2)+'\n');
 await fs.writeFile(htmlOutput,html);
}
console.log(JSON.stringify({status:audit.status,floors:floors.map(f=>({id:f.id,activePlanRecords:f.activePlanRecords,modelTaggedNodes:f.modelTaggedNodes.walls}))}));
