// Automatic players for the balance check (scripts/zoo-sim.mjs). They see only what a person sees: the preview, never the coming roll.
import { EDGE, GENE_X, HAND, RUN, SPECIES } from './data.js';
import { bestSquad, birth, brewOf, counters, newRun, nextRound, possible, preview, redraw, runFight, strength, strengthOf, takeReward } from './rules.js';

const subsets = (hand) => { const out = []; for (let m = 1; m < 1 << hand.length; m++) { const s = hand.filter((_, i) => m >> i & 1); if (s.length <= HAND.play) out.push(s); } return out; };
const total = (cards) => cards.reduce((n, c) => n + c.grade, 0);
const mostRare = (brew) => { const { can } = possible(brew); return can.length ? Math.max(...can.map((k) => SPECIES[k].rarity)) : -1; };

export const PLAYERS = {
  grades: {   // always the five highest grades, ideally in one stat
    name: 'Highest grades',
    plan(run) { const offer = run.offers.map((o, i) => [total(o.gives), i]).sort((a, b) => b[0] - a[0])[0][1]; return { offer, cards: [...run.hand].sort((a, b) => b.grade - a.grade).slice(0, HAND.play) }; },
    toss: (run) => [...run.hand].sort((a, b) => a.grade - b.grade).slice(0, HAND.redraw).filter((c) => c.grade < 2),
  },
  rarest: {   // always the rarest animal it can make
    name: 'Rarest animal',
    plan(run) { let best = null; run.offers.forEach((o, offer) => { for (const cards of subsets(run.hand)) { const v = mostRare(brewOf(cards, o)) * 100 - cards.length; if (!best || v > best.v) best = { v, offer, cards }; } }); return best; },
    toss(run, p) { return run.hand.filter((c) => !p.cards.includes(c)).slice(0, HAND.redraw); },
  },
  weighs: weigher('Weighs everything', {}),
  blind: weigher('Weighs all but the enemy', { enemy: false }),
  fresh: weigher('Weighs, but never breeds on', { breed: false }),
};
function weigher(name, o) {
  const { enemy = true, breed = true, future = 9 } = o;
  function worth(run, offer, cards) {   // what this brew is expected to be worth: how much it lifts the squad, now and as a parent later
    const brew = brewOf(cards, run.offers[offer]), look = preview(brew, run.offers[offer].animal), left = RUN.fights - 1 - run.round; let v = 0;
    const squad = run.zoo.map((a) => strength(a.kind, a.genes)).sort((a, b) => b - a), bar = squad[RUN.squad - 1] || 0;
    for (const a of look.list) {
      const x = a.genes.map((od) => od.reduce((n, p, g) => n + p * GENE_X[g], 0)), stats = SPECIES[a.kind].base.map((b, i) => b * x[i]), s = strengthOf(stats), e = strengthOf(stats, enemy && counters(a.kind, run.foe) ? EDGE : 1), genes = a.genes.reduce((n, od) => n + od.reduce((m, p, g) => m + p * g, 0), 0);
      v += a.p * (Math.max(0, s - bar) * (1 + 0.5 * left) + Math.max(0, e - s) + (breed ? genes * future * Math.min(left, 4) / 4 : 0));
    }
    return v;
  }
  const plan = (run) => { let best = null; run.offers.forEach((_, offer) => { if (!breed && offer) return; for (const cards of subsets(run.hand)) { const v = worth(run, offer, cards); if (!best || v > best.v) best = { v, offer, cards }; } }); return best; };
  return { name, enemy, plan, toss: (run, p) => run.hand.filter((c) => !p.cards.includes(c)).sort((a, b) => a.grade - b.grade).slice(0, HAND.redraw) };
}
function reward(run) {   // the same for every player, so the table compares only how they play the hand
  const [c, d] = run.rewards, best = Math.max(...run.zoo.map((a) => strength(a.kind, a.genes)));
  if (c.card.grade >= 2) return takeReward(run, 0);
  if (strength(d.from.kind, d.from.genes) > best) return takeReward(run, 1);
  const up = [...run.deck].filter((x) => x.grade === 2)[0] || [...run.deck].sort((a, b) => b.grade - a.grade).find((x) => x.grade < 3); return takeReward(run, 2, { id: up.id, act: 'raise' });
}
export function playRun(who, seed, note = {}) {
  const P = PLAYERS[who], run = newRun(seed);
  while (run.phase !== 'over') {
    let p = P.plan(run); const toss = P.toss(run, p); if (toss.length) { redraw(run, toss.map((c) => c.id)); p = P.plan(run); }
    const kept = run.hand.filter((c) => !p.cards.includes(c)), low = Math.min(...p.cards.map((c) => c.grade)), left = Math.max(-1, ...kept.map((c) => c.grade)), used = p.cards.length;
    const five = [...run.hand].sort((a, b) => b.grade - a.grade).slice(0, HAND.play), chose = brewOf(p.cards, run.offers[p.offer]), top = mostRare(chose);
    const could = Math.max(...run.offers.flatMap((o) => subsets(run.hand).map((s) => mostRare(brewOf(s, o)))));
    (note.hands ||= []).push({ weaker: left > low, sameAsFive: total(five) === total(p.cards) && used === HAND.play, rarest: top === could, used, odds: preview(chose, run.offers[p.offer].animal).list.length });
    const b = birth(run, p.offer, p.cards.map((c) => c.id)); (note.births ||= []).push({ ...b, round: run.round });
    const squad = bestSquad(run, P.enemy !== false), f = runFight(run, squad); (note.fights ||= []).push({ round: run.round, won: f.winner === 0, blows: f.blows, rounds: f.rounds, squad: squad.map((a) => a.id), five: run.foe.animals.length });
    if (run.phase === 'reward') reward(run); nextRound(run);
  }
  note.run = run; return run;
}
