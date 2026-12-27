// The spy splash art's check (spies.html): every picture loads, nothing scrolls sideways, each finalist opens full size at its true pixels and closes again.
//   npm run check -- --only=spies [--no-build --device=laptop|phone]
import { join } from 'node:path';
import { ROUND2, SHEET2, FINALISTS } from '../src/spies/data.js';

export async function spiesCheck({ browser, base, name, opts, failures, summaries, log, OUT, loadMs }) {
  const fail = (m) => failures.push(`[${name}] ${m}`), touch = !!opts.hasTouch;
  const context = await browser.newContext(opts), page = await context.newPage(); page.setDefaultTimeout(30000);
  page.on('console', (m) => { log.push(`[${name}] console.${m.type()}: ${m.text()}`); if (m.type() === 'error') fail(m.text()); }); page.on('pageerror', (e) => fail(`page error: ${e.message}`)); page.on('response', (r) => { if (r.status() >= 400) fail(`HTTP ${r.status()} ${r.url()}`); });
  const shot = (n) => page.screenshot({ path: join(OUT, `${name}-${n}.png`) }), tap = (l) => (touch ? l.tap() : l.click());
  const t0 = Date.now(); await page.goto(new URL('spies.html', base).href); await page.waitForFunction(() => window.__spies?.ready); await page.evaluate(() => document.querySelector('article img').decode()); const load = Date.now() - t0; if (load > loadMs) fail(`took ${(load / 1000).toFixed(1)} s to show the first picture`);
  await shot('top');
  const broken = await page.evaluate(async () => { const bad = []; for (const i of document.querySelectorAll('article img, #sheet img, #sheet2 img')) { i.loading = 'eager'; try { await i.decode(); } catch { bad.push(i.src); } } return bad; }); if (broken.length) fail(`pictures did not load: ${broken.join(', ')}`);
  if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) fail('the page scrolls sideways');
  const seen = async (l) => { await l.scrollIntoViewIfNeeded(); await tap(l); await page.waitForFunction(() => document.querySelector('#full').open && !document.querySelector('#full').classList.contains('loading')); const w = await page.evaluate(() => { const b = document.querySelector('#big'); return [b.naturalWidth, b.offsetWidth]; }); if (w[0] < 2500 || w[0] !== w[1]) fail(`full size shows ${w[1]} of ${w[0]} pixels`); };
  for (const f of [...ROUND2, ...FINALISTS]) {
    const a = page.locator(`#${f.id}`); await a.scrollIntoViewIfNeeded(); await page.evaluate((id) => document.getElementById(id).scrollIntoView({ block: 'start', behavior: 'instant' }), f.id); await shot(f.id);
    await seen(a.locator('button')); await shot(`${f.id}-full`); await tap(page.locator('#close')); if (await page.evaluate(() => document.querySelector('#full').open)) fail(`${f.id}: the full size view does not close`);
  }
  await seen(page.locator('#sheet button').nth(5)); await page.keyboard.press('Escape'); await page.waitForFunction(() => !document.querySelector('#full').open);
  await page.evaluate(() => document.querySelector('#passed').scrollIntoView({ behavior: 'instant' })); await shot('sheet'); await page.evaluate(() => document.querySelector('#passed2').scrollIntoView({ behavior: 'instant' })); await shot('sheet2');
  summaries.push(`[${name}] spy splash art: ${ROUND2.length} + ${FINALISTS.length} finalists and ${SHEET2.length} + 12 first pictures load, each opens at its true size and closes; first picture in ${(load / 1000).toFixed(1)} s`);
  await context.close();
}
