"""Strike test bench, the reading half: turns recordings from scripts/strike-lab.mjs into numbers.
python3 tools/strike-lab.py <folder> <name> [<name> ...]   prints one column per recording. Needs the layers (--layers) of each.
Loudness is K-weighted (the ear's curve, as in broadcast loudness), in dB; higher = louder. Everything is read from the recordings, nothing is heard."""
import json, sys, wave
import numpy as np
from scipy.signal import butter, sosfilt, sosfiltfilt, bilinear, lfilter
BEAT = .4; BAR = 1.6
def load(p):
    w = wave.open(p); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, 2).astype(np.float64) / 32767 * 2; return x, w.getframerate()
def kw(x, sr):  # K-weighting for 48 kHz
    a = lfilter([1.53512485958697, -2.69169618940638, 1.19839281085285], [1, -1.69065929318241, .73248077421585], x, axis=0)
    return lfilter([1, -2, 1], [1, -1.99004745483398, .99007225036621], a, axis=0)
def lk(k, sr, a, z): s = k[max(0, int(a * sr)):int(z * sr)]; return -.691 + 10 * np.log10((s ** 2).mean(0).sum() + 1e-12) if len(s) else -99.
med = lambda v: float(np.median(v)) if len(v) else float('nan')
def read(d, n):
    J = json.load(open(f'{d}/{n}.json')); A, sr = load(f'{d}/{n}.wav'); M, P, R = (load(f'{d}/{n}-{k}.wav')[0] for k in ('music', 'press', 'rest')); o = {}
    L = min(map(len, (A, M, P, R))); A, M, P, R = A[:L], M[:L], P[:L], R[:L]; kA, kM, kP, kR = (kw(x, sr) for x in (A, M, P, R)); SUM = M + P + R
    hits = [p for p in J['presses'] if p['v'] in ('perfect', 'good')]; combos = J['combos']
    fin = lambda p: p['k'] == len(combos[p['combo']]['times']) - 1; big = lambda p: combos[p['combo']]['big']
    drops = [combos[p['combo']]['times'][-1] / 1000 for p in hits if fin(p) and big(p)]
    # 1. from the key to the sound: when the press layer first sounds, and when it reaches half of its first punch (60 ms)
    def rise(X, t, f):
        a = int(round(t * sr)); base = np.abs(X[a - 48:a]).max() if a > 48 else 0; s = np.abs(X[a:a + int(.06 * sr)]).max(1); pk = s.max(); i = np.argmax(s > max(f * pk, base * 1.5)); return i / sr * 1000
    solo = [p for p in hits if np.abs(P[int(p['t'] / 1000 * sr) - 480:int(p['t'] / 1000 * sr)]).max() < .02]
    o['press to first sound, ms'] = med([rise(P, p['t'] / 1000, .02) for p in solo]); o['press to half strength, ms'] = med([rise(P, p['t'] / 1000, .5) for p in solo])
    # the final limiter's own delay: best shift between the sum of layers and what comes out
    a = int(20 * sr); u, v = SUM[a:a + sr * 4].mean(1), A[a:a + sr * 4].mean(1); sh = range(0, 600); c = [np.dot(u[:-600], v[s:len(v) - 600 + s]) for s in sh]; o['added by the final limiter, ms'] = float(np.argmax(c)) / sr * 1000
    # 2. balance. Around each press: the press layer in its first 120 ms against the song in the same moment
    w = [(lk(kP, sr, p['t'] / 1000, p['t'] / 1000 + .12), lk(kM, sr, p['t'] / 1000, p['t'] / 1000 + .12), p) for p in hits]
    for nm, sel in (('ordinary presses', lambda p: not big(p) and not fin(p)), ('big combo presses', lambda p: big(p) and not fin(p)), ('ordinary finishers', lambda p: fin(p) and not big(p)), ('the drop blow', lambda p: fin(p) and big(p))): v = [a - b for a, b, p in w if sel(p)]; o[f'{nm}: press over song, dB'] = med(v); o[f'{nm}: weakest, dB'] = float(min(v)) if v else float('nan')
    st = np.array([[lk(k, sr, t, t + 3) for k in (kA, kM, kP, kR)] for t in np.arange(0, L / sr - 3, 1.)]); g = st[:, 0] > -40
    o['whole fight, loudness'], o['song layer'], o['press layer'], o['other effects layer'] = [float(10 * np.log10(np.mean(10 ** (st[g, i] / 10)))) for i in range(4)]
    # 3. headroom
    o['highest peak (1 = the limit)'] = J['peak']; env = lambda X: np.sqrt(np.convolve((X ** 2).sum(1), np.ones(480) / 480, 'same')); eS, eA = env(SUM), env(A); ok = eS > .02; lag = int(o['added by the final limiter, ms'] * sr / 1000); gr = 20 * np.log10((np.roll(eA, -lag)[ok] + 1e-9) / eS[ok]); o['limiter squeeze, worst dB'] = float(np.percentile(gr, .1)); o['share of fight squeezed over 1 dB, %'] = float((gr < -1).mean() * 100)
    o['raw peak before the limiter'] = float(np.abs(SUM).max())
    G = np.zeros(L); G[ok] = gr; o['squeeze in the 0.3 s after a drop, dB'] = med([float(G[int(t * sr):int((t + .3) * sr)].min()) for t in drops])
    # 4. the drop
    lo = sosfiltfilt(butter(4, 120, 'low', fs=sr, output='sos'), A, axis=0); rm = lambda X, a, z: 10 * np.log10((X[int(a * sr):int(z * sr)] ** 2).mean() + 1e-12)
    o['loudness step at the drop, dB'] = med([lk(kA, sr, t, t + BEAT * 2) - lk(kA, sr, t - BEAT * 2, t) for t in drops]); o['low end step at the drop, dB'] = med([rm(lo, t, t + .8) - rm(lo, t - .8, t) for t in drops]); o['drops landed'] = len(drops)
    # 5. repeats: every time the song goes back, and how many of those sound exactly like the pass before
    S = [e for e in J['sounds'] if e['name'] == 'section'][1:]; o['phrase repeats'] = len(S); seen = set(); same = 0; run = best = 0; was = None   # the first pass through a phrase counts as heard, so in G every repeat is a copy
    for e in S: k = (e['block'], e.get('look') or 'plain'); same += k[1] == 'plain' or k in seen; run = run + 1 if k == was or (k[1] == 'plain' and was and was[0] == k[0]) else 1; was = k; best = max(best, run); seen.add(k)
    o['repeats that sound exactly like an earlier pass'] = same; o['most identical passes in a row'] = (best + 1 if same else 1); o['minutes'] = L / sr / 60; o['result'] = J['end']['over']; o['combos landed, %'] = 100 * np.mean([bool(c.get('complete')) for c in combos])
    return o
if __name__ == '__main__':
    d, *ns = sys.argv[1:]; T = [read(d, n) for n in ns]; keys = list(dict.fromkeys(k for t in T for k in t)); print('measure | ' + ' | '.join(ns)); print(' | '.join(['---'] * (len(ns) + 1)))
    for k in keys: print(k, '|', ' | '.join(f'{t[k]:.1f}' if isinstance(t.get(k), float) and abs(t[k]) >= 1.5 else f'{t[k]:.2f}' if isinstance(t.get(k), float) else str(t.get(k)) for t in T))
