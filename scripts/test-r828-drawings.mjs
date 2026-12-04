import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {drawingSummaryR828,escapeSvg,planProjectionR828,renderInteriorPlanR828,retainBridgeDrawingR828} from '../源文件/r828-plan-svg.mjs';

const floor = {
  id:'a1f5',tower:'A1',floor:5,name:['研发与协作办公'],polygon:[[-16,-16],[16,-16],[16,16],[-16,16]],zones:[],routes:[],items:[{rect:[-12,-14,-10,-12]}],
  interiorUpdates:[{id:'READING&1',name:'共享阅读',description:'两张独立低背椅与共享阅读桌',beforeRect:[-12,-14,-10,-12],afterRect:[-11.9,-13.9,-10.1,-12.1],operationRect:[-12.4,-14.4,-9.6,-11.6]}],
  interiorLighting:[{id:'LAMP1',fixtureCount:3,position:[-11,19.03,-13],fixtures:[{id:'TASK1',position:[-10.8,17.6,-13.2]},{id:'UP1',position:[-11,19.03,-13.18]},{id:'UP2',position:[-11,19.03,-12.82]}]}]
};

test('R828 furniture and individual lamp markers use the actual common world x/z projection', () => {
  const projection = planProjectionR828(floor.polygon), svg = renderInteriorPlanR828(floor);
  assert.equal(projection.scale, 19.375);
  assert.equal(projection.x(-12),147.5);
  assert.equal(projection.y(-14),193.75);
  assert.match(svg, /data-role="before-update" data-world-rect="-12,-14,-10,-12" x="147.5" y="193.75"/);
  assert.match(svg, /data-role="after-update" data-world-rect="-11.9,-13.9,-10.1,-12.1"/);
  assert.match(svg, /data-role="operation-envelope" data-world-rect="-12.4,-14.4,-9.6,-11.6"/);
  assert.equal((svg.match(/data-role="light-fixture"/g)||[]).length,3);
  assert.match(svg, /data-world-position="-10.8,17.6,-13.2"><circle cx="170.75" cy="209.25"/);
  assert.match(svg, /照明 1 组 \/ 灯具 3 盏/);
  assert.equal(drawingSummaryR828(floor).fixtures.length,3);
});

test('R828 drawings escape all dynamic XML and keep incomplete A1 route and lighting limits', () => {
  const svg = renderInteriorPlanR828({...floor,name:['研发 <A&B> "suite"'],interiorUpdates:[{...floor.interiorUpdates[0],name:'读取 <xml>',description:'A&B <desk> "tag"'}]});
  assert.equal(escapeSvg(`A<&>"'`),'A&lt;&amp;&gt;&quot;&apos;');
  assert.match(svg,/研发 &lt;A&amp;B&gt; &quot;suite&quot;/);
  assert.match(svg,/data-update-id="READING&amp;1"/);
  assert.match(svg,/A1 现有记录缺完整功能分区/);
  assert.match(svg,/本层无已声明路径数据，仅核对局部几何/);
  assert.match(svg,/不代表全层通行、疏散或无障碍验证/);
  assert.match(svg,/照度、眩光、安装、配电、消防及无障碍待专业复核/);
  assert.doesNotMatch(svg,/全层通行检查通过|恢复 R8\.2\.4 基线布局/);
  const partialRoutes = renderInteriorPlanR828({...floor,routes:[{id:'AUTHORIZED_CROSS_TOWER'}],interiorScope:{routeCoverage:'DECLARED_ROUTE_SEGMENTS_ONLY',fullBfsVerified:false}});
  assert.match(partialRoutes,/本层仅核对已声明路径片段与局部几何/);
  assert.match(partialRoutes,/&quot;fullBfsVerified&quot;:false/);
});

test('Unchanged floors and missing plans are explicit, without an invented footprint or accepted SV1', () => {
  const svg = renderInteriorPlanR828({id:'a2f23',tower:'A2',floor:23,name:['文化交流'],items:[]});
  assert.match(svg,/沿用 R8\.2\.7，无本次办公室内更新/);
  assert.match(svg,/缺少完整平面边界，未绘制推测底图/);
  assert.match(svg,/本层完整平面未覆盖/);
  assert.match(svg,/SV1 货梯方案继续撤回/);
  assert.doesNotMatch(svg,/data-role="recorded-floor-boundary"/);
  assert.throws(()=>renderInteriorPlanR828({...floor,polygon:[]}),/without a recorded floor polygon/);
});

test('Malformed update coordinates fail and group-only lighting never invents three fixture locations', () => {
  assert.throws(()=>renderInteriorPlanR828({...floor,interiorUpdates:[{...floor.interiorUpdates[0],afterRect:[1,2,0,3]}]}),/invalid after-update/);
  assert.throws(()=>renderInteriorPlanR828({...floor,interiorLighting:[{id:'X',fixtureCount:1,fixtures:[{position:[NaN,2,3]}]}]}),/invalid light fixture/);
  const svg = renderInteriorPlanR828({...floor,interiorLighting:[{id:'GROUP',fixtureCount:3,position:[-11,19.03,-13]}]});
  assert.match(svg,/空心点仅为灯组中心/);
  assert.equal((svg.match(/data-role="light-group-centre"/g)||[]).length,1);
  assert.equal((svg.match(/data-role="light-fixture"/g)||[]).length,0);
  assert.equal(drawingSummaryR828({...floor,interiorLighting:[]}).fixtureCount,0);
  assert.throws(()=>drawingSummaryR828({...floor,interiorLighting:[{...floor.interiorLighting[0],fixtureCount:2}]}),/fixture count does not match/);
});

test('Retained bridge drawings preserve professional and egress limits and point to R828 validation', () => {
  const previous = '<svg><g><text>R8.2.7 桥廊不计为必要疏散出口 待结构/消防/电梯专业确认 验证/R827/bridge-geometry.json</text><path data-role="fire-separation"/></g></svg>';
  const svg = retainBridgeDrawingR828(previous);
  assert.match(svg,/R8\.2\.8/);
  assert.match(svg,/沿用 R8\.2\.7 桥廊；本次无桥廊几何更新/);
  assert.match(svg,/验证\/R828\/bridge-geometry\.json/);
  assert.match(svg,/data-role="fire-separation"/);
  assert.match(svg,/桥廊不计为必要疏散出口/);
  assert.throws(()=>retainBridgeDrawingR828('<svg><g>broken</g></svg>'),/incomplete/);
});

test('Every published R828 drawing matches the actual plan update and fixture inventory', () => {
  const root = new URL('../', import.meta.url), plans = JSON.parse(fs.readFileSync(new URL('数据/R828/plans.json', root), 'utf8'));
  const drawingDirectory = new URL('图纸/R828/', root), publishedDirectory = new URL('发布/drawings/R828/', root);
  assert.equal(fs.readdirSync(drawingDirectory).filter(name=>name.endsWith('.svg')).length,plans.length + 1);
  let updates = 0, fixtures = 0;
  for (const plan of plans) {
    const svg = fs.readFileSync(new URL(plan.id + '.svg', drawingDirectory), 'utf8');
    assert.equal(svg,fs.readFileSync(new URL(plan.id + '.svg', publishedDirectory), 'utf8'));
    if (plan.id.startsWith('link')) { assert.match(svg,/沿用 R8\.2\.7 桥廊/); continue; }
    const summary = drawingSummaryR828(plan);
    assert.equal((svg.match(/data-role="after-update"/g)||[]).length,summary.updates.length,plan.id);
    assert.equal((svg.match(/data-role="update-number"/g)||[]).length,summary.updates.length,plan.id);
    assert.equal((svg.match(/data-role="light-fixture"/g)||[]).length,summary.fixtures.length,plan.id);
    assert.match(svg,/&quot;fullBfsVerified&quot;:false/);
    if (!summary.updates.length) assert.match(svg,/沿用 R8\.2\.7，无本次办公室内更新/);
    for (const fixture of summary.fixtures) {
      const coordinates = fixture.position.map(value=>Number(value.toFixed(3))).join(',');
      assert.ok(svg.includes('data-world-position="'+coordinates+'"'),plan.id+' fixture coordinates');
    }
    updates += summary.updates.length; fixtures += summary.fixtures.length;
  }
  const report = JSON.parse(fs.readFileSync(new URL('验证/R828/drawings.json', root), 'utf8'));
  assert.equal(report.furnitureUpdates,updates);assert.equal(report.fixtureCount,fixtures);
  assert.equal(report.professionalApproval,false);
});
