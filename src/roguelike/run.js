// The run's rules: the maps, the stops, what you own, what you are offered. Pure and seeded; a run is plain data, so it can be saved.
import { createFight, rand, rankOf, relicSum } from './sim.js';
const pick = (r, a) => a[Math.floor(rand(r) * a.length)];
export const shuffle = (r, a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand(r) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const holds = (R) => [...R.relics, ...(R.boons || []).map((b) => b.id)]; // Relics, and what an event gave for a few fights
export const sumOf = (D, R) => relicSum(D, holds(R));
export const maxOf = (D, R, id) => Math.round(D.heroes[id].hp * (1 + sumOf(D, R).hp + (R.more || 0)));
export const slotsOf = (D, R) => D.slots[Math.max(R.act, R.room || 0)] + sumOf(D, R).slot;
// the slower progression: only heroes with an empty place can learn (slow.js)
export const hasRoom = (p) => p.slots.includes(null), teaches = (D, n) => !!D.slow && n.kind === 'fight' && !!n.teach;
export const actOf = (D, R) => D.acts[R.act];
// whoever leads the elite or boss fight at a stop: { name, plural }
export const leader = (D, foes) => { const id = foes.find((f) => D.foes[f].big), F = D.foes[id]; return { id, name: F.title || F.name, plural: !!F.plural, note: F.note }; };
export const bossOf = (D, R) => leader(D, R.map.at(-1)[0].foes);
export const pouchOf = (D, R) => D.pouch + sumOf(D, R).pouch;

export const newHero = (D, R, id) => ({ id, hp: maxOf(D, R, id), lands: {}, trained: {}, own: [...D.heroes[id].start], slots: [...D.heroes[id].start] });
export const roadOf = (D, R) => D.roads[R?.road] || D.roads.normal;
export function newRun(D, hero, seed, road = 'normal') {
  const R = { v: 1, seed, road, rng: (seed * 48271 + 11) | 0, act: 0, party: [], gold: D.gold.start, relics: [], supplies: [], boons: [], more: 0, feather: true, map: null, at: null, path: [], stop: null, met: [], fights: 0, ms: 0, log: [] };
  R.party.push(newHero(D, R, hero)); fillSlots(D, R); R.map = makeMap(D, R); return R;
}
// every hero has the right number of slots, and an empty one takes an attack lying idle
export function fillSlots(D, R) { const n = slotsOf(D, R); for (const p of R.party) { while (p.slots.length < n) p.slots.push(null); for (let i = 0; i < p.slots.length; i++) if (!p.slots[i]) p.slots[i] = p.own.filter((a) => !p.slots.includes(a)).sort((a, b) => rankIn(D, R, p, b) - rankIn(D, R, p, a))[0] || null; } }
// ---- the map: layers of stops, roads that never cross, every stop reachable
export function makeMap(D, r) {
  const A = D.acts[r.act], L = A.layers.map((row, y) => { let kinds = row.map((k) => (Array.isArray(k) ? pick(r, k) : k)); kinds = shuffle(r, kinds); return kinds.map((kind, x) => ({ id: `${y}-${x}`, y, x, n: kinds.length, kind, to: [] })); });
  const can = Object.keys(D.events).filter((e) => !r.met.includes(e) && (!D.events[e].acts || D.events[e].acts.includes(r.act))), here = shuffle(r, can.filter((e) => D.events[e].acts)), ev = [...here, ...shuffle(r, can.filter((e) => !D.events[e].acts))].slice(0, 40), bag = {}; let e = 0;
  const order = shuffle(r, ev.slice(0, Math.max(9, here.length + 4))).concat(ev.slice(Math.max(9, here.length + 4)));
  for (const row of L) for (const n of row) { if (n.kind === 'event') n.event = order[e++ % order.length]; const F = A.fights[n.y]; if (F && ['fight', 'elite', 'boss'].includes(n.kind)) n.foes = n.kind === 'elite' ? pick(r, F.elite.sets) : (bag[n.y] ??= shuffle(r, F.sets)).pop(); }
  for (let y = 0; y < L.length - 1; y++) { const a = L[y], b = L[y + 1], link = (i, j) => { const id = b[j].id; if (!a[i].to.includes(id)) a[i].to.push(id); }; let i = 0, j = 0; link(0, 0); while (i < a.length - 1 || j < b.length - 1) { const fi = (i + 1) / a.length, fj = (j + 1) / b.length; if (j === b.length - 1 || (i < a.length - 1 && fi < fj - 0.01)) i++; else if (i === a.length - 1 || fj < fi - 0.01) j++; else if (rand(r) < 0.5) { i++; link(i, j); j++; } else { j++; link(i, j); i++; } link(i, j); } }
  // twists roll their own dice, so the rest of the map stays as it was
  const dice = (y) => { let h = Math.imul(r.seed + 11, 73856093) ^ Math.imul(r.act + 5, 19349663) ^ Math.imul(y + 3, 83492791); h = Math.imul(h ^ (h >>> 13), 1274126177); return (h ^ (h >>> 16)) >>> 0; }, T = Object.keys(D.twists);
  if (D.slow) for (const y of D.slow.teach[r.act]) for (const n of L[y]) if (n.kind === 'fight') n.teach = true;
  L.forEach((row, y) => { const l = row.filter((n) => n.kind === 'fight'), h = dice(y); if (y >= D.twistFrom[r.act] && row.length > 1 && l.length && h % 100 < D.twistChance * 100) l[(h >>> 8) % l.length].twist = T[(h >>> 12) % T.length]; });
  return L;
}
export const node = (R, id) => R.map.flat().find((n) => n.id === id);
export const nextNodes = (R) => (R.at ? node(R, R.at).to.map((id) => node(R, id)) : R.map[0]);
// the next act: everyone catches their breath, a new map, one more slot
export function nextAct(D, R) { R.act++; R.at = null; R.path = []; R.stop = null; R.map = makeMap(D, R); healAll(D, R, D.actHeal); fillSlots(D, R); R.log.push('act:' + R.act); }

// ---- what a hero can still learn, what Relics are left
export const learnable = (D, R, hero = null) => R.party.filter((p) => (!hero || p.id === hero) && (!D.slow || hasRoom(p))).flatMap((p) => Object.keys(D.attacks).filter((id) => D.attacks[id].hero === p.id && !p.own.includes(id) && !(D.attacks[id].gift && R.party.length < 2)).map((id) => ({ kind: 'attack', id, hero: p.id })));
// nothing is offered that would do nothing for this party
const useful = (D, R, id, r) => !r.off && !(r.startFocus && R.party.every((p) => D.heroes[p.id].blood)) && !(id === 'feather' && !R.feather) && !(r.long && !R.party.some((p) => p.own.some((a) => D.attacks[a].at.length >= 5) || D.finishers[p.id].at.length >= 5 && R.party.length > 1));
export const relicsLeft = (D, R, tier = null) => Object.keys(D.relics).filter((id) => { const r = D.relics[id]; return !R.relics.includes(id) && (r.tier || null) === tier && (!r.hero || heroOf(R, r.hero)) && useful(D, R, id, r); }).map((id) => ({ kind: 'relic', id }));
// n attacks to choose from, a different hero for each while there are enough
// what was just offered stays away for a few stops, while there is enough else
export const stepOf = (R) => R.act * 100 + R.path.length, fresh = (D, R, l, n) => { const ok = l.filter((x) => !(stepOf(R) - (R.seen?.[x.id] ?? -99) < D.notAgain)); return ok.length >= n ? ok : l; }, mark = (R, l) => { R.seen ??= {}; for (const x of l) R.seen[x.id] = stepOf(R); return l; };
export function offerAttacks(D, R, n, not = []) { const all = fresh(D, R, shuffle(R, learnable(D, R).filter((x) => !not.includes(x.id))), n + 2), out = []; const turn = shuffle(R, R.party.map((p) => p.id)); for (let i = 0; out.length < n && all.length; i++) { const h = turn[i % turn.length], k = all.findIndex((x) => x.hero === h); if (k >= 0) out.push(...all.splice(k, 1)); else if (i > 12) out.push(all.pop()); } return mark(R, out); }
// a Relic for one of your heroes turns up a little more often than one for everybody
export function offerRelics(D, R, n, tier = null) { const l = fresh(D, R, shuffle(R, relicsLeft(D, R, tier)), n).map((x) => [rand(R) + (D.relics[x.id].hero ? 0.05 : 0), x]).sort((a, b) => b[0] - a[0]).map((x) => x[1]); return mark(R, l.slice(0, n)); }
export const offerSupplies = (D, R, n) => shuffle(R, Object.keys(D.supplies)).slice(0, n).map((id) => ({ kind: 'supply', id }));

export function healAll(D, R, share) { const out = []; for (const p of R.party) { const m = maxOf(D, R, p.id), was = p.hp; p.hp = Math.max(1, Math.min(m, Math.round(p.hp + m * share))); out.push(p.hp - was); } return out; }
export const heroOf = (R, id) => R.party.find((p) => p.id === id);
const grown = (D, R, fn) => { const was = R.party.map((p) => maxOf(D, R, p.id)); fn(); R.party.forEach((p, i) => { const m = maxOf(D, R, p.id); p.hp = Math.min(m, p.hp + Math.max(0, m - was[i])); }); }; // more full health also heals by that much
// something new is yours. An attack goes into an empty slot when there is one
// a found attack comes ranked: rank 2 in act one, 3 in act two, 4 (mastered) in act three, so a late find is not a weak one
export const asNew = (D, R, p, id) => (!p || p.own.includes(id) ? p : { ...p, trained: { ...p.trained, [id]: D.rank.joins[R.act] } });
export function gain(D, R, x) {
  R.log.push(x.kind + ':' + x.id); if (x.kind === 'relic') { grown(D, R, () => R.relics.push(x.id)); fillSlots(D, R); return { placed: true }; }
  if (x.kind === 'supply') { if (R.supplies.length >= pouchOf(D, R)) return { placed: false, full: true }; R.supplies.push(x.id); return { placed: true }; }
  const p = heroOf(R, x.hero || D.attacks[x.id].hero); p.own.push(x.id); p.trained[x.id] = D.rank.joins[R.act]; const i = p.slots.indexOf(null); if (i >= 0) { p.slots[i] = x.id; return { placed: true }; } return { placed: false };
}
// put an attack in a slot; if it sat in another one, the two change places. One quick attack always stays: it is what the others are paid with
export function equip(D, R, hero, id, i) { const p = heroOf(R, hero); if (!p.own.includes(id) || i >= p.slots.length || p.slots[i] === id) return false; const next = [...p.slots], from = next.indexOf(id); if (from >= 0) next[from] = next[i]; next[i] = id; if (!next.some((a) => a && D.attacks[a].kind === 'quick')) return false; p.slots = next; return true; }
export const rankIn = (D, R, p, id) => rankOf(D, p, id, sumOf(D, R).drill);

// ---- arriving at a stop: everything it will offer is decided here
export function arrive(D, R, id) {
  const n = node(R, id), S = sumOf(D, R); R.at = id; R.path.push(id); const st = (R.stop = { kind: n.kind, id, done: false }), more = S.choice, price = (k) => Math.round(D.gold[k] * S.price * D.gold.byAct[R.act]);
  const G = D.slow?.shop || { attack: 2, relic: 2, supply: 2 }; if (n.kind === 'shop') st.goods = [...offerAttacks(D, R, G.attack), ...offerRelics(D, R, G.relic), ...offerSupplies(D, R, G.supply)].map((x) => ({ ...x, price: price(x.kind), sold: false })).concat({ kind: 'heal', price: price('heal'), sold: false }, { kind: 'lesson', price: price('lesson'), sold: false });
  if (n.kind === 'chest') st.offer = offerRelics(D, R, 3 + more);
  if (n.kind === 'event') { let e = n.event; const E = D.events[e]; if ((E.need === 'relic' && !R.relics.length) || (E.need === 'supply' && !R.supplies.length)) e = shuffle(R, Object.keys(D.events).filter((x) => !D.events[x].need && !R.met.includes(x) && !R.map.flat().some((m) => m.event === x) && (!D.events[x].acts || D.events[x].acts.includes(R.act))))[0] || 'spring'; st.event = e; R.met.push(e); }
  if (n.kind === 'join') { st.heroes = shuffle(R, D.order.filter((h) => !heroOf(R, h))).slice(0, 3); st.extra = Object.fromEntries(st.heroes.map((h) => [h, shuffle(R, Object.keys(D.attacks).filter((a) => D.attacks[a].hero === h && D.attacks[a].found)).slice(0, D.slow ? D.slow.friendBrings[R.act] : 1 + R.act)])); }
  return st;
}
// what this stop's fight is: the map's, or one an event started
export function specOf(D, R) { const p = specBase(D, R), k = roadOf(D, R); return { ...p, dmg: p.dmg * k.dmg, pace: p.pace * k.pace }; }
function specBase(D, R) {
  const n = node(R, R.at), A = actOf(D, R), st = R.stop; if (st.fight) { const y = Object.keys(A.fights).map(Number).filter((k) => k <= n.y).at(-1) ?? Number(Object.keys(A.fights)[0]), F = A.fights[y]; return { foes: st.fight.mirror ? R.party.map((p) => 'm-' + p.id) : st.fight.foes, hp: F.hp, dmg: F.dmg, pace: F.pace, gold: Math.round(F.gold * 0.5), bg: F.bg, finishers: false, kind: 'event', act: R.act }; }
  const F = A.fights[n.y], e = n.kind === 'elite' ? F.elite : F, T = D.twists[n.twist] || {}; return { twist: n.twist, first: T.first, lands: T.lands, both: T.both, supply: T.supply, relic: T.relic, foes: n.foes, hp: e.hp, dmg: e.dmg * (T.dmg || 1), pace: e.pace * (T.pace || 1), gold: e.gold * (T.gold || 1), bg: n.foes.map((f) => D.foes[f].bg).find(Boolean) || e.bg, finishers: n.kind === 'boss', kind: n.kind, act: R.act };
}
export function startFight(D, R) { const s = createFight(D, specOf(D, R), { party: R.party.map((p) => ({ ...p, max: maxOf(D, R, p.id) })), seed: R.seed * 31 + R.act * 101 + node(R, R.at).y * 7 + node(R, R.at).x, relics: holds(R), gold: R.gold, feather: R.feather, supplies: R.supplies }); s.act = R.act; s.w *= roadOf(D, R).window; return s; }
// after a won fight: health and ranks carry over, gold is paid, the elite and the boss offer something
export function wonFight(D, R, s) {
  R.fights++; const S = sumOf(D, R); R.feather = s.feather || (R.feather && !R.relics.includes('feather')); R.supplies = [...s.supplies]; const sp = specOf(D, R), st = R.stop;
  for (const u of s.units) if (u.side === 'hero') { const p = heroOf(R, u.id); p.hp = u.hp > 0 ? Math.min(u.max, Math.round(u.hp + u.max * S.after)) : Math.round(u.max * D.reviveAt); p.lands = { ...u.lands }; }
  const gold = Math.round(sp.gold * S.gold) + s.gold; R.gold += gold; R.boons = (R.boons || []).map((b) => ({ ...b, left: b.left - 1 })).filter((b) => b.left > 0); st.won = true; st.gold = gold;
  if ((rand(R) < D.supplyChance || S.pouch || sp.supply) && (S.pouch || sp.kind !== 'boss') && R.supplies.length < pouchOf(D, R)) { const x = offerSupplies(D, R, 1)[0]; gain(D, R, x); st.found = x.id; }
  if (D.slow) { if (sp.kind === 'boss' && R.act < D.acts.length - 1) { R.room = R.act + 1; fillSlots(D, R); } const n = node(R, R.at), l = sp.kind === 'elite' || sp.kind === 'boss' || teaches(D, n) ? offerAttacks(D, R, 3 + S.choice) : []; if (l.length) st.offer = l; st.both = !!sp.both || (!l.length && (sp.kind === 'elite' || teaches(D, n))); st.relicOffer = sp.kind === 'elite' ? offerRelics(D, R, 2 + S.choice) : sp.kind === 'boss' ? (R.act < D.acts.length - 1 ? offerRelics(D, R, 3, 'boss') : null) : sp.relic ? offerRelics(D, R, sp.relic + S.choice) : null; return st; }
  if (sp.both) st.both = true; if (sp.relic) st.relicOffer = offerRelics(D, R, sp.relic + S.choice);
  if (sp.kind === 'fight') st.offer = offerAttacks(D, R, 2 + S.choice); // or practise() instead
  if (sp.kind === 'elite') { st.offer = offerAttacks(D, R, 3 + S.choice); st.relicOffer = offerRelics(D, R, 2 + S.choice); } if (sp.kind === 'boss') { st.offer = offerAttacks(D, R, 3 + S.choice); if (R.act < D.acts.length - 1) st.relicOffer = offerRelics(D, R, 3, 'boss'); } return st;
}
export const join = (D, R, id) => { const p = newHero(D, R, id), more = R.stop.extra[id]; p.own.push(...more); const T = D.slow ? D.slow.friendTrained[R.act] : R.act; if (T) for (const a of p.own) p.trained[a] = T; R.party.push(p); fillSlots(D, R); healAll(D, R, D.joinHeal); R.log.push('join:' + id); return more; };
export const canPay = (R, c) => R.gold + Math.min(0, c[2].gold || 0) >= 0 && (!c[2].stake || R.gold >= c[2].stake) && !(c[2].supply < 0 && !R.supplies.length) && !(c[2].lose && !R.relics.length);
// is the pouch too full for what this choice gives? Then the page says so; a choice that gives nothing else cannot be taken
export const pouchFull = (D, R, c) => c[2].supply > 0 && R.supplies.length >= pouchOf(D, R), noRoom = (D, R, c) => !!D.slow && !!c[2].attack && !learnable(D, R).length, hollow = (D, R, c) => pouchFull(D, R, c) && !['relic', 'attack', 'boon', 'master', 'rank', 'max', 'fight', 'trial', 'luck'].some((k) => c[2][k]) && !(c[2].hp > 0) && !(c[2].gold > 0);
// nobody needs it: a choice that only heals cannot be paid for
export const wellAlready = (D, R, c) => c[2].hp > 0 && Object.keys(c[2]).every((k) => k === 'hp' || (k === 'gold' && c[2].gold < 0)) && R.party.every((p) => p.hp >= maxOf(D, R, p.id));
// what a choice (or a won try, or a won fight) does. Says what happened: { hp: [...], gold, relics, ranks, supplies, offer, trial, fight }
export function apply(D, R, e, out = {}) {
  if (e.luck) { apply(D, R, pick(R, e.luck), out); if (!Object.keys(out).length) out.nothing = true; }
  if (e.hp) out.hp = healAll(D, R, e.hp); if (e.gold) { const g = Math.max(-R.gold, e.gold); R.gold += g; if (e.luck && g < 0) out.bet = -g; else out.gold = (out.gold || 0) + g; } if (e.max) { grown(D, R, () => (R.more = (R.more || 0) + e.max)); out.max = e.max; }
  const spill = (l) => { if (l.length) out.spilled = l; }, relic = (tier) => { const x = offerRelics(D, R, 1, tier)[0]; if (x) { gain(D, R, x); (out.relics ??= []).push(x.id); } else { R.gold += 60; out.gold = (out.gold || 0) + 60; } }; let gone = null; if (e.lose && R.relics.length) { const l = R.relics.filter((x) => D.relics[x].tier !== 'boss'), id = pick(R, l.length ? l : R.relics); gone = out.lost = id; } for (let i = 0; i < (e.relic || 0); i++) relic(null); if (gone) spill(grownDrop(D, R, gone)); if (e.boon) { R.boons = [...(R.boons || []).filter((b) => b.id !== e.boon), { id: e.boon, left: D.boonFights }]; out.boon = e.boon; }
  if (e.master) { const all = R.party.flatMap((p) => p.slots.filter((a) => a && rankIn(D, R, p, a) < D.rank.master).map((a) => [p, a])); if (all.length) { const [p, a] = pick(R, all); trainUp(R, p.id, a, D.rank.master - rankIn(D, R, p, a)); out.master = a; } else e = { ...e, rank: 2 }; } if (e.risk) relic('risk');
  if (e.swap && R.relics.length) { const id = pick(R, R.relics.filter((x) => D.relics[x].tier !== 'boss').length ? R.relics.filter((x) => D.relics[x].tier !== 'boss') : R.relics); spill(grownDrop(D, R, id)); out.lost = id; out.offer = offerRelics(D, R, e.swap, 'boss'); } if (e.boss) out.offer = offerRelics(D, R, e.boss, 'boss');
  for (let i = 0; i < (e.rank || 0) + (e.rank2 || 0); i++) { const all = R.party.flatMap((p) => p.slots.filter((a) => a && rankIn(D, R, p, a) < D.rank.max).map((a) => [p, a])), fresh = all.filter(([, a]) => !(out.ranks || []).includes(a)); if (all.length) { const [p, a] = pick(R, fresh.length ? fresh : all); { const was = rankIn(D, R, p, a); trainUp(R, p.id, a, e.rank2 ? 2 : 1); if (rankIn(D, R, p, a) - was > 1) out.two = true; } (out.ranks ??= []).push(a); } }
  if (e.supply > 0) for (const x of offerSupplies(D, R, e.supply)) if (gain(D, R, x).placed) (out.supplies ??= []).push(x.id); else out.full = true; if (e.supply < 0) out.gave = R.supplies.splice(Math.floor(rand(R) * R.supplies.length), 1)[0];
  if (e.attack) { out.offer = offerAttacks(D, R, e.attack + sumOf(D, R).choice); if (D.slow && !out.offer.length) { delete out.offer; apply(D, R, { rank: 1 }, out); } } if (e.mix) out.offer = [...offerAttacks(D, R, R.supplies.length < pouchOf(D, R) ? 1 : 2), ...offerRelics(D, R, 1), ...(R.supplies.length < pouchOf(D, R) ? offerSupplies(D, R, 1) : [])]; if (e.trial) out.trial = e.trial; if (e.fight) out.fight = e.fight; return out;
}
function grownDrop(D, R, id) { R.relics = R.relics.filter((x) => x !== id); for (const p of R.party) { p.hp = Math.min(p.hp, maxOf(D, R, p.id)); const n = slotsOf(D, R); while (p.slots.length > n) { const quick = (a) => a && D.attacks[a].kind === 'quick', i = p.slots.length - 1, only = quick(p.slots[i]) && p.slots.filter(quick).length === 1; p.slots.splice(only ? i - 1 : i, 1); } } return R.supplies.splice(pouchOf(D, R)); }
export const choose = (D, R, c) => apply(D, R, wellAlready(D, R, c) ? { gold: D.wellGold } : c[2]); // nobody needs healing: a little gold instead, so a risk is never the only way on
// the other choice after an ordinary fight: a random attack you carry gains a rank
// two attacks to choose from when you practise
export function practiseTwo(D, R) { const by = R.party.map((p) => p.slots.filter((a) => a && rankIn(D, R, p, a) < D.rank.max).map((a) => [p.id, a])).filter((l) => l.length), l = shuffle(R, by).map((x) => shuffle(R, x)); return l.length > 1 ? [l[0][0], l[1][0]] : l.length ? l[0].slice(0, 2) : []; }
export function practise(D, R) { const all = R.party.flatMap((p) => p.slots.filter((a) => a && rankIn(D, R, p, a) < D.rank.max).map((a) => [p, a])); if (!all.length) return null; const [p, a] = pick(R, all); trainUp(R, p.id, a); return a; }
export function trainUp(R, hero, id, n = 1) { const p = heroOf(R, hero); p.trained[id] = (p.trained[id] || 0) + n; R.log.push('train:' + id); }
export function buy(D, R, i) { const g = R.stop.goods[i]; if (g.sold || R.gold < g.price || (g.kind === 'supply' && R.supplies.length >= pouchOf(D, R))) return null; R.gold -= g.price; if (g.kind === 'lesson') { if (D.slow) g.sold = true; else g.price = Math.round(g.price * D.gold.lessonUp); return { placed: true }; } g.sold = true; // the lesson can be bought again, dearer each time
  if (g.kind === 'heal') { healAll(D, R, D.gold.healBy); return { placed: true }; } const was = sumOf(D, R).price, r = gain(D, R, g), k = sumOf(D, R).price / was; if (k !== 1) for (const x of R.stop.goods) if (!x.sold) x.price = Math.round(x.price * k); return r; }
