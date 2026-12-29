"""The full-detail original of a figure, packed small enough for the repository.   python3 -I tools/registry-operation/archive.py kaya [folder to write to]
raw-<name>-<part>.glb (about 75 MB each, on this machine only) becomes master-<name>-<part>.npz: every triangle, places to 1/65535 of the part's size, the picture's coordinates to 1/16383, points and triangles
in an order that packs well; and master-<name>-<part>.webp, the whole 4096 picture. Shading directions are left out: they follow from the shape. back(path) opens one again."""
import os, sys
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
D = 'hero/registry-operation/'
zig = lambda a: ((a << 1) ^ (a >> 63)).astype('u4'); zag = lambda u: (u.astype('i8') >> 1) ^ -(u.astype('i8') & 1)


def pack(P, UV, F, path):
    lo, size = P.min(0), P.max(0) - P.min(0); uo, us = UV.min(0), UV.max(0) - UV.min(0); q = np.round((P - lo) / size * 65535).astype('i8'); t = np.round((UV - uo) / us * 16383).astype('i8')
    k = np.zeros(len(P), 'i8')      # neighbours in space next to each other
    for b in range(10):
        for a in range(3): k |= ((q[:, a] >> (6 + b)) & 1) << (3 * b + a)
    o = np.argsort(k, kind='stable'); new = np.empty(len(o), 'i8'); new[o] = np.arange(len(o)); q, t, F = q[o], t[o], new[F]
    F = np.stack([np.take_along_axis(F, (F.argmin(1)[:, None] + i) % 3, 1)[:, 0] for i in range(3)], 1); F = F[np.lexsort((F[:, 1], F[:, 0]))]
    planes = lambda u: np.stack([(u >> s) & 255 for s in (0, 8, 16)]).astype('u1')      # each byte beside its likes
    np.savez_compressed(path, lo=lo, size=size, uo=uo, us=us, q=planes(zig(np.diff(q, axis=0, prepend=0)).T), t=planes(zig(np.diff(t, axis=0, prepend=0)).T), a=planes(zig(np.diff(F[:, 0], prepend=0))), b=planes(zig(F[:, 1:] - F[:, :1]).T))


def back(path):
    z = np.load(path); of = lambda n: zag(sum(z[n][i].astype('u4') << (8 * i) for i in range(3))); q, t, a, b = np.cumsum(of('q'), -1).T, np.cumsum(of('t'), -1).T, np.cumsum(of('a')), of('b').T
    return dict(P=z['lo'] + q / 65535 * z['size'], UV=z['uo'] + t / 16383 * z['us'], F=np.concatenate([a[:, None], a[:, None] + b], 1))


if __name__ == '__main__':
    from glb import load
    name, out = sys.argv[1], (sys.argv[2] if len(sys.argv) > 2 else D).rstrip('/') + '/'; total = 0; os.makedirs(out, exist_ok=True)
    for part in ('body', 'head'):
        if not os.path.exists(f'{D}raw-{name}-{part}.glb'): print('no', part, 'of its own'); continue
        m = load(f'{D}raw-{name}-{part}.glb', turn=False); f = f'{out}master-{name}-{part}'; pack(m['P'].astype('f8'), m['UV'].astype('f8'), m['F'].astype('i8'), f + '.npz'); m['color'].convert('RGB').save(f + '.webp', quality=96, method=4)
        r = back(f + '.npz'); assert len(r['F']) == len(m['F']) and np.abs(np.sort(r['P'][r['F']].sum(1), 0) - np.sort(m['P'][m['F']].sum(1), 0)).max() < 1e-3
        s = [os.path.getsize(f + e) / 1e6 for e in ('.npz', '.webp')]; total += sum(s); print(f, len(r['F']), 'triangles', len(r['P']), 'points', np.round(s, 1), 'MB', m['color'].size, flush=True)
    print('together', round(total, 1), 'MB')
