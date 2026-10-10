"""Regression coverage for downgrade, conflict and no-change protections."""
from pathlib import Path
import importlib.util, json, tempfile, unittest
from unittest.mock import patch


def load(name, file):
    spec = importlib.util.spec_from_file_location(name, Path(__file__).with_name(file))
    module = importlib.util.module_from_spec(spec); spec.loader.exec_module(module)
    return module


sync = load('daily_sync', 'haixu-daily-sync.py')
web = load('skip_web', 'skip-unchanged-web.py')


class DailySyncTests(unittest.TestCase):
    def test_changed_source_can_replace_unchanged_remote(self):
        self.assertEqual(sync.plan({'a':'new'}, {'a':'old'}, {'a':'old'})['changed'], ['a'])

    def test_parallel_changes_are_conflicts(self):
        p = sync.plan({'a':'drive'}, {'a':'github'}, {'a':'base'})
        self.assertEqual(p['conflicts'], ['a']); self.assertEqual(p['changed'], [])

    def test_remote_only_edit_never_replaced_by_old_drive(self):
        p = sync.plan({'a':'old'}, {'a':'new'}, {'a':'old'})
        self.assertEqual(p['remote_only'], ['a']); self.assertEqual(p['changed'], [])

    def test_matching_content_does_not_redeploy(self):
        self.assertEqual(sync.plan({'a':'same'}, {'a':'same'}, {'a':'old'})['changed'], [])

    def test_drive_omission_is_not_repository_deletion(self):
        p = sync.plan({}, {'a':'old'}, {'a':'old'})
        self.assertEqual(p['missing_source_preserved'], ['a']); self.assertEqual(p['changed'], [])

    def test_credentials_models_and_offline_html_are_excluded(self):
        for name in ('.env', '源文件/.env.production', 'node_modules/test.js',
                     '模型/test.glb', '基线/old.glb', '专项查看器/offline.html',
                     '源文件/offline.html', '../docs/a.md', '/docs/a.md', '发布/deployment.json'):
            self.assertFalse(sync.eligible(name), name)
        for name in ('源文件/core.mjs','scripts/test.py','发布/index.html','docs/README.md',
                     '发布/assets/'+'a'*64+'.glb'):
            self.assertTrue(sync.eligible(name), name)

    def test_symlink_cannot_export_private_files(self):
        with tempfile.TemporaryDirectory() as t:
            root = Path(t); (root/'private').write_text('private')
            (root/'link').symlink_to(root/'private')
            with self.assertRaises(sync.SyncError): sync.digest(root/'link')

    def test_content_hash_detects_edit_even_with_same_mtime(self):
        with tempfile.TemporaryDirectory() as t:
            p = Path(t)/'a'; p.write_text('old'); old = sync.digest(p)
            p.write_text('new'); self.assertNotEqual(old, sync.digest(p))

    def test_git_text_line_endings_do_not_create_empty_commits(self):
        import hashlib
        with tempfile.TemporaryDirectory() as t:
            p = Path(t)/'table.csv'
            data = b'x' * (1024 * 1024 - 1) + b'\r\nlast\r\n'
            p.write_bytes(data)
            self.assertEqual(sync.digest(p), hashlib.sha256(data.replace(b'\r\n', b'\n')).hexdigest())
            old = sync.digest(p); p.write_bytes(data.replace(b'\r\n', b'\n'))
            self.assertEqual(old, sync.digest(p))

    def test_binary_hash_never_normalizes_line_endings(self):
        with tempfile.TemporaryDirectory() as t:
            p = Path(t)/'model.glb'; p.write_bytes(b'glTF\r\n')
            old = sync.digest(p); p.write_bytes(b'glTF\n')
            self.assertNotEqual(old, sync.digest(p))

    def test_version_downgrade_rejected_before_sync(self):
        with tempfile.TemporaryDirectory() as t:
            root = Path(t); source=root/'source';source.mkdir()
            (source/'package.json').write_text(json.dumps({'version':'7.9.0'}))
            state=root/'state.json';state.write_text('{"files":{}}')
            config={'source':str(source),'repository':str(root/'repo'),'worktree':str(root/'wt'),
                    'state':str(state),'minimum_version':'8.1.0',
                    'github_repository':'JONASXZB/zhuhai-building-desire'}
            with self.assertRaisesRegex(sync.SyncError, 'older'):sync.sync(config)

    def test_pending_push_is_scanned_again(self):
        with patch.object(sync, 'git', return_value='parent'), patch.object(sync, 'run') as run:
            sync.scan_push({'gitleaks':'gitleaks'},Path('.'),Path('/tmp'))
            self.assertIn('--log-opts=parent..HEAD', run.call_args.args[0])
            self.assertIn('--redact=100', run.call_args.args[0])

    def test_docs_and_sync_tools_skip_web_but_inputs_do_not(self):
        self.assertFalse(web.needs_web(['README.md','docs/每日同步.md','scripts/haixu-daily-sync.py']))
        for path in ('发布/app.js','发布/assets/model.glb','源文件/master.mjs','数据/plan.json',
                     'vercel.json','scripts/build-web.mjs','scripts/skip-unchanged-web.py'):
            self.assertTrue(web.needs_web([path]),path)

    def test_missing_previous_deployment_fails_open_to_build(self):
        with patch.dict('os.environ', {}, clear=True):
            self.assertEqual(web.main(), 1)

    def test_unavailable_previous_commit_fails_open_to_build(self):
        import subprocess
        with patch.dict('os.environ', {'VERCEL_GIT_PREVIOUS_SHA':'missing'}, clear=True), \
             patch.object(web.subprocess, 'run', return_value=subprocess.CompletedProcess([],1,stdout=b'')):
            self.assertEqual(web.main(), 1)

    def test_web_compare_uses_previous_success_not_only_last_commit(self):
        import subprocess
        with patch.dict('os.environ', {'VERCEL_GIT_PREVIOUS_SHA':'deployed'}, clear=True), \
             patch.object(web.subprocess, 'run', return_value=subprocess.CompletedProcess([],0,stdout='发布/app.js\0'.encode())) as run:
            self.assertEqual(web.main(), 1)
            self.assertEqual(run.call_args.args[0][4], 'deployed')


if __name__ == '__main__':
    unittest.main()
