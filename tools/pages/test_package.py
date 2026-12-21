"""Exercise the same checks locally and in CI, using synthetic files only."""
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import patch

import package


class PublicationTests(unittest.TestCase):
    def setUp(self):
        tmp = TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        base = Path(tmp.name)
        self.root = base / 'source'
        self.root.mkdir()
        self.output = base / 'site'
        self.home = self.root / 'index.html'
        self.home.write_text('<h1>Portfolio</h1>')
        (base / 'public-files.txt').write_text('text  index.html\n')
        location = patch.object(package, 'HERE', base)
        location.start()
        self.addCleanup(location.stop)

    def blocked(self):
        with self.assertRaises(ValueError):
            package.package(self.root, self.output)
        self.assertFalse(self.output.exists())

    def test_extra_files(self):
        for name in ['.env', 'resume.pdf', 'backup.html', 'config.json', '.gitignore']:
            with self.subTest(name=name):
                extra = self.root / name
                extra.touch()
                self.blocked()
                extra.unlink()

    def test_symlink(self):
        self.home.unlink()
        self.home.symlink_to(package.HERE / 'public-files.txt')
        self.blocked()

    def test_private_text(self):
        for text in ['api_key = "sample-value"', 'ghp_' + 'a' * 30,
                     '12.345678, -123.456789', '123 Example Street', '/home/example/test']:
            with self.subTest(text=text):
                self.home.write_text(text)
                self.blocked()

    def test_changed_media(self):
        with (package.HERE / 'public-files.txt').open('a') as f:
            f.write('0' * 64 + '  photo.jpg\n')
        (self.root / 'photo.jpg').write_bytes(b'unreviewed')
        self.blocked()

    def test_no_repository_files(self):
        (self.root.parent / 'private.txt').touch()
        package.package(self.root, self.output)
        self.assertEqual({p.name for p in self.output.iterdir()}, {'index.html', 'index3.html'})


if __name__ == '__main__':
    unittest.main()
