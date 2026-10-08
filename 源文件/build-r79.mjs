import fs from 'node:fs/promises';
import * as T from 'three';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {group,box,cyl,beam,wall,door,chair,cabinet,sofa,light,M} from './office-components.mjs';
const root=import.meta.dirname+'/..';
globalThis.FileReader=class{readAsArrayBuffer(b){b.arrayBuffer().then(r=>{this.result=r;this.onloadend?.()})}};
const base=JSON.parse(await fs.readFile(root+'/基线/R7_DATA.json','utf8')),src=base.plans.find(p=>p.floor===2);
const floor1=JSON.parse(await fs.readFile(root+'/基线/A2-1f-r76-plan.json','utf8'));
const columns=floor1.columns;
const scene=new T.Scene();
const root2=group(scene,'A2_02F_R79_RESTAURANT');root2.userData={tower:'A2',floor:2,r7Twin:true,r79Fitout:true};
const layers={};for(const k of ['walls','glass','furniture','lighting','ceiling','toilets','mep','routes','clearances'])layers[k]=group(root2,k,k);
const d={doors:[],lightPoints:[]};
const mat=(name,color,extra={})=>new T.MeshStandardMaterial({name,color,roughness:.74,...extra});
const H={stone:mat('Honed pale travertine','#d9d2c4'),wood:mat('Fine natural walnut','#856a50'),linen:mat('Warm ivory linen','#e8e2d7'),fabric:mat('Tailored mineral linen','#bbb4a6'),art:mat('Brushed champagne art','#b5a27e',{metalness:.6,roughness:.36}),steel:mat('Satin kitchen stainless','#abb2af',{metalness:.8,roughness:.3}),black:mat('Dark mineral stone','#304c49'),ceramic:mat('Porcelain tableware','#f5f0e5'),food:mat('Concept seasonal plated course','#a48661')};
const rect=r=>[[r[0],r[1]],[r[2],r[1]],[r[2],r[3]],[r[0],r[3]]];
const area=p=>Math.abs(p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+a[0]*b[1]-b[0]*a[1]},0))/2;
const p={version:'HAIXU R7.9',tower:'A2',floor:2,elevation:src.elevation,height:src.height,area:src.area,polygon:src.polygon,core:src.core,ring:[54,-10,74,10],columns,coreLayout:src.coreLayout,zones:[],rooms:[],items:[],doors:[],wallBoxes:[],routes:[],labels:[],lightPoints:[],dimensionStatus:'CONCEPT DIMENSIONS; manufacturers and specialist teams to confirm',professionalApproval:false,michelinAward:false,michelinNote:'Fine-dining design brief, not a Michelin award or certification. Stars evaluate cooking; interior design alone cannot establish a star.'};
function surface(parent,name,poly,y,material){const geo=new T.ShapeGeometry(new T.Shape(poly.map(v=>new T.Vector2(...v))));geo.rotateX(Math.PI/2);const q=new T.Mesh(geo,material);q.material.side=T.DoubleSide;q.position.y=y;q.name=name;parent.add(q);return q;}
function zone(id,name,en,poly,finish=H.stone){const z={id,name,en,poly,area:+area(poly).toFixed(4)};p.zones.push(z);if(finish)surface(layers.furniture,id+' floor finish',poly,.028,finish);return z;}
function item(o,id,z,kind,extra={}){o.userData.assetId=id;o.userData.zoneId=z;o.updateWorldMatrix(true,true);const b=new T.Box3().setFromObject(o);p.items.push({id,zone:z,kind,min:b.min.toArray(),max:b.max.toArray(),...extra});return o;}
function plaque(parent,text,x,z,w=2.3,y=2.35,r=0){const g=group(parent,'Readable bilingual plaque');g.position.set(x,0,z);g.rotation.y=r;const o=box(g,'Flat readable signage',H.black,0,y,0,w,.32,.025);o.userData={coreSign:text,r75Sign:true};return g;}
function label(cn,en,x,z,y=1.5){p.labels.push({cn,en,at:[x,p.elevation+y,z]});}
function segment(name,a,b,gaps=[],glass=false){const length=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/length,(b[1]-a[1])/length];let t=0;const g=group(glass?layers.glass:layers.walls,name,glass?'glass':'walls');
 for(const [l,r]of [...gaps,[length,length]]){if(l>t+.001){const aa=[a[0]+t*u[0],a[1]+t*u[1]],bb=[a[0]+l*u[0],a[1]+l*u[1]];wall(g,name,aa,bb,null,glass,.12,3.05);}if(r>l){const o=box(g,'Door lintel',M.wall,a[0]+u[0]*(l+r)/2,2.775,a[1]+u[1]*(l+r)/2,r-l,.55,.12);o.rotation.y=-Math.atan2(u[1],u[0]);}t=r;}
 g.traverse(o=>{if(o.isMesh&&!/frame|sill/i.test(o.name)){o.updateWorldMatrix(true,false);const b=new T.Box3().setFromObject(o);p.wallBoxes.push({name,min:b.min.toArray(),max:b.max.toArray()});}});return g;}
function entry(id,z,a,b,sign=1){const o=door(d,layers.walls,id,a,b,sign);p.doors.push({...o.userData.door,zone:z});return o;}
function seat(x,z,r,id,zone){const o=chair(layers.furniture,x,z,r,false,id);o.traverse(q=>{if(q.isMesh&&q.material===M.fabric)q.material=H.fabric});return item(o,id,zone,'diningChair',{seats:1,pullback:.4});}
function placeSetting(g,x,z,r=0){const q=group(g,'Porcelain glass linen place setting');q.position.set(x,.803,z);q.rotation.y=r;cyl(q,'Porcelain charger',H.ceramic,0,.008,0,.115,.012);cyl(q,'Concept plated course',H.food,0,.02,0,.055,.018);box(q,'Folded linen napkin',H.linen,-.17,.017,0,.12,.035,.16);beam(q,'Satin cutlery',H.art,[.17,.017,-.08],[.17,.017,.08],.009);const glass=M.glass.clone();glass.opacity=.55;cyl(q,'Wine glass bowl',glass,.17,.16,.15,.043,.08);beam(q,'Wine glass stem',H.art,[.17,.015,.15],[.17,.12,.15],.007);}
function dining(x,z,seats,id,zone,w=1.25,depth=1.25){const g=group(layers.furniture,id);box(g,'Honed stone and linen dining top',H.linen,x,.77,z,w,.07,depth);box(g,'Sculpted stable pedestal',H.wood,x,.36,z,.32,.72,.32);item(g,id,zone,'table');
 if(seats===4){for(const [xx,zz,r]of[[x,z-depth/2-.62,Math.PI],[x,z+depth/2+.62,0],[x-w/2-.62,z,-Math.PI/2],[x+w/2+.62,z,Math.PI/2]])seat(xx,zz,r,id+'-S'+p.items.length,zone);}else{seat(x,z-depth/2-.62,Math.PI,id+'-S1',zone);seat(x,z+depth/2+.62,0,id+'-S2',zone);}for(const zz of[-1,1])placeSetting(g,x,z+zz*depth*.29,zz===1?Math.PI:0);return g;}
function privateTable(x,z,id,zone){const g=group(layers.furniture,id);cyl(g,'Circular solid walnut dining table',H.wood,x,.765,z,1.05,.07);cyl(g,'Stable sculpted pedestal',H.stone,x,.36,z,.32,.7);item(g,id,zone,'table');for(let i=0;i<8;i++){const a=i*Math.PI/4;seat(x+Math.sin(a)*1.7,z+Math.cos(a)*1.7,a,id+'-S'+(i+1),zone);placeSetting(g,x+Math.sin(a)*.78,z+Math.cos(a)*.78,Math.PI-a);}return g;}
function art(x,z,r=0,w=2.2){const g=group(layers.furniture,'Original non-emissive tidal artwork');g.position.set(x,0,z);g.rotation.y=r;box(g,'Champagne art frame',H.art,0,1.65,0,w,1.15,.055);box(g,'Mineral matte canvas',H.linen,0,1.65,.04,w-.09,1.06,.016);for(let i=0;i<6;i++){const q=box(g,'Abstract tidal art mark',i%2?H.wood:M.stone,(i-2.5)*w*.13,1.65,.055,w*.10,.42+i*.03,.012);q.rotation.z=-.4+i*.13;}return g;}
function equip(id,z,x,zz,w,depth,kind='worktop',height=.9,rot=0){const g=group(layers.furniture,id);g.position.set(x,0,zz);g.rotation.y=rot;box(g,'Stainless cabinet carcass',H.steel,0,height/2,0,w,height,depth);box(g,'Worktop rim',H.steel,0,height+.025,0,w+.02,.05,depth+.02);for(const a of[-1,1])box(g,'Service access handle',M.dark,w*a*.24,height*.5,depth/2+.025,.16,.025,.035);if(kind==='sink'){for(const a of[-1,1])box(g,'Recessed washing basin',M.dark,a*w*.21,height+.054,0,w*.35,.025,depth*.62);beam(g,'Hygienic faucet',H.steel,[0,height+.05,-depth*.3],[0,height+.4,-depth*.3],.016);}if(kind==='range'){for(const a of[-.3,.3])for(const b of[-.16,.16])cyl(g,'Concept electric cooking zone',M.dark,a*w,height+.06,b,.13,.012);const hood=box(layers.mep,id+' extraction canopy reserve',H.steel,x,2.6,zz,w+.3,.35,depth+.35);hood.userData.review='PENDING_EXTRACTION_FIRE_POWER';}if(kind==='fridge')box(g,'Temperature and controls',M.screen,0,height*.83,depth/2+.02,.25,.13,.035);if(kind==='rack'){g.clear();for(const y of[.15,.6,1.05,1.5,1.95])box(g,'Open washable shelf',H.steel,0,y,0,w,.045,depth);for(const a of[-1,1])for(const b of[-1,1])box(g,'Rack upright',H.steel,a*w*.47,1,depth*b*.45,.035,2,.035);for(let i=0;i<6;i++)box(g,'Labelled ingredient container',i%2?H.linen:H.wood,(i%3-1)*w*.26,.8+Math.floor(i/3)*.45,0,w*.22,.32,depth*.66);}return item(g,id,z,'equipment',{equipmentType:kind,conceptDimensions:true,operationDepth:.85});}
function path(id,points,width,color='#527f86'){p.routes.push({id,points,width});const m=mat(id,color,{transparent:true,opacity:.8});for(let i=1;i<points.length;i++)beam(layers.routes,id,m,[points[i-1][0],.06,points[i-1][1]],[points[i][0],.06,points[i][1]],.028);}
zone('CORE','既有五梯核心筒及本层卫生间','EXISTING FIVE LIFTS / WC',rect(src.core),null);
p.zones.push({id:'RING',name:'保留2m公共环廊',en:'2m PUBLIC RING',poly:rect(p.ring),hole:rect(src.core),area:144});
for(let i=0;i<4;i++){const z0=-19+i*9,z1=z0+9,z=zone('P'+(i+1),'私密包房'+(i+1),'PRIVATE DINING '+(i+1),rect([46,z0,52.4,z1]),H.wood);const cz=(z0+z1)/2+(i===0?1.1:0),start=z0+(i===0?2.7:.8);
 p.rooms.push({...z,entry:[[52.4,start],[52.4,start+1.4]],seats:8,wallType:i<2?'FIXED ACOUSTIC':'ACOUSTIC DIVIDER / SPECIALIST PENDING'});entry('P'+(i+1)+' entrance',z.id,[52.4,start],[52.4,start+1.4],-1);privateTable(49.65,cz,'P'+(i+1)+'-TABLE',z.id);item(cabinet(layers.furniture,'Private dining service and coats',51.7,z1-1.0,.8,.42,1.1),'P'+(i+1)+'-SIDE',z.id,'cabinet');art(49.9,z0+.08);label(z.name,z.en,49.7,cz,1.4);
 if(i<3)segment('Shared private acoustic wall '+i,[46,z1],[52.4,z1]);
}
const pgaps=[];for(let i=0;i<4;i++){const start=i*9+(i===0?2.7:.8);pgaps.push([start,start+1.4]);}segment('Private corridor frontage',[52.4,-19],[52.4,17],pgaps);segment('Private dining south wall',[46,17],[52.4,17]);
zone('PRIVATE_HALL','包房公共通道','PRIVATE DINING ACCESS',rect([52.4,-19,54,19]),H.stone);
zone('LINEN','洁净餐布及家具储存','CLEAN LINEN / STORAGE',rect([46,17,52.4,19]),H.stone);item(cabinet(layers.furniture,'Clean linen enclosed storage',50.0,18.4,3.2,.55,1.8),'LINEN-STORE','LINEN','cabinet');
zone('HOT_KITCHEN','热厨、装盘及洁净餐具','HOT KITCHEN / PASS',rect([54,-19,74,-10]),H.stone);
zone('PREP_KITCHEN','收货、冷藏、分类处理及洗消','RECEIVING / PREP / WASH',rect([74,-19,80.8,-10]),H.stone);
zone('STAFF','员工、清洁及封闭垃圾暂存','STAFF / CLEAN / WASTE',[[80.8,-19],[83.6,-19],[86,-16.6],[86,-10],[80.8,-10]],H.stone);
segment('Kitchen private corridor boundary',[54,-19],[54,-10]);
segment('Kitchen ring boundary',[54,-10],[74,-10],[[8.5,10],[18.0,19.4]]);entry('Kitchen controlled entrance','HOT_KITCHEN',[62.5,-10],[64,-10],-1);entry('Kitchen clean pass door','HOT_KITCHEN',[72,-10],[73.4,-10],-1);
segment('Prep staff dividing wall',[80.8,-19],[80.8,-10],[[5.2,6.6]]);entry('Staff support access','STAFF',[80.8,-13.8],[80.8,-12.4],-1);
segment('Kitchen dining boundary',[74,-10],[80.8,-10],[[1.5,2.9]]);entry('Dining service pass','PREP_KITCHEN',[75.5,-10],[76.9,-10],-1);
for(const [id,zz,x,z,w,dep,kind,h]of[
 ['K-DRY','HOT_KITCHEN',56,-17.7,2.2,.65,'rack',2],['K-HOT1','HOT_KITCHEN',58.8,-17.3,2.3,.9,'range',.9],['K-HOT2','HOT_KITCHEN',65,-17.3,2.5,.9,'range',.9],['K-STEAM','HOT_KITCHEN',70,-17.3,1.5,.9,'fridge',1.8],
 ['K-PREP','HOT_KITCHEN',61,-13.6,3.3,.9,'worktop',.9],['K-PASS','HOT_KITCHEN',69,-13.5,3.1,.9,'worktop',.9],['K-CLEAN','HOT_KITCHEN',55,-13.2,1.2,.65,'rack',2],
 ['K-COLD','PREP_KITCHEN',75.2,-17.3,1.25,.9,'fridge',2.1],['K-FREEZE','PREP_KITCHEN',77.4,-17.3,1.25,.9,'fridge',2.1],['K-RECEIVE','PREP_KITCHEN',75.3,-13.3,1.25,.7,'worktop',.9],['K-WASH','PREP_KITCHEN',78.7,-13.3,1.65,.75,'sink',.9],
 ['S-CLEAN','STAFF',83,-17.2,1.1,.6,'rack',2],['S-WASTE','STAFF',84.6,-14.9,.8,.7,'worktop',.9],['S-LOCKERS','STAFF',83,-11.1,1.8,.55,'fridge',1.9]])equip(id,zz,x,z,w,dep,kind,h);
zone('DINING','景观散座与品鉴餐厅','SEASONAL TASTING DINING',rect([74,-10,86,10]),H.stone);
segment('Dining west glass frontage',[74,-10],[74,10],[[6.2,8.0]],true);entry('Dining guest entrance','DINING',[74,-3.8],[74,-2.0],-1);
for(const z of[-6,-.3,4,8])dining(76.9,z,4,'D-W'+z,'DINING',1.15,1.1);
for(const z of[-5,4])dining(83.45,z,4,'D-E'+z,'DINING',1.15,1.1);
for(const z of[-.7,8.0])dining(83.4,z,2,'D-TWO'+z,'DINING',.9,.8);
// Furniture avoids the actual east column line at x=80.9. The main aisle is x=79.7.
zone('WELCOME','迎宾、预约核验及等候','HOST / RESERVATIONS',rect([54,10,64.8,19]),H.stone);
const host=group(layers.furniture,'Sculpted reservation host desk');box(host,'Honed stone host front',H.stone,59.2,.55,12.5,2.8,1.1,.7);box(host,'Walnut host inset',H.wood,59.2,.64,12.91,2.6,.72,.035);box(host,'Booking console',M.dark,59.5,1.17,12.5,.35,.23,.15);item(host,'HOST','WELCOME','counter');
item(sofa(layers.furniture,57.4,16.0,2.6,0),'WELCOME-SOFA','WELCOME','sofa');art(58,18.5,Math.PI,2.8);plaque(layers.walls,'HAI YU TABLE / 澜席 A2',59.2,11.1,4.2,2.2);
zone('LOUNGE','茶酒品鉴与公共休息','WINE / TEA LOUNGE',rect([64.8,10,74,19]),H.wood);
item(cabinet(layers.furniture,'Curated wine and tea library',69,18.15,4.4,.55,2.4),'WINE-LIBRARY','LOUNGE','cabinet');item(sofa(layers.furniture,68.8,14.9,2.6,0),'TEA-SOFA','LOUNGE','sofa');dining(71.8,12.0,2,'TEA-TABLE','LOUNGE',.7,.7);art(68.8,10.2,0,2.2);
zone('SOUTH_DINING','安静双人品鉴与艺术廊','INTIMATE DINING / ART',[[74,10],[86,10],[86,16.6],[83.6,19],[74,19]],H.stone);
dining(76.9,14.4,2,'S-TWO1','SOUTH_DINING',.95,.85);dining(83.45,14.4,2,'S-TWO2','SOUTH_DINING',.95,.85);art(78.8,18.4,Math.PI,2.1);art(83,18.25,Math.PI,1.4);
for(const zone of p.zones.filter(z=>!['CORE','RING','PRIVATE_HALL','LINEN'].includes(z.id))){surface(layers.ceiling,zone.id+' removable acoustic ceiling',zone.poly,3.30,H.linen);const c=zone.poly.reduce((s,v)=>[s[0]+v[0]/zone.poly.length,s[1]+v[1]/zone.poly.length],[0,0]);light(d,layers.lighting,c[0],c[1],2.2,0,true);}
for(const i of p.items.filter(i=>i.kind==='table')){const x=(i.min[0]+i.max[0])/2,z=(i.min[2]+i.max[2])/2;const g=group(layers.lighting,'Warm dining pendant');cyl(g,'Opal pendant diffuser',M.light,x,2.8,z,.15,.24);beam(g,'Thin champagne suspension',H.art,[x,2.93,z],[x,3.3,z],.005);}
for(const id of ['M','F','A']){const reserve=src.coreLayout.reserves[['M','F','A'].indexOf(id)],r=reserve.rect;const g=group(layers.toilets,'Existing '+id+' WC infill');cyl(g,'Ceramic WC pedestal',M.ceramic,r[0]+.65,.25,r[3]-.5,.21,.4);cyl(g,'WC pan',M.ceramic,r[0]+.65,.44,r[3]-.5,.24,.1);box(g,'Washbasin and concealed drain',H.stone,r[2]-.55,.84,r[3]-.3,.7,.15,.42);box(g,'Mirror',M.mirror,r[2]-.55,1.55,r[3]-.055,.65,.9,.025);if(id==='A')beam(g,'Accessible grab rail',H.art,[r[0]+.25,.75,r[3]-.75],[r[0]+.25,.75,r[3]-.2],.025);g.userData.review='PENDING_SANITARY_ACCESSIBILITY_MEP';}
path('GUEST ARRIVAL',[[64,3],[73,3],[73,9],[64,9],[60.5,9],[60.5,11.2]],1.4);
path('PUBLIC RING',[[55,-9],[73,-9],[73,9],[55,9],[55,-9]],2.0);
path('PRIVATE DINING',[[60.5,11.2],[60.5,9],[55,9],[53.23,9],[53.23,-16.2]],1.5,'#ba9b60');
path('MAIN DINING',[[73,3],[73,-2.9],[74.5,-2.9],[79.7,-2.9],[79.7,14.4]],1.35,'#4b858a');
path('CLEAN FOOD PASS',[[69,-15],[72.7,-15],[72.7,-11],[76.2,-11],[76.2,-9],[79.7,-9],[79.7,14]],1.2,'#72a88a');
path('DIRTY DISHES',[[79.7,6],[79.7,-8.8],[79,-8.8],[76.2,-8.8],[76.2,-10.7],[79,-10.7],[79,-12.1]],1.1,'#b87869');
path('CONTROLLED RECEIVING / WASTE',[[83,-12],[83,-15],[79.7,-15],[79.7,-10.8],[72.7,-10.8],[73,-9],[73,3]],1.1,'#837299');
for(const [cn,en,x,z]of[['迎宾与预约','HOST / RESERVATIONS',59,14],['茶酒品鉴','WINE / TEA LOUNGE',69,14],['时令品鉴散座','SEASONAL TASTING DINING',81,0],['热厨与装盘','HOT KITCHEN / PASS',64,-14],['收货及洗消','RECEIVING / WASH',77,-14],['本层卫生间由核心筒通道到达','WC VIA CORE SERVICE PASSAGE',64,-1.8]])label(cn,en,x,z);
p.lightPoints=d.lightPoints;p.totalDiningSeats=p.items.filter(i=>i.kind==='diningChair'&&i.zone!=='LOUNGE').length;p.nonDiningLoungeSeats=2;
p.kitchenWorkflow=['Receiving → dry/cold storage → classified prep → cooking → plating → clean pass','Dirty tableware → dish return → wash/sanitize → clean storage'];p.unresolved=['No dedicated full-height service lift exists in the current model; daily supplies and waste operation cannot rely on the five public lifts without a specialist logistics design.','Clean service and dish return share a controlled dining service portal; separation by operational timing and dedicated carts requires food-safety review.','Exhaust, make-up air, kitchen power, drainage/grease interceptor, food licensing, fire/egress, acoustic and structural review remain pending.'];
await fs.writeFile(root+'/数据/A2-2f-r79-plan.json',JSON.stringify(p,null,2));
root2.userData.placement='PARENT_FLOOR_TRANSFORM';root2.userData.floorElevation=p.elevation;
await fs.writeFile(root+'/模型/r79-2f-fitout.glb',Buffer.from(await new GLTFExporter().parseAsync(scene,{binary:true,onlyVisible:false})));
const lobbyScene=new T.Scene(),lobby=group(lobbyScene,'A2_01F_R79_CONCIERGE_BACKDROP');lobby.userData={r7Twin:true,tower:'A2',floor:1,r79Concierge:true};const wl=group(lobby,'walls','walls');
box(wl,'Freestanding interior concierge backdrop; facade untouched',H.stone,70.1,1.55,12.9,6.8,3.1,.12);const sign=plaque(wl,'HAI YU A2',70.1,12.985,4.8,2.22);sign.name='HAI_YU_A2_CENTERED_WALL_SIGN';
const furniture=group(lobby,'furniture','furniture');for(const x of [68.5,71.7])box(furniture,'Champagne desk accent',H.art,x,.55,15.49,.02,.85,.014);box(furniture,'Concierge booking display',M.screen,71.3,1.25,14.96,.36,.26,.065);
const lights=group(lobby,'lighting','lighting');light(d,lights,70.1,14.2,3.4,0,true);
await fs.writeFile(root+'/模型/r79-1f-backdrop.glb',Buffer.from(await new GLTFExporter().parseAsync(lobbyScene,{binary:true,onlyVisible:false})));
floor1.version='HAIXU R7.9';floor1.conciergeChange={wallCenter:[70.1,12.9],deskCenter:[70.1,15.1],oldDeskCenter:[69.1,14.7],sign:'HAI YU A2',staffClearance:1.74,publicSouthApproach:3.1,facadeUnchanged:true};
for(const i of floor1.items){if(i.id==='CONCIERGE'){i.min[0]+=1;i.max[0]+=1;i.min[2]+=.4;i.max[2]+=.4;}if(i.id==='LUGGAGE'){i.min[0]-=3.1;i.max[0]-=3.1;}}
floor1.items.push({id:'HOTEL-BACKDROP',zone:'HOTEL',kind:'wall',min:[66.7,0,12.84],max:[73.5,3.1,12.96]});floor1.labels=floor1.labels.map(l=>l.en.includes('HOTEL CONCIERGE')?{...l,cn:'HAI YU A2 · 酒店礼宾',en:'HOTEL CONCIERGE / HAI YU A2',at:[70.1,1.6,15.1]}:l);
await fs.writeFile(root+'/数据/A2-1f-r79-plan.json',JSON.stringify(floor1,null,2));
const seats=p.items.filter(i=>i.kind==='diningChair'&&i.zone!=='LOUNGE').map(i=>[i.id,i.zone,(i.min[0]+i.max[0])/2,(i.min[2]+i.max[2])/2]);await fs.writeFile(root+'/数据/A2-2f-seats.csv','seat_id,zone,x_m,z_m\n'+seats.map(r=>r.join(',')).join('\n')+'\n');
console.log(JSON.stringify({version:p.version,area:p.area,sum:p.zones.reduce((s,z)=>s+z.area,0),seats:p.totalDiningSeats,privateRooms:4,newEquipment:p.items.filter(i=>i.kind==='equipment').length,concierge:floor1.conciergeChange}));
