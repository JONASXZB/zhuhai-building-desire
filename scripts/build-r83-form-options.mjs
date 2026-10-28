import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const source=path.join(root,'图纸/R83/方向B外形对比.svg');
const published=path.join(root,'发布/previews/R83/方向B外形对比.svg');
const page=path.join(root,'发布/direction-b-r83.html');
await fs.mkdir(path.dirname(published),{recursive:true});
await fs.copyFile(source,published);
const html=`<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>海序 R8.3 · 方向 B 外形比选</title>
<style>
:root{font-family:system-ui,"Noto Sans CJK SC","Microsoft YaHei",sans-serif;color:#1b3b42;background:#f5f7f4;font-synthesis:none}
*{box-sizing:border-box}body{margin:0}header{background:#fff;border-bottom:1px solid #dbe4e0;padding:16px max(24px,calc((100vw - 1180px)/2))}header a{color:#326e76;text-decoration:none;font-weight:650}main{max-width:1228px;margin:auto;padding:36px 24px 76px}small,.muted{color:#5d7379}h1{font-size:clamp(28px,4vw,43px);line-height:1.22;margin:7px 0 16px}h2{font-size:22px;margin:38px 0 16px}p{line-height:1.75}figure{margin:26px 0 0;background:#fff;border:1px solid #dfe7e2;border-radius:16px;padding:10px;box-shadow:0 10px 28px #1a414018}figure img{display:block;width:100%;height:auto}figcaption{font-size:13px;color:#64787d;padding:12px 14px 6px;line-height:1.55}.lead{max-width:900px;font-size:17px}.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}.card{background:#fff;border:1px solid #dfe7e2;border-radius:16px;padding:21px 23px}.card h3{margin:0 0 11px;font-size:19px}.card p{margin:0 0 10px}.pill{display:inline-block;background:#e4f1ee;color:#1d6670;border-radius:100px;padding:5px 10px;font-size:12px;font-weight:700}.pill.warm{background:#f2e9d9;color:#7e5d2f}.note{background:#e8efed;border-left:4px solid #4c8c90;border-radius:0 12px 12px 0;padding:16px 20px}.note p{margin:0}.steps{padding-left:24px;line-height:1.8}.steps li{padding:4px 0}.src{font-size:13px;color:#63787d;border-top:1px solid #dce7e2;margin-top:42px;padding-top:20px}
@media(max-width:760px){main{padding:24px 16px 50px}.grid{grid-template-columns:1fr}figure{margin-left:-16px;margin-right:-16px;border-radius:0;padding:4px}header{padding:14px 16px}}
</style></head><body><header><a href="./index.html">← 返回海序 3D 查看器</a></header><main>
<small>海序 · R8.3 · 方案决策</small><h1>方向 B 外形，比选两条改造路径</h1>
<p class="lead">当前 3D 模型沿用 R8.2.14 的直线型双塔。方向 B 概念图展示的曲面塔楼和大裙房尚未进入实体模型。下面将视觉目标拆成两种不同工程范围，便于决定下一步如何深化。</p>
<figure><img src="./previews/R83/方向B外形对比.svg" alt="现有直线型双塔、保留主体的曲线次表皮和曲面塔楼加新裙房的三列日间体量比选"><figcaption>示意图只表达体量关系。A1 约 100m、A2 约 120m；平面位置、桥廊细部、曲率、雨棚与裙房尺寸均不按比例。</figcaption></figure>
<h2>可选择的深化范围</h2><div class="grid">
<section class="card"><span class="pill">优先深化</span><h3>方向 B · 路径 1：保留主体，研究曲线次表皮</h3><p>沿现有塔身研究连续曲线构件，入口雨棚单独比选。楼板和核心筒继续以现有模型为基准，候选构件可单独开关。</p><p class="muted">下一步提交构件位置、既有幕墙关系和视觉样片；再核对结构附着、风荷载、幕墙防火、遮挡、检修与地块边界。</p></section>
<section class="card"><span class="pill warm">新建筑方案</span><h3>方向 B · 路径 2：曲面塔体与新裙房</h3><p>改变塔楼外轮廓、楼板及地面公共体量，桥廊随之重设。它能更接近概念图，但需要新的建筑、结构和机电设计任务书。</p><p class="muted">先取得总平面和规划条件，并补齐 A2 22—24F 平面，再重新检查结构、消防、桥廊、交通与无障碍。</p></section>
</div><h2>进入实体模型前的资料门槛</h2>
<div class="note"><p>需要地块红线与总平面、规划高度和面积条件、既有结构与幕墙定位图、13F/22F/25F 桥廊接口和位移资料。A2 22F、23F、24F 完整平面当前分别缺失；这些楼层不能因外形示意而标为已检查。</p></div>
<ol class="steps"><li>先以现有模型坐标做方向 B 路径 1 的可撤销日间外形候选，并逐项记录与既有幕墙的关系。</li><li>取得建筑、结构、幕墙及消防专业输入后，决定路径 1 是否可继续深化。</li><li>若目标是概念图中的真实曲面楼板与大裙房，按方向 B 路径 2 重新启动建筑方案设计。</li></ol>
<p class="src">来源：R8.3 查看器模型版本记录、R8.2.14 楼层索引及方向 B 概念参考图。此页是方案比选，不是现状测绘、工程批准或施工图。</p>
</main></body></html>`;
await fs.writeFile(page,html);
console.log(JSON.stringify({source,published,page}));
