// The planet library's check (planet-library.html): every world of the game has a card and a globe picture, searching and every kind of filter narrow the list to what the game's data says, and nothing scrolls sideways.
//   npm run check -- --only=library [--device=laptop|phone]
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { WORLDS } from '../src/galaxy4/worlds.js';
import { KINDS } from '../src/galaxy4/data.js';
import { listed } from '../src/galaxy4/words.js';

export async function libraryCheck({ browser, base, name, opts, failures, summaries, log, OUT, loadMs }) {
  const fail = (m) => failures.push(`[${name}] library: ${m}`), touch = !!opts.hasTouch, narrow = (opts.viewport?.width ?? 1280) <= 760;
  for (const w of WORLDS) if (!existsSync(join('public', 'space', 'discs', `${w.id}.webp`))) fail(`${w.name} has no globe picture (public/space/discs/${w.id}.webp; make it with tools/planets/discs.mjs)`);
  const context = await browser.newContext(opts), page = await context.newPage(); page.setDefaultTimeout(30000);
  page.on('console', (m) => { log.push(`[${name}] console.${m.type()}: ${m.text()}`); if (m.type() === 'error') fail(m.text()); }); page.on('pageerror', (e) => fail(`page error: ${e.message}`)); page.on('response', (r) => { if (r.status() >= 400) fail(`HTTP ${r.status()} ${r.url()}`); });
  const t0 = Date.now(); await page.goto(new URL('planet-library.html', base).href); await page.waitForFunction(() => window.__library?.ready); const load = Date.now() - t0; if (load > loadMs) fail(`took ${(load / 1000).toFixed(1)} s to open`);
  const shown = () => page.evaluate(() => window.__library.shown()), tap = async (s) => { const el = page.locator(s).first(); await (touch ? el.tap() : el.click()); }, shot = (n) => page.screenshot({ path: join(OUT, `${name}-${n}.png`) });
  const sideways = async (when) => { if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) fail(`the page scrolls sideways ${when}`); };
  const filters = async () => { if (narrow && !(await page.evaluate(() => document.querySelector('#bar').classList.contains('open')))) await tap('#more'); };
  if (await shown() !== WORLDS.length) fail(`${await shown()} cards for ${WORLDS.length} worlds`);
  await shot('top'); await sideways('at the top');
  const order = Object.fromEntries(await page.evaluate(() => [...document.querySelectorAll('article.card')].map((e) => [e.dataset.id, [...e.querySelectorAll('.traits .trait')].map((x) => ['eco', 'war', 'one'].find((k) => x.classList.contains(k))).join()]))), wrong = WORLDS.filter((w) => order[w.id] !== listed(w).map((t) => t[2].type).join() || !/^eco,war(,one)*$/.test(order[w.id])); if (wrong.length) fail(`traits not in the one order (earns, fights, Unique) for ${wrong.map((w) => `${w.name}: ${order[w.id]}`).join('; ')}`);
  const many = (f) => WORLDS.filter(f).length, expect = async (what, want) => { const got = await shown(); if (got !== want) fail(`${what}: ${got} cards, the data says ${want}`); };
  await page.fill('#q', 'phaedra'); await expect('searching for Phaedra', 1); await page.fill('#q', '');
  await filters(); await tap('.pick.rarity.legendary'); await expect('legendary only', many((w) => w.rarity === 'legendary'));
  await page.evaluate(() => document.querySelector('#legendary').scrollIntoView({ behavior: 'instant' })); await page.waitForTimeout(600); await shot('legendary'); await sideways('among the legendary worlds');
  await tap('.pick.rarity.legendary'); await tap('.pick.kinds.heat'); await tap('.pick.kinds.water'); await expect('Fire and Water together', many((w) => w.kinds.includes('heat') && w.kinds.includes('water')));
  await tap('.pick.climate.hot'); await expect('Fire and Water on the hot rings', many((w) => w.kinds.includes('heat') && w.kinds.includes('water') && w.climate === 'hot')); await shot('filtered');
  await tap('#clear'); await expect('after Clear', WORLDS.length);
  if (narrow) { await page.evaluate(() => { for (const d of document.querySelectorAll('.guide details')) d.open = true; }); }
  await page.evaluate(() => scrollTo(0, 0)); await tap('.pair[data-res="science"][data-kind="heat"]'); await expect('the Science and Fire pair', many((w) => w.res.includes('science') && w.kinds.includes('heat'))); await page.waitForTimeout(700); await shot('pair');
  await tap('#clear'); await page.selectOption('#sort', 'strike'); const first = await page.evaluate(() => document.querySelector('#legendary .card h3').textContent), strike = (w) => w.war.pow * w.war.el.reduce((a, k) => a + KINDS[k].strike, 0) / w.war.el.length, best = Math.max(...WORLDS.filter((w) => w.rarity === 'legendary').map(strike)); if (strike(WORLDS.find((w) => w.name === first)) < best - 1e-9) fail(`ordered by Strike, the legendary shelf starts with ${first}, which does not strike hardest`);
  await page.evaluate(() => document.querySelector('#common').scrollIntoView({ behavior: 'instant' })); await page.waitForTimeout(900); await shot('common'); await sideways('among the common worlds');
  const broken = await page.evaluate(async () => { const bad = []; for (const i of document.querySelectorAll('.card .globe')) { i.loading = 'eager'; try { await i.decode(); } catch { bad.push(i.src); } } return bad; }); if (broken.length) fail(`${broken.length} globe pictures did not load, first ${broken[0]}`);
  summaries.push(`[${name}] planet library: ${WORLDS.length} worlds, each with a card and a picture; search, rarity, two elements together, home rings, a pair and ordering all match the game's data; opened in ${(load / 1000).toFixed(1)} s`);
  await context.close();
}
