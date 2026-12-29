// Plays the Registry's night on the real page with real clicks (touches on a phone). Used by check.mjs and by registry-night-look.mjs.
export const wait = (ms) => new Promise((r) => setTimeout(r, ms));
export function driver(page, { phone = false, snap = async () => {}, log = () => {} } = {}) {
  const ev = (f, a) => page.evaluate(f, a), tap = (x, y) => (phone ? page.touchscreen.tap(x, y) : page.mouse.click(x, y)), D = {};
  const push = async (sel, ms = 15000) => { const l = page.locator(sel).first(); await l.waitFor({ state: 'visible', timeout: ms }); await l.scrollIntoViewIfNeeded(); await (phone ? l.tap({ timeout: ms }) : l.click({ timeout: ms })); };
  const screen = () => ev(() => window.__registry.screen), until = async (ids, ms = 30000) => { const t = Date.now(); while (Date.now() - t < ms) { const s = await screen(); if (ids.includes(s)) return s; await wait(60); } throw new Error(`waited for ${ids}, still at ${await screen()}`); };
  // one press on the ring: on the mark (good), or not at all
  async function press(good = true) { if (!(await page.locator('canvas.ring').count())) return false; if (!good) { await wait(100); return true; } const [x, y] = await ev(() => new Promise((ok) => { const f = () => { const c = document.querySelector('canvas.ring'); if (!c || c.done || c.left() < .03) { if (c) c.done = 1; ok([innerWidth / 2, innerHeight * .6]); } else requestAnimationFrame(f); }; f(); })); await tap(x, y); await wait(260); return true; }
  D.press = press; D.push = push; D.until = until; D.screen = screen;
  D.open = async (spy, preps, gifts) => { await push('#begin'); await until(['choose']); await wait(400); await snap('choose'); await push(`[data-spy=${spy}]`); await wait(500); await snap('chosen'); await push('#send'); await until(['prepare']); for (const p of preps) await push(`[data-prep=${p}]`); await wait(400); await snap('prepare'); await push('#prepare'); await until(['lend']); await wait(300); await snap('lend'); for (const g of gifts) await push(`[data-gift=${g}]`); await wait(200); await snap('lent'); await push('#go'); };
  D.reach = async (way, win = true) => {
    await until(['rules']); await wait(900); await snap('reach-rules'); await push(`[data-way=${way}]`); await until(['reach']); await wait(1200); await snap('reach-start'); const t0 = Date.now(); let k = 0;
    while (await screen() === 'reach' && Date.now() - t0 < 150000) {
      if (await press(win)) { await snap('reach-press'); continue; }
      const o = await ev((win) => { const { S: s, R } = window.__registry, c = document.querySelector('canvas.field'); if (!c?.world || !s?.me || s.over || s.ask) return null; const { T, off } = c.world(), b = c.getBoundingClientRect(), chase = s.ws.some((w) => w.mode === 'chase');
        const danger = (x, y) => { let q = 0; for (const w of s.ws) { if (w.down) continue; const d = Math.hypot(w.x - x - .5, w.y - y - .5); if (d < 1.3) q += 6; if (R.sees(s, w, x + .5, y + .5)) q += 9; else if (Math.hypot(w.x + Math.cos(w.a) * 1.6 - x - .5, w.y + Math.sin(w.a) * 1.6 - y - .5) < 2.2) q += 3; } return s.cover > 0 ? q * .15 : q; };
        const goal = win ? (s.pass ? [24.5, 2.5] : s.passAt) : (() => { const w = s.ws.filter((q) => !q.down).sort((a, z) => Math.hypot(a.x - s.me.x, a.y - s.me.y) - Math.hypot(z.x - s.me.x, z.y - s.me.y))[0]; return [w.x, w.y]; })(), p = R.route(s.me.x, s.me.y, ...goal, win ? danger : null), sum = p.slice(0, 4).reduce((a, [x, y]) => a + danger(x - .5, y - .5), 0), tg = R.target(s);
        if (tg && win && (!R.front(s, tg) || s.approach === 'straight') && !chase) return { strike: 1 }; if (win && !chase && sum > 14 && (s.waited = (s.waited ?? 0) + 1) < 25) return { hold: 1 }; if (sum <= 14) s.waited = 0; let q = p[Math.min(p.length - 1, 5)]; if (!q) return null; const vis = p.filter(([x, y]) => { const X = b.left + off[0] + x * T, Y = b.top + off[1] + y * T; return X > 8 && X < innerWidth - 8 && Y > b.top + 40 && Y < innerHeight - 130; }).slice(0, 6); q = vis[vis.length - 1] ?? q; return { at: [b.left + off[0] + q[0] * T, b.top + off[1] + q[1] * T] }; }, win);
      if (o?.strike) await push('#strike:enabled', 800).catch(() => {}); else if (o?.at) await tap(...o.at); if (++k === 12) await snap('reach-mid'); await wait(130);
    }
    await until(['after'], 20000); await wait(900); await snap('reach-after'); await push('#on');
  };
  D.convince = async (win = true) => {
    await until(['rules']); await wait(900); await snap('convince-rules'); await push('#start'); await until(['convince']); await wait(1300); await snap('convince-room'); let k = 0;
    if (win) for (const id of ['photo', 'mugs']) { await push(`[data-spot=${id}]`); await wait(250); } await snap('convince-looked'); await push('#talk'); await wait(500); await snap('convince-talk');
    while (true) { const s = await ev(() => { const { S: s, C } = window.__registry, g = document.querySelector('.gifts'), on = document.querySelector('#on'), go = [...(g?.querySelectorAll('.go') ?? [])].some((b) => b.id !== 'on'); if (on) return { on: 1 }; if (go) return { go: 1 }; if (!document.querySelector('.lines .say') && !document.querySelector('#ask')) return {}; const v = ['asylum', 'seduce', 'bargain', 'truth'].map((w) => [s.lastChance ? 0 : C.worth(s, w), w]).sort((a, b) => b[0] - a[0]); return { best: v[0][1], worst: v[3][1], ask: !!document.querySelector('#ask'), ready: C.mood(s) === 3, last: !!s.lastChance, word: !!document.querySelector('#word:not(.on)') && v[0][0] < 2, ear: !!document.querySelector('#ear') }; });
      if (s.on) break; if (s.go) { await push('.gifts .go'); await wait(120); continue; } if (!s.best) { await wait(80); continue; }
      if (win && s.ear) await push('#ear'); else if (s.ask && (win ? s.ready || s.last : 1)) await push('#ask'); else if (win && s.word) await push('#word'); else { await push(`[data-way=${win ? s.best : s.worst}]`); await wait(750); if (k++ < 2) await snap(`convince-${k}`); } await wait(100); }
    await wait(900); await snap('convince-after'); await push('#on');
  };
  D.yard = async (win = true) => {
    await until(['rules']); await wait(900); await snap('yard-rules'); await push('#start'); await until(['yard']); await wait(1000); await snap('yard-start'); let k = 0; const t0 = Date.now();
    while (await screen() === 'yard' && Date.now() - t0 < 150000) {
      if (await press(win)) { await snap('yard-press'); continue; } if (await page.locator('#back:visible').count()) { await snap('yard-ten'); await push(win ? '#back' : '#stand'); await wait(500); continue; }
      const o = await ev((win) => { const { S: s, Y } = window.__registry, c = document.querySelector('canvas.field'); if (!c?.spot || c.busy() || s.over || document.querySelector('canvas.ring')) return null; if (win && s.can.way) return { b: '#way' }; if (win && s.can.shot && Y.targets(s).length) { const t = Y.targets(s)[0]; return { b: '#shot', at: c.spot(t.x, t.y) }; } let p = win ? Y.through(s, 3, true)?.first : []; if (!p) p = [...Y.reach(s).values()].map((q) => q.p).filter((q) => q.length && q[q.length - 1][1] < 10).sort((a, b) => Y.path(...a[a.length - 1], ...Y.goal).length - Y.path(...b[b.length - 1], ...Y.goal).length)[0]; if (win && s.can.tireless && s.g.clock < 8) return { b: '#tireless' }; return p.length ? { at: c.spot(...p[p.length - 1]) } : { b: '#stay' }; }, win);
      if (!o) { await wait(80); continue; } if (o.b) await push(o.b); if (o.at) { await tap(...o.at); await wait(120); if (k++ === 1) await snap('yard-way'); if (phone && !o.b && await page.locator('#go').count()) await push('#go', 3000).catch(() => {}); } await wait(150);
    }
    await until(['after'], 20000); await wait(900); await snap('yard-after'); await push('#on');
  };
  D.hollis = async (win = true, keep = 'hush') => {
    await until(['rules']); await wait(900); await snap('hollis-rules'); await push('#start'); await until(['arrive']); await wait(600); await snap('hollis-arrive'); await until(['hollis'], 20000); let k = 0; const t0 = Date.now(), seen = new Set();
    while (await screen() === 'hollis' && Date.now() - t0 < 200000) {
      if (await page.locator('canvas.ring').count()) { if (k < 3) { await wait(300); await snap(`hollis-ring-${k}`); } await press(win); if (k < 4) await snap(`hollis-hit-${k}`); continue; }
      const o = await ev((win) => { const { S: s, HR } = window.__registry, b = document.querySelector('.hand [data-id]:not(:disabled)'); if (!b || !s?.now) return null; const v = { win: 3, even: 2, plain: 1, lose: 0 }, l = HR.choices(s).sort((a, z) => v[HR.outcome(s, z)] - v[HR.outcome(s, a)]); return { id: win ? l[0] : l[l.length - 1], g: s.now.g }; }, win);
      if (!o) { await wait(60); continue; } await wait(420); if (!seen.has(o.g)) { seen.add(o.g); await snap(`hollis-${o.g}`); } await push(`.hand [data-id=${o.id}]`); await wait(300); if (k++ < 2) await snap(`hollis-strip-${k}`);
    }
    const s = await until(['keep', 'after', 'ledger'], 20000); await wait(900); await snap(`hollis-${s}`); if (s === 'keep') await push(`[data-keep=${keep}]`); else await push('#on');
  };
  D.end = async (holder = 'akane') => { let s = await until(['hold', 'ledger', 'title'], 20000); if (s === 'title') return null; if (s === 'hold') { await wait(900); await snap('hold'); await push(`.holder[data-spy=${holder}]:enabled`).catch(() => push('.holder:enabled')); await until(['ledger']); } await wait(900); await snap('ledger'); return ev(() => { const n = window.__registry.n; return { verdict: window.__registry.verdict, exposure: n.exposure, reach: n.reach, convince: n.convince, yard: n.yard, hollis: n.hollis, kept: n.kept, holder: n.holder, times: window.__registry.times, wide: document.documentElement.scrollWidth - innerWidth }; }); };
  D.night = async ({ spy = 'sayo', preps = ['watch', 'yard'], gifts = ['luck', 'word', 'self', 'skin'], way = 'unseen', win = [1, 1, 1, 1] } = {}) => { await D.open(spy, preps, gifts); await D.reach(way, !!win[0]); await D.convince(!!win[1]); await D.yard(!!win[2]); await D.hollis(!!win[3]); return D.end(); };
  return D;
}
