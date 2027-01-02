"""Version D of the hit: version A (she never slows), and after each cut the blade only ever loses speed. Her arms and sword get a clock of their own from the touch to the end of the swing; hips and legs keep A's.
python3 tools/video-fit-scaling/clean.py        then cloth.mjs"""
from moves import *
SPINE, CHEST, END, KEEP = .2, .45, .30, .22
def clean(C, hits, report=None):
    n = len(C); tip = np.array([c['grip'] - c['pel'] + c['blade'] * 1.1 for c in C]); S = np.r_[0, np.cumsum(np.linalg.norm(np.diff(tip, axis=0), axis=1))]; T = np.arange(n) / FPS; v = np.gradient(S, T); arms = T.copy()
    for k, h in enumerate(hits):
        if h['kind'] != 'cut': continue
        pre = np.arange(h['t'] - .07, h['t'] + .001, .002); a = float(pre[np.interp(pre, T, v).argmax()]); stop = next((x['t'] - .12 for x in hits[k + 1:] if x['kind'] != 'land'), 9.); v0 = float(np.interp(np.arange(a - .035, a, .005), T, v).max()); late = [t for t in np.arange(h['t'] + .10, min(h['t'] + .45, stop), 1 / FPS) if np.interp(t, T, v) < KEEP * v0]; b = late[0] if late else min(a + END, stop)
        s0, s1 = np.interp([a, b], T, S); v1 = float(np.interp(b, T, v)); D = b - a; mean = (s1 - s0) / D; top = v0
        if mean > .8 * v0: top = mean * 1.25
        p = max(.6, (top - v1) / max(1e-6, mean - v1) - 1); top = v1 + (mean - v1) * (p + 1); u = np.linspace(0, 1, 200); s = s0 + D * (v1 * u + (top - v1) / (p + 1) * (1 - (1 - u) ** (p + 1))); i = (T > a) & (T < b); ss, k_ = np.unique(S, return_index=True); arms[i] = np.interp(np.interp(T[i], a + D * u, s), ss, T[k_])
        print('  cut at', round(h['t'], 3), 'swing ends', round(b, 2), 'blade in', round(top), 'out', round(v1), 'arms off by', round(float((arms - T)[i].min()), 3), round(float((arms - T)[i].max()), 3))
    out = []
    for i, c in enumerate(C):
        d = arms[i] - T[i]
        if abs(d) < 1e-5: out.append(c); continue
        z = at(C, arms[i]); q = dict(c, blade=z['blade'], edge=z['edge'], grip=z['grip'] - z['pel'] + c['pel'], elbow={s: z['elbow'][s] - z['pel'] + c['pel'] for s in 'LR'}); r = dict(c['rot'])
        for w, names in ((SPINE, ('spine',)), (CHEST, ('chest', 'clavL', 'clavR'))): y = at(C, T[i] + d * w); r.update({b: y['rot'][b] for b in names})
        q['rot'] = r; out.append(q)
    return out
if __name__ == '__main__':
    for m in ('combo', 'slash', 'cuts'): info, C, B = read('a-' + m); print(m); save('d-' + m, clean(C, info['hits']), B, {k: v for k, v in info.items() if k not in ('frames', 'bones', 'robot', 'width', 'cloth')})
