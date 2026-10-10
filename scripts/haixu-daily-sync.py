"""Guarded Drive -> isolated Git worktree -> existing Vercel Git deployment.

No tokens, full-model builds, asset cleanup, or edits to the active checkout.
"""
from pathlib import Path
import argparse, fcntl, hashlib, json, os, re, shutil, subprocess, tempfile
from datetime import datetime


class SyncError(RuntimeError):
    pass


DIRS = {'源文件', '数据', 'docs', '图纸', '验证', 'scripts', '发布'}
ROOT_FILES = {'package.json', 'package-lock.json', 'vercel.json', '.gitignore'}
EXCLUDED_PARTS = {'.git', '.vercel', 'node_modules', '__pycache__', '.sync-state'}


def digest(path):
    if path.is_symlink():
        raise SyncError('Symlink cannot be synchronized: ' + path.name)
    if getattr(path.stat(), 'st_flags', 0) & 0x40000000:
        raise SyncError('Drive file is online-only; make source available offline: ' + path.name)
    h = hashlib.sha256()
    # Match the project's explicit .gitattributes eol=lf rules.
    text = path.suffix in {'.mjs', '.py', '.json', '.yml', '.md', '.csv'}
    tail = b''
    with path.open('rb') as f:
        for block in iter(lambda: f.read(1024 * 1024), b''):
            if text:
                block = tail + block
                tail = b'\r' if block.endswith(b'\r') else b''
                if tail:
                    block = block[:-1]
                block = block.replace(b'\r\n', b'\n')
            h.update(block)
    h.update(tail)
    return h.hexdigest()


def version(root):
    p = root / 'package.json'
    digest(p)  # Reject unavailable placeholders before attempting a blocking read.
    v = json.loads(p.read_text())['version']
    if not re.fullmatch(r'\d+\.\d+\.\d+', v):
        raise SyncError('Unexpected package version')
    return tuple(map(int, v.split('.')))


def eligible(relative):
    p = Path(relative)
    if p.is_absolute() or '..' in p.parts or any(x in EXCLUDED_PARTS for x in p.parts):
        return False
    if p.name == '.DS_Store' or p.name.startswith('.env') or p.suffix in {'.log', '.pyc'}:
        return False
    if p.as_posix() == '发布/deployment.json':
        return False  # Generated receipt, not an authored input.
    if len(p.parts) == 1:
        return p.name in ROOT_FILES or p.suffix == '.md'
    if p.parts[0] not in DIRS:
        return False
    if p.suffix == '.glb':
        return p.parent.as_posix() == '发布/assets' and bool(re.fullmatch(r'[a-f0-9]{64}\.glb', p.name))
    return p.suffix != '.html' or p.parts[0] == '发布'


def snapshot(root):
    for required in ('源文件', '数据', '发布', '发布/index.html'):
        if not (root / required).exists():
            raise SyncError('Incomplete source directory: ' + required)
    files = {}
    for base in sorted(DIRS):
        start = root / base
        if not start.exists():
            continue
        for current, folders, names in os.walk(start, followlinks=False):
            for name in folders:
                if (Path(current) / name).is_symlink() and name not in EXCLUDED_PARTS:
                    raise SyncError('Symlink directory is not allowed')
            folders[:] = [n for n in folders if n not in EXCLUDED_PARTS]
            for name in names:
                p = Path(current) / name
                rel = p.relative_to(root).as_posix()
                if eligible(rel):
                    files[rel] = digest(p)
    for p in root.iterdir():
        if p.is_file() and eligible(p.name):
            files[p.name] = digest(p)
    return files


def plan(source, remote, baseline):
    """Three-way comparison: never overwrite independent remote edits."""
    changed, remote_only, conflicts, missing = [], [], [], []
    for name, src in source.items():
        dst, old = remote.get(name), baseline.get(name)
        if src == dst:
            continue
        if src == old and dst != old:
            remote_only.append(name)
        elif dst == old:
            changed.append(name)
        else:
            conflicts.append(name)
    # A temporary Drive omission is not authorization to remove repository files.
    missing = sorted(set(baseline) - set(source))
    return {'changed': sorted(changed), 'remote_only': sorted(remote_only),
            'conflicts': sorted(conflicts), 'missing_source_preserved': missing}


def run(command, cwd=None, env=None):
    p = subprocess.run(command, cwd=cwd, env=env, capture_output=True, text=True, timeout=900)
    if p.returncode:
        # Do not copy tool output or credentials into logs.
        raise SyncError(f'Tool failed ({Path(command[0]).name}, exit {p.returncode})')
    return p.stdout.strip()


def git(config, root, *args):
    return run(['git', '-c', 'credential.helper=', '-c',
                'credential.helper=!' + config['gh'] + ' auth git-credential', *args], cwd=root)


def security_scan(config, root, report):
    run([config['gitleaks'], 'dir', str(root), '--redact=100', '--no-banner',
         '--report-format=json', '--report-path=' + str(report), '--exit-code=2'])


def save_json(path, data):
    temp = path.with_suffix('.tmp')
    temp.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n')
    temp.replace(path)


def sync(config, apply=False):
    source, repository, worktree = (Path(config[x]) for x in ('source', 'repository', 'worktree'))
    state_path = Path(config['state'])
    state = json.loads(state_path.read_text())
    if config['github_repository'] != 'JONASXZB/zhuhai-building-desire':
        raise SyncError('Unexpected repository identity')
    if source.resolve() == repository.resolve() or source.resolve() == worktree.resolve():
        raise SyncError('Source and destination must be different')
    minimum = tuple(map(int, config['minimum_version'].split('.')))
    if version(source) < minimum:
        raise SyncError('Drive version is older than approved R8.1 baseline; sync refused')
    marker = json.loads((source / '同步基线.json').read_text())
    if marker['drive_folder_id'] != config['drive_folder_id']:
        raise SyncError('Source folder identity differs from approved configuration')
    src = snapshot(source)
    if not apply:
        target = worktree if worktree.exists() else repository
        if version(source) < version(target):
            raise SyncError('Version downgrade refused')
        result = plan(src, snapshot(target), state['files'])
        result.update({'mode': 'dry-run', 'source_files': len(src), 'push': False})
        return result
    identity = json.loads(run([config['gh'], 'repo', 'view', config['github_repository'],
                              '--json', 'nameWithOwner,visibility']))
    if identity.get('visibility') != 'PRIVATE':
        raise SyncError('Repository visibility changed; automatic sync refused')
    git(config, repository, 'fetch', 'origin', 'main')
    remote_sha = git(config, repository, 'rev-parse', 'origin/main')
    if not worktree.exists():
        git(config, repository, 'worktree', 'add', '--detach', str(worktree), remote_sha)
    if git(config, worktree, 'status', '--porcelain', '--untracked-files=no'):
        raise SyncError('Preserve unfinished changes in isolated synchronization worktree')
    head = git(config, worktree, 'rev-parse', 'HEAD')
    pending = state.get('pending_commit')
    retry_pushed = False
    if pending and head == pending:
        if remote_sha != pending:
            if remote_sha != state['pending_parent']:
                raise SyncError('Remote changed during pending push; manual reconciliation required')
            scan_push(config, worktree, state_path.parent)
            git(config, worktree, 'push', 'origin', 'HEAD:main')
            retry_pushed = True
        state.pop('pending_commit', None); state.pop('pending_parent', None)
        save_json(state_path, state)
        remote_sha = head
    elif head != remote_sha:
        git(config, worktree, 'merge-base', '--is-ancestor', head, remote_sha)
        git(config, worktree, 'switch', '--detach', remote_sha)
    if version(source) < version(worktree):
        raise SyncError('Version downgrade refused')
    dst = snapshot(worktree)
    result = plan(src, dst, state['files'])
    if result['conflicts']:
        raise SyncError('Parallel changes require reconciliation: ' + ', '.join(result['conflicts'][:8]))
    state['files'].update({name: src[name] for name in src if src[name] == dst.get(name)})
    changed = result['changed']
    if not changed:
        save_json(state_path, state)
        result.update({'mode': 'apply', 'push': retry_pushed,
                       'message': 'Pending push recovered' if retry_pushed else 'No source changes; no deployment'})
        if retry_pushed:
            result['commit'] = head
        return result
    with tempfile.TemporaryDirectory(prefix='haixu-scan-', dir=state_path.parent) as temp:
        stage = Path(temp)
        for name in changed:
            if not name.endswith('.glb'):
                p = stage / name; p.parent.mkdir(parents=True, exist_ok=True)
                shutil.copyfile(source / name, p)
        security_scan(config, stage, state_path.parent / 'gitleaks-changes.json')
    for name in changed:
        p = worktree / name; p.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(source / name, p)
        if digest(p) != src[name]:
            raise SyncError('File changed while copying: ' + name)
    modules = worktree / 'node_modules'
    if not modules.exists():
        modules.symlink_to(config['node_modules'], target_is_directory=True)
    env = {**os.environ, 'PATH': config['runtime_path'] + ':' + os.environ.get('PATH', '')}
    for check in ('lint', 'test', 'test:web', 'test:sync'):
        run([config['pnpm'], '--config.verify-deps-before-run=false', 'run', check], cwd=worktree, env=env)
    git(config, worktree, 'add', '--', *changed)
    git(config, worktree, '-c', 'user.name=JONASXZB', '-c',
        'user.email=88891196+JONASXZB@users.noreply.github.com',
        'commit', '-m', 'sync: Drive project ' + datetime.now().strftime('%Y-%m-%d'))
    commit = git(config, worktree, 'rev-parse', 'HEAD')
    state['pending_commit'], state['pending_parent'] = commit, remote_sha
    state['files'].update({n: src[n] for n in changed})
    save_json(state_path, state)
    scan_push(config, worktree, state_path.parent)
    git(config, worktree, 'push', 'origin', 'HEAD:main')
    state.pop('pending_commit'); state.pop('pending_parent')
    state['last_push'] = commit
    save_json(state_path, state)
    result.update({'mode': 'apply', 'push': True, 'commit': commit})
    return result


def scan_push(config, root, state_dir):
    # Scan the exact new commit immediately before every push, including retries.
    parent = git(config, root, 'rev-parse', 'HEAD^')
    run([config['gitleaks'], 'git', str(root), '--redact=100', '--no-banner',
         '--log-opts=' + parent + '..HEAD', '--report-format=json',
         '--report-path=' + str(state_dir / 'gitleaks-commit.json'), '--exit-code=2'])


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--config', required=True)
    parser.add_argument('--apply', action='store_true')
    args = parser.parse_args()
    config = json.loads(Path(args.config).read_text())
    state_dir = Path(config['state']).parent
    state_dir.mkdir(parents=True, exist_ok=True)
    with (state_dir / 'sync.lock').open('w') as lock:
        try:
            fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
        except BlockingIOError:
            print('Another sync is running; skipped')
            return
        try:
            result = sync(config, args.apply)
            result['time'] = datetime.now().astimezone().isoformat()
            save_json(state_dir / 'last-run.json', result)
            print(json.dumps(result, ensure_ascii=False))
        except (SyncError, OSError, ValueError, KeyError, subprocess.TimeoutExpired) as exc:
            result = {'passed': False, 'time': datetime.now().astimezone().isoformat(),
                      'reason': str(exc) if isinstance(exc, SyncError) else type(exc).__name__}
            save_json(state_dir / 'last-run.json', result)
            print(json.dumps(result, ensure_ascii=False))
            raise SystemExit(1)


if __name__ == '__main__':
    main()
