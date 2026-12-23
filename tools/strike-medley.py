"""Strike listening test: a simulated fight, one song per energy level, joined on bar lines. Free, runs here.
The player's combo is the bridge: it skips from the running groove into the last bars of the next song's own build, and the finisher lands on that song's drop."""
import json, subprocess, sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
from audiolib import load, save, lufs, SR
R = 'audio/strike/'; BAR = 1.6; BT = .4; db = lambda d: 10 ** (d / 20)
# file, first downbeat (s), semitones to move, loudness of its drop, first drop bar
SONG = {1: ('edm-raw/dub', .103, 0, -14.4, 8), 2: ('long-raw/L2b', .134, 0, -13.6, 12), 3: ('long-raw/L3a', .129, 0, -12.8, 12), 4: ('long-raw/L4b', .072, 1, -12.0, 12), 5: ('long-raw/L5a', .071, 0, -10.9, 12)}
ONE = len(sys.argv) > 1 and sys.argv[1] == 'one'        # 'one': the same fight on a single long song that has five different drops of its own
if ONE: SONG = {n: ('long-raw/songB2', 1.172, 0, l, d) for n, l, d in ((1, -14.4, 11), (2, -13.6, 31), (3, -12.8, 43), (4, -12.0, 55), (5, -10.9, 87))}
UNDER = {'wait': 2.0, 'combo': 3.6, 'drop': 0}   # how far below its song's drop each part sits: the music never sinks between drops
def song(n):
    f, o, st, l, d = SONG[n]; x = load(R + f + '.mp3')
    if st:
        x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', R + f + '.mp3', '-af', f'aresample={SR},rubberband=pitch={2 ** (st / 12)}:pitchq=quality:transients=crisp', '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).copy()
    a = int(o * SR); return x * db(l - lufs(x[a + int(d * BAR * SR):a + int((d + 8) * BAR * SR)])['I']), a
G = {n: song(n) for n in SONG}
def spec(x): F_ = np.abs(np.fft.rfft(x.mean(1))) ** 2; fr = np.fft.rfftfreq(len(x), 1 / SR); return np.array([10 * np.log10(F_[(fr >= c / 1.19) & (fr < c * 1.19)].mean() + 1e-12) for c in CEN])
CEN = 40 * 2 ** (np.arange(26) / 3)                     # one shared tone for all five: each is moved 60% of the way to their average balance
SP = {n: spec(x[a + int(SONG[n][4] * BAR * SR):a + int((SONG[n][4] + 8) * BAR * SR)]) for n, (x, a) in G.items()}; SP = {n: v - v.mean() for n, v in SP.items()}; AV = sum(SP.values()) / len(SP)
def tone(n):
    x, a = G[n]; g = np.clip(.6 * (AV - SP[n]), -5, 5); X = np.fft.rfft(x, axis=0); fr = np.fft.rfftfreq(len(x), 1 / SR)
    return np.fft.irfft(X * db(np.interp(np.log2(np.maximum(fr, 1)), np.log2(CEN), g))[:, None], len(x), axis=0), a
if not ONE: G = {n: tone(n) for n in G}
# the fight, in order: kind, song, first bar, bars, label
PLAY = [('wait', 1, 0, 6, 'Fight starts'),
 ('combo', 1, 6, 2, 'Combo 1'), ('drop', 1, 8, 8, 'Drop 1'), ('wait', 1, 14, 2, 'Choosing'),
 ('combo', 2, 9, 3, 'Combo 2'), ('drop', 2, 12, 8, 'Drop 2'), ('wait', 2, 36, 4, 'Choosing'),
 ('combo', 3, 10, 2, 'Combo 3'), ('drop', 3, 12, 6, 'Drop 3, cut short'),
 ('combo', 4, 10, 2, 'Combo 4'), ('drop', 4, 12, 8, 'Drop 4'), ('wait', 4, 32, 4, 'Choosing'),
 ('combo', 5, 29, 3, 'Combo 5'), ('drop', 5, 32, 8, 'Final drop')]
ENEMY = 'impact2'
if ONE: PLAY = [('wait', 4, 47, 6, 'Fight starts'),
 ('combo', 1, 9, 2, 'Combo 1'), ('drop', 1, 11, 8, 'Drop 1'), ('wait', 1, 15, 2, 'Choosing'),
 ('combo', 2, 68, 3, 'Combo 2'), ('drop', 2, 31, 8, 'Drop 2'), ('wait', 2, 75, 4, 'Choosing'),
 ('combo', 3, 41, 2, 'Combo 3'), ('drop', 3, 43, 4, 'Drop 3, cut short'),
 ('combo', 4, 53, 2, 'Combo 4'), ('drop', 4, 55, 8, 'Drop 4'), ('wait', 4, 59, 4, 'Choosing'),
 ('combo', 5, 84, 3, 'Combo 5'), ('drop', 5, 87, 15, 'Final drop')]
BEATS = {2: [-4, -2, 0], 3: [-5, -3, -2, -1, 0]}     # presses, in beats before the drop: a 3-press combo in 2 bars, a 5-press one in 3
total = int((sum(p[3] for p in PLAY) * BAR + 3) * SR); mus = np.zeros((total, 2)); fx = np.zeros((total, 2)); marks = []
F = lambda n: np.linspace(0, 1, n)[:, None]
def sfx(name): x = load(f'public/strike/audio/{name}.mp3'); return x[int(.06 * SR):]   # skip the file's own start marker
def put(t, name, g):
    i = int(t * SR); x = sfx(name)[:max(0, total - i)]
    if i >= 0: fx[i:i + len(x)] += x * g
b = 0; prev = None
for i, (kind, n, s, k, lab) in enumerate(PLAY):
    x, a = G[n]; t = b * BAR; p0 = a + int(round(s * BAR * SR)); N = int(round(k * BAR * SR)); at = int(round(t * SR)); joined = prev == (n, s)
    last = i == len(PLAY) - 1; seg = x[p0:p0 + N + (int(1.5 * SR) if last else 0)].copy()
    goal = (-17.0 if i == 0 else SONG[n][3] - UNDER[kind]); seg *= db(goal - lufs(seg[:N])['I'])
    if kind == 'combo':                                 # every bar of a build is a little louder than the last, whatever the song itself does
        B = int(BAR * SR); lv = [10 * np.log10((seg[j * B:(j + 1) * B] ** 2).mean() + 1e-9) for j in range(k)]; top = max(lv); want = [np.clip(top - 1.2 * (k - 1 - j) - lv[j], -4, 5) for j in range(k)]
        seg[:N] *= db(np.interp(np.arange(N), [(j + .5) * B for j in range(k)], want))[:, None]
    if kind == 'combo':                                 # keep the build full: a gap longer than an eighth is filled by repeating the beat before it
        q = int(BT * SR); w = int(.1 * SR); body = np.sqrt((seg[:-q] ** 2).mean()); end = np.sqrt((seg[-q:-w] ** 2).mean())
        if end < body * db(-9): h = q // 2; st = seg[-q - h:-q].copy(); st[-200:] *= F(200)[::-1]; st[:200] *= F(200); seg[-q:-h] = st * .9; seg[-h:-w] = st[:h - w] * .8; print(lab, 'gap filled')
    if not joined and i:                                # a skip: 12 ms crossfade, and the old song's last moment rings out underneath
        c = int(.012 * SR); seg[:c] *= F(c); m = int(.5 * SR); q0 = pend; tail = G[prev[0]][0][q0:q0 + m] * np.exp(-np.arange(m) / (.09 * SR))[:, None]; mus[at:at + len(tail)] += tail * pg
    mus[at:at + len(seg)] += seg; marks.append({'t': round(t, 2), 'len': round(k * BAR, 2), 'kind': kind, 'song': n, 'label': lab, 'skip': bool(i and not joined)})
    if kind == 'combo':
        for j, bt in enumerate(BEATS[k]): put(t + k * BAR + bt * BT, 'e_boom' if bt == 0 else f'e_zap{1 + min(2, 3 * j // len(BEATS[k]))}', .8 if bt == 0 else .5)
        put(t + k * BAR, 'crash', .35); marks[-1]['presses'] = [round(t + k * BAR + bt * BT, 2) for bt in BEATS[k]]
    if kind == 'combo':                                 # her signature build, the same in every combo: a snare roll that doubles its speed, a riser, and a pickup into the skip
        T = t + k * BAR; r = sfx('e_riser')[:int(1.6 * SR)]; j0 = int((T - 1.6) * SR); mus[j0:j0 + len(r)] += r * .3
        tk = np.arange(int(.22 * SR)) / SR; kick = np.sin(2 * np.pi * (48 * tk + 110 * .035 * (1 - np.exp(-tk / .035)))) * np.exp(-tk / .09) * np.minimum(1, tk / .002)
        for j in range(k * 4 - 1): j0 = at + int(j * BT * SR); mus[j0:j0 + len(kick)] += kick[:, None] * .3 * db(goal + 14)
        sn = sfx('e_snare'); beats = [(-k * 4 + j, .5) for j in range((k - 1) * 4)] + [(-4 + j / 2, .6) for j in range(4)] + [(-2 + j / 4, .7) for j in range(7)]
        for bb, g in beats: j0 = int((T + bb * BT) * SR); z = sn[:total - j0]; mus[j0:j0 + len(z)] += z * g * .3 * (.8 + .06 * n)
        c = sfx('crash'); j0 = int(T * SR); mus[j0:j0 + len(c)] += c * .3
        if not joined: rc = c[:int(.8 * SR)][::-1] * F(int(.8 * SR)) ** 2; mus[at - len(rc):at] += rc * .45; mus[at:at + len(c)] += c * .22
    if kind == 'combo': j1 = int((t + k * BAR) * SR); w = int(.09 * SR); mus[j1 - w:j1] *= np.interp(np.arange(w), [0, .01 * SR, w - .004 * SR, w], [1, .2, .2, 1])[:, None]   # the breath: under a tenth of a second
    if kind == 'drop' and not last: put(t + 3 * BAR, ENEMY, .5); marks[-1]['enemy'] = round(t + 3 * BAR, 2)
    prev = (n, s + k); pend = p0 + N; pg = float(np.sqrt((seg[N // 2:N] ** 2).mean() / (x[p0 + N // 2:p0 + N] ** 2).mean())); b += k
def finish(x, name):                                    # one gentle limiter for the whole file, so the climb in loudness survives
    save('/tmp/m-' + name + '.wav', x * db(1)); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/tmp/m-' + name + '.wav', '-af', 'alimiter=limit=0.89:attack=3:release=80:level=false', '-c:a', 'libmp3lame', '-b:a', '192k', f'public/strike/listen/{name}.mp3'], check=True)
    y = load(f'public/strike/listen/{name}.mp3'); print(name, round(len(y) / SR, 1), 's', lufs(y)); return y
os.makedirs('public/strike/listen', exist_ok=True); V = 'one' if ONE else 'five'; y = finish(mus, V + '-music'); finish(mus + fx, V + '-fight')
J = json.load(open('src/strike/listen.json')) if os.path.exists('src/strike/listen.json') else {}; J[V] = {'length': round(total / SR, 2), 'marks': marks}; json.dump(J, open('src/strike/listen.json', 'w'), indent=1)
for m in marks: i = int(m['t'] * SR); print(f"{m['t']:6.1f}s {m['label']:18s} {lufs(y[i:i + int(m['len'] * SR)])['I']:6.1f} LUFS", 'skip' if m['skip'] else '')
