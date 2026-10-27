import fs from 'node:fs/promises';
const root=import.meta.dirname+'/..',get=async p=>JSON.parse(await fs.readFile(root+'/'+p,'utf8')),study=await get('数据/R8214/dining-study.json'),p=(await get('数据/R8214/plans.json')).find(p=>p.id==='a2f4');
const X=x=>90+(x-44)*20,Y=z=>125+(z+21)*20,escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const rect=(r,fill,stroke='#87988d',extra='')=>`<rect x="${X(r[0])}" y="${Y(r[1])}" width="${(r[2]-r[0])*20}" height="${(r[3]-r[1])*20}" fill="${fill}" stroke="${stroke}" ${extra}/>`;
const poly=(points,fill,stroke='#52655a')=>`<polygon points="${points.map(([x,z])=>X(x)+','+Y(z)).join(' ')}" fill="${fill}" stroke="${stroke}"/>`;
const text=(x,y,s,size=14)=>`<text x="${x}" y="${y}" font-size="${size}">${escape(s)}</text>`;
const svg=[`<svg xmlns="http://www.w3.org/2000/svg" width="1500" height="1120" viewBox="0 0 1500 1120"><rect width="1500" height="1120" fill="#faf9f5"/><g font-family="Noto Sans CJK SC,Arial,sans-serif" fill="#263c33">`,text(80,48,'海序 R8.2.14 · A2 4F 员工餐厅',28),text(80,82,'120席 / 30张四人桌 · 米制局部布置 · 标高 +12.60m · 北向为 −Z',17),poly(p.polygon,'#f0eee6')];
for(const z of p.zones)svg.push(poly(z.poly,z.kind==='core'?'#c9cdc8':z.kind==='corridor'?'#e6f1f0':'#f8f6ee','#ced2c9'));
for(const i of p.items.filter(i=>!i.r8214))svg.push(rect(i.rect,'#b4c0b1','#80917d'));
for(const c of p.columns)svg.push(rect(c.rect,'#43574b','#263c33'));
for(const r of study.routes)svg.push(`<polyline points="${r.points.map(([x,z])=>X(x)+','+Y(z)).join(' ')}" fill="none" stroke="#247d92" stroke-width="24" opacity=".18"/><polyline points="${r.points.map(([x,z])=>X(x)+','+Y(z)).join(' ')}" fill="none" stroke="#247d92" stroke-width="1.5"/>`);
for(const r of study.newDining){
 svg.push(rect(r.operationRect,'none','#c19c64','stroke-dasharray="4 3"'),rect([r.x-.7,r.z-.4,r.x+.7,r.z+.4],'#b99b76','#655540'));
 for(const dx of[-.4,.4])for(const dz of[-.76,.76])svg.push(rect([r.x+dx-.225,r.z+dz-.23,r.x+dx+.225,r.z+dz+.23],'#72867a','#415447'));
 svg.push(text(X(r.x)-9,Y(r.z)+4,r.id.slice(-2),10));
}
const info=['本轮实际改动','原8组六人餐桌解除引用；历史几何保留。','新增30张四人桌和120张独立餐椅。','其他家具、厨房、卫生间、原墙柱及核心筒保留。','','使用与容量','498个总部固定岗位：100 / 100 / 100 / 99 / 99。','若含A1硬件48人：110 / 109 / 109 / 109 / 109。','假设五批，每批20分钟用餐＋4分钟复位。','120席是座位上限，不是厨房或电梯运力承诺。','','局部几何检查','虚线：每桌操作包络，椅后增加0.50m。','蓝带：四条1.20m宽、2.20m高局部通道。','通道终点仅为原公共环廊；非全层疏散结论。','原地面饰层+45mm保留，家具底部与之齐平。','','投用前仍需完成','厨房约5餐/分钟配餐、洗消及高峰实测。','后勤运输、洁污、消防、无障碍与洁具核算。','按逐层最大人数重新核算；固定岗位不是峰值。','SV1仍撤回；22—24F完整平面未覆盖。'];
info.forEach((s,k)=>svg.push(text(1000,155+k*35,s,k===0||k===5||k===11||k===17?19:14)));
svg.push(text(80,1040,'尺寸单位：m；本图由最终布置数据生成，非施工图。未改其他49条楼层/桥廊平面。',15),`<line x1="100" y1="995" x2="200" y2="995" stroke="#263c33" stroke-width="4"/>`,text(100,1020,'0                 5m',13),text(900,120,'↑ N',18),'</g></svg>');
const out=svg.join('\n');for(const path of['图纸/R8214/a2f4.svg','发布/drawings/R8214/a2f4.svg','预览图/R8214/a2f4-plan.svg']){await fs.mkdir(root+'/'+path.slice(0,path.lastIndexOf('/')),{recursive:true});await fs.writeFile(root+'/'+path,out);}console.log(JSON.stringify({version:'R8.2.14',drawing:'a2f4',tables:30,chairs:120}));
