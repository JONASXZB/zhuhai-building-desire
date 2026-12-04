import * as T from 'three';

export const R8211_PROFESSIONAL_NOTE = '概念几何与使用空间表达，待建筑、给排水、电气、消防及无障碍专业确认；不构成工程或规范合规结论';
const material = (name, color, extra = {}) => new T.MeshStandardMaterial({name: `R8211 ${name}`, color, roughness: .64, ...extra});
export const R8211_WC_MATERIALS = {
 porcelain: material('warm white porcelain', '#efeee5', {roughness: .28}),
 water: material('recessed basin and bowl', '#788d8b', {roughness: .30}),
 stone: material('light mineral countertop', '#c9c7b9'),
 partition: material('sage compact laminate', '#839a91'),
 wood: material('pale oak cubicle door', '#bda889'),
 metal: material('brushed stainless steel', '#9da9a9', {metalness: .68, roughness: .34}),
 dark: material('graphite fittings', '#354448', {metalness: .20}),
 floor: material('warm slip-resistant floor concept', '#d6d2c5'),
 sign: material('legible dark wayfinding', '#29464b'),
 emergency: material('emergency pull and call', '#ad5142'),
 light: material('shielded warm diffuser', '#fff0cf', {emissive: '#fff0cf', emissiveIntensity: .65}),
 mirror: material('mirror concept', '#b4c5c5', {metalness: .85, roughness: .14}),
};
const M = R8211_WC_MATERIALS;
// A shared unit primitive is exported once and transformed per component.
const cube = new T.BoxGeometry(1, 1, 1);
const sphere = new T.SphereGeometry(1, 12, 8);
const cylinder = new T.CylinderGeometry(1, 1, 1, 12);
const ovalRing = (() => {
 const shape = new T.Shape(); shape.absellipse(0, 0, 1, 1, 0, Math.PI * 2, false);
 const hole = new T.Path(); hole.absellipse(0, 0, .74, .72, 0, Math.PI * 2, true); shape.holes.push(hole);
 const geo = new T.ExtrudeGeometry(shape, {depth: 1, bevelEnabled: false, curveSegments: 12});
 geo.rotateX(-Math.PI / 2); geo.translate(0, -.5, 0); return geo;
})();
function mesh(parent, name, geometry, mat, x, y, z, sx, sy, sz) {
 const o = new T.Mesh(geometry, mat); o.name = name; o.position.set(x, y, z); o.scale.set(sx, sy, sz); parent.add(o); return o;
}
function box(parent, name, mat, x, y, z, w, h, d) { return mesh(parent, name, cube, mat, x, y, z, w, h, d); }
function oval(parent, name, mat, x, y, z, rx, ry, rz) { return mesh(parent, name, sphere, mat, x, y, z, rx, ry, rz); }
function ring(parent, name, mat, x, y, z, rx, h, rz) { return mesh(parent, name, ovalRing, mat, x, y, z, rx, h, rz); }
function bar(parent, name, a, b, radius = .018, mat = M.metal) {
 const av = new T.Vector3(...a), bv = new T.Vector3(...b), delta = bv.clone().sub(av);
 const o = mesh(parent, name, cylinder, mat, ...av.clone().add(bv).multiplyScalar(.5).toArray(), radius, delta.length(), radius);
 o.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), delta.normalize()); return o;
}
const finiteBounds = o => {
 o.updateWorldMatrix(true, true); const b = new T.Box3().setFromObject(o);
 return [b.min.x, b.min.y, b.min.z, b.max.x, b.max.y, b.max.z].map(v => Number(v.toFixed(6)));
};
const rect = b => [b[0], b[2], b[3], b[5]];

/**
 * Shared A2 public WC fitout. All X/Z coordinates are WORLD coordinates and Y
 * starts at the floor datum. The caller must attach through the inverse floor
 * matrix, rather than translating this assembly with the legacy +2m core.
 * No existing walls, openings, hotel bathrooms or source resources are changed.
 */
export function wcAssemblyR8211({includeAccessible = true} = {}) {
 const group = new T.Group(); group.name = 'R8211_A2_PUBLIC_WC';
 group.userData = {r8211: true, category: 'furniture', engineeringApproval: false, note: R8211_PROFESSIONAL_NOTE};
 const rooms = [
  {id: 'M', label: '男卫生间', rect: [56.3, -.95, 60.45, 1.35], counts: {toilets: 1, urinals: 1, basins: 1}},
  {id: 'F', label: '女卫生间', rect: [60.65, -.95, 64.8, 1.35], counts: {toilets: 2, urinals: 0, basins: 2}},
  {id: 'A', label: '独立无障碍卫生间', rect: [65, -.95, 67.45, 1.35], counts: {toilets: 1, urinals: 0, basins: 1}},
 ].map(r => ({...r, netRect: [r.rect[0] + .075, r.rect[1] + .075, r.rect[2] - .075, r.rect[3] - .075], engineeringApproval: false}));
 const fixtures = [], probes = [], entryDoors = [], pending = [];
 const add = (room, suffix, role, label, build, extra = {}) => {
  const id = `R8211_${room}_${suffix}`, g = new T.Group(); g.name = id;
  g.userData = {id, fixtureId: id, room, r8211: true, category: 'furniture', role, label, engineeringApproval: false, ...extra};
  build(g); group.add(g); pending.push({g, id, room, role, label, extra}); return g;
 };
 const addBoxProbe = (id, room, label, bounds, extra = {}) => probes.push({id, room, label, type: 'box', bounds, ...extra});
 function toilet(room, suffix, x, z, accessible = false) {
  return add(room, suffix, 'toilet', accessible ? '无障碍坐便器概念' : '坐便器', g => {
   oval(g, 'Tapered porcelain pedestal', M.porcelain, x + .32, .22, z, .19, .20, .14);
   oval(g, 'Porcelain bowl body', M.porcelain, x + .37, .345, z, .255, .105, .187);
   ring(g, 'Open oval toilet rim', M.porcelain, x + .37, .424, z, .255, .043, .19);
   ring(g, 'Raised seat ring', M.porcelain, x + .37, .454, z, .249, .018, .184);
   oval(g, 'Recessed bowl water', M.water, x + .37, .405, z, .174, .008, .122);
   box(g, 'Concealed cistern casing', M.porcelain, x + .083, .58, z, .158, .43, .34);
   box(g, 'Dual flush plate', M.metal, x + .168, .72, z, .012, .10, .15);
   for (const dz of [-.045, .045]) box(g, 'Flush plate tactile division', M.dark, x + .176, .72, z + dz, .004, .055, .004);
  }, {accessible, seatHeight: .463});
 }
 function basin(room, suffix, x, z, accessible = false) {
  return add(room, suffix, 'basin', accessible ? '无障碍悬挂洗手盆（膝下留空）' : '洗手盆及矿物台面', g => {
   const w = accessible ? .50 : .48, d = accessible ? .75 : .70;
   // Accessible basin faces east; the others face west from the eastern wall.
   const bowlZ = accessible ? -.325 : z, back = accessible ? x - w / 2 + .045 : x + w / 2 - .045;
   box(g, 'Stone wash counter', M.stone, x, .775, z, w, .05, d);
   oval(g, 'Undercounter bowl', M.porcelain, x, .72, bowlZ, .185, .055, .23);
   ring(g, 'Porcelain basin rim', M.porcelain, x, .80, bowlZ, .194, .015, .235);
   oval(g, 'Recessed basin water concept', M.water, x, .789, bowlZ, .135, .006, .158);
   bar(g, 'Touch-free tap stem concept', [back, .80, bowlZ], [back, .985, bowlZ], .012);
   bar(g, 'Tap spout', [back, .985, bowlZ], [x, .985, bowlZ], .012);
   if (!accessible) {
    box(g, 'Recessed basin cabinet', M.partition, x + .065, .42, z, w - .16, .60, d - .09);
    box(g, 'Recessed cabinet pull', M.dark, x - .105, .63, z, .012, .025, .26);
   }
  }, {accessible, countertopHeight: .80, kneeClear: accessible ? {width: .75, height: .65, lowestDepth: .45, openUnderCounter: true} : undefined});
 }
 function mirrorAndAccessories(room, suffix, x, z, facing, accessible = false) {
  add(room, `${suffix}_MIRROR`, 'mirror', '镜面、皂液与擦手配套', g => {
   const sign = facing === 'east' ? 1 : -1;
   box(g, 'Mirror backing', M.dark, x, 1.405, z, .017, .97, accessible ? .75 : .67);
   box(g, 'Mirror face', M.mirror, x + sign * .011, 1.405, z, .006, .93, accessible ? .71 : .63);
   box(g, 'Soap dispenser', M.porcelain, x + sign * .06, 1.035, z + (accessible ? .245 : .255), .095, .16, .11);
   box(g, 'Soap dispenser nozzle', M.dark, x + sign * .11, .973, z + (accessible ? .245 : .255), .035, .025, .045);
  });
 }
 function cubicle(room, suffix, origin, z0, z1) {
  const front = origin + 1.50, doorZ = z0 + .08, doorWidth = .75;
  add(room, `${suffix}_DIVIDERS`, 'partition', '架空紧凑隔间及五金', g => {
   for (const zz of [z0, z1].filter(v => !(room === 'F' && suffix === 'C2' && v === z0))) box(g, 'Compact laminate divider', M.partition, origin + .81, 1.08, zz, 1.38, 1.92, .035);
   for (const [a, b] of [[z0, doorZ], [doorZ + doorWidth, z1]]) if (b > a + .001) box(g, 'Door side infill', M.partition, front, 1.08, (a + b) / 2, .035, 1.92, b - a);
   bar(g, 'Stabilising top rail', [origin + .13, 2.06, z0], [front + .025, 2.06, z0], .012);
   for (const zz of [z0 + .045, z1 - .045]) box(g, 'Partition adjustable foot', M.metal, front, .075, zz, .035, .15, .035);
  });
  const pivot = add(room, `${suffix}_DOOR`, 'cubicle-door', '向外开启的隔间门', g => {
   g.position.set(front, 0, doorZ);
   g.userData.door = {closed: 0, open: Math.PI / 2}; g.userData.wcDoor = true;
   box(g, 'Oak compact laminate leaf', M.wood, 0, 1.08, doorWidth / 2, .026, 1.92, doorWidth - .012);
   box(g, 'Accessible release lock concept', M.metal, .023, 1.03, doorWidth - .105, .028, .10, .06);
   for (const yy of [.35, 1.70]) bar(g, 'Stainless pivot hinge', [0, yy, .008], [0, yy + .10, .008], .019);
  }, {wcDoor: true, clearOpening: doorWidth, outwardSwing: true});
  toilet(room, `${suffix}_WC`, origin + .13, (z0 + z1) / 2);
  add(room, `${suffix}_PAPER`, 'paper-dispenser', '厕纸与挂钩', g => {
   box(g, 'Toilet paper casing', M.metal, origin + .69, .72, z1 - .055, .20, .14, .075);
   box(g, 'Coat hook', M.metal, origin + 1.405, 1.65, z1 - .045, .045, .045, .055);
  });
  addBoxProbe(`R8211_${room}_${suffix}_FRONT`, room, '坐便器前操作净空（概念）', [origin + .82, .04, z0 + .075, origin + 1.465, 1.90, z1 - .075], {excludeFixtureIds: [`R8211_${room}_${suffix}_DOOR`], state: 'doors-open'});
  pivot.userData.sweep = {pivot: [front, doorZ], radius: doorWidth, from: 0, to: Math.PI / 2, yRange: [.12, 2.04]};
 }
 function entrance(room, minX, maxX) {
  const center = (minX + maxX) / 2, leafIds = [];
  for (const side of [-1, 1]) {
   const suffix = `ENTRY_${side < 0 ? 'LEFT' : 'RIGHT'}`, closedX = center + side * .25, openX = closedX + side * .50;
   const g = add(room, suffix, 'entrance-slider', '中心对开滑门（概念）', panel => {
    panel.position.set(closedX, 0, -1.052); panel.userData.liftDoor = {closedX, openX}; panel.userData.wcDoor = true;
    box(panel, 'Sliding door leaf', M.partition, 0, 1.19, 0, .495, 2.34, .022);
    box(panel, 'Vertical sliding leaf inlay', M.wood, side * .16, 1.19, -.012, .055, 2.21, .004);
    box(panel, 'Flush sliding pull', M.dark, -side * .15, 1.02, -.015, .065, .20, .008);
   }, {wcDoor: true, sliding: true});
   leafIds.push(g.userData.id);
  }
  add(room, 'ENTRY_TRACK', 'door-track', '表面滑轨及厅门标识', g => {
   box(g, 'Sliding door track concept', M.metal, center, 2.385, -1.052, 2.03, .04, .028);
   box(g, 'High contrast WC sign', M.sign, center, 2.51, -1.049, .52, .17, .012);
   // The central glyph is geometric and remains visible in the offline viewer.
   box(g, 'WC sign line', M.porcelain, center, 2.51, -1.057, .23, .025, .006);
   if (room === 'A') {
    ring(g, 'Accessible sign wheel', M.porcelain, center - .13, 2.485, -1.062, .041, .009, .041).rotation.x = Math.PI / 2;
    box(g, 'Accessible sign stem', M.porcelain, center - .13, 2.535, -1.062, .015, .055, .008);
   }
  });
  entryDoors.push({id: `R8211_${room}_ENTRY`, room, width: 1, height: 2.34, opening: [minX, -1.085, maxX, -.875], openingEdgeX: [minX, maxX], closedZ: -1.052, leafIds, travel: .50, system: 'TWO_LEAF_CENTER_OPENING_SURFACE_SLIDER_CONCEPT', signHeight: 2.51, professionalConfirmation: true});
  addBoxProbe(`R8211_${room}_ENTRY_CLEAR`, room, '入口开启后1m开口净空', [minX + .008, .04, -1.085, maxX - .008, 2.10, -.80], {excludeFixtureIds: leafIds, state: 'doors-open', nominalWidth: 1});
 }
 for (const room of rooms) {
  const [x0, z0, x1, z1] = room.netRect;
  add(room.id, 'FLOOR', 'floor-finish', '防滑地面及排水位置概念', g => {
   g.userData.category = 'slabs'; box(g, 'Retained reserve floor overlay', M.floor, (x0 + x1) / 2, .014, (z0 + z1) / 2, x1 - x0 - .012, .008, z1 - z0 - .012);
   box(g, 'Floor drain reservation', M.metal, x0 + .20, .020, z1 - .17, .12, .008, .12);
   for (let n = 0; n < 4; n++) box(g, 'Drain grille slit', M.dark, x0 + .16 + n * .026, .025, z1 - .17, .008, .002, .09);
  }, {category: 'slabs', conceptOnly: true});
  add(room.id, 'LIGHTS', 'lighting', '独立卫浴照明（照度及配电待确认）', g => {
   g.userData.category = 'lighting'; const cx = (x0 + x1) / 2;
   for (const zz of [-.30, .77]) {
    box(g, 'Shielded linear light housing', M.dark, cx, 2.65, zz, Math.min(1.8, x1 - x0 - .32), .045, .10);
    box(g, 'Warm downward diffuser', M.light, cx, 2.622, zz, Math.min(1.74, x1 - x0 - .38), .012, .075);
   }
  }, {category: 'lighting', conceptOnly: true});
  add(room.id, 'VENT', 'ventilation-reservation', '排风格栅与管线接口预留概念', g => {
   box(g, 'Exhaust grille concept', M.dark, x1 - .025, 2.35, .58, .025, .24, .36);
   for (let n = 0; n < 6; n++) box(g, 'Vent grille blade', M.metal, x1 - .043, 2.265 + n * .034, .58, .012, .010, .32);
  }, {conceptOnly: true});
 }
 cubicle('M', 'C1', 56.3, .18, 1.22);
 add('M', 'URINAL', 'urinal', '壁挂小便器及感应冲洗概念', g => {
  oval(g, 'Urinal porcelain back', M.porcelain, 56.47, .91, -.43, .085, .36, .19);
  oval(g, 'Urinal bowl', M.porcelain, 56.56, .58, -.43, .145, .13, .19);
  oval(g, 'Urinal recessed face', M.water, 56.555, .85, -.43, .026, .23, .125);
  box(g, 'Flush sensor', M.dark, 56.56, 1.22, -.43, .035, .075, .07);
 });
 basin('M', 'B1', 60.10, .58); mirrorAndAccessories('M', 'B1', 60.35, .58, 'west');
 addBoxProbe('R8211_M_URINAL_USE', 'M', '小便器前操作空间', [56.75, .04, -.79, 57.60, 1.95, .075]);
 for (let k = 0; k < 2; k++) cubicle('F', `C${k + 1}`, 60.65, -.80 + k, .20 + k);
 for (let k = 0; k < 2; k++) {
  const zz = -.42 + k * .90; basin('F', `B${k + 1}`, 64.45, zz); mirrorAndAccessories('F', `B${k + 1}`, 64.70, zz, 'west');
 }
 for (const room of rooms) {
  const x = room.id === 'A' ? 67.28 : room.rect[2] - .18;
  const z = room.id === 'M' ? -.53 : room.id === 'F' ? 1.075 : -.70;
  add(room.id, 'HYGIENE', 'hygiene-accessories', '擦手纸盒与废物收集（概念）', g => {
   box(g, 'Paper towel dispenser', M.porcelain, x, 1.10, z, .17, .26, .20);
   box(g, 'Paper towel slot', M.dark, x - .09, 1.02, z, .008, .03, .15);
   box(g, 'Waste bin body', M.dark, x, .24, z, .17, .40, .20);
   box(g, 'Waste bin lid', M.metal, x, .45, z, .18, .025, .21);
  }, {conceptOnly: true});
 }
 for (const room of rooms.slice(0, 2)) addBoxProbe(`R8211_${room.id}_AISLE`, room.id, '隔间门全开后内部通行带', [room.rect[0] + 2.30, .04, -.80, room.rect[0] + 3.55, 2.10, 1.20], {nominalWidth: 1.25, state: 'doors-open'});
 toilet('A', 'WC', 65.12, .91, true);
 basin('A', 'B1', 65.39, -.485, true); mirrorAndAccessories('A', 'B1', 65.101, -.485, 'east', true);
 add('A', 'GRAB_L', 'grab-bar', '坐便器L形安全扶手概念', g => {
  bar(g, 'Rear horizontal grab bar', [65.14, .745, 1.205], [65.91, .745, 1.205]);
  bar(g, 'L-shaped vertical grab bar', [65.91, .745, 1.205], [65.91, 1.50, 1.205]);
  for (const xx of [65.18, 65.82]) bar(g, 'Grab bar wall support', [xx, .745, 1.205], [xx, .745, 1.26], .014);
 }, {diameter: .036, wallClear: .052});
 add('A', 'GRAB_FOLD', 'folding-grab-bar', '侧向移位可上翻扶手（初始收起）', g => {
  g.position.set(65.14, .745, .66); g.rotation.z = Math.PI / 2;
  g.userData.foldingGrabBar = {axis: 'z', down: 0, up: Math.PI / 2, initial: 'up'};
  bar(g, 'Folding transfer-side grab bar', [0, 0, 0], [.70, 0, 0]);
  box(g, 'Folding grab bar hinge', M.metal, 0, 0, 0, .07, .07, .07);
 }, {barLength: .70, diameter: .036, initialPosition: 'up', downPositionRetainsTurningCircle: true});
 add('A', 'CALL', 'emergency-call', '高低位呼叫按钮与下垂拉绳概念', g => {
  for (const yy of [.22, .95]) box(g, 'Emergency call button', M.emergency, 65.10, yy, .28, .03, .09, .09);
  bar(g, 'Emergency pull cord concept', [65.105, .12, .40], [65.105, 1.65, .40], .004, M.emergency);
  ring(g, 'Low emergency pull loop', M.emergency, 65.105, .12, .40, .034, .009, .034).rotation.z = Math.PI / 2;
 }, {conceptOnly: true});
 add('A', 'TABLE', 'multifunction-table', '墙挂多功能台面概念（规格与承重待确认）', g => {
  box(g, 'Wall-hung multifunction work surface', M.stone, 67.05, .78, -.59, .60, .04, .50);
  for (const xx of [66.84, 67.26]) {
   bar(g, 'Multifunction table support', [xx, .51, -.835], [xx, .755, -.43], .014);
   box(g, 'Table wall plate', M.metal, xx, .63, -.844, .055, .25, .025);
  }
 }, {conceptOnly: true, tabletopHeight: .80, notCertifiedCareTable: true});
 add('A', 'PAPER', 'paper-dispenser', '坐便器厕纸、低位挂钩和收纳', g => {
  box(g, 'Reachable paper dispenser', M.porcelain, 65.39, .72, 1.215, .21, .14, .075);
  box(g, 'Low coat hook', M.metal, 65.112, 1.10, .10, .04, .04, .045);
 });
 probes.push({id: 'R8211_A_TURN', room: 'A', label: '直径1.50m轮椅回转空间', type: 'circle', center: [66.60, .50], radius: .75, yRange: [.04, 2.10], state: 'doors-open', nominalDiameter: 1.50});
 addBoxProbe('R8211_A_TRANSFER', 'A', '坐便器侧0.80×1.20m操作包络（概念）', [65.18, .04, -.09, 66.38, 2.10, .71], {nominalWidth: .80, nominalLength: 1.20, state: 'doors-open-grab-up', notComplianceProof: true});
 addBoxProbe('R8211_A_ENTRY_TO_TURN', 'A', '入口至回转圆0.90m连续通行带', [65.775, .04, -.87, 66.675, 2.10, .40], {nominalWidth: .90, state: 'doors-open'});
 addBoxProbe('R8211_A_BASIN_KNEE', 'A', '洗手盆膝下750×650mm净空', [65.14, .04, -.86, 65.64, .65, -.11], {nominalWidth: .75, nominalHeight: .65});
 entrance('M', 57.875, 58.875); entrance('F', 62.225, 63.225); entrance('A', 65.725, 66.725);
 group.updateMatrixWorld(true);
 for (const {g, id, room, role, label, extra} of pending) {
  if (!includeAccessible && room === 'A') { group.remove(g); continue; }
  const bounds = finiteBounds(g), category = extra.category || 'furniture';
  g.traverse(o => { if (o.isMesh) o.userData = {...o.userData, fixtureId: id, room, r8211: true, category, role, engineeringApproval: false}; });
  fixtures.push({id, nodeName: id, room, role, label, bounds, footprint: rect(bounds), solid: !['floor-finish', 'lighting'].includes(role), ...extra});
 }
 const notes = [R8211_PROFESSIONAL_NOTE,
  '仅在原公共厕所预留内补建；不改变原核心筒边界、1m厅门开口、电梯、楼梯和服务通道。',
  '男厕1坐便器+1小便器+1洗手盆；女厕2坐便器+2洗手盆；独立无障碍厕1坐便器+1悬挂洗手盆。洁具数量尚未按实际人数复核。',
  '入口为1m中心对开滑门概念；门扇位于服务通道边界外，门轨、锁具、可靠性及防夹措施待专业确认。',
  '1.5m回转圆、侧移、洗手盆膝下与通行带只是局部几何检查，不等同全套无障碍审查；多功能台面不是已确认合规的护理台。',
  '排水、存水弯、通气、排风、电气和照度均为接口及造型概念，未连接或计算机电系统。'];
 if (!includeAccessible) notes.push('本层仅实施男、女公共卫生间；独立无障碍厕所预留及其旧门保持原样，本次仅1F完成独立无障碍模块。');
 return {group, rooms: rooms.filter(r => includeAccessible || r.id !== 'A'), fixtures, probes: probes.filter(p => includeAccessible || p.room !== 'A'), entryDoors: entryDoors.filter(d => includeAccessible || d.room !== 'A'), notes};
}
