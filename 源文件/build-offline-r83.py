from pathlib import Path
import base64
import gzip
import json
import re
import shutil

root = Path(__file__).resolve().parent.parent
web = root / '发布'
name = '海序_R8.3_未来科技地标_离线3D查看器.html'
special_name = '海序_R8.2.14_餐厅扩容与工程协调_专项查看器.html'
store = root / '离线资源'
emitted = set()
runtime = (root / '源文件/r829-offline-runtime.mjs').read_text()
runtime = runtime.replace('export function installR829OfflineRuntime(', 'function installR829OfflineRuntime(', 1)


def asset(path):
    digest = Path(path).stem
    if digest not in emitted:
        dest = store / (digest + '.js')
        data = base64.b64encode(gzip.compress((web / path.lstrip('/')).read_bytes(), compresslevel=6, mtime=0)).decode()
        content = 'window.HAIXU_OFFLINE_PACKED??={};window.HAIXU_OFFLINE_PACKED[' + json.dumps(digest) + ']=' + json.dumps(data) + ';'
        # Shared assets remain byte-for-byte compatible with historical viewers.
        if dest.exists():
            if dest.read_text() != content:
                raise RuntimeError('Existing shared offline resource differs: ' + str(dest))
        else:
            dest.write_text(content)
        emitted.add(digest)
    return 'window.HAIXU_OFFLINE_ASSETS[' + json.dumps(digest) + ']'


def refs(source, needed):
    def replace(match):
        path = match.group(2)
        needed.add(path)
        return asset(path)

    source = re.sub(r'(["\'])(/assets/[0-9a-f]{64}\.glb)\1', replace, source)

    def drawing(match):
        path = match.group()
        mime = 'svg+xml' if path.endswith('.svg') else 'png'
        return 'data:image/' + mime + ';base64,' + base64.b64encode((web / path.lstrip('/')).read_bytes()).decode()

    return re.sub(r'/(?:drawings|previews)/[A-Za-z0-9_/-]+\.(?:svg|png)', drawing, source)


def pack(html, folder):
    needed = set()
    prefix = './专项查看器/' if folder == web else './'

    def script(match):
        path = web / match.group(1).lstrip('/') if match.group(1).startswith('/') else folder / match.group(1)
        code = refs(path.read_text().replace('/special/', prefix), needed).replace('</script', '<\\/script')
        return '<script>window.HAIXU_OFFLINE_READY.then(()=>{' + code + '});</script>'

    html = re.sub(r'<script\s+src="([^"]+)"[^>]*>\s*</script>', script, html)
    html = html.replace('<link rel="stylesheet" href="/ui.css">', '<style>' + (web / 'ui.css').read_text() + '</style>')
    html = re.sub(r"const script=document\.createElement\('script'\);script\.src=\"(/special/[^\"]+\.js)\";document\.body\.append\(script\)", lambda match: refs((web / match.group(1).lstrip('/')).read_text(), needed).replace('</script', '<\\/script'), html)
    html = refs(html, needed).replace('/index.html', ('./' if folder == web else '../') + name)

    def defer_inline(match):
        code = match.group(1)
        return match.group() if code.lstrip().startswith(('window.HAIXU_OFFLINE_READY.then(', 'window.R8214_DATA=')) else '<script>window.HAIXU_OFFLINE_READY.then(()=>{' + code + '});</script>'

    html = re.sub(r'<script>(.*?)</script>', defer_inline, html, flags=re.S)
    resource_prefix = './离线资源/' if folder == web else '../离线资源/'
    manifest = {Path(path).stem: resource_prefix + Path(path).stem + '.js' for path in sorted(needed)}
    bootstrap = '<script>' + runtime.replace('</script', '<\\/script') + '\ninstallR829OfflineRuntime({manifest:' + json.dumps(manifest, ensure_ascii=False) + '});</script>'
    return html.replace('</head>', bootstrap + '</head>'), len(manifest)


def main():
    if not (web / 'special' / special_name).exists():
        raise RuntimeError('Build the current R8.2.14 specialist viewer before offline packing')
    (root / '工程协调记录.html').write_bytes((web / 'coordination-r8214.html').read_bytes())
    store.mkdir(exist_ok=True)
    (root / '专项查看器').mkdir(exist_ok=True)
    counts = {}
    for source in (web / 'special').glob('*.html'):
        dest = root / '专项查看器' / source.name
        if 'R8.2.14' in source.name or not dest.exists():
            html, count = pack(source.read_text(), source.parent)
            dest.write_text(html)
            counts[source.name] = count
    html, count = pack((web / 'index.html').read_text(), web)
    (root / name).write_text(html)
    counts[name] = count
    review_pages = (
        'r83-priorities.html',
        'direction-b-r83.html',
        'a2-22-24-review-r83.html',
        'service-transport-r83.html',
        'bridge-fire-r83.html',
    )
    for page in review_pages:
        html = (web / page).read_text()
        html = html.replace('href="/', 'href="./').replace('src="/', 'src="./')
        html = html.replace('href="./index.html"', 'href="./' + name + '"')
        html = html.replace('href="./"', 'href="./' + name + '"')
        html = html.replace('href="./special/', 'href="./专项查看器/')
        (root / page).write_text(html)
    intake = 'service-transport-r83-intake.csv'
    shutil.copyfile(web / intake, root / intake)
    a2_drawings = [
        'drawings/r73-a2-22f-plan.svg',
        'drawings/r73-a2-23f-plan.svg',
        'drawings/r75-a2-23f-plan.svg',
        'drawings/r75-a2-24f-plan.svg',
        *[f'drawings/R828/a2f{floor}.svg' for floor in (22, 23, 24)],
    ]
    for drawing in a2_drawings:
        dest = root / drawing
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(web / drawing, dest)
    preview = Path('previews/R83/方向B外形对比.svg')
    (root / preview).parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(web / preview, root / preview)
    report = {'offline': str(root / name), 'sharedAssets': len(emitted), 'manifestCounts': counts,
              'MiB': round(sum(path.stat().st_size for path in store.glob('*.js')) / 2**20, 1),
              'requiresFolderTogether': True, 'externalNetworkRequired': False,
              'assetLoading': 'requested resource scripts only', 'decompression': 'on-demand gzip to Blob',
              'bootstrapEagerAssetScripts': 0, 'bootstrapEagerDecompressions': 0,
              'reviewPages': list(review_pages), 'reviewPreview': str(preview),
              'serviceTransportIntake': intake,
              'a2ReviewDrawings': a2_drawings,
              'runtimeReport': 'window.HAIXU_OFFLINE_RUNTIME.report()'}
    out = root / '验证/R83'
    out.mkdir(parents=True, exist_ok=True)
    (out / 'offline-package.json').write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n')
    print(json.dumps(report, ensure_ascii=False))


if __name__ == '__main__':
    main()
