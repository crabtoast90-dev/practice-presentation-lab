// The probes show where they are going while the years wait (Brian, 2026-12-31, kickoff 69): src/galaxy4/probes.js says where a resting probe will fly to, the map and the Probes box show it.
//   node scripts/galaxy4-heading.mjs [--years=90]     (part probes of the check runs it to year 30, and looks at the same on the page)
// Whole games: before every step the page's question is asked; afterwards the probes must have gone exactly there, and the question must have left the game as it was.
import { fileURLToPath } from 'node:url';
const arg = (k, d) => +(process.argv.find((a) => a.startsWith(`--${k}=`))?.split('=')[1] ?? d), GAMES = [{ seed: 5, size: 'standard', foes: 'even' }, { seed: 11, size: 'large', foes: 'even' }];
export async function headings(years = 30) {
  const R = await import('../src/galaxy4/game.js'), { makeBrain, think } = await import('../src/galaxy4/brain.js'), { heading } = await import('../src/galaxy4/probes.js'), L = [];
  for (const o of GAMES) {
    const G = R.newGame({ ...o, auto: true }), me = G.sys[0], brains = G.sys.map((s) => makeBrain(s.side, s.side ? {} : { mix: true })); G.auto = true; let asked = 0, kept = 0, still = 0, late = 0, touched = 0; const wrong = [];
    while (!G.over && G.t < years) {
      const idle = me.probes.filter((p) => !p.path.length && !p.leg).map((p) => p.n), before = idle.length && R.pack(G), H = idle.length ? heading(G) : []; if (before && R.pack(G) !== before) touched++;
      R.tick(G, .05); G.news.length = 0;
      for (const n of idle) { const p = me.probes[n], h = H.find((q) => q.n === n), gone = p.path.length > 0; asked++; if (!h && !gone) still++; else if (h && !gone && (p.next ?? 0) > G.t) late++; /* it looks again within half a year */ else if (h && gone && p.to === h.to && p.path.join() === h.path.join()) kept++; else wrong.push(`year ${G.t.toFixed(2)}: probe ${n + 1} was to fly to ${h?.to ?? 'nowhere'}, and flies to ${p.to}`); }
      for (const b of brains) think(G, b);
    }
    L.push([!touched, `${o.size}: asking where the probes will go changes nothing in the game (${touched} times it did)`], [kept >= 2 && wrong.length === 0, `${o.size}, seed ${o.seed}, to year ${years}: a resting probe was looked at ${asked} times: ${kept} flew where the map had said, ${late} were about to, ${still} had nowhere to go, ${wrong.length} went elsewhere${wrong.length ? ` (${wrong.slice(0, 3).join('; ')})` : ''}`]);
  }
  return L;
}
export async function headingPage({ open, fits, fail, name, summaries, browser, opts, base }) {
  const bad = (c, m) => c && fail(`probes' way: ${m}`), T = await open('way', 'galaxy-4.html?test&q=low&go&notips&seed=5'), { page, adv, shot } = T, Q = (f, a) => page.evaluate(f, a);
  // What is drawn: the dotted ways of probes in one picture, by the place they end at; and what the box says
  const seen = (p = page) => p.evaluate(() => { const g = window.__galaxy, v = g.view, me = g.G.sys[0], L = [], own = Object.hasOwn(v, 'trail'), f = v.trail; v.trail = function (u, ...a) { if (u.n != null && !u.rings) L.push([u.n, u.path.at(-1) ?? u.leg?.b]); return f.call(this, u, ...a); }; g.advance(40, 40); if (own) v.trail = f; else delete v.trail; return { t: g.G.t, paused: g.state().paused, L: L.sort((a, b) => a[0] - b[0]), box: document.querySelector('#probes small').textContent, going: me.probes.map((p) => p.path.at(-1) ?? p.leg?.b ?? null) }; });
  await adv(200); const a = await seen(); bad(a.t !== 0 || !a.paused || a.L.length !== 2 || a.box !== 'both exploring', `year 0 shows ${JSON.stringify(a)}`); await fits(page, 'way'); await shot('probes-way-year0');
  const card = await Q((id) => { window.__galaxy.nodeCard(id); window.__galaxy.advance(60); const t = document.querySelector('#pop').innerText; document.querySelector('#pop .x')?.click(); return t; }, a.L[0][1]); bad(!/A probe flies here as soon as time runs/.test(card), `the card of the place says "${card.replace(/\s+/g, ' ')}"`); await page.keyboard.press('Escape');
  await Q(() => window.__galaxy.go()); await adv(240); const b = await seen(); bad(!(b.t > 0) || JSON.stringify(b.going) !== JSON.stringify(a.L.map((x) => x[1])), `the map said ${JSON.stringify(a.L)}, the probes fly to ${JSON.stringify(b.going)}`);
  // At rest after an arrival, with the years waiting; then with nothing left to look at
  const rest = () => Q(() => { const g = window.__galaxy, G = g.G; if (!g.state().paused) document.querySelector('#goon').click(); for (const p of G.sys[0].probes) { const n = G.nodes[p.path.at(-1) ?? p.leg?.b ?? p.at]; Object.assign(p, { at: n.id, x: n.x, y: n.y, leg: null, path: [], queue: [], goal: null, to: null, next: G.t + .5 }); } });
  await rest(); await adv(60); const c = await seen(); bad(!c.paused || c.L.length !== 2 || c.box !== 'both exploring' || c.going.some((x) => x != null), `at rest after an arrival: ${JSON.stringify(c)}`); await shot('probes-way-arrived');
  const save = await Q(() => { const g = window.__galaxy; return JSON.stringify({ G: g.R.pack(Object.assign(g.G, { t: 12 })), brains: g.brains, stats: g.stats, year: 12, score: 0 }); }), want = (await seen()).L;
  await Q(() => { for (const n of window.__galaxy.G.nodes) { n.seen[0] = true; n.known[0] = true; if (n.type === 'beacon') (n.read ??= [])[0] = true; } }); await adv(60); const d = await seen(); bad(d.L.length || d.box !== 'nothing in reach', `with nothing left to look at: ${JSON.stringify(d)}`); await T.context.close();
  // A kept game opened again, the way a person does it
  const context = await browser.newContext(opts), k = await context.newPage(); k.on('pageerror', (e) => fail(`probes' way: kept game: ${e.message}`)); await k.addInitScript((t) => localStorage.setItem('galaxy4.game.1', t), save); await k.goto(new URL('galaxy-4.html?notips&q=low', base).href); await k.waitForFunction(() => window.__galaxy?.ready); await k.locator('[data-act=again]').click(); await k.waitForFunction(() => window.__galaxy.G); const e = await seen(k); bad(!e.paused || e.box !== 'both exploring' || JSON.stringify(e.L) !== JSON.stringify(want), `a kept game opens with ${JSON.stringify(e)}, it was left with ${JSON.stringify(want)}`); await context.close();
  summaries.push(`${name} probes' way: shown in year 0 and flown, at rest after an arrival, in a kept game opened again; "nothing in reach" only with nothing left`);
}
if (process.argv[1] === fileURLToPath(import.meta.url)) { let red = 0; for (const [good, say] of await headings(arg('years', 90))) { console.log(good ? 'ok  ' : 'BAD ', say); red += !good; } process.exit(red ? 1 : 0); }
