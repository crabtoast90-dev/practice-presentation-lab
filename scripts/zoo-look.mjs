// Pictures of the zoo loop's animals for looking at.   node scripts/zoo-look.mjs <out folder> parade dog,cat | pit dog,cat:frog,cobra [seconds between, count]     (needs npx vite preview on port 4199)
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const [out, mode, list, gap = '0.12', count = '12'] = process.argv.slice(2), b = await chromium.launch(), p = await b.newPage({ viewport: mode === 'pit' ? { width: 1440, height: 810 } : { width: 1900, height: Math.min(1100, 170 * list.split(',').length) } });
p.on('console', (m) => m.type() !== 'log' && console.log(m.text())); p.on('pageerror', (e) => console.log(e.message)); await p.goto(`http://localhost:4199/zoo.html?test&${mode}=${list}`); await p.waitForFunction(() => window.__show && !window.__show.state().busy, null, { timeout: 90000 });
if (mode === 'pit') await p.evaluate(() => { for (let i = 0; i < 40; i++) window.__zoo.tick(0.05); });
for (let i = 0; i < +count; i++) { await p.evaluate((d) => { const n = Math.ceil(d / 0.033); for (let i = 0; i < n; i++) window.__zoo.tick(d / n); }, +gap); await p.screenshot({ path: `${out}/${mode}-${String(i).padStart(2, '0')}.png` }); }
await b.close();
