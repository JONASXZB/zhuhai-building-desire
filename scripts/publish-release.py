"""Explicit release upload and byte/digest readback, without replacing history."""
from pathlib import Path
import argparse, json, subprocess
from assets import ROOT

def release_info(repo, tag):
    # Draft releases do not have a published tag endpoint yet.
    pages=json.loads(subprocess.check_output(['gh','api','--paginate','--slurp',
        f'repos/{repo}/releases?per_page=100'],text=True))
    return next(r for page in pages for r in page if r['tag_name']==tag)

def upload_checked(tag, file, repo):
    try:
        subprocess.run(['gh','release','upload',tag,str(file),'--repo',repo],check=True,
                       stdout=subprocess.DEVNULL)
    except subprocess.CalledProcessError:
        # An EOF response can occur after GitHub has already saved the file.
        # Read back the exact attachment instead of uploading a duplicate blindly.
        import hashlib
        release=release_info(repo,tag)
        pages=json.loads(subprocess.check_output(['gh','api','--paginate','--slurp',
            f'repos/{repo}/releases/{release["id"]}/assets?per_page=100'],text=True))
        asset=next((a for page in pages for a in page if a['name']==file.name),None)
        if not asset or asset.get('state')!='uploaded' or asset['size']!=file.stat().st_size:
            raise
        with file.open('rb') as stream:
            expected='sha256:'+hashlib.file_digest(stream,'sha256').hexdigest()
        if asset.get('digest')!=expected:
            raise
        print('Attachment saved and SHA256 verified after interrupted response',flush=True)

def upload_batch_checked(tag, files, repo):
    result=subprocess.run(['gh','release','upload',tag,*map(str,files),'--repo',repo],
                          capture_output=True,text=True)
    if result.returncode==0:
        return
    # Resolve the draft once per batch, rather than once per small file.
    # If the connection breaks, inspect saved files before a single fallback.
    if not any(s in result.stderr for s in ['EOF','TLS handshake timeout','HTTP 502','HTTP 503']):
        raise subprocess.CalledProcessError(result.returncode,result.args,stderr=result.stderr)
    release=release_info(repo,tag)
    pages=json.loads(subprocess.check_output(['gh','api','--paginate','--slurp',
        f'repos/{repo}/releases/{release["id"]}/assets?per_page=100'],text=True))
    existing={a['name']:a for page in pages for a in page}
    import hashlib
    for file in files:
        asset=existing.get(file.name)
        if asset:
            with file.open('rb') as stream:
                digest='sha256:'+hashlib.file_digest(stream,'sha256').hexdigest()
            if asset.get('state')!='uploaded' or asset['size']!=file.stat().st_size or asset.get('digest')!=digest:
                raise RuntimeError('Preserve unexpected attachment; do not overwrite: '+file.name)
        else:
            upload_checked(tag,file,repo)

def publish(tag, stage, target='main'):
    stage=Path(stage).resolve();manifest=json.loads((stage/'asset-manifest.json').read_text())
    assert manifest['tag']==tag
    repo=manifest['repository']
    existing=subprocess.run(['gh','release','view',tag,'--repo',repo,'--json','isDraft,targetCommitish,assets'],
                            capture_output=True,text=True)
    if existing.returncode==0:
        draft=json.loads(existing.stdout)
        if not draft['isDraft'] or draft['targetCommitish']!=target:
            raise RuntimeError('Release already published or belongs to different commit; use a new tag')
        previous={x['name']:x for x in draft['assets']}
        expected={x['name']:x['bytes'] for x in manifest['assets']}
        expected['asset-manifest.json']=(stage/'asset-manifest.json').stat().st_size
        for name,a in previous.items():
            if name not in expected or a['size']!=expected[name]:
                raise RuntimeError('Existing draft contains unexpected data; preserve it and investigate')
    else:
        previous={}
        notes=ROOT/'docs/RELEASE_NOTES.md'
        subprocess.run(['gh','release','create',tag,'--repo',repo,'--target',target,'--draft',
                        '--title','HAIXU '+tag,'--notes-file',str(notes)],check=True)
    pending=[stage/item['name'] for item in manifest['assets'] if item['name'] not in previous]
    completed=len(manifest['assets'])-len(pending)
    for start in range(0,len(pending),10):
        batch=pending[start:start+10]
        upload_batch_checked(tag,batch,repo)
        completed+=len(batch)
        print(f'Uploaded {completed}/{len(manifest["assets"])} release assets',flush=True)
    if 'asset-manifest.json' not in previous:
        upload_checked(tag,stage/'asset-manifest.json',repo)
    remote=release_info(repo,tag)
    remote_assets={}
    # GitHub's release-detail response may truncate large asset lists; paginate explicitly.
    pages=json.loads(subprocess.check_output(['gh','api','--paginate','--slurp',
                 f'repos/{repo}/releases/{remote["id"]}/assets?per_page=100'],text=True))
    for page in pages:
        remote_assets.update({x['name']:x for x in page})
    digest_verified=0
    for item in manifest['assets']:
        a=remote_assets[item['name']]
        assert a.get('state')=='uploaded', 'Attachment still pending: '+item['name']
        assert a['size']==item['bytes'],item['name']
        if a.get('digest'):
            assert a['digest']=='sha256:'+item['sha256'],item['name']
            digest_verified+=1
    readback=subprocess.check_output(['gh','api','-H','Accept: application/octet-stream',
                                    f'repos/{repo}/releases/assets/{remote_assets["asset-manifest.json"]["id"]}'])
    assert readback==(stage/'asset-manifest.json').read_bytes()
    subprocess.run(['gh','release','edit',tag,'--repo',repo,'--draft=false'],check=True)
    published=json.loads(subprocess.check_output(['gh','api',
        f'repos/{repo}/releases/{remote["id"]}'],text=True))
    assert not published['draft'], 'Release publication not confirmed'
    receipt={'repository':repo,'tag':tag,'url':published['html_url'],'uniqueAssets':len(manifest['assets']),
             'assetPaths':len(manifest['files']),'bytesVerified':True,'assetDigestsVerified':digest_verified,
             'manifestReadback':True,'historyReplaced':False}
    (ROOT/'验证/github-release.json').write_text(json.dumps(receipt,ensure_ascii=False,indent=2)+'\n')
    print(json.dumps(receipt))

if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--tag',required=True);p.add_argument('--stage',required=True)
    p.add_argument('--target',default='main');a=p.parse_args();publish(a.tag,a.stage,a.target)
