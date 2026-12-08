"""Rebuild index.html from src/template.html + src/engine.js + assets/."""
import base64, io, json, pathlib
from PIL import Image
root = pathlib.Path(__file__).resolve().parent.parent
b64 = lambda p: base64.b64encode(p.read_bytes()).decode()
def webp(p, h):
    im = Image.open(p); im = im.resize((int(im.width * h / im.height), h), Image.LANCZOS)
    buf = io.BytesIO(); im.save(buf, 'WEBP', quality=88, method=6); return base64.b64encode(buf.getvalue()).decode()
def png(p, h):
    im = Image.open(p); im = im.resize((int(im.width * h / im.height), h), Image.LANCZOS)
    buf = io.BytesIO(); im.save(buf, 'PNG', optimize=True); return base64.b64encode(buf.getvalue()).decode()
imgs = {k: 'data:image/jpeg;base64,' + b64(root / f'assets/render-{k}.jpg') for k in ['living', 'kitchen', 'bedroom', 'bathroom', 'office', 'balcony']}
t = (root / 'src/template.html').read_text()
t = (t.replace('{{HERO}}', b64(root / 'assets/hero.jpg'))
      .replace('{{ENGINE}}', (root / 'src/engine.js').read_text())
      .replace('{{LOGO}}', webp(root / 'assets/logo.png', 128))
      .replace('{{ICON}}', png(root / 'assets/logo-icon.png', 64))
      .replace('{{IMGS}}', json.dumps(imgs)))
(root / 'index.html').write_text(t)
print('index.html written,', len(t), 'bytes')
