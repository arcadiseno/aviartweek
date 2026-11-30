"""Build the public (Vercel) version of the site.
usage: python3 export_public.py SRC_DIR OUT_DIR [saved.json] [media_dir]
- saved.json: the document saved by the editor ({"json": "..."}), optional
- media_dir: folder with downloaded assets named <asset-id>.<ext>; /_blob/<id> urls are rewritten to media/<file>
"""
import json, os, re, shutil, sys
src, out = sys.argv[1], sys.argv[2]
saved = sys.argv[3] if len(sys.argv) > 3 else None
media = sys.argv[4] if len(sys.argv) > 4 else None
os.makedirs(out, exist_ok=True)
for keep in ('.git', 'README.md'):
    pass
for name in os.listdir(out):
    if name in ('.git', 'README.md', 'tools', '.vercelignore'): continue
    p = os.path.join(out, name); shutil.rmtree(p) if os.path.isdir(p) else os.remove(p)
html = open(os.path.join(src, 'index.html'), encoding='utf-8').read()
html = html.replace('<script src="admin.js"></script>\n', '')
html = html.replace('<link rel="artifact-thumbnail" href="thumb.jpg">',
  '<meta property="og:title" content="AVIART WEEK 2027">\n<meta property="og:description" content="Cinco días, cinco experiencias, una identidad.">\n<meta property="og:image" content="thumb.jpg">\n<meta name="twitter:card" content="summary_large_image">')
html = html.replace('<script src="content.js"></script>', '<script src="content.js"></script>\n<script src="published.js"></script>')
open(os.path.join(out, 'index.html'), 'w', encoding='utf-8').write(html)
for f in ('content.js', 'thumb.jpg'): shutil.copy(os.path.join(src, f), out)
shutil.copytree(os.path.join(src, 'assets'), os.path.join(out, 'assets'))
data = {}
if saved and os.path.exists(saved):
    doc = json.load(open(saved, encoding='utf-8'))
    data = json.loads(doc.get('json', '{}')) if 'json' in doc else doc
files = {}
if media and os.path.isdir(media):
    os.makedirs(os.path.join(out, 'media'), exist_ok=True)
    for fn in os.listdir(media):
        shutil.copy(os.path.join(media, fn), os.path.join(out, 'media', fn)); files[os.path.splitext(fn)[0]] = fn
txt = json.dumps(data, ensure_ascii=False, indent=1)
def sub(m):
    i = m.group(1); return 'media/' + files[i] if i in files else m.group(0)
txt = re.sub(r'/_blob/([A-Za-z0-9_\-]+)', sub, txt).replace('<', '\\u003c')
missing = sorted(set(re.findall(r'/_blob/([A-Za-z0-9_\-]+)', txt)))
open(os.path.join(out, 'published.js'), 'w', encoding='utf-8').write(
  '/* Contenido publicado desde el editor de AVIART (generado automáticamente, no editar a mano) */\nwindow.AVIART_PUBLISHED = ' + txt + ';\n')
print('ok; missing assets:', missing)
