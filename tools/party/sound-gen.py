# Paid fal calls for the party fight's sound effects, three takes each, with a COSTS.md line per call and a hard stop at $9.   python3 tools/party/sound-gen.py [name...]
import json, os, sys, threading, time, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor
EP, RAW, LEDGER, STOP, BEFORE = 'fal-ai/elevenlabs/sound-effects/v3', 'hero/party/sound/', 'hero/party/calls.jsonl', 9.0, 52.42
S = {
    'bounce': (0.8, "Loud close-up metal clank, a blade bouncing off a steel shield, short and dull, game sound effect"),
    'armour': (1.0, "Huge sword smashing through plate armour, heavy crunching metal impact, deep thump, dry and punchy"),
    'slash': (0.6, "Fast clean sword slash hitting, sharp whoosh and a meaty cut, punchy game combat hit, dry"),
    'stab': (0.5, "Loud close-up quick knife slash and hit, snappy, punchy video game combat sound"),
    'knives': (0.8, "Three throwing knives flung and thudding into targets one after another, quick"),
    'fire': (0.9, "Small fireball bursting on impact, punchy whoomp with crackle, game magic hit"),
    'meteor': (2.0, "Huge fireball crashing down, enormous explosion with deep sub bass and falling embers, epic game magic"),
    'stun': (1.0, "Heavy shield bash to a helmet, big metallic bong ringing, dazed"),
    'heal': (1.4, "Warm healing magic, rising soft chimes and a gentle glow, hopeful, game spell"),
    'level': (1.4, "Short bright level up jingle, three rising notes with sparkle, triumphant, game"),
    'ready': (1.2, "Power fully charged, rising shimmer into one bright ringing hit, game"),
    'guard': (0.6, "Perfect shield parry, bright crisp metallic ting with a short ring, satisfying"),
    'sting-knight': (3.0, "Heroic orchestral brass fanfare sting, one bold rising phrase with timpani hit, triumphant, no vocals"),
    'sting-rogue': (3.0, "Fast tense orchestral string sting, racing staccato violins into one sharp drum hit, stylish, no vocals"),
    'sting-mage': (3.0, "Majestic orchestral sting, swelling choir and low brass rising into one huge hit, magical, epic"),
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
            L.insert(k, f"{time.strftime('%Y-%m-%d')} | fal | Timed-press party, call {n}: sound {name} take {i} ({EP}) | ${usd:.4f} | this test ${t:.2f} · fal ~${BEFORE + t:.2f}"); open('COSTS.md', 'w').write('\n'.join(L))
        urllib.request.urlretrieve(res['audio']['url'], out); return f'{out} ${usd}'
    except urllib.error.HTTPError as e: return f'{out} FAILED {e.code} {e.read().decode()[:300]}'


names = sys.argv[1:] or list(S)
with ThreadPoolExecutor(5) as ex:
    for r in ex.map(one, [(n, i) for n in names for i in (1, 2, 3)]): print(r, flush=True)
print('spent so far', round(spent(), 3))
