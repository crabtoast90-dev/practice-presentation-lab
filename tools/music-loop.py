# Find a clean loop in a music track, cut it, blend the seam, even out loudness, and check the seam
# by playing the loop twice end to end.
#   python3 -I tools/music-loop.py <in.mp3> <out.mp3> <min_s> <max_s>   -> prints a JSON report; writes <out>.json
# Search: every pair of moments (A, B) whose distance is in [min_s, max_s] is scored on how alike the
# 3 s before and 5 s after each moment sound (spectrum, harmony and loudness, frame by frame). The whole
# file as-is is also a candidate (some tracks are written to loop). The best pair is lined up to the sample
# by waveform cross-correlation, and the last beat before B is blended into the bit just before A, so the
# wrap from the end back to the start plays what the track itself played.
import json, os, sys
import numpy as np
sys.path.insert(0, os.path.dirname(__file__))
from audiolib import load, save, lufs, SR

src, dst, lo, hi = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4])
x = load(src)
if len(x) / SR < lo + 9:   # a track shorter than the brief: loop what there is (from 60% of its length up)
    lo, hi = 0.6 * len(x) / SR, len(x) / SR
# trim digital silence at both ends (a whole-file loop must not carry it)
env = np.abs(x).max(1); nz = np.nonzero(env > 10 ** (-60 / 20))[0]; x = x[nz[0]:nz[-1] + 1]
m = x.mean(1)
HOP, N = 1024, 4096
fr = SR / HOP
win = np.hanning(N)
nfr = (len(m) - N) // HOP
S = np.abs(np.stack([np.fft.rfft(m[i * HOP:i * HOP + N] * win) for i in range(nfr)]))   # frames x bins
freqs = np.fft.rfftfreq(N, 1 / SR)
# 40 log-spaced bands 40 Hz - 16 kHz, and 12 pitch classes 55 Hz - 4 kHz
edges = np.geomspace(40, 16000, 41)
bands = np.stack([S[:, (freqs >= a) & (freqs < b)].sum(1) for a, b in zip(edges[:-1], edges[1:])], 1)
pcs = np.zeros((nfr, 12)); ok = (freqs > 55) & (freqs < 4000)
pc = np.round(12 * np.log2(freqs[ok] / 440)).astype(int) % 12
for k in range(12): pcs[:, k] = (S[:, ok][:, pc == k] ** 2).sum(1)
lb = np.log(bands + 1e-6); lb -= lb.mean(1, keepdims=True)
ch = pcs / (np.linalg.norm(pcs, axis=1, keepdims=True) + 1e-9)
rms = 10 * np.log10((S ** 2).sum(1) + 1e-9)
F = np.concatenate([lb / (np.linalg.norm(lb, axis=1, keepdims=True) + 1e-9), ch], 1) / np.sqrt(2)
# onset strength, and the beat period from its autocorrelation (60-200 BPM)
flux = np.maximum(0, np.diff(np.log(bands + 1e-6), axis=0)).sum(1); flux = np.concatenate([[0], flux])
f0 = flux - flux.mean(); ac = np.correlate(f0, f0, 'full')[len(f0) - 1:]
lags = np.arange(len(ac)); bpm_l = (lags >= fr * 60 / 200) & (lags <= fr * 60 / 60)
beat = lags[bpm_l][np.argmax(ac[bpm_l])]; bpm = 60 * fr / beat

PRE, POST = int(3 * fr), int(5 * fr)
found = []                                             # best start A for every loop length L
for L in range(int(lo * fr), min(int(hi * fr), nfr - PRE - POST) + 1):
    sim = (F[:-L] * F[L:]).sum(1)                       # how alike frame t and frame t+L are
    lv = -np.abs(rms[:-L] - rms[L:]) / 6                 # loudness difference, 6 dB costs 1
    s = sim + 0.3 * lv
    c = np.concatenate([[0], np.cumsum(s)])
    A = np.arange(max(PRE, int(1.0 * fr)), len(s) - POST)
    if not len(A): continue
    sc = (c[A + POST] - c[A - PRE]) / (PRE + POST)
    i = int(np.argmax(sc)); found.append((float(sc[i]), int(A[i]), L))
found.sort(reverse=True)
top = []                                               # 20 best, at least 2 s apart from each other
for f_ in found:
    if all(abs(f_[1] - t[1]) > 2 * fr or abs(f_[2] - t[2]) > 2 * fr for t in top): top.append(f_)
    if len(top) == 20: break


def refine(Af, Lf):
    a, b = Af * HOP + N // 2, (Af + Lf) * HOP + N // 2
    # sample-accurate: slide B +-25 ms so the waveform after B lines up with the waveform after A
    R = int(.025 * SR); ref = m[a:a + int(.2 * SR)]
    def cc(d):
        seg = m[b + d:b + d + len(ref)]; return float(np.dot(ref, seg)) / (np.linalg.norm(seg) + 1e-9)
    d0 = max((cc(d), d) for d in range(-R, R + 1, 4))[1]
    return a, b + max((cc(d), d) for d in range(d0 - 4, d0 + 5))[1]


XF = int(min(60 / bpm, 0.5) * SR)                     # blend one beat (at most 0.5 s), equal power
def build(a, b, xf):
    y = x[a:b].copy()
    if xf:
        t = np.linspace(0, np.pi / 2, xf)[:, None]
        y[-xf:] = x[b - xf:b] * np.cos(t) + x[a - xf:a] * np.sin(t)
    return y


def seam_report(y):
    """Play the loop twice end to end and look at the seam the way an ear would."""
    yy = np.concatenate([y, y]); mm = yy.mean(1); s = len(y)
    hp = np.diff(mm)                                     # sample-to-sample jumps (a click is a jump far above the music's own)
    w = int(.003 * SR); jumps = np.abs(hp)
    local = np.percentile(jumps[s - SR:s + SR], 99.9)
    seam_jump = jumps[s - w:s + w].max() / (local + 1e-9)
    # spectral change at the seam vs everywhere else (a cut shows as an outlier)
    def specflux(seg):
        fr_ = [np.abs(np.fft.rfft(seg[i:i + 2048] * np.hanning(2048))) for i in range(0, len(seg) - 2048, 512)]
        fr_ = np.log(np.array(fr_) + 1e-6); return np.maximum(0, np.diff(fr_, axis=0)).sum(1)
    fl = specflux(mm)
    k = s // 512; seam_fl = fl[max(0, k - 3):k + 3].max(); pct = float((fl < seam_fl).mean() * 100)
    rms_b = 20 * np.log10(np.sqrt(np.mean(mm[s - SR:s] ** 2)) + 1e-9); rms_a = 20 * np.log10(np.sqrt(np.mean(mm[s:s + SR] ** 2)) + 1e-9)
    # beat grid across the seam: onset autocorrelation of 6 s around the seam should show the same beat as the track
    bl = beat * HOP / 512; hw = int(3 * SR / 512)
    def beatcorr(k):
        seg = fl[max(0, k - hw):k + hw]; seg = seg - seg.mean(); acs = np.correlate(seg, seg, 'full')[len(seg) - 1:]
        return float(acs[int(round(bl))] / (acs[0] + 1e-9))
    on_beat = beatcorr(k); usual = float(np.median([beatcorr(int(k * f_)) for f_ in np.linspace(.2, .8, 13)]))
    return {'click_ratio': round(float(seam_jump), 2), 'seam_flux_percentile': round(pct, 1), 'loudness_step_db': round(float(rms_a - rms_b), 2),
            'beat_corr_across_seam': round(on_beat, 2), 'beat_corr_usual': round(usual, 2)}


y_whole = build(0, len(x), 0).copy(); f = int(.01 * SR)
y_whole[-f:] = y_whole[-f:] * np.linspace(1, 0, f)[:, None] + y_whole[:f] * np.linspace(0, 1, f)[:, None]  # 10 ms blend into its own start
cand = []
for sc_, Af, Lf in top:
    a, b = refine(Af, Lf)
    if a >= XF:
        y_ = build(a, b, XF); cand.append(('found', y_, seam_report(y_), a, b, sc_))
whole = ('whole', y_whole, seam_report(y_whole), 0, len(x), None)
if lo * 0.9 <= len(y_whole) / SR <= hi * 1.1: cand.append(whole)
bad = lambda r: max(0, r['click_ratio'] - 1) * 2 + max(0, r['seam_flux_percentile'] - 90) / 5 + abs(r['loudness_step_db']) / 1.5 + max(0, r['beat_corr_usual'] - r['beat_corr_across_seam']) * 3
# a seam that only measures clean can still jump to an unrelated chord: also count how alike the music around A and B is
cost = lambda c: bad(c[2]) + (0 if c[5] is None else max(0, 0.7 - c[5]) * 4)
kind, y, rep, a, b, score = min(cand, key=cost)
# loudness: every track to -16 LUFS, peaks soft-capped at -1.5 dBFS
L0 = lufs(y)['I']; y = y * 10 ** ((-16 - L0) / 20)
t = 10 ** (-4.5 / 20); c = 10 ** (-1.5 / 20); aa = np.abs(y); o = aa > t
y[o] = np.sign(y[o]) * (t + (c - t) * np.tanh((aa[o] - t) / (c - t)))
save(dst, y, args=['-c:a', 'libmp3lame', '-b:a', '160k'])
L1 = lufs(y)
out = {'src': src, 'kind': kind, 'loop_start_s': round(a / SR, 3), 'loop_end_s': round(b / SR, 3), 'loop_len_s': round(len(y) / SR, 3), 'samples': len(y),
       'track_len_s': round(len(x) / SR, 1), 'bpm_est': round(bpm, 1), 'match_score': None if score is None else round(float(score), 3), 'seam_badness': round(bad(rep), 2), 'cost': round(cost((kind, y, rep, a, b, score)), 2), 'candidates': len(cand), 'seam': rep,
       'lufs': L1['I'], 'true_peak_dbfs': L1['TP'], 'whole_file_seam': whole[2]}
json.dump(out, open(os.path.splitext(dst)[0] + '.json', 'w'), indent=1)
print(json.dumps(out))
