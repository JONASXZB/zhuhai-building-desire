"""Dependency-free checks for workflow contract and upload boundaries."""
from pathlib import Path
import ast, json, subprocess
ROOT=Path(__file__).resolve().parents[1]
for folder in ['scripts','源文件']:
    for p in (ROOT/folder).glob('*.py'):
        ast.parse(p.read_text(),filename=str(p))
m=json.loads((ROOT/'artifacts/asset-manifest.json').read_text())
lock=json.loads((ROOT/'package-lock.json').read_text())
for name,item in lock['packages'].items():
    assert not item.get('link') and not name.startswith('../'), 'Non-portable local dependency link'
    if name:
        assert item.get('integrity') and item.get('resolved','').startswith('https://registry.npmjs.org/')
assert len(m['assets']) == len({x['name'] for x in m['assets']})
for x in m['files']:
    p=Path(x['path'])
    assert not p.is_absolute() and '..' not in p.parts
    assert x['bytes']>0 and len(x['sha256'])==64
    assert x['asset'].startswith(x['sha256'])
workflow=(ROOT/'.github/workflows/haixu.yml').read_text()
assert 'pull_request_target' not in workflow
assert 'contents: read' in workflow and 'contents: write' in workflow
assert 'npm ci' in workflow and '--scope' in workflow
assert 'workflow_dispatch:' in workflow and 'inputs.scope' in workflow
assert 'VERCEL_TOKEN' not in workflow and 'GOOGLE' not in workflow
tracked=subprocess.run(['git','ls-files','-z'],cwd=ROOT,capture_output=True,text=True,check=True).stdout.split('\0')
for rel in filter(None,tracked):
    assert 'node_modules' not in Path(rel).parts
    assert '__pycache__' not in Path(rel).parts and not rel.endswith('.pyc')
    assert Path(rel).name not in ['.env','hosts.yml','config.toml','.DS_Store']
    assert (ROOT/rel).stat().st_size < 100*1024*1024
print(json.dumps({'workflowContract':'PASS','releaseAssetPaths':len(m['files']),
                  'pythonSyntax':'PASS','uploadBoundaries':'PASS'}))
