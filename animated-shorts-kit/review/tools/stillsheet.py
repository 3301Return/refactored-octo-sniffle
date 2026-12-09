# contact sheet from a folder of fNNNN.png stills: labelled with frame, seconds and beat. usage: stillsheet.py <dir> <out.jpg> <title> [cols]
import sys, os, re, json
from PIL import Image, ImageDraw, ImageFont
d, out, title = sys.argv[1], sys.argv[2], sys.argv[3]; cols = int(sys.argv[4]) if len(sys.argv) > 4 else 6
beats = json.loads(os.environ.get('BEATS', '{}'))
fs = sorted(f for f in os.listdir(d) if re.match(r'f\d+\.png$', f))
W = 270; H = 480; pad = 8; lab = 26
rows = (len(fs) + cols - 1) // cols
sheet = Image.new('RGB', (cols * (W + pad) + pad, rows * (H + lab + pad) + pad + 40), '#1d1a22')
g = ImageDraw.Draw(sheet)
try: font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 18); tf = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 24)
except Exception: font = tf = ImageFont.load_default()
g.text((pad, 8), title, fill='#f2e3c0', font=tf)
bs = sorted(beats.items(), key=lambda kv: kv[1])
for i, f in enumerate(fs):
    n = int(f[1:5]); t = n / 30; b = [k for k, v in bs if v <= t + 1e-6]; b = b[-1] if b else ''
    im = Image.open(os.path.join(d, f)).convert('RGB').resize((W, H))
    x = pad + (i % cols) * (W + pad); y = 40 + pad + (i // cols) * (H + lab + pad)
    sheet.paste(im, (x, y + lab)); g.text((x + 2, y + 3), f'f{n}  {t:.1f}s  {b}', fill='#f2e3c0', font=font)
sheet.save(out, quality=88); print(out, sheet.size)
