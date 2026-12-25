// npm run sim: plays the strike fight 2,000 times per kind of player and writes BALANCE.md.
import { writeFileSync } from 'node:fs';
import { STRIKE } from '../src/strike/data.js';
import { createFight, resolveCombo, enemyTurn, rand, rulesFor, streakMove } from '../src/strike/sim.js';
import { planMove, tierOf } from '../src/strike/encore.js';
import { nextEntry, nextNew, freeAfter } from '../src/strike/chart.js';
import { settle, freeFrom } from '../src/strike/levels.js';
import { gate, choose, toDrop } from '../src/strike/song-path.js';
const PLAYERS = { perfect: [0, 0, 0], good: [0, 36, 0.02], sloppy: [20, 70, 0.08], mashing: [-200, 80, 0] };
const TARGET = { perfect: [100, 100], good: [80, 100], sloppy: [0, 45], mashing: [0, 5] };
const bell = (r) => Math.sqrt(-2 * Math.log(1 - rand(r))) * Math.cos(2 * Math.PI * rand(r));
let ok = true; const table = (D) => { const rows = [];
for (const [who, [bias, sd, skip]] of Object.entries(PLAYERS)) for (const id of ['three', 'five']) {
  const r = { rng: 11 }; let wins = 0, turns = 0, full = 0, combos = 0;
  for (let i = 0; i < 2000; i++) {
    let s = createFight(D, i + 1);
    while (!s.over) {
      const c = resolveCombo(D, s, id, D.combos[id].damage.map(() => (rand(r) < skip ? null : bias + sd * bell(r))));
      s = c.state; combos++; full += c.complete; turns++;
      if (!s.over) s = enemyTurn(D, s).state;
    }
    wins += s.over === 'win';
  }
  const w = wins / 20, [lo, hi] = TARGET[who], hit = w >= lo && w <= hi; ok &&= hit;
  rows.push(`| ${who} | ${D.combos[id].name} | ${w.toFixed(0)}% | ${lo} to ${hi}% ${hit ? 'yes' : 'NO'} | ${(turns / 2000).toFixed(1)} | ${(100 * full / combos).toFixed(0)}% |`);
}
return rows; };
// Version G on the song's own timeline (song-path.js): 1 beat = 0.4 s, a player who takes about a second to choose.
const straight = (D, G = D.flow2.G) => { const rows = [];
  for (const [who, [bias, sd, skip]] of Object.entries(PLAYERS)) for (const id of ['three', 'five']) {
    const r = { rng: 11 }, tot = { moves: [0, 0, 0, 0], wins: 0, secs: 0, combos: 0, big: 0, loops: 0, hp: 0 }, N = 1000, ds = D.combos[id].beats;
    for (let i = 0; i < N; i++) {
      let s = createFight(D, i + 1), t = 0, pos = G.fromBar, loops = 0, rep = 0, was = 0; // pos in bars; t in beats
      const run = (b, done) => { let left = b / 4; t += b; while (left > 1e-9) { const g = gate(G, s.part, pos, s.part === was ? rep : 0); if (!g) { pos += left; break; } const d = g.at - pos; if (d > left + 1e-9) { pos += left; break; } left -= d; pos = g.at; if (g.kind === 'door' ? s.energy < D.need && !(done && left < 1e-6 && s.energy + 1 >= D.need) : !(done === 'big' && left < 1e-6)) { rep = g.kind === 'door' ? (s.part === was ? rep : 0) + 1 : 0; was = s.part; pos = g.back; loops++; } else if (g.kind === 'door') { const m = Math.min(left, 1e-6); pos += 1e-6; left -= m; } else break; } };
      while (!s.over && t < 2500) {
        run(2.5); const ready = s.energy >= D.need, c = choose(G, { ready, drop: toDrop(G, s.part, pos) * 4, bar4: (Math.ceil(pos - 1e-6) - pos) * 4, beats: ds, minLead: G.minLeadBeats, bigLead: G.bigLeadBeats, fits: G.fitsBeats });
        const res = resolveCombo(D, s, id, ds.map(() => (rand(r) < skip ? null : bias + sd * bell(r))), c.big); tot.combos++; tot.big += c.big && res.complete;
        run(c.end, res.complete ? (c.big ? 'big' : 'fill') : null); s = res.state; if (s.over) break;
        const tier = c.big && res.complete ? tierOf(D, s.chain) : 0; // version I: the streak move takes its own beats and the enemy does not answer
        if (tier) { const m = planMove(D.encore[tier], G.stages[s.part - 1].drop); tot.moves[tier - 2]++; s = streakMove(s, m.total); if (s.over) t += m.end; else run(m.end); continue; }
        if (s.energy >= D.need && toDrop(G, s.part, pos) * 4 - 3.75 < G.enemyBeats + G.rideBeats) { run(G.quickMs / 400); continue; } run(3.75); s = enemyTurn(D, s).state; run(G.enemyBeats);
      }
      tot.wins += s.over === 'win'; tot.secs += t * 0.4; tot.loops += loops; tot.hp += s.hero;
    }
    const w = (100 * tot.wins) / N, [lo, hi] = TARGET[who], hit = w >= lo && w <= hi; ok &&= hit;
    rows.push(`| ${who} | ${D.combos[id].name} | ${w.toFixed(0)}% | ${lo} to ${hi}% ${hit ? 'yes' : 'NO'} | ${(tot.secs / N / 60).toFixed(1)} | ${(tot.combos / N).toFixed(1)} | ${(tot.big / N).toFixed(1)} | ${(tot.loops / N).toFixed(1)} | ${(tot.hp / N).toFixed(0)} |${D.chain ? ` ${tot.moves.map((x) => (x / N).toFixed(2)).join(' / ')} |` : ''}`);
  } return rows; };
const G = straight(rulesFor(STRIKE, 'G')), HEADG = '| Player | Uses only | Wins | Target, met | Minutes | Combos | Drops landed | Times the song repeats a phrase | Health left |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- |\n';
const I = straight(rulesFor(STRIKE, 'I'), STRIKE.flow2.I), HEADI = HEADG.replace('Health left |', 'Health left | Moves a fight: 2 / 3 / 4 / 5 in a row |').replace(/\n$/, ' --- |\n');
// Version J: the chart decides what comes when, so only the presses differ
const charted = (D) => { const G = STRIKE.flow2.J, rows = [], N = 2000;
  for (const [who, [bias, sd, skip]] of Object.entries(PLAYERS)) { const r = { rng: 11 }, tot = { win: 0, time: 0, combos: 0, bars: 0, hp: 0, left: 0, moves: [0, 0, 0, 0], big: 0, lateWin: 0 };
    for (let i = 0; i < N; i++) { let s = createFight(D, i + 1), bar = G.fromBar;
      for (let e; !s.over && (e = nextEntry(G, D.combos, bar)); ) { const res = resolveCombo(D, s, e.id, D.combos[e.id].beats.map(() => (rand(r) < skip ? null : bias + sd * bell(r))), !!e.big); s = res.state; tot.combos++; tot.big += e.big && res.complete ? 1 : 0; bar = e.end; if (s.over) break;
        const tier = e.big && res.complete ? tierOf(D, s.chain) : 0; if (tier) { const m = planMove({ ...D.encore[tier], damage: D.moves[tier] }, e.end); tot.moves[tier - 2]++; s = streakMove(s, m.total, D); bar = e.end + m.end / 4; continue; }
        if (e.foe) s = enemyTurn(D, s, res.complete).state; bar = freeAfter(G, e, e.foe); }
      if (s.over === 'win') { tot.win++; if (bar > 95) tot.lateWin++; } else if (!s.over) { tot.time++; tot.left += s.enemy; bar = G.endBar; } tot.bars += bar - G.fromBar; tot.hp += s.hero; }
    const w = (100 * tot.win) / N, [lo, hi] = TARGET[who], hit = w >= lo && w <= hi; ok &&= hit; rows.push(`| ${who} | ${w.toFixed(0)}% | ${lo} to ${hi}% ${hit ? 'yes' : 'NO'} | ${((100 * tot.time) / N).toFixed(0)}% | ${((tot.bars / N) * 1.6 / 60).toFixed(1)} | ${(tot.combos / N).toFixed(1)} | ${(tot.big / N).toFixed(1)} of 5 | ${(tot.hp / N).toFixed(0)} | ${tot.moves.map((x) => (x / N).toFixed(2)).join(' / ')} |`); }
  return rows; };
{ const G = STRIKE.flow2.J, C = rulesFor(STRIKE, 'J').combos; let bar = G.fromBar; for (const e of G.chart) { if (nextEntry(G, C, bar) !== e) { ok = false; console.log(`version J: the attack at bar ${e.end} comes too soon after the one before it`); } bar = freeAfter(G, e, e.foe); } }
const J = charted(rulesFor(STRIKE, 'J')), HEADJ = '| Player | Wins | Target, met | Runs out of song | Minutes | Combos | Drops landed | Health left | Moves a fight: 2 / 3 / 4 / 5 in a row |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- |\n';
// Version K: energy sets off the finishers; the song running out is the only way to lose
const levels = (D) => { const G = STRIKE.flow2.K, rows = [], N = 2000;
  for (const [who, [bias, sd, skip]] of Object.entries(PLAYERS)) { const r = { rng: 11 }, tot = { win: 0, bars: 0, combos: 0, big: 0, bigs: 0, fin: [0, 0, 0, 0], on: 0, fired: 0, left: 0 }, where = [{}, {}, {}, {}];
    for (let i = 0; i < N; i++) { let s = createFight(D, i + 1), bar = G.fromBar; const met = {}, path = [];
      for (let e; !s.over && (e = nextNew(G, D.combos, bar, met)); ) { if (who === 'perfect' && !i) path.push(`${e.end}${e.id}${e.big ? '!' : ''}${met[e.id] ? '' : '*'}`); if (e.big && !met[e.id]) tot.newBig = (tot.newBig || 0) + 1; met[e.id] = 1; const res = resolveCombo(D, s, e.id, D.combos[e.id].beats.map(() => (rand(r) < skip ? null : bias + sd * bell(r))), !!e.big); tot.combos++; tot.bigs += e.big || 0; tot.big += e.big && res.complete ? 1 : 0;
        const x = settle(STRIKE, G, D, res.state, e, res.complete); s = x.state; bar = freeAfter(G, e); if (x.move) { tot.fin[s.part - 1]++; tot.fired++; tot.on += e.big || 0; where[s.part - 1][e.end] = (where[s.part - 1][e.end] || 0) + 1; s = streakMove(s, x.move.plan.total, D); bar = freeFrom(e, x.move.plan); } }
      if (s.over === 'win') tot.win++; else tot.left += s.enemy; tot.bars += (s.over ? bar : G.endBar) - G.fromBar; if (path.length && process.argv.includes('--where')) console.log(path.join(' ')); }
    if (process.argv.includes('--where')) console.log(who, 'first met on a drop, per fight:', ((tot.newBig || 0) / N).toFixed(2)); const w = (100 * tot.win) / N, [lo, hi] = TARGET[who], hit = w >= lo && w <= hi; ok &&= hit; if (process.argv.includes('--where')) console.log(who, where.map((o) => Object.entries(o).filter(([, n]) => n > N / 50).map(([b, n]) => `${b}:${Math.round((100 * n) / N)}%`).join(' ')).join(' | '));
    rows.push(`| ${who} | ${w.toFixed(0)}% | ${lo} to ${hi}% ${hit ? 'yes' : 'NO'} | ${((tot.bars / N) * 1.6 / 60).toFixed(1)} | ${(tot.combos / N).toFixed(1)} | ${(tot.big / N).toFixed(1)} of ${(tot.bigs / N).toFixed(1)} | ${tot.fin.map((x) => `${((100 * x) / N).toFixed(0)}%`).join(' / ')} | ${tot.fired ? ((100 * tot.on) / tot.fired).toFixed(0) : 0}% |`); }
  return rows; };
const K = levels(rulesFor(STRIKE, 'K')), LL = levels(rulesFor(STRIKE, 'L')), HEADK = '| Player | Wins | Target, met | Minutes | Combos | Drops landed | Sees finisher 1 / 2 / 3 / 4 | Finishers that land on a drop |\n| --- | --- | --- | --- | --- | --- | --- | --- |\n';
const HEAD = '| Player | Uses only | Wins | Target, met | Turns a fight | Combos completed |\n| --- | --- | --- | --- | --- | --- |\n', AtoE = table(STRIKE), F = table(rulesFor(STRIKE, 'F'));
writeFileSync('BALANCE.md', `# Strike test balance\n\nWritten by \`npm run sim\` (2,000 fights a row). You win by emptying the enemy's health and lose when hers empties yours, which happens after about seven of her turns.\n\n## Versions A to E\n\n${HEAD}${AtoE.join('\n')}\n\n## Version F (energy gives power, tougher enemy)\n\n${HEAD}${F.join('\n')}\n\n## Version G (the song plays straight through; six drops, the last one wins)\n\n${HEADG}${G.join('\n')}\n\n## Version I (H plus the drop streak; twice the health, a move for 2, 3, 4 and 5 drops in a row)\n\n${HEADI}${I.join('\n')}\n\n## Version J (the game deals the combos; the song plays once, win before it ends)\n\n${HEADJ}${J.join('\n')}\n\n## Version K (energy sets off the four finishers, the last one wins; nobody hits you, only the song running out loses)\n\n${HEADK}${K.join('\n')}\n\n## Version L (K, with a wider window on a press one beat (400 ms) after the last)\n\n${HEADK}${LL.join('\n')}\n`);
console.log([...AtoE, '', ...F, '', ...G, '', ...I, '', ...J, '', ...K, '', ...LL].join('\n')); if (!ok) { console.log('a target is missed'); process.exitCode = 1; }
