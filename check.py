"""Check the static deliverable for broken local references and duplicate ids."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote
import re

root = Path(__file__).parent / 'dist'
errors = []
class Check(HTMLParser):
    def __init__(self, path):
        super().__init__(); self.path = path; self.ids = set(); self.anchors = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if 'id' in attrs:
            if attrs['id'] in self.ids: errors.append(f'{self.path}: duplicate id {attrs["id"]}')
            self.ids.add(attrs['id'])
        for attr in ('src', 'href', 'srcset', 'data-src', 'data-srcset', 'data-motion-src'):
            value = attrs.get(attr, '')
            if value.startswith('#'): self.anchors.append(value[1:]); continue
            if not value or value.startswith(('https:', 'http:', 'data:', 'mailto:')): continue
            target = self.path.parent / unquote(value.split('#')[0].split('?')[0])
            if not target.is_file(): errors.append(f'{self.path}: missing {value}')
for page in root.rglob('*.html'):
    check = Check(page); check.feed(page.read_text())
    for anchor in check.anchors:
        if anchor not in check.ids: errors.append(f'{page}: missing anchor #{anchor}')
for css in root.rglob('*.css'):
    for groups in re.findall(r'''url\((?:'([^']*)'|"([^"]*)"|([^)]*))\)''', css.read_text()):
        reference = next((value for value in groups if value), '')
        if not reference.startswith('data:') and not (css.parent / reference).is_file():
            errors.append(f'{css}: missing {reference}')
if errors: raise SystemExit('\n'.join(errors))
print('PASS: all local HTML/CSS asset references and anchors resolve; no duplicate HTML ids.')
