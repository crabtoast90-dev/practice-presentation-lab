// Plays a whole night of registry-cards.html with real clicks or taps, to the last page.
export async function playNight(page, { spy, lent, preps, touch, shot = async () => {}, wise = true, holder = 'akane' }) {
  const tap = async (s) => { const l = page.locator(s).first(); await (touch ? l.tap() : l.click()); }, on = (p) => page.waitForFunction((q) => window.__registry.page === q && !window.__registry.busy, p), seen = { uses: new Set(), looked: 0, exchanges: 0 };
  const fits = async (w) => { const o = await page.evaluate(() => { const bad = []; if (document.documentElement.scrollWidth > innerWidth + 1) bad.push('page wider than the screen'); for (const c of document.querySelectorAll('.card')) { if (c.scrollHeight > c.clientHeight + 2) bad.push(`${c.querySelector('strong').textContent} cut off`); } return bad; }); if (o.length) throw new Error(`${w}: ${o.join('; ')}`); };
  await shot('title'); await tap('[data-to=who]'); await shot('who'); await tap(`[data-spy=${spy}]`); for (const g of lent) await tap(`[data-lend=${g}]`); await fits('lend'); await shot('lend'); await tap('[data-to=prepare]'); for (const p of preps) await tap(`[data-prep=${p}]`); await shot('prepare'); await tap('[data-to=brief]'); await on('brief');
  if (await page.locator('.learn [data-foe]').count()) { await tap('.learn [data-foe]'); if (await page.locator('.hand .v').count() !== 5) throw new Error('briefing: no look-up'); } await fits('brief'); await shot('brief');
  await tap('[data-to=swap]'); await on('lend'); await tap('[data-to=brief]'); await on('brief'); await tap('[data-to=night]'); await on('play');
  for (const enc of ['watchers', 'reyes', 'yard', 'hollis']) {
    await page.waitForFunction((e) => window.__registry.N.E?.id === e, enc); await fits(enc); await shot(`${enc}-start`); let k = 0;
    while (await page.evaluate(() => window.__registry.page) === 'play') {
      if (++k > 24) throw new Error(`${enc} does not end`); const s = await page.evaluate(() => { const N = window.__registry.N, E = N.E; return { pending: E.pending, known: E.foes.filter((f) => N.known.has(f)), first: E.first }; });
      if (s.pending) seen.uses.add(s.pending); if (s.pending === 'name') { await shot('name'); await tap('[data-name=guile]'); continue; }
      if (s.known.length && !s.pending && s.first !== 'foe') { await tap(`.foes [data-foe=${s.known[0]}]`); const n = await page.locator('.hand .v').count(); if (n < await page.locator('.hand .card').count()) throw new Error(`${enc}: a seen card cannot be looked up against the whole hand`); seen.looked++; await fits(`${enc} look-up`); if (seen.looked === 1) await shot('lookup'); await tap(`.foes [data-foe=${s.known[0]}]`); }
      const pick = await page.evaluate((w) => { const { N, R, forecast } = window.__registry, E = N.E, l = E.hand.filter((c) => !(E.pending && c === E.x.mine)), foe = E.pending ? [E.x.foe] : E.first === 'foe' ? E.foeShown : E.foes, v = (c) => foe.reduce((s, f) => { const o = forecast(c, f, E.pending ? E.x.first : E.first); return s + (o.guess ? { likely: .9, even: .5, unlikely: .1 }[o.guess] : +o.win); }, 0); l.sort((a, b) => (w ? v(b) - v(a) : v(a) - v(b))); return { c: l[0], rest: l.slice(1), n: R.showsNeeded(N, l[0]) }; }, wise);
      await tap(`.hand [data-pick=${pick.c}]`); await fits(`${enc} chosen`); if (k === 1) await shot(`${enc}-chosen`); for (let i = 0; i < pick.n; i++) await tap(`.hand [data-pick=${pick.rest[i]}]`);
      await tap('[data-play]'); await page.waitForFunction(() => !window.__registry.busy); seen.exchanges++; if (await page.evaluate(() => !document.querySelector('.last') && window.__registry.page === 'play' && !window.__registry.N.E.pending)) throw new Error('the last result is not on the table');
    }
    await on('after'); await shot(`${enc}-after`); await tap('.verdict .go');
  }
  const N = await page.evaluate(() => { const n = window.__registry.N; return { over: n.over, convinced: n.convinced, done: n.done.map((d) => `${d.id} ${d.end} ${d.me}:${d.foe}`), lost: n.done.flatMap((d) => d.log.filter((x) => !x.win)).length }; });
  if (N.over === 'home') { await on('prize'); await fits('prize'); await shot('prize'); await tap('[data-prize=hush]'); if (N.convinced) { await on('holder'); await shot('holder'); await tap(`[data-holder=${holder}]`); } }
  await on('end'); await shot('end'); if (await page.locator('.end .learn article').count() !== 2) throw new Error('the last page does not show both preparations'); if (await page.locator('.end .lost li').count() !== N.lost) throw new Error('the last page does not list every lost exchange'); await fits('end');
  await tap('[data-to=again]'); await on('who'); return { ...N, uses: [...seen.uses], looked: seen.looked, exchanges: seen.exchanges };
}
