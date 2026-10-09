"""Resolve automatic CI scope using only paths in the current Git diff."""
import os, subprocess
requested=os.environ.get('REQUESTED_SCOPE','auto')
base=os.environ.get('BASE_SHA','')
if requested!='auto':
    scope=requested
elif not base or set(base)=={'0'}:
    scope='syntax'
else:
    paths=subprocess.check_output(['git','diff','--name-only','-z',base,'HEAD']).decode('utf-8').split('\0')
    bootstrap='artifacts/asset-manifest.json' in paths and subprocess.run(
        ['git','cat-file','-e',base+':artifacts/asset-manifest.json'],capture_output=True).returncode!=0
    if bootstrap:
        scope='syntax'
    elif any(p.startswith(('数据/','基线/')) or p in ['源文件/build-r79.mjs','源文件/integrate-r79.mjs','源文件/build-r80.mjs','源文件/r80-shell.mjs','源文件/r80-plan.mjs','源文件/r80-integrate.mjs',
              '源文件/office-components.mjs','源文件/core-io.mjs','源文件/glb-append.mjs','源文件/glb-subset.mjs'] for p in paths):
        scope='floor'
    elif any(p.startswith('源文件/') and p.endswith(('.mjs','.css')) for p in paths):
        scope='ui'
    else:
        scope='syntax'
assert scope in ['syntax','local','ui','floor','full']
with open(os.environ['GITHUB_OUTPUT'],'a') as f:
    f.write('scope='+scope+'\n')
print('Selected validation scope:',scope)
