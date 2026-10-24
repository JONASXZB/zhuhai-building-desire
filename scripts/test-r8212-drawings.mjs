import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {escapeSvgR8212,executiveDrawingSummaryR8212,executivePlanProjectionR8212,renderExecutivePlanR8212} from '../源文件/r8212-plan-svg.mjs';

const offices=['PROJECT','FOCUS',...Array.from({length:6},(_,i)=>'DIRECTOR_'+i)];
const plan={id:'a2f20',tower:'A2',floor:20,polygon:[[46,-18],[78,-18],[84,-12],[84,14],[80,18],[46,18]],fixedWorkstations:10,zones:offices.map((id,i)=>({id,poly:[[46+i,-18],[47+i,-18],[47+i,-14],[46+i,-14]],name:id})),items:[{id:'CEO_DESK',zone:'PROJECT',rect:[55.9,-17.01,59.05,-13.925],operationRect:[57.5,-17.1,58.5,-16.1]}],doors:[{id:'PROJECT_ENTRY',hinge:[57.35,-10],shutEnd:[58.65,-10],width:1.3}],columns:[{rect:[60.775,-17.325,61.225,-16.875]}],workstations:[...offices.map((id,i)=>({id,type:'FIXED',seats:1,center:[47+i,-15]})),{id:'ASSISTANTS',type:'FIXED',seats:2,center:[79,-2.15]}],routes:[{id:'WEST_DIRECTORS',width:1.2,points:[[55,0],[52.8,0],[52.8,-15.5]]}]};
const study={addedComponents:[{id:'CEO_SCREEN',kind:'display',zone:'PROJECT',rect:[57.5,-15.3,58.5,-15.2],y:[.8,1.3]}],moves:[{assetId:'CEO_DESK',fromRect:[56.95,-15.975,60.1,-12.89],toRect:[55.9,-17.01,59.05,-13.925]}],changes:[{id:'CEO_WORK',summary:'办公方向调整'}],meetingChairs:Object.entries({BOARDROOM_16:16,STRATEGY_12:12,CEO_MEETING_4:4}).flatMap(([group,count],index)=>Array.from({length:count},(_,i)=>({id:group+'-'+i,group,rect:[62+index,i*.7-17,62.5+index,i*.7-16.5]})))};

test('R8212 diagram uses world metres for current objects, source movements and actual chairs',()=>{
  const p=executivePlanProjectionR8212(plan.polygon),svg=renderExecutivePlanR8212(plan,study);
  assert.equal(p.scale,790/38);
  assert.equal(p.x(46),50);
  assert.equal(p.y(-18),170);
  assert.match(svg,/data-role="before-move" data-world-rect="56.95,-15.975,60.1,-12.89"/);
  assert.match(svg,/data-role="after-move" data-world-rect="55.9,-17.01,59.05,-13.925"/);
  assert.match(svg,/data-role="added-component" data-world-rect="57.5,-15.3,58.5,-15.2"/);
  assert.equal((svg.match(/data-role="actual-meeting-chair"/g)||[]).length,32);
  assert.equal((svg.match(/data-role="fixed-workstation"/g)||[]).length,9);
  assert.match(svg,/data-fixed-posts="2"/);
  assert.match(svg,/data-role="metric-scale" data-metres="5"/);
});

test('R8212 scope and staffing fail closed and never fabricate chair locations from seats',()=>{
  for(const bad of [{...plan,id:'a2f19',floor:19},{...plan,tower:'A1'},{...plan,fixedWorkstations:11}]) assert.throws(()=>executiveDrawingSummaryR8212(bad,study),/limited to A2 20F|staffing/);
  assert.throws(()=>executiveDrawingSummaryR8212(plan,{...study,meetingChairs:undefined}),/actual chair footprints/);
  assert.throws(()=>executiveDrawingSummaryR8212(plan,{...study,meetingChairs:study.meetingChairs.slice(0,-1)}),/requires 4 actual chairs/);
  assert.throws(()=>executiveDrawingSummaryR8212(plan,{...study,meetingChairs:[{...study.meetingChairs[0],rect:[0,0,0,1]},...study.meetingChairs.slice(1)]}),/invalid actual meeting chair/);
  assert.throws(()=>executiveDrawingSummaryR8212(plan,{...study,moves:[{assetId:'CEO_DESK',toRect:[1,1,2,2]}]}),/before\/after/);
  assert.throws(()=>executivePlanProjectionR8212([]),/complete 20F boundary/);
});

test('R8212 drawing explains seats, retained scope and professional limits',()=>{
  const svg=renderExecutivePlanR8212(plan,study),summary=executiveDrawingSummaryR8212(plan,study);
  assert.equal(summary.fixedWorkstations,10);
  assert.equal(summary.offices,8);
  assert.deepEqual(summary.meetingSeats,{BOARDROOM_16:16,STRATEGY_12:12,CEO_MEETING_4:4});
  assert.match(svg,/会议、访客及休息席不计入编制/);
  assert.match(svg,/22F \/ 23F \/ 24F 完整平面继续未覆盖/);
  assert.match(svg,/局部几何与已声明路径检查不等于全层 BFS/);
  assert.match(svg,/厕所保持R8211/);
  assert.match(svg,/待结构\/消防\/电梯专业确认/);
  assert.match(svg,/&quot;professionalApproval&quot;:false/);
  assert.match(svg,/&quot;fullFloorBfsVerified&quot;:false/);
  assert.doesNotMatch(svg,/已解决|合规通过|全层净空通过/);
});

test('R8212 dynamic SVG metadata is XML escaped',()=>{
  assert.equal(escapeSvgR8212(`A<&>"'`),'A&lt;&amp;&gt;&quot;&apos;');
  const svg=renderExecutivePlanR8212(plan,{...study,addedComponents:[{...study.addedComponents[0],id:'SCREEN"<&>',kind:'display <A&B>'}]});
  assert.match(svg,/data-component-id="SCREEN&quot;&lt;&amp;&gt;"/);
  assert.match(svg,/display &lt;A&amp;B&gt;/);
});

test('Published R8212 diagram matches accepted 20F data and preserves historical drawing references',()=>{
  const root=new URL('../',import.meta.url),read=path=>fs.readFileSync(new URL(path,root),'utf8');
  const plans=JSON.parse(read('数据/R8212/plans.json')),source=JSON.parse(read('数据/R8211/plans.json')),study=JSON.parse(read('数据/R8212/executive-study.json'));
  assert.equal(plans.length,50);
  const current=plans.find(plan=>plan.id==='a2f20'),summary=executiveDrawingSummaryR8212(current,study),svg=read('图纸/R8212/a2f20.svg');
  assert.equal(svg,renderExecutivePlanR8212(current,study));
  for(const path of ['发布/drawings/R8212/a2f20.svg','预览图/R8212/a2f20-plan.svg','发布/previews/R8212/a2f20-plan.svg']) assert.equal(read(path),svg);
  assert.equal((svg.match(/data-role="actual-meeting-chair"/g)||[]).length,32);
  assert.equal((svg.match(/data-role="added-component"/g)||[]).length,summary.addedComponents);
  for(const prior of source.filter(plan=>plan.id!=='a2f20')){
    const after=plans.find(plan=>plan.id===prior.id);
    assert.ok(after,'Retain every other source floor record');
    for(const key of ['items','workstations','zones','doors','publicToilets']) assert.deepEqual(after[key],prior[key],`${prior.id} ${key} must remain unchanged`);
  }
  const report=JSON.parse(read('验证/R8212/drawings.json'));
  assert.equal(report.drawings,1);
  assert.equal(report.fixedWorkstations,10);
  assert.equal(report.meetingChairs,32);
  assert.equal(report.otherFloorDrawings,'RETAINED_UNCHANGED');
});
