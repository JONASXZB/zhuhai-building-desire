"""Explicit initial upload to the already-created private repository."""
import json, subprocess
from assets import ROOT

REPO='JONASXZB/zhuhai-building-desire'
URL='https://github.com/'+REPO+'.git'
def command(args):
    if args[0]=='git' and args[1] in ['fetch','push','ls-remote']:
        return ['git','-c','credential.helper=','-c','credential.helper=!gh auth git-credential',*args[1:]]
    return args
def output(*args):
    return subprocess.check_output(command(args),cwd=ROOT,text=True).strip()
def run(*args):
    subprocess.run(command(args),cwd=ROOT,check=True)

assert output('gh','api','user','--jq','.login').upper()=='JONASXZB', 'Unexpected GitHub identity'
info=json.loads(output('gh','repo','view',REPO,'--json','isPrivate,nameWithOwner,url'))
assert info['isPrivate'] and info['nameWithOwner']==REPO
existing=subprocess.run(['git','remote','get-url','origin'],cwd=ROOT,capture_output=True,text=True)
if existing.returncode:
    run('git','remote','add','origin',URL)
else:
    assert existing.stdout.strip()==URL,'Unexpected existing origin; preserve it'
run('git','fetch','origin','main')
remote=output('git','rev-parse','origin/main')
head=subprocess.run(['git','rev-parse','--verify','HEAD'],cwd=ROOT,capture_output=True,text=True)
if head.returncode:
    assert output('git','ls-tree','-r','--name-only','origin/main').splitlines()==['README.md'], 'Remote contains work; preserve it'
    # Attach to the initial commit without altering any working file.
    run('git','update-ref','refs/heads/main',remote)
else:
    assert output('git','merge-base','HEAD','origin/main')==remote,'Remote diverged; investigate before pushing'
run('git','add','.')
run('python3','scripts/check-workflow.py')
run('python3','scripts/test-workflow.py')
if subprocess.run(['git','diff','--cached','--quiet'],cwd=ROOT).returncode:
    run('git','-c','user.name=JONASXZB','-c','user.email=88891196+JONASXZB@users.noreply.github.com',
        'commit','-m','[zhuhai-building-desire] Import R7.9 models and reproducible workflow')
run('git','push','--set-upstream','origin','main')
commit=output('git','rev-parse','HEAD')
assert output('git','ls-remote','origin','refs/heads/main').split()[0]==commit
run('python3','scripts/package-release.py','--tag','v7.9.0','--out','../release-assets')
run('python3','scripts/publish-release.py','--tag','v7.9.0','--stage','../release-assets','--target',commit)
run('gh','workflow','run','haixu.yml','--repo',REPO,'--ref','main',
    '-f','scope=full','-f','browser=true','-f','publish=false')
receipt={'repository':REPO,'url':info['url'],'commit':commit,'remoteCommitVerified':True,
         'visibility':'private','release':'v7.9.0','ciRequested':'full + focused browser/offline test',
         'ciStatus':'pending; read actual Actions results before claiming success'}
(ROOT/'验证/github-upload.json').write_text(json.dumps(receipt,ensure_ascii=False,indent=2)+'\n')
print(json.dumps(receipt))
