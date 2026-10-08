"""Test integrity restoration, edit protection, and scope boundaries using tiny fixtures."""
from pathlib import Path
import contextlib, hashlib, io, json, tempfile, unittest
from unittest.mock import patch
import assets

class WorkflowTests(unittest.TestCase):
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

unittest.main()
