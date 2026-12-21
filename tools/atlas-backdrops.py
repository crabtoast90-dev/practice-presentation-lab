# Save the finalist backdrops for the arena under neutral names, set 1 / set 2 picked at random once.
#   python3 tools/atlas-backdrops.py   -> public/backdrops/{1a,1b,2a,2b}-ground.webp; the key goes to hero/atlas/blind-key.txt (base64, so it can't be read at a glance)
import base64, hashlib, json, os, secrets
from PIL import Image
K = 'hero/atlas/blind-key.txt'
if not os.path.exists(K):
    m = ['x', 'y']; m = m if secrets.randbelow(2) else m[::-1]
    key = json.dumps({'set1': m[0], 'set2': m[1], 'x': 'Atlas', 'y': 'Nano Banana 3 Edit (control)', 'salt': secrets.token_hex(8)})
    open(K, 'w').write(base64.b64encode(key.encode()).decode() + '\nsha256 ' + hashlib.sha256(key.encode()).hexdigest() + '\n')
key = json.loads(base64.b64decode(open(K).read().split()[0]))
for s in '12':
    for v, l in (('1', 'a'), ('2', 'b')):
        im = Image.open(f'hero/atlas/a/finalists/{key["set" + s]}{v}.jpg').resize((1920, 1080), Image.LANCZOS)
        im.save(f'public/backdrops/{s}{l}-ground.webp', quality=84)
