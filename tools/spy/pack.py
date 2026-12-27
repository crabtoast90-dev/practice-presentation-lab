# Web copies of the spy game's pictures: public/spy/*.webp.   python3 -I tools/spy/pack.py
import glob, os, numpy as np
from PIL import Image
O = 'public/spy/'; os.makedirs(O + 'lock', exist_ok=True)
def save(im, n, q=80): im.convert('RGB').save(f'{O}{n}.webp', quality=q, method=6)
for f in glob.glob('art-library/spies/mikage/*.webp'):
    n = os.path.basename(f)[:-5]
    if n: save(Image.open(f).convert('RGB').resize((1760, 990), Image.LANCZOS), 'm-' + n)
for f in glob.glob('hero/spy/*.png'):
    n = os.path.basename(f)[:-4]
    if n.startswith('schema') or n in ('props', 'plan', 'cutaway'): continue
    save(Image.open(f).convert('RGB').resize((1760, 990), Image.LANCZOS), n)
save(Image.open('hero/spy/cutaway.png').convert('RGB').resize((416, 1040), Image.LANCZOS), 'cutaway')
# the floor plan: the model kept the diagram's orange doors and purple carpet; both become quiet wood and wine
a = np.asarray(Image.open('hero/spy/plan.png').convert('RGB').resize((1820, 1170), Image.LANCZOS)).astype(float); hsv = np.asarray(Image.fromarray(a.astype('uint8')).convert('HSV')).astype(float); hue, sat, val = hsv[..., 0], hsv[..., 1], hsv[..., 2]; K = 130
for y, r in enumerate(['##############', '#S..#...#..CO#', '#...D...D...O#', '#..C#...#....#', '##D###D###D###', '#............#', '#.C..CC..C.C.#', '#............#', '####X#########']):
    for x, c in enumerate(r):
        if c not in 'DX': continue
        m = np.zeros(hue.shape, bool); m[max(0, y * K - 8):y * K + K + 8, max(0, x * K - 8):x * K + K + 8] = True; m &= (sat > 90) & (((hue > 8) & (hue < 32)) if c == 'D' else ((hue > 180) & (hue < 235)))
        l = (val / 255)[..., None]; yy, xx = np.mgrid[0:a.shape[0], 0:a.shape[1]]; plank = (1 + .07 * np.sin((xx if r[max(0, x - 1)] == '#' else yy) / 5.2))[..., None]
        a = np.where(m[..., None], (l * np.array([92, 74, 60]) * plank if c == 'D' else l * np.array([190, 70, 84])), a)
Image.fromarray(np.clip(a, 0, 255).astype('uint8')).save(O + 'plan.webp', quality=84, method=6)
p = Image.open('hero/spy/props.png').convert('RGB'); w, h = p.size
for i, n in enumerate(['plan', 'rota', 'file', 'debts', 'evening', 'rifle', 'carpark', 'car']):
    x, y = i % 4 * w // 4, i // 4 * h // 2; save(p.crop((x, y, x + w // 4, y + h // 2)).resize((320, 320), Image.LANCZOS), 'lock/' + n, 82)
print(sum(os.path.getsize(f) for f in glob.glob(O + '**/*.webp', recursive=True)) // 1024, 'KB')
