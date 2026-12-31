// Pictures of what the legendary planets do on the 3D stage, taken at the moment it happens.   node scripts/fight-legends-look.mjs <folder> <address> phone|laptop <orpheon,ondine,...> [low|mid|high] [seconds after the moment,...]
import { createRequire } from 'node:module'; const { chromium, devices } = createRequire(import.meta.url)('playwright');
const [dir, base, kind, what = 'orpheon,ondine,phaedra,mirador,argent', level = 'low', after = ''] = process.argv.slice(2), b = await chromium.launch(), opt = kind === 'phone' ? { ...devices['iPhone 13'], viewport: { width: 390, height: 844 }, deviceScaleFactor: 1.5 } : { viewport: { width: 1440, height: 810 } };
// when: what to wait for; then the seconds after it
const WHEN = { orpheon: ['s.gather[0] > .55', [0, .25, .45]], ondine: ['s.clouds.length > 6', [0, .8, 2]], phaedra: ['s.hold?.rise', [.3, .9, 1.35, 1.9]], mirador: ['s.shots.some((q) => q.bounce && q.age > .12)', [0, .12]], argent: ['s.bolts.length > 0', [.1, .25, .5]] };
for (const k of what.split(',')) {
  const c = await b.newContext(opt), p = await c.newPage(); p.on('pageerror', (e) => console.log(k, 'ERROR', e.message)); p.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !/GPU stall|GL Driver/.test(m.text())) console.log(k, m.type(), m.text().slice(0, 300)); });
  await p.goto(`${base}fight-legends.html?test&show=${k}&q=${level}`); await p.waitForFunction(() => window.__legends?.ready, null, { timeout: 60000 });
  const at = await p.evaluate((w) => { const g = window.__legends, s = g.stage, f = new Function('s', `return ${w}`), t0 = s.real; s.mute = true; while (!f(s) && s.real < 60) g.advance(17); return +(s.real - t0).toFixed(2); }, WHEN[k][0]); let t = 0;
  for (const x of after ? after.split(',').map(Number) : WHEN[k][1]) { const r = await p.evaluate((ms) => { const g = window.__legends, s = g.stage; s.mute = true; g.advance(ms); s.mute = false; g.advance(1, 1); return { t: +s.now.t.toFixed(1), calls: s.d.last4.calls, tri: s.d.last4.triangles, paint: +s.paint.toFixed(2), beams: s.d.beams.n, sprites: s.d.sprites.n, seen: s.seenLegends }; }, (x - t) * 1000); t = x; await p.screenshot({ path: `${dir}/${kind}-${k}-${x}.png` }); console.log(k, at, '+', x, JSON.stringify(r)); }
  await c.close();
}
await b.close();
