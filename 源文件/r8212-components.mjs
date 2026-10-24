import * as T from 'three';
import {M} from './office-components.mjs';
import {chairTemplate, hybridConference, PALETTE} from './r823-components.mjs';

export const R8212_PROFESSIONAL_NOTE = '概念家具、设备与使用空间表达；待建筑、结构、消防、电梯、电气及室内专业确认；未计算照度、眩光、声学或配电，不构成工程或规范合规结论';
const cube = new T.BoxGeometry(1, 1, 1);
const cylinder = new T.CylinderGeometry(1, 1, 1, 32);
const chairSource = chairTemplate(false);
chairSource.traverse(o => { if (o.isMesh && o.material === PALETTE.felt) o.material = M.carpet; });
const avSource = hybridConference();
const round = n => Number(n.toFixed(6));

function mesh(parent, id, material, x, y, z, w, h, d, geometry = cube) {
 const o = new T.Mesh(geometry, material); o.name = id;
 o.position.set(x, y, z); o.scale.set(w, h, d);
 o.userData = {r8212: true, componentPart: id, professionalApproval: false};
 parent.add(o); return o;
}
function group(name, role) {
 const g = new T.Group(); g.name = name;
 g.userData = {r8212: true, category: 'furniture', role, fixedWorkstations: 0, professionalApproval: false, note: R8212_PROFESSIONAL_NOTE};
 return g;
}
export function componentBoundsR8212(g) {
 g.updateMatrixWorld(true); const b = new T.Box3().setFromObject(g);
 return [b.min.x, b.min.y, b.min.z, b.max.x, b.max.y, b.max.z].map(round);
}
function finish(g, extra = {}) {
 g.userData = {...g.userData, ...extra, bounds: componentBoundsR8212(g)};
 return g;
}

/** Local to the unchanged R824 executive desk, including its original task lamp. */
export function executiveMonitor() {
 const g = group('R8212 executive desk display and cable insert', 'executive-monitor');
 // The original curved worktop's actual upper face is y=.7925. These two bases
 // contact that face; the screen/stand remain clear of its existing lamp/mat.
 mesh(g, 'MONITOR_BASE', M.dark, -.10, .7995, .19, .22, .014, .16);
 mesh(g, 'MONITOR_COLUMN', M.metal, -.10, .949, .23, .038, .285, .035);
 mesh(g, 'MONITOR_FRAME', M.dark, -.10, 1.18, .25, .68, .40, .045);
 mesh(g, 'MONITOR_SCREEN', M.screen, -.10, 1.18, .224, .638, .354, .008);
 mesh(g, 'MONITOR_STATUS', M.metal, .182, .997, .218, .025, .005, .006);
 mesh(g, 'CABLE_BOX', M.dark, -.55, .810, .18, .34, .035, .15);
 for (const x of [-.64, -.54, -.44]) {
  mesh(g, 'CABLE_RECESSED_PORT_'+x, M.metal, x, .8295, .18, .055, .004, .055);
  mesh(g, 'CABLE_PORT_OPENING_'+x, M.dark, x, .832, .18, .029, .001, .027);
 }
 return finish(g, {
  screens: 1, installationCoordinates: 'R824_EXECUTIVE_DESK_LOCAL',
  installationContacts: [
   {partId: 'MONITOR_BASE', support: 'RETAINED_EXECUTIVE_WORKTOP', planeY: .7925, contactRect: [-.21, .11, .01, .27]},
   {partId: 'CABLE_BOX', support: 'RETAINED_EXECUTIVE_WORKTOP', planeY: .7925, contactRect: [-.72, .105, -.38, .255]},
  ],
  lighting: [], retainedTaskLamp: true, photometryVerified: false,
 });
}

/** Width along X, depth along Z, cabinet front toward -Z; no active door swing. */
export function filingCabinet({width = 1.2, depth = .5, height = 1.38, includeLight = true} = {}) {
 if (![width, depth, height].every(Number.isFinite) || width < .8 || depth < .35 || height < .85) throw Error('Invalid R8212 cabinet dimensions');
 const g = group('R8212 practical filing cabinet', 'filing-cabinet'), wall = .024, lower = Math.min(.73, height * .58);
 mesh(g, 'CABINET_BACK', M.walnut, 0, height/2, depth/2-wall/2, width, height, wall);
 for (const s of [-1, 1]) mesh(g, 'CABINET_SIDE_'+s, M.walnut, s*(width/2-wall/2), height/2, 0, wall, height, depth);
 mesh(g, 'CABINET_TOP', M.floor, 0, height-.018, 0, width, .036, depth);
 mesh(g, 'CABINET_FOOT', M.dark, 0, .035, 0, width-.08, .07, depth-.08);
 for (const y of [.085, lower, (lower+height)/2]) mesh(g, 'CABINET_SHELF_'+y, M.walnut, 0, y, 0, width-wall*2, .025, depth-wall*2);
 for (const s of [-1, 1]) {
  mesh(g, 'CABINET_LOWER_DOOR_'+s, M.walnut, s*width/4, (lower+.10)/2, -depth/2+.025, width/2-.014, lower-.105, .027);
  // Recessed pulls sit within the declared .5m depth envelope.
  mesh(g, 'CABINET_RECESSED_PULL_'+s, M.metal, s*.055, lower*.57, -depth/2+.012, .016, .19, .020);
 }
 const bookHeight = Math.min(.255, (height-lower)/2-.05), bookY = lower+.025+bookHeight/2;
 for (let k = 0; k < 6; k++) mesh(g, 'CABINET_REFERENCE_VOLUME_'+k, k%2 ? M.wall : M.carpet, -width*.35+k*width*.105, bookY, .03, .064, bookHeight, depth*.50);
 const lighting = [];
 if (includeLight) {
  const y = height-.067;
  const light = mesh(g, 'CABINET_SHELF_DIFFUSER', M.light, 0, y, -depth/2+.075, width-.13, .012, .055);
  light.userData.category = 'lighting';
  lighting.push({id: light.name, position: [0, round(y), round(-depth/2+.075)], fixtureCount: 1, luminousGeometryOnly: true, photometryVerified: false});
 }
 return finish(g, {dimensions: {width, depth, height}, frontDirection: [0, 0, -1], shelves: 3, lowerDoors: 2, recessedPulls: 2, lighting, photometryVerified: false});
}

/** Four real chairs attached to this returned group, each facing the round table. */
export function meetingFour({diameter = 1.05, chairRadius = .90, withdrawal = .50} = {}) {
 if (![diameter, chairRadius, withdrawal].every(Number.isFinite) || diameter <= 0 || chairRadius < diameter/2+.27 || withdrawal < 0) throw Error('Invalid R8212 four-seat meeting geometry');
 const g = group('R8212 four-seat executive meeting', 'four-seat-meeting');
 const table = group('R8212 round meeting table', 'meeting-table'); g.add(table);
 mesh(table, 'MEETING_ROUND_TOP', M.walnut, 0, .755, 0, diameter/2, .055, diameter/2, cylinder);
 mesh(table, 'MEETING_TABLE_COLUMN', M.metal, 0, .385, 0, .065, .72, .065, cylinder);
 mesh(table, 'MEETING_TABLE_BASE', M.floor, 0, .035, 0, .31, .04, .31, cylinder);
 mesh(table, 'MEETING_POWER_INSERT', M.dark, 0, .785, 0, .14, .008, .075);
 const chairs = [], operationProbes = [];
 for (const [id, x, z, angle] of [['S',0,chairRadius,0], ['E',chairRadius,0,Math.PI/2], ['N',0,-chairRadius,Math.PI], ['W',-chairRadius,0,-Math.PI/2]]) {
  const c = chairSource.clone(true); c.name = 'R8212_MEETING_CHAIR_'+id;
  c.position.set(x, 0, z); c.rotation.y = angle;
  c.userData = {r8212: true, category: 'furniture', role: 'meeting-chair', seatId: id, seats: 1, professionalApproval: false};
  c.traverse(o => { if (o.isMesh) o.userData = {...o.userData, r8212: true, seatId: id, componentPart: 'MEETING_CHAIR_'+id, professionalApproval: false}; });
  g.add(c); const bounds = componentBoundsR8212(c); chairs.push({id, position: [x, 0, z], rotationY: angle, bounds, seats: 1});
  let boundsProbe;
  if (id === 'S') boundsProbe = [-.325, .08, bounds[5], .325, 2.10, bounds[5]+withdrawal];
  if (id === 'N') boundsProbe = [-.325, .08, bounds[2]-withdrawal, .325, 2.10, bounds[2]];
  if (id === 'E') boundsProbe = [bounds[3], .08, -.325, bounds[3]+withdrawal, 2.10, .325];
  if (id === 'W') boundsProbe = [bounds[0]-withdrawal, .08, -.325, bounds[0], 2.10, .325];
  operationProbes.push({id: 'MEETING_CHAIR_'+id+'_WITHDRAWAL', role: 'chair-withdrawal', seatId: id, type: 'box', bounds: boundsProbe.map(round), distance: withdrawal, professionalApproval: false});
 }
 return finish(g, {seats: 4, meetingSeats: 4, seatClassification: 'SHARED_MEETING_NOT_FIXED', diameter, chairRadius, chairs, operationProbes, lighting: [], photometryVerified: false});
}

export function strategyAV() {
 const g = group('R8212 strategy hybrid meeting equipment', 'strategy-av'), av = avSource.clone(true); g.add(av);
 av.traverse(o => { if (o.isMesh) o.userData = {...o.userData, r8212: true, componentPart: 'STRATEGY_AV', professionalApproval: false}; });
 return finish(g, {displays: 1, cameras: 2, soundbars: 1, lighting: [], systemConnected: false, photometryVerified: false});
}

/** Already aligned with the boardroom east wall: X depth .45m, Z length 1.8m. */
export function boardCredenza() {
 const g = group('R8212 boardroom east-wall credenza', 'board-credenza');
 const cabinet = filingCabinet({width: 1.8, depth: .45, height: 1.08, includeLight: false});
 cabinet.rotation.y = Math.PI/2; g.add(cabinet);
 return finish(g, {dimensions: {xDepth: .45, zLength: 1.8, height: 1.08}, frontDirection: [-1, 0, 0], shelves: cabinet.userData.shelves, lowerDoors: 2, lighting: [], photometryVerified: false});
}
