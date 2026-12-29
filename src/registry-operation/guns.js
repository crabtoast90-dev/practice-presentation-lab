// The guns, cut from side-view outlines with bevelled edges: grip along Y at the hand, barrel along +Z.
import * as T from 'three';
const M = (x, y, z, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) => new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), new T.Vector3(sx, sy, sz));
const BLACK = '#23272d', STEEL = '#59626d', EDGE = '#87919d', RUB = '#15181c', TAN = '#3b3f42';
function join(parts) { // many little shapes, one mesh
  const p = [], n = [], c = [], ix = []; for (const [g0, col, m] of parts) { const g = g0, o = p.length / 3, P = g.attributes.position, N = g.attributes.normal, v = new T.Vector3(), q = new T.Matrix3().getNormalMatrix(m), k = new T.Color(col); for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(m); p.push(v.x, v.y, v.z); v.fromBufferAttribute(N, i).applyMatrix3(q).normalize(); n.push(v.x, v.y, v.z); c.push(k.r, k.g, k.b); } if (g.index) for (let i = 0; i < g.index.count; i++) ix.push(o + g.index.getX(i)); else for (let i = 0; i < P.count; i++) ix.push(o + i); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); g.setIndex(ix); return g;
}
// outline: [z, y] points in centimetres; w: how thick, in centimetres
function cut(pts, w, bevel = 0.3, holes = []) {
  const s = new T.Shape(pts.map(([z, y]) => new T.Vector2(z / 100, y / 100))); for (const h of holes) s.holes.push(new T.Path(h.map(([z, y]) => new T.Vector2(z / 100, y / 100)))); const b = bevel / 100, d = Math.max(0.001, w / 100 - 2 * b), g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: b, bevelSize: b * 0.8, bevelOffset: -b * 0.8, bevelSegments: 2, curveSegments: 4 });
  g.translate(0, 0, -d / 2); g.applyMatrix4(new T.Matrix4().set(0, 0, -1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1)); return g;
}
const round = (r, l, n = 16) => new T.CylinderGeometry(r / 100, r / 100, l / 100, n), along = (z, y, l, x = 0) => M(x, y / 100, (z + l / 2) / 100, 1, 1, 1, Math.PI / 2), I = M(0, 0, 0);
const tube = (r, l, z, y, col, n) => [round(r, l, n), col, along(z, y, l)];
const GRIP = [[-2.2, 4.2], [-3.0, 2.6], [-2.4, 1.2], [-3.2, -2.5], [-3.9, -6.6], [-3.2, -7.4], [1.2, -7.4], [1.5, -6.4], [2.3, -1.0], [3.0, 2.0], [3.2, 4.2]];
const guard = (z, y = 0) => [cut([[z, 2.6 + y], [z + 5.6, 2.6 + y], [z + 5.8, -0.2 + y], [z + 4.6, -1.8 + y], [z + 1.6, -1.8 + y], [z, -0.8 + y]], 1.1, 0.25, [[[z + 0.7, 1.9 + y], [z + 4.9, 1.9 + y], [z + 5.0, 0.0 + y], [z + 4.3, -1.0 + y], [z + 1.8, -1.0 + y], [z + 0.7, -0.2 + y]]]), BLACK, I];
const ribs = (z0, n, y, h, w, step = 0.55) => Array.from({ length: n }, (_, i) => [new T.BoxGeometry(w / 100, h / 100, 0.0022), RUB, M(0, y / 100, (z0 + i * step) / 100)]);
export const GUN = {
  pistol: () => join([[cut(GRIP, 3.0, 0.7), BLACK, I], ...[-1, 1].map((q) => [cut([[-2.0, 2.0], [-2.9, -5.8], [0.8, -5.8], [1.6, 0], [1.9, 2.0]], 0.5, 0.18), RUB, M(q * 0.0145, 0, 0)]),
    [cut([[-3.2, 4.0], [-3.2, 5.0], [16.4, 5.0], [16.4, 3.6], [8.6, 3.2], [3.0, 3.0]], 2.7, 0.35), BLACK, I], guard(2.6),
    [cut([[-3.6, 5.1], [-3.8, 7.6], [-3.2, 8.7], [16.4, 8.7], [17.0, 8.1], [17.0, 5.1]], 2.9, 0.5), STEEL, I], [cut([[4.8, 7.4], [4.8, 8.95], [9.4, 8.95], [9.4, 7.4]], 2.2, 0.15), EDGE, I], ...ribs(-2.8, 5, 7.0, 2.4, 3.05),
    [cut([[-3.0, 8.6], [-3.0, 9.6], [-1.6, 9.6], [-1.2, 8.6]], 1.7, 0.2), RUB, I], [cut([[15.0, 8.6], [15.4, 9.5], [16.2, 9.5], [16.3, 8.6]], 0.5, 0.1), EDGE, I], [cut([[4.6, 1.8], [5.6, 1.8], [5.2, -0.7], [4.5, -0.4]], 0.6, 0.12), RUB, I],
    tube(1.75, 17.0, 17.6, 7.0, BLACK), tube(1.9, 0.9, 17.4, 7.0, STEEL), tube(1.86, 0.7, 33.6, 7.0, RUB), tube(1.8, 0.3, 26, 7.0, STEEL), tube(0.6, 0.5, 34.2, 7.0, '#050607', 10)]),
  smg: () => join([[cut(GRIP, 3.2, 0.7), BLACK, I], guard(2.8), [cut([[-9.6, 4.0], [-10.2, 6.0], [-10.2, 10.0], [-9.4, 11.2], [15.6, 11.2], [16.2, 10.4], [16.2, 6.4], [14.6, 4.6], [9.6, 4.0]], 4.3, 0.6), STEEL, I],
    [cut([[8.8, 4.6], [13.8, 4.6], [13.4, 1.4], [9.2, 1.4]], 3.7, 0.4), BLACK, I], [cut([[9.7, 3.2], [13.0, 3.2], [13.8, -4.6], [15.2, -12.6], [11.6, -13.4], [10.3, -5.0]], 2.4, 0.4), RUB, I], ...[-2, -5, -8].map((y) => [new T.BoxGeometry(0.0258, 0.0025, 0.034), BLACK, M(0, y / 100, (12 + (-2 - y) * 0.14) / 100, 1, 1, 1, 0.12)]),
    [cut([[15.6, 5.4], [15.6, 10.4], [27.0, 9.9], [27.6, 9.0], [27.0, 5.6], [20, 5.0]], 4.0, 0.8), BLACK, I], ...[17.6, 19.8, 22, 24.2].map((z) => [cut([[z, 6.8], [z + 1.3, 6.8], [z + 1.3, 8.6], [z, 8.6]], 4.15, 0.1), RUB, I]),
    tube(1.0, 4, 27, 8.2, STEEL), tube(1.75, 12.6, 30, 8.2, BLACK), tube(1.9, 0.8, 30, 8.2, STEEL), tube(1.86, 0.7, 42, 8.2, RUB),
    [cut([[-9, 11.1], [-9, 11.9], [15, 11.9], [15, 11.1]], 1.7, 0.15), BLACK, I], [cut([[-1, 11.8], [-1.4, 13.6], [-0.4, 15.6], [6.4, 15.6], [7.2, 14.4], [7.0, 11.8]], 3.0, 0.5), BLACK, I], tube(1.25, 0.3, 7.0, 13.9, '#5fb7c9'), tube(1.25, 0.3, -1.5, 13.9, '#1c3a44'),
    ...[-1, 1].map((q) => [cut([[-9.8, 8.8], [-9.8, 10.0], [-26.6, 10.2], [-26.6, 9.0]], 0.9, 0.25), STEEL, M(q * 0.017, 0, 0)]), [cut([[-26.2, 11.4], [-28.4, 11.2], [-28.0, 0.8], [-26.6, 0.2], [-25.8, 1.4]], 3.9, 0.7), RUB, I], [new T.CylinderGeometry(0.005, 0.005, 0.03, 8), EDGE, M(0.026, 0.093, 0.10, 1, 1, 1, 0, 0, Math.PI / 2)]]),
  rifle: () => join([[cut(GRIP, 3.2, 0.7), BLACK, I], guard(2.8), [cut([[-10, 4.2], [-10.4, 7.0], [-9.6, 11.6], [21, 11.6], [21, 7.6], [18.4, 5.2], [11.6, 3.8]], 4.4, 0.6), TAN, I], [cut([[10.8, 5.0], [16.8, 5.0], [16.2, 1.6], [11.4, 1.6]], 3.8, 0.4), BLACK, I],
    [cut([[11.8, 3.0], [15.8, 3.0], [16.8, -3], [19.6, -11.6], [15.4, -13.0], [12.6, -4]], 2.7, 0.45), RUB, I], ...[-1.5, -4.5, -7.5].map((y) => [new T.BoxGeometry(0.029, 0.0028, 0.042), BLACK, M(0, y / 100, (14.4 + (-1.5 - y) * 0.36) / 100, 1, 1, 1, 0.25)]),
    [cut([[21, 6.0], [21, 11.2], [44, 10.6], [44.6, 9.8], [44, 6.6]], 4.3, 0.9), BLACK, I], ...[24, 27.4, 30.8, 34.2, 37.6].map((z) => [cut([[z, 7.6], [z + 2.0, 7.6], [z + 2.0, 9.4], [z, 9.4]], 4.45, 0.1), RUB, I]), [cut([[34, 6.4], [38.4, 6.4], [37.6, -0.4], [34.4, -0.4]], 2.8, 0.6), RUB, I],
    tube(0.95, 18, 44, 8.6, STEEL), tube(1.55, 6, 61, 8.6, BLACK), tube(1.65, 0.6, 62.6, 8.6, STEEL), tube(1.65, 0.6, 64.6, 8.6, STEEL), [cut([[42.4, 10.0], [42.8, 13.2], [43.6, 13.2], [44.4, 10.0]], 0.7, 0.15), RUB, I],
    [cut([[-9.4, 11.5], [-9.4, 12.4], [40, 11.8], [40, 10.9]], 1.8, 0.15), BLACK, I], [cut([[1, 12.2], [0.4, 14.0], [1.6, 17.0], [10.4, 17.0], [11.4, 15.6], [11.0, 12.2]], 3.6, 0.6), BLACK, I], tube(1.5, 0.3, 11.1, 14.9, '#ff3a20'), tube(1.4, 0.3, 0.3, 14.9, '#3a1410'),
    [cut([[-10, 5.0], [-10, 10.4], [-24, 11.2], [-34, 11.4], [-34.8, 10.8], [-34.8, -0.4], [-33.6, -1.0], [-24, 4.0]], 3.7, 0.7, [[[-21, 6.4], [-21, 8.8], [-30, 9.0], [-30, 4.4]]]), BLACK, I], [cut([[-34.4, 11.2], [-36, 10.8], [-36, -0.6], [-34.4, -0.8]], 3.9, 0.5), RUB, I], [new T.CylinderGeometry(0.005, 0.005, 0.03, 8), EDGE, M(0.027, 0.10, 0.14, 1, 1, 1, 0, 0, Math.PI / 2)]]),
};
