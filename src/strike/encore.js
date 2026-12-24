// Version I's streak moves: which beats they hit on. Pure: no clock, no sound, no screen.
// Land 2, 3, 4 or 5 drops in a row and she performs a move in the bars that follow. Its blows sit on the hardest accents the song
// itself has there (song-accents.json, measured), and the last blow lands on the strongest bar line in reach.
import ACC from './song-accents.json' with { type: 'json' };
export const tierOf = (D, chain) => (D.chain && chain >= 2 ? Math.min(chain, 5) : 0);
export function planMove(T, drop, acc = ACC) { // T = the tier's numbers (data.js), drop = the bar of the song she just landed on. Beats are counted from the drop
  const a = acc[drop], last = T.bars.reduce((x, b) => (a[b * 8] > a[x * 8] ? b : x)) * 8, from = T.from * 2, to = last - T.hush * 2, got = [];
  // the hardest eighths first, never closer together than the tier allows
  for (const s of Array.from({ length: Math.max(0, to - from) }, (_, i) => from + i).sort((x, y) => a[y] + (y % 2 ? 0 : 1.5) - a[x] - (x % 2 ? 0 : 1.5) || x - y)) if (got.length < T.hits && got.every((g) => Math.abs(g - s) >= T.gap)) got.push(s);
  got.sort((x, y) => x - y);
  const n = got.length, small = Math.round((T.damage * (1 - T.lastShare)) / n), hits = got.map((s) => ({ b: s / 2, dmg: small, hard: a[s] }));
  hits.push({ b: last / 2, dmg: T.damage - small * n, last: true, hard: a[last] });
  return { hits, first: hits[0].b, last: last / 2, end: last / 2 + T.after, total: T.damage };
}
