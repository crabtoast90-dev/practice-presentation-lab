# Paid fal calls for the act's sound effects, three takes each, with a COSTS.md line per call and a hard stop at $9.   python3 tools/act/sound-gen.py [name...]
import json, os, sys, threading, time, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor
EP, RAW, LEDGER, STOP, BEFORE = 'fal-ai/elevenlabs/sound-effects/v3', 'hero/act/sound/', 'hero/act/calls.jsonl', 9.0, 59.36
S = {
    'wind-knight': (0.7, "Heavy broadsword swung hard through air, one deep whoosh that swells and rises to a peak, no impact, dry"),
    'wind-rogue': (0.5, "Small dagger swished fast through air, one sharp rising swish, no impact, dry, close-up"),
    'wind-mage': (1.0, "Magic fire gathering, a flame swelling and rising in pitch to a peak, no explosion, dry"),
    'wind-foe': (0.7, "Dark menacing weapon whoosh swelling to a peak, low growl under it, no impact, dry"),
    'counter': (0.8, "Sword parry ting then instantly a vicious counter slash hit, crisp and punchy, game combat"),
    'crit': (0.7, "Critical hit, bright glassy crack over a heavy blade impact, punchy video game"),
    'break': (0.9, "Armour plate cracking and bursting apart, metal shards, punchy game sound"),
    'spend': (0.8, "Inner power released, short warm surge with a low thump, game ability start"),
    'gain': (0.5, "Tiny bright crystal ping, one soft note, game resource gained"),
    'coin': (0.7, "A handful of gold coins dropped into a purse, short, close-up"),
    'chest': (1.4, "Old wooden treasure chest creaks open with a soft magical shimmer, game"),
    'relic': (1.6, "Ancient relic discovered, mysterious bell chord with a warm low hum, short game jingle"),
    'camp': (2.5, "Campfire crackling gently at night, close, calm, no music"),
    'step': (0.6, "Boots walking three steps on a dirt road, short, dry"),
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
            L.insert(k, f"{time.strftime('%Y-%m-%d')} | fal | Timed-press act, call {n}: sound {name} take {i} ({EP}) | ${usd:.4f} | this test ${t:.2f} · fal ~${BEFORE + t:.2f}"); open('COSTS.md', 'w').write('\n'.join(L))
        urllib.request.urlretrieve(res['audio']['url'], out); return f'{out} ${usd}'
    except urllib.error.HTTPError as e: return f'{out} FAILED {e.code} {e.read().decode()[:300]}'


names = sys.argv[1:] or list(S)
with ThreadPoolExecutor(5) as ex:
    for r in ex.map(one, [(n, i) for n in names for i in (1, 2, 3)]): print(r, flush=True)
print('spent so far', round(spent(), 3))
