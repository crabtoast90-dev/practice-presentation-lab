# Paid fal calls for the orbit toy's sound effects, three takes each, with a COSTS.md line per call and a hard stop at $4.   python3 tools/orbit/sound-gen.py [name...]
import json, os, sys, threading, time, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor
EP, RAW, LEDGER, STOP, BEFORE = 'fal-ai/elevenlabs/sound-effects/v3', 'hero/orbit/sound/', 'hero/orbit/calls.jsonl', 4.0, 52.27
S = {
    'beam': (1.4, "Searing continuous jet of fire crossing space, hot roaring laser burn, sharp start, sizzling end, cinematic sci-fi weapon"),
    'forge': (1.2, "Molten metal bolt fired from a huge forge, one anvil clang with a glowing electric whoosh, punchy sci-fi weapon"),
    'cannon': (1.8, "Colossal space cannon firing one massive shell, deep heavy thump with sub bass and a rolling metallic boom, cinematic"),
    'pulse': (1.8, "Wide energy shockwave spreading outward, low electric whoomp then a shimmering purple hum passing by, sci-fi"),
    'shield': (1.3, "Ice shield forming, quick crystalline freezing crackle rising into a clean glassy ring, protective, sci-fi"),
    'repair': (1.4, "Gentle healing sound, warm bubbling water and rising soft chimes, construction clicks, hopeful sci-fi"),
    'hit': (0.8, "Small explosion of a building seen from orbit, short dull crunch with a puff of debris, muffled"),
    'bighit': (1.8, "Enormous explosion on a planet surface, crushing impact, deep sub bass and falling debris, cinematic"),
    'block': (1.2, "Heavy projectile stopped dead by a thick ice wall, hard glassy impact, ice cracking, ringing"),
    'dark': (3.0, "A whole planet losing power, deep descending electrical shutdown, city lights dying one after another, final hollow boom, ominous"),
    'win': (3.2, "Short triumphant space victory swell, warm brass and bright bells, one phrase, no vocals"),
    'lose': (3.2, "Short sombre defeat swell, low strings sinking and one distant bell, no vocals"),
    'start': (2.0, "Two star systems drawing close, rising low rumble into one deep drum hit, cinematic, tense"),
}
lock = threading.Lock(); os.makedirs(RAW, exist_ok=True)


def call(url, body=None):
    req = urllib.request.Request(url, data=json.dumps(body).encode() if body else None, headers={'Content-Type': 'application/json'}, method='POST' if body else 'GET')
    with urllib.request.urlopen(req, timeout=300) as r: return json.load(r)


def spent(): return sum(json.loads(l)['usd'] for l in open(LEDGER)) if os.path.exists(LEDGER) else 0


def one(job):
    name, i = job; secs, text = S[name]; out = f'{RAW}{name}_{i}.mp3'; usd = round(secs * .002, 4)
    if os.path.exists(out): return out + ' already there'
    with lock:
        if spent() + usd * 40 > STOP: return out + ' NOT SENT: budget'
    try:
        sub = call('https://queue.fal.run/' + EP, dict(text=text, duration_seconds=secs, loop=False, prompt_influence=.45)); t0 = time.time()
        while call(sub['status_url']).get('status') != 'COMPLETED':
            if time.time() - t0 > 600: return out + ' timed out'
            time.sleep(3)
        res = call(sub['response_url'])
        with lock:
            with open(LEDGER, 'a') as f: f.write(json.dumps(dict(out=out, usd=usd)) + '\n')
            n, t = sum(1 for _ in open(LEDGER)), spent(); L = open('COSTS.md').read().split('\n'); k = max(j for j, l in enumerate(L) if l.startswith('2026-')) + 1
            L.insert(k, f"{time.strftime('%Y-%m-%d')} | fal | Orbit combat toy, call {n}: sound {name} take {i} ({EP}) | ${usd:.4f} | this test ${t:.2f} · fal ~${BEFORE + t:.2f}"); open('COSTS.md', 'w').write('\n'.join(L))
        urllib.request.urlretrieve(res['audio']['url'], out); return f'{out} ${usd}'
    except urllib.error.HTTPError as e: return f'{out} FAILED {e.code} {e.read().decode()[:300]}'


names = sys.argv[1:] or list(S)
with ThreadPoolExecutor(5) as ex:
    for r in ex.map(one, [(n, i) for n in names for i in (1, 2, 3)]): print(r, flush=True)
print('spent so far', round(spent(), 3))
