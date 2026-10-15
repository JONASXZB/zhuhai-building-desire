from pathlib import Path
import json,re,base64,gzip
root=Path(__file__).resolve().parent.parent;web=root/'发布';name='海序_R8.2.7_货梯撤回与直观查看_离线3D查看器.html';store=root/'离线资源';store.mkdir(exist_ok=True)
emitted=set()
def asset(path):
 digest=Path(path).stem
 if digest not in emitted:
  dest=store/(digest+'.js');data=base64.b64encode(gzip.compress((web/path.lstrip('/')).read_bytes(),compresslevel=6,mtime=0)).decode()
  dest.write_text('window.HAIXU_OFFLINE_PACKED??={};window.HAIXU_OFFLINE_PACKED['+json.dumps(digest)+']='+json.dumps(data)+';')
  emitted.add(digest)
 return 'window.HAIXU_OFFLINE_ASSETS['+json.dumps(digest)+']'
def refs(s,needed):
 def replace(m):
  needed.add(m.group(2));return asset(m.group(2))
 s=re.sub(r'(["\'])(/assets/[0-9a-f]{64}\.glb)\1',replace,s)
 def drawing(m):
  uri='data:image/'+('svg+xml' if m.group().endswith('.svg') else 'png')+';base64,'+base64.b64encode((web/m.group().lstrip('/')).read_bytes()).decode();return uri
 return re.sub(r'/drawings/[A-Za-z0-9_/-]+\.(?:svg|png)',drawing,s)
def pack(html,folder):
 needed=set();prefix='./专项查看器/' if folder==web else './'
 def script(m):
  p=web/m.group(1).lstrip('/') if m.group(1).startswith('/') else folder/m.group(1)
  return '<script>window.HAIXU_OFFLINE_READY.then(()=>{'+refs(p.read_text().replace('/special/',prefix),needed).replace('</script','<\\/script')+'});</script>'
 html=re.sub(r'<script\s+src="([^"]+)"[^>]*>\s*</script>',script,html)
 html=html.replace('<link rel="stylesheet" href="/ui.css">','<style>'+(web/'ui.css').read_text()+'</style>')
 html=re.sub(r"const script=document\.createElement\('script'\);script\.src=\"(/special/[^\"]+\.js)\";document\.body\.append\(script\)",lambda m:refs((web/m.group(1).lstrip('/')).read_text(),needed).replace('</script','<\\/script'),html)
 html=refs(html,needed).replace('/index.html','../'+name)
 # Legacy specialist pages also contain inline initializers; defer them until
 # the shared compressed models are ready, preserving script registration order.
 def defer_inline(m):
  code=m.group(1)
  return m.group() if code.lstrip().startswith('window.HAIXU_OFFLINE_READY.then(') else '<script>window.HAIXU_OFFLINE_READY.then(()=>{'+code+'});</script>'
 html=re.sub(r'<script>(.*?)</script>',defer_inline,html,flags=re.S)
 resourcePrefix='./离线资源/' if folder==web else '../离线资源/'
 tags=''.join('<script src="'+resourcePrefix+Path(p).stem+'.js"></script>' for p in sorted(needed))
 bootstrap='''<script>window.HAIXU_OFFLINE_ASSETS={};window.HAIXU_OFFLINE_READY=Promise.all(Object.entries(window.HAIXU_OFFLINE_PACKED||{}).map(async([id,s])=>{const a=Uint8Array.from(atob(s),c=>c.charCodeAt(0)),b=await new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream('gzip'))).blob();window.HAIXU_OFFLINE_ASSETS[id]=await new Promise((ok,no)=>{const f=new FileReader;f.onload=()=>ok(f.result);f.onerror=no;f.readAsDataURL(new Blob([b],{type:'model/gltf-binary'}));});delete window.HAIXU_OFFLINE_PACKED[id];}));window.HAIXU_OFFLINE_READY.catch(e=>{document.body.dataset.error=String(e);document.body.textContent='离线资源解压失败：'+String(e);});</script>'''
 return html.replace('</head>',tags+bootstrap+'</head>')
(root/'专项查看器').mkdir(exist_ok=True)
for f in (web/'special').glob('*.html'):
 dest=root/'专项查看器'/f.name
 if 'R8.2.7' in f.name or not dest.exists(): dest.write_text(pack(f.read_text(),f.parent))
(root/name).write_text(pack((web/'index.html').read_text(),web))
report={'offline':str(root/name),'sharedAssets':len(emitted),'MiB':round(sum(p.stat().st_size for p in store.glob('*.js'))/2**20,1),'requiresFolderTogether':True,'externalNetworkRequired':False}
(root/'验证/R827/offline-package.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n');print(json.dumps(report,ensure_ascii=False))
