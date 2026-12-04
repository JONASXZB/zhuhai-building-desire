import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {escapeSvgR8211,publicWcDrawingSummaryR8211,renderPublicToiletsR8211,toiletPlanProjectionR8211} from '../源文件/r8211-plan-svg.mjs';

const template={
  rooms:[{id:'M',label:'男卫生间',rect:[56.3,-.95,60.45,1.35]},{id:'F',label:'女卫生间',rect:[60.65,-.95,64.8,1.35]},{id:'A',label:'独立无障碍卫生间',rect:[65,-.95,67.45,1.35]}],
  fixtures:[{id:'A-WC',room:'A',role:'wc',label:'坐便器',footprint:[65.13,.72,65.75,1.1],bounds:[65.13,.1,.72,65.75,.8,1.1]},{id:'F-BASIN',room:'F',role:'basin',label:'洗手盆',footprint:[64.15,-.5,64.65,.1]}],
  probes:[{id:'A-TURN',room:'A',type:'circle',center:[66.6,.5],radius:.75,yRange:[.05,1.2]},{id:'A-TRANSFER',room:'A',type:'box',bounds:[65.12,.05,-.15,66.32,1.2,.72]}],
  entryDoors:[{id:'M-ENTRY',room:'M',width:1,opening:[57.875,-1.085,58.875,-.875],closedZ:-1.052},{id:'F-ENTRY',room:'F',width:1,opening:[62.225,-1.085,63.225,-.875],closedZ:-1.052},{id:'A-ENTRY',room:'A',width:1,opening:[65.725,-1.085,66.725,-.875],closedZ:-1.052}]
};
const maleFemaleTemplate={...template,rooms:template.rooms.filter(room=>room.id!=='A'),fixtures:template.fixtures.filter(fixture=>fixture.room!=='A'),probes:template.probes.filter(probe=>probe.room!=='A'),entryDoors:template.entryDoors.filter(door=>door.room!=='A')};

test('R8211 fixtures, openings and circle share the recorded world x/z projection',()=>{
  const p=toiletPlanProjectionR8211(),svg=renderPublicToiletsR8211(template);
  assert.equal(p.scale,112);
  assert.equal(p.x(56.15),75);
  assert.equal(p.y(1.55),200);
  assert.match(svg,/data-fixture-id="A-WC"/);
  assert.match(svg,/data-world-rect="65.13,0.72,65.75,1.1"/);
  assert.match(svg,/data-world-center="66.6,0.5" data-radius="0.75" cx="1245.4" cy="317.6" r="84"/);
  assert.match(svg,/data-opening="65.725,-1.085,66.725,-0.875" data-width="1"/);
  assert.equal((svg.match(/data-role="recorded-fixture"/g)||[]).length,template.fixtures.length);
  assert.equal((svg.match(/data-role="entrance-slider"/g)||[]).length,3);
});

test('R8211 local drawings state the incomplete floor scope and never imply professional certification',()=>{
  const normal=renderPublicToiletsR8211(maleFemaleTemplate,{floorId:'a2f7',floor:7,coverage:'LOCAL_PUBLIC_WC',retainedRooms:template.rooms.filter(room=>room.id==='A')});
  const partial=renderPublicToiletsR8211(maleFemaleTemplate,{floorId:'a2b1',floor:-1,coverage:'CORE_ONLY'});
  assert.match(normal,/7F 公共卫生间局部平面/);
  assert.match(normal,/未完成全层 BFS、消防或无障碍认证/);
  assert.match(normal,/22F \/ 23F \/ 24F：缺完整平面，本轮不新增厕所并明确未覆盖/);
  assert.match(partial,/B1：仅覆盖核心筒男\/女厕/);
  assert.match(normal,/data-role="retained-unmodified-reserve" data-world-rect="65,-0.95,67.45,1.35"/);
  assert.match(normal,/保留原状/);
  assert.doesNotMatch(normal,/data-fixture-id="A-WC"/);
  assert.match(partial,/48 间酒店客房浴室保留/);
  assert.match(partial,/待结构\/消防\/电梯专业确认/);
  assert.match(partial,/&quot;professionalApproval&quot;:false/);
  assert.match(partial,/&quot;fullFloorVerified&quot;:false/);
  assert.doesNotMatch(normal,/已解决|无障碍达标|全层净空通过/);
  for(const floor of [0,22,23,24]) assert.throws(()=>renderPublicToiletsR8211(template,{floor}),/excluded or invalid/);
  assert.throws(()=>renderPublicToiletsR8211(template,{floor:7}),/limited to 1F/);
});

test('R8211 missing or malformed geometry fails instead of inventing a drawing position',()=>{
  assert.throws(()=>publicWcDrawingSummaryR8211({...template,rooms:[]}),/two or three recorded/);
  assert.throws(()=>renderPublicToiletsR8211({...template,fixtures:[{...template.fixtures[0],footprint:[2,0,1,3]}]}),/invalid fixture footprint/);
  assert.throws(()=>renderPublicToiletsR8211({...template,probes:[{...template.probes[0],center:[NaN,0]}]}),/invalid circle probe/);
  assert.throws(()=>renderPublicToiletsR8211({...template,probes:[{id:'bad',room:'A',type:'box',bounds:[1,0,2,0,1,3]}]}),/invalid box probe/);
  assert.throws(()=>renderPublicToiletsR8211({...template,entryDoors:[{...template.entryDoors[0],room:'MISSING'}]}),/invalid entrance opening/);
});

test('R8211 XML escapes dynamic fixture, room, door and coverage metadata',()=>{
  assert.equal(escapeSvgR8211(`A<&>"'`),'A&lt;&amp;&gt;&quot;&apos;');
  const svg=renderPublicToiletsR8211({...template,rooms:[{...template.rooms[0],label:'男厕 <A&B>'},...template.rooms.slice(1)],fixtures:[{...template.fixtures[0],id:'WC"<&>'}]},{coverage:'<pending>'});
  assert.match(svg,/男厕 &lt;A&amp;B&gt;/);
  assert.match(svg,/data-fixture-id="WC&quot;&lt;&amp;&gt;"/);
  assert.match(svg,/&quot;coverage&quot;:&quot;&lt;pending&gt;&quot;/);
});

test('Published R8211 drawings are generated from all 29 current floor records and actual component inventory',()=>{
  const root=new URL('../',import.meta.url), studyPath=new URL('数据/R8211/toilet-study.json',root);
  assert.ok(fs.existsSync(studyPath),'Run model build and draw before the committed-artifact checks');
  const study=JSON.parse(fs.readFileSync(studyPath,'utf8'));
  const plans=JSON.parse(fs.readFileSync(new URL('数据/R8211/plans.json',root),'utf8'));
  const summary=publicWcDrawingSummaryR8211(study.template);
  assert.equal(study.updatedFloors.length,29);
  assert.deepEqual(study.updatedFloors.filter(floor=>[22,23,24].includes(floor.floor)),[]);
  const standard=fs.readFileSync(new URL('预览图/R8211/a2-public-wc-plan.svg',root),'utf8');
  assert.equal(standard,fs.readFileSync(new URL('发布/previews/R8211/a2-public-wc-plan.svg',root),'utf8'));
  assert.equal((standard.match(/data-role="recorded-fixture"/g)||[]).length,summary.fixtures);
  assert.equal((standard.match(/data-role="recorded-clearance-(?:circle|box)"/g)||[]).length,summary.probes);
  for(const floor of study.updatedFloors){
    const svg=fs.readFileSync(new URL('图纸/R8211/'+floor.id+'.svg',root),'utf8');
    assert.equal(svg,fs.readFileSync(new URL('发布/drawings/R8211/'+floor.id+'.svg',root),'utf8'));
    assert.match(svg,new RegExp('&quot;floorId&quot;:&quot;'+floor.id+'&quot;'));
    const actual=publicWcDrawingSummaryR8211(plans.find(plan=>plan.id===floor.id).publicToilets);
    assert.equal((svg.match(/data-role="recorded-fixture"/g)||[]).length,actual.fixtures);
    if(floor.floor!==1) assert.match(svg,/本轮未覆盖/);
  }
  const report=JSON.parse(fs.readFileSync(new URL('验证/R8211/drawings.json',root),'utf8'));
  assert.equal(report.drawings,30);
  assert.equal(report.updatedFloors,29);
  assert.equal(report.publicRooms,59);
  assert.equal(report.fixtures,summary.fixtures);
  assert.equal(report.professionalApproval,false);
  assert.equal(report.fullFloorVerified,false);
});
