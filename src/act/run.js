// Act one, the run's rules: the map, the stops, what you own, what you are offered. Pure and seeded; a run is plain data, so it can be saved.
import { createFight, rand, rankOf, relicSum } from './sim.js';
const pick = (r, a) => a[Math.floor(rand(r) * a.length)];
export const shuffle = (r, a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand(r) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const SLOTS = ['quick', 'heavy', 'special', 'free'];

const newHero = (D, id) => ({ id, hp: D.heroes[id].hp, lands: {}, trained: {}, own: [...D.heroes[id].start], slots: [...D.heroes[id].start, null] });
export function newRun(D, hero, seed) {
  const R = { v: 1, seed, rng: (seed * 48271 + 11) | 0, party: [newHero(D, hero)], gold: D.gold.start, relics: [], feather: true, map: null, at: null, path: [], stop: null, seen: [], fights: 0, ms: 0, log: [] };
  R.map = makeMap(D, R); return R;
}
// ---- the map: layers of stops, roads that never cross, every stop reachable
export function makeMap(D, r) {
  const L = D.map.layers.map((row, y) => { let kinds = row.map((k) => (Array.isArray(k) ? pick(r, k) : k)); kinds = shuffle(r, kinds); return kinds.map((kind, x) => ({ id: `${y}-${x}`, y, x, n: kinds.length, kind, to: [] })); });
  const ev = shuffle(r, Object.keys(D.events)); let e = 0, bag = {};
  for (const row of L) for (const n of row) { if (n.kind === 'event') n.event = ev[e++ % ev.length]; const F = D.fights[n.y]; if (F && ['fight', 'elite', 'boss'].includes(n.kind)) n.foes = n.kind === 'elite' ? F.elite.set : (bag[n.y] ??= shuffle(r, F.sets)).pop(); }
  for (let y = 0; y < L.length - 1; y++) { const a = L[y], b = L[y + 1], link = (i, j) => { const id = b[j].id; if (!a[i].to.includes(id)) a[i].to.push(id); }; let i = 0, j = 0; link(0, 0); while (i < a.length - 1 || j < b.length - 1) { const fi = (i + 1) / a.length, fj = (j + 1) / b.length; if (j === b.length - 1 || (i < a.length - 1 && fi < fj - 0.01)) i++; else if (i === a.length - 1 || fj < fi - 0.01) j++; else if (rand(r) < 0.5) { i++; link(i, j); j++; } else { j++; link(i, j); i++; } link(i, j); } }
  return L;
}
export const node = (R, id) => R.map.flat().find((n) => n.id === id);
export const nextNodes = (R) => (R.at ? node(R, R.at).to.map((id) => node(R, id)) : R.map[0]);

// ---- what a hero can still learn, what Relics are left
export const learnable = (D, R, hero = null) => R.party.filter((p) => !hero || p.id === hero).flatMap((p) => Object.keys(D.attacks).filter((id) => D.attacks[id].hero === p.id && !p.own.includes(id)).map((id) => ({ kind: 'attack', id, hero: p.id })));
export const relicsLeft = (D, R, risk = null) => Object.keys(D.relics).filter((id) => !R.relics.includes(id) && (risk === null || !!D.relics[id].risk === risk)).map((id) => ({ kind: 'relic', id }));
// n attacks to choose from, a different hero for each while there are enough
export function offerAttacks(D, R, n, not = []) { const all = shuffle(R, learnable(D, R).filter((x) => !not.includes(x.id))), out = []; const turn = shuffle(R, R.party.map((p) => p.id)); for (let i = 0; out.length < n && all.length; i++) { const h = turn[i % turn.length], k = all.findIndex((x) => x.hero === h); if (k >= 0) out.push(...all.splice(k, 1)); else if (i > 12) out.push(all.pop()); } return out; }
export const offerRelics = (D, R, n, risk = null) => shuffle(R, relicsLeft(D, R, risk)).slice(0, n);

export function healAll(D, R, share) { const out = []; for (const p of R.party) { const m = D.heroes[p.id].hp, was = p.hp; p.hp = Math.max(1, Math.min(m, Math.round(p.hp + m * share))); out.push(p.hp - was); } return out; }
export const heroOf = (R, id) => R.party.find((p) => p.id === id);
// something new is yours. An attack goes into the free slot when that is empty
export function gain(D, R, x) {
  R.log.push(x.kind + ':' + x.id); if (x.kind === 'relic') { R.relics.push(x.id); return { placed: true }; }
  const p = heroOf(R, x.hero || D.attacks[x.id].hero); p.own.push(x.id); if (!p.slots[3]) { p.slots[3] = x.id; return { placed: true }; } return { placed: false };
}
export const fitsSlot = (D, id, i) => i === 3 || D.attacks[id].kind === SLOTS[i];
// put an attack in a slot; if it sat in another one, what was there moves over when it can
export function equip(D, R, hero, id, i) { const p = heroOf(R, hero); if (!p.own.includes(id) || !fitsSlot(D, id, i)) return false; const from = p.slots.indexOf(id), old = p.slots[i]; if (from === i) return false; if (from >= 0) { if (from < 3 && (!old || !fitsSlot(D, old, from))) return false; p.slots[from] = old; } p.slots[i] = id; return true; }
export const rankIn = (D, p, id) => rankOf(D, p, id);

// ---- arriving at a stop: everything it will offer is decided here
export function arrive(D, R, id) {
  const n = node(R, id); R.at = id; R.path.push(id); const st = (R.stop = { kind: n.kind, id, done: false });
  if (n.kind === 'shop') st.goods = [...offerAttacks(D, R, 2), ...offerRelics(D, R, 2)].map((x) => ({ ...x, price: D.gold[x.kind], sold: false })).concat({ kind: 'heal', price: D.gold.heal, sold: false });
  if (n.kind === 'chest') { const a = offerAttacks(D, R, R.party.length > 1 ? 2 : 1), r = offerRelics(D, R, 3 - a.length); st.offer = [...a, ...r]; }
  if (n.kind === 'event') st.event = n.event;
  if (n.kind === 'join') { st.heroes = D.order.filter((h) => !heroOf(R, h)); st.extra = Object.fromEntries(st.heroes.map((h) => [h, shuffle(R, Object.keys(D.attacks).filter((a) => D.attacks[a].hero === h && D.attacks[a].found))[0]])); }
  return st;
}
export function specOf(D, R) { const n = node(R, R.at), F = D.fights[n.y], e = n.kind === 'elite' ? F.elite : F; return { foes: n.foes, hp: e.hp, dmg: e.dmg, pace: e.pace, gold: e.gold, bg: e.bg, finishers: n.kind === 'boss', kind: n.kind }; }
export const startFight = (D, R) => createFight(D, specOf(D, R), { party: R.party, seed: R.seed * 31 + node(R, R.at).y * 7 + node(R, R.at).x, relics: R.relics, feather: R.feather });
// after a won fight: health and ranks carry over, gold is paid, the elite and the boss offer something
export function wonFight(D, R, s) {
  R.fights++; R.feather = s.feather || (R.feather && !R.relics.includes('feather')); const sp = specOf(D, R);
  for (const u of s.units) if (u.side === 'hero') { const p = heroOf(R, u.id); p.hp = u.hp > 0 ? u.hp : Math.round(u.max * D.reviveAt); p.lands = { ...u.lands }; }
  const gold = Math.round(sp.gold * relicSum(D, R.relics).gold); R.gold += gold; const st = R.stop; st.won = true; st.gold = gold;
  if (sp.kind !== 'fight') st.offer = offerAttacks(D, R, 3); if (sp.kind === 'elite') st.relicOffer = offerRelics(D, R, 2); return st;
}
export const join = (D, R, id) => { const p = newHero(D, id), left = [R.stop.extra[id]]; p.own.push(left[0]); p.slots[3] = left[0]; R.party.push(p); healAll(D, R, D.joinHeal); R.log.push('join:' + id); return left[0]; };
export const canPay = (R, c) => R.gold + Math.min(0, c[2].gold || 0) >= 0;
// an event's choice. Says what happened: { hp: [...], gold, relic, offer, rank }
export function choose(D, R, c) {
  const e = c[2], out = {}; if (e.hp) out.hp = healAll(D, R, e.hp); if (e.gold) { R.gold += e.gold; out.gold = e.gold; }
  if (e.relic || e.risk) { const x = offerRelics(D, R, 1, e.risk ? true : null)[0] || offerRelics(D, R, 1)[0]; if (x) { gain(D, R, x); out.relic = x.id; } }
  if (e.rank) { const all = R.party.flatMap((p) => p.slots.filter((a) => a && rankOf(D, p, a) < D.rank.max).map((a) => [p, a])); if (all.length) { const [p, a] = pick(R, all); trainUp(R, p.id, a); out.rank = a; } } if (e.attack) out.offer = offerAttacks(D, R, e.attack); return out;
}
export function trainUp(R, hero, id) { const p = heroOf(R, hero); p.trained[id] = (p.trained[id] || 0) + 1; R.log.push('train:' + id); }
export function buy(D, R, i) { const g = R.stop.goods[i]; if (g.sold || R.gold < g.price) return null; R.gold -= g.price; g.sold = true; if (g.kind === 'heal') { healAll(D, R, D.gold.healBy); return { placed: true }; } return gain(D, R, g); }
