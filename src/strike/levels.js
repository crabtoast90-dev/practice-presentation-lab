// Version K: energy, and the finisher waiting at the top of each level. Pure: no clock, no sound, no screen; the page, the lane and the balance sim all read it.
// A finished combo adds energy, one that lands a drop adds more, a miss adds nothing. The combo that fills the level sets off its finisher, once a fight,
// and the next level starts from empty, so a finisher once earned is never lost. A finisher may not run over the song's next drop: energy that fills too close to one waits for it.
import { planMove } from './encore.js';
import { startOf } from './chart.js';
import ALL from './song-accents-all.json' with { type: 'json' };
export const freeFrom = (e, plan) => e.end + (plan.end + 1) / 4; // she stands still for a beat after a finisher before anything is asked of her
export const moveOf = (D, rules, state, e) => { const tier = rules.levels[state.part].move; return tier ? { tier, plan: planMove({ ...D.encore[tier], damage: tier === 5 ? Math.max(rules.moves[5], state.enemy) : rules.moves[tier] }, e.end, ALL) } : null; }; // the last one always finishes the fight
export const gainOf = (rules, e) => (e.big ? rules.bigGain : rules.gain);
// would landing this combo set off the finisher?
export function firesOn(D, G, rules, state, e) {
  const L = rules.levels[state.part]; if (!L.move || state.energy + gainOf(rules, e) < L.need) return false;
  const drop = G.chart.find((x) => x.big && x.end > e.end); if (!ALL[e.end]) return false; // drop = the next one; it has to stay playable
  return e.end + moveOf(D, rules, state, e).plan.end / 4 <= (drop ? startOf(G, rules.combos, drop) + (rules.combos[drop.id].beats[0] - G.leadBeats) / 4 : G.endBar) + 1e-6;
}
// after a combo: the new state, and the finisher if it set one off
export function settle(D, G, rules, state, e, complete) {
  const L = rules.levels[state.part]; if (!complete) return { state: { ...state, energy: Math.max(0, state.energy - rules.miss) }, move: null };
  if (!firesOn(D, G, rules, state, e)) return { state: { ...state, energy: Math.min(L.need, state.energy + gainOf(rules, e)) }, move: null };
  return { state: { ...state, energy: 0, part: state.part + 1 }, move: moveOf(D, rules, state, e) };
}
