# Freezes the game's look for the reveal test: src/planets/style.css and src/galaxy4/style.css as they are today, in the typefaces Brian chose (Newsreader with Source Sans 3, set 2 of type-look.html). Run once; the test page never reads the game's own sheets.
import re
out = ["/* Frozen by tools/reveal-look/freeze.py on 2026-12-31: the game's own look, in the typefaces of Nature film. Not edited by hand. */",
 "@font-face { font-family: Newsreader; src: url(/type-look/fonts/newsreader.woff2) format('woff2'); font-weight: 200 800; size-adjust: 110%; font-display: block; }",
 "@font-face { font-family: 'Source Sans 3'; src: url(/type-look/fonts/sourcesans.woff2) format('woff2'); font-weight: 200 900; size-adjust: 107%; font-display: block; }"]
keep = re.compile(r'#reveal|#film|#vids|#under|#shade|#flash|#signal|#title|#type|#stamp|#hint|#onward|#skip|#plate|#after|\.chip|\.ji|\.kw|\.n\b|bdi|\.fx|\.diff|\.does|\.acts|\.guards|\.warn|\.good|\.up|\.down|\.soft|\.note|\.hm|\.hr|\.on1|\.sr|\.nw|\.whyp|\.rule|\.tt|\.what|\.cmp|\.pow|\.hlp|\.lore|^:root|^\*|html|body|button|^h1|^h2|^h3|^p\b|\[hidden\]|:focus|#cv|#ui|\.star|\.big')
def rules(s):
    i, n = 0, len(s)
    while i < n:
        j = s.find('{', i)
        if j < 0: return
        d, k = 1, j + 1
        while d and k < n: d += (s[k] == '{') - (s[k] == '}'); k += 1
        yield s[i:j].strip(), s[j + 1:k - 1].strip(); i = k
def take(s):
    r = []
    for a, b in rules(s):
        if a.startswith('@media'): t = take(b); r += [f'{a} {{\n' + '\n'.join(t) + '\n}'] if t else []
        elif a.startswith('@'): r.append(f'{a} {{ {b} }}')
        elif keep.search(a): r.append(f'{a} {{ {b} }}')
    return r
for f in ('src/planets/style.css', 'src/galaxy4/style.css'): s = re.sub(r'/\*.*?\*/', '', open(f).read(), flags=re.S); s = re.sub(r'@import[^;]+;(?=\s)', '', re.sub(r"@import url\('[^']*'\);", '', s)); out += [f'/* {f} */'] + take(s)
s = '\n'.join(out)
s = re.sub(r'font: 400 ([^;{}]*?)Marcellus, Georgia, serif', r'font: 500 \1Newsreader, Georgia, serif', s)
s = re.sub(r'font-family: Marcellus, Georgia, serif; font-weight: 400', 'font-family: Newsreader, Georgia, serif; font-weight: 500', s)
assert 'Marcellus' not in s, re.findall(r'.{60}Marcellus.{20}', s)
s = s.replace('Figtree', "'Source Sans 3'") + "\n* { font-variant-numeric: tabular-nums; } h1, h2, h3, #type, #stamp b, #onward b, #plate header i { letter-spacing: -.012em; } :root { --heavy: 600; }\n"
open('src/reveal-look/today.css', 'w').write(s); print(len(s))
