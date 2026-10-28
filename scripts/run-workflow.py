"""Scope-aware reuse of the existing HAIXU pipeline. No implicit cloud writes."""
from pathlib import Path
import argparse, json, os, subprocess, sys, time

ROOT = Path(__file__).resolve().parents[1]
def run(*args):
    subprocess.run(args,cwd=ROOT,check=True)

def r829_viewer_enabled(root):
    manifest = root/'数据/R829/viewer.json'
    if not manifest.exists():
        return False
    spec = json.loads(manifest.read_text())
    expected = '33ab4de2c5509c2273eefeea7585a530e1727aff5894352f2089c493a5457a9b'
    if (spec.get('version') != 'R8.2.9' or spec.get('modelVersion') != 'R8.2.8' or
        spec.get('modelBuild') != '数据/R828/build.json' or spec.get('wholeSHA') != expected or
        spec.get('geometryRebuilt') is not False):
        raise RuntimeError('Invalid R829 viewer-only metadata')
    model_path = root/spec['modelBuild']
    if not model_path.is_file():
        raise RuntimeError('R829 requires the committed R828 model gate')
    model = json.loads(model_path.read_text())
    if model.get('version') != spec['modelVersion'] or model.get('whole') != '/assets/'+expected+'.glb':
        raise RuntimeError('R829 pinned R828 model gate differs')
    return True

def r8210_viewer_enabled(root):
    manifest = root/'数据/R8210/viewer.json'
    if not manifest.exists():
        return False
    spec = json.loads(manifest.read_text())
    expected = '33ab4de2c5509c2273eefeea7585a530e1727aff5894352f2089c493a5457a9b'
    if (spec.get('version') != 'R8.2.10' or spec.get('modelVersion') != 'R8.2.8' or
        spec.get('modelBuild') != '数据/R828/build.json' or spec.get('wholeSHA') != expected or
        spec.get('geometryRebuilt') is not False):
        raise RuntimeError('Invalid R8210 viewer-only metadata')
    model_path = root/spec['modelBuild']
    if not model_path.is_file():
        raise RuntimeError('R8210 requires the committed R828 model gate')
    model = json.loads(model_path.read_text())
    if model.get('version') != spec['modelVersion'] or model.get('whole') != '/assets/'+expected+'.glb':
        raise RuntimeError('R8210 pinned R828 model gate differs')
    return True

def pipeline(scope, browser=False):
    run('npm','run','lint')
    run(sys.executable,'scripts/check-workflow.py')
    run(sys.executable,'scripts/test-workflow.py')
    if scope == 'syntax':
        return
    r83_viewer = (ROOT/'数据/R83/viewer.json').is_file()
    coordination_fix = (ROOT/'数据/R8214/build.json').is_file()
    art_fix = (ROOT/'数据/R8213/build.json').is_file()
    executive_fix = (ROOT/'数据/R8212/build.json').is_file()
    toilet_fix = (ROOT/'数据/R8211/build.json').is_file()
    whole_viewer_fix = r8210_viewer_enabled(ROOT)
    viewer_fix = whole_viewer_fix or r829_viewer_enabled(ROOT)
    if art_fix or executive_fix or toilet_fix or viewer_fix or (ROOT/'数据/R828/build.json').exists() or (ROOT/'数据/R827/build.json').exists() or (ROOT/'数据/R826/build.json').exists() or (ROOT/'数据/R824/build.json').exists() or (ROOT/'数据/R823/build.json').exists() or (ROOT/'数据/R822/build.json').exists() or (ROOT/'数据/R821/build.json').exists() or (ROOT/'数据/R82/build.json').exists():
        hotel_fix = (ROOT/'数据/R821/build.json').exists()
        space_fix = (ROOT/'数据/R822/build.json').exists()
        design_fix = (ROOT/'数据/R823/build.json').exists()
        distinct_fix = (ROOT/'数据/R824/build.json').exists()
        p0_fix = (ROOT/'数据/R826/build.json').exists()
        withdrawal_fix = (ROOT/'数据/R827/build.json').exists()
        interior_fix = (ROOT/'数据/R828/build.json').exists()
        run('npm','run','build:web')
        run('npm','test')
        run('npm','run','test:web')
        if scope == 'full':
            run('npm','run','build:offline' if art_fix or executive_fix or toilet_fix or hotel_fix or space_fix or design_fix or distinct_fix or p0_fix or withdrawal_fix or interior_fix or viewer_fix else 'build:offline:r82')
        if browser:
            import urllib.request
            server = subprocess.Popen([sys.executable,'scripts/serve-preview.py','--port','8779'],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
            try:
                for i in range(30):
                    if server.poll() is not None:
                        raise RuntimeError('Preview server failed to start; check port 8779')
                    try:
                        with urllib.request.urlopen('http://127.0.0.1:8779/',timeout=1):
                            break
                    except OSError:
                        time.sleep(.2)
                else:
                    raise RuntimeError('Preview server not ready')
                run('npm','run','test:browser' if art_fix or executive_fix or toilet_fix or hotel_fix or space_fix or design_fix or distinct_fix or p0_fix or withdrawal_fix or interior_fix or viewer_fix else 'test:browser:r82')
                if scope == 'full':
                    run('node','源文件/test-r83-browser.mjs' if r83_viewer else '源文件/test-r8214-browser.mjs' if coordination_fix else '源文件/test-r8213-browser.mjs' if art_fix else '源文件/test-r8212-browser.mjs' if executive_fix else '源文件/test-r8211-browser.mjs' if toilet_fix else '源文件/test-r8210-browser.mjs' if whole_viewer_fix else '源文件/test-r829-browser.mjs' if viewer_fix else '源文件/test-r828-browser.mjs' if interior_fix else '源文件/test-r827-browser.mjs' if withdrawal_fix else '源文件/test-r826-browser.mjs' if p0_fix else '源文件/test-r824-browser.mjs' if distinct_fix else '源文件/test-r823-browser.mjs' if design_fix else '源文件/test-r822-browser.mjs' if space_fix else '源文件/test-r821-browser.mjs' if hotel_fix else '源文件/test-r82-browser.mjs','--offline')
            finally:
                server.terminate();server.wait(timeout=10)
        return
    if scope == 'local':
        run('npm','run','build:local')
        run('npm','run','validate:local')
        return
    if scope in ['floor','full']:
        run('npm','run','build:local')
        run('npm','run','validate:local')
        run('npm','run','integrate')
        run('npm','run','draw')
    run('npm','run','build:viewer')
    run('npm','test')
    if scope == 'full':
        run('npm','run','build:offline')
    if browser:
        import urllib.request
        server = subprocess.Popen([sys.executable,'scripts/serve-preview.py','--port','8779'],
                                  cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
        try:
            for i in range(30):
                if server.poll() is not None:
                    raise RuntimeError('Preview server failed to start; check port 8779')
                try:
                    with urllib.request.urlopen('http://127.0.0.1:8779/',timeout=1):
                        break
                except OSError:
                    time.sleep(.2)
            else:
                raise RuntimeError('Preview server not ready')
            run('npm','run','test:browser')
            if scope == 'full':
                run('npm','run','test:offline')
        finally:
            server.terminate()
            server.wait(timeout=10)

if __name__ == '__main__':
    p=argparse.ArgumentParser()
    p.add_argument('--scope',choices=['syntax','local','ui','floor','full'],default='syntax')
    p.add_argument('--browser',action='store_true')
    a=p.parse_args()
    pipeline(a.scope,a.browser)
