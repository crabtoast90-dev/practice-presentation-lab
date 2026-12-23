# Lays reference pictures out beside three of the original five.   python3 -I tools/zoo/refs.py out.png dog cat ...
import sys
from PIL import Image
names = [('hero/animals/refs/', a) for a in ('cheetah', 'elephant', 'frog', 'eagle')] + [('hero/zoo/refs/', a) for a in sys.argv[2:]]; n = 4; s = 480
W = Image.new('RGB', (s * n, s * -(-len(names) // n)), (120, 140, 90))
for k, (d, a) in enumerate(names): i = Image.open(f'{d}{a}.webp').convert('RGBA').resize((s, s), 0); W.paste(i, (k % n * s, k // n * s), i)
W.save(sys.argv[1])
