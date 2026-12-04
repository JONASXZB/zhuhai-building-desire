"""Test integrity restoration, edit protection, and scope boundaries using tiny fixtures."""
from pathlib import Path
import contextlib, hashlib, io, json, tempfile, unittest, importlib.util, subprocess, runpy
from unittest.mock import patch
import assets
import os, sys

class WorkflowTests(unittest.TestCase):
    def detect_scope(self, paths):
        script=Path(__file__).with_name('detect-scope.py').resolve()
        with tempfile.TemporaryDirectory() as d:
            output=Path(d)/'scope.txt'
            with patch.dict(os.environ,{'BASE_SHA':'fixture-base','REQUESTED_SCOPE':'auto','GITHUB_OUTPUT':str(output)}), \
                 patch('subprocess.check_output',return_value=('\0'.join(paths)+'\0').encode()), \
                 contextlib.redirect_stdout(io.StringIO()):
                runpy.run_path(str(script),run_name='__main__')
            return output.read_text().strip()

    def test_versioned_model_sources_select_floor_scope(self):
        sources=['build-r79','integrate-r79','build-r80','r80-shell','r80-plan','r80-integrate',
                 'build-r81','r81-kit','r81-integrate','r81-check-routes','r81-audit-baseline','build-r82','r82-geometry',
                 'build-r821','r821-geometry','r821-lounge','build-r822','integrate-r822','r822-components',
                 'build-r823','integrate-r823','r823-components','r823-textures','r823-resource',
                 'r822-audit','build-r824','integrate-r824','r824-components','build-r826','integrate-r826',
                 'validate-r826','r826-shaft','r826-bridge','build-r827','r827-shaft',
                 'integrate-r827','validate-r827','r827-withdrawal',
                 'build-r828','integrate-r828','validate-r828','r828-interior','r828-components','build-r8211','integrate-r8211','validate-r8211','r8211-wc-components','build-r8212','integrate-r8212','validate-r8212','r8212-components','build-r8213','integrate-r8213','validate-r8213','r8213-components']
        for name in sources:
            with self.subTest(source=name):
                self.assertEqual(self.detect_scope(['源文件/'+name+'.mjs']),'scope=floor')

    def test_viewer_sources_are_not_misclassified_as_model_changes(self):
        sources=['r81-ui','r82-special-viewer','r824-special-viewer','r826-ui',
                 'r826-special-viewer','build-viewer-r826','r826-render-readiness','r826-plan-annotations',
                 'r827-ui','r827-special-viewer','build-viewer-r827',
                 'r828-ui','r828-special-viewer','build-viewer-r828',
                 'r829-ui','r829-performance','r829-special-viewer','build-viewer-r829',
                 'r8210-ui','r8210-whole','build-viewer-r8210','r8211-ui','build-viewer-r8211','r8212-ui','build-viewer-r8212','r8213-ui','build-viewer-r8213']
        for name in sources:
            with self.subTest(source=name):
                self.assertEqual(self.detect_scope(['源文件/'+name+'.mjs']),'scope=ui')
        self.assertEqual(self.detect_scope(['源文件/r826-ui.mjs','源文件/r826-shaft.mjs']),'scope=floor')
        self.assertEqual(self.detect_scope(['docs/r826-shaft.mjs']),'scope=syntax')
        self.assertEqual(self.detect_scope(['源文件/r826-shaft.mjs.md']),'scope=syntax')
        self.assertEqual(self.detect_scope(['源文件/r828-ui.mjs','源文件/r828-interior.mjs']),'scope=floor')
        self.assertEqual(self.detect_scope(['docs/r828-interior.mjs']),'scope=syntax')
        self.assertEqual(self.detect_scope(['源文件/r828-interior.mjs.md']),'scope=syntax')

    def test_ci_restores_r81_inputs_using_existing_plan_manifest(self):
        root=Path(__file__).resolve().parents[1]
        workflow=(root/'.github/workflows/haixu.yml').read_text()
        self.assertTrue((root/'数据/R81/plans.json').is_file())
        self.assertIn('if [ -f 数据/R81/plans.json ]; then',workflow)
        self.assertNotIn('数据/R81/brief.json',workflow)
        self.assertIn('await restoreR81Inputs(process.cwd());',workflow)

    def test_r82_scope_reuses_committed_geometry_without_rebuilding_r81(self):
        spec=importlib.util.spec_from_file_location('scoped_workflow',Path(__file__).with_name('run-workflow.py'))
        workflow=importlib.util.module_from_spec(spec);spec.loader.exec_module(workflow)
        with tempfile.TemporaryDirectory() as d:
            root=Path(d);(root/'数据/R82').mkdir(parents=True);(root/'数据/R82/build.json').write_text('{}')
            with patch.object(workflow,'ROOT',root),patch.object(workflow,'run') as run:
                workflow.pipeline('floor',False)
                calls=[c.args for c in run.call_args_list]
            self.assertIn(('npm','run','build:web'),calls)
            self.assertIn(('npm','test'),calls)
            self.assertNotIn(('npm','run','build:local'),calls)
            self.assertNotIn(('npm','run','integrate'),calls)

    def test_r821_prefers_scoped_hotel_validation_without_whole_generation(self):
        spec=importlib.util.spec_from_file_location('hotel_workflow',Path(__file__).with_name('run-workflow.py'))
        workflow=importlib.util.module_from_spec(spec);spec.loader.exec_module(workflow)
        with tempfile.TemporaryDirectory() as d:
            root=Path(d)
            for v in ['R82','R821']:
                (root/('数据/'+v)).mkdir(parents=True)
                (root/('数据/'+v+'/build.json')).write_text('{}')
            with patch.object(workflow,'ROOT',root),patch.object(workflow,'run') as run:
                workflow.pipeline('floor',False)
                calls=[c.args for c in run.call_args_list]
            self.assertIn(('npm','test'),calls)
            self.assertNotIn(('npm','run','build:local'),calls)
            self.assertNotIn(('npm','run','integrate'),calls)

    def test_unicode_git_paths_select_geometry_and_ui_scopes(self):
        script=Path(__file__).with_name('detect-scope.py').resolve()
        for filename,expected in [('数据/楼层.json','floor'),('源文件/界面.mjs','ui')]:
            with self.subTest(filename=filename),tempfile.TemporaryDirectory() as d:
                root=Path(d)
                def git(*args):
                    return subprocess.check_output(['git','-c','user.name=Fixture','-c','user.email=fixture@example.invalid',*args],cwd=root).decode().strip()
                git('init','-q')
                (root/'artifacts').mkdir();(root/'artifacts/asset-manifest.json').write_text('{}')
                git('add','.');git('commit','-qm','baseline')
                base=git('rev-parse','HEAD')
                target=root/filename;target.parent.mkdir();target.write_text('fixture')
                git('add','.');git('commit','-qm','unicode change')
                output=root/'scope.txt'
                subprocess.run([sys.executable,str(script)],cwd=root,check=True,capture_output=True,
                    env={**os.environ,'BASE_SHA':base,'REQUESTED_SCOPE':'auto','GITHUB_OUTPUT':str(output)})
                self.assertEqual(output.read_text().strip(),'scope='+expected)

    def fixture(self, root, content=b'fixture GLB bytes'):
        digest=hashlib.sha256(content).hexdigest()
        cache=root/'cache';cache.mkdir()
        (cache/(digest+'.glb')).write_bytes(content)
        item={'path':'模型/r79-fixture.glb','asset':digest+'.glb','bytes':len(content),'sha256':digest}
        m=root/'manifest.json';m.write_text(json.dumps({'files':[item],'tag':'test','repository':'test/test'}))
        return cache,m,item

    def test_restore_and_verified_second_run(self):
        with tempfile.TemporaryDirectory() as d:
            root=Path(d);cache,m,item=self.fixture(root)
            with patch.object(assets,'ROOT',root),patch.object(assets,'MANIFEST',m),contextlib.redirect_stdout(io.StringIO()):
                assets.restore('local',cache)
                assets.restore('local',cache,True)
            self.assertEqual(assets.sha(root/item['path']),item['sha256'])

    def test_user_edits_never_overwritten(self):
        with tempfile.TemporaryDirectory() as d:
            root=Path(d);cache,m,item=self.fixture(root)
            dst=root/item['path'];dst.parent.mkdir();dst.write_bytes(b'local user edit')
            with patch.object(assets,'ROOT',root),patch.object(assets,'MANIFEST',m):
                with self.assertRaisesRegex(RuntimeError,'Local file differs'):
                    assets.restore('full',cache)
            self.assertEqual(dst.read_bytes(),b'local user edit')

    def test_corrupt_release_rejected(self):
        with tempfile.TemporaryDirectory() as d:
            root=Path(d);cache,m,item=self.fixture(root)
            (cache/item['asset']).write_bytes(b'corrupt')
            with patch.object(assets,'ROOT',root),patch.object(assets,'MANIFEST',m):
                with self.assertRaisesRegex(RuntimeError,'checksum mismatch'):
                    assets.restore('full',cache)
            self.assertFalse((root/item['path']).exists())

    def test_scope_does_not_download_offline_for_runtime(self):
        self.assertFalse(assets.selected('runtime',{'path':'专项查看器/large.html'}))
        self.assertTrue(assets.selected('runtime',{'path':'基线/R78-whole.glb'}))
        self.assertFalse(assets.selected('local',{'path':'基线/R78-whole.glb'}))
        self.assertTrue(assets.selected('local',{'path':'模型/r79-2f-fitout.glb'}))

    def test_path_traversal_rejected(self):
        with tempfile.TemporaryDirectory() as d:
            root=Path(d);cache,m,item=self.fixture(root)
            item['path']='../outside.glb';m.write_text(json.dumps({'files':[item]}))
            with patch.object(assets,'ROOT',root),patch.object(assets,'MANIFEST',m):
                with self.assertRaises(ValueError):assets.restore('runtime',cache)

spec=importlib.util.spec_from_file_location('publish_release',Path(__file__).with_name('publish-release.py'))
publish_release=importlib.util.module_from_spec(spec);spec.loader.exec_module(publish_release)

class ReleaseRecoveryTests(unittest.TestCase):
    def test_release_receipt_uses_confirmed_published_url(self):
        with tempfile.TemporaryDirectory() as d:
            root=Path(d);stage=root/'stage';stage.mkdir();(root/'验证').mkdir()
            content=b'model';digest=hashlib.sha256(content).hexdigest()
            m={'repository':'owner/repo','tag':'v1','assets':[{'name':'model.glb','bytes':5,'sha256':digest}],
               'files':[{'path':'model.glb'}]}
            file=stage/'asset-manifest.json';file.write_text(json.dumps(m))
            model={'name':'model.glb','size':5,'state':'uploaded','digest':'sha256:'+digest}
            meta={'name':file.name,'size':file.stat().st_size,'state':'uploaded','id':2}
            draft={'isDraft':True,'targetCommitish':'main','assets':[model,meta]}
            published={'draft':False,'html_url':'https://github.com/owner/repo/releases/tag/v1'}
            with patch.object(publish_release,'ROOT',root), \
                 patch.object(publish_release,'release_info',return_value={'id':1,'html_url':'https://github.com/owner/repo/releases/tag/untagged'}), \
                 patch.object(publish_release.subprocess,'run',side_effect=[subprocess.CompletedProcess(['gh'],0,stdout=json.dumps(draft)),subprocess.CompletedProcess(['gh'],0)]), \
                 patch.object(publish_release.subprocess,'check_output',side_effect=[json.dumps([[model,meta]]),file.read_bytes(),json.dumps(published)]), \
                 contextlib.redirect_stdout(io.StringIO()):
                publish_release.publish('v1',stage)
            receipt=json.loads((root/'验证/github-release.json').read_text())
            self.assertEqual(receipt['url'],published['html_url'])

    def test_incomplete_attachment_is_never_replaced_or_counted_as_saved(self):
        with tempfile.TemporaryDirectory() as d:
            file=Path(d)/'pending.html';file.write_bytes(b'pending content')
            asset={'name':file.name,'state':'starter','size':file.stat().st_size,
                   'digest':'sha256:'+hashlib.sha256(file.read_bytes()).hexdigest()}
            with patch.object(publish_release.subprocess,'run',return_value=subprocess.CompletedProcess(['gh'],1,stderr='EOF')), \
                 patch.object(publish_release,'release_info',return_value={'id':1}), \
                 patch.object(publish_release.subprocess,'check_output',return_value=json.dumps([[asset]])), \
                 patch.object(publish_release,'upload_checked') as fallback:
                with self.assertRaisesRegex(RuntimeError,'Preserve unexpected attachment'):
                    publish_release.upload_batch_checked('v1',[file],'owner/repo')
            fallback.assert_not_called()

    def test_partial_batch_resumes_only_missing_attachment(self):
        with tempfile.TemporaryDirectory() as d:
            saved=Path(d)/'saved.glb';saved.write_bytes(b'saved')
            missing=Path(d)/'missing.glb';missing.write_bytes(b'missing')
            asset={'name':saved.name,'state':'uploaded','size':saved.stat().st_size,
                   'digest':'sha256:'+hashlib.sha256(saved.read_bytes()).hexdigest()}
            with patch.object(publish_release.subprocess,'run',return_value=subprocess.CompletedProcess(['gh'],1,stderr='EOF')), \
                 patch.object(publish_release,'release_info',return_value={'id':1}), \
                 patch.object(publish_release.subprocess,'check_output',return_value=json.dumps([[asset]])), \
                 patch.object(publish_release,'upload_checked') as fallback:
                publish_release.upload_batch_checked('v1',[saved,missing],'owner/repo')
            fallback.assert_called_once_with('v1',missing,'owner/repo')

    def test_saved_attachment_after_eof_is_not_uploaded_twice(self):
        with tempfile.TemporaryDirectory() as d:
            file=Path(d)/'test.glb';file.write_bytes(b'verified attachment')
            remote={'name':file.name,'size':file.stat().st_size,'state':'uploaded',
                    'digest':'sha256:'+hashlib.sha256(file.read_bytes()).hexdigest()}
            with patch.object(publish_release,'release_info',return_value={'id':1}), \
                 patch.object(publish_release.subprocess,'check_output',return_value=json.dumps([[remote]])), \
                 patch.object(publish_release.subprocess,'run',side_effect=subprocess.CalledProcessError(1,['gh'])) as upload, \
                 contextlib.redirect_stdout(io.StringIO()):
                publish_release.upload_checked('v1',file,'owner/repo')
            self.assertEqual(upload.call_count,1)

    def test_eof_with_wrong_remote_digest_remains_failure(self):
        with tempfile.TemporaryDirectory() as d:
            file=Path(d)/'test.glb';file.write_bytes(b'verified attachment')
            remote={'name':file.name,'size':file.stat().st_size,'state':'uploaded','digest':'sha256:wrong'}
            with patch.object(publish_release,'release_info',return_value={'id':1}), \
                 patch.object(publish_release.subprocess,'check_output',return_value=json.dumps([[remote]])), \
                 patch.object(publish_release.subprocess,'run',side_effect=subprocess.CalledProcessError(1,['gh'])):
                with self.assertRaises(subprocess.CalledProcessError):
                    publish_release.upload_checked('v1',file,'owner/repo')

    def test_unpublished_draft_can_be_read_before_tag_exists(self):
        draft={'id':1,'draft':True,'tag_name':'v1'}
        with patch.object(publish_release.subprocess,'check_output',return_value=json.dumps([[draft]])) as read:
            self.assertEqual(publish_release.release_info('owner/repo','v1'),draft)
        self.assertNotIn('/tags/',read.call_args.args[0][-1])

class R822Scope(unittest.TestCase):
    def test_current_office_assets_are_validated_without_rebuilding_prior_floors(self):
        text=(Path(__file__).parent/'run-workflow.py').read_text()
        self.assertIn("数据/R822/build.json",text)
        self.assertIn("源文件/test-r822-browser.mjs",text)
        self.assertIn("hotel_fix or space_fix",text)

# R8.2.3 must continue validating committed models without rebuilding the towers.
class R823Workflow(unittest.TestCase):
    def test_r823_committed_resource_scope(self):
        spec=importlib.util.spec_from_file_location('office_workflow',Path(__file__).with_name('run-workflow.py'))
        w=importlib.util.module_from_spec(spec);spec.loader.exec_module(w)
        with tempfile.TemporaryDirectory() as d:
            root=Path(d);(root/'数据/R823').mkdir(parents=True);(root/'数据/R823/build.json').write_text('{}')
            with patch.object(w,'ROOT',root),patch.object(w,'run') as run:
                w.pipeline('floor',False)
                calls=[c.args for c in run.call_args_list]
            self.assertIn(('npm','test'),calls)
            self.assertNotIn(('npm','run','build:local'),calls)
            self.assertNotIn(('npm','run','integrate'),calls)

class R826Workflow(unittest.TestCase):
    def test_p0_full_validation_uses_current_offline_script_without_rebuilding_frozen_floors(self):
        spec=importlib.util.spec_from_file_location('p0_workflow',Path(__file__).with_name('run-workflow.py'))
        w=importlib.util.module_from_spec(spec);spec.loader.exec_module(w)
        with tempfile.TemporaryDirectory() as d:
            root=Path(d)
            for version in ['R824','R826']:
                (root/('数据/'+version)).mkdir(parents=True)
                (root/('数据/'+version+'/build.json')).write_text('{}')
            with patch.object(w,'ROOT',root),patch.object(w,'run') as run:
                w.pipeline('full',False)
                calls=[c.args for c in run.call_args_list]
            self.assertIn(('npm','run','build:web'),calls)
            self.assertIn(('npm','test'),calls)
            self.assertIn(('npm','run','build:offline'),calls)
            self.assertNotIn(('npm','run','build:local'),calls)
            self.assertNotIn(('npm','run','integrate'),calls)

class R827Workflow(unittest.TestCase):
    def test_withdrawal_full_validation_prefers_r827_browser_and_preserves_frozen_models(self):
        spec=importlib.util.spec_from_file_location('withdrawal_workflow',Path(__file__).with_name('run-workflow.py'))
        w=importlib.util.module_from_spec(spec);spec.loader.exec_module(w)
        with tempfile.TemporaryDirectory() as d:
            root=Path(d)
            for version in ['R824','R826','R827']:
                (root/('数据/'+version)).mkdir(parents=True)
                (root/('数据/'+version+'/build.json')).write_text('{}')
            with patch.object(w,'ROOT',root),patch.object(w,'run') as run, \
                 patch('subprocess.Popen') as server,patch('urllib.request.urlopen'):
                server.return_value.poll.return_value=None
                w.pipeline('full',True)
                calls=[c.args for c in run.call_args_list]
            self.assertIn(('npm','run','build:web'),calls)
            self.assertIn(('npm','test'),calls)
            self.assertIn(('npm','run','build:offline'),calls)
            self.assertIn(('npm','run','test:browser'),calls)
            self.assertIn(('node','源文件/test-r827-browser.mjs','--offline'),calls)
            self.assertNotIn(('node','源文件/test-r826-browser.mjs','--offline'),calls)
            self.assertNotIn(('npm','run','build:local'),calls)
            self.assertNotIn(('npm','run','integrate'),calls)

class R828Workflow(unittest.TestCase):
    def test_interior_full_validation_uses_r828_browser_without_rebuilding_archives(self):
        spec=importlib.util.spec_from_file_location('interior_workflow',Path(__file__).with_name('run-workflow.py'))
        w=importlib.util.module_from_spec(spec);spec.loader.exec_module(w)
        for versions in [['R828'],['R824','R826','R827','R828']]:
            with self.subTest(versions=versions),tempfile.TemporaryDirectory() as d:
                root=Path(d)
                for version in versions:
                    (root/('数据/'+version)).mkdir(parents=True)
                    (root/('数据/'+version+'/build.json')).write_text('{}')
                with patch.object(w,'ROOT',root),patch.object(w,'run') as run, \
                     patch('subprocess.Popen') as server,patch('urllib.request.urlopen'):
                    server.return_value.poll.return_value=None
                    w.pipeline('full',True)
                    calls=[c.args for c in run.call_args_list]
                self.assertIn(('npm','run','build:web'),calls)
                self.assertIn(('npm','test'),calls)
                self.assertIn(('npm','run','build:offline'),calls)
                self.assertIn(('npm','run','test:browser'),calls)
                self.assertIn(('node','源文件/test-r828-browser.mjs','--offline'),calls)
                self.assertNotIn(('node','源文件/test-r827-browser.mjs','--offline'),calls)
                self.assertNotIn(('npm','run','build:local'),calls)
                self.assertNotIn(('npm','run','integrate'),calls)

    def test_interior_floor_validation_checks_committed_geometry_without_offline_rebuild(self):
        spec=importlib.util.spec_from_file_location('interior_floor_workflow',Path(__file__).with_name('run-workflow.py'))
        w=importlib.util.module_from_spec(spec);spec.loader.exec_module(w)
        with tempfile.TemporaryDirectory() as d:
            root=Path(d);(root/'数据/R828').mkdir(parents=True)
            (root/'数据/R828/build.json').write_text('{}')
            with patch.object(w,'ROOT',root),patch.object(w,'run') as run:
                w.pipeline('floor',False)
                calls=[c.args for c in run.call_args_list]
            self.assertIn(('npm','run','build:web'),calls)
            self.assertIn(('npm','test'),calls)
            self.assertIn(('npm','run','test:web'),calls)
            self.assertNotIn(('npm','run','build:local'),calls)
            self.assertNotIn(('npm','run','integrate'),calls)
            self.assertNotIn(('npm','run','build:offline'),calls)


class R829Workflow(unittest.TestCase):
    def workflow(self):
        spec=importlib.util.spec_from_file_location('performance_workflow',Path(__file__).with_name('run-workflow.py'))
        w=importlib.util.module_from_spec(spec);spec.loader.exec_module(w)
        return w

    def fixture(self,root):
        expected='33ab4de2c5509c2273eefeea7585a530e1727aff5894352f2089c493a5457a9b'
        for version in ['R828','R829']:
            (root/('数据/'+version)).mkdir(parents=True)
        (root/'数据/R828/build.json').write_text(json.dumps({'version':'R8.2.8','whole':'/assets/'+expected+'.glb'}))
        profile={'version':'R8.2.9','modelVersion':'R8.2.8','modelBuild':'数据/R828/build.json',
                 'wholeSHA':expected,'geometryRebuilt':False}
        (root/'数据/R829/viewer.json').write_text(json.dumps(profile))
        return profile

    def test_viewer_full_validation_prefers_r829_and_does_not_rebuild_geometry(self):
        w=self.workflow()
        with tempfile.TemporaryDirectory() as d:
            root=Path(d);self.fixture(root)
            with patch.object(w,'ROOT',root),patch.object(w,'run') as run, \
                 patch('subprocess.Popen') as server,patch('urllib.request.urlopen'):
                server.return_value.poll.return_value=None
                w.pipeline('full',True)
                calls=[c.args for c in run.call_args_list]
            for command in ['build:web','build:offline','test:web','test:browser']:
                self.assertIn(('npm','run',command),calls)
            self.assertIn(('npm','test'),calls)
            self.assertIn(('node','源文件/test-r829-browser.mjs','--offline'),calls)
            self.assertNotIn(('node','源文件/test-r828-browser.mjs','--offline'),calls)
            for command in ['build:local','validate:local','integrate','draw']:
                self.assertNotIn(('npm','run',command),calls)

    def test_viewer_ui_scope_checks_retained_model_without_building_offline(self):
        w=self.workflow()
        with tempfile.TemporaryDirectory() as d:
            root=Path(d);self.fixture(root)
            with patch.object(w,'ROOT',root),patch.object(w,'run') as run:
                w.pipeline('ui',False)
                calls=[c.args for c in run.call_args_list]
            self.assertIn(('npm','run','build:web'),calls)
            self.assertIn(('npm','test'),calls)
            for command in ['build:local','integrate','draw','build:offline']:
                self.assertNotIn(('npm','run',command),calls)

    def test_viewer_requires_unchanged_r828_gate_and_explicit_geometry_false(self):
        w=self.workflow()
        with tempfile.TemporaryDirectory() as d:
            root=Path(d);profile=self.fixture(root)
            self.assertTrue(w.r829_viewer_enabled(root))
            (root/'数据/R829/viewer.json').write_text(json.dumps({**profile,'geometryRebuilt':True}))
            with self.assertRaisesRegex(RuntimeError,'Invalid R829 viewer-only metadata'):
                w.r829_viewer_enabled(root)
            (root/'数据/R829/viewer.json').write_text(json.dumps(profile))
            (root/'数据/R828/build.json').unlink()
            with self.assertRaisesRegex(RuntimeError,'requires the committed R828 model gate'):
                w.r829_viewer_enabled(root)
            (root/'数据/R828/build.json').write_text(json.dumps({'version':'R8.2.8','whole':'/assets/'+('0'*64)+'.glb'}))
            with self.assertRaisesRegex(RuntimeError,'pinned R828 model gate differs'):
                w.r829_viewer_enabled(root)

class R8210Workflow(R829Workflow):
    def fixture(self,root):
        previous=super().fixture(root)
        (root/'数据/R8210').mkdir(parents=True)
        profile={**previous,'version':'R8.2.10'}
        (root/'数据/R8210/viewer.json').write_text(json.dumps(profile))
        return profile

    def test_viewer_full_validation_prefers_r829_and_does_not_rebuild_geometry(self):
        w=self.workflow()
        with tempfile.TemporaryDirectory() as d:
            root=Path(d);self.fixture(root)
            with patch.object(w,'ROOT',root),patch.object(w,'run') as run, \
                 patch('subprocess.Popen') as server,patch('urllib.request.urlopen'):
                server.return_value.poll.return_value=None
                w.pipeline('full',True)
                calls=[c.args for c in run.call_args_list]
            for command in ['build:web','build:offline','test:web','test:browser']:
                self.assertIn(('npm','run',command),calls)
            self.assertIn(('npm','test'),calls)
            self.assertIn(('node','源文件/test-r8210-browser.mjs','--offline'),calls)
            self.assertNotIn(('node','源文件/test-r829-browser.mjs','--offline'),calls)
            for command in ['build:local','validate:local','integrate','draw']:
                self.assertNotIn(('npm','run',command),calls)

    def test_viewer_requires_unchanged_r828_gate_and_explicit_geometry_false(self):
        w=self.workflow()
        with tempfile.TemporaryDirectory() as d:
            root=Path(d);profile=self.fixture(root)
            self.assertTrue(w.r8210_viewer_enabled(root))
            (root/'数据/R8210/viewer.json').write_text(json.dumps({**profile,'geometryRebuilt':True}))
            with self.assertRaisesRegex(RuntimeError,'Invalid R8210 viewer-only metadata'):
                w.r8210_viewer_enabled(root)
            (root/'数据/R8210/viewer.json').write_text(json.dumps(profile))
            (root/'数据/R828/build.json').unlink()
            with self.assertRaisesRegex(RuntimeError,'requires the committed R828 model gate'):
                w.r8210_viewer_enabled(root)
            (root/'数据/R828/build.json').write_text(json.dumps({'version':'R8.2.8','whole':'/assets/'+('0'*64)+'.glb'}))
            with self.assertRaisesRegex(RuntimeError,'pinned R828 model gate differs'):
                w.r8210_viewer_enabled(root)

class R8211Workflow(unittest.TestCase):
    def test_new_geometry_release_checks_committed_wc_model_and_current_offline_flow(self):
        spec=importlib.util.spec_from_file_location('toilet_workflow',Path(__file__).with_name('run-workflow.py'))
        w=importlib.util.module_from_spec(spec);spec.loader.exec_module(w)
        with tempfile.TemporaryDirectory() as d:
            root=Path(d);(root/'数据/R8211').mkdir(parents=True)
            (root/'数据/R8211/build.json').write_text('{}')
            with patch.object(w,'ROOT',root),patch.object(w,'run') as run, \
                 patch('subprocess.Popen') as server,patch('urllib.request.urlopen'):
                server.return_value.poll.return_value=None
                w.pipeline('full',True)
                calls=[c.args for c in run.call_args_list]
            for command in ['build:web','build:offline','test:web','test:browser']:
                self.assertIn(('npm','run',command),calls)
            self.assertIn(('npm','test'),calls)
            self.assertIn(('node','源文件/test-r8211-browser.mjs','--offline'),calls)
            for command in ['build:local','validate:local','integrate','draw']:
                self.assertNotIn(('npm','run',command),calls)


class R8212Workflow(unittest.TestCase):
    def test_new_executive_release_prefers_its_current_browser_and_preserves_archived_flow(self):
        spec=importlib.util.spec_from_file_location('executive_workflow',Path(__file__).with_name('run-workflow.py'))
        w=importlib.util.module_from_spec(spec);spec.loader.exec_module(w)
        with tempfile.TemporaryDirectory() as d:
            root=Path(d)
            for tag in ['R8211','R8212']:
                (root/('数据/'+tag)).mkdir(parents=True)
                (root/('数据/'+tag+'/build.json')).write_text('{}')
            with patch.object(w,'ROOT',root),patch.object(w,'run') as run, \
                 patch('subprocess.Popen') as server,patch('urllib.request.urlopen'):
                server.return_value.poll.return_value=None
                w.pipeline('full',True)
                calls=[c.args for c in run.call_args_list]
            for command in ['build:web','build:offline','test:web','test:browser']:
                self.assertIn(('npm','run',command),calls)
            self.assertIn(('node','源文件/test-r8212-browser.mjs','--offline'),calls)
            self.assertNotIn(('node','源文件/test-r8211-browser.mjs','--offline'),calls)
            for command in ['build:local','validate:local','integrate','draw']:
                self.assertNotIn(('npm','run',command),calls)

unittest.main()
