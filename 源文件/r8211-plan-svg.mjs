export const R8211_DRAWING_NOTE = '概念几何；洁具数量、无障碍、给排水、通风、照明及防火待专业确认';
export const escapeSvgR8211 = value => String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');
const metric = value => Number(value.toFixed(4));
const finite = (value, length) => Array.isArray(value) && value.length === length && value.every(Number.isFinite);
const validRect = value => finite(value, 4) && value[2] > value[0] && value[3] > value[1];
const coords = value => value.map(metric).join(',');
const label = (x, y, size, value, extra = '') => `<text x="${x}" y="${y}" font-size="${size}"${extra}>${escapeSvgR8211(value)}</text>`;
const line = (x1, y1, x2, y2, extra = '') => `<path d="M ${x1} ${y1} L ${x2} ${y2}" fill="none"${extra}/>`;
export const publicWcFloorLabelR8211 = floor => floor < 0 ? `B${Math.abs(floor)}` : `${floor}F`;

/** A common world x/z projection. SVG north/up corresponds to positive world z. */
export function toiletPlanProjectionR8211() {
  const scale = 112;
  return {scale, x: value => metric(75 + (value - 56.15) * scale), y: value => metric(200 + (1.55 - value) * scale)};
}

function validateTemplate(template) {
  if (!template || !Array.isArray(template.rooms) || ![2,3].includes(template.rooms.length)) throw Error('R8211 drawing needs two or three recorded public WC rooms');
  const rooms = template.rooms;
  if (new Set(rooms.map(room => room.id)).size !== rooms.length) throw Error('R8211 drawing room IDs must be unique');
  const ids = new Set(rooms.map(room => room.id));
  for (const room of rooms) if (!validRect(room.rect)) throw Error(`R8211 invalid room rectangle: ${room.id}`);
  if (!Array.isArray(template.fixtures) || !Array.isArray(template.probes) || !Array.isArray(template.entryDoors)) throw Error('R8211 drawing needs actual fixtures, probes and entry doors');
  for (const fixture of template.fixtures) {
    if (!ids.has(fixture.room) || !validRect(fixture.footprint)) throw Error(`R8211 invalid fixture footprint: ${fixture.id}`);
  }
  for (const probe of template.probes) {
    if (!ids.has(probe.room)) throw Error(`R8211 invalid probe room: ${probe.id}`);
    if (probe.type === 'circle') {
      if (!finite(probe.center, 2) || !(probe.radius > 0) || !Number.isFinite(probe.radius)) throw Error(`R8211 invalid circle probe: ${probe.id}`);
    } else if (probe.type === 'box') {
      if (!finite(probe.bounds, 6) || !validRect([probe.bounds[0], probe.bounds[2], probe.bounds[3], probe.bounds[5]])) throw Error(`R8211 invalid box probe: ${probe.id}`);
    } else throw Error(`R8211 unsupported probe type: ${probe.type}`);
  }
  for (const door of template.entryDoors) if (!ids.has(door.room) || !validRect(door.opening) || !(door.width > 0)) throw Error(`R8211 invalid entrance opening: ${door.id}`);
  return template;
}

export function publicWcDrawingSummaryR8211(template) {
  validateTemplate(template);
  const fixturesByRoom = Object.fromEntries(template.rooms.map(room => [room.id, template.fixtures.filter(fixture => fixture.room === room.id).length]));
  return {rooms:template.rooms.length,fixtures:template.fixtures.length,probes:template.probes.length,entranceDoors:template.entryDoors.length,fixturesByRoom,professionalApproval:false,fullFloorVerified:false};
}

/** Draw only recorded local WC geometry. This intentionally is not a complete floor plan. */
export function renderPublicToiletsR8211(template, {floorId = 'a2-standard',floor = null,coverage = 'STANDARD_TEMPLATE',updatedFloors = [],retainedRooms = []} = {}) {
  const summary = publicWcDrawingSummaryR8211(template);
  if (floor !== null && (!Number.isInteger(floor) || [0,22,23,24].includes(floor))) throw Error('R8211 excluded or invalid floor cannot be drawn as an implemented WC plan');
  if (floor !== null && floor !== 1 && template.rooms.some(room=>room.id==='A')) throw Error('R8211 new independent accessible WC is limited to 1F');
  for(const room of retainedRooms) if (!validRect(room.rect) || template.rooms.some(active=>active.id===room.id)) throw Error('R8211 invalid or duplicated retained reserve');
  const projection = toiletPlanProjectionR8211(), {x,y,scale} = projection;
  const sheetHeight = 1210;
  const roomColors = {M:'#e4edee',F:'#ede8e0',A:'#e4ece2'};
  const coreOnly = floor !== null && [-2,-1,26,27,28,29,30].includes(floor);
  const floorTitle = floor === null ? '标准公共卫生间' : `${publicWcFloorLabelR8211(floor)} 公共卫生间局部平面`;
  let body = label(60, 58, 32, `HAI XU / R8.2.11 · A2 ${floorTitle}`, ' font-weight="700"');
  body += label(60, 98, 19, '原核心筒预留内补建 · 墙体与 1.00m 原入口位置保留 · 图中为世界坐标 x/z，单位 m');
  body += label(60, 132, 17, R8211_DRAWING_NOTE, ' fill="#8b6544"');
  const drawRect = (rect, role, extra = '') => `<rect data-role="${role}" data-world-rect="${coords(rect)}" x="${x(rect[0])}" y="${y(rect[3])}" width="${metric((rect[2]-rect[0])*scale)}" height="${metric((rect[3]-rect[1])*scale)}" ${extra}/>`;
  const dimension = (a, b, py, value, role) => `<g data-role="${role}">${line(x(a),py,x(b),py,' stroke="#66796d"')}${line(x(a),py-6,x(a),py+6,' stroke="#66796d"')}${line(x(b),py-6,x(b),py+6,' stroke="#66796d"')}${label((x(a)+x(b))/2,py-9,16,value,' text-anchor="middle" fill="#567063"')}</g>`;

  // The passage is cropped only for drawing width; its full recorded rectangle remains metadata.
  const passage = [56.15,-2.65,71.85,-1.1], croppedPassage = [56.15,-2.65,67.65,-1.1];
  body += drawRect(croppedPassage,'retained-service-passage','fill="#e2e5df" stroke="#a2ada4" stroke-dasharray="7 4"');
  body += label(85, y(-1.72), 22, '既有服务通道 · 保留净宽 1.55m', ' font-weight="700"');
  body += label(85, y(-2.16), 16, '横向通道继续延伸至 x=71.85；图中裁切，不新增井道。');
  body += `<path d="M ${x(66.95)} ${y(-2.32)} H ${x(67.48)} l -10 -6 m 10 6 l -10 6" fill="none" stroke="#708373" stroke-width="2"/>`;

  for(const room of retainedRooms){
    body += drawRect(room.rect,'retained-unmodified-reserve',`data-room-id="${escapeSvgR8211(room.id)}" fill="#eeefe8" stroke="#a5afa4" stroke-width="2" stroke-dasharray="6 5"`);
    const cx=x((room.rect[0]+room.rect[2])/2),cy=y((room.rect[1]+room.rect[3])/2);
    body += label(cx,177,21,room.label||room.name||room.id,' text-anchor="middle" fill="#7a887c"');
    body += label(cx,cy-14,20,'保留原状',' text-anchor="middle" fill="#7a887c"');
    body += label(cx,cy+18,17,'本轮未覆盖',' text-anchor="middle" fill="#7a887c"');
    body += label(cx,cy+48,13,'未添加本版洁具或门',' text-anchor="middle" fill="#7a887c"');
  }

  for (const room of template.rooms) {
    const rect = room.rect, door = template.entryDoors.find(item => item.room === room.id), opening = door?.opening;
    const roomName = room.label || room.name || room.id;
    body += drawRect(rect,'retained-room-reserve',`data-room-id="${escapeSvgR8211(room.id)}" fill="${roomColors[room.id] || '#e7ece4'}" stroke="none"`);
    const walls = `${line(x(rect[0]),y(rect[1]),x(rect[0]),y(rect[3]))}${line(x(rect[0]),y(rect[3]),x(rect[2]),y(rect[3]))}${line(x(rect[2]),y(rect[3]),x(rect[2]),y(rect[1]))}`;
    body += `<g data-role="retained-walls" data-room-id="${escapeSvgR8211(room.id)}" stroke="#42584c" stroke-width="${metric(.15*scale)}" stroke-linecap="butt">${walls}`;
    if (opening) body += line(x(rect[0]),y(rect[1]),x(opening[0]),y(rect[1])) + line(x(opening[2]),y(rect[1]),x(rect[2]),y(rect[1]));
    else body += line(x(rect[0]),y(rect[1]),x(rect[2]),y(rect[1]));
    body += '</g>';
    body += label(x((rect[0]+rect[2])/2),177,21,roomName,' text-anchor="middle" font-weight="700"');
    if (room.id==='A') body += label(x((rect[0]+rect[2])/2),153,14,'仅 1F 本轮新建',' text-anchor="middle" fill="#8b6544"');
    body += dimension(rect[0],rect[2],210,`${metric(rect[2]-rect[0]).toFixed(2)}m 原预留`,'reserve-width-dimension');
  }

  // Probes are spatial test envelopes, never rooms, furniture or a compliance result.
  for (const probe of template.probes) {
    if (probe.type === 'circle') {
      body += `<circle data-role="recorded-clearance-circle" data-probe-id="${escapeSvgR8211(probe.id)}" data-world-center="${coords(probe.center)}" data-radius="${metric(probe.radius)}" cx="${x(probe.center[0])}" cy="${y(probe.center[1])}" r="${metric(probe.radius*scale)}" fill="#b9d4a8" fill-opacity=".22" stroke="#69925a" stroke-width="2" stroke-dasharray="7 4"/>`;
      body += label(x(probe.center[0]),y(probe.center[1])-4,15,`Φ${metric(probe.radius*2).toFixed(2)}m`,' text-anchor="middle" fill="#547449"');
      body += label(x(probe.center[0]),y(probe.center[1])+17,13,'转身检查包络',' text-anchor="middle" fill="#547449"');
    } else {
      const rect = [probe.bounds[0],probe.bounds[2],probe.bounds[3],probe.bounds[5]];
      body += drawRect(rect,'recorded-clearance-box',`data-probe-id="${escapeSvgR8211(probe.id)}" fill="#cad9bc" fill-opacity=".18" stroke="#8b9b75" stroke-width="1.2" stroke-dasharray="4 4"`);
    }
  }

  for (const fixture of template.fixtures) {
    const rect = fixture.footprint, cx = (rect[0]+rect[2])/2, cz = (rect[1]+rect[3])/2;
    const role = String(fixture.role || '').toLowerCase();
    const slim = Math.min(rect[2]-rect[0],rect[3]-rect[1]) < .10;
    const isDoor = /door/.test(role), isLight = /light/.test(role), isPartition = /partition/.test(role);
    const isFloor = role === 'floor-finish';
    const isAccessoryEnvelope = /paper|mirror|hygiene/.test(role);
    const fill = isFloor || isPartition || isAccessoryEnvelope ? 'none' : isDoor ? '#b78f59' : isLight ? '#e5c271' : /bar|rail/.test(role) ? '#718682' : '#fafbf6';
    body += drawRect(rect,'recorded-fixture',`data-fixture-id="${escapeSvgR8211(fixture.id)}" data-room-id="${escapeSvgR8211(fixture.room)}" data-fixture-role="${escapeSvgR8211(fixture.role)}" data-label="${escapeSvgR8211(fixture.label)}" fill="${fill}" fill-opacity="${isLight ? '.25' : '.92'}" stroke="${isFloor ? 'none' : isLight ? '#a58d54' : '#65796c'}" stroke-width="${slim ? '1.5' : '1.1'}"${isLight || isPartition || isAccessoryEnvelope ? ' stroke-dasharray="3 3"' : ''}`);
    if (/^(wc|toilet|accessible-wc|water-closet)$/.test(role)) {
      body += `<ellipse cx="${x(cx)}" cy="${y(cz)}" rx="${metric((rect[2]-rect[0])*scale*.26)}" ry="${metric((rect[3]-rect[1])*scale*.30)}" fill="none" stroke="#74867c" stroke-width="1.2"/>`;
    }
    if (/basin|wash/.test(role)) {
      body += `<ellipse cx="${x(cx)}" cy="${y(cz)}" rx="${metric((rect[2]-rect[0])*scale*.27)}" ry="${metric((rect[3]-rect[1])*scale*.28)}" fill="#d5e4df" stroke="#829b8e"/>`;
    }
  }

  for (const door of template.entryDoors) {
    const [a,,b] = door.opening, center = (a+b)/2, z = Number.isFinite(door.closedZ) ? door.closedZ : -.95;
    body += `<g data-role="entrance-slider" data-door-id="${escapeSvgR8211(door.id)}" data-opening="${coords(door.opening)}" data-width="${door.width}" stroke="#a2753f" stroke-width="3">${line(x(a),y(z),x(center),y(z))}${line(x(center),y(z),x(b),y(z))}</g>`;
    body += `<path data-role="slider-travel" d="M ${x(center-.03)} ${y(-1.24)} H ${x(a-.35)} l 7 -5 m -7 5 l 7 5 M ${x(center+.03)} ${y(-1.24)} H ${x(b+.35)} l -7 -5 m 7 5 l -7 5" fill="none" stroke="#a2753f" stroke-width="1.5"/>`;
    body += label(x(center),y(-1.44),14,`${door.width.toFixed(2)}m 中分双滑门`,' text-anchor="middle" fill="#856238"');
  }

  body += label(60, 710, 24, '建造内容与读图', ' font-weight="700"');
  const notes = [
    '男厕：1 个坐便隔间 + 1 个小便器 + 1 个洗手位；女厕：2 个坐便隔间 + 2 个洗手位。',
    template.rooms.some(room=>room.id==='A') ? '仅 1F 新建独立无障碍厕所：坐便器、洗手盆、扶手、呼叫装置及检查包络。' : '本层独立无障碍厕所预留保持原状，本轮未添加洁具、扶手、呼叫装置或新入口门。',
    '入口沿用原 1.00m 洞口，改为两片向左右滑动；图示只表达几何，不证明门机或消防适用性。',
    '洁具/隔板/门扇按实际模型 footprint 绘制；淡绿虚线是检查包络，黄虚线是照明位置。',
    '原预留矩形为墙中心线，墙厚 0.15m；男/女厕约 4.00×2.15m 净尺寸，无障碍约 2.30×2.15m。',
    '仅为核心筒卫生间局部平面，未绘制或推测完整楼层；未完成全层 BFS、消防或无障碍认证。'
  ];
  notes.forEach((value,index) => { body += label(60,750+index*31,17,value); });
  body += label(60,965,23,'覆盖范围与保留', ' font-weight="700"');
  const scopeLines = [
    coreOnly ? `${publicWcFloorLabelR8211(floor)}：仅覆盖核心筒男/女厕，未覆盖完整楼层功能或全部到达路径。` : floor === null ? '29 层男/女厕共 58 间；仅 1F 新建 1 间独立无障碍厕所，共 59 间。' : `${publicWcFloorLabelR8211(floor)}：覆盖已有平面内本轮新建卫生间局部几何，不扩展为整层净空或运营结论。`,
    '22F / 23F / 24F：缺完整平面，本轮不新增厕所并明确未覆盖；B2/B1/30F 仅有核心筒资料。',
    '其他 28 层独立无障碍预留保留原状；配置数量待专业复核。48 间酒店客房浴室保留。',
    'SV1 继续撤回；桥廊不计为必要疏散出口；待结构/消防/电梯专业确认。'
  ];
  scopeLines.forEach((value,index) => { body += label(60,1005+index*31,17,value,index === 1 ? ' fill="#8b6544"' : ''); });
  body += label(60,1160,15,'图示检查包络与构件位置应结合 验证/R8211/ 实测记录使用；不能将几何通过写成专业认证。',' fill="#607366"');
  const metadata = {version:'R8.2.11',floorId,floor,coverage,...summary,updatedFloors,accessibleFloors:[1],retainedRooms:retainedRooms.map(room=>({id:room.id,rect:room.rect,updated:false})),excludedFloors:[22,23,24],privateHotelBathsRetained:48,sourceCoordinates:'WORLD_X_Z',servicePassage:{rect:passage,width:1.55},shaftStatus:'WITHDRAWN'};
  body += `<metadata>${escapeSvgR8211(JSON.stringify(metadata))}</metadata>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="${sheetHeight}" viewBox="0 0 1500 ${sheetHeight}" role="img" aria-labelledby="title description"><title id="title">${escapeSvgR8211(`A2 ${floorTitle} / R8.2.11`)}</title><desc id="description">记录的公共卫生间、门扇与检查包络；仅1层新建独立无障碍厕所，其他楼层预留保留原状。缺完整平面的22、23、24层未覆盖。概念几何待专业确认。</desc><rect width="1500" height="${sheetHeight}" fill="#f5f5ee"/><g font-family="Arial, PingFang SC, Microsoft YaHei, sans-serif" fill="#294d3d">${body}</g></svg>`;
}
