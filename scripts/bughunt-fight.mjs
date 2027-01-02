// The nightly bug hunt's own: one fight with a rival on the 3D stage on the real clock, a picture every 700 ms, then the report after it.
//   against the preview on port 4340:   node scripts/bughunt-fight.mjs --device=phone|laptop --year=45 --out=<folder>   (a minute)
import { createRequire } from 'node:module'; import { writeFileSync } from 'node:fs'; const { chromium, devices } = createRequire(import.meta.url)('playwright-core');
const arg = (k, d) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3) ?? d, device = arg('device', 'phone'), out = arg('out', '.'), year = arg('year', 45), touch = device === 'phone';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const c = await b.newContext(touch ? { ...devices['iPhone 13'], deviceScaleFactor: 1 } : { viewport: { width: 1440, height: 810 } }), p = await c.newPage(), msgs = [];
p.on('pageerror', (e) => msgs.push('PAGEERROR ' + e.message + '\n' + (e.stack ?? '').slice(0, 600))); p.on('console', (m) => { if (m.type() === 'error' && !/TUNNEL/.test(m.text())) msgs.push('CONSOLE ' + m.text().slice(0, 400)); });
await p.goto(`http://localhost:4340/galaxy-4.html?go&notips&seed=5&year=${year}&fight3d`); await p.waitForFunction(() => window.__galaxy?.ready && window.__galaxy.G, null, { timeout: 120000 });
for (let i = 0; i < 8 && await p.locator('#ask').isVisible(); i++) { await p.locator('#ask button').last().click().catch(() => {}); await p.waitForTimeout(300); }
await p.waitForFunction(() => window.__galaxy.three.it?.ready, null, { timeout: 60000 }).catch(() => msgs.push('the 3D stage was not ready after a minute'));
await p.screenshot({ path: `${out}/${device}-fight3d-00-before.png` });
const foe = await p.evaluate(() => { const g = window.__galaxy, m = g.might(g.G.sys[0]); return g.G.sys.slice(1).sort((a, b) => Math.abs(Math.log(g.might(a) / m / 1.2)) - Math.abs(Math.log(g.might(b) / m / 1.2)))[0].side; }); await p.evaluate((j) => window.__galaxy.fight(j), foe);
const st = () => p.evaluate(() => { const s = __galaxy.state(), it = __galaxy.three.it; return { bout: !!s.bout, asking: s.asking, stage: it?.state, flat: __galaxy.three.flat.length }; }); let n = 0, s, log = [];
for (let i = 0; i < 90; i++) { await p.waitForTimeout(i < 8 ? 250 : 700); s = await st(); if (i < 8 || i % 2 === 0) { if (n < 34) await p.screenshot({ path: `${out}/${device}-fight3d-${String(++n).padStart(2, '0')}.png` }); } log.push(JSON.stringify(s)); if (!s.bout || s.asking) break; }
await p.waitForTimeout(800); await p.screenshot({ path: `${out}/${device}-fight3d-90-after.png` }); const said = await p.locator('#ask').innerText().catch(() => '');
await p.locator('#ask [data-a=report], #ask button').first().click().catch(() => {}); await p.waitForTimeout(800); await p.screenshot({ path: `${out}/${device}-fight3d-91-next.png` });
writeFileSync(`${out}/${device}-fight3d.txt`, `foe ${foe}\nstates: ${[...new Set(log)].join(' ')}\nafter: ${said.replace(/\n+/g, ' | ').slice(0, 900)}\nMESSAGES (${msgs.length})\n${msgs.join('\n')}\n`); console.log('fight done'); await b.close();
