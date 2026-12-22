// node qshots.mjs name:secs[:n] ...  advances the battle by secs (cumulative), :n = night, :d = day, fly0.4 = camera move at 40%
// options: --w= --h= --out= --seed= --q=
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path'; const { chromium } = createRequire(import.meta.url)('playwright');
const A = process.argv.slice(2), opt = Object.fromEntries(A.filter(a => a.startsWith('--')).map(a => a.slice(2).split('='))), S = A.filter(a => !a.startsWith('--')); const out = opt.out || 'shots'; fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: +(opt.w || 1440), height: +(opt.h || 900) } });
const errs = []; p.on('console', m => { if (!/GPU stall|GL Driver/.test(m.text())) { console.log(m.type() === 'log' ? '' : '[' + m.type() + ']', m.text().slice(0, 600)); if (m.type() === 'error') errs.push(m.text()); } }); p.on('pageerror', e => { console.log('ERR', e.stack.slice(0, 900)); errs.push(e.message); });
const t0 = Date.now(); await p.goto('file://' + path.resolve('dist/quad-battle.html') + '?test&seed=' + (opt.seed || 7) + '&q=' + (opt.q || 2)); await p.waitForFunction('window.__quad&&window.__quad.ready', null, { timeout: 280000 }).catch(e => console.log('NOT READY'));
console.log('ready in', Date.now() - t0, 'ms'); await p.waitForTimeout(600);
for (const s of S) { const [n, a, l] = s.split(':'); const st = await p.evaluate(async ([a, l]) => { const Q = window.__quad; if (l === 'n') Q.night(1); if (l === 'd') Q.night(0); if (a.startsWith('fly')) { Q.fly(+a.slice(3)); await Q.step(0); } else { Q.land(); await Q.step(+a, Math.max(1, Math.round(+a * 30))); } const s = Q.state(); return { now: s.now, acts: s.actions, hits: s.hits.length, alive: s.units.filter(u => !u.dead).length, calls: s.stats.calls, tris: s.stats.tris }; }, [a, l]); await p.screenshot({ path: `${out}/${n}.jpg`, quality: 88 }); console.log(n, JSON.stringify(st)); }
if (opt.state) console.log(JSON.stringify(await p.evaluate(() => window.__quad.state().units)));
console.log('errors', errs.length); await b.close();
