// Party fight rules: pure and seeded. No screen, no sound, no clock, no Math.random.
export function rand(s) {
  let t = (s.rng = (s.rng + 0x6d2b79f5) | 0);
  t = Math.imul(t ^ (t >>> 15), 1 | t);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
export const copy = (s) => { const c = { ...s, units: s.units.map((u) => ({ ...u })) }; for (const u of c.units) if (u.side === 'hero') { u.lands = { ...u.lands }; } return c; };

// ---- one press: how far it was from the perfect moment, in ms (null = no press)
export function judge(D, ms) {
  if (ms === null || ms === undefined) return 'missed';
  if (Math.abs(ms) <= D.press.perfectMs) return 'perfect';
  if (Math.abs(ms) <= D.press.halfWindowMs) return 'good';
  return ms < 0 ? 'early' : 'late';
}
export const landed = (v) => v === 'perfect' || v === 'good';

// ---- a party carries over between the fights of a run
export const newHero = (D, id) => ({ id, hp: D.heroes[id].hp, marks: 0, lands: {}, known: ['quick', 'heavy', 'special'], plus: [] });
export const newParty = (D) => D.order.map((id) => newHero(D, id));

export function createFight(D, spec, { party = newParty(D), seed = 1, guard = true } = {}) {
  const s = { rng: (seed * 7919) | 0, guard, over: null, turns: 0, units: [] };
  party.forEach((p, i) => s.units.push({ uid: 'h' + i, side: 'hero', id: p.id, hp: p.hp, max: D.heroes[p.id].hp, next: 20 + i * 14 + Math.floor(rand(s) * 8), marks: p.marks, lands: { ...p.lands }, known: [...p.known], plus: [...p.plus] }));
  spec.foes.forEach((id, i) => { const f = D.foes[id], hp = Math.round(f.hp * spec.hp); s.units.push({ uid: 'f' + i, side: 'foe', id, hp, max: hp, next: 34 + Math.floor(f.delay * (0.35 + 0.3 * rand(s))), power: spec.dmg, step: 0, stun: 0, steady: 0, ward: 0, burn: 0, plan: null }); });
  for (const u of s.units) if (u.side === 'foe') plan(D, s, u);
  return s;
}
export const unit = (s, uid) => s.units.find((u) => u.uid === uid);
export const alive = (s, side) => s.units.filter((u) => u.side === side && u.hp > 0);
export const actor = (s) => s.units.reduce((a, u) => (u.hp > 0 && (!a || u.next < a.next) ? u : a), null);

// ---- attacks
export function attackOf(D, u, id) {
  const H = D.heroes[u.id]; if (id === 'finisher') return H.finisher;
  const a = H.attacks[id] || H.extra[id]; if (!u.plus.includes(id) || !a.plus) return a;
  const p = a.plus, n = a.at.length; return { ...a, at: [...a.at, a.at[n - 1] + p.at], dmg: [...a.dmg, p.dmg], pose: [...a.pose, p.pose], late: p.late ? [...(a.late || []), n] : a.late };
}
export const levelOf = (D, u, id) => (id === 'finisher' ? 0 : D.level.at.filter((n) => (u.lands[id] || 0) >= n).length);
export const optionsOf = (D, u) => [...u.known, ...(u.marks >= D.meter ? ['finisher'] : [])];
export const armoured = (D, f) => !!(D.foes[f.id].armoured || f.ward);

function hurt(s, u, n) { const was = u.hp; u.hp = Math.max(0, u.hp - n); if (was && !u.hp) { u.stun = u.ward = u.burn = 0; } settle(s); return was - u.hp; }
function settle(s) { if (!alive(s, 'foe').length) s.over = 'win'; else if (!alive(s, 'hero').length) s.over = 'loss'; }

// what one landed press does; changes the fight and says what happened
export function landPress(D, s, uid, id, target, k, verdict) {
  const u = unit(s, uid), a = attackOf(D, u, id), n = a.dmg[k] * D.level.power[levelOf(D, u, id)] * (verdict === 'perfect' ? D.perfectBonus : 1), out = [];
  if (a.heal) { for (const h of alive(s, 'hero')) { const g = Math.min(h.max - h.hp, Math.round(n)); h.hp += g; out.push({ uid: h.uid, heal: g }); } return out; }
  const list = a.all ? alive(s, 'foe') : [unit(s, target)];
  for (const f of list) {
    const low = a.execute && f.hp < f.max / 2, bounce = armoured(D, f) && !a.bites, dead = f.hp <= 0;
    const d = Math.max(1, Math.round(n * (low ? a.execute : 1) * (bounce ? D.armour : 1)));
    if (!dead) hurt(s, f, d); out.push({ uid: f.uid, dmg: d, bounce, low, dead: f.hp <= 0, killed: !dead && f.hp <= 0 });
  }
  return out;
}
// the attack is over (landed in full or not): effects, marks, levels, and when this hero is up next
export function endAttack(D, s, uid, id, target, full, done = 0) { // done = presses landed before the miss
  const u = unit(s, uid), a = attackOf(D, u, id), out = { full, level: 0 }; s.turns++;
  if (id === 'finisher') u.marks = 0;
  else if (full) {
    const was = levelOf(D, u, id); u.lands[id] = (u.lands[id] || 0) + 1; const lv = levelOf(D, u, id); if (lv > was) out.level = lv + 1;
    const had = u.marks; u.marks = Math.min(D.meter, u.marks + a.marks); out.ready = had < D.meter && u.marks >= D.meter;
    const f = a.all || a.heal ? null : unit(s, target);
    if (a.stun && f.hp > 0) { if (f.steady) out.steady = true; else { f.stun = 1; if (f.plan?.big || f.plan?.charge) { out.broke = true; } out.stun = true; } }
    if (a.burn && f.hp > 0) { f.burn = a.burn[1]; f.burnFor = Math.round(a.burn[0] * D.level.power[levelOf(D, u, id)]); out.burn = true; }
    if (a.rally) for (const h of alive(s, 'hero')) if (h !== u) h.marks = Math.min(D.meter, h.marks + a.rally);
    out.rally = !!a.rally; out.again = !!a.again;
  }
  u.next += a.again && full ? 1 : full || id === 'finisher' ? a.delay : Math.round(a.delay * (D.broken + (1 - D.broken) * (done / a.at.length))); // a broken attack is a shorter one: the next turn comes sooner
  if (a.again && full) { const first = Math.min(...s.units.filter((x) => x.hp > 0 && x !== u).map((x) => x.next)); u.next = Math.min(u.next, first - 0.5); }
  return out;
}

// ---- enemies. Their next move is decided ahead, so the screen can show it.
export function plan(D, s, f) {
  const F = D.foes[f.id]; let id = F.loop[f.step % F.loop.length]; const m = F.moves[id];
  const heroes = alive(s, 'hero'), pick = heroes.length ? heroes[Math.floor(rand(s) * heroes.length)].uid : null;
  f.plan = { id, ...m, target: m.all || m.charge || m.ward || m.heal ? null : pick, spare: pick };
}
// call at the start of an enemy's turn: burning, a lost turn, or the move it will make now
export function foeStart(D, s, uid) {
  const f = unit(s, uid), F = D.foes[f.id], out = { uid, plan: null }; s.turns++; f.ward = 0;
  if (f.burn) { f.burn--; out.burn = hurt(s, f, f.burnFor); if (!f.hp) { out.dead = true; return out; } }
  if (f.stun) { f.stun = 0; f.steady = 1; out.stunned = true; if (f.plan.big) f.step = 0; else if (f.plan.charge) f.step += 2; plan(D, s, f); f.next += F.delay; return out; }
  f.steady = 0; let p = f.plan;
  if (p.heal) { const hurtest = alive(s, 'foe').filter((x) => x.hp < x.max * 0.93).sort((a, b) => a.hp / a.max - b.hp / b.max)[0]; if (hurtest) p = { ...p, target: hurtest.uid }; else p = { id: 'smite', ...F.moves.smite, target: p.spare }; }
  if (p.dmg && !p.all && !(unit(s, p.target)?.hp > 0)) { const h = alive(s, 'hero'); p = { ...p, target: h[Math.floor(rand(s) * h.length)].uid }; }
  out.plan = p; return out;
}
// the blow lands. ms = how far the guard press was from perfect (null = none)
export function foeLand(D, s, uid, p, ms = null) {
  const f = unit(s, uid), out = { hits: [], verdict: null };
  if (p.heal) { const t = unit(s, p.target), g = Math.min(t.max - t.hp, Math.round(p.heal)); t.hp += g; out.heal = { uid: t.uid, n: g }; }
  if (p.ward) f.ward = 1;
  if (p.dmg) {
    const v = judge(D, ms), k = !s.guard ? D.guard.off : v === 'perfect' ? D.guard.perfect : v === 'good' ? D.guard.good : D.guard.none; out.verdict = s.guard ? v : null;
    for (const h of p.all ? alive(s, 'hero') : [unit(s, p.target)]) { const d = Math.max(1, Math.round(p.dmg * f.power * k)); hurt(s, h, d); out.hits.push({ uid: h.uid, dmg: d, dead: !h.hp }); }
  }
  f.step++; f.next += D.foes[f.id].delay; if (!s.over) plan(D, s, f); return out;
}

// ---- who acts next. extra = how long the hero choosing now will take, to show where the choice puts them
export function orderOf(D, s, n = 8, extra = null) {
  const q = s.units.filter((u) => u.hp > 0).map((u) => ({ uid: u.uid, t: u.next, d: u.side === 'foe' ? D.foes[u.id].delay : 90, stun: u.stun })), out = [], first = actor(s); if (!first) return [];
  while (out.length < n) { const a = q.reduce((x, y) => (y.t < x.t ? y : x)); out.push({ uid: a.uid, stun: a.stun }); a.stun = 0; a.t += out.length === 1 && extra !== null ? extra : a.d; }
  return out;
}

// ---- the run: what is carried on, and the three rewards
export function carry(D, s) { return s.units.filter((u) => u.side === 'hero').map((u) => ({ id: u.id, hp: u.hp > 0 ? u.hp : Math.round(u.max * D.between.reviveAt), marks: u.marks, lands: { ...u.lands }, known: [...u.known], plus: [...u.plus] })); }
export function rewards(D, party, seed) {
  const r = { rng: (seed * 104729 + 17) | 0 }, one = (a) => a[Math.floor(rand(r) * a.length)];
  const fresh = party.flatMap((p) => Object.keys(D.heroes[p.id].extra).filter((id) => !p.known.includes(id)).map((id) => ({ kind: 'new', hero: p.id, id })));
  const up = party.flatMap((p) => ['quick', 'heavy', 'special'].filter((id) => !p.plus.includes(id)).map((id) => ({ kind: 'plus', hero: p.id, id })));
  const a = one(fresh), others = up.filter((x) => x.hero !== a.hero); return [a, one(others.length ? others : up), { kind: 'heal' }];
}
export function take(D, party, w) {
  return party.map((p) => { const q = { ...p, known: [...p.known], plus: [...p.plus] }; if (w.kind === 'heal') q.hp = Math.min(D.heroes[p.id].hp, Math.round(p.hp + D.heroes[p.id].hp * D.between.heal)); else if (w.hero === p.id) (w.kind === 'new' ? q.known : q.plus).push(w.id); return q; });
}
