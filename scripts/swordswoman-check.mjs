// The swordswoman's part of npm run check, in real time with real clicks or taps: every move button on both cameras plays its move to the end and her picture changes,
// All in order goes through every move, quarter speed is a quarter, the second tab plays the clip in step, the first try still opens.
import { join } from 'node:path';
export async function swordswomanCheck({ browser, base, name, opts, touch, failures, notes, summaries, log, OUT, loadMs, part }) {
  const fail = (m) => failures.push(`[${name}] ${m}`), ctx = await browser.newContext(opts), page = await ctx.newPage();
  page.on('console', (m) => { log.push(`[${name}] console.${m.type()}: ${m.text()}`); if (m.type() === 'error') fail(`console.error: ${m.text()}`); }); page.on('pageerror', (e) => fail(`page error: ${e.message}`)); page.on('requestfailed', (r) => { if (!/ERR_ABORTED/.test(r.failure()?.errorText)) fail(`request failed: ${r.url()}`); });
  const hit = (q) => (touch ? page.tap(q) : page.click(q)), at = () => page.evaluate(() => ({ ...window.__her.at, plays: { ...window.__her.at.plays } })), shot = (l) => page.screenshot({ path: join(OUT, `${name}-${l}.png`) });
  const print = () => page.evaluate(() => { const H = window.__her, g = H.view, c = document.querySelector('#c'), a = document.createElement('canvas'); a.width = 48; a.height = 48; g.draw(H.at.cam); const x = a.getContext('2d'); x.drawImage(c, 0, 0, 48, 48); return [...x.getImageData(0, 0, 48, 48).data].filter((_, i) => i % 4 === 0); });
  const differ = (a, b) => a.filter((v, i) => Math.abs(v - b[i]) > 8).length;
  const t0 = Date.now(); await page.goto(new URL('swordswoman.html', base).href); await page.waitForFunction(() => document.body.classList.contains('ready'), null, { timeout: 30000 }); const load = Date.now() - t0; if (load > loadMs) fail(`page took ${load} ms to open`);
  const ids = await page.evaluate(() => window.__her.SHOW.map((s) => s.id)), len = await page.evaluate(() => Object.fromEntries(window.__her.SHOW.map((s) => [s.id, window.__her.LENGTH[s.move]])));
  if (ids.length < 5) fail(`only ${ids.length} moves on the page`);
  const small = await page.evaluate(() => [...document.querySelectorAll('button')].filter((b) => { const r = b.getBoundingClientRect(); return r.width && (r.height < 40 || r.left < 0 || r.right > innerWidth + .5 || r.bottom > innerHeight + .5); }).map((b) => b.textContent)); if (small.length) fail(`buttons too small or off the screen: ${small}`);
  let ends = 0;
  if (part !== 'beside') for (const cam of ['high', 'close']) { await hit(`[data-cam=${cam}]`); if ((await at()).cam !== cam) fail(`the ${cam} camera button does nothing`);
    for (const id of ids) { const n = (await at()).plays[id] ?? 0; await hit(`#moves [data-id="${id}"]`); const now = await at(); if (now.show !== id) { fail(`${cam}: button ${id} shows ${now.show}`); continue; } const a = await print(); await page.waitForFunction(([i, t]) => window.__her.at.show === i && window.__her.at.t > t, [id, len[id] * .45], { timeout: 60000 }); const b = await print(); if (id !== 'stance' && differ(a, b) < 20) fail(`${cam}: ${id} looks frozen`); await shot(`${cam}-${id}`);
      await page.waitForFunction(([i, k]) => (window.__her.at.plays[i] ?? 0) > k, [id, n], { timeout: 60000 }).then(() => ends++, () => fail(`${cam}: ${id} never reached its end`)); } }
  const order = []; if (part !== 'beside') {
  // all in order: each one ends once, in the order of the buttons
  const before = (await at()).plays; await hit('#moves [data-all]'); await page.exposeFunction('__saw', (i) => order.push(i)); await page.evaluate(() => { let l; const f = () => { const s = window.__her.at.show; if (s !== l) window.__saw((l = s)); window.__stop || requestAnimationFrame(f); }; f(); });
  await page.waitForFunction(([b, ids]) => ids.every((i) => (window.__her.at.plays[i] ?? 0) > (b[i] ?? 0)), [before, ids], { timeout: 120000 }).catch(() => fail('All in order did not reach every move')); await page.evaluate(() => (window.__stop = true)); if (order.slice(0, ids.length).join() !== ids.join()) fail(`All in order played ${order}`);
  }
  // quarter speed, on the page's own clock
  await hit('[data-speed="0.25"]'); const q = await page.evaluate(() => { const H = window.__her; H.at.t = 0; H.step(.4); return H.at.t; }); if (Math.abs(q - .1) > .02) fail(`quarter speed moved her ${q.toFixed(3)} s in 0.4 s`); await hit('[data-speed="1"]');
  // the second tab: a clip beside her, in step
  await hit('[data-tab=beside]'); const pairs = await page.evaluate(() => window.__her.SHOW.filter((s) => s.clip).map((s) => s.id)); if (pairs.length !== ids.length - 1) fail(`only ${pairs.length} moves have a clip beside them`); let worst = 0;
  for (const id of pairs) { await hit(`#moves [data-id="${id}"]`); const d = await page.evaluate((i) => new Promise((ok) => { // what the clip really shows, each time it shows a new picture, against her own clock
      const H = window.__her, s = H.SHOW.find((x) => x.id === i), v = document.querySelector('#clip'); let n = 0, far = 0, end = setTimeout(() => ok([far, v.getBoundingClientRect().width, n]), 20000);
      const see = (_, m) => { const L = H.LENGTH[s.move], gap = Math.abs((m.mediaTime - s.clip.from) / s.clip.rate - H.at.t); if (++n > 2) far = Math.max(far, Math.min(gap, Math.abs(L - gap))); if (n >= 14) { clearTimeout(end); ok([far, v.getBoundingClientRect().width, n]); } else v.requestVideoFrameCallback(see); }; v.requestVideoFrameCallback(see); }), id);
    if (d[2] < 14) fail(`${id}: the clip showed only ${d[2]} pictures`); worst = Math.max(worst, d[0]); if (d[0] > .3) fail(`${id}: the clip is ${d[0].toFixed(2)} s out of step`); if (d[1] < 100) fail(`${id}: the clip is not on screen`); await shot(`beside-${id}`); }
  summaries.push(`[${name}] ready in ${load} ms; ${ends} of ${ids.length * 2} button presses played to the end on two cameras; all in order: ${order.slice(0, ids.length).join(', ')}; clips at most ${worst.toFixed(2)} s out of step`);
  const fps = await page.evaluate(() => new Promise((r) => { let n = 0; const t = performance.now(), f = () => { n++; performance.now() - t > 2000 ? r(n / 2) : requestAnimationFrame(f); }; f(); })); notes.push(`[${name}] ${fps.toFixed(0)} pictures a second (cloud, no graphics card)`);
  await hit('[data-tab=moves]'); await hit('.more a:first-child'); await page.waitForFunction(() => document.body.classList.contains('ready') && /first-try/.test(location.href), null, { timeout: 30000 }).catch(() => fail('the first try does not open')); await page.waitForTimeout(500); await shot('first-try'); await ctx.close();
}
