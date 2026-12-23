"""Choose notes for an added part from what the track really holds, half bar by half bar, instead of from a chord chart.
A note scores for being held by the verse and the drop, and loses for sitting a semitone from a louder one. Free, runs here.
usage: strike-fit.py            (prints the note table used by strike-build2.py, and the rub of each added part)"""
import sys, itertools; sys.path.insert(0, __file__.rsplit('/', 1)[0])
import numpy as np
from audiolib import load, SR
A = __file__.rsplit('/', 2)[0] + '/public/strike/audio/'; HALF = .8; NAMES = 'C C# D D# E F F# G G# A A# B'.split()
def held(x, lo=55, hi=92):
    w = x.mean(1) * np.hanning(len(x)); F = np.abs(np.fft.rfft(w, SR * 4)); fr = np.fft.rfftfreq(SR * 4, 1 / SR); o = np.zeros(12)
    for m in range(lo, hi): f = 440 * 2 ** ((m - 69) / 12); b = (fr > f * 2 ** (-.3 / 12)) & (fr < f * 2 ** (.3 / 12)); o[m % 12] += F[b].max() ** 2
    return o / o.max()
def table(parts, chart, n=16):
    out = []
    for h in range(n):
        cs = [held(x[int(h * HALF * SR):int((h + 1) * HALF * SR)]) for x in parts]; c = sum(cs) / len(cs)
        val = lambda p: c[p] - 1.2 * max(max(k[(p + 1) % 12], k[(p - 1) % 12]) for k in cs) + (.25 if p in chart[h % len(chart)] else 0)
        ok = lambda t: all(min((a - b) % 12, (b - a) % 12) > 1 for a, b in itertools.combinations(t, 2))
        out.append(sorted(max((t for t in itertools.combinations(SCALE, 3) if ok(t)), key=lambda t: sum(map(val, t)))))
    return out
def rub(tab, part): # how strongly the track holds a note one semitone from an added one, 0 to 1, per half bar
    return [max(max(c[(p + 1) % 12], c[(p - 1) % 12]) for p in t) for h, t in enumerate(tab) for c in [held(part[int(h * HALF * SR):int((h + 1) * HALF * SR)])]]
SCALE = [1, 3, 4, 6, 8, 9, 11]   # E major, the song's own seven notes
CHART = [[6, 9, 1], [11, 3, 6], [11, 3, 6], [8, 11, 3], [1, 4, 8], [9, 1, 4], [9, 1, 4], [11, 4, 6]]
if __name__ == '__main__':
    d, v = load(A + 'd_music.mp3'), load(A + 'v_music.mp3'); fit = table([v, d], CHART)
    for h, t in enumerate(fit): print(h + 1, 'chart', [NAMES[p] for p in CHART[h % 8]], '-> fitted', [NAMES[p] for p in t])
    for n, t in (('chart', CHART * 2), ('fitted', fit)): print(n, *(f'{k}: {np.mean(r):.2f} average, {max(r):.2f} worst, {sum(x > .35 for x in r)} of 16 half bars rub' for k, r in (('verse', rub(t, v)), ('drop', rub(t, d)))), sep=' | ')
