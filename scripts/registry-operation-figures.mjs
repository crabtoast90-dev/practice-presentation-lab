// Judge pictures: figures side by side in the fight's own camera and light, unlabelled.   node scripts/registry-operation-figures.mjs <folder> <name,name,...> [far] [only=close,side]
// A name is a new figure (kaya), an old one (old:kaya) or a castle one (castle:rogue, only read, straight from the other repository). far: also the light copy at full closeness.
import { chromium } from 'playwright-core'; import { createServer } from 'vite'; import { mkdirSync } from 'node:fs';
const [out, names, ...o] = process.argv.slice(2), who = names.split(','), only = o.find((x) => x.startsWith('only='))?.slice(5).split(','), ROOT = new URL('..', import.meta.url).pathname, CASTLE = '/home/user/royal-squad-dynasty/public/fight3d/figures/'; mkdirSync(out, { recursive: true });
const s = await createServer({ root: ROOT, server: { port: 5191, strictPort: false, fs: { allow: [ROOT, CASTLE] } }, logLevel: 'error' }); await s.listen(); const url = s.resolvedUrls.local[0];
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 1600, height: 900 } }); p.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !m.text().includes('GL Driver') && !m.location().url.includes('favicon')) console.log(m.type(), m.text().slice(0, 1500)); }); p.on('pageerror', (e) => console.log('ERR', e.stack.slice(0, 800)));
await p.goto(url + 'registry-operation-lab.html?w=1600&h=900&who='); await p.waitForFunction('window.ready', null, { timeout: 60000 });
const run = (f, a) => p.evaluate(f, a);
await run(async ([who, castle]) => {
  for (const n of who) await other(n, n.startsWith('castle:') ? '/@fs' + castle : n.startsWith('old:') ? '/registry-squad/figures/' : n.startsWith('try:') ? '/registry-operation/figures/' : null);
  window.R = await (async () => Object.fromEntries((await Promise.all(who.map(async (n, i) => [i + 1, ((q) => { if (n.startsWith('castle:')) for (const g in q.guns) q.guns[g].visible = false; return q; })(stand(i + 1, n, 0, 0))])))))(); eye(0.62, 0.86, 25, 28.4, 6.6); run(0.1);
  // a row across the picture, everyone turned the same way against the camera
  window.row = (gap, turn = 0, cx = 28.05, cy = 6.85) => { const y = 0.62, k = Object.values(R); k.forEach((q, i) => { const d = (i - (k.length - 1) / 2) * gap; q.act.t = 0; q.act.place(V.X(cx) + Math.cos(y) * d, V.Z(cy) - Math.sin(y) * d, y + turn); q.ring.visible = q.disc.visible = q.face.visible = false; }); };
  window.cam = (dist, pitch, up, side = 0, cx = 28.05, cy = 6.85) => { const y = 0.62, c = V.cam, X = V.X(cx) + Math.cos(y) * side, Z = V.Z(cy) - Math.sin(y) * side; c.position.set(X + Math.sin(y) * Math.cos(pitch) * dist, up + Math.sin(pitch) * dist, Z + Math.cos(y) * Math.cos(pitch) * dist); c.lookAt(X, up, Z); c.updateMatrixWorld(); V.draw(); V.draw(); };
  window.hide = () => Object.values(R).forEach((q) => { q.ring.visible = q.disc.visible = q.face.visible = false; });
}, [who, CASTLE]);
const shot = async (n, f, a) => { if (only && !only.includes(n)) return; const t = Date.now(); await run(f, a); await p.screenshot({ path: `${out}/${n}.png`, timeout: 60000 }); console.log(n, Date.now() - t, 'ms'); };
const W = who.length;
await shot('normal', () => { row(1.5, 0, 28.5, 6.4); V.step(1 / 60); hide(); cam(25, 0.86, 0.6, 0, 28.5, 6.4); });
await shot('near', () => { row(1.4, 0, 28.5, 6.4); V.step(1 / 60); hide(); cam(11, 0.6, 1.0, 0, 28.5, 6.4); });
await shot('close', () => { row(1.2); V.step(1 / 60); hide(); cam(5.9, 0.20, 1.18); });
await shot('side', () => { row(1.25, Math.PI / 2); V.step(1 / 60); hide(); cam(6.4, 0.03, 1.16); });
await shot('back', () => { row(1.2, Math.PI); V.step(1 / 60); hide(); cam(5.9, 0.20, 1.18); });
for (let i = 0; i < W; i++) await shot('face' + (i + 1), (i) => { row(1.7, 0.1); V.step(1 / 60); hide(); const q = R[i + 1].act.point('head'); const k = Object.keys(R).length; cam(1.25, 0.04, q.y + 0.02, (i - (k - 1) / 2) * 1.7); }, i);
for (let i = 0; i < W; i++) await shot('hands' + (i + 1), (i) => { row(1.7, 0.6); V.step(1 / 60); hide(); const q = R[i + 1].act.point('palm'); const k = Object.keys(R).length; cam(1.6, 0.25, q.y, (i - (k - 1) / 2) * 1.7); }, i);
if (o.includes('far')) await shot('farclose', () => { Object.values(R).forEach((q) => q.detail('far')); row(1.2); V.step(1 / 60); hide(); cam(5.9, 0.20, 1.18); });
await b.close(); await s.close(); process.exit(0);
