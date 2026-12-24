# Paid fal calls for the grid fight's sound effects, three takes each, with a COSTS.md line per call and a hard stop at $4.   python3 tools/grid/sound-gen.py [name...]
import json, os, sys, threading, time, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor
EP, RAW, LEDGER, STOP, BEFORE = 'fal-ai/elevenlabs/sound-effects/v3', 'hero/grid/sound/', 'hero/grid/calls.jsonl', 4.0, 59.36
S = {
    'step': (0.5, "Single heavy armoured boot step on wet stone, metal clink, close, dry"),
    'cleave': (0.9, "Huge great sword heavy swing and crushing hit into metal armour, deep thump, punchy game combat"),
    'fall': (1.8, "Enormous sword slammed down onto stone floor, thunderous impact, stone cracking, water splash tail, epic"),
    'thrust': (0.5, "Fast spear thrust piercing metal armour, sharp stab, punchy game combat, dry"),
    'ram': (0.9, "Heavy bronze shield bash, big metallic bong and thud, body knocked back"),
    'shot': (0.8, "Old flintlock pistol single shot, loud crack with bright ring, short echo over water"),
    'cock': (0.6, "Two flintlock pistol hammers cocked, crisp mechanical clicks, close"),
    'bell': (1.6, "Single harbour bell strike, urgent, bright, with short ring, game reaction cue"),
    'claw': (0.6, "Crab claw scythe slashing metal armour, quick chitin scrape and clank, game combat"),
    'skitter': (0.9, "Large crab legs skittering fast over wet stone, chitin clicks, close"),
    'stomp': (0.6, "Heavy lead diving boot stomp on wet stone, deep and slow, single step"),
    'anchor': (1.1, "Ship anchor swung and smashing into armour, massive iron clang, deep thump"),
    'haul': (1.2, "Heavy iron anchor chain hauled up, creaking, threatening rise, game wind-up"),
    'whoosh': (0.6, "Big weapon swinging through air and missing, deep whoosh, dry"),
    'arrive': (1.4, "Creature bursting out of the sea onto stone, big water splash, dripping"),
    'break': (1.2, "Empty suit of armour collapsing, shell cracking and falling to pieces on stone"),
    'turn': (0.6, "Soft single glass chime, warm, short, game turn start"),
    'pick': (0.5, "Tiny soft wooden click, user interface"),
    'warn': (1.4, "Low distant foghorn, ominous, short"),
    'win': (3.5, "Warm hopeful brass and bells swell, calm sea victory, short game sting, no vocals"),
    'lose': (3.5, "Low mournful cello and a distant foghorn fading, defeat, short game sting, no vocals"),
    'sea': (15.0, "Calm sea at dusk lapping against stone, light wind, a few far gulls, seamless ambience"),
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
            L.insert(k, f"{time.strftime('%Y-%m-%d')} | fal | Grid 3D fight, call {n}: sound {name} take {i} ({EP}) | ${usd:.4f} | this test ${t:.2f} · fal ~${BEFORE + t:.2f}"); open('COSTS.md', 'w').write('\n'.join(L))
        urllib.request.urlretrieve(res['audio']['url'], out); return f'{out} ${usd}'
    except urllib.error.HTTPError as e: return f'{out} FAILED {e.code} {e.read().decode()[:300]}'


names = sys.argv[1:] or list(S)
with ThreadPoolExecutor(5) as ex:
    for r in ex.map(one, [(n, i) for n in names for i in ((1,) if n in ('sea', 'win', 'lose', 'pick', 'turn', 'warn') else (1, 2, 3))]): print(r, flush=True)
print('spent so far', round(spent(), 3))
