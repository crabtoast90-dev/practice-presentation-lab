"""Strike listening test: full-length songs from Lyria 3.5 on fal ($0.10 each). usage: strike-lyria.py <prompts.json> <out-dir> <name> [name ...]"""
import json, os, sys, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor
P, out, names = json.load(open(sys.argv[1])), sys.argv[2], sys.argv[3:]
auth = {'Authorization': f'Key {os.environ["FAL_KEY"]}'} if os.environ.get('FAL_KEY') else {}
def go(n):
    req = urllib.request.Request('https://fal.run/google/lyria-3.5', data=json.dumps({'prompt': P[n]}).encode(), headers={'Content-Type': 'application/json', **auth})
    try: r = json.load(urllib.request.urlopen(req, timeout=400))
    except urllib.error.HTTPError as e: return f'{n} failed {e.code} {e.read().decode()[:300]}'
    urllib.request.urlretrieve(r['audio']['url'], f'{out}/{n}.mp3'); return f'{n} saved'
with ThreadPoolExecutor(4) as ex: print(*ex.map(go, names), sep='\n')
