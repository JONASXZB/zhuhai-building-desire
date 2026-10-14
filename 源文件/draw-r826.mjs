import fs from 'node:fs/promises';
const root=import.meta.dirname+'/..',get=async p=>JSON.parse(await fs.readFile(root+'/'+p));
const plans=await get('数据/R826/plans.json'),shaft=await get('数据/R826/shaft-study.json'),bridges=await get('数据/R826/bridge-study.json');
await fs.mkdir(root+'/发布/drawings/R826',{recursive:true});await fs.mkdir(root+'/图纸/R826',{recursive:true});
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const note='待结构/消防/电梯专业确认';
async function save(name,body){const svg='<svg xmlns="http://www.w3.org/2000/svg" width="1100" height="900" viewBox="0 0 1100 900"><rect width="1100" height="900" fill="#f5f5ed"/><g font-family="Arial, sans-serif" fill="#234942">'+body+'<text x="40" y="850" font-size="16">'+note+'</text><text x="40" y="878" font-size="14">概念模型几何图；不构成工程确认。A2 22—24F井道占用与移位净空检查未覆盖。</text></g></svg>';await fs.writeFile(root+'/发布/drawings/R826/'+name+'.svg',svg);await fs.writeFile(root+'/图纸/R826/'+name+'.svg',svg);}
for(const p of plans.filter(p=>!p.id.startsWith('link'))){
 const poly=p.polygon||[[46,-18],[84,-18],[84,18],[46,18]],xs=poly.map(v=>v[0]),zs=poly.map(v=>v[1]),minx=Math.min(...xs),minz=Math.min(...zs),scale=650/Math.max(Math.max(...xs)-minx,Math.max(...zs)-minz),x=v=>70+(v-minx)*scale,y=v=>115+(v-minz)*scale;
 const box=(r,fill,stroke='#71857b')=>'<rect x="'+x(r[0])+'" y="'+y(r[1])+'" width="'+(r[2]-r[0])*scale+'" height="'+(r[3]-r[1])*scale+'" fill="'+fill+'" stroke="'+stroke+'"/>';
 let s='<text x="40" y="42" font-size="25">HAI XU / R8.2.6 · '+esc(p.tower||'A2')+' '+esc(p.floor)+'F / P0</text><text x="40" y="76" font-size="17">'+esc(p.name?.[0]||p.id)+'</text>';
 s+='<polygon points="'+poly.map(a=>x(a[0])+','+y(a[1])).join(' ')+'" fill="white" stroke="#294f47" stroke-width="2"/>';
 for(const z of p.zones||[])if(z.poly)s+='<polygon points="'+z.poly.map(a=>x(a[0])+','+y(a[1])).join(' ')+'" fill="'+(z.id==='CORE'?'#d7ddd7':'none')+'" stroke="#bcc7bc"/>';
 for(const a of p.items||[])if(a.rect?.every(Number.isFinite))s+=box(a.rect,'#d5cab5');
 for(const c of p.columns||[])if(c.rect)s+=box(c.rect,'#263e39');
 if(p.wetZoneReplan)s+=box(p.wetZoneReplan.newRect,'none','#b26c3e')+'<text x="790" y="350" font-size="14">橙框：用户授权的06湿区重排</text>';
 s+=box([69,-16,72,-13],'#9bc6b888','#326b5d')+'<text x="'+x(70.5)+'" y="'+y(-14.2)+'" text-anchor="middle" font-size="13">SV1 / 3×3m</text>';
 for(const r of p.serviceRoutes||p.p0Routes||p.routes||[]){if(!r.points)continue;const v=r.points.map(a=>[a[0],a.length===3?a[2]:a[1]]);s+='<polyline points="'+v.map(a=>x(a[0])+','+y(a[1])).join(' ')+'" fill="none" stroke="#397d8b" stroke-width="'+Math.max(2,(r.width||1.2)*scale)+'" stroke-opacity=".45"/>';}
 s+='<text x="790" y="150" font-size="16">↑ N / 坐标单位m</text><text x="790" y="190" font-size="14">绿色：井道概念占位</text><text x="790" y="220" font-size="14">浅蓝：后勤水平路径</text><text x="790" y="250" font-size="14">灰棕：当前家具包络</text><text x="790" y="290" font-size="14">楼板开洞、底坑及前室</text><text x="790" y="315" font-size="14">专业确认仍未取得</text>';
 await save(p.id,s);
}
for(const floor of[22,25]){
 const list=bridges.bridges||bridges.levels||bridges.plans||[],b=list.find(a=>Number(a.floor)===floor)||{},z=b.centerZ??-5,start=b.startX??16,end=b.endX??46;
 const x=v=>80+(v-10)*22,y=v=>420+(v-z)*35;
 let s='<text x="40" y="44" font-size="25">R8.2.6 / '+floor+'F 桥廊方案A</text><text x="40" y="82" font-size="16">约30m跨 · 2.5—3m桁架体量 · 两端滑动支座 · 2.4m通行带</text>';
 s+='<rect x="'+x(start)+'" y="'+y(z-4)+'" width="'+(end-start)*22+'" height="280" fill="#e5e7e0" stroke="#53756a"/><rect x="'+x(start)+'" y="'+y(z-1.2)+'" width="'+(end-start)*22+'" height="84" fill="#a6cfbe" stroke="#326b5d"/>';
 s+='<text x="'+x((start+end)/2)+'" y="260" text-anchor="middle" font-size="14">约30m概念连接轴距</text><text x="'+x((start+end)/2)+'" y="426" text-anchor="middle" font-size="15">2.4m净通行带</text>';
 for(const [endName,a,direction]of[['A1',start,1],['A2',end,-1]]){
  const separation=b.fireSeparations?.find(f=>f.end===endName),fireX=separation?.x??a+direction*.3,grossOpening=separation?.grossOpeningWidth??2.64,openingNorth=y(z-grossOpening/2),openingSouth=y(z+grossOpening/2),axisX=x(fireX),bearingX=x(b.supports?.find(p=>p.end===endName)?.position?.[0]??a+direction*.5),jointX=x(b.joints?.find(j=>j.end===endName)?.rect?.[0]??a);
  // The fire-plan line leaves the same gross opening as the model. Separate
  // dashed joint lines and below-plan bearing symbols cannot imply a solid end wall.
  s+='<path data-role="fire-separation" data-end="'+endName+'" data-opening-width="'+grossOpening+'" d="M '+axisX+' '+y(z-4)+' L '+axisX+' '+openingNorth+' M '+axisX+' '+openingSouth+' L '+axisX+' '+y(z+4)+'" fill="none" stroke="#ae5e55" stroke-width="4"/>';
  s+='<path data-role="expansion-joint" data-end="'+endName+'" data-illustrative-width="0.01" d="M '+jointX+' '+(y(z-4)-10)+' L '+jointX+' '+(y(z+4)+10)+'" fill="none" stroke="#c28b63" stroke-width="1.5" stroke-dasharray="4 4"/>';
  s+='<text x="'+(endName==='A1'?80:910)+'" y="414" font-size="13">'+endName+' 门口'+grossOpening.toFixed(2)+'m</text><text x="'+x(a)+'" y="587" text-anchor="middle" font-size="13" fill="#ae5e55">防火分隔概念 / 留门口</text>';
  s+='<g data-role="sliding-bearing-symbol" data-end="'+endName+'" stroke="#587487" fill="#d8e1e4"><path d="M '+bearingX+' 563 L '+bearingX+' 572 M '+bearingX+' 594 L '+bearingX+' 602" stroke-dasharray="3 4"/><rect x="'+(bearingX-19)+'" y="605" width="38" height="5"/><rect x="'+(bearingX-19)+'" y="622" width="38" height="5"/>';
  for(const dx of[-11,0,11])s+='<circle cx="'+(bearingX+dx)+'" cy="616" r="5"/>';
  s+='<path d="M '+(bearingX-30)+' 639 L '+(bearingX+30)+' 639 M '+(bearingX-30)+' 639 l 5 -3 m -5 3 l 5 3 M '+(bearingX+30)+' 639 l -5 -3 m 5 3 l -5 3" fill="none"/></g>';
  s+='<text x="'+x(a)+'" y="662" text-anchor="middle" font-size="13">'+endName+'端滑动支座示意</text><text x="'+x(a)+'" y="702" text-anchor="middle" font-size="13" fill="#9b6b48">伸缩缝10mm示意（不按比例）</text>';
 }
 s+='<text x="80" y="120" font-size="14">标高 +'+b.elevation+'m；图示缝宽10mm，仅为示意，非位移计算值。</text><text x="80" y="150" font-size="18">桥廊不计为必要疏散出口</text><text x="80" y="190" font-size="14">缝宽、位移包络、支座选型、节点耐火与排烟均待专业确认。</text><text x="80" y="218" font-size="13">支座符号位于平面下方供辨识，不按比例；红色分隔线明确留2.64m门口。</text><text x="80" y="745" font-size="14">本图为模型接口平面示意；实际碰撞、净空结果见验证/R826/bridge-geometry.json。</text>';
 await save('link'+floor,s);
}
let s='<text x="40" y="44" font-size="25">R8.2.6 / P0井道与桥廊专项总览</text><text x="40" y="85" font-size="17">SV1：A2 B2至30F · 3×3m · B2下约1.5m底坑 · 冲顶概念</text><rect x="155" y="130" width="75" height="620" fill="#aacfbf" stroke="#326b5d"/>';
for(let f=1;f<=30;f++){const y=720-f*18;s+='<line x1="125" y1="'+y+'" x2="250" y2="'+y+'" stroke="'+([22,23,24].includes(f)?'#c26550':'#628377')+'" '+([22,23,24].includes(f)?'stroke-dasharray="6 4"':'')+'/>';if([1,2,4,20,21,22,23,24,25,26,29,30].includes(f))s+='<text x="270" y="'+(y+5)+'" font-size="14">'+f+'F'+([22,23,24].includes(f)?' 井道平面与净空未覆盖':'')+'</text>';}
s+='<text x="80" y="784" font-size="14">B1 -4.20m / B2 -7.80m；基坑与基础、防水及每层楼板开洞待专业确认。</text><text x="620" y="170" font-size="20">22F / 25F桥廊方案A</text><text x="620" y="215" font-size="16">30m跨 / 桁架高2.5—3m</text><text x="620" y="255" font-size="16">两端滑动支座与伸缩缝</text><text x="620" y="295" font-size="16">桥内2.4m通行带</text><text x="620" y="340" font-size="16">桥两端防火分隔概念</text><text x="620" y="385" font-size="16">桥廊不计为必要疏散出口</text><text x="620" y="450" font-size="14">后勤路径：卸货→SV1→餐厅/员工餐厅/酒店</text><text x="620" y="485" font-size="14">运营方案指定货运使用SV1，客梯不列入</text><text x="620" y="520" font-size="14">日常货运图；实际投运仍依赖专业确认。</text>';
await save('p0-overview',s);console.log(JSON.stringify({drawings:plans.filter(p=>!p.id.startsWith('link')).length+3,conceptOnly:true}));
