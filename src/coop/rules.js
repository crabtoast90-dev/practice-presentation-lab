// What two players change in the rules: every hero guards for themselves, the last beat is shared, and each player is offered things for their own hero.
// Pure and seeded like the rest: both devices run the same fight and only tell each other choices and presses.
import { alive, foeBlow, foeEnd, hurt, landed, mend, rand, unit } from '../roguelike/sim.js';
import { apply, arrive, fresh, heroOf, learnable, makeMap, mark, maxOf, newHero, newRun, offerRelics, rankIn, shuffle, sumOf, trainUp, gain, wonFight, hasRoom, node, teaches, slotsOf } from '../roguelike/run.js';

export function newDuo(D, heroes, seed, road = 'normal') { const R = newRun(D, heroes[0], seed, road); R.party.push(newHero(D, R, heroes[1])); const n = slotsOf(D, R); for (const p of R.party) { p.own = p.own.slice(0, D.duo.startWith); p.slots = [...p.own]; while (p.slots.length < n) p.slots.push(null); } R.duo = 1; R.map = makeMap(D, R); return R; }

// ---- the shared beat. The partner landed the last press of an attack too: part of what it did is done once more, by them
export function lend(D, s, helper, verdict) {
  const A = s.atk, x = D.duo.help[verdict], out = { hits: [], heals: [] }; if (!x || !A) return out; const next = (q) => { const f = unit(s, q); if (f?.hp > 0) return f; const l = alive(s, 'foe'); return l.length ? l[Math.floor(rand(s) * l.length)] : null; };
  for (const [q, n] of Object.entries(A.dealt)) { const t = next(q); if (t) { const d = Math.max(1, Math.round(n * x)); hurt(D, s, t, d); A.sum += d; out.hits.push({ uid: t.uid, dmg: d }); } }
  if (A.mended) for (const h of alive(s, 'hero')) { const g = mend(s, h, A.mended * x); if (g) out.heals.push({ uid: h.uid, n: g }); } return out;
}
// ---- one enemy blow, with a verdict for each hero it reaches. ms = { h0: how far off, h1: ... }
export function duoBlow(D, s, uid, p, k, ms, w) {
  const f = unit(s, uid), T = p.all ? alive(s, 'hero').map((h) => h.uid) : [p.target], out = { hits: [], focus: 0, by: {} }, block = s.block, kept = k ? f.keeps || {} : {}; let used = false; f.keeps = {};
  for (const h of T) { s.block = block; f.kept = k ? !!kept[h] : false; const r = foeBlow(D, s, uid, { ...p, all: false, target: h }, k, ms[h] ?? null, w); f.keeps[h] = f.kept; used ||= s.block < block; out.by[h] = r.verdict; out.focus = Math.max(out.focus, r.focus); out.blocked ||= r.blocked; out.drank ||= r.drank; out.hits.push(...r.hits.map((x) => ({ ...x, v: r.verdict, blocked: !!r.blocked }))); }
  s.block = block - (used ? 1 : 0); f.kept = Object.values(f.keeps).every(Boolean); return out;
}
// the enemy's turn is over. strikes = [[hero, how many blows back, how hard], ...]
export function duoEnd(D, s, uid, p, strikes = []) {
  const f = unit(s, uid), counter = []; f.keeps = null;
  for (const [by, n, hard = 1] of strikes) for (let i = 0; i < n && f.hp > 0; i++) { const d = Math.round(D.heroes[unit(s, by).id].counter * D.counterScale[s.act || 0] * s.R.counter * hard * (1 + s.R.all) * (f.crack ? D.crack : 1) * (1 + f.prey * D.mech.mark * (1 + s.R.markx))); hurt(D, s, f, d); counter.push({ by, d }); }
  const r = foeEnd(D, s, uid, p, 0); r.counter = counter; r.killed ||= f.hp <= 0; return r;
}

// ---- what each player is offered. A list of things to settle, one page each: { own: { hero: [...] } } or { vote: [...] }
export function ownAttacks(D, R, hero, n = D.duo.offer) { const p = heroOf(R, hero); if (!hasRoom(p)) return ownRanks(D, R, hero); const l = mark(R, fresh(D, R, shuffle(R, learnable(D, R, hero)), n).slice(0, n)); return l.length ? l : ownRanks(D, R, hero); }
export function ownRanks(D, R, hero, n = D.duo.ranks) { const p = heroOf(R, hero); return shuffle(R, p.slots.filter((a) => a && rankIn(D, R, p, a) < D.rank.max)).slice(0, n).map((id) => ({ kind: 'rank', id, hero })); }
const each = (R, fn) => ({ own: Object.fromEntries(R.party.map((p) => [p.id, fn(p.id)])) });
const attacksEach = (D, R, n) => ({ ...each(R, (h) => ownAttacks(D, R, h, n + sumOf(D, R).choice)), attack: true });
export function duoWon(D, R, s) {
  const st = wonFight(D, R, s), n = node(R, R.at), last = st.kind === 'boss' && R.act === D.acts.length - 1, L = []; const great = st.kind === 'boss' ? st.relicOffer : null, one = st.kind === 'elite' || st.kind === 'fight' ? st.relicOffer : null; st.offer = st.relicOffer = null; if (R.room) { R.room = 0; const k = slotsOf(D, R); for (const p of R.party) while (p.slots.length > k && p.slots.at(-1) === null) p.slots.pop(); } // the new place opens with the new act
  if (!last && !st.fight) { if (great?.length) L.push({ vote: great, great: true }); if (one?.length) L.push({ vote: one }); if (st.kind === 'boss') L.push({ ...each(R, (h) => ownRanks(D, R, h)), rank: true }); if (st.kind === 'elite' || teaches(D, n)) L.push(attacksEach(D, R, D.duo.offer)); if (st.both && !(st.kind === 'elite' || teaches(D, n))) L.push({ ...each(R, (h) => ownRanks(D, R, h)), rank: true }); } st.both = false; st.todo = L; return st;
}
// something an event hands out: attacks become one choice for each player, anything else is chosen together
export const asTodo = (D, R, offer) => (!offer?.length ? [] : offer.every((x) => x.kind === 'attack') ? [attacksEach(D, R, Math.max(2, Math.min(3, offer.length)))] : [{ vote: offer }]);
export function duoArrive(D, R, id) {
  const st = arrive(D, R, id), S = sumOf(D, R), price = (k) => Math.round(D.gold[k] * S.price * D.gold.byAct[R.act]); st.todo = [];
  if (st.kind === 'chest') { st.todo = [{ vote: st.offer }]; st.offer = null; }
  if (st.kind === 'shop') { const at = R.party.flatMap((p) => (hasRoom(p) ? ownAttacks(D, R, p.id, 1).filter((x) => x.kind === 'attack') : [])); st.goods = [...at.map((x) => ({ ...x, price: price('attack'), sold: false })), ...st.goods.filter((g) => g.kind === 'supply'), ...offerRelics(D, R, 1).map((x) => ({ ...x, price: price('relic'), sold: false })), ...st.goods.filter((g) => g.kind === 'heal'), ...R.party.map((p) => ({ kind: 'lesson', hero: p.id, price: price('lesson'), sold: false }))]; }
  return st;
}
export function take(D, R, x) { if (x.kind === 'rank') trainUp(R, x.hero || D.attacks[x.id].hero, x.id); else gain(D, R, x); }
export function restOne(D, R, hero) { const p = heroOf(R, hero), m = maxOf(D, R, hero), was = p.hp; p.hp = Math.min(m, Math.round(p.hp + m * D.rest)); return p.hp - was; }
export { apply, landed };
