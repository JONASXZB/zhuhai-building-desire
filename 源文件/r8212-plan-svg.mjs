export const R8212_DRAWING_NOTE='待结构/消防/电梯专业确认';
export const escapeSvgR8212=value=>String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&apos;');
const finite=(values,length)=>Array.isArray(values)&&values.length===length&&values.every(Number.isFinite);
const validRect=rect=>finite(rect,4)&&rect[2]>rect[0]&&rect[3]>rect[1];
const metric=n=>Number(n.toFixed(3));
const label=(x,y,size,value,extra='')=>`<text x="${x}" y="${y}" font-size="${size}"${extra}>${escapeSvgR8212(value)}</text>`;
const meetingGroups={BOARDROOM_16:16,STRATEGY_12:12,CEO_MEETING_4:4};
const shortNames={CORE:'原核心筒 / 卫生间',RING:'公共环廊',CREATIVE:'阅读与等候',E1:'高管接待\n私密会客',E2:'董事会议 · 16席',ACCESS:'秘书与核验 · 2岗位',PROJECT:'CEO办公室 · 64㎡',MEET:'策略会议 · 12席',FOCUS:'CTO办公室\n32㎡',PANTRY:'咖啡饮料吧',LOUNGE:'休息客厅',WELLNESS:'按摩放松',EXEC_PASS_N:'内部走廊',EXEC_PASS_S:'内部走廊'};
const componentNames={monitor:'工作显示屏与线盒', 'filing-cabinet':'主管资料柜','meeting-four':'CEO四席小会议组','strategy-av':'策略会议影音','board-credenza':'董事会议低柜'};

export function executivePlanProjectionR8212(polygon){
  if(!Array.isArray(polygon)||polygon.length<3||!polygon.every(p=>finite(p,2))) throw Error('R8212 requires the recorded complete 20F boundary');
  const xs=polygon.map(p=>p[0]),zs=polygon.map(p=>p[1]),minX=Math.min(...xs),minZ=Math.min(...zs);
  const extent=Math.max(Math.max(...xs)-minX,Math.max(...zs)-minZ);
  if(!(extent>0)) throw Error('R8212 floor boundary has no extent');
  const scale=790/extent;
  return {scale,x:x=>metric(50+(x-minX)*scale),y:z=>metric(170+(z-minZ)*scale)};
}

export function executiveDrawingSummaryR8212(plan,study){
  if(plan?.id!=='a2f20'||plan.tower!=='A2'||plan.floor!==20) throw Error('R8212 drawings are limited to A2 20F');
  if(!Array.isArray(plan.zones)||!plan.zones.length||!Array.isArray(plan.items)||!Array.isArray(plan.doors)||!Array.isArray(plan.columns)) throw Error('R8212 requires recorded zones, furniture, doors and columns');
  if(!study||!Array.isArray(study.addedComponents)||!Array.isArray(study.moves)||!Array.isArray(study.changes)) throw Error('R8212 executive study is incomplete');
  for(const component of study.addedComponents) if(!component.id||!validRect(component.rect)) throw Error('R8212 component has no valid actual footprint');
  for(const move of study.moves) if(!move.assetId||!validRect(move.fromRect)||!validRect(move.toRect)) throw Error('R8212 move has no valid before/after footprint');
  for(const item of plan.items) if(item.rect&&!validRect(item.rect)) throw Error('R8212 current item has invalid footprint');
  const fixedWorkstations=(plan.workstations||[]).filter(w=>w.type==='FIXED').reduce((sum,w)=>sum+w.seats,0);
  if(fixedWorkstations!==10||plan.fixedWorkstations!==10) throw Error('R8212 fixed staffing must remain 10');
  const offices=plan.zones.filter(zone=>zone.id==='PROJECT'||zone.id==='FOCUS'||/^DIRECTOR_[0-5]$/.test(zone.id));
  if(offices.length!==8) throw Error('R8212 requires the retained 8 offices');
  const chairs=study.meetingChairs||plan.meetingChairs;
  if(!Array.isArray(chairs)) throw Error('R8212 requires actual chair footprints; seat counts cannot invent positions');
  if(new Set(chairs.map(chair=>chair.id)).size!==chairs.length) throw Error('R8212 duplicate actual chair ID');
  for(const chair of chairs) if(!meetingGroups[chair.group]||!validRect(chair.rect)) throw Error('R8212 invalid actual meeting chair footprint');
  const meetingSeats=Object.fromEntries(Object.entries(meetingGroups).map(([group,expected])=>{
    const actual=chairs.filter(chair=>chair.group===group).length;
    if(actual!==expected) throw Error(`R8212 ${group} requires ${expected} actual chairs, received ${actual}`);
    return [group,actual];
  }));
  return {version:'R8.2.12',floorId:'a2f20',offices:offices.length,fixedWorkstations,meetingSeats,meetingChairs:chairs.length,addedComponents:study.addedComponents.length,moves:study.moves.length,changes:study.changes.length,drawings:1,professionalApproval:false,fullFloorBfsVerified:false};
}

export function renderExecutivePlanR8212(plan,study){
  const summary=executiveDrawingSummaryR8212(plan,study),p=executivePlanProjectionR8212(plan.polygon);
  const {x,y,scale}=p,points=poly=>poly.map(point=>`${x(point[0])},${y(point[1])}`).join(' ');
  const rect=(r,role,attrs='')=>{
    if(!validRect(r)) throw Error(`R8212 invalid ${role} rectangle`);
    return `<rect data-role="${role}" data-world-rect="${r.map(metric).join(',')}" x="${x(r[0])}" y="${y(r[1])}" width="${metric((r[2]-r[0])*scale)}" height="${metric((r[3]-r[1])*scale)}" ${attrs}/>`;
  };
  const line=(a,b,attrs='')=>`<path d="M ${x(a[0])} ${y(a[1])} L ${x(b[0])} ${y(b[1])}" fill="none" ${attrs}/>`;
  let svg=label(40,43,25,'HAI XU / R8.2.12 · A2 20F 高级管理层')+label(40,78,16,'全层家具平面 · 真实世界坐标 m · 楼面 +75.00m / 1342㎡');
  svg+=label(40,110,14,'8间办公室 · 10个固定岗位 · 董事16席 / 策略12席 / CEO小会4席');
  svg+=label(40,136,13,'会议、访客及休息席不计入编制；图示为概念家具平面，专业确认状态见页末。');
  svg+=`<polygon data-role="recorded-floor-boundary" data-world-polygon="${escapeSvgR8212(JSON.stringify(plan.polygon))}" points="${points(plan.polygon)}" fill="#fffdf9" stroke="#324c45" stroke-width="2.2"/>`;
  for(const zone of plan.zones){
    const poly=zone.poly||zone.polygon;
    if(!Array.isArray(poly)||poly.length<3||!poly.every(point=>finite(point,2))) throw Error(`R8212 invalid zone ${zone.id}`);
    const rings=[poly,...(zone.holes||[])],d=rings.map(ring=>`M ${ring.map(point=>`${x(point[0])} ${y(point[1])}`).join(' L ')} Z`).join(' ');
    const privateRoom=zone.kind==='private'||/^DIRECTOR_/.test(zone.id),fill=zone.id==='CORE'?'#dfe5e0':zone.kind==='corridor'||/^EXEC_PASS/.test(zone.id)?'#eaf0eb':privateRoom?'#f5f0e6':'none';
    svg+=`<path data-role="recorded-zone" data-zone-id="${escapeSvgR8212(zone.id)}" d="${d}" fill="${fill}" fill-rule="evenodd" stroke="${privateRoom?'#6c7269':'#b7c4b9'}" stroke-width="${privateRoom?2.4:1}"/>`;
  }
  for(const route of plan.routes||[]){
    if(!Array.isArray(route.points)||!route.points.every(point=>finite(point,2))||!Number.isFinite(route.width)) throw Error('R8212 invalid recorded route');
    svg+=`<polyline data-role="retained-declared-route" data-route-id="${escapeSvgR8212(route.id)}" points="${points(route.points)}" fill="none" stroke="#a9c5b5" stroke-width="${metric(route.width*scale)}" stroke-opacity=".25"/>`;
  }
  for(const item of plan.items.filter(item=>item.rect&&!/^AC_/.test(item.id))){
    svg+=rect(item.rect,'current-furniture',`data-item-id="${escapeSvgR8212(item.id)}" fill="#d4c7ad" fill-opacity=".72" stroke="#a29277" stroke-width=".8"`);
    if(item.operationRect) svg+=rect(item.operationRect,'recorded-operation-envelope','fill="none" stroke="#839b88" stroke-dasharray="3 2" stroke-width=".8"');
  }
  for(const move of study.moves){
    svg+=rect(move.fromRect,'before-move',`data-asset-id="${escapeSvgR8212(move.assetId)}" fill="none" stroke="#b57640" stroke-width="1.4" stroke-dasharray="5 3"`);
    svg+=rect(move.toRect,'after-move',`data-asset-id="${escapeSvgR8212(move.assetId)}" fill="none" stroke="#246954" stroke-width="2"`);
    const a=[(move.fromRect[0]+move.fromRect[2])/2,(move.fromRect[1]+move.fromRect[3])/2],b=[(move.toRect[0]+move.toRect[2])/2,(move.toRect[1]+move.toRect[3])/2];
    if(Math.hypot(a[0]-b[0],a[1]-b[1])>.05) svg+=line(a,b,'stroke="#b57640" stroke-width="1.5" marker-end="url(#move-arrow)"');
  }
  for(const component of study.addedComponents) svg+=rect(component.rect,'added-component',`data-component-id="${escapeSvgR8212(component.id)}" data-kind="${escapeSvgR8212(component.kind)}" fill="#70a58a" fill-opacity=".8" stroke="#1d604b" stroke-width="1"`);
  for(const chair of study.meetingChairs||plan.meetingChairs) svg+=rect(chair.rect,'actual-meeting-chair',`data-chair-id="${escapeSvgR8212(chair.id)}" data-group="${escapeSvgR8212(chair.group)}" fill="#bbd0cf" stroke="#315f65" stroke-width="1" rx="2"`);
  for(const column of plan.columns) svg+=rect(column.rect,'retained-column','fill="#354c43"');
  for(const door of plan.doors){
    if(!finite(door.hinge,2)||!finite(door.shutEnd,2)||!Number.isFinite(door.width)) throw Error('R8212 invalid recorded door');
    svg+=`<g data-role="retained-door" data-door-id="${escapeSvgR8212(door.id)}" data-width="${metric(door.width)}">`+line(door.hinge,door.shutEnd,'stroke="#fffdf9" stroke-width="5"')+line(door.hinge,door.shutEnd,'stroke="#597268" stroke-width="1.2"')+`<circle cx="${x(door.hinge[0])}" cy="${y(door.hinge[1])}" r="2" fill="#597268"/></g>`;
  }
  for(const wc of plan.publicToilets?.rooms||[]) svg+=rect(wc.rect,'retained-public-toilet','fill="none" stroke="#6b8d8c" stroke-width="1"');
  for(const workstation of plan.workstations||[]){
    if(workstation.type!=='FIXED') continue;
    if(!finite(workstation.center,2)) throw Error('R8212 fixed workstation lacks actual position');
    svg+=`<g data-role="fixed-workstation" data-workstation-id="${escapeSvgR8212(workstation.id)}" data-fixed-posts="${workstation.seats}"><circle cx="${x(workstation.center[0])}" cy="${y(workstation.center[1])}" r="7" fill="#315c80"/>`+label(x(workstation.center[0]),y(workstation.center[1])+3,9,String(workstation.seats),' text-anchor="middle" fill="white"')+'</g>';
  }
  for(const zone of plan.zones){
    if(/^EXEC_PASS/.test(zone.id)||zone.id==='RING') continue;
    const poly=zone.poly||zone.polygon,minX=Math.min(...poly.map(p=>p[0])),minZ=Math.min(...poly.map(p=>p[1]));
    const name=shortNames[zone.id]||String(Array.isArray(zone.name)?zone.name[0]:zone.name||zone.id).replace('首席','');
    name.split('\n').forEach((line,index)=>{svg+=label(x(minX)+7,y(minZ)+16+index*12,10,line,' fill="#395a4b" font-weight="bold"');});
  }
  const baseY=y(Math.max(...plan.polygon.map(point=>point[1])))+36;
  svg+=label(50,baseY,12,'世界 X → / Z ↓（图上方向），不推断地理北向。区域边界来自模型记录。');
  const sy=baseY+27;
  svg+=`<g data-role="metric-scale" data-metres="5"><path d="M 50 ${sy} h ${metric(5*scale)} M 50 ${sy-5} v 10 M ${metric(50+5*scale)} ${sy-5} v 10" stroke="#315448" stroke-width="2"/>`+label(50,sy+20,12,'0')+label(metric(50+5*scale),sy+20,12,'5m',' text-anchor="end"')+'</g>';
  const sx=885;let ly=177;
  svg+=label(sx,ly,18,'本轮实施与保留');ly+=32;
  for(const [color,name] of [['#d4c7ad','保留家具 / 当前占地'],['#70a58a','新增屏幕、线盒、资料柜及会议组'],['#b57640','移位前包络（虚线）'],['#246954','移位后包络（实线）'],['#bbd0cf','实际会议椅 · 32张'],['#315c80','固定岗位 · 数字为岗位数'],['#354c43','原柱 / 深色实心'],['#a9c5b5','已声明路径片段 / 非全层认证']]){
    svg+=`<rect x="${sx}" y="${ly-12}" width="16" height="13" fill="${color}"/>`+label(sx+25,ly,12,name);ly+=28;
  }
  ly+=10;
  const counts=new Map();for(const component of study.addedComponents) counts.set(component.kind,(counts.get(component.kind)||0)+1);
  svg+=label(sx,ly,15,`实际追加组件 ${summary.addedComponents} 组`);ly+=26;
  for(const [kind,count] of counts){svg+=label(sx,ly,12,`${componentNames[kind]||kind} × ${count}`);ly+=23;}
  ly+=13;
  for(const line of ['CEO桌组：旋转及平移，原资源保留','CEO访客组：移到入口侧接待区','CEO小会：由单桌落实为桌＋4张椅','董事16席、策略12席保留','8办公室＋秘书2岗位＝10固定岗位','访客/会议/休息席不计入固定编制']){svg+=label(sx,ly,12,line);ly+=25;}
  ly+=15;
  for(const line of ['仅本层家具与配套改动；厕所保持R8211。','原墙、门洞、核心筒、柱及幕墙保留。','旧组解除引用，历史几何资源不删除。','家具包络可重叠表示屏幕位于桌面上；','是否碰撞以实际高度及三角面检查为准。']){svg+=label(sx,ly,12,line);ly+=24;}
  const noteY=Math.max(sy+60,ly+30),notes=['本图只新绘 A2 20F；其他楼层图纸保留。A2 22F / 23F / 24F 完整平面继续未覆盖。','局部几何与已声明路径检查不等于全层 BFS、疏散、无障碍、照度、声学或配电认证。','SV1 继续 WITHDRAWN / 已撤回；桥廊不计为必要疏散出口。'+R8212_DRAWING_NOTE+'。'];
  notes.forEach((note,index)=>{svg+=label(40,noteY+index*25,12,note);});
  svg+=`<metadata>${escapeSvgR8212(JSON.stringify({...summary,source:'数据/R8212/plans.json + executive-study.json',units:'m',includedFloors:[20],excludedIncompleteFloors:[22,23,24]}))}</metadata>`;
  const height=noteY+95;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1300" height="${height}" viewBox="0 0 1300 ${height}"><defs><marker id="move-arrow" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto"><path d="M0 0 L0 6 L7 3 Z" fill="#b57640"/></marker></defs><rect width="1300" height="${height}" fill="#f6f5ee"/><g font-family="Arial, PingFang SC, sans-serif" fill="#274f43">${svg}</g></svg>`;
}
