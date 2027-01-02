// The nightly bug hunt's own (POLISH-galaxy4.md): a whole game of the open galaxy that plays itself at the fastest speed with the debug panel on, pictures every 15 years and the panel's report at the end.
//   npx vite build; npx vite preview --port 4340 --strictPort &   then   node scripts/bughunt-play.mjs --device=phone|laptop --seed=7 --out=<folder>   (five to six minutes)
import { createRequire } from 'node:module'; import { writeFileSync } from 'node:fs'; const { chromium, devices } = createRequire(import.meta.url)('playwright-core');
const arg = (k, d) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3) ?? d, device = arg('device', 'laptop'), seed = +arg('seed', 1), speed = 4, out = arg('out', '.');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const c = await b.newContext(device === 'phone' ? { ...devices['iPhone 13'], deviceScaleFactor: 1 } : { viewport: { width: 1440, height: 810 } }), p = await c.newPage(), msgs = [];
await p.addInitScript(() => { try { navigator.clipboard.writeText = async (t) => { window.__report = t; }; } catch {} });
p.on('pageerror', (e) => msgs.push('PAGEERROR ' + e.message + '\n' + (e.stack ?? '').slice(0, 600))); p.on('console', (m) => { if (m.type() === 'error') msgs.push('CONSOLE ' + m.text().slice(0, 400)); });
p.on('requestfailed', (r) => { if (!/planet-clips|fonts\.g/.test(r.url())) msgs.push('FAILED ' + r.url().slice(-90) + ' ' + r.failure()?.errorText); });
p.on('response', (r) => { if (r.status() >= 400 && !/planet-clips/.test(r.url())) msgs.push('HTTP ' + r.status() + ' ' + r.url().slice(-90)); });
const t0 = Date.now(); await p.goto(`http://localhost:4340/galaxy-4.html?notips&bot&debug&seed=${seed}`); await p.waitForFunction(() => window.__galaxy?.ready, null, { timeout: 90000 });
await p.screenshot({ path: `${out}/${device}-0-start-panel.png` }); await p.evaluate(() => document.querySelector('#debug [data-d=shut]')?.click()); await p.waitForTimeout(300); await p.screenshot({ path: `${out}/${device}-0-start.png` }); await p.evaluate(() => document.querySelector('[data-first]').click());
await p.evaluate(([speed]) => { const g = window.__galaxy, W = (window.__watch = { fights: 0, flats: 0 }); let key = null, since = 0; setInterval(() => {
  const s = g.state(), it = g.three.it; if (s.reveal && !s.reveal.finished) document.querySelector('#skip, [data-do=skip]')?.click();
  if (s.bout && key !== g.G.fight && g.G.fight) { key = g.G.fight; W.fights++; since = performance.now(); }
  if (s.bout && performance.now() - since > 2500) document.querySelector('#fightbar [data-a=skip]')?.click();
  if (s.asking || !document.querySelector('#ask')?.hidden) (document.querySelector('#ask .acts button:last-child') ?? document.querySelector('#ask .techs button') ?? document.querySelector('#ask button'))?.click(); else if (s.mode === 'map' && !s.bout && (s.paused || s.speed !== speed)) document.querySelector(`#speeds [data-v="${speed}"]`)?.click(); else if (s.mode !== 'map' && !s.over) document.querySelector('#onward button, [data-do=map], #stamp button')?.click();
  W.flats = g.three.flat.length; }, 100); }, [speed]);
let last = -1, same = 0, shot = 0, fightShot = 0; for (;;) { await p.waitForTimeout(1500); const s = await p.evaluate(() => { const s = __galaxy.state(); return { t: s.t, over: s.over, mode: s.mode, asking: s.asking, bout: !!s.bout, reveal: s.reveal?.world }; }).catch((e) => ({ dead: e.message }));
  if (s.dead) { msgs.push('DEAD ' + s.dead); break; } if (s.over) break; if (s.bout && fightShot < 4) { fightShot++; await p.screenshot({ path: `${out}/${device}-fight-${fightShot}-y${Math.round(s.t)}.png` }); }
  if (s.t >= shot) { await p.screenshot({ path: `${out}/${device}-y${String(Math.round(s.t)).padStart(2, '0')}.png` }); shot += 15; }
  same = s.t === last ? same + 1 : 0; last = s.t; if (same > 40) { msgs.push('STUCK ' + JSON.stringify(s)); await p.screenshot({ path: `${out}/${device}-stuck.png` }); break; } }
await p.waitForTimeout(3000); await p.screenshot({ path: `${out}/${device}-9-end.png` });
await p.evaluate(() => document.querySelector('#debug [data-d=copy]')?.click()).catch(() => {}); await p.waitForTimeout(500);
const rep = await p.evaluate(() => ({ report: window.__report ?? null, watch: window.__watch, year: __galaxy.G?.t, flat: __galaxy.three.flat })).catch((e) => ({ report: 'none: ' + e.message }));
writeFileSync(`${out}/${device}-report.txt`, `minutes ${((Date.now() - t0) / 6e4).toFixed(1)}\nwatch ${JSON.stringify(rep.watch)} year ${rep.year} flat ${JSON.stringify(rep.flat)}\n\nMESSAGES (${msgs.length})\n${[...new Set(msgs)].join('\n')}\n\nPANEL REPORT\n${rep.report}\n`); console.log('done', device, msgs.length); await b.close();
