import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {guardR827FirstFrame,downgradeR827FirstFrame} from '../源文件/r827-render-readiness.mjs';
import {renderRestoredPlan,renderBridgeOverview} from '../源文件/r827-plan-svg.mjs';
import {createRenderCadence} from '../源文件/r827-render-cadence.mjs';

test('Static models skip redraws and real control changes resume drawing', () => {
  let changed=false,updates=0;
  const c=createRenderCadence({updateControls:()=>{updates++;return changed;}});
  assert.equal(c.shouldRender(0),true);
  assert.equal(c.shouldRender(1),false);
  assert.equal(updates,1);
  changed=true;
  assert.equal(c.shouldRender(2),true);
  changed=false;
  assert.equal(c.shouldRender(3),false);
  c.invalidate('floor-selection');
  assert.equal(c.shouldRender(4),true);
  assert.equal(c.stats.rendered,3);
  assert.equal(c.stats.skipped,2);
});

test('Animation, frame limits and blocked dialogs preserve pending redraws', () => {
  let animating=false,blocked=false;
  const c=createRenderCadence({isAnimating:()=>animating,isBlocked:()=>blocked,minFrameInterval:40});
  assert.equal(c.shouldRender(0),true);
  c.invalidate('layer-change');
  assert.equal(c.shouldRender(20),false);
  assert.equal(c.dirty,true);
  blocked=true;
  assert.equal(c.shouldRender(60),false);
  assert.equal(c.dirty,true);
  blocked=false;
  assert.equal(c.shouldRender(61),true);
  animating=true;
  assert.equal(c.shouldRender(102),true);
  animating=false;
  assert.equal(c.shouldRender(143),false);
});

test('The current R827 entry waits for real readiness even when historical R826 data is disabled', () => {
  const source = 'function sn(){requestAnimationFrame(sn),draw()}';
  const result = guardR827FirstFrame(source);
  const context = {window:{R826_DATA:null,R827_DATA:{version:'R8.2.7'}},document:{body:{dataset:{}}},scheduled:0,drawn:0};
  context.requestAnimationFrame=()=>context.scheduled++;
  context.draw=()=>context.drawn++;
  vm.runInNewContext(result+';sn();', context);
  assert.equal(context.scheduled,1);
  assert.equal(context.drawn,0);
  context.document.body.dataset.r7Ready='true';
  vm.runInNewContext('sn()',context);
  assert.equal(context.drawn,1);
  assert.equal(guardR827FirstFrame(result),result);
});

test('A changed frame anchor or misplaced guard fails rather than silently leaving the renderer unguarded', () => {
  assert.throws(()=>guardR827FirstFrame('function other(){requestAnimationFrame(other),draw()}'));
  const guarded=guardR827FirstFrame('function sn(){requestAnimationFrame(sn),draw()}');
  assert.throws(()=>guardR827FirstFrame(guarded+guarded));
  assert.throws(()=>guardR827FirstFrame(guarded.replace('window.R827_DATA','window.OTHER_DATA')));
});

test('Repeated builds migrate a prior R827 cache and retain one cadence guard', () => {
  const current=guardR827FirstFrame('function sn(){requestAnimationFrame(sn),draw()}');
  const previous=current.replace(/\/\*R827_RENDER_CADENCE\*\/.*?return;/,'');
  assert.equal(guardR827FirstFrame(previous),current);
  assert.equal(guardR827FirstFrame(downgradeR827FirstFrame(current)),current);
  assert.equal(current.split('/*R827_RENDER_CADENCE*/').length,2);
  assert.throws(()=>guardR827FirstFrame(current.replace('shouldRender()','tampered()')));
});

test('Restored floor plans show original furniture and explicitly omit the withdrawn shaft footprint', () => {
  const svg=renderRestoredPlan({id:'a2f26',tower:'A2',floor:26,name:['酒店客房','HOTEL'],polygon:[[46,-18],[86,-18],[86,18],[46,18]],items:[{rect:[67,-17,69,-15]}]});
  assert.match(svg,/酒店客房/);
  assert.match(svg,/当前原布局家具包络/);
  assert.match(svg,/货梯设计已撤回/);
  assert.doesNotMatch(svg,/SV1\s*\/|#9bc6b888|绿色：井道/);
  const missing=renderRestoredPlan({id:'a2f23',tower:'A2',floor:23,name:['完整平面未覆盖']});
  assert.match(missing,/本层完整平面未覆盖/);
});

test('The current overview is for retained bridges and keeps professional and egress limits', () => {
  const svg=renderBridgeOverview([{floor:22,elevation:82.8},{floor:25,elevation:94.5}]);
  assert.match(svg,/22F/);assert.match(svg,/25F/);
  assert.match(svg,/桥廊不计为必要疏散出口/);
  assert.match(svg,/待结构\/消防\/电梯专业确认/);
  assert.doesNotMatch(svg,/B2至30F|底坑|后勤闭环|运营方案指定货运使用SV1/);
});

test('Published entry data points to the withdrawn whole, disables legacy shaft overlays, and routes to R827', () => {
  const root=new URL('../',import.meta.url);
  const context={window:{}};
  vm.runInNewContext(fs.readFileSync(new URL('发布/data.js',root),'utf8'),context,{timeout:10000});
  const w=context.window,build=JSON.parse(fs.readFileSync(new URL('数据/R827/build.json',root),'utf8'));
  assert.equal(w.R827_DATA.version,'R8.2.7');
  assert.equal(w.R826_DATA,null);
  assert.equal(w.ASSETS['whole.glb'],build.whole);
  assert.equal(w.R82_DATA.shafts.candidates.length,0);
  assert.equal(w.R82_DATA.shafts.floors.length,0);
  assert.ok(w.R827_DATA.plans.every(p=>p.p0.shaftStatus==='WITHDRAWN'&&!p.p0.landing&&!p.focusViews?.SV1));
  assert.ok(w.CAMPUS_SPECIAL.some(v=>v.url.includes('R8.2.7')));
  assert.ok(!w.CAMPUS_SPECIAL.some(v=>v.url.includes('R8.2.6')));
});
