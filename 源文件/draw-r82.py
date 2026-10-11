from pathlib import Path
import json,html,csv
ROOT=Path(__file__).resolve().parent.parent
def get(n):return json.loads((ROOT/n).read_text())
def esc(t):return html.escape(str(t))
def diagram(p,title):
 scale=16; ox=-(min(q[0] for q in p['polygon']))*scale+70;oz=-(min(q[1] for q in p['polygon']))*scale+95
 def xy(q):return f'{q[0]*scale+ox:.2f},{q[1]*scale+oz:.2f}'
 s=[f'<svg xmlns="http://www.w3.org/2000/svg" width="1100" height="800" viewBox="0 0 1100 800"><rect width="1100" height="800" fill="#f7f7ef"/><g font-family="system-ui, sans-serif" fill="#254f49"><text x="45" y="35" font-size="24">{esc(title)}</text><text x="45" y="63" font-size="13">{p["area"]:.2f}㎡ · +{p["elevation"]:.2f}m · 单位米 · 北=-Z ↑ · 1m=16px · 概念图，非施工图</text>']
 for z in p['zones']:
  name=z['name'][0] if isinstance(z['name'],list) else z['name'];color='none' if z['id']=='RING' else '#dfe7df' if z['id']=='CORE' else '#d9d0b9' if 'KITCHEN' in z['id'] else '#e9e5d8';s.append(f'<polygon points="{" ".join(xy(q) for q in z["poly"])}" fill="{color}" stroke="#6d8b83" stroke-width="1"/>')
  if z['id']=='RING':continue
  cx=sum(q[0] for q in z['poly'])/len(z['poly']);cz=sum(q[1] for q in z['poly'])/len(z['poly']);s.append(f'<text x="{cx*scale+ox:.1f}" y="{cz*scale+oz:.1f}" text-anchor="middle" font-size="10">{esc(name)}<tspan x="{cx*scale+ox:.1f}" dy="14">{z["area"]:.2f}㎡</tspan></text>')
 for i in p['items']:
  r=i.get('rect') or [i['min'][0],i['min'][2],i['max'][0],i['max'][2]];s.append(f'<rect x="{r[0]*scale+ox:.2f}" y="{r[1]*scale+oz:.2f}" width="{(r[2]-r[0])*scale:.2f}" height="{(r[3]-r[1])*scale:.2f}" fill="#91a99b" opacity=".6" stroke="#557c73" stroke-width=".5"/>')
 for d in p.get('doors',[]):
  a=d['hinge'];b=d['shutEnd'];s.append(f'<line x1="{a[0]*scale+ox}" y1="{a[1]*scale+oz}" x2="{b[0]*scale+ox}" y2="{b[1]*scale+oz}" stroke="#f7f7ef" stroke-width="5"/>')
 for r in p.get('routes',[]):
  if r['id'] not in ['CLEAN_FOOD_PASS','DIRTY_DISH_RETURN','PUBLIC_RING','PUBLIC RING']:continue
  color='#bd7048' if 'DIRTY' in r['id'] else '#448a78';s.append(f'<polyline points="{" ".join(xy(q) for q in r["points"])}" fill="none" stroke="{color}" stroke-width="{r.get("width",1.8)*scale}" opacity=".25"/><polyline points="{" ".join(xy(q) for q in r["points"])}" fill="none" stroke="{color}" stroke-width="2"/>')
 notes=['原核心筒、幕墙、柱与楼板保留','既有餐座 / 工位数量保持','绿色：洁净出餐 / 公共通行','橙色：脏餐具回收','声学、荷载与消防未获认证']
 if p['id']=='a2f2':notes+=['两门净宽概念值1.4m，中心距3.3m','两门向厨房开启；门扇扫掠另行验证','餐区仍有共享服务动线','服务梯未贯通；食品安全待复核']
 else:notes+=['公共环廊2m；检查带1.8m','云板为吸声意图，系数 / 耐火未知','专注、会议与协作区分开表达']
 for k,n in enumerate(notes):s.append(f'<text x="775" y="{120+k*35}" font-size="13">{esc(n)}</text>')
 s.append('</g></svg>');return ''.join(s)
plans=get('数据/R82/plans.json')
for id,title in [('a2f2','HAIXU R8.2 / A2 2F 洁污分流平面'),('a2f14','HAIXU R8.2 / A2 14F 声学与通道检查')]:
 svg=diagram(next(p for p in plans if p['id']==id),title)
 for dest in [ROOT/'图纸/R82'/f'{id}-plan.svg',ROOT/'发布/drawings'/f'r82-{id}-plan.svg']:dest.write_text(svg)
study=get('数据/R82/service-shaft-study.json');lunch=get('数据/R82/staff-dining.json');parts=['<svg xmlns="http://www.w3.org/2000/svg" width="1100" height="800"><rect width="1100" height="800" fill="#f7f7ef"/><g font-family="system-ui, sans-serif" fill="#254f49"><text x="40" y="40" font-size="24">HAIXU R8.2 / 后勤井道与运营容量审查</text><text x="40" y="70" font-size="14">红色候选不是已建成电梯。没有切开楼板、移动柱子、客房或停车位。</text>']
for i,c in enumerate(study['candidates']):
 x=65+i*205;parts.append(f'<text x="{x}" y="106" font-size="16">{c["id"]} / 3m × 3m</text>')
 for f in range(1,31):
  rows=[r for r in study['floors'] if r['candidate']==c['id'] and r['floor']==f];conf=not rows or any(r['status']=='CONFLICT' for r in rows);y=690-f*18;parts.append(f'<rect x="{x}" y="{y}" width="145" height="16" fill="{"#c98b76" if conf else "#d6c99e"}"/><text x="{x+5}" y="{y+12}" font-size="10">{f}F {"占用冲突 / 未核对" if conf else "空间候选 / 未批准"}</text>')
 notes=['SV1：北侧功能区候选；SV2：核心筒候选','既有酒店/办公室、结构及设备占用不能自动取消','B1/B2底坑、基础、停车接口仍为UNRESOLVED','2F 64餐座，4F 48餐座均保留','员工午餐假设：11:30—13:30，五轮 × 48 =240席','520人全部就餐需11轮、264分钟（概念算术）','40%总部人员 =208人；厨房吞吐未确认','三梯有效12人，150秒RTT：理论72人/5分钟','假设需求78人/5分钟，存在算术缺口','真实候梯时间与酒店峰值未知','桥廊支承、差异位移、消防与120m避难策略待专业确认']
for i,n in enumerate(notes):parts.append(f'<text x="510" y="{130+i*42}" font-size="13">{esc(n)}</text>')
parts.append('</g></svg>');svg=''.join(parts)
(ROOT/'图纸/R82/services-review.svg').write_text(svg);(ROOT/'发布/drawings/r82-services.svg').write_text(svg)
with (ROOT/'数据/R82/engineering-review.csv').open('w',encoding='utf-8-sig',newline='') as f:
 w=csv.writer(f);w.writerow(['编号','项目','状态','当前表达','缺失输入','所需证据']);w.writerows([i.get(k,'') for k in ['id','topic','status','current','inputs','requiredEvidence']] for i in get('数据/R82/engineering-review.json')['items'])
print('R8.2: 3 targeted SVG drawings and engineering register exported')
