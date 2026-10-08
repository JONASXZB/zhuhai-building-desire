"""Restore or verify release assets without overwriting local edits."""
from pathlib import Path, PurePosixPath
import argparse, hashlib, json, os, shutil, subprocess

ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / 'artifacts/asset-manifest.json'

def sha(path):
    h = hashlib.sha256()
    with path.open('rb') as f:
        for chunk in iter(lambda: f.read(1024*1024), b''):
            h.update(chunk)
    return h.hexdigest()

def selected(profile, item):
    p = item['path']
    if profile == 'local':
        return p.startswith('模型/r79-') and p.endswith('.glb')
    return profile == 'full' or p.endswith('.glb')

def restore(profile='full', cache=None, verify=False):
    m = json.loads(MANIFEST.read_text())
    cache = Path(cache) if cache else ROOT / '.asset-cache'
    cache.mkdir(parents=True, exist_ok=True)
    chosen = [x for x in m['files'] if selected(profile,x)]
    downloaded = restored = checked = 0
    for item in chosen:
        rel = PurePosixPath(item['path'])
        if rel.is_absolute() or '..' in rel.parts:
            raise ValueError('Unsafe manifest path')
        dst = ROOT / str(rel)
        if dst.exists():
            if dst.stat().st_size != item['bytes'] or sha(dst) != item['sha256']:
                raise RuntimeError('Local file differs; preserve edits and investigate: '+str(rel))
            checked += 1
            continue
        if verify:
            raise FileNotFoundError(str(rel))
        asset = cache / item['asset']
        if not asset.exists():
            subprocess.run(['gh','release','download',m['tag'],'--repo',m['repository'],
                            '--pattern',item['asset'],'--dir',str(cache)],check=True,
                           stdout=subprocess.DEVNULL)
            downloaded += 1
        if asset.stat().st_size != item['bytes'] or sha(asset) != item['sha256']:
            raise RuntimeError('Release checksum mismatch: '+item['asset'])
        dst.parent.mkdir(parents=True,exist_ok=True)
        shutil.copyfile(asset,dst)
        restored += 1
    print(json.dumps({'profile':profile,'checked':checked,'restored':restored,
                      'downloadedUniqueAssets':downloaded,'sha256Verified':True}))

if __name__ == '__main__':
    p = argparse.ArgumentParser()
    p.add_argument('--profile',choices=['local','runtime','full'],default='full')
    p.add_argument('--cache')
    p.add_argument('--verify',action='store_true')
    a = p.parse_args()
    restore(a.profile,a.cache,a.verify)
