"""Prepare individual, content-addressed release files; never creates a ZIP."""
from pathlib import Path
import argparse, json, shutil
from assets import ROOT, sha

def package(tag, destination):
    old=json.loads((ROOT/'artifacts/asset-manifest.json').read_text())
    out=Path(destination).resolve()
    out.mkdir(parents=True,exist_ok=True)
    files=set(x['path'] for x in old['files'])
    for folder,pattern in [('模型','*.glb'),('发布/assets','*.glb'),('专项查看器','*.html')]:
        files.update(str(p.relative_to(ROOT)) for p in (ROOT/folder).glob(pattern))
    assets={}; entries=[]
    for rel in sorted(files):
        p=ROOT/rel
        if not p.is_file():
            raise FileNotFoundError(rel)
        digest=sha(p); name=digest+p.suffix
        entries.append({'path':rel,'bytes':p.stat().st_size,'sha256':digest,'asset':name})
        if name not in assets:
            dst=out/name
            if dst.exists() and sha(dst)!=digest:
                raise RuntimeError('Existing release staging file differs')
            if not dst.exists(): shutil.copyfile(p,dst)
            assets[name]={'name':name,'bytes':p.stat().st_size,'sha256':digest}
    record={**old,'tag':tag,'files':entries,'assets':list(assets.values())}
    (out/'asset-manifest.json').write_text(json.dumps(record,ensure_ascii=False,indent=2)+'\n')
    print(json.dumps({'tag':tag,'uniqueAssets':len(assets),'assetPaths':len(entries),'zipCreated':False}))

if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--tag',required=True);p.add_argument('--out',default='.release-stage')
    a=p.parse_args();package(a.tag,a.out)
