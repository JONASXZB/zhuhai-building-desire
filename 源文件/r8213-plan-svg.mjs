import {renderExecutivePlanR8212,executivePlanProjectionR8212,escapeSvgR8212 as esc} from './r8212-plan-svg.mjs';
const round=n=>Number(n.toFixed(3));
const room={PROJECT:'CEO',FOCUS:'CTO',E2:'董事会',DIRECTOR_0:'COO',DIRECTOR_1:'CFO',DIRECTOR_2:'CPO',DIRECTOR_3:'研发平台主管',DIRECTOR_4:'国际业务',DIRECTOR_5:'战略法务'};
export function artDrawingSummaryR8213(plan,study){
 if(plan?.id!=='a2f20'||study?.floorId!=='a2f20'||study.artworkCount!==11||study.addedComponents?.length!==11)throw Error('R8213 requires the exact 20F eleven-piece art study');
 if(new Set(study.addedComponents.map(a=>a.id)).size!==11||study.addedComponents.some(a=>!a.bounds?.every(Number.isFinite)||a.bounds.length!==6||!a.mount?.sourceNodes?.length))throw Error('R8213 artwork requires actual geometry bounds and retained support');
 if(study.addedComponents.filter(a=>a.kind==='relief').length!==8||study.addedComponents.filter(a=>a.kind==='sculpture').length!==3||plan.fixedWorkstations!==10)throw Error('R8213 artwork scope changed');
 return {version:'R8.2.13',floorId:'a2f20',artworks:11,reliefs:8,sculptures:3,fixedWorkstations:10,offices:8,layoutMoved:false,professionalApproval:false,drawings:1};
}
export function renderArtPlanR8213(plan,study,previousPlan,executiveStudy){
 const summary=artDrawingSummaryR8213(plan,study),p=executivePlanProjectionR8212(plan.polygon);
 // The R8212 furniture and chairs remain a background. Historical moves are
 // deliberately absent from this release's drawing and change count.
 let svg=renderExecutivePlanR8212(previousPlan,{...executiveStudy,addedComponents:[],moves:[],changes:[]});
 const start=svg.indexOf('<text x="885" y="177"'),end=svg.indexOf('<metadata>',start);
 if(start<0||end<start)throw Error('Retained plan legend boundary changed');
 const text=(x,y,size,t,extra='')=>`<text x="${x}" y="${y}" font-size="${size}" ${extra}>${esc(t)}</text>`;
 let additions='';
 for(const [k,a]of study.addedComponents.entries()){
  const [x,z,x2,z2]=a.rect,centre=[(x+x2)/2,(z+z2)/2],normal=a.kind==='relief'?a.viewNormal:[0,0,0];
  // The last office's north-wall artwork shares its edge with the long room
  // title. Place its callout above/right of that edge, clear of both room text
  // and the neighbouring office's callout; the actual artwork stays in place.
  const tag=a.id==='DIRECTOR_5_RELIEF'?[centre[0]+1.65,centre[1]-.20]:a.id==='CEO_SCULPTURE'?[centre[0],centre[1]+.35]:[centre[0]+normal[0]*.48,centre[1]+normal[2]*.48];
  additions+=`<g data-role="artwork" data-art-id="${esc(a.id)}" data-world-bounds="${a.bounds.join(',')}" data-source-support="${a.mount.sourceNodes.join(',')}"><rect x="${p.x(x)}" y="${p.y(z)}" width="${Math.max(1,round((x2-x)*p.scale))}" height="${Math.max(1,round((z2-z)*p.scale))}" fill="#a38b61" stroke="#775b34" stroke-width="2"/><path d="M${p.x(centre[0])} ${p.y(centre[1])}L${p.x(tag[0])} ${p.y(tag[1])}" stroke="#775b34"/><circle cx="${p.x(tag[0])}" cy="${p.y(tag[1])}" r="8" fill="#4b766b"/>`+text(p.x(tag[0]),p.y(tag[1])+3,9,k+1,'text-anchor="middle" fill="white"')+'</g>';
 }
 let y=177;
 additions+=text(885,y,18,'本轮科技艺术陈设 · 11件');y+=31;
 for(const t of['流形浮雕 8 幅 / 双轨雕塑 3 件','既有隔墙与柜面安装，原布局保持','8办公室 / 10固定岗位 / 32会议椅']){additions+=text(885,y,12,t);y+=25;}
 y+=12;
 additions+=`<g data-role="drawing-legend"><circle cx="892" cy="${y}" r="7" fill="#4b766b"/>`+text(892,y+3,9,'1','text-anchor="middle" fill="white"')+text(906,y+4,11,'艺术品编号')+`<circle cx="1028" cy="${y}" r="7" fill="#315c80"/>`+text(1028,y+3,9,'1','text-anchor="middle" fill="white"')+text(1042,y+4,11,'固定岗位数')+`<rect x="1158" y="${y-7}" width="15" height="14" fill="#d4c7ad"/>`+text(1180,y+4,11,'保留家具')+'</g>';
 y+=35;
 for(const[k,a]of study.addedComponents.entries()){additions+=text(885,y,12,`${k+1}. ${room[a.zone]} · ${a.titleCN}`);y+=29;}
 y+=22;
 for(const t of['浮雕：1.60 × 0.90m，中心高2.05m。','墙面留约11mm间隙，属安装概念。','雕塑：置于现有柜顶，底座有真实接触。','本图为艺术定位投影，不代表地面占用。','静态低面数几何，无贴图、动画或新增灯。','R8212桌椅、工位、屏幕与柜体均保留。','其他楼层、公厕、结构与幕墙保持。']){additions+=text(885,y,12,t);y+=24;}
 const notes=['仅新绘A2 20F艺术定位；22F / 23F / 24F完整平面分别未覆盖。','待结构/消防/电梯专业确认；艺术品锚固、承重、安装与照明待专业确认。','局部三角面及支承检查不等于工程认证；SV1保持撤回，桥廊不计为必要疏散出口。'];
 notes.forEach((t,k)=>{additions+=text(40,1044+k*25,12,t);});
 svg=svg.slice(0,start)+additions+svg.slice(end);
 svg=svg.replace('HAI XU / R8.2.12 · A2 20F 高级管理层','HAI XU / R8.2.13 · A2 20F 科技艺术陈设').replace('全层家具平面 · 真实世界坐标 m','艺术定位与保留家具背景 · 模型坐标 m').replace('会议、访客及休息席不计入编制；图示为概念家具平面，专业确认状态见页末。','本轮新增11件艺术品；原办公室布局、家具与会议席位保持。');
 return svg.replace(/<metadata>.*?<\/metadata>/s,'<metadata>'+esc(JSON.stringify({...summary,source:'数据/R8213/art-study.json',units:'m',uncovered:[22,23,24]}))+'</metadata>');
}
