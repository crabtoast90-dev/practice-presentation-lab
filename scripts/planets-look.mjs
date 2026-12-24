// Pictures along one reveal, stepped by hand.   node scripts/planets-look.mjs <outdir> <WxH> <world> [q] [t,t,t]     (needs `npx vite --port 4401` running)
import { chromium } from 'playwright-core'; import { mkdirSync } from 'node:fs';
const [out, size, id, q = 'low', ts = ''] = process.argv.slice(2), [w, h] = size.split('x').map(Number); mkdirSync(out, { recursive: true });
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: w, height: h } });
p.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !/GPU stall|vite|Automatic fallback|software WebGL/.test(m.text())) console.log(id, m.text().slice(0, 500)); }); p.on('pageerror', (e) => console.log(id, 'ERR', e.stack.slice(0, 500))); p.setDefaultTimeout(100000);
const shot = (n) => p.screenshot({ path: `${out}/${id}-${n}.png` });
await p.goto(`http://localhost:4401/planets.html?test&fresh&q=${q}`); await p.waitForFunction(() => window.__planets?.ready); await shot('00map');
await p.click(`.dot[data-id=${id}]`); await p.waitForFunction(() => { window.__planets.advance(33); return window.__planets.state().planetReady; }, null, { polling: 30 });
await p.waitForFunction(() => window.__planets.state().clips.every((c) => c.ok));
const P = await p.evaluate(() => window.__planets.state().plan), list = ts ? ts.split(',').map(Number) : P.drop ? [.4, P.a * .6, P.a, P.a + 2, P.l - .3, P.l + 3.5, P.last - .3, P.last + .8, P.drop + .25, P.drop + 2, P.drop + 4, P.end + .4] : [.4, P.a, P.l, P.l + 1, P.end + .5];
for (const [i, t] of list.entries()) { await p.evaluate(async (t) => { while (window.__planets.state().t < t) { window.__planets.advance(66); await new Promise((r) => setTimeout(r, 0)); } }, t); await p.waitForTimeout(700); await shot(String(i + 1).padStart(2, '0') + '-t' + t.toFixed(1)); }
await p.click('#keepName'); await p.evaluate(() => window.__planets.advance(900)); await p.waitForTimeout(600); await shot('97card'); await p.evaluate(() => window.__planets.advance(3000)); await p.waitForTimeout(500); await p.click('#atlasBtn'); await p.waitForTimeout(500); await shot('98atlas'); await b.close();
