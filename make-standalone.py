"""Build a portable mobile-art edition. Use split source for progressive loading."""
from pathlib import Path
import base64, mimetypes, re, json
root=Path(__file__).parent/'dist'
def data_url(path):
    path=root/path
    return 'data:'+(mimetypes.guess_type(path.name)[0] or 'application/octet-stream')+';base64,'+base64.b64encode(path.read_bytes()).decode()
def mobile_path(path):
    candidate=path.replace('.webp','-mobile.webp')
    return candidate if (root/candidate).is_file() else path
html=(root/'index.html').read_text()
# Strip split-release cache keys before inlining canonical sources.
html=re.sub(r'(\.(?:js|css))\?v=[^\"]+', r'\1', html)
# Bundle each illustration once. Alias desktop requests to phone-resolution art in the portable edition.
paths=set(re.findall(r'data-(?:src(?:set)?|motion-src)="(assets/[^"]+)"',html))
aliases={path:mobile_path(path) for path in sorted(paths)}
files={path:data_url(path) for path in sorted(set(aliases.values()))}
registry='<script>(()=>{const files='+json.dumps(files,separators=(',',':'))+';const aliases='+json.dumps(aliases,separators=(',',':'))+';window.BharatAssets=Object.fromEntries(Object.entries(aliases).map(([key,value])=>[key,files[value]]));})();</script>'
html=re.sub(r'<link rel="preload"[^>]+>','',html)
def inline_css(css):
    # These raster backgrounds are superseded by responsive <picture> elements.
    css=re.sub(r'''background-image:url\(['"]?assets/[^)]+\)''','background-image:none',css)
    def replace(match):
        path=next((x for x in match.groups() if x),'')
        return match[0] if path.startswith('data:') else 'url("'+data_url(path)+'")'
    return re.sub(r'''url\((?:'([^']*)'|"([^"]*)"|([^)]*))\)''',replace,css)
for name in ['styles.css','mobile.css','cinema.css','stagecraft.css','scene-camera.css','landscape.css','comfort.css','reading.css']:
    html=html.replace(f'<link rel="stylesheet" href="{name}">','<style>'+inline_css((root/name).read_text())+'</style>')
for name in ['vendor/gsap.min.js','timeline.js','stagecraft.js','scene-camera.js','cinema.js','language.js','story.js']: html=html.replace(f'<script src="{name}" defer></script>','')
html=re.sub(r'(?<=\s)(src|srcset)="(assets/[^"]+)"',lambda m:m[1]+'="'+data_url(mobile_path(m[2]))+'"',html)
html=html.replace('href="assets/sun.svg"','href="'+data_url('assets/sun.svg')+'"')
html=re.sub(r' style="--fallback-art:url\(assets/[^)]+\)"','',html)
html=html.replace('</head>',registry+'</head>')
html=html.replace('</body>',''.join('<script>'+(root/name).read_text()+'</script>' for name in ['vendor/gsap.min.js','timeline.js','stagecraft.js','scene-camera.js','cinema.js','language.js','story.js'])+'</body>')
licences='\n\n'.join((root/'assets'/name).read_text() for name in ['OFL-cormorant.txt','OFL-dmsans.txt','OFL-archivo.txt','OFL-caveat.txt'])
html+='\n<!-- Font licences:\n'+licences.replace('--','—')+'\n-->\n'
(root/'Bharat.html').write_text(html)
print(f'Portable edition: {len(html.encode())/1024/1024:.2f} MiB; each deferred artwork stored once. Split index.html remains preferred for hosting.')
