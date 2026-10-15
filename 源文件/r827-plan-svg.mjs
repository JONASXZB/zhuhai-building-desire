const esc = value => String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const NOTE = '待结构/消防/电梯专业确认';
export function wrapPlan(body) {
  return '<svg xmlns="http://www.w3.org/2000/svg" width="1100" height="900" viewBox="0 0 1100 900"><rect width="1100" height="900" fill="#f5f5ed"/><g font-family="Arial, sans-serif" fill="#234942">' + body +
    '<text x="40" y="838" font-size="16">' + NOTE + '</text><text x="40" y="867" font-size="14">货梯方案已撤回。A2 22、23、24F：缺完整平面，完整空间净空检查未覆盖。</text></g></svg>';
}
export function renderRestoredPlan(p) {
  const poly = p.polygon?.length ? p.polygon : [[46,-18],[84,-18],[84,18],[46,18]];
  const xs = poly.map(v => v[0]), zs = poly.map(v => v[1]), minx = Math.min(...xs), minz = Math.min(...zs);
  const scale = 620 / Math.max(Math.max(...xs) - minx, Math.max(...zs) - minz);
  const x = v => 65 + (v - minx) * scale, y = v => 135 + (v - minz) * scale;
  const box = (r, fill, stroke = '#71857b') => '<rect x="' + x(r[0]) + '" y="' + y(r[1]) + '" width="' + (r[2]-r[0])*scale + '" height="' + (r[3]-r[1])*scale + '" fill="' + fill + '" stroke="' + stroke + '"/>';
  const level = p.floor < 0 ? 'B' + Math.abs(p.floor) : p.floor + 'F';
  let s = '<text x="40" y="43" font-size="25">HAI XU / R8.2.7 · ' + esc(p.tower || 'A2') + ' ' + level + '</text><text x="40" y="79" font-size="17">' + esc(p.name?.[0] || p.id) + '</text>';
  s += '<polygon points="' + poly.map(a => x(a[0])+','+y(a[1])).join(' ') + '" fill="white" stroke="#294f47" stroke-width="2"/>';
  for (const zone of p.zones || []) {
    const points = zone.poly || zone.polygon;
    if (points?.length) s += '<polygon points="' + points.map(a=>x(a[0])+','+y(a[1])).join(' ') + '" fill="' + (zone.id==='CORE'?'#d7ddd7':'none') + '" stroke="#bcc7bc"/>';
  }
  for (const item of p.items || []) if (item.rect?.length===4 && item.rect.every(Number.isFinite)) s += box(item.rect, '#d5cab5');
  for (const column of p.columns || []) if (column.rect) s += box(column.rect, '#263e39');
  s += '<text x="765" y="150" font-size="16">↑ N / 坐标单位 m</text><text x="765" y="195" font-size="14">灰棕：当前原布局家具包络</text><text x="765" y="230" font-size="14">深灰：原柱 / 原核心筒</text><text x="765" y="285" font-size="16">货梯设计已撤回</text><text x="765" y="320" font-size="14">井道相关家具及功能移位</text><text x="765" y="348" font-size="14">恢复 R8.2.4 基线布局</text><text x="765" y="392" font-size="14">此图不包含新货梯占位</text>';
  if ([22,23,24].includes(p.floor)) s += '<text x="765" y="450" font-size="16" fill="#a55e49">本层完整平面未覆盖</text>';
  return wrapPlan(s);
}
export function renderBridgeOverview(bridges) {
  let s = '<text x="40" y="44" font-size="25">HAI XU / R8.2.7 · 桥廊方案 A</text><text x="40" y="82" font-size="17">22F 与 25F / 桥廊保留 / 货梯设计已撤回</text>';
  for (const [i,b] of bridges.entries()) {
    const y = 160 + i*245;
    s += '<text x="80" y="' + y + '" font-size="23">' + esc(b.floor) + 'F · +' + esc(b.elevation) + ' m</text><rect x="90" y="' + (y+35) + '" width="750" height="90" rx="4" fill="#e5e7e0" stroke="#53756a"/><rect x="90" y="' + (y+62) + '" width="750" height="36" fill="#a6cfbe" stroke="#326b5d"/>';
    s += '<text x="465" y="' + (y+85) + '" text-anchor="middle" font-size="16">约 30 m 跨 · 桁架高 2.8 m · 2.4 m 净通行带</text><text x="95" y="' + (y+160) + '" font-size="16">两端滑动支座 / 伸缩缝示意 / 两端防火分隔</text>';
  }
  s += '<text x="80" y="715" font-size="20">桥廊不计为必要疏散出口</text><text x="80" y="750" font-size="15">10 mm 缝宽只作示意，实际缝宽、支承及消防性能待专业确认。</text>';
  return wrapPlan(s);
}
