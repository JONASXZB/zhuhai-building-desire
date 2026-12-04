export const R828_DRAWING_NOTE = '待结构/消防/电梯专业确认';
export const escapeSvg = value => String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');
const finitePoint = (point, length) => Array.isArray(point) && point.length === length && point.every(Number.isFinite);
const validRect = rect => finitePoint(rect, 4) && rect[2] > rect[0] && rect[3] > rect[1];
const text = (x, y, size, value, extra = '') => `<text x="${x}" y="${y}" font-size="${size}"${extra}>${escapeSvg(value)}</text>`;
const metric = value => Number(value.toFixed(3));
const coordinateList = rect => rect.map(metric).join(',');

/** World x/z projection shared by recorded furniture, updates and light positions. */
export function planProjectionR828(polygon) {
  if (!Array.isArray(polygon) || polygon.length < 3 || !polygon.every(point => finitePoint(point, 2))) return null;
  const xs = polygon.map(point => point[0]), zs = polygon.map(point => point[1]);
  const minX = Math.min(...xs), minZ = Math.min(...zs);
  const extent = Math.max(Math.max(...xs) - minX, Math.max(...zs) - minZ);
  if (!(extent > 0)) return null;
  const scale = 620 / extent;
  return {scale, x: value => metric(70 + (value - minX) * scale), y: value => metric(155 + (value - minZ) * scale)};
}

export function drawingSummaryR828(plan) {
  const updates = plan.interiorUpdates || [], lighting = plan.interiorLighting || [];
  const fixtures = lighting.flatMap(group => (group.fixtures || []).map(fixture => ({...fixture, groupId: group.id})));
  const fixtureCount = lighting.reduce((sum, group) => sum + (Number.isInteger(group.fixtureCount) ? group.fixtureCount : (group.fixtures || []).length), 0);
  for (const group of lighting) if ((group.fixtures || []).length && group.fixtureCount !== undefined && group.fixtureCount !== group.fixtures.length) throw Error(`${plan.id}: fixture count does not match recorded positions`);
  return {updates, lighting, fixtures, fixtureCount, hasUpdates: updates.length > 0, hasDeclaredRoutes: Array.isArray(plan.routes) && plan.routes.length > 0, hasDeclaredZones: Array.isArray(plan.zones) && plan.zones.length > 0};
}

function splitText(value, size = 25) {
  const result = [], characters = Array.from(String(value ?? ''));
  for (let i = 0; i < characters.length; i += size) result.push(characters.slice(i, i + size).join(''));
  return result.length ? result : [''];
}

export function renderInteriorPlanR828(plan) {
  const {updates, lighting, fixtures, fixtureCount, hasUpdates, hasDeclaredRoutes, hasDeclaredZones} = drawingSummaryR828(plan);
  const projection = planProjectionR828(plan.polygon);
  const level = plan.floor < 0 ? `B${Math.abs(plan.floor)}` : `${plan.floor}F`;
  const title = Array.isArray(plan.name) ? plan.name[0] : plan.name || plan.id;
  const noteLines = ['灯位、灯具及色温为概念表达；照度、眩光、安装、配电、消防及无障碍待专业复核。',
    'SV1 货梯方案继续撤回；A2 22、23、24F 缺完整平面，完整空间净空检查未覆盖。', R828_DRAWING_NOTE];
  if (hasUpdates) noteLines.unshift(hasDeclaredRoutes ? '本层仅核对已声明路径片段与局部几何；未完成全层 BFS、疏散或无障碍验证。' : '本层无已声明路径数据，仅核对局部几何；未完成全层 BFS、疏散或无障碍验证。');
  if (plan.tower === 'A1' && !hasDeclaredZones) noteLines.unshift('A1 现有记录缺完整功能分区；本图不代表全层通行、疏散或无障碍验证。');
  const legendRows = updates.reduce((sum, update) => sum + 2 + splitText(`${update.name || update.type || update.id}`, 24).length + splitText(update.description || update.summary || update.name || update.id).length, 0);
  const contentBottom = Math.max(810, 490 + legendRows * 19);
  const height = contentBottom + noteLines.length * 26 + 55;
  let body = text(40, 43, 25, `HAI XU / R8.2.8 · ${plan.tower || 'A2'} ${level}`) + text(40, 78, 18, title);
  body += text(40, 111, 14, hasUpdates ? `本次办公室内更新：${updates.length} 组家具与配套 · ${lighting.length} 组照明 / ${fixtureCount} 盏灯具` : '沿用 R8.2.7，无本次办公室内更新');
  const rect = (r, role, attributes) => {
    if (!validRect(r)) throw Error(`${plan.id}: invalid ${role} rectangle`);
    const {x, y, scale} = projection;
    return `<rect data-role="${role}" data-world-rect="${coordinateList(r)}" x="${x(r[0])}" y="${y(r[1])}" width="${metric((r[2] - r[0]) * scale)}" height="${metric((r[3] - r[1]) * scale)}" ${attributes}/>`;
  };
  if (projection) {
    const {x, y} = projection, points = values => values.map(point => `${x(point[0])},${y(point[1])}`).join(' ');
    body += `<polygon data-role="recorded-floor-boundary" points="${points(plan.polygon)}" fill="#ffffff" stroke="#2c5046" stroke-width="2"/>`;
    for (const zone of plan.zones || []) {
      const poly = zone.poly || zone.polygon;
      if (!Array.isArray(poly) || poly.length < 3 || !poly.every(point => finitePoint(point, 2))) continue;
      const rings = [poly, ...(zone.holes || []).filter(hole => hole.every(point => finitePoint(point, 2)))];
      const path = rings.map(ring => `M ${ring.map(point => `${x(point[0])} ${y(point[1])}`).join(' L ')} Z`).join(' ');
      body += `<path d="${path}" fill="${zone.id === 'CORE' ? '#dce2dd' : zone.kind === 'corridor' ? '#f1f3ee' : 'none'}" fill-rule="evenodd" stroke="#c9d1c8" stroke-width="1"/>`;
    }
    for (const item of plan.items || []) if (item.rect) body += rect(item.rect, 'current-item', 'fill="#d5cbb8" stroke="#a69d88" stroke-width=".8"');
    for (const column of plan.columns || []) if (column.rect) body += rect(column.rect, 'recorded-column', 'fill="#354c43"');
    if (plan.tower === 'A1' && !hasDeclaredZones) {
      body += text(380, 465, 17, '底图仅含已记录家具包络', ' text-anchor="middle" fill="#809287"');
      body += text(380, 493, 15, '不代表完整室内平面', ' text-anchor="middle" fill="#809287"');
    }
    for (const [index, update] of updates.entries()) {
      if (update.beforeRect) body += rect(update.beforeRect, 'before-update', 'fill="none" stroke="#b67e53" stroke-width="1.5" stroke-dasharray="5 3"');
      if (update.operationRect) body += rect(update.operationRect, 'operation-envelope', 'fill="#c3dccb" fill-opacity=".25" stroke="#648d71" stroke-dasharray="3 3" stroke-width="1"');
      body += rect(update.afterRect, 'after-update', `data-update-id="${escapeSvg(update.id)}" fill="#88b7a4" fill-opacity=".68" stroke="#285a4c" stroke-width="2"`);
      const cx = x((update.afterRect[0] + update.afterRect[2]) / 2), cy = y((update.afterRect[1] + update.afterRect[3]) / 2), badgeX = x(update.afterRect[0]) - 9, badgeY = y(update.afterRect[1]) - 13;
      body += `<path d="M ${badgeX} ${badgeY} L ${cx} ${cy}" fill="none" stroke="#285a4c" stroke-width="1"/><circle data-role="update-number" cx="${badgeX}" cy="${badgeY}" r="11" fill="#285a4c"/>` + text(badgeX, badgeY + 4, 12, String(index + 1).padStart(2, '0'), ' text-anchor="middle" fill="#ffffff"');
    }
    for (const [index, fixture] of fixtures.entries()) {
      if (!finitePoint(fixture.position, 3)) throw Error(`${plan.id}: invalid light fixture position`);
      const [wx, wy, wz] = fixture.position, px = x(wx), py = y(wz);
      body += `<g data-role="light-fixture" data-fixture-id="${escapeSvg(fixture.id || `${fixture.groupId}-${index + 1}`)}" data-world-position="${coordinateList([wx, wy, wz])}"><circle cx="${px}" cy="${py}" r="4" fill="#f4ce63" stroke="#8c6f21"/><path d="M ${px - 6} ${py} H ${px + 6} M ${px} ${py - 6} V ${py + 6}" stroke="#8c6f21" stroke-width=".8"/></g>`;
    }
    // An older payload with only group centres is labelled as such and never
    // expanded into invented fixture positions.
    for (const group of lighting.filter(group => !(group.fixtures || []).length)) {
      if (!finitePoint(group.position, 3)) throw Error(`${plan.id}: invalid light group position`);
      body += `<circle data-role="light-group-centre" cx="${x(group.position[0])}" cy="${y(group.position[2])}" r="6" fill="none" stroke="#8c6f21" stroke-dasharray="2 2"/>`;
    }
    body += text(70, 807, 13, '↑ N / 世界坐标单位 m；包络基于已记录模型数据，不代替施工图。');
  } else {
    body += text(95, 260, 21, '缺少完整平面边界，未绘制推测底图', ' fill="#a86c4c"');
    if (hasUpdates || lighting.length) throw Error(`${plan.id}: updates cannot be drawn without a recorded floor polygon`);
  }
  let ly = 165;
  for (const [label, fill, stroke] of [['当前已记录家具', '#d5cbb8', '#a69d88'], ['更新后家具包络 / 编号', '#88b7a4', '#285a4c'], ['更新前家具包络（虚线）', 'none', '#b67e53'], ['记录的操作包络（虚线）', '#e9f0e8', '#648d71'], ['实际灯具点位（俯视）', '#f4ce63', '#8c6f21']]) {
    body += `<rect x="770" y="${ly - 13}" width="18" height="14" fill="${fill}" stroke="${stroke}"${label.includes('虚线') ? ' stroke-dasharray="3 2"' : ''}/>` + text(800, ly, 13, label); ly += 33;
  }
  body += text(770, 360, 15, `用途：${title}`);
  body += text(770, 391, 14, `家具与配套更新 ${updates.length} 组`);
  body += text(770, 421, 14, `照明 ${lighting.length} 组 / 灯具 ${fixtureCount} 盏`);
  if (lighting.some(group => !(group.fixtures || []).length)) body += text(770, 451, 12, '空心点仅为灯组中心，非逐盏灯位');
  let detailY = 490;
  if (!hasUpdates) {
    body += text(770, detailY, 15, '沿用 R8.2.7');
    body += text(770, detailY + 30, 13, '无本次办公室内更新');
  }
  for (const [index, update] of updates.entries()) {
    for (const line of splitText(`${String(index + 1).padStart(2, '0')} · ${update.name || update.type || update.id}`, 24)) { body += text(770, detailY, 14, line, ' font-weight="bold"'); detailY += 22; }
    detailY += 2;
    for (const line of splitText(update.description || update.summary || update.id)) { body += text(770, detailY, 12, line); detailY += 19; }
    detailY += 18;
  }
  if (plan.tower === 'A2' && [22, 23, 24].includes(plan.floor)) body += text(770, Math.max(600, detailY + 20), 16, '本层完整平面未覆盖', ' fill="#a86c4c"');
  const metadata = {version:'R8.2.8',floorId:plan.id,updates:updates.length,lightingGroups:lighting.length,fixtureCount,drawnFixturePositions:fixtures.length,routeCoverage:plan.interiorScope?.routeCoverage || (hasDeclaredRoutes ? 'DECLARED_ROUTE_SEGMENTS_ONLY' : 'NO_DECLARED_ROUTE_DATA_GEOMETRY_ONLY'),fullBfsVerified:false,shaftStatus:'WITHDRAWN'};
  body += `<metadata>${escapeSvg(JSON.stringify(metadata))}</metadata>`;
  noteLines.forEach((line, index) => { body += text(40, contentBottom + 30 + index * 26, 14, line); });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="${height}" viewBox="0 0 1200 ${height}"><rect width="1200" height="${height}" fill="#f5f5ed"/><g font-family="Arial, sans-serif" fill="#234942">${body}</g></svg>`;
}

/** Keep the retained bridge geometry drawing; only update its current entry and provenance. */
export function retainBridgeDrawingR828(svg) {
  if (!svg.startsWith('<svg') || !svg.includes(R828_DRAWING_NOTE) || !svg.includes('桥廊不计为必要疏散出口') || !svg.endsWith('</g></svg>')) throw Error('Retained bridge drawing is incomplete');
  return svg.replaceAll('R8.2.7', 'R8.2.8').replaceAll('验证/R827/', '验证/R828/').replace('</g></svg>', `${text(40, 800, 14, '沿用 R8.2.7 桥廊；本次无桥廊几何更新。')}</g></svg>`);
}
