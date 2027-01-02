// Pictures of what buying a building says it changes: the button to upgrade, and the list of buildings on a free planet (Brian, 2027-01-02).
//   node scripts/galaxy4-buy-look.mjs <folder> [--url=http://localhost:5191/] [--size=phone|laptop] [--id=proserpine] [--live] (--live: without ?test, so Strength is measured a moment later, as for a player)
import { chromium } from 'playwright-core'; import { mkdirSync } from 'node:fs'; import { join } from 'node:path'; import { SIZES, START, openAs } from './galaxy4-cards.mjs';
const dir = process.argv[2], arg = (k, d) => process.argv.find((x) => x.startsWith(`--${k}=`))?.slice(k.length + 3) ?? d, size = arg('size', 'phone'), id = arg('id', 'proserpine'), live = process.argv.includes('--live'); mkdirSync(dir, { recursive: true });
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await (await b.newContext(SIZES[size])).newPage(); p.setDefaultTimeout(90000); p.on('pageerror', (e) => console.log('page error:', e.message));
await p.goto(`${arg('url', 'http://localhost:5191/')}${live ? START.replace('?test&', '?') : START}`); await p.waitForFunction(() => window.__galaxy?.ready);
const said = () => p.evaluate(() => [...document.querySelectorAll('#pop .act, #pop .buys button')].map((e) => e.innerText.replace(/\s+/g, ' ')).join(' | '));
for (const [name, planet, energy] of [['free', {}, 9999], ['free-poor', {}, 20], ...['arsenal', 'bastion', 'relay', 'foundry', 'gardens', 'observatory'].flatMap((k) => [[k, { b: k }, 9999], [k + '-poor', { b: k }, 20]])]) {
  if (name.endsWith('-poor') && !/free|arsenal|gardens/.test(name)) continue;
  await openAs(p, id, 'mine', { planet, energy }); await p.waitForTimeout(live ? 4000 : 500); if (!live) await p.evaluate(() => window.__galaxy.advance(40, 20));
  if (name.startsWith('free') && size === 'phone') { await p.click('#pop .tabs [data-tab=you]'); await p.waitForTimeout(live ? 4000 : 300); }
  await p.screenshot({ path: join(dir, `${size}-${name}.png`) }); console.log(name, '::', await said());
}
await b.close();
