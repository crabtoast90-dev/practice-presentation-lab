# Pictures of the card night: full quality to art-library/registry, web copies to public/registry.   python3 -I tools/registry/pack.py
from PIL import Image, ImageFilter
A, W = 'art-library/', 'public/registry/'
def web(im, out, w, q=80): im = im.convert('RGB'); im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(W + out + '.webp', quality=q, method=6)
for k in ('hollis-pier', 'hollis-hush', 'hollis-breath', 'reyes-crew', 'reyes-coming'):
    im = Image.open(f'hero/registry/{k}.png').convert('RGB'); im.save(f'{A}registry/{k}.webp', lossless=True, method=4); web(im, k, 1600)
S = A + 'spies/'
for out, src in {'sayo-act': 'sayo/moonlit-lunge', 'mikage-act': 'mikage/aiming-close', 'akane-act': 'akane/blade-before-face', 'sayo-who': 'sayo/beam-from-below', 'mikage-who': 'mikage/corridor-walk', 'akane-who': 'akane/hall-draw'}.items(): web(Image.open(S + src + '.webp'), out, 1344 if 'akane' in out else 1600)
# Two places without anybody in them, cut from the backgrounds of the same pictures.
im = Image.open('hero/registry/reyes-crew.png').convert('RGB'); web(im.crop((290, 0, 1290, 640)).filter(ImageFilter.GaussianBlur(3)), 'terminal', 1200, 72)
im = Image.open('hero/registry/hollis-pier.png').convert('RGB'); web(im.crop((0, 0, 1190, 1440)).filter(ImageFilter.GaussianBlur(1.5)), 'yard', 1000, 74)
