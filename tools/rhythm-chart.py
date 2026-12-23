"""Rhythm fight: write the note chart from what the song really plays. Free, runs here.  python3 tools/rhythm-chart.py [one|two|three]
Every eighth of every bar is measured: how hard a sound starts there (low, middle and high, each against its own section) and which melody note is loudest.
A bar's note count comes from data.js; its places are the strongest measured starts. Lanes follow the tune: up the scale is to the right, down is to the left."""
import json, os, subprocess, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from scipy.signal import butter, sosfiltfilt
from audiolib import load, SR
WHO = sys.argv[1] if len(sys.argv) > 1 else 'one'
D = json.loads(subprocess.run(['node', '--input-type=module', '-e', "import('./src/rhythm/data.js').then(m=>console.log(JSON.stringify(m.FIGHTS)))"], capture_output=True, text=True, check=True).stdout)[WHO]
S, C = D['song'], D['chart']; A = S['fromBar']; BAR = D['barMs'] / 1000; STEPS = 16 if C.get('sixteenths') else 8; E8 = BAR / STEPS; HALF = STEPS // 8; y = load(S['raw'], SR, True).astype(np.float64); at = lambda bar: S['firstBeat'] + bar * BAR
NOTE = BAR / 8 * .95; H = 64; fr = SR / H; flux = []
for lo, hi in ((35, 150), (200, 2000), (2500, 9000)):
    z = sosfiltfilt(butter(3, (lo, hi), 'band', fs=SR, output='sos'), y); e = np.convolve(np.abs(z), np.ones(256) / 256, 'same')[::H]; d = np.maximum(0, e[int(.012 * fr):] - e[:-int(.012 * fr)]); flux.append(np.concatenate([np.zeros(int(.006 * fr)), d]))
def attack(sec):  # strength of the sound that starts here, each band against the loudest starts around it
    out = []
    for d in flux:
        c = int(sec * fr); w = int(.03 * fr); near = d[max(0, c - int(3.2 * fr)):c + int(3.2 * fr)]; out.append(d[max(0, c - w):c + w].max() / (np.percentile(near, 99) + 1e-9))
    return min(1.5, .35 * out[0] + .35 * out[1] + .3 * out[2])
def pitch(sec):   # loudest note of the tune in this eighth, C4 to B6
    s = y[int(sec * SR):int((sec + NOTE) * SR)] * np.hanning(int((sec + NOTE) * SR) - int(sec * SR)); P = np.abs(np.fft.rfft(s, 1 << 16)); f = np.fft.rfftfreq(1 << 16, 1 / SR); v = []
    for m in range(60, 96): f0 = 440 * 2 ** ((m - 69) / 12); v.append(P[(f > f0 * .975) & (f < f0 * 1.025)].max())
    return 60 + int(np.argmax(v))
notes = []; rng = np.random.default_rng(5); last = [-9999] * 4; prev = (1, 72)
def lane_for(t, m, avoid=()):
    global prev
    free = [l for l in range(4) if t - last[l] >= C['sameLaneMs'] and l not in avoid]
    if not free: return None
    l0, m0 = prev; step = 0 if m == m0 else (1 if m > m0 else -1) * (1 if abs(m - m0) < 5 else 2); want = l0 + step
    if want > 3 or want < 0: want = l0 - step
    busy = [sum(1 for n in notes[-12:] if n['lane'] == l) for l in range(4)]
    return min(free, key=lambda l: abs(l - want) + .28 * busy[l] + .01 * rng.random())
Q = STEPS // 4   # steps in a beat. Song two may also use sixteenths: the odd steps, on Hard only, at most three notes in a row that close
odd = lambda k: STEPS == 16 and k % 2 == 1
def crowded(ks): ks = set(ks); return any(all(j in ks for j in range(k, k + 4)) for k in ks) or sum(odd(k) for k in ks) > (3 if len(ks) > 7 else 2)
def choose(score, n):
    if STEPS == 8: return sorted(sorted(score, key=lambda k: -score[k])[:min(n, len(score))])
    ks = []
    for k in sorted(score, key=lambda k: -score[k]):
        if len(ks) < n and not crowded(ks + [k]): ks.append(k)
    return sorted(ks)
for s, st in enumerate(S['stages']):
    for bar in range(int(np.floor(st['from'])), st['drop']):
        build = bar >= st['build']; n = C['build'][s][bar - st['build']] if build else C['groove'][s]; n = int(np.floor(n + (.5 if (bar - int(st['from'])) % 2 else 0)))
        a = [attack(at(bar) + k * E8) for k in range(STEPS)]; ok = [k for k in range(STEPS) if (st['drop'] - bar) * 4 - k / Q >= C['lastBeforeDrop'] and bar + k / STEPS >= st['from']]
        if bar < st['from']: n = round(n * (bar + 1 - st['from']))
        score = {k: a[k] + (.35 if k % Q == 0 else 0) + (.15 if k % (2 * Q) == 0 else 0) - (.3 if odd(k) else 0) for k in ok}; ks = choose(score, n); extra = max(0, n - len(ks))
        two = sorted([k for k in ks if k % Q == 0], key=lambda k: -a[k])[:extra]
        if not build and (bar - int(st['from'])) % 4 == 3 and s and ks: two = [ks[-1] if not odd(ks[-1]) else [k for k in ks if not odd(k)][-1]]          # a pair closes each four-bar phrase
        rank = sorted(ks, key=lambda k: -(a[k] + (.6 if k % Q == 0 else 0) - (9 if odd(k) else 0))); total = len(ks) + len(two); lv = lambda i, k: 2 if odd(k) else 0 if i < round(total * C['levels'][0]) else 1 if i < round(total * C['levels'][1]) else 2   # which difficulties play it: the strongest notes stay, pairs go first
        for k in ks:
            t = round((bar - A) * BAR * 1000 + k * E8 * 1000); m = pitch(at(bar) + k * E8); l = lane_for(t, m)
            if l is None: continue
            notes.append({'t': t, 'lane': l, 'stage': s, 'build': build, 'v': lv(rank.index(k), k), 'a': round(float(a[k]), 2)}); last[l] = t; prev = (l, m)
            if k in two:
                l2 = lane_for(t, m + 7, (l, l + 1 if l in (0, 2) else l - 1)); l2 = lane_for(t, m + 7, (l,)) if l2 is None else l2   # pairs use both hands
                if l2 is not None: notes.append({'t': t, 'lane': l2, 'stage': s, 'build': build, 'v': lv(len(ks) + two.index(k), k), 'a': round(float(a[k]), 2)}); last[l2] = t
notes.sort(key=lambda n: (n['t'], n['lane']))
if C.get('fixedRest'):       # the note before a drop and the one after it are on every difficulty, so the rest is the same length on all three
    for s in range(len(S['stages'])): q = [n for n in notes if n['stage'] == s]; q[0]['v'] = q[-1]['v'] = 0
json.dump([[n['t'], n['lane'], n['stage'], int(n['build']), n['v']] for n in notes], open(S['chartFile'], 'w'), separators=(',', ':'))
MS = BAR * 1000; END = S['stages'][-1]['drop']
for v, name in enumerate(('easy', 'medium', 'hard')):
    N = [n for n in notes if n['v'] <= v]; gaps = np.diff(sorted({n['t'] for n in N})); print(name, len(N), 'notes; by lane', [sum(n['lane'] == l for n in N) for l in range(4)], 'closest two', int(gaps.min()), 'ms; steady and build notes per second:', [(round(sum(n['stage'] == s and not n['build'] for n in N) / (st['build'] - st['from']) / BAR, 1), round(sum(n['stage'] == s and n['build'] for n in N) / (st['drop'] - st['build']) / BAR, 1)) for s, st in enumerate(S['stages'])])
quiet = np.percentile([attack(at(A) + (k + .5) * E8) for k in range((END - A) * STEPS)], 90)
print('on a measured sound (louder than 9 in 10 of the gaps between steps):', round(100 * np.mean([n['a'] > quiet for n in notes])), '%')
for s, st in enumerate(S['stages']):
    q = [n for n in notes if n['stage'] == s]; T = (st['drop'] - A) * MS; nx = next((n['t'] for n in notes if n['t'] > T), None); before = T - max(n['t'] for n in q)
    print('stage', s + 1, 'last note', round(before), 'ms before the drop; next', None if nx is None else round(nx - T), 'after; rest', None if nx is None else round((nx - T + before) / 1000, 2), 's')
