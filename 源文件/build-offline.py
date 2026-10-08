from pathlib import Path
import json,re,base64,sys
root=Path(__file__).resolve().parent.parent;web=root/'发布';cache={}
name='海序_R7.9_A2礼宾与品鉴餐厅_离线3D查看器.html'
def uri(path):
 if path not in cache:
  mime={'.svg':'image/svg+xml','.png':'image/png','.glb':'model/gltf-binary'}[Path(path).suffix]
  cache[path]='data:'+mime+';base64,'+base64.b64encode((web/path.lstrip('/')).read_bytes()).decode()
 return cache[path]
def refs(s):
 s=re.sub(r'/assets/[0-9a-f]{64}\.glb',lambda m:uri(m.group()),s)
 return re.sub(r'/drawings/[a-z0-9_-]+\.(?:svg|png)',lambda m:uri(m.group()),s)
def pack(html,folder):
 def script(m):
  p=web/m.group(1).lstrip('/') if m.group(1).startswith('/') else folder/m.group(1)
  return '<script>'+refs(p.read_text().replace('/special/','./专项查看器/')).replace('</script','<\\/script')+'</script>'
 html=re.sub(r'<script\s+src="([^"]+)"[^>]*>\s*</script>',script,html)
 html=html.replace('<link rel="stylesheet" href="/ui.css">','<style>'+ (web/'ui.css').read_text()+'</style>')
 def dynamic(m):
  return refs((web/m.group(1).lstrip('/')).read_text()).replace('</script','<\\/script')
 html=re.sub(r"const script=document\.createElement\('script'\);script\.src=\"(/special/[^\"]+\.js)\";document\.body\.append\(script\)",dynamic,html)
 return refs(html).replace('/index.html','../'+name)
(root/'专项查看器').mkdir(exist_ok=True)
manifest={'specialistViewers':[{'name':p.name} for p in (web/'special').glob('*.html')]}
if '--main-only' not in sys.argv:
 for item in manifest['specialistViewers']:
  if '--r78-only' in sys.argv and 'R7.8' not in item['name']:continue
  f=web/'special'/item['name'];(root/'专项查看器'/f.name).write_text(pack(f.read_text(),f.parent))
(root/name).write_text(pack((web/'index.html').read_text(),web))
print(json.dumps({'offlineViewer':str(root/name),'sizeMB':round((root/name).stat().st_size/1e6,1),'specialtyViewers':len(manifest['specialistViewers'])},ensure_ascii=False))
