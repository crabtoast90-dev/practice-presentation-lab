// Lays out the timetable of a matchup: laps are whole numbers of one beat, and first actions are placed so that no two planets, on either side, ever act on the same beat. Whatever the arrangement, actions are therefore at least one beat apart.
//   node scripts/orbit-tune.mjs 4|5 [seed]
const n = +process.argv[2], laps = [12, 18, 24, 36, 42].slice(0, n), BEAT = .62;
let seed = 7919 * (+(process.argv[3] ?? 1)); const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
let best = { score: 1e9 };
for (let k = 0; k < 400000; k++) {
  const first = [0, 1].map(() => laps.map((l) => 3 + Math.floor(rnd() * (l - 3)))), used = new Map(); let ok = true;
  for (const s of [0, 1]) laps.forEach((l, i) => { for (let t = first[s][i]; t < 126 * 2 && ok; t += l) { if (used.has(t)) ok = false; used.set(t, s); } });
  if (!ok) continue;
  const ts = [...used.keys()].filter((t) => t < 126).sort((a, b) => a - b); let score = 0;
  for (let i = 1; i < ts.length; i++) { score += (ts[i] - ts[i - 1]) ** 2; if (used.get(ts[i]) === used.get(ts[i - 1])) score += 1.5; } // even spacing, sides alternating
  const mean = (s) => first[s].reduce((a, f, i) => a + f / laps[i], 0); score += 40 * Math.abs(mean(0) - mean(1)); // neither side starts ahead
  if (score < best.score) best = { score, first, count: ts.length };
}
console.log(JSON.stringify(best)); console.log(best.first.map((f) => JSON.stringify(f)).join('  '));
