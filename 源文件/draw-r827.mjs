import fs from 'node:fs/promises';
import {renderRestoredPlan,renderBridgeOverview,wrapPlan} from './r827-plan-svg.mjs';
const root=import.meta.dirname+'/..',get=async p=>JSON.parse(await fs.readFile(root+'/'+p));
const plans=await get('数据/R827/plans.json'),bridges=await get('数据/R827/bridge-study.json');
await fs.mkdir(root+'/发布/drawings/R827',{recursive:true});await fs.mkdir(root+'/图纸/R827',{recursive:true});
async function save(name,body){const svg=body.startsWith('<svg')?body:wrapPlan(body);await fs.writeFile(root+'/发布/drawings/R827/'+name+'.svg',svg);await fs.writeFile(root+'/图纸/R827/'+name+'.svg',svg);}
for(const p of plans.filter(p=>!p.id.startsWith('link')))await save(p.id,renderRestoredPlan(p));
for(const floor of[22,25]){
 const list=bridges.bridges||bridges.levels||bridges.plans||[],b=list.find(a=>Number(a.floor)===floor)||{},z=b.centerZ??-5,start=b.startX??16,end=b.endX??46;
 const x=v=>80+(v-10)*22,y=v=>420+(v-z)*35;
 let s='<text x="40" y="44" font-size="25">R8.2.7 / '+floor+'F 桥廊方案A</text><text x="40" y="82" font-size="16">约30m跨 · 2.5—3m桁架体量 · 两端滑动支座 · 2.4m通行带</text>';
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
 s+='<text x="80" y="120" font-size="14">标高 +'+b.elevation+'m；图示缝宽10mm，仅为示意，非位移计算值。</text><text x="80" y="150" font-size="18">桥廊不计为必要疏散出口</text><text x="80" y="190" font-size="14">缝宽、位移包络、支座选型、节点耐火与排烟均待专业确认。</text><text x="80" y="218" font-size="13">支座符号位于平面下方供辨识，不按比例；红色分隔线明确留2.64m门口。</text><text x="80" y="745" font-size="14">本图为模型接口平面示意；实际碰撞、净空结果见验证/R827/bridge-geometry.json。</text>';
 await save('link'+floor,s);
}
await save('p0-overview',renderBridgeOverview(bridges.bridges));
console.log(JSON.stringify({version:'R8.2.7',drawings:plans.length+1,shaftDesign:'WITHDRAWN',conceptOnly:true}));
