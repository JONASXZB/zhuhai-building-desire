import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {read, write, append} from './glb-append.mjs';
import {saveSubset} from './glb-subset.mjs';
import {indexScene, descendants, subtreeBounds, meshBounds} from './r82-geometry.mjs';
import {guestAmenities} from './r821-lounge.mjs';

const root = import.meta.dirname + '/..';
const get = async p => JSON.parse(await fs.readFile(root + '/' + p, 'utf8'));
const source = await get('数据/R82/build.json');
const part = await read(root + '/发布' + source.whole), j = part.j;
const before = structuredClone(j), bins = [part.bin], mutable = [];
const originalPlans = await get('数据/R82/plans.json');
const plans = originalPlans.filter(p => p.tower === 'A2' && [21, 26, 27, 28, 29].includes(p.floor)).map(p => structuredClone(p));
const integrate = process.argv.includes('--integrate');
globalThis.FileReader = class { readAsArrayBuffer(b) { b.arrayBuffer().then(v => { this.result = v; this.onloadend?.(); }); } };
await fs.mkdir(root + '/模型/R821', {recursive: true});
await fs.mkdir(root + '/数据/R821', {recursive: true});
await fs.mkdir(root + '/验证/R821', {recursive: true});
let index = indexScene(j);
for (const p of plans.filter(p => p.floor >= 26)) {
  const id = index.find(`A2_${p.floor}F_R81_Hotel_Fitout`), n = j.nodes[id];
  // glTF disallows matrix together with TRS. GLTFLoader gives matrix precedence;
  // setting translation alone never removed the stale -2m X matrix.
  if (n.matrix?.[12] !== -2) throw Error('Unexpected hotel source transform ' + p.id);
  delete n.matrix;
  n.translation = [0, 0, 0];
  mutable.push(id);
  p.version = 'R8.2.1';
  p.coordinateCorrection = {x: 0, removedMatrixX: -2, reason: 'Removed conflicting old matrix; room coordinates and physical fitout now coincide'};
  p.hotelContainment = true;
  for (const l of p.labels) l.zone = l.zone?.replace(/^26/, String(p.floor));
  index = indexScene(j);
  const room = String(p.floor) + '12', children = descendants(j, id);
  const wardrobe = children.find(i => j.nodes[i].extras?.assetId === room + '_WARDROBE');
  if (wardrobe === undefined || j.nodes[wardrobe].matrix) throw Error('Unexpected wardrobe transform');
  j.nodes[wardrobe].translation = [0, 0, 1.4]; mutable.push(wardrobe);
  const dg = children.find(i => j.nodes[i].extras?.door?.id === room + '_ENTRY');
  if (dg === undefined || !j.nodes[dg].matrix) throw Error('Expected original entry matrix');
  j.nodes[dg].matrix[14] += .04; mutable.push(dg);
  for (const key of ['hinge','shutEnd']) j.nodes[dg].extras.door[key][1] += .04;
  for (const key of ['hinge','shutEnd']) p.doors.find(d => d.id === room + '_ENTRY')[key][1] += .04;
  p.zones.find(z => z.id === room).entry.forEach(v => v[1] += .04);
  // Keep the entire portal in the public ring (z<10), rather than moving the
  // entry into the neighbouring guest room. 1.20m rough opening, 1.10m leaf.
  j.nodes[dg].extras.door.leafWidth = 1.1;
  p.doors.find(d => d.id === room + '_ENTRY').leafWidth = 1.1;
  for (const c of j.nodes[dg].children) {
    if (j.nodes[c].name === 'Door leaf') { j.nodes[c].matrix[0] = 1.1; j.nodes[c].matrix[12] = .57; mutable.push(c); }
    if (['Lever handle','Access reader'].includes(j.nodes[c].name)) { j.nodes[c].matrix[12] -= .06; mutable.push(c); }
  }
  // Recut only the four existing nonstructural partition pieces at this entry.
  const recuts = [[8.7,8.75,8.7,8.79],[9.95,10,9.99,10],[8.75,9.95,8.79,9.99]];
  for (const [oldLo,oldHi,lo,hi] of recuts) {
    const found = children.filter(i => j.nodes[i].name === 'R80 partition' && j.nodes[i].mesh !== undefined).filter(i => {
      const b = meshBounds(j,i,index); return Math.abs(b.min.x-73.94)<1e-4 && Math.abs(b.max.x-74.06)<1e-4 && Math.abs(b.min.z-oldLo)<1e-4 && Math.abs(b.max.z-oldHi)<1e-4;
    });
    if (found.length !== 1) throw Error('Entry recut ambiguous ' + room + ' ' + oldLo);
    const i=found[0],m=j.nodes[i].matrix,ratio=(hi-lo)/(oldHi-oldLo);
    m[0]*=ratio; m[2]*=ratio; m[14]=(lo+hi)/2; mutable.push(i);
    for(const w of p.wallSegments)if(w.a[0]===74&&w.b[0]===74&&Math.abs(w.a[1]-oldLo)<1e-4&&Math.abs(w.b[1]-oldHi)<1e-4){w.a[1]=lo;w.b[1]=hi;}
  }
  const plaque = children.find(i => j.nodes[i].name === room);
  if (plaque !== undefined && j.nodes[plaque].matrix) { j.nodes[plaque].matrix[14] += .04; mutable.push(plaque); }
  p.repairs.push({id:room+'_ENTRY',translation:[0,0,.04],openingWidth:1.2,leafWidth:1.1,reason:'Clear perpendicular partition; entry remains directly on public ring. Hardware / actual clear width pending detail design'},
    {id:room+'_WARDROBE',translation:[0,0,1.4],reason:'Keep wardrobe outside entry leaf sweep without changing room boundary'});
}
const p21 = plans.find(p => p.floor === 21), f21 = index.find('A2_21F');
p21.version = 'R8.2.1';
p21.focusViews = {"TEA_BAR": {"position": [60.8, 81.9, 11.8], "target": [64, 80.0, 15.75]}, "READING": {"position": [52.1, 81.9, 8], "target": [50, 80.0, 4.2]}, "GUEST_WORK": {"position": [75.1, 81.9, 9.6], "target": [78.6, 80.0, 5.5]}, "CONSULTATION": {"position": [60.2, 81.9, -10.6], "target": [56.9, 79.9, -14]}};
p21.guestServices = ['茶与咖啡服务', '艺术阅读', '住客办公', '礼宾洽谈', '行李寄存', '公共休息'];
const lounge = descendants(j, f21).find(i => j.nodes[i].extras?.assetId === 'GUEST_LOUNGE_64_14');
if (lounge === undefined) throw Error('Retained lounge missing');
if (j.nodes[lounge].matrix) throw Error('Unexpected lounge matrix');
j.nodes[lounge].translation = [-7.2, 0, -.3];
mutable.push(lounge);
p21.adjustments.push({id: 'GUEST_LOUNGE_64_14', translation: [-7.2, 0, -.3], reason: 'Move retained seating aside to preserve tea-bar queue and staff aisle'});
let extra;
if (integrate) {
  if (!(await get('验证/R821/local-geometry.json')).passed) throw Error('Local geometry gate required before whole integration');
  extra = await read(root + '/模型/R821/21f-amenities.glb');
  Object.assign(p21, (await get('数据/R821/plans.json')).find(p => p.floor === 21));
} else {
  const amenities = guestAmenities(p21);
  const bytes = await new GLTFExporter().parseAsync(amenities.root, {binary: true});
  await fs.writeFile(root + '/模型/R821/21f-amenities.glb', Buffer.from(bytes));
  extra = await read(root + '/模型/R821/21f-amenities.glb');
}
const appended = append(j, extra, bins);
j.nodes[f21].children.push(...appended.roots); mutable.push(f21);
index = indexScene(j);
const round = n => Math.round(n * 1e5) / 1e5;
for (const p of plans) {
  const id = index.find('A2_' + String(p.floor).padStart(2, '0') + 'F');
  const ids = descendants(j, id);
  const list = ids.filter(i => j.nodes[i].extras?.assetId && (j.nodes[i].extras?.r821 || p.items.some(a => a.id === j.nodes[i].extras.assetId)));
  p.items = list.map(i => {
    const n = j.nodes[i], b = subtreeBounds(j, i, index), old = p.items.find(a => a.id === n.extras.assetId);
    return {...old, id: n.extras.assetId, zone: n.extras.zoneId, rect: [b.min.x, b.min.z, b.max.x, b.max.z].map(round),
      y: [b.min.y - p.elevation, b.max.y - p.elevation].map(round), worldY: [b.min.y, b.max.y].map(round), seats: n.extras.seats || old?.seats || 0,
      dimensionBasis: 'Actual exported component bounds; manufacturer / operation certification pending'};
  });
  if (p.floor === 21) {
    p.labels = [
      ['WEST','艺术阅读与休息','ART LIBRARY & READING',50,0],
      ['EAST','住客办公与安静会客','GUEST WORK & QUIET LOUNGE',79,0],
      ['NORTH','空中礼宾与行李寄存','SKY CONCIERGE & LUGGAGE',64,-14],
      ['SOUTH','茶咖啡吧与住客休息','TEA BAR & GUEST LOUNGE',64,14]
    ].map(([zone,cn,en,x,z]) => ({zone,cn,en,at:[x,p.elevation+2.55,z]}));
    p.routes = [
      {id:'PUBLIC_RING',width:2,points:[[64,3],[55,3],[55,-9],[73,-9],[73,9],[55,9],[55,3]]},
      {id:'CONCIERGE_ARRIVAL',width:1.2,points:[[64,-9],[66.9,-9],[66.9,-12.5]]},
      {id:'TEA_GUEST_QUEUE',width:1.2,points:[[64,9],[64,14.6]]},
      {id:'WEST_READING_ACCESS',width:1.2,points:[[55,1],[53.6,1],[53.6,-9.7],[50,-9.7]]},
      {id:'EAST_WORK_ACCESS',width:1.2,points:[[73,0],[75.8,0],[75.8,9]]},
      {id:'TEA_STAFF_AISLE',width:1.2,points:[[73,9],[67.5,9],[67.5,16.82],[61.6,16.82]]}
    ];
    p.amenitySubzones = [
      {id:'READING',name:['艺术阅读','Art reading'],poly:[[48,-6],[53.3,-6],[53.3,6],[48,6]]},
      {id:'GUEST_WORK',name:['住客办公','Guest workspace'],poly:[[76,-8],[80.2,-8],[80.2,8],[76,8]]},
      {id:'TEA_BAR',name:['茶与咖啡吧','Tea & coffee bar'],poly:[[61.2,15.2],[66.8,15.2],[66.8,18],[61.2,18]]},
      {id:'CONSULTATION',name:['礼宾洽谈','Concierge consultation'],poly:[[55.4,-16],[58.4,-16],[58.4,-12],[55.4,-12]]}
    ];
    p.note = 'Amenity subzones are overlays inside existing gross zones, not additional floor area. No new operational kitchen. Water/drainage/electrical and hotel linen service pending specialist confirmation.';
  }
  if (!integrate) {
    // Subsets lose ancestors, so bake the original world matrix on the retained
    // floor root; room geometry and floor elevations remain in world metres.
    const old = structuredClone(j.nodes[id]);
    delete j.nodes[id].translation; delete j.nodes[id].rotation; delete j.nodes[id].scale;
    j.nodes[id].matrix = index.world.get(id).toArray();
    await saveSubset(root + '/模型/R821/' + p.id + '.glb', {j, bin: Buffer.concat(bins)}, [id]);
    j.nodes[id] = old;
    await fs.writeFile(root + '/数据/R821/' + p.id + '-plan.json', JSON.stringify(p,null,2)+'\n');
  }
}
if (!integrate) {
  await fs.writeFile(root+'/数据/R821/plans.json',JSON.stringify(plans,null,2)+'\n');
  console.log(JSON.stringify({stage:'LOCAL',floors:plans.map(p=>p.id),wholeRebuilt:false,amenities:p21.items.length}));
} else {
  const bytes = Buffer.concat(bins);
  for (const key of ['nodes','meshes','accessors','bufferViews','materials','textures','images','samplers']) {
    if (!(before[key] || []).every((n,i)=>key==='nodes'&&mutable.includes(i)||JSON.stringify(n)===JSON.stringify(j[key][i]))) throw Error('Preservation failed '+key);
  }
  await write(root+'/模型/R821/海序_R8.2.1_完整双塔模型.glb',j,bytes);
  const hash = b=>crypto.createHash('sha256').update(b).digest('hex');
  const asset = async file=>{const b=await fs.readFile(file),url='/assets/'+hash(b)+'.glb';await fs.writeFile(root+'/发布'+url,b);return url;};
  const whole=await asset(root+'/模型/R821/海序_R8.2.1_完整双塔模型.glb'),assetUpdates={};
  for (const p of plans) assetUpdates[p.id]=await asset(root+'/模型/R821/'+p.id+'.glb');
  const record={version:'R8.2.1',sourceWhole:source.whole,whole,assetUpdates,mutableNodes:mutable,sourceSHA:hash(part.b),newAmenities:p21.items.filter(i=>i.id.startsWith('TEA_')||i.id.startsWith('GUEST_DESK')).length};
  await fs.writeFile(root+'/数据/R821/build.json',JSON.stringify(record,null,2)+'\n');
  await fs.writeFile(root+'/验证/R821/preservation.json',JSON.stringify({passed:true,sourceSHA:record.sourceSHA,mutableNodes:mutable,originalBinaryPrefix:true,scope:'Four hotel fitout root transforms and four room-12 nonstructural door/wardrobe corrections; one 21F lounge placement and 21F parent additions. Core, facade, structure and all other floors unchanged'},null,2)+'\n');
  console.log(JSON.stringify({stage:'INTEGRATED',whole,changedFloors:plans.length,immutablePrefix:true}));
}
