"""Vercel ignored-build step: 0 skips, 1 builds; uncertainty always builds."""
import os, subprocess, sys


def needs_web(paths):
    for p in paths:
        if p.startswith('发布/') and p != '发布/deployment.json':
            return True
        if p.startswith('源文件/') and p.endswith(('.mjs', '.css')):
            return True
        if p.startswith(('数据/', '基线/')):
            return True
        if p in {'package.json', 'package-lock.json', 'vercel.json', 'scripts/build-web.mjs',
                 'scripts/skip-unchanged-web.py'}:
            return True
    return False


def main():
    # A production release may deploy a previously built preview commit.
    # Comparing against the last preview would incorrectly skip that release.
    if os.environ.get('VERCEL_ENV') == 'production':
        return 1
    previous = os.environ.get('VERCEL_GIT_PREVIOUS_SHA', '')
    if not previous:
        return 1
    p = subprocess.run(['git', 'diff', '--name-only', '-z', previous, 'HEAD'], capture_output=True)
    if p.returncode:
        return 1
    paths = p.stdout.decode().split('\0')
    build = needs_web(paths)
    print('Web inputs changed; build' if build else 'Documentation/tooling only; skip web build')
    return int(build)


if __name__ == '__main__':
    sys.exit(main())
