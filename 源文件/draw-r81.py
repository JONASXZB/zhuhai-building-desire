import json,html
from pathlib import Path
root=Path(__file__).resolve().parent.parent
plans=json.loads((root/'数据/R81/plans.json').read_text())
def save(name,s):
 for d in ['图纸/R81','发布/drawings']:(root/d/name).write_text(s)
for p in plans:
 x0=min(x for x,z in p['polygon']);z0=min(z for x,z in p['polygon']);x1=max(x for x,z in p['polygon']);z1=max(z for x,z in p['polygon']);sc=min(760/(x1-x0),610/(z1-z0));X=lambda x:55+(x-x0)*sc;Z=lambda z:95+(z-z0)*sc
 pts=lambda q:' '.join(f'{X(x):.2f},{Z(z):.2f}'for x,z in q)
 s=[f'<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800"><rect width="1200" height="800" fill="#f7f8f2"/><g font-family="system-ui,sans-serif" fill="#294c49"><text x="38" y="35" font-size="22">HAIXU R8.1 | {p["tower"]} {p["floor"]}F {html.escape(p["name"][0])}</text><text x="38" y="63" font-size="13">{p["area"]:.2f}m² · +{p["elevation"]:.2f}m · Y up / North -Z · actual metre coordinates</text>']
 for i,z in enumerate(p['zones']):
  name=z['name'][0]if isinstance(z['name'],list)else z['name'].split(' / ')[0]
  q=z['poly'];s.append(f'<polygon points="{pts(q)}" fill="{["#dbe6df","#e0e8e8","#e8e3d8"][i%3]}" stroke="#6b8982" stroke-width="1"/>')
  for h in z.get('holes',[]):s.append(f'<polygon points="{pts(h)}" fill="#c6d0c7" stroke="#315b56"/>')
  cx=sum(x for x,y in q)/len(q);cz=sum(y for x,y in q)/len(q);s.append(f'<text x="{X(cx):.2f}" y="{Z(cz):.2f}" font-size="10" text-anchor="middle">{html.escape(str(z["id"]))}</text>')
  s.append(f'<text x="850" y="{100+i*21}" font-size="12">{html.escape(str(z["id"]))} {html.escape(name)} · {z["area"]:.2f}㎡</text>')
 for c in p.get('columns',[]):
  a,b,cx,d=c['rect'];s.append(f'<rect x="{X(a)}" y="{Z(b)}" width="{(cx-a)*sc}" height="{(d-b)*sc}" fill="#293f3b"/>')
 for it in p['items']:
  a,b,c,d=it['rect'];s.append(f'<rect x="{X(a)}" y="{Z(b)}" width="{(c-a)*sc}" height="{(d-b)*sc}" fill="#967e60" fill-opacity=".55" stroke="#685d4e" stroke-width=".8"/>')
  if it.get('operationRect'):
   a,b,c,d=it['operationRect'];s.append(f'<rect x="{X(a)}" y="{Z(b)}" width="{(c-a)*sc}" height="{(d-b)*sc}" fill="none" stroke="#31867b" stroke-dasharray="3 3"/>')
 for r in p.get('routes',[]):s.append(f'<polyline points="{pts(r["points"])}" fill="none" stroke="#317eaa" stroke-width="2"/>')
 for door in p.get('doors',[]):
  a,b=door['hinge'];c,d=door['shutEnd'];s.append(f'<line x1="{X(a)}" y1="{Z(b)}" x2="{X(c)}" y2="{Z(d)}" stroke="#cb8a46" stroke-width="3"/>')
 s+=[f'<text x="850" y="630" font-size="13">Fixed workstations: {p.get("fixedWorkstations",0)} / Rooms: {p.get("roomCount",0)}</text>',f'<text x="850" y="653" font-size="13">Dining seats: {p.get("diningSeats",0)} / Staff use only: {str(p.get("restaurant",False))}</text>','<text x="850" y="683" font-size="12">结构、消防、声学、机电、服务梯及星级待专项复核</text>','<text x="850" y="710" font-size="12">包络为概念组件；不得代替厂家使用与安装条件</text>',f'<text x="42" y="750" font-size="13">N ↑ | diagram scale: {sc:.2f}px / metre | preserved column = dark</text>','</g></svg>'];save('r81-'+p['id']+'-plan.svg',''.join(s))
s=['<svg xmlns="http://www.w3.org/2000/svg" width="1400" height="1200"><rect width="1400" height="1200" fill="#f6f8f1"/><g font-family="system-ui" fill="#294c49"><text x="40" y="45" font-size="27">HAIXU R8.1 双塔功能与权限 / Programme &amp; access</text>']
for i,f in enumerate(range(30,0,-1)):
 p=next((p for p in plans if p['tower']=='A2'and p['floor']==f),None);n=p['name'][0]if p else {1:'瑞幸 / 城市客厅 / 酒店礼宾 保留',2:'64席品鉴餐厅 保留',22:'酒店客房与观景连接 保留',23:'顶级典藏套房 保留',24:'高级会所与酒店咖啡 保留'}.get(f,'既有功能');s.append(f'<text x="45" y="{88+i*30}" font-size="15">A2 {f:02}F | {html.escape(n)} | {"研究预留"if f==30 else "既有保留"if not p else "已建概念"}</text>')
s+=['<text x="800" y="110" font-size="22">A1 商务办公 + 商务酒店</text>','<text x="800" y="160" font-size="17">13–15F futureAI国内硬件与机器人部门</text>','<text x="800" y="210" font-size="17">13F 同公司授权跨塔 / 2.4m连续通道</text>','<text x="800" y="260" font-size="17">L1–L3 总部 / L4–L5 酒店权限假设</text>','<text x="800" y="310" font-size="17">22–23F 住客 / 24F 预约 / 25F声学缓冲</text>','<text x="800" y="380" font-size="17">支承、服务梯、消防及运力 UNRESOLVED</text>','<text x="800" y="430" font-size="17">工程及星级认证：尚未取得</text>','</g></svg>'];save('r81-program.svg',''.join(s))
print(json.dumps({'floorDrawings':len(plans),'programDrawing':1}))
