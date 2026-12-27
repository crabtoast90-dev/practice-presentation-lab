# Keeps the one-week spy game's pictures at full quality (lossless WebP) with a catalogue. Needs the PNG masters in hero/spy.   python3 tools/spy/library.py
import json, os
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
A = 'art-library/aurelia/'
W = {'marg-desk': 'Marguerite at her desk, two cups', 'marg-keys': 'Marguerite before the wall of keys, pen in hand', 'marg-low': 'Marguerite, seen closer', 'marg-burned': 'Marguerite on the morning after she is burned',
 'lena': 'Lena at the bar, on her guard', 'lena-pleased': 'Lena, flattered', 'lena-afraid': 'Lena, afraid', 'lena-tempted': 'Lena, tempted', 'lena-suspicious': 'Lena, suspicious, diary held close', 'lena-leaving': 'Lena on the phone, leaving',
 'verrek': 'Anton Verrek, the target', 'verrek-suite': 'Verrek in the lit doorway of his suite', 'verrek-corridor': 'Verrek walking down the corridor', 'verrek-terrace': 'Verrek lighting a cigarette on the terrace', 'after-suite': 'The suite, afterwards', 'after-corridor': 'The corridor, afterwards', 'after-terrace': 'The terrace, afterwards',
 'hotel': 'The Hotel Aurelia at night', 'bar': 'The hotel bar, empty', 'way-floor': 'The top floor', 'way-service': 'The service floor', 'way-basement': 'The basement', 'way-park': 'The car park', 'way-exit': 'The exit to the street', 'cutaway': 'The hotel cut open, five floors', 'plan': 'The service floor from above', 'props': 'The eight locks as objects'}
def one(n):
    im = Image.open(f'hero/spy/{n}.png').convert('RGB'); d = f'{A}{n}.webp'; im.save(d, lossless=True, quality=70, method=3); assert Image.open(d).convert('RGB').tobytes() == im.tobytes(); return n, os.path.getsize(d), im.size
if __name__ == '__main__':
    os.makedirs(A, exist_ok=True)
    with ProcessPoolExecutor(4) as ex: R = list(ex.map(one, W))
    o = ['# The Aurelia Sale: the art', '', 'The people and places drawn for the one-week spy game (`spy.html`, Dec 27, 2026), at the full quality they were drawn in. Mikage\'s own pictures are in [the spies\' library](../spies/README.md). All by GPT Image 2.6; the words are in `tools/spy/prompts.py`. The web copies in the game are smaller, and some have changed colours (`tools/spy/pack.py`).', '', '| Picture | What it shows | Size |', '|---|---|---|'] + [f'| [{n}]({n}.webp) | {W[n]} | {s[0]} x {s[1]} |' for n, _, s in R]
    open(A + 'README.md', 'w').write('\n'.join(o) + '\n'); print(len(R), round(sum(b for _, b, _ in R) / 1e6), 'MB')
