"""Strike test bench: does the picture move with the beat while a build is ridden?  python3 tools/strike-lab-build.py <folder> <name> ...
Reads the camera's zoom, the dimming and the edge glow of every frame (from scripts/strike-lab.mjs) and folds them over the beat."""
import json, re, sys
import numpy as np
for n in sys.argv[2:]:
    J = json.load(open(f'{sys.argv[1]}/{n}.json')); F = J['frames']; t = np.array([f[0] for f in F]); z = np.array([float(re.search(r'scale\(([\d.]+)', f[1])[1]) if 'scale(' in f[1] else 1 for f in F]); dim = np.array([f[2] for f in F]); heat = np.array([f[3] for f in F])
    dz = np.diff(z, prepend=z[0]); cyc = [[] for _ in range(8)]; hc = [[] for _ in range(8)]; up = []; dark = []; first = []
    for c in J['combos']:
        if not c['big'] or not c.get('complete'): continue
        T = c['times'][-1]; hits = np.array([p for p in c['times'][:-1]]); start = c['times'][0]
        m = (t > T - 3200) & (t < T - 5); near = np.array([np.min(np.abs((x - hits) - 60)) < 110 for x in t]) & (t < 1e12)   # leave out the kick each hit gives by itself
        for i in np.where(m & ~near)[0]: ph = ((t[i] - T) / 400) % 1; cyc[int(ph * 8)].append(dz[i]); hc[int(ph * 8)].append(heat[i])
        for f in (.5, .75, .97): dark.append(dim[np.argmin(np.abs(t - (T - 3200 * (1 - f))))])
        a = np.where(t >= c['presses'][-1] + T - 0.2)[0][0]; j = next(k for k in range(a, a + 12) if z[k] - z[a - 1] > .03); first.append(t[j] - (c['presses'][-1] + T))
    c8 = np.array([np.mean(x) * 1000 for x in cyc]); h8 = np.array([np.mean(x) for x in hc]); D = np.array(dark).reshape(-1, 3).mean(0)
    print(f'{n}: zoom speed by eighth of a beat {np.round(c8, 1).tolist()} | strongest push in eighth {int(np.argmax(c8)) + 1} of 8 | push on the beat against the rest {c8[0] - c8[1:].mean():.1f}\n   edge glow by eighth {np.round(h8, 2).tolist()} | field darkness half way {D[0]:.2f}, three quarters {D[1]:.2f}, at the end {D[2]:.2f} | camera jump after the final press, ms: median {np.median(first):.1f}, worst {max(first):.1f}')
