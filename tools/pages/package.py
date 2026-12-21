"""Package only approved portfolio files. Run before pushing to the public repo."""
import argparse
import hashlib
from pathlib import Path
import re
import shutil

HERE = Path(__file__).resolve().parent
SOURCE = HERE.parents[1] / 'portfolio-source'
EDITABLE = {'.html', '.css', '.js'}
CHECKS = {
    'private key': r'-----BEGIN [A-Z0-9 ]*PRIVATE KEY-----',
    'token': r'\b(?:gh[pousr]_|github_pat_|sk-|xox[baprs]-|AIza|AKIA|ASIA)[\w-]{16,}',
    'credential': r"""(?i)\b(?:api[_-]?key|password|passwd|secret|access[_-]?token|client[_-]?secret)['"]?\s*[:=]\s*['"][^'"\s]{4,}|\bBearer\s+[\w.-]{15,}|https?://[^/\s]+:[^/\s]+@""",
    'personal path': r'(?i)(?:[a-z]:[/\\]+users[/\\]|/(?:home|Users)/)[\w.-]+',
    'coordinates': r'(?i)(?:latitude|longitude|GPSPosition)\W{1,8}-?\d+\.\d+|(?<![\d.])-?\d{1,2}\.\d{5,},\s*-?\d{1,3}\.\d{5,}(?!\d)',
    'street address': r'(?i)\b\d{1,6} +(?:[a-z]+ +){1,4}(?:street|st|ave|avenue|road|rd|drive|dr|lane|ln|blvd|court|ct)\b',
    'personal contact': r'(?i)@sdsu\.edu|(?<!\d)\(?\d{3}\)?[-. ]\d{3}[-. ]\d{4}(?!\d)',
}


def check_text(name, text):
    for reason, pattern in CHECKS.items():
        if re.search(pattern, text):
            raise ValueError(f'{name}: possible {reason}. Review locally before publishing.')


def approved_files(source):
    manifest = HERE / 'public-files.txt'
    approved = {}
    for line in manifest.read_text().splitlines():
        expected, name = line.split('  ', 1)
        path = Path(name)
        if path.is_absolute() or any(part.startswith('.') for part in path.parts) or name in approved:
            raise ValueError('Invalid public file list')
        approved[name] = expected

    if source.is_symlink() or 'index.html' not in approved:
        raise ValueError('Invalid site root')
    for path in source.rglob('*'):
        if path.is_symlink():
            raise ValueError('Links are forbidden inside the site')
        if path.is_dir() or path == source / '.nojekyll':
            continue
        name = path.relative_to(source).as_posix()
        if not path.is_file() or name not in approved:
            raise ValueError('Unexpected file in portfolio-source. Compare with tools/pages/public-files.txt locally.')
        expected = approved[name]
        if expected == 'text' and path.suffix in EDITABLE:
            check_text(name, path.read_text(encoding='utf-8'))
        elif hashlib.sha256(path.read_bytes()).hexdigest() != expected:
            raise ValueError(f'{name}: asset changed. Review contents and metadata before updating its checksum.')
    for name in approved:
        if not (source / name).is_file():
            raise ValueError(f'Missing approved file: {name}')
    return approved


def package(source, destination):
    files = approved_files(source)
    destination.mkdir()
    for name in files:
        target = destination / name
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(source / name, target)
    # Keep bookmarks from before the homepage rename working.
    shutil.copyfile(destination / 'index.html', destination / 'index3.html')
    print(f'Packaged {len(files)} approved files and the homepage alias.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('destination', type=Path)
    package(SOURCE, parser.parse_args().destination)
