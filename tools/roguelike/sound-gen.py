# Paid fal calls for the roguelike's sound effects, three takes each, with a COSTS.md line per call and a hard stop at $9.   python3 tools/roguelike/sound-gen.py [name...]
import json, os, sys, threading, time, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor
EP, RAW, LEDGER, STOP, BEFORE = 'fal-ai/elevenlabs/sound-effects/v3', 'hero/roguelike/sound/', 'hero/act/calls.jsonl', 9.0, 59.19
S = {
    'wind-hunter': (0.9, "Longbow being drawn slowly, wood creaking and string tightening, rising tension to a peak, no release, dry"),
    'wind-paladin': (0.8, "Huge warhammer swung through air, heavy low whoosh swelling to a peak, chain rattle, no impact, dry"),
    'wind-priest': (0.9, "Holy light gathering, soft choir-like shimmer rising in pitch to a peak, no impact, dry"),
    'bow': (0.5, "Bowstring release twang and arrow whip, very short and snappy, close-up"),
    'arrow': (0.5, "Arrow hitting a body in leather armour, punchy thud, short game combat sound"),
    'hammer': (0.8, "Massive warhammer slams into armour, deep metal boom, short, punchy game combat"),
    'light': (0.7, "Holy light strike, bright bell-like blast, short, punchy game spell hit"),
    'ice': (0.9, "Ice spikes burst and freeze an enemy, glassy crack, short game spell"),
    'smoke': (0.7, "Smoke bomb poof with a quick cloth swish, short game sound"),
    'bolt': (1.0, "Short lightning strike crack, punchy, game spell"),
    'drink': (0.8, "Cork pops from a small glass bottle and a quick gulp, short game item sound"),
    'rage': (1.8, "Boss enemy roars as it transforms, deep and menacing, swelling dark energy, game"),
    'charge': (0.8, "Shield storing power, low metallic hum rising, short game sound"),
    'sting-hunter': (2.4, "Final huge arrow impact with a ghostly wolf howl and deep boom, epic video game finisher hit"),
    'sting-paladin': (2.4, "Gigantic burning hammer slams the ground, earth-shaking boom with fire, epic video game finisher hit"),
    'sting-priest': (2.4, "A pillar of holy light crashes down, radiant choir burst and deep boom, epic video game finisher hit"),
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
            with open(LEDGER, 'a') as f: f.write(json.dumps(dict(out=out, usd=usd, note=name)) + '\n')
            n, t = sum(1 for _ in open(LEDGER)), spent(); L = open('COSTS.md').read().split('\n'); k = max(j for j, l in enumerate(L) if l.startswith('2026-')) + 1
            L.insert(k, f"{time.strftime('%Y-%m-%d')} | fal | Timed-press roguelike, call {n}: sound {name} take {i} ({EP}) | ${usd:.4f} | this test ${t:.2f} · fal ~${BEFORE + t:.2f}"); open('COSTS.md', 'w').write('\n'.join(L))
        urllib.request.urlretrieve(res['audio']['url'], out); return f'{out} ${usd}'
    except urllib.error.HTTPError as e: return f'{out} FAILED {e.code} {e.read().decode()[:300]}'


names = sys.argv[1:] or list(S)
with ThreadPoolExecutor(5) as ex:
    for r in ex.map(one, [(n, i) for n in names for i in (1, 2, 3)]): print(r, flush=True)
print('spent so far', round(spent(), 3))
