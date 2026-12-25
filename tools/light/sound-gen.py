# Paid fal calls for Lightfast's sound effects, three takes each, with a COSTS.md line per call and a hard stop at $2.   python3 tools/light/sound-gen.py [name...]
import json, os, sys, threading, time, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor
EP, RAW, LEDGER, STOP, BEFORE = 'fal-ai/elevenlabs/sound-effects/v3', 'hero/light/sound/', 'hero/light/calls.jsonl', 2.0, 68.02
S = {
    'step': (0.5, "Single light armoured footstep on thick glass, small crystalline clink, close, dry"),
    'cleave': (1.0, "Great sword of glass slashing through iron, bright crystal ring on top of a deep heavy hit, punchy game combat"),
    'fall': (2.2, "Enormous strike of holy light on a glass floor, thunderous deep impact with a cathedral bell and glass ringing out, epic, long tail"),
    'thrust': (0.5, "Fast spear thrust, sharp crystalline stab into iron, punchy game combat, dry"),
    'ram': (0.9, "Heavy glass and bronze shield bash, big resonant bong and thud, body knocked back"),
    'shot': (0.8, "Magical light pistol shot, piercing bright crystal crack with a short shimmering beam tail, punchy"),
    'cock': (0.7, "Magical pistol charging, rising glass harmonic shimmer and one crisp click"),
    'bell': (1.6, "Single small church bell strike, urgent and bright, sudden reaction cue in a game"),
    'claw': (0.6, "Iron blade slashing glass armour, quick scrape and glass crack, game combat"),
    'skitter': (0.9, "Iron spider legs tapping fast over a glass floor, chandelier crystals jingling, close"),
    'stomp': (0.6, "Heavy iron boot stomp on thick glass floor, deep and slow, single step"),
    'anchor': (1.4, "Huge cast iron church bell swung as a hammer and smashing into the ground, massive dark clang with deep thump"),
    'haul': (1.3, "Huge iron bell creaking as it is slowly raised on a chain, dark threatening rising drone, game wind-up"),
    'whoosh': (0.6, "Big blade swinging through air, deep whoosh with a faint glassy shimmer, dry"),
    'arrive': (1.5, "Creature bursting up through a stained glass floor, glass exploding upward, shards raining down"),
    'break': (1.6, "Large stained glass window shattering completely into hundreds of falling pieces, close, dramatic, slow"),
    'turn': (0.7, "Soft single high glass chime, warm, short, game turn start"),
    'pick': (0.5, "Tiny soft glass tick, user interface"),
    'warn': (1.8, "Low distant cathedral bell toll, ominous, dark"),
    'win': (4.5, "Radiant pipe organ and wordless choir chord swelling, bells, victory, short game sting"),
    'lose': (4.0, "Low organ note dying away in an empty cathedral, last candle going out, defeat, short game sting"),
    'sea': (20.0, "Dark ambient bed inside a vast ruined cathedral at night, very low organ drone, distant wordless choir pad, faint wind, seamless loop"),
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
        sub = call('https://queue.fal.run/' + EP, dict(text=text, duration_seconds=secs, loop=name == 'sea', prompt_influence=.45)); t0 = time.time()
        while call(sub['status_url']).get('status') != 'COMPLETED':
            if time.time() - t0 > 600: return out + ' timed out'
            time.sleep(3)
        res = call(sub['response_url'])
        with lock:
            with open(LEDGER, 'a') as f: f.write(json.dumps(dict(out=out, usd=usd, note=name)) + '\n')
            n, t = sum(1 for _ in open(LEDGER)), spent(); L = open('COSTS.md').read().split('\n'); k = max(j for j, l in enumerate(L) if l.startswith('2026-')) + 1
            L.insert(k, f"{time.strftime('%Y-%m-%d')} | fal | Lightfast (grid fight, new look), call {n}: sound {name} take {i} ({EP}) | ${usd:.4f} | this test ${t:.2f} · fal ~${BEFORE + t:.2f}"); open('COSTS.md', 'w').write('\n'.join(L))
        urllib.request.urlretrieve(res['audio']['url'], out); return f'{out} ${usd}'
    except urllib.error.HTTPError as e: return f'{out} FAILED {e.code} {e.read().decode()[:300]}'


names = sys.argv[1:] or list(S)
with ThreadPoolExecutor(5) as ex:
    for r in ex.map(one, [(n, i) for n in names for i in ((1,) if n in ('sea', 'win', 'lose', 'pick', 'turn', 'warn') else (1, 2, 3))]): print(r, flush=True)
print('spent so far', round(spent(), 3))
