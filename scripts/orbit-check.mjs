// The orbit combat toy's check: every version of every matchup played to the end from real clicks, the same fight in all four, pause and every speed, moving planets by hand, the results panel, sound, and an untouched real-time run.
//   npm run check -- --only=orbit [--device=laptop|phone]
import { join } from 'node:path';
import { MATCHUPS, WORLDS } from '../src/orbit/data.js';
import { permutations, simulate } from '../src/orbit/sim.js';

export async function orbitCheck({ browser, base, name, opts, failures, summaries, log, OUT, loadMs }) {
  const touch = !!opts.hasTouch, fail = (m) => failures.push(`[${name}] orbit: ${m}`), lengths = [];
  const open = async (label, q) => {
    const context = await browser.newContext(opts), page = await context.newPage(); page.setDefaultTimeout(60000);
    page.on('console', (m) => { log.push(`[${name} ${label}] console.${m.type()}: ${m.text()}`); if (m.type() === 'error') fail(`${label}: ${m.text()}`); }); page.on('pageerror', (e) => fail(`${label}: page error: ${e.message}`)); page.on('response', (r) => { if (r.status() >= 400) fail(`${label}: HTTP ${r.status()} ${r.url()}`); });
    const t0 = Date.now(); await page.goto(new URL('orbit.html' + q, base).href); await page.waitForFunction(() => window.__orbit?.ready); const load = Date.now() - t0; if (load > loadMs) fail(`${label}: took ${(load / 1000).toFixed(1)} s to open`);
    const tap = async (s) => { const el = page.locator(s).first(); await (touch ? el.tap() : el.click()); }, poke = (x, y) => (touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y));
    return { context, page, load, tap, poke, st: () => page.evaluate(() => window.__orbit.state()), adv: (ms, step) => page.evaluate(([a, b]) => window.__orbit.advance(a, b), [ms, step ?? 1000 / 60]), where: (id) => page.evaluate((i) => window.__orbit.where(i), id), shot: (n) => page.screenshot({ path: join(OUT, `${name}-${n}.png`) }) };
  };
  const inside = async (page, what) => { const bad = await page.evaluate(() => { const o = window.__orbit, { w, h } = o.view, out = o.view.all.filter((p) => p.x - p.r < 0 || p.x + p.r > w || p.y - p.r < 0 || p.y + p.r > h).map((p) => p.id); const c = o.state().mode === 'setup' && document.getElementById('card').getBoundingClientRect(); if (c) out.push(...o.view.all.filter((p) => p.x + p.r > c.left && p.x - p.r < c.right && p.y + p.r > c.top && p.y - p.r < c.bottom).map((p) => p.id + ' behind the help panel')); if (document.documentElement.scrollWidth > w + 1) out.push('page spills sideways'); for (const b of document.querySelectorAll('button')) { const r = b.getBoundingClientRect(); if (r.width && !b.closest('#end') && (r.left < -1 || r.right > w + 1 || r.bottom > h + 1)) out.push('button off screen: ' + b.textContent); } return out; }); if (bad.length) fail(`${what}: ${bad.join(', ')}`); };

  async function matchup(m) {
    const { context, page, tap, poke, st, adv, where, shot } = await open(m.id, '?test'); await tap(`[data-m=${m.id}]`); await page.waitForFunction((id) => window.__orbit.ready && window.__orbit.state().match === id, m.id); await adv(50); await shot(`${m.id}-0-arrange`); await inside(page, `${m.id} before the fight`);
    const words = await page.evaluate(() => document.body.innerText); if (/cool.?down|\byears?\b/i.test(words)) fail(`${m.id}: a banned word is on the page`);
    const truth = simulate(m, { mine: m.mine, theirs: m.theirs });
    for (const v of 'ABCD') {
      if (v !== 'A') { await tap('#end [data-act=arrange]'); await adv(50); }  await tap(`#versions [data-v=${v}]`); await tap('[data-act=start]'); let s = await st(); if (s.mode !== 'fight' || s.version !== v) fail(`${m.id} ${v}: did not start`);
      const at = [6, 15, 28, 45]; let real = 0, most = 0, moments = new Set(), shotAt = 0; const step = async (sec) => { const r = await page.evaluate((n) => { const kinds = new Set(); let most = 0; for (let i = 0; i < n; i++) { window.__orbit.advance(100, 50); const s = window.__orbit.state(); most = Math.max(most, s.live); if (s.moment) kinds.add(s.moment); } return { most, kinds: [...kinds] }; }, Math.round(sec * 10)); most = Math.max(most, r.most); r.kinds.forEach((k) => moments.add(k)); real += sec; };
      while (real < 110) { await step(.5); if (real >= at[shotAt]) { await shot(`${m.id}-${v}-${at[shotAt]}s`); await inside(page, `${m.id} ${v} at ${at[shotAt]} s`); shotAt++; } s = await st(); if (s.mode === 'over') break;
        if (real === 10) { await tap('[data-act=pause]'); const a = (await st()).real; await adv(500); if ((await st()).real !== a) fail(`${m.id} ${v}: pause does not hold`); await tap('[data-act=pause]'); await tap('[data-speed="0.5"]'); const b = (await st()).real; await adv(1000); const d = (await st()).real - b; if (Math.abs(d - .5) > .06) fail(`${m.id} ${v}: half speed ran ${d.toFixed(2)} s in one`); await tap('[data-speed="1"]'); real += .5; } }
      if (s.mode !== 'over') { fail(`${m.id} ${v}: never ended`); break; } if (s.winner !== truth.winner || s.acted !== truth.acts.length) fail(`${m.id} ${v}: not the same fight as the rules`); if (s.real < 45 || s.real > 76) fail(`${m.id} ${v}: ran ${s.real.toFixed(0)} s`); lengths.push(`${m.id} ${v} ${s.real.toFixed(0)}`);
      if ((v === 'C') !== moments.size > 0) fail(`${m.id} ${v}: slow moments seen: ${[...moments]}`); if (v === 'D' && most > 1) fail(`${m.id} D: ${most} actions at once`);
      const end = await page.locator('#end').innerText(); for (const w of ['Did the most', 'Turning point', 'lost']) if (!end.includes(w)) fail(`${m.id} ${v}: results lack "${w}"`); if (/undefined|NaN/.test(end)) fail(`${m.id} ${v}: broken results text`); if (v === 'B') await shot(`${m.id}-${v}-end`);
    }
    // Move planets by hand into a winning arrangement and win with it.
    const best = permutations(m.mine).find((o) => simulate(m, { mine: o, theirs: m.theirs }).winner === 'mine'); await tap('#end [data-act=arrange]'); await adv(50);
    for (const [ring, id] of best.entries()) {
      if ((await st()).order[ring] === id) continue; const [x, y] = await where(id), [tx, ty] = await page.evaluate((r) => window.__orbit.ringSpot(r), ring);
      if (touch) { if ((await st()).picked) { await page.touchscreen.tap(4, 110); } await poke(x, y); await adv(50); if (ring === 0) await shot(`${m.id}-picked`); if ((await st()).picked !== id) { fail(`${m.id}: tapping ${id} did not pick it`); break; } await poke(...await page.evaluate((r) => { const v = window.__orbit.view, [cx, cy] = v.hub.mine; for (let a = 0; a < 6.3; a += .05) { const x = cx + Math.cos(a) * v.radius(r), y = cy + Math.sin(a) * v.radius(r); if (!v.planetAt(x, y) && document.elementFromPoint(x, y)?.id === 'front') return [x, y]; } return [cx, cy]; }, ring)); }
      else { await page.mouse.move(x, y); await page.mouse.down(); await page.mouse.move((x + tx) / 2, (y + ty) / 2, { steps: 4 }); await page.mouse.move(tx, ty, { steps: 4 }); await adv(50); if (ring === 0) await shot(`${m.id}-dragging`); await page.mouse.up(); } await adv(50);
      if ((await st()).order[ring] !== id) { fail(`${m.id}: could not move ${WORLDS[id].name} to ring ${ring + 1}`); break; }
    }
    await tap('[data-act=start]'); await adv(110000, 50); const s = await st(); if (s.winner !== 'mine') fail(`${m.id}: the good arrangement did not win`); if (truth.winner !== 'theirs') fail(`${m.id}: the lazy arrangement does not lose`); await shot(`${m.id}-won`); await context.close();
  }
  // Faster speeds: the same fight, sooner; C's slow moments keep their full length.
  async function speeds() {
    const { context, page, tap, st, adv, shot } = await open('speeds', '?test'), was = {};
    for (const v of 'ACD') for (const x of [1, 2, 4]) {
      if ((await st()).mode === 'over') await tap('#end [data-act=arrange]'); await tap(`#versions [data-v=${v}]`); if ((await st()).mode !== 'fight') await tap('[data-act=start]'); await tap(`[data-speed="${x}"]`);
      const r = await page.evaluate(() => { let t = 0, slow = 0; while (window.__orbit.state().mode !== 'over' && t < 120) { window.__orbit.advance(50, 25); t += .05; if (window.__orbit.state().moment) slow += .05; } const s = window.__orbit.state(); return { t, slow, winner: s.winner, acted: s.acted }; }); if (x === 1) was[v] = r;
      if (r.t >= 120 || r.winner !== was[v].winner || r.acted !== was[v].acted) fail(`${v} at ${x} times: not the same fight`); if (x > 1 && (r.t - r.slow) > (was[v].t - was[v].slow) / x * 1.25 + 2) fail(`${v} at ${x} times took ${r.t.toFixed(0)} s, against ${was[v].t.toFixed(0)}`); if (v === 'C' && Math.abs(r.slow - was.C.slow) > 1.2) fail(`C at ${x} times: slow moments ${r.slow.toFixed(1)} s, against ${was.C.slow.toFixed(1)}`); lengths.push(`speed-test ${v} x${x} ${r.t.toFixed(0)}`);
    }
    await tap('#end [data-act=arrange]'); await tap('#versions [data-v=C]'); await tap('[data-act=start]'); await tap('[data-speed="2"]'); await adv(7000); await shot('twice'); await inside(page, 'at 2 times'); await context.close();
  }
  // As a player gets it: real clock, sound on.
  async function live() {
    const { context, page, load, tap, st, shot } = await open('live', ''); await tap('[data-v=C]'); await tap('[data-act=start]');
    const r = await page.evaluate(() => new Promise((ok) => { let last = performance.now(), n = 0, worst = 0; const t0 = last, f = (t) => { n++; if (t - t0 > 1000) worst = Math.max(worst, t - last); last = t; if (t - t0 > 14000) ok({ fps: n / 14, worst }); else requestAnimationFrame(f); }; requestAnimationFrame(f); }));
    const s = await st(), audio = await page.evaluate(() => ({ state: window.__orbit.sound.ctx.state, takes: Object.values(window.__orbit.sound.buffers).flat().length })); if (audio.state !== 'running' || audio.takes !== 39) fail(`live: sound ${audio.state}, ${audio.takes} of 39 takes`); if (s.t < 8) fail(`live: only ${s.t.toFixed(1)} s of fight in 14 s`); if (r.worst > 1000) fail(`live: stood still for ${r.worst.toFixed(0)} ms`); await shot('live');
    summaries.push(`[${name}] orbit live: opened in ${(load / 1000).toFixed(1)} s, ${r.fps.toFixed(0)} frames a second without a graphics card, longest wait ${r.worst.toFixed(0)} ms, sound ${audio.state}`); await context.close();
  }
  await Promise.all([...MATCHUPS.map(matchup), speeds()]); await live(); summaries.push(`[${name}] orbit: lengths in seconds ${lengths.sort().join(', ')}`);
}
