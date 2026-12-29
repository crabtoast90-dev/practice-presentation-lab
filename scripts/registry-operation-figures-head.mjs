// How big is the head? The assembled figure in its idle stance, measured in metres along the head's own axis (she tucks her chin a little): chin to the crown (at the middle parting, where hair lies thinnest: 8 mm are taken off for it) against the full height.   node scripts/registry-operation-figures-head.mjs kaya,old:kaya   (or names apart)
// A hood, helmet or hair combed over the middle makes the crown too high: then read it off the side picture instead.
import { chromium } from 'playwright-core'; import { createServer } from 'vite';
const who = process.argv.slice(2).join(',').split(','), s = await createServer({ root: new URL('..', import.meta.url).pathname, server: { port: 5195, strictPort: false }, logLevel: 'error' }); await s.listen();
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 400, height: 400 } }); p.on('pageerror', (e) => console.log('ERR', e.message)); await p.goto(s.resolvedUrls.local[0] + 'registry-operation-lab.html?w=400&h=400&who='); await p.waitForFunction('window.ready', null, { timeout: 60000 });
console.table(await p.evaluate(async (who) => {
  const out = {}; let i = 1;
  for (const n of who) {
    await other(n, n.startsWith('old:') ? '/registry-squad/figures/' : null); const q = stand(i++, n, 0, 0); run(0.1); q.act.place(V.X(28.4), V.Z(6.6), 0); V.step(1 / 60); q.fig.group.updateMatrixWorld(true);
    const m = q.fig.mesh, v = m.position.clone(), H = q.fig.bones.head.matrixWorld.clone().invert(), mid = [], sy = v.setFromMatrixColumn(q.fig.bones.head.matrixWorld, 1).length(); let most = 0, lo = 9, hi = -9;
    for (let k = 0; k < m.geometry.attributes.position.count; k++) { m.getVertexPosition(k, v); m.localToWorld(v); lo = Math.min(lo, v.y); hi = Math.max(hi, v.y); v.applyMatrix4(H); if (Math.abs(v.x) < 0.012 && v.y > -0.12) mid.push([v.y * sy, v.z]); if (v.y > -0.12) most = Math.max(most, v.y * sy); }
    const top = Math.max(...mid.filter((a) => a[1] < 0.1).map((a) => a[0])), face = mid.filter((a) => a[0] < top - 0.12), nose = Math.max(...face.map((a) => a[1])), chin = Math.min(...face.filter((a) => a[1] > nose - 0.045).map((a) => a[0])), skull = top - 0.008 - chin, r = (x) => +x.toFixed(3);
    out[n] = { height: r(hi - lo), chin: r(chin), parting: r(top), skull: r(skull), 'heads tall': +((hi - lo) / skull).toFixed(2), 'with hair': +((hi - lo) / (most - chin)).toFixed(2), 'joint stretched by': r(sy), triangles: m.geometry.index.count / 3 };
  } return out;
}, who)); await b.close(); await s.close(); process.exit(0);
