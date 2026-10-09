import json,html,csv
from pathlib import Path
r=Path(__file__).resolve().parent.parent
out=r/'图纸';out.mkdir(exist_ok=True)
web=r/'发布/drawings';web.mkdir(exist_ok=True)
esc=html.escape
for f in (14,26):
 p=json.loads((r/f'数据/A2-{f}f-r80-plan.json').read_text());S=18;X=lambda x:65+(x-44)*S;Y=lambda z:105+(z+19)*S
 s=['<svg xmlns="http://www.w3.org/2000/svg" width="1260" height="900" viewBox="0 0 1260 900"><rect width="1260" height="900" fill="#faf9f4"/>']
 def text(x,y,t,size=12):return f'<text x="{x}" y="{y}" font-family="system-ui,sans-serif" font-size="{size}" fill="#254b45">{esc(str(t))}</text>'
 def poly(v):return ' '.join(f'{X(x):.2f},{Y(z):.2f}' for x,z in v)
 s.append(text(65,36,f'HAI XU R8.0 / A2 {f}F '+('futureAI研发总部样板' if f==14 else '静澜高端酒店样板'),24))
 s.append(text(65,63,f'建筑毛面积 {p["area"]}㎡ · 标高 +{p["elevation"]:.2f}m · 既有核心筒256㎡ · 环廊144㎡ · 北向−Z',14))
 colors={'core':'#c3d0ca','corridor':'#e8eee7','office':'#dce4e3','project':'#d9e0d4','meeting':'#d4dedc','focus':'#cad9d9','support':'#ddd8cd','room':'#e8e0d4','suite':'#dac9a9','accessible':'#d8e1d7','lounge':'#e3d6be'}
 for z in p['zones']:
  s.append(f'<polygon points="{poly(z["poly"])}" fill="{colors.get(z["kind"],"#ddd")}" stroke="#365c55" stroke-width="1.3"/>')
 # Redraw core after the ring outer polygon; prevents ring paint hiding preserved core.
 s.append(f'<polygon points="{poly(p["zones"][0]["poly"])}" fill="#c3d0ca" stroke="#365c55" stroke-width="2"/>')
 for it in p['items']:
  a,b,c,d=it['rect'];s.append(f'<rect x="{X(a):.2f}" y="{Y(b):.2f}" width="{(c-a)*S:.2f}" height="{(d-b)*S:.2f}" fill="#fbfaf5" stroke="#6b7e78" stroke-width=".7"/>')
 for c in p['columns']:
  a,b,c,d=c['rect'];s.append(f'<rect x="{X(a)}" y="{Y(b)}" width="{(c-a)*S}" height="{(d-b)*S}" fill="#4b5d58"/>')
 for d in p['doors']:
  a,b=d['hinge'],d['shutEnd'];s.append(f'<path d="M{X(a[0])},{Y(a[1])} L{X(b[0])},{Y(b[1])}" fill="none" stroke="#bd8652" stroke-width="3"/>')
 for q in p['routes']:
  s.append(f'<polyline points="{poly(q["points"])}" fill="none" stroke="{"#258f85" if "SERVICE" not in q["id"] else "#b58b5f"}" stroke-width="2" stroke-dasharray="7 5"/>')
 for z in p['zones']:
  if z['id']=='RING':continue
  xs=[v[0] for v in z['poly']];zs=[v[1] for v in z['poly']];cx=(min(xs)+max(xs))/2;cz=(min(zs)+max(zs))/2
  s.append(text(X(cx)-22,Y(cz),z['id'],12));s.append(text(X(cx)-22,Y(cz)+15,f'{z["area"]:.1f}㎡',10))
 s.append(text(815,108,'功能毛面积 / GROSS AREAS',17));y=137
 for z in p['zones']:
  s.append(text(815,y,z['id']+' '+z['name'].split(' / ')[0],12));s.append(text(1145,y,f'{z["area"]:.1f}㎡',12));y+=31
 s.append(text(815,y+22,'合计 '+str(p['area'])+'㎡',15))
 for i,t in enumerate(['既有五部电梯、双楼梯与竖井不改','3部总部梯 + 2部酒店梯：权限概念','灰色：原柱；橙色：门洞；虚线：流线','家具占地按实际组件包络绘制','结构、消防、机电、声学及无障碍待复核','桥廊支承及全楼服务梯缺口仍未解决']):s.append(text(815,y+62+i*25,t,11))
 s.append(text(66,850,'0      5m      10m'));s.append('<path d="M65 825 h180 M65 820 v10 M155 820 v10 M245 820 v10" stroke="#365c55"/>');s.append(text(65,93,'N ↑ / −Z'));s.append(text(65,883,'米制坐标：X=44—83m / Z=−19—19m；子卫生间已含客房毛面积，禁止重复计入。',11));s.append('</svg>');sv=''.join(s)
 name=f'r80-a2-{f}f-plan.svg';(out/name).write_text(sv);(web/name).write_text(sv)
 with (r/f'数据/A2-{f}f-rooms.csv').open('w',newline='',encoding='utf-8-sig') as fp:
  w=csv.writer(fp);w.writerow(['id','name','gross_area_m2','polygon_m','entry_m','status']);
  for z in p['zones']:w.writerow([z['id'],z['name'],z['area'],json.dumps(z['poly']),json.dumps(z.get('entry')),'SAMPLE_MODEL'])
prog=json.loads((r/'数据/r80-program.json').read_text());s=['<svg xmlns="http://www.w3.org/2000/svg" width="1450" height="1200" viewBox="0 0 1450 1200"><rect width="1450" height="1200" fill="#faf9f4"/>'];
def t(x,y,value,n=14):return f'<text x="{x}" y="{y}" font-family="system-ui,sans-serif" font-size="{n}" fill="#254b45">{esc(value)}</text>'
s.append(t(50,48,'HAIXU R8.0 / 双塔功能分层与权限策略',26));s.append(t(50,82,'A2：futureAI集团总部＋高端hospitality    A1：商务办公＋商务酒店；15—16F业务分部',17))
for i,q in enumerate(reversed(prog['program'])):
 y=120+i*32;c={'PLANNED':'#f0eee5','PRESERVED':'#dce7df','SAMPLE_MODEL':'#bdd9d2','PARTIAL_PRESERVED':'#dce7df'}[q['status']];s.append(f'<rect x="50" y="{y}" width="700" height="29" fill="{c}"/>');s.append(t(62,y+20,f'{q["floor"]:02}F  {q["name"]}',13));s.append(t(600,y+20,{'PLANNED':'规划','PRESERVED':'保留已建','SAMPLE_MODEL':'本期样板','PARTIAL_PRESERVED':'部分保留'}[q['status']],12))
for i,q in enumerate(prog['permissions']['lifts']):s.append(t(800,150+i*37,q['id']+' '+q['group']+' / '+q['floors'],14))
s.append(t(800,370,'到达与权限 / ARRIVAL & ACCESS',19));lines=['总部员工：停车/1F → 员工核验 → L1–L3 → 办公层','总部访客：1F登记 → 受邀楼层；研发另设权限','住客与餐饮：礼宾/预约 → L4–L5 → 经营楼层','后勤：既有接口 → 独立服务路线；服务梯待贯通']
for i,x in enumerate(lines):s.append(t(800,411+i*30,x,12))
s.append(t(800,575,'连接层 / BRIDGES',19))
for i,q in enumerate(prog['permissions']['bridges']):s.append(t(800,618+i*33,str(q['floor'])+'F '+q['rule'],12))
s.append(t(800,845,'保留的未解决工程事项',19))
for i,x in enumerate(prog['permissions']['unresolved']):s.append(t(800,885+i*32,x,12))
s.append(t(50,1157,'首期仅14F及26F新增模型；全部规划层不冒充已完成设计。酒店体验定位不代表星级评级。',14));s.append('</svg>');sv=''.join(s);(out/'r80-program.svg').write_text(sv);(web/'r80-program.svg').write_text(sv)
print('R8.0 two floor plans, program/access diagram and room CSVs saved')
