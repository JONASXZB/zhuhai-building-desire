import * as T from 'three';

export const R8213_PROFESSIONAL_NOTE = '概念艺术品与安装位置表达；待结构/消防/电梯专业确认；艺术品安装/照明待专业确认；未计算锚固、承重、照度或眩光，不构成工程或规范合规结论';
const box = new T.BoxGeometry(1, 1, 1);
const cylinder = new T.CylinderGeometry(1, 1, 1, 32);
const sphere = new T.SphereGeometry(1, 12, 8);
const orbit = new T.TorusGeometry(1, .018, 6, 64);
const materials = {
 mineral: new T.MeshStandardMaterial({color: 0xd8d2c4, roughness: .92, metalness: .02}),
 graphite: new T.MeshStandardMaterial({color: 0x4b4a46, roughness: .48, metalness: .62}),
 champagne: new T.MeshStandardMaterial({color: 0xa58f68, roughness: .40, metalness: .76}),
 celadon: new T.MeshStandardMaterial({color: 0x597b70, roughness: .58, metalness: .30}),
};
const reliefCache = new Map();
const round = n => Number(n.toFixed(6));
const titles = ['流形·初生', '流形·潮汐', '流形·折返', '流形·回声', '流形·等高', '流形·涟漪', '流形·交汇', '流形·远山'];

function normalizeVariant(variant) {
 if (!Number.isSafeInteger(variant)) throw Error('Invalid R8213 artwork variant');
 return ((variant % 8) + 8) % 8;
}
function extras(role) {
 return {r8213: true, category: 'furniture', role, artwork: true, fixedWorkstations: 0, professionalApproval: false, note: R8213_PROFESSIONAL_NOTE};
}
function mesh(parent, name, geometry, material, position, scale) {
 const o = new T.Mesh(geometry, material); o.name = name;
 o.position.fromArray(position); o.scale.fromArray(scale);
 o.userData = {...extras(parent.userData.role), componentPart: name};
 parent.add(o); return o;
}
function group(name, role) {
 const g = new T.Group(); g.name = name; g.userData = extras(role); return g;
}

/** Actual vertices in the artwork root's coordinates, independent of installation. */
export function artBoundsR8213(g) {
 g.updateWorldMatrix(true, true);
 const inverse = g.matrixWorld.clone().invert(), b = new T.Box3(), p = new T.Vector3();
 g.traverse(o => {
  if (!o.isMesh) return;
  const a = o.geometry.getAttribute('position'), matrix = new T.Matrix4().multiplyMatrices(inverse, o.matrixWorld);
  for (let i = 0; i < a.count; i++) b.expandByPoint(p.fromBufferAttribute(a, i).applyMatrix4(matrix));
 });
 return [b.min.x, b.min.y, b.min.z, b.max.x, b.max.y, b.max.z].map(round);
}
function finish(g, data) {
 const b = artBoundsR8213(g);
 g.userData = {...g.userData, ...data, bounds: b, dimensions: {width: round(b[3]-b[0]), height: round(b[4]-b[1]), depth: round(b[5]-b[2])}, lighting: [], photometryVerified: false};
 return g;
}

// Joining same-material strands keeps seven real contour curves to three meshes.
function joinCurves(geometries) {
 const count = geometries.reduce((n, g) => n + g.getAttribute('position').count, 0);
 const positions = new Float32Array(count * 3), normals = new Float32Array(count * 3), indices = [];
 let offset = 0;
 for (const g of geometries) {
  positions.set(g.getAttribute('position').array, offset*3);
  normals.set(g.getAttribute('normal').array, offset*3);
  for (const index of g.index.array) indices.push(index + offset);
  offset += g.getAttribute('position').count; g.dispose();
 }
 const g = new T.BufferGeometry();
 g.setAttribute('position', new T.BufferAttribute(positions, 3));
 g.setAttribute('normal', new T.BufferAttribute(normals, 3));
 g.setIndex(indices); g.computeBoundingBox(); g.computeBoundingSphere(); return g;
}
function reliefGeometries(variant) {
 if (reliefCache.has(variant)) return reliefCache.get(variant);
 const strands = [[], [], []];
 for (let line = 0; line < 7; line++) {
  const points = [], lane = (line-3)*.069, phase = variant*Math.PI/4;
  for (let k = 0; k <= 40; k++) {
   const u = k/40, x = (u-.5)*1.36;
   // Bounded, asymmetric topographic contours; each of the eight works has its
   // own phase, frequency and ridge position, without a screen or luminous face.
   const ridge = Math.exp(-(((u-(.32+variant*.043))/.225)**2));
   const y = lane + .068*Math.sin(u*Math.PI*(1.5+(variant%3)*.30)+phase+line*.11) + .047*ridge*Math.sin(phase+.8);
   const z = .010 + .014*(.5+.5*Math.sin(u*Math.PI*2+phase+line*.37));
   points.push(new T.Vector3(x, y, z));
  }
  const curve = new T.CatmullRomCurve3(points);
  strands[line%3].push(new T.TubeGeometry(curve, 48, .0035, 5, false));
 }
 const result = strands.map(joinCurves); reliefCache.set(variant, result); return result;
}

/** XY wall artwork, centred at Y=0, with its visible face toward +Z. */
export function algorithmicRelief({variant = 0, width = 1.6, height = .9} = {}) {
 variant = normalizeVariant(variant);
 if (![width, height].every(Number.isFinite) || width < .6 || height < .4) throw Error('Invalid R8213 relief dimensions');
 const g = group('R8213 algorithmic mineral relief '+variant, 'parametric-relief');
 mesh(g, 'ART_MINERAL_GROUND', box, materials.mineral, [0, 0, -.017], [width, height, .014]);
 const rail = .009;
 for (const side of [-1, 1]) {
  mesh(g, 'ART_FRAME_VERTICAL_'+side, box, materials.graphite, [side*(width/2-rail/2), 0, -.005], [rail, height, .030]);
  mesh(g, 'ART_FRAME_HORIZONTAL_'+side, box, materials.graphite, [0, side*(height/2-rail/2), -.005], [width-rail*2, rail, .030]);
 }
 const curves = reliefGeometries(variant), palette = [materials.graphite, materials.champagne, materials.celadon];
 for (let i = 0; i < curves.length; i++) mesh(g, 'ART_CONTOUR_STRANDS_'+i, curves[i], palette[i], [0, 0, 0], [width/1.6, height/.9, 1]);
 return finish(g, {titleCN: titles[variant], variant, frontDirection: [0, 0, 1], mountingPlane: 'XY', contourStrands: 7, animation: false, requestedDimensions: {width, height}});
}

/** Cabinet/desk sculpture; the plinth contacts Y=0, with no real light objects. */
export function orbitSculpture({variant = 0, scale = 1} = {}) {
 variant = normalizeVariant(variant);
 if (!Number.isFinite(scale) || scale <= 0) throw Error('Invalid R8213 sculpture scale');
 const g = group('R8213 orbit sculpture '+variant, 'orbit-sculpture');
 const s = scale, phase = variant*Math.PI/4;
 const common = new T.Quaternion().setFromEuler(new T.Euler(.06+Math.sin(phase)*.08, 0, .13+Math.cos(phase)*.055));
 const turn = angle => new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), angle);
 mesh(g, 'ART_ORBIT_PLINTH', cylinder, materials.graphite, [0, .014*s, 0], [.14*s, .028*s, .10*s]);
 const outer = mesh(g, 'ART_ORBIT_OUTER', orbit, materials.champagne, [0, .253*s, 0], [.166*s, .205*s, .140*s]);
 outer.quaternion.copy(common).multiply(turn(.28+variant*.055));
 const inner = mesh(g, 'ART_ORBIT_INNER', orbit, materials.graphite, [0, .253*s, 0], [.145*s, .205*s, .140*s]);
 inner.quaternion.copy(common).multiply(turn(-.76+variant*.038));
 // The short pin meets the outer ring's real lowest vertex after its tilt,
 // keeping the physical ring anchored to the plinth for every variant.
 outer.updateMatrix();
 const positions = orbit.getAttribute('position'), point = new T.Vector3(), foot = new T.Vector3(0, Infinity, 0);
 for (let i = 0; i < positions.count; i++) {
  point.fromBufferAttribute(positions, i).applyMatrix4(outer.matrix);
  if (point.y < foot.y) foot.copy(point);
 }
 const stemBottom = .026*s, stemTop = foot.y+.006*s;
 mesh(g, 'ART_ORBIT_STEM', cylinder, materials.champagne, [foot.x, (stemBottom+stemTop)/2, foot.z], [.0065*s, stemTop-stemBottom, .0065*s]);
 const core = new T.Vector3(-.025*s, .261*s, 0), lowerJoint = new T.Vector3(0, -.205*s, 0).applyQuaternion(common).add(outer.position);
 mesh(g, 'ART_ORBIT_CORE', sphere, materials.celadon, core.toArray(), [.038*s, .038*s, .038*s]);
 const pin = mesh(g, 'ART_ORBIT_CORE_PIN', cylinder, materials.champagne, lowerJoint.clone().add(core).multiplyScalar(.5).toArray(), [.0025*s, lowerJoint.distanceTo(core), .0025*s]);
 pin.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), core.clone().sub(lowerJoint).normalize());
 // The two rings share their upper/lower joints. The satellite sits directly
 // on the outer ring, and the core is held by a slender pin from the lower joint.
 const satellite = new T.Vector3(Math.cos(phase+.7)*.166*s, Math.sin(phase+.7)*.205*s, 0).applyQuaternion(outer.quaternion).add(outer.position);
 mesh(g, 'ART_ORBIT_SATELLITE', sphere, materials.champagne, satellite.toArray(), [.017*s, .017*s, .017*s]);
 return finish(g, {titleCN: '双轨·'+(variant+1), variant, scale, supportPlaneY: 0, animation: false});
}

export function lobbyRelief() {
 const g = algorithmicRelief({variant: 6, width: 2.3, height: 1.2});
 g.name = 'R8213 lobby algorithmic mineral relief'; g.userData.titleCN = '流形·汇聚'; g.userData.lobbyEdition = true; return g;
}
