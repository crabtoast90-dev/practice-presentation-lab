"""Changes single values of named poses.   edit.py move key ch=v ch=v / key ch=v ..."""
import re, sys
p = 'src/swordswoman/moves.js'; s = open(p).read(); mv = sys.argv[1]; a = s.index(f'const {mv} = '); b = s.index('\n};', a); t = s[a:b]
for part in ' '.join(sys.argv[2:]).split('/'):
    k, *ch = part.split(); m = re.search(r"\{ at: '" + k + r"'[^\n]*\},", t); l = m.group(0); o = l
    for c in ch: n, v = c.split('='); l = re.sub(rf'\b{n}: -?[\d.]+', f'{n}: {v}', l) if re.search(rf'\b{n}: ', l) else l.replace(' },', f', {n}: {v} }},')
    t = t.replace(o, l)
s = s[:a] + t + s[b:]; open(p, 'w').write(s)
