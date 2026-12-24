// Automatic players for the party fight: they pick, press and guard. Used by npm run party-sim and the check.
import { actor, alive, armoured, attackOf, copy, createFight, endAttack, foeLand, foeStart, landPress, landed, levelOf, optionsOf, rand, unit, carry, rewards, take, newParty } from './sim.js';
const bell = (r) => Math.sqrt(-2 * Math.log(1 - rand(r))) * Math.cos(2 * Math.PI * rand(r));
// land = chance a press lands; half of the landed ones are perfect. guard = chance to guard in time
export const SKILL = { perfect: { land: 1, guard: 1 }, good: { land: 0.88, guard: 0.8 }, twothirds: { land: 0.67, guard: 0.6 }, beginner: { land: 0.5, guard: 0.35 } };
const pressMs = (r, p) => (rand(r) < p ? (rand(r) < 0.5 ? 10 : 55) * (rand(r) < 0.5 ? -1 : 1) : null);

export function doHero(D, s, uid, id, target, skill, tally) {
  const u = unit(s, uid), a = attackOf(D, u, id), fin = id === 'finisher'; let full = true, done = 0;
  for (let k = 0; k < a.at.length; k++) { const ms = pressMs(s, skill.land), ok = ms !== null; if (ok) done++, landPress(D, s, uid, id, target, k, Math.abs(ms) <= D.press.perfectMs ? 'perfect' : 'good'); else { full = false; if (!fin) { if (tally) tally.act += a.at[k]; break; } } if (k === a.at.length - 1 && tally) tally.act += a.at[k]; }
  endAttack(D, s, uid, id, target, full, done); if (tally) { tally.watch += D.pace.settle; tally.think += D.pace.think; tally.heroTurns++; tally.full += full; }
}
export function doFoe(D, s, uid, skill, tally) {
  const x = foeStart(D, s, uid); if (tally) { tally.foeTurns++; tally.watch += D.pace.enemy; } if (!x.plan) return;
  if (x.plan.dmg && s.guard) { if (tally) tally.guard += D.foes[unit(s, uid).id].windMs; } else if (tally) tally.watch += D.foes[unit(s, uid).id].windMs;
  foeLand(D, s, uid, x.plan, s.guard ? pressMs(s, skill.guard) : null);
}
const targets = (D, s, u, id) => { const a = attackOf(D, u, id); return a.all || a.heal ? [null] : alive(s, 'foe').map((f) => f.uid); };
export const choices = (D, s, u) => optionsOf(D, u).flatMap((id) => targets(D, s, u, id).map((t) => [id, t]));

// a sensible player: expected damage for the time it costs, with the obvious priorities
export function sensible(D, s, u, skill, only = null) {
  let best = null, top = -1e9; const p = skill.land;
  for (const [id, t] of choices(D, s, u)) {
    if (only && id !== only && !(id === 'finisher')) continue;
    const a = attackOf(D, u, id), pw = D.level.power[levelOf(D, u, id)]; let v = 0, q = 1;
    for (const [k, d] of a.dmg.entries()) { q = id === 'finisher' ? p : p ** (k + 1); v += q * d * pw; }
    const full = p ** a.at.length;
    if (a.heal) { let g = 0; for (const h of alive(s, 'hero')) g += Math.min(h.max - h.hp, v) * (h.hp < h.max * 0.4 ? 1.5 : 0.8); v = g * 2; }
    else { let w = 0; for (const f of a.all ? alive(s, 'foe') : [unit(s, t)]) { let d = v * (armoured(D, f) && !a.bites ? D.armour : 1) * (a.execute && f.hp < f.max / 2 ? a.execute : 1); d = Math.min(d, f.hp + 6); w += d * (f.id === 'priest' ? 1.35 : f.id === 'quick' ? 1.2 : 1) + (d >= f.hp ? 90 : 0) + 25 * (1 - f.hp / f.max); if (a.stun && !f.steady && !f.stun) w += full * (f.plan.big ? 240 : f.plan.charge ? 160 : f.plan.heal ? 90 : 45); } v = w; if (a.burn) v += full * a.burn[0] * 2.2; if (a.rally) v += 160 * full; if (a.again) v += 130 * full; }
    v /= a.delay + 20; if (v > top) { top = v; best = [id, t]; }
  }
  return best;
}
export function play(D, s, skill, pick = sensible, tally = null, max = 400) {
  for (let i = 0; i < max && !s.over; i++) { const u = actor(s); if (u.side === 'foe') doFoe(D, s, u.uid, skill, tally); else { const [id, t] = pick(D, s, u, skill); if (tally) { (tally.used[u.id] ??= {})[id] = (tally.used[u.id][id] || 0) + 1; } doHero(D, s, u.uid, id, t, skill, tally); } }
  if (!s.over) s.over = 'loss'; return s;
}
const worth = (s) => { const h = s.units.filter((u) => u.side === 'hero'); return (s.over === 'win' ? 1 : 0) + 0.6 * h.reduce((a, u) => a + u.hp / u.max, 0) / h.length - 0.0006 * Math.min(...s.units.filter((u) => u.hp > 0).map((u) => u.next)); }; // health kept, then speed on the fight's own clock
// what is truly best here: try every choice, then play the rest of the fight out many times from each
export function rank(D, s, u, skill, n = 30) {
  const all = choices(D, s, u).map(([id, t]) => { let v = 0; for (let i = 0; i < n; i++) { const c = copy(s); c.rng = (i * 7717 + s.turns * 131) | 0; doHero(D, c, u.uid, id, t, skill); v += worth(c.over ? c : play(D, c, skill)); } return { id, t, v: v / n }; });
  return all.sort((a, b) => b.v - a.v);
}
export const tallyNew = () => ({ act: 0, guard: 0, watch: 0, think: 0, heroTurns: 0, foeTurns: 0, full: 0, used: {} });
export function playRun(D, seed, skill, { guard = true, pick = sensible, want = null } = {}) {
  let party = newParty(D); const t = tallyNew(), out = { won: 0, t, hp: [], fights: [] };
  for (let i = 0; i < D.run.length; i++) {
    const ft = tallyNew(), s = createFight(D, D.run[i], { party, seed: seed * 10 + i, guard }); play(D, s, skill, pick, ft); out.fights.push(ft); for (const k of Object.keys(t)) if (k !== 'used') t[k] += ft[k]; if (s.over !== 'win') return out; out.won++;
    party = carry(D, s); const health = party.reduce((a, p) => a + p.hp / D.heroes[p.id].hp, 0) / party.length; out.hp.push(health);
    if (i < D.run.length - 1) { const w = rewards(D, party, seed * 10 + i); party = take(D, party, want ? w[want === 'heal' ? 2 : want === 'plus' ? 1 : 0] : health < 0.5 ? w[2] : w[(seed + i) % 2]); }
  }
  return out;
}
export { landed };
