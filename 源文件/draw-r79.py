import json,html
from pathlib import Path
r=Path(__file__).resolve().parent.parent
S=17; X=lambda x:85+(x-46)*S; Y=lambda z:108+(z+19)*S
colors={'CORE':'#c3d1cc','RING':'#edf1ec','PRIVATE_HALL':'#edf1ec','HOT_KITCHEN':'#d7e4e2','PREP_KITCHEN':'#d7e4e2','STAFF':'#d8dcda','WELCOME':'#e9dfce','LOUNGE':'#e0d0b8','DINING':'#eee4d4','SOUTH_DINING':'#eee4d4'}
def poly(points):return ' '.join(f'{X(x):.2f},{Y(z):.2f}' for x,z in points)
def text(x,y,value,size=10,color='#23443e'):
 return f'<text x="{x:.2f}" y="{y:.2f}" text-anchor="middle" font-family="system-ui,sans-serif" font-size="{size}" fill="{color}">{html.escape(value)}</text>'
for f in (1,2):
 p=json.loads((r/f'数据/A2-{f}f-r79-plan.json').read_text());s=['<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="860" viewBox="0 0 1200 860"><rect width="1200" height="860" fill="#faf8f1"/>']
 s.append(text(580,35,f'HAI XU / R7.9 · A2 {f}F '+('居中礼宾 / CENTERED CONCIERGE' if f==1 else 'HAI YU TABLE · 品鉴餐厅'),23));s.append(text(580,68,f'真实坐标 · 标高 +{p["elevation"]:.2f}m · 毛面积 {p["area"]:.2f}㎡ · 北向 −Z',13))
 for z in p['zones']:
  if z['id']=='PUBLIC':continue
  s.append(f'<polygon points="{poly(z["poly"])}" fill="{colors.get(z["id"],"#decfb8")}" stroke="#9baba0" stroke-width="1"/>')
  if z.get('hole'):s.append(f'<polygon points="{poly(z["hole"])}" fill="#c3d1cc" stroke="#789087"/>')
 for w in p.get('wallBoxes',[]):
  a,b=w['min'],w['max'];s.append(f'<rect x="{X(a[0]):.2f}" y="{Y(a[2]):.2f}" width="{(b[0]-a[0])*S:.2f}" height="{(b[2]-a[2])*S:.2f}" fill="#596d64"/>')
 for item in p['items']:
  a,b=item['min'],item['max'];color='#68837a' if 'chair' in item['kind'].lower() else '#88715a' if item['kind']=='table' else '#b2beba' if item['kind']=='equipment' else '#c5b8a0'
  if item['id']=='HOTEL-BACKDROP':color='#315b56'
  s.append(f'<rect x="{X(a[0]):.2f}" y="{Y(a[2]):.2f}" width="{(b[0]-a[0])*S:.2f}" height="{(b[2]-a[2])*S:.2f}" rx="1.5" fill="{color}" stroke="#5a6d62" stroke-width=".55"/>')
 for x,z in p['columns']:s.append(f'<rect x="{X(x-.325):.2f}" y="{Y(z-.325):.2f}" width="{.65*S}" height="{.65*S}" fill="#203e36"/>')
 for z in p['zones']:
  if z['id'] in ('CORE','RING','PUBLIC'):continue
  points=z['poly'];x=sum(a[0] for a in points)/len(points);zz=sum(a[1] for a in points)/len(points)
  s.append(text(X(x),Y(zz)+30,z['name'],9));s.append(text(X(x),Y(zz)+43,f'{z["area"]:.2f}㎡',9))
 s.append(f'<polygon points="{poly(p["polygon"])}" fill="none" stroke="#244b42" stroke-width="2.5"/>')
 s.append(text(X(64),Y(3),'五部客梯 / FIVE LIFTS',12));s.append(text(X(64),Y(-5.5),'保留双楼梯 / TWO STAIRS',10))
 s.append('<path d="M810 140 V108 M800 122 L810 105 L820 122" fill="none" stroke="#244b42" stroke-width="2"/>');s.append(text(810,94,'N',14))
 yy=155
 for z in p['zones']:
  s.append(text(988,yy,z['name']+f'  {z["area"]:.2f}㎡',12));yy+=28
 if f==1:
  c=p['conciergeChange'];s.append(text(X(c['wallCenter'][0]),Y(c['wallCenter'][1])-7,'HAI YU A2',13));s.append(text(985,yy+30,'礼宾与墙面中线对齐',14));s.append(text(985,yy+55,'员工净空1.74m / 南侧到达3.1m',12))
 else:
  s.append(text(985,yy+26,'64餐座 · 四间8席包房',14));s.append(text(985,yy+53,'公共环廊保留 / 厨房241.2㎡',12));s.append(text(985,yy+82,'未获米其林星级',12))
 s.append(text(590,816,'概念设计：后勤电梯、厨房机电、消防、结构、隔声及食品经营条件待专项核查。',12));s.append('</svg>')
 out=r/f'图纸/r79-a2-{f}f-plan.svg';out.write_text(''.join(s));(r/f'发布/drawings/{out.name}').write_text(out.read_text())
print('Two coordinate-driven plans exported')
