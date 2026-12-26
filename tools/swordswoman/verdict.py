"""Keeps what a fresh reviewer wrote, word for word.   python3 -I verdict.py out.md "title" transcript.output ["title" file ...]"""
import json, sys
out = sys.argv[1]; parts = []
for title, f in zip(sys.argv[2::2], sys.argv[3::2]):
    best = ''
    for l in open(f):
        try: m = json.loads(l)
        except ValueError: continue
        c = m.get('message', {}).get('content')
        if m.get('type') != 'assistant' or not isinstance(c, list): continue
        for x in c:
            t = x.get('text', '') if x.get('type') == 'text' else max([v for v in x.get('input', {}).values() if isinstance(v, str)] or [''], key=len) if 'andback' in x.get('name', '') else ''
            if 'looks wrong' in t.lower(): best = max(best, t, key=len)
    parts.append(f'# {title}\n\n{best}\n'); print(title, len(best))
open(out, 'w').write('The words of reviewers who saw only unlabelled stills, unedited.\n\n' + '\n'.join(parts))
