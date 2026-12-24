// Act one, the fight's rules: pure and seeded. No screen, no sound, no clock, no Math.random.
export function rand(s) {
  let t = (s.rng = (s.rng + 0x6d2b79f5) | 0);
  t = Math.imul(t ^ (t >>> 15), 1 | t);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
export const copy = (s) => ({ ...s, units: s.units.map((u) => (u.side === 'hero' ? { ...u, lands: { ...u.lands } } : { ...u })) });

// ---- Relics: what the ones you carry add up to
export function relicSum(D, ids) {
  const t = { perfect: 0, burn: 0, guardFocus: 0, counter: 1, killHeal: 0, gold: 1, startFocus: 0, long: 0, stunned: 0, revive: 0, all: 0, window: 1 };
  for (const id of ids) for (const [k, v] of Object.entries(D.relics[id])) if (typeof v === 'number') { if (['counter', 'gold', 'window'].includes(k)) t[k] *= v; else t[k] += v; } return t;
}

// ---- one press: how far it was from the right moment, in ms (null = no press). w = how wide the windows are (1, or less with a risky Relic)
export function judge(D, ms, w = 1) {
  if (ms === null || ms === undefined) return 'missed';
  if (Math.abs(ms) <= D.press.perfectMs * w) return 'perfect';
  if (Math.abs(ms) <= D.press.halfWindowMs * w) return 'good';
  return ms < 0 ? 'early' : 'late';
}
export const landed = (v) => v === 'perfect' || v === 'good';

// ---- a fight. party = [{ id, hp, lands, trained, slots }], relics = ids, feather = the Phoenix Feather has not been used yet
export function createFight(D, spec, { party, seed = 1, relics = [], feather = true } = {}) {
  const R = relicSum(D, relics), s = { rng: (seed * 7919) | 0, over: null, turns: 0, relics, R, w: R.window, feather: feather && R.revive > 0, block: 0, finishers: !!spec.finishers, pace: spec.pace || 1, kills: 0, units: [] };
  party.forEach((p, i) => s.units.push({ uid: 'h' + i, side: 'hero', id: p.id, hp: p.hp, max: D.heroes[p.id].hp, next: 16 + i * 12 + Math.floor(rand(s) * 8), focus: Math.min(D.focus.max, D.focus.start + R.startFocus), marks: spec.finishers ? D.meterStart : 0, lands: { ...p.lands }, trained: p.trained || {}, slots: p.slots.filter(Boolean), again: 0, lit: !R.burn }));
  spec.foes.forEach((id, i) => { const f = D.foes[id], hp = Math.round(f.hp * spec.hp); s.units.push({ uid: 'f' + i, side: 'foe', id, hp, max: hp, next: Math.floor((26 + i * 7 + f.delay * 0.4 * rand(s)) * (spec.pace || 1)), power: spec.dmg, step: Math.floor(rand(s) * (f.big ? 1 : f.loop.length)), stun: 0, steady: 0, ward: 0, burn: 0, burnFor: 0, crack: 0, plan: null }); });
  for (const u of s.units) if (u.side === 'foe') { if (D.foes[u.id].moves[D.foes[u.id].loop[u.step]].big) u.step--; plan(D, s, u); }
  return s;
}
export const unit = (s, uid) => s.units.find((u) => u.uid === uid);
export const alive = (s, side) => s.units.filter((u) => u.side === side && u.hp > 0);
export const actor = (s) => s.units.reduce((a, u) => (u.hp > 0 && (!a || u.next < a.next) ? u : a), null);

// ---- attacks
export const attackOf = (D, u, id) => (id === 'finisher' ? D.finishers[u.id] : D.attacks[id]);
export const rankOf = (D, u, id) => (id === 'finisher' ? 1 : Math.min(D.rank.max, 1 + D.rank.at.filter((n) => (u.lands[id] || 0) >= n).length + (u.trained?.[id] || 0)));
export const powerOf = (D, u, id) => 1 + D.rank.step * (rankOf(D, u, id) - 1);
export const costOf = (D, id) => (id === 'finisher' ? 0 : D.focus.cost[D.attacks[id].kind] || 0);
export const optionsOf = (D, s, u) => [...u.slots, ...(s.finishers && u.marks >= D.meter ? ['finisher'] : [])];
export const canUse = (D, u, id) => costOf(D, id) <= u.focus;
export const armoured = (D, f) => !f.crack && !!(D.foes[f.id].armoured || f.ward);
export const winding = (f) => !!(f.plan?.charge || f.plan?.big);
const focus = (D, u, n) => { const was = u.focus; u.focus = Math.max(0, Math.min(D.focus.max, u.focus + n)); return u.focus - was; };

function hurt(D, s, u, n) {
  const was = u.hp; u.hp = Math.max(0, u.hp - n);
  if (was && !u.hp) { if (u.side === 'hero' && s.feather) { s.feather = false; u.hp = Math.round(u.max * s.R.revive); u.rose = true; } else { u.stun = u.ward = u.burn = 0; if (u.side === 'foe') { s.kills++; if (s.R.killHeal) for (const h of alive(s, 'hero')) h.hp = Math.min(h.max, h.hp + s.R.killHeal); } } }
  if (!alive(s, 'foe').length) s.over = 'win'; else if (!alive(s, 'hero').length) s.over = 'loss'; return was - u.hp;
}
// how much one press of an attack does to one enemy, before the verdict
export function pressDamage(D, s, u, id, f, k) {
  const a = attackOf(D, u, id), R = s.R, low = a.execute && f.hp < f.max / 2;
  return a.dmg[k] * powerOf(D, u, id) * (1 + R.all + (a.at.length >= 5 && id !== 'finisher' ? R.long : 0)) * (low ? a.execute : 1) * (f.crack ? D.crack : 1) * (f.stun ? 1 + R.stunned : 1) * (armoured(D, f) && !a.bites ? D.armour : 1);
}
// paying for an attack, the moment it starts
export function pay(D, s, uid, id) { const u = unit(s, uid), n = costOf(D, id); u.focus -= n; if (id === 'finisher') u.marks = 0; u.dealt = 0; return n; }

// what one landed press does; changes the fight and says what happened. Entries: { uid, dmg | heal, ... }
export function landPress(D, s, uid, id, target, k, verdict) {
  const u = unit(s, uid), a = attackOf(D, u, id), out = [], perfect = verdict === 'perfect', bonus = perfect ? (a.crit || D.perfectBonus) * (1 + s.R.perfect) : 1; out.focus = 0;
  if (a.kind === 'quick') out.focus += focus(D, u, D.focus.quick); if (a.refund && perfect) out.focus += focus(D, u, a.refund);
  if (a.heal) { for (const h of alive(s, 'hero')) { const g = Math.min(h.max - h.hp, Math.round(a.dmg[k] * powerOf(D, u, id) * (perfect ? D.perfectBonus : 1))); h.hp += g; out.push({ uid: h.uid, heal: g }); } return out; }
  for (const f of a.all ? alive(s, 'foe') : [unit(s, target)]) {
    if (f.hp <= 0) { out.push({ uid: f.uid, dmg: 0, dead: true }); continue; }
    const bounce = armoured(D, f) && !a.bites, low = a.execute && f.hp < f.max / 2, d = Math.max(1, Math.round(pressDamage(D, s, u, id, f, k) * bonus)); hurt(D, s, f, d); u.dealt += d;
    const e = { uid: f.uid, dmg: d, bounce, low, crit: !!a.crit && perfect, dead: f.hp <= 0, killed: f.hp <= 0 };
    if (f.hp > 0 && a.crack && perfect && !f.crack) { f.crack = 1; f.ward = 0; e.cracked = true; }
    if (f.hp > 0 && a.ignite && perfect) { f.burn = D.burnTurns; f.burnFor = Math.round(f.burnFor + a.ignite * powerOf(D, u, id)); e.lit = true; } out.push(e);
  }
  return out;
}
// the attack is over (landed in full or not): its effect, the rank, and when this hero is up next. done = presses landed before the miss
export function endAttack(D, s, uid, id, target, full, done = 0) {
  const u = unit(s, uid), a = attackOf(D, u, id), out = { full, rank: 0, spread: [] }; s.turns++; const f = a.all || a.heal ? null : unit(s, target), was = rankOf(D, u, id), wasAgain = u.again; u.again = 0;
  if (full && id !== 'finisher') {
    u.lands[id] = (u.lands[id] || 0) + 1; if (rankOf(D, u, id) > was) out.rank = rankOf(D, u, id); if (s.finishers) { const had = u.marks; u.marks = Math.min(D.meter, u.marks + (a.kind === 'quick' ? 1 : 2)); out.ready = had < D.meter && u.marks >= D.meter; }
    if (f && f.hp > 0 && (a.stun || (a.kind === 'heavy' && winding(f)))) { if (f.steady && !winding(f)) out.steady = true; else { out.broke = winding(f); f.stun = 1; out.stun = true; } }
    if (f && f.hp > 0 && a.burn) { f.burn = D.burnTurns; f.burnFor = Math.round(a.burn * powerOf(D, u, id)); out.burn = true; }
    if (f && f.hp > 0 && !u.lit) { f.burn = D.burnTurns; f.burnFor = Math.max(f.burnFor || 0, s.R.burn); out.burn = true; } if (!a.heal) u.lit = true;
    if (a.rally) { for (const h of alive(s, 'hero')) focus(D, h, a.rally); out.rally = true; } if (a.block) { s.block = 1; out.block = true; }
    if (a.spread) for (const o of alive(s, 'foe')) if (o !== f) { const d = Math.round(u.dealt * a.spread * (armoured(D, o) ? 0.5 : 1)); hurt(D, s, o, d); out.spread.push({ uid: o.uid, dmg: d, killed: o.hp <= 0 }); }
    if (a.again) { if (wasAgain) out.spent = true; else { out.again = true; u.again = 1; } }
  }
  u.next += full || id === 'finisher' ? a.delay : Math.round(a.delay * (D.broken + (1 - D.broken) * (done / a.at.length))); // a broken attack is a shorter one: the next turn comes sooner
  if (out.again) { const first = Math.min(...s.units.filter((x) => x.hp > 0 && x !== u).map((x) => x.next)); u.next = Math.min(u.next, first - 0.5); }
  return out;
}

// ---- enemies. Their next move is decided ahead, so the screen can show it.
export function plan(D, s, f) {
  const F = D.foes[f.id], id = F.loop[f.step % F.loop.length], m = F.moves[id], heroes = alive(s, 'hero'), pick = heroes.length ? heroes[Math.floor(rand(s) * heroes.length)].uid : null;
  f.plan = { id, ...m, blows: m.dmg ? (m.at || [0]).length : 0, target: m.all || m.charge || m.ward || m.heal ? null : pick, spare: pick };
}
// call at the start of an enemy's turn: burning, a lost turn, or the move it will make now
export function foeStart(D, s, uid) {
  const f = unit(s, uid), F = D.foes[f.id], out = { uid, plan: null }; s.turns++; f.ward = 0;
  if (f.burn) { f.burn--; out.burn = hurt(D, s, f, f.burnFor); if (!f.burn) f.burnFor = 0; if (!f.hp) { out.dead = true; return out; } }
  if (f.stun) { f.stun = 0; f.steady = 1; out.stunned = true; if (f.plan.charge) f.step += 2; else if (f.plan.big) f.step++; plan(D, s, f); f.next += F.delay * s.pace; return out; }
  f.steady = 0; let p = f.plan;
  if (p.heal) { const hurtest = alive(s, 'foe').filter((x) => x.hp < x.max * 0.93).sort((a, b) => a.hp / a.max - b.hp / b.max)[0]; if (hurtest) p = { ...p, target: hurtest.uid }; else p = { id: 'smite', ...F.moves.smite, blows: 1, target: p.spare }; }
  if (p.dmg && !p.all && !(unit(s, p.target)?.hp > 0)) { const h = alive(s, 'hero'); p = { ...p, target: h[Math.floor(rand(s) * h.length)].uid }; }
  out.plan = p; return out;
}
// one blow of a string lands (k = which). ms = how far the guard press was from perfect (null = none)
export function foeBlow(D, s, uid, p, k, ms = null) {
  const f = unit(s, uid), v = judge(D, ms, s.w), out = { verdict: v, hits: [], focus: 0 }; let share = v === 'perfect' ? D.guard.perfect : v === 'good' ? D.guard.good : D.guard.none;
  if (s.block && share) { s.block = 0; share = 0; out.blocked = true; }
  for (const h of p.all ? alive(s, 'hero') : [unit(s, p.target)]) { const d = share ? Math.max(1, Math.round(p.dmg * f.power * share)) : 0; if (d) hurt(D, s, h, d); if (landed(v) && h.hp > 0) out.focus = Math.max(out.focus, focus(D, h, (v === 'perfect' ? D.focus.perfectGuard : D.focus.guard) + s.R.guardFocus)); if (s.finishers && v === 'perfect') h.marks = Math.min(D.meter, h.marks + 1); out.hits.push({ uid: h.uid, dmg: d, dead: !h.hp, rose: !!h.rose }); h.rose = false; }
  return out;
}
// the enemy's turn is over. perfects = how many blows were guarded perfectly: each one is a blow of the counter-attack
export function foeEnd(D, s, uid, p, perfects = 0) {
  const f = unit(s, uid), out = { counter: [] };
  if (p.heal) { const t = unit(s, p.target), g = Math.min(t.max - t.hp, Math.round(p.heal * 1)); t.hp += g; out.heal = { uid: t.uid, n: g }; }
  if (p.ward && !f.crack) f.ward = 1;
  const by = p.dmg ? (p.all ? alive(s, 'hero')[0] : unit(s, p.target)) : null;
  if (perfects && by?.hp > 0) { out.by = by.uid; for (let i = 0; i < perfects && f.hp > 0; i++) { const d = Math.round(D.heroes[by.id].counter * s.R.counter * (1 + s.R.all) * (f.crack ? D.crack : 1)); hurt(D, s, f, d); out.counter.push(d); } out.killed = f.hp <= 0; }
  if (f.hp > 0) { f.step++; f.next += D.foes[f.id].delay * s.pace; if (!s.over) plan(D, s, f); } return out;
}

// ---- who acts next. extra = how long the hero choosing now will take, to show where the choice puts them
export function orderOf(D, s, n = 8, extra = null) {
  const q = s.units.filter((u) => u.hp > 0).map((u) => ({ uid: u.uid, t: u.next, d: u.side === 'foe' ? D.foes[u.id].delay * s.pace : 85, stun: u.stun, c: u.side === 'foe' && u.plan ? (u.plan.big ? 1 : u.plan.charge ? 2 : 0) : 0 })), out = [], first = actor(s); if (!first) return [];
  while (out.length < n) { const a = q.reduce((x, y) => (y.t < x.t ? y : x)); out.push({ uid: a.uid, stun: a.stun, big: a.c === 1 && !a.stun }); if (a.stun) a.c = 0; else a.c = Math.max(0, a.c - 1); a.stun = 0; a.t += out.length === 1 && extra !== null ? extra : a.d; }
  return out;
}
