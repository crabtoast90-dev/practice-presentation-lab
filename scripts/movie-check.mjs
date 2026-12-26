// The movie studio's check (movie.html): one whole movie by real clicks and typing, from founding the studio to the box office, with the trailer watched to its end; then a second one is started and keeps the studio but not the movie.
//   npm run check -- --only=movie [--device=laptop|phone]
import { join } from 'node:path';
import { playMovie, watchPage, watchText } from './movie-play.mjs';

export async function movieCheck({ browser, base, name, opts, failures, summaries, OUT, loadMs }) {
  const bad = [], context = await browser.newContext(opts), page = await context.newPage(), touch = !!opts.hasTouch; page.setDefaultTimeout(45000); watchPage(page, bad); await watchText(page);
  const t0 = Date.now(); await page.goto(new URL('movie.html', base).href); await page.waitForFunction(() => window.__movie?.ready); const load = Date.now() - t0; if (load > loadMs) bad.push(`took ${(load / 1000).toFixed(1)} s to open`);
  try {
    const s = await playMovie(page, { touch, bad, preview: true, shots: 5, combo: touch ? 'pc' : 'ah', tone: touch ? 'camp' : 'grim', words: { studio: 'Crooked Door Films', star: 'Mina Falconer', title: 'The Last Porch Light', tagline: 'Do not wave back.', lead: 'Hattie Crumb', premise: 'A night baker notices the street lamps have started following her home.' }, shot: (n) => page.screenshot({ path: join(OUT, `${name}-${n}.png`) }) });
    const text = s.reviews.flatMap((r) => r.lines).join(' '); for (const r of s.reviews) if (!['Crooked Door', 'Falconer', 'Porch Light', 'wave back', 'Hattie', 'night baker'].some((w) => r.lines.join(' ').includes(w))) bad.push(`${r.who} quotes nothing the player typed`); if (!text.includes('The Last Porch Light')) bad.push('no review names the movie');
    await (touch ? page.tap('#again') : page.click('#again')); const m = await page.evaluate(() => window.__movie.m); if (m.studio !== 'Crooked Door Films' || m.star !== 'Mina Falconer' || m.title || m.cut.length || m.topic) bad.push('a second movie does not start clean with the same studio and star');
    summaries.push(`[${name}] movie studio: opened in ${(load / 1000).toFixed(1)} s; one movie made by hand from the studio to ${s.open}; its trailer played ${s.played.toFixed(1)} of ${s.end.toFixed(1)} s, ${Math.round(s.wait)} ms after pressing Premiere, with sound for ${Math.round(s.heard * 100)}% of it; ${s.reviews.length} reviews, all quoting the player`);
  } catch (e) { bad.push(`stopped at "${await page.evaluate(() => window.__movie?.step).catch(() => '?')}": ${e.message.split('\n')[0]}`); await page.screenshot({ path: join(OUT, `${name}-stopped.png`) }).catch(() => {}); }
  for (const b of new Set(bad)) failures.push(`[${name}] movie: ${b}`); await context.close();
}
