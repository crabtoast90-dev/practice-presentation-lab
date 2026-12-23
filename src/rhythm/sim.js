// Rhythm fight rules. Pure: no clock, no sound, no picture. The page feeds it what happened to each note, in order, and draws the answer;
// the balance simulation (scripts/rhythm-sim.mjs) and the check feed it the same way, so they always agree.
export const makeNotes = (chart, level = 2) => chart.filter((n) => n[4] <= level).map(([t, lane, stage, build], id) => ({ id, t, lane, stage, build: !!build }));
// party: the job in each lane, or nothing for the fight as it was first scored, without jobs
const rulesOf = (D, party) => (party ? { ...D.rules, ...D.jobs.rules } : D.rules);
export function createFight(D, notes, mode = 'even', party = null) {
  const R = rulesOf(D, party), n = D.song.stages.map((_, s) => notes.filter((q) => q.stage === s).length), bars = n.map((k) => k * R.bossBar), hp = D.rules.partyHp * D.stats[mode].hp;
  return { mode, party_: party, R, run: [0, 0, 0, 0], guard: 0, guardMax: party ? D.jobs.guardian.cap * party.filter((j) => j === 'guardian').length * D.stats[mode].def : 0, soaked: 0, crits: 0, bestRun: 0, dealt: [0, 0, 0, 0], weight: D.rules.fullNotes / notes.length, n, bars, boss: bars.reduce((a, b) => a + b, 0), bossMax: bars.reduce((a, b) => a + b, 0), party: hp, partyMax: hp, over: null, streak: 0, best: 0, perfect: 0, good: 0, miss: 0, stray: 0,
    stages: n.map((k, s) => ({ build: notes.filter((q) => q.stage === s && q.build).length, hit: 0, miss: 0, buildHit: 0, buildMiss: 0, charge: 0, tier: null, damage: 0, lanes: [0, 0, 0, 0] })) };
}
// err = press time minus note time in ms
export const judge = (D, err) => (Math.abs(err) <= D.press.perfectMs ? 'perfect' : Math.abs(err) <= D.press.goodMs ? 'good' : err < 0 && err >= -D.press.earlyMs ? 'early' : null);
// between a build's last note and the first note after the drop nothing is due, so pressing is free
export const resting = (D, t) => D.song.stages.some((s, i) => { const T = (s.drop - D.song.fromBar) * D.barMs; return t > T - D.chart.lastBeforeDrop * D.beatMs + D.press.goodMs && t < T + (D.song.stages[i + 1] ? (D.song.stages[i + 1].from - s.drop) * D.barMs - D.press.earlyMs : 1e9); }) || t < -D.press.earlyMs;
const left = (f, stage) => f.bars.slice(stage + 1).reduce((a, b) => a + b, 0);       // health that belongs to the drops after this one
export function note(D, f, q, v) { // one note settled: perfect, good, or anything else = missed. Returns what it did.
  if (f.over) return { damage: 0, hurt: 0 };
  const st = f.stages[q.stage], S = D.stats[f.mode];
  if (v === 'perfect' || v === 'good') {
    f[v]++; f.streak++; f.best = Math.max(f.best, f.streak); st.hit++; st.lanes[q.lane]++; if (q.build) st.buildHit++; f.run[q.lane]++;
    const job = f.party_?.[q.lane], did = job ? work(D, f, st, q.lane, job, v) : { power: S.atk * D.rules.hit * (v === 'perfect' ? 1 : D.rules.good) };
    const stop = left(f, q.stage) + f.bars[q.stage] * D.rules.floor, damage = Math.max(0, Math.min(did.power, f.boss - stop)); f.boss -= damage; f.dealt[q.lane] += did.power; return { ...did, job, damage, hurt: 0 };
  }
  const broke = f.run[q.lane]; f.miss++; f.streak = 0; f.run[q.lane] = 0; st.miss++; if (q.build) st.buildMiss++;
  const blow = (f.R.bossHit * f.weight) / S.def, soak = f.party_ ? Math.min(f.guard, blow * D.jobs.guardian.share) : 0, hurt = blow - soak; f.guard -= soak; f.soaked += soak; f.party = Math.max(0, f.party - hurt); if (f.party <= 1e-9) { f.party = 0; f.over = 'fell'; } return { damage: 0, hurt, soak, broke, job: f.party_?.[q.lane] };
}
function work(D, f, st, lane, job, v) { // what one hit does, by the job of the lane it was in
  const J = D.jobs[job], S = D.stats[f.mode], fine = (v === 'perfect' ? 1 : D.rules.good) * f.R.hits; let power = S.atk * J.hit * fine;
  if (job === 'striker') { const run = Math.min(f.run[lane] - 1, J.cap); f.bestRun = Math.max(f.bestRun, f.run[lane]); return { power: S.atk * (J.hit + J.step * run) * fine, run: f.run[lane], full: run === J.cap }; }
  if (job === 'marksman') { const crit = v === 'perfect'; if (crit) { f.crits++; power *= J.crit * (f.R.weak || 1); } return { power, crit }; }
  if (job === 'guardian') { f.guard = Math.min(f.guardMax, f.guard + J.guard * S.def * f.weight); return { power, guard: f.guard }; }
  st.charge += J.charge * S.mag * f.weight; return { power, charge: st.charge };
}
export function stray(D, f) { // a press in a lane with nothing coming: a scratch, so hammering every key on the beat does not win
  if (f.over) return { hurt: 0 }; f.stray++; f.streak = 0; const hurt = (D.rules.strayHit * f.weight) / D.stats[f.mode].def; f.party = Math.max(0, f.party - hurt); if (f.party <= 1e-9) { f.party = 0; f.over = 'fell'; } return { hurt };
}
export const buildAcc = (st) => st.buildHit / st.build;                             // how cleanly the build was played
export const meter = (st) => Math.min(1, st.buildHit / st.build + st.charge);         // the build meter: that, plus what the Sparks put in. It decides the payoff
export const tierOf = (D, acc) => D.rules.tiers.reduce((a, t, i) => (acc >= t.from - 1e-9 ? i : a), 0);
export function drop(D, f, stage) { // the payoff. It may finish several bars if the party is behind, but never eats into a bar that belongs to a later drop.
  const st = f.stages[stage]; if (f.over || st.tier !== null) return null;
  st.tier = tierOf(D, meter(st)); const before = f.boss, power = D.rules.tiers[st.tier].power * f.n[stage] * D.stats[f.mode].atk;
  f.boss = Math.max(left(f, stage), f.boss - power); if (f.boss < 1e-6) f.boss = 0; st.damage = power; st.took = before - f.boss; // damage = how hard the blow was; took = what the bars had left to lose
  if (f.boss <= 0) f.over = 'win'; else if (stage === f.bars.length - 1) f.over = 'standing';
  return { tier: st.tier, damage: st.damage, win: f.over === 'win' };
}
// how many health bars are left, and how full the one in front is
export function barsLeft(f) { let h = f.boss, i = f.bars.length - 1; while (i >= 0 && h > f.bars[i] + 1e-9) h -= f.bars[i--]; return { left: f.boss > 0 ? f.bars.length - i : 0, fill: i >= 0 ? h / f.bars[i] : 1 }; }
export const accuracy = (f) => (f.perfect + f.good) / Math.max(1, f.perfect + f.good + f.miss);

// ---- a made-up player who hits a given share of notes: better on some stretches than others, a little worse in the builds, misses come in clumps
export function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export function player(notes, skill, r) { // 'slip' = missed because the wrong key was pressed, which also costs a stray press
  const g = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(6.2832 * r()), day = 0.02 * g(), room = Math.min(1, (1 - skill) / 0.2), form = {}, sharp = Math.max(0.15, Math.min(0.9, skill - 0.2)); let was = true;
  return notes.map((q, i) => { const k = q.stage * 2 + (q.build ? 1 : 0); form[k] ??= 0.05 * room * g(); const p = Math.max(0.02, Math.min(0.995, skill + day + form[k] + (q.build ? -0.03 : 0.025) * room)), hit = i && r() < 0.15 ? was : r() < p; was = hit; return hit ? (r() < sharp ? 'perfect' : 'good') : r() < 0.4 ? 'slip' : 'miss'; });
}
export function play(D, notes, mode, verdicts, party = null) { // a whole fight from a list of verdicts, one per note in order of time
  const f = createFight(D, notes, mode, party); let s = 0;
  for (const [i, q] of notes.entries()) { while (s < q.stage) drop(D, f, s++); if (f.over) break; note(D, f, q, verdicts[i]); if (verdicts[i] === 'slip') stray(D, f); }
  while (!f.over && s < f.bars.length) drop(D, f, s++);
  return f;
}
