// The fight's rules: pure and seeded. No screen, no sound, no clock, no Math.random.
export function rand(s) {
  let t = (s.rng = (s.rng + 0x6d2b79f5) | 0);
  t = Math.imul(t ^ (t >>> 15), 1 | t);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
export const copy = (s) => ({ ...s, supplies: [...s.supplies], used: [...s.used], bless: { ...s.bless }, atk: s.atk && { ...s.atk, on: [...s.atk.on], dealt: { ...s.atk.dealt } }, units: s.units.map((u) => (u.side === 'hero' ? { ...u, lands: { ...u.lands }, grow: { ...u.grow } } : { ...u })) });
const pickOf = (s, a) => a[Math.floor(rand(s) * a.length)];

// ---- Relics: what the ones you carry add up to
const KEYS = ['links', 'fuse', 'riposte', 'third', 'perfect', 'fullBurn', 'lit', 'guardFocus', 'killHeal', 'killFocus', 'startFocus', 'long', 'stunned', 'revive', 'mercies', 'hp', 'after', 'train', 'mirror', 'weak', 'first', 'spike', 'choice', 'pouch', 'first1', 'quick', 'wide', 'skin', 'marks', 'payx', 'payAll', 'streak0', 'keep', 'emberMax', 'ember0', 'pass', 'markx', 'oathHeal', 'oathMax', 'choir', 'blessing', 'slot', 'bolt', 'tick', 'echo', 'all', 'carry', 'quickEcho', 'storm5', 'eternal', 'wedge', 'miser', 'wounded', 'anvilhit', 'masterx', 'guardParty', 'payKeep', 'streakQuick', 'streak2', 'emberBurn', 'emberKeep', 'markQuick', 'markHeal', 'bloodCut', 'thorn', 'blessHeal', 'spill', 'lastx', 'assist', 'cheap'];
export function relicSum(D, ids) {
  const t = Object.fromEntries([...KEYS.map((k) => [k, 0]), ...D.multiply.map((k) => [k, 1])]);
  for (const id of ids) for (const [k, v] of Object.entries(D.relics[id] || D.boons[id])) if (typeof v === 'number') { if (D.multiply.includes(k)) t[k] *= v; else t[k] += v; } return t;
}

// ---- one press: how far it was from the right moment, in ms (null = no press). w = how wide the window is, sharp = how wide the perfect part is
export function judge(D, ms, w = 1, sharp = 1) {
  if (ms === null || ms === undefined) return 'missed';
  if (Math.abs(ms) <= D.press.perfectMs * w * sharp) return 'perfect';
  if (Math.abs(ms) <= D.press.halfWindowMs * w) return 'good';
  return ms < 0 ? 'early' : 'late';
}
export const landed = (v) => v === 'perfect' || v === 'good';
// presses that come fast after another are judged a little more kindly, and so is letting go of a bow
export const windowOf = (D, s, times, k, hold = null) => s.w * (hold?.includes(k) ? D.press.holdWide : k && times[k] - times[k - 1] < D.press.fastMs ? D.press.fastWide : 1);

// ---- a fight. party = [{ id, hp, max, lands, trained, slots }], relics = ids, feather = the Phoenix Feather has not been used yet
export function createFight(D, spec, { party, seed = 1, relics = [], feather = true, supplies = [], gold = 0 } = {}) {
  const R = relicSum(D, relics), s = { rng: (seed * 7919) | 0, over: null, turns: 0, relics, R, w: R.window, feather: feather && R.revive > 0, block: 0, bless: { n: 0, left: 0 }, mercy: R.mercies, finishers: !!spec.finishers, pace: spec.pace || 1, kills: 0, gold: 0, fulls: 0, spill: 0, rich: Math.min(30, Math.floor(gold / 10)) * 0.01 * R.miser, supplies: [...supplies], used: [], atk: null, units: [] };
  party.forEach((p, i) => { const H = D.heroes[p.id], max = p.max || H.hp; s.units.push({ uid: 'h' + i, side: 'hero', id: p.id, hp: Math.min(max, p.hp), max, next: (R.first1 ? i * 3 : 14 + i * 11 + Math.floor(rand(s) * 8)), focus: H.blood ? 0 : Math.min(D.focus.max, D.focus.start + R.startFocus), marks: spec.finishers ? Math.min(D.meter, D.meterStart + R.marks) : 0, lands: { ...p.lands }, trained: p.trained || {}, drill: R.drill, cheap: R.cheap, cut: R.bloodCut, sure: 0, twice: 0, slots: p.slots.filter(Boolean), again: 0, lit: !R.lit, grow: {}, pay: 0, streak: p.id === 'rogue' ? R.streak0 : 0, embers: p.id === 'mage' ? R.ember0 : 0, bold: 0, oil: 0, fresh: 1, echo: R.echo ? 1 : 0, skin: R.skin, wing: 0 }); });
  if (spec.act) { const l = s.units.filter((u) => !D.heroes[u.id].blood), u = l[Math.floor(rand(s) * l.length)]; if (u) { u.focus = Math.min(D.focus.max, D.focus.eager + R.startFocus); s.eager = u.uid; } } // later acts: one of them comes in ready, so no two fights open the same
  spec.foes.forEach((id, i) => { const f = D.foes[id], hp = Math.round(f.hp * spec.hp); s.units.push({ uid: 'f' + i, side: 'foe', id, hp, max: hp, next: Math.floor((28 + i * 8 + f.delay * 0.4 * rand(s)) * (spec.pace || 1)), power: spec.dmg, step: Math.floor(rand(s) * (f.big ? 1 : f.loop.length)), stun: 0, steady: 0, ward: 0, burn: 0, burnFor: 0, crack: 0, prey: 0, rage: 0, rolls: 0, fast: 1, thorns: 0, plan: null }); });
  s.lands = spec.lands || 0; if (spec.first) s.units.filter((u) => u.side === 'foe').sort((a, b) => a.next - b.next).slice(0, spec.first).forEach((f, i) => { f.next = i * 2; });
  for (const u of s.units) if (u.side === 'foe') { if (D.foes[u.id].moves[D.foes[u.id].loop[u.step]].big) u.step--; plan(D, s, u); }
  return s;
}
export const unit = (s, uid) => s.units.find((u) => u.uid === uid);
export const alive = (s, side) => s.units.filter((u) => u.side === side && u.hp > 0);
export const actor = (s) => s.units.reduce((a, u) => (u.hp > 0 && (!a || u.next < a.next) ? u : a), null);

// ---- attacks
// an attack as this hero does it: from a certain rank on it has its second effect. (u.drill = the Drill Book, set when a fight is made)
export const mastered = (D, u, id, drill = u.drill || 1) => id !== 'finisher' && !!D.mastered[id] && rankOf(D, u, id, drill) >= D.rank.master;
export const attackOf = (D, u, id) => (id === 'finisher' ? D.finishers[u.id] : mastered(D, u, id) ? D.mastered[id] : D.attacks[id]);
export const rankOf = (D, u, id, drill = 1) => (id === 'finisher' ? 1 : Math.min(D.rank.max, 1 + D.rank.at.filter((n) => (u.lands[id] || 0) >= Math.ceil(n * drill)).length + (u.trained?.[id] || 0)));
export const powerOf = (D, u, id, drill = 1) => id === 'finisher' ? 1 + D.finRank * u.slots.reduce((n, a) => n + (a ? rankOf(D, u, a, drill) - 1 : 0), 0) : 1 + D.rank.step * (rankOf(D, u, id, drill) - 1);
export const costOf = (D, id, u = null) => (id === 'finisher' || D.heroes[D.attacks[id].hero].blood ? 0 : (D.focus.cost[D.attacks[id].kind] || 0) - (u?.cheap && D.attacks[id].kind === 'heavy' ? u.cheap : 0));
export const bloodOf = (D, u, id) => (id === 'finisher' || !D.heroes[u.id].blood ? 0 : Math.round((D.heroes[u.id].blood[D.attacks[id].kind] || 0) * u.max * (1 - (u.cut || 0)) * (u.cheap && D.attacks[id].kind === 'heavy' ? 0.67 : 1)));
export const optionsOf = (D, s, u) => [...u.slots, ...(s.finishers && u.marks >= D.meter ? ['finisher'] : [])];
export const canUse = (D, u, id) => costOf(D, id, u) <= u.focus && bloodOf(D, u, id) < u.hp;
export const armoured = (D, f) => !f.crack && !!((D.foes[f.id].armoured && !(D.foes[f.id].opens && (f.stun || f.plan?.charge || f.plan?.big))) || f.ward);
export const winding = (f) => !!(f.plan?.charge || f.plan?.big);
export const quickFocus = (D, a, k) => (a.kind !== 'quick' ? 0 : a.at.length === 1 ? D.focus.quick : k >= a.at.length - D.focus.quick ? 1 : 0); // a quick attack builds the same Focus however many presses it has: the last ones carry it
export const mend = (s, h, n) => { if (h.hp <= 0) return 0; const g = Math.min(h.max - h.hp, Math.round(n * s.R.healing)); h.hp += g; if (s.R.spill && s.atk) s.spill += Math.max(0, Math.round(n * s.R.healing) - g); return g; };
// Focus; for the one who has none, health
const focus = (D, s, u, n) => { if (D.heroes[u.id].blood) { if (n > 0) mend(s, u, n * D.mech.oathFocus); return 0; } const was = u.focus; u.focus = Math.max(0, Math.min(D.focus.max, u.focus + n)); return u.focus - was; };

// a last boss cannot be taken past half health in one go: he stops there, the fight changes, and the next turn is his
function turnOver(D, s, f) { f.held = 0; f.stun = f.steady = 0; if (!f.rage) plan(D, s, f); f.next = Math.min(...s.units.filter((x) => x.hp > 0 && x !== f).map((x) => x.next)) - 0.7; }
export function hurt(D, s, u, n) {
  const was = u.hp, half = Math.ceil(u.max / 2) - 1; u.hp = Math.max(0, u.hp - n); if (u.side === 'foe' && D.foes[u.id].gate && was > 0 && (u.held || (!u.turned && u.hp <= half))) { u.hp = half; u.turned = 1; u.held = 1; if (!s.atk) turnOver(D, s, u); }
  if (was && !u.hp) { if (u.side === 'hero' && s.feather) { s.feather = false; u.hp = Math.round(u.max * s.R.revive); u.rose = true; } else { if (s.R.fuse && u.side === 'foe' && u.burn) for (const t of alive(s, 'foe')) { t.burn = D.burnTurns; t.burnFor = Math.max(t.burnFor || 0, u.burnFor); (s.fused ??= []).push(t.uid); } u.stun = u.ward = u.burn = 0; if (u.side === 'foe') { s.kills++; if (s.atk) s.atk.kills++; for (const h of alive(s, 'hero')) { if (s.R.killHeal) mend(s, h, s.R.killHeal); if (s.R.killFocus) focus(D, s, h, s.R.killFocus); }
    if (u.prey) { if (s.R.markHeal) for (const h of alive(s, 'hero')) mend(s, h, s.R.markHeal * u.prey); const t = alive(s, 'foe').sort((a, b) => a.hp - b.hp)[0]; if (t) { t.prey = Math.min(D.mech.markMax, t.prey + Math.ceil(u.prey * (s.R.pass ? 1 : 0.5))); s.passed = t.uid; } u.prey = 0; } } } }
  if (!s.atk) settle(s); return was - u.hp;
}
// the fight is only decided between moves: an attack is always played to its end
const settle = (s) => { if (!alive(s, 'foe').length) s.over = 'win'; else if (!alive(s, 'hero').length) s.over = 'loss'; };

// ---- what makes a hero's next attack stronger, on top of its rank. Two pools: Relics, then the heroes' own ways
export function boost(D, s, u, id) {
  const a = attackOf(D, u, id), R = s.R, M = D.mech, n = a.at.length, spend = a.kind === 'heavy' || a.kind === 'special';
  const own = { bless: s.bless.left ? s.bless.n : 0, bold: u.bold, oil: u.oil, ember: u.id === 'mage' && spend ? u.embers * M.ember * (a.emberx || 1) : 0, wound: D.heroes[u.id].blood ? (M.wound + R.oathMax) * (1 - u.hp / u.max) : 0, low: a.low && u.hp < u.max / 2 ? a.low - 1 : 0, grow: (a.grow || 0) * (u.grow[id] || 0) };
  return { x: (1 + R.all + (n >= 5 ? R.long : 0) + (a.kind === 'quick' ? R.quick : 0) + (a.all ? R.wide : 0) + (u.fresh ? R.first : 0) + (u.riposte ? R.riposte : 0) + R.links * Math.min(10, s.chain || 0) + (R.third && a.kind === 'quick' && (u.quicks || 0) % 3 === 2 ? R.third : 0) + s.rich + (u.hp < u.max / 2 ? R.wounded : 0) + (mastered(D, u, id) ? R.masterx : 0)) * (1 + Object.values(own).reduce((x, y) => x + y)), own };
}
const payback = (D, s, u, id) => { const a = attackOf(D, u, id); return u.id === 'knight' && u.pay && (a.kind === 'heavy' || (a.kind === 'special' && s.R.payAll)) ? u.pay : 0; };
// how much one press of an attack does to one enemy, before the verdict
export function pressDamage(D, s, u, id, f, k) {
  const a = attackOf(D, u, id), R = s.R, M = D.mech, on = s.atk?.uid === u.uid ? s.atk : null, was = f.hp > 0 ? f.hp : on?.lastHp || 1, B = on ? on.boost : boost(D, s, u, id).x, last = k === a.at.length - 1, flat = last ? (on ? on.pay : payback(D, s, u, id)) / (a.all ? Math.max(1, on ? on.on.length : alive(s, 'foe').length) : 1) : 0;
  const streak = u.id === 'rogue' ? 1 + M.streak * Math.min(M.streakMax, u.streak + (on ? 0 : k)) : 1, prey = f.prey ? 1 + f.prey * (M.mark * (1 + R.markx) + (a.perMark || 0)) : 1;
  return ((a.dmg[k] + (f.uid === 'plain' ? 0 : (a.rend || 0) * f.max)) * (last ? (1 + R.lastx) * (1 + (a.stars || 0) * (on?.perfects || 0)) : 1) * (1 + (a.hale || 0) * u.hp / u.max) * (a.onBurn && f.burn ? 1 + a.onBurn : 1) * powerOf(D, u, id, R.drill) * B * streak * (a.execute && was < f.max / 2 ? a.execute : 1) * (was < f.max / 3 ? 1 + R.weak : 1) + flat) * prey * (f.crack ? D.crack : 1) * (f.stun ? 1 + R.stunned : 1) * (armoured(D, f) && !a.bites ? D.armour : 1);
}
export const totalOn = (D, s, u, id, f) => attackOf(D, u, id).dmg.reduce((x, _, k) => x + Math.round(pressDamage(D, s, u, id, f, k)), 0);
export const healOf = (D, s, u, id, k) => attackOf(D, u, id).dmg[k] * powerOf(D, u, id, s.R.drill) * (s.atk?.uid === u.uid ? s.atk.boost : boost(D, s, u, id).x);

// the Hollow King strikes with the rhythm of the last attack anyone used on him. The whole string always hurts the same, however many blows it has
const answer = (D, s, f) => { const b = s.beat || { at: [0, 540, 1080], name: '' }, p = f.plan, at = b.at.slice(0, 8).map((x) => x - b.at[0]); f.plan = { ...p, at, blows: at.length, dmg: Math.round(p.total / at.length), name: b.name ? `Your ${b.name}` : p.name }; };
// paying for an attack, the moment it starts. Everything saved up for it is spent here
export function pay(D, s, uid, id, target = null) {
  const u = unit(s, uid), a = attackOf(D, u, id), n = costOf(D, id, u), blood = bloodOf(D, u, id), b = boost(D, s, u, id), back = payback(D, s, u, id); u.focus -= n; u.hp -= blood; if (id === 'finisher') u.marks = 0;
  s.atk = { uid, id, boost: b.x, own: b.own, pay: back, on: a.heal ? [] : a.all ? alive(s, 'foe').map((f) => f.uid) : [target], dealt: {}, kills: 0, blood, embers: 0, bless: 0, lastHp: 0, healed: 0, sum: 0, over: 0, perfects: 0, blessed: s.bless.left > 0, sure: u.sure, twice: a.heal || id === 'finisher' ? 0 : u.twice }; u.sure = 0; if (!a.heal && id !== 'finisher') u.twice = 0; s.spill = 0;
  if (back) u.pay = Math.round(back * s.R.payKeep); if (u.id === 'mage' && (a.kind === 'heavy' || a.kind === 'special')) { s.atk.embers = u.embers; u.embers = Math.floor(u.embers * s.R.emberKeep); } if (s.bless.left && !--s.bless.left) s.bless.n = 0; u.bold = 0; u.oil = 0; u.fresh = 0; u.riposte = 0; s.beat = { at: a.at, name: a.name }; for (const f of alive(s, 'foe')) if (f.plan?.echo) answer(D, s, f); return n || blood;
}

// what one landed press does; changes the fight and says what happened. Entries: { uid, dmg | heal, ... }
export function landPress(D, s, uid, id, target, k, verdict) {
  const u = unit(s, uid), a = attackOf(D, u, id), A = s.atk, M = D.mech, out = [], perfect = verdict === 'perfect' || !!A.sure, bonus = perfect ? (a.crit || D.perfectBonus) * (1 + s.R.perfect) : 1; out.focus = 0; out.perfect = perfect; if (perfect) A.perfects++;
  if (a.kind === 'quick') out.focus += focus(D, s, u, quickFocus(D, a, k)); if (a.refund && perfect) out.focus += focus(D, s, u, a.refund);
  if (a.healWeak) { const w = alive(s, 'hero').reduce((x, h) => (h.hp / h.max < x.hp / x.max ? h : x)); out.weak = { uid: w.uid, n: mend(s, w, a.healWeak * powerOf(D, u, id, s.R.drill)) }; }
  if (a.heal) for (const h of alive(s, 'hero')) out.push({ uid: h.uid, heal: mend(s, h, healOf(D, s, u, id, k) * (perfect ? D.perfectBonus : 1)) });
  else for (const q of A.on) {
    const f = unit(s, q), was = f.hp > 0, had = f.hp; if (was) A.lastHp = f.hp; A.prey = Math.max(A.prey || 0, f.prey); const bounce = was && armoured(D, f) && !a.bites, low = a.execute && A.lastHp < f.max / 2, d = Math.max(1, Math.round(pressDamage(D, s, u, id, f, k) * bonus)); if (was) hurt(D, s, f, d); A.dealt[q] = (A.dealt[q] || 0) + d; A.sum += d; if (!a.all && d > had) A.over += d - had;
    const e = { uid: q, dmg: d, bounce, low, crit: !!a.crit && perfect, dead: f.hp <= 0, killed: was && f.hp <= 0, over: !was, back: k === a.at.length - 1 && A.pay > 0 };
    if (f.hp > 0 && a.crack && perfect && !f.crack) { f.crack = 1; f.ward = 0; e.cracked = true; }
    if (f.hp > 0 && a.ignite && perfect) { f.burn = D.burnTurns; f.burnFor = Math.round(f.burnFor + a.ignite * powerOf(D, u, id, s.R.drill) * s.R.fire); e.lit = true; }
    if (f.hp > 0 && u.id === 'hunter' && perfect) { f.prey = Math.min(M.markMax, f.prey + (1 + (a.mark || 0)) * (a.kind === 'quick' ? 1 + s.R.markQuick : 1)); e.prey = f.prey; } out.push(e);
  }
  if (a.bounce) { const l = alive(s, 'foe').filter((o) => o.uid !== target), base = out[0]?.dmg || 0; for (let i = 0; i < a.bounce && l.length; i++) { const o = l.splice(l.indexOf(pickOf(s, l)), 1)[0], d = Math.max(1, Math.round(base * D.bounceBy)); hurt(D, s, o, d); A.sum += d; (out.side ??= []).push({ uid: o.uid, dmg: d, killed: o.hp <= 0 }); } }
  if (u.id === 'rogue') u.streak = Math.min(M.streakMax, u.streak + 1 + (perfect ? s.R.streak2 : 0));
  if (u.id === 'mage' && (a.late || []).includes(k)) { u.embers = Math.min(M.emberMax + s.R.emberMax, u.embers + 1 + (a.embers || 0)); out.ember = u.embers; }
  if (u.id === 'priest' && perfect) { A.bless += M.bless * (1 + s.R.blessing) * (a.blessx || 1); out.bless = A.bless; }
  return out;
}
// a press was missed: Wren's streak breaks. Returns true when the Hourglass turns it into a landed one
export function missPress(D, s, uid) { if (s.mercy > 0 && s.atk?.id !== 'finisher') { s.mercy--; return true; } const u = unit(s, uid); breakStreak(s, u); return false; }
const breakStreak = (s, u) => { if (u.id === 'rogue') u.streak = s.R.keep ? Math.max(0, u.streak - 2) : Math.floor(u.streak / 2); };

// the attack is over (landed in full or not): its effect, the rank, and when this hero is up next. done = presses landed before the miss
export function endAttack(D, s, uid, id, target, full, done = 0) {
  const u = unit(s, uid), a = attackOf(D, u, id), A = s.atk, M = D.mech, P = powerOf(D, u, id, s.R.drill), out = { full, rank: 0, spread: [], heals: [] }; s.turns++; const f = a.all || a.heal ? null : unit(s, target), was = rankOf(D, u, id, s.R.drill), wasAgain = u.again, fin = id === 'finisher'; u.again = 0;
  const extra = (o, n, how) => { const d = Math.max(1, Math.round(n)); hurt(D, s, o, d); A.sum += d; out.spread.push({ uid: o.uid, dmg: d, killed: o.hp <= 0, how }); }, heal = (h, n) => { const g = mend(s, h, n); if (g) out.heals.push({ uid: h.uid, n: g }); }, someFoe = () => { const l = alive(s, 'foe'); return f && f.hp > 0 ? f : l.length ? pickOf(s, l) : null; }, burnOn = (t, n) => { t.burn = D.burnTurns; t.burnFor = Math.max(t.burnFor || 0, Math.round(n * s.R.fire)); (out.burn ??= []).push(t.uid); };
  if (full && !fin) {
    u.lands[id] = (u.lands[id] || 0) + 1 + (u.lesson || 0) + (s.lands || 0); u.lesson = 0; if (rankOf(D, u, id, s.R.drill) > was) out.rank = rankOf(D, u, id, s.R.drill); if (s.finishers) { const had = u.marks; u.marks = Math.min(D.meter, u.marks + (a.kind === 'quick' ? 1 : 2)); out.ready = had < D.meter && u.marks >= D.meter; }
    if (f && f.hp > 0 && (a.stun || (a.kind === 'heavy' && winding(f)))) { if (f.steady && !winding(f)) out.steady = true; else { out.broke = winding(f); f.stun = 1; out.stun = true; } }
    const scale = D.counterScale[s.act || 0];
    if (s.R.wedge && a.kind === 'heavy') for (const q of A.on) { const o = unit(s, q); if (o.hp > 0 && !o.crack) { o.crack = 1; o.ward = 0; (out.cracked ??= []).push(q); } }
    if (a.all && a.kind === 'heavy') for (const o of alive(s, 'foe')) if (winding(o)) { o.stun = 1; (out.stuns ??= []).push(o.uid); }
    if (s.R.anvilhit) for (const q of [...(out.stun ? [target] : []), ...(out.stuns || [])]) if (unit(s, q).hp > 0) extra(unit(s, q), s.R.anvilhit * scale, 'anvil');
    if (a.encore) for (let i = 0; i < a.encore; i++) { const t = someFoe(); if (t) extra(t, pressDamage(D, s, u, id, t, a.at.length - 1), 'encore'); }
    if (a.jump) { let at = f; for (let i = 0; i < a.jump; i++) { const l = alive(s, 'foe'), o = l.length > 1 ? pickOf(s, l.filter((x) => x !== at)) : l[0]; if (!o) break; extra(o, pressDamage(D, s, u, id, o, a.at.length - 1) * D.jumpBy, 'jump'); at = o; } }
    if (a.flock) for (let i = 0; i < Math.max(A.prey || 0, f?.prey || 0); i++) { const t = someFoe(); if (t) extra(t, pressDamage(D, s, u, id, t, a.at.length - 1) * a.flock, 'flock'); }
    if (a.choir) { const l = alive(s, 'hero').filter((h) => h !== u); for (let i = 0; i < a.choir; i++) { for (const h of l) { const t = someFoe(), q = h.slots.find((x) => D.attacks[x]?.kind === 'quick' && !D.attacks[x].heal); if (t && q) extra(t, totalOn(D, s, h, q, t), 'choir'); } if (!l.length) { const t = someFoe(); if (t) extra(t, pressDamage(D, s, u, id, t, a.at.length - 1), 'encore'); } } if (l.length) out.choir = l.map((h) => h.uid); }
    const main = A.sum; if (a.spread) for (const o of alive(s, 'foe')) if (o !== f) extra(o, main * a.spread * (armoured(D, o) ? 0.5 : 1), 'splinter');
    if (s.R.bolt && a.kind === 'heavy') for (const o of alive(s, 'foe')) extra(o, s.R.bolt * scale * (1 + s.R.all), 'bolt');
    if (s.R.streakQuick && u.id === 'rogue' && a.kind === 'quick' && u.streak >= 10) for (let i = 0; i < s.R.streakQuick; i++) { const t = someFoe(); if (t) extra(t, pressDamage(D, s, u, id, t, a.at.length - 1), 'encore'); }
    if (s.R.assist && a.kind === 'heavy') { const l = alive(s, 'hero').filter((h) => h !== u), t = someFoe(); if (l.length && t) { const h = pickOf(s, l), q = h.slots.find((x) => D.attacks[x].kind === 'quick' && !D.attacks[x].heal); if (q) { extra(t, totalOn(D, s, h, q, t), 'assist'); out.assist = h.uid; } } }
    if (u.echo && !a.heal) { u.echo = 0; for (const [q, n] of Object.entries(A.dealt)) { const t = unit(s, q).hp > 0 ? unit(s, q) : someFoe(); if (t) extra(t, n * s.R.echo, 'echo'); } }
    { const twice = A.twice + (a.kind === 'quick' && A.perfects === a.at.length ? s.R.quickEcho : 0); if (twice) for (const [q, n] of Object.entries(A.dealt)) { const t = unit(s, q).hp > 0 ? unit(s, q) : someFoe(); if (t) extra(t, n * twice, 'again'); } }
    if (a.burn) { const t = someFoe(); if (t) burnOn(t, a.burn * P); } if (!u.lit && !a.heal) { u.lit = true; const t = f || a.all ? someFoe() : null; if (t) burnOn(t, s.R.lit); }
    if (a.rally) { for (const h of alive(s, 'hero')) focus(D, s, h, a.rally); out.rally = true; } if (a.lend) { const l = alive(s, 'hero').filter((h) => h !== u), h = l.length ? pickOf(s, l) : u; focus(D, s, h, a.lend); out.lend = h.uid; }
    if (a.block) { s.block = Math.min(D.blockMax, s.block + a.block); out.block = s.block; } if (a.slow) { for (const o of alive(s, 'foe')) o.next += a.slow * s.pace; out.slow = true; } if (a.pay) { u.pay = Math.min(M.payMax, u.pay + a.pay * (1 + s.R.payx)); out.pay = u.pay; }
    if (a.crackAll) for (const o of alive(s, 'foe')) if (!o.crack) { o.crack = 1; o.ward = 0; (out.cracked ??= []).push(o.uid); } if (a.streaky) { u.streak = Math.min(M.streakMax, u.streak + a.streaky); out.streak = u.streak; }
    if (a.replay) for (let i = 0; i < A.perfects * a.replay; i++) { const t = someFoe(); if (t) extra(t, main / a.at.length, 'encore'); } if (a.dive) { const t = alive(s, 'foe').filter((o) => o !== f).sort((x, y) => x.hp - y.hp)[0]; if (t) extra(t, main * a.dive * (armoured(D, t) ? D.armour : 1), 'dive'); }
    if (a.stag) { const n = Math.max(A.prey || 0, f?.prey || 0); if (n) for (const h of alive(s, 'hero')) heal(h, a.stag * n); } if (a.raise) { const d = s.units.find((h) => h.side === 'hero' && h.hp <= 0); if (d) { d.hp = Math.round(d.max * a.raise); d.next = u.next + 30; out.rose = d.uid; } }
    if (a.grow) { u.grow[id] = (u.grow[id] || 0) + 1; out.grow = u.grow[id]; } if (a.embolden) { for (const h of alive(s, 'hero')) h.bold = Math.max(h.bold, a.embolden); out.bold = true; }
    if (a.gift) for (const h of alive(s, 'hero')) if (h !== u) heal(h, A.blood * a.gift); if (D.heroes[u.id].blood) heal(u, (a.kind === 'quick' ? M.oathQuick * u.max : A.blood * M.oathBack) * (1 + s.R.oathHeal));
    if (a.again) { if (wasAgain) out.spent = true; else out.again = true; }
  }
  s.chain = full ? (s.chain || 0) + 1 : 0; if (s.R.links && s.chain > 1) out.links = Math.round(100 * s.R.links * Math.min(10, s.chain));
  if (full) {
    s.fulls++; if (a.kind === 'quick') u.quicks = (u.quicks || 0) + 1; if (s.R.storm5 && s.fulls % 5 === 0) for (const o of alive(s, 'foe')) extra(o, s.R.storm5 * D.counterScale[s.act || 0] * (1 + s.R.all), 'bolt');
    if (s.R.fullBurn && !a.heal) for (const q of A.on) { const t = unit(s, q); if (t?.hp > 0) burnOn(t, s.R.fullBurn * D.counterScale[s.act || 0]); }
    if (s.R.blessHeal && A.blessed) heal(u, s.R.blessHeal);
  }
  if (!full && A.pay && done < a.at.length) { u.pay = A.pay; out.kept = true; } // the stored blow rides on the last press: missed before that, it stays with him
  if (!fin) { if (a.leech) heal(u, A.sum * a.leech); if (a.bounty && A.kills) { s.gold += a.bounty; out.bounty = a.bounty; focus(D, s, u, 2); } if (a.killAgain && A.kills && !wasAgain) out.again = true; if (a.killAgain && A.kills && wasAgain) out.spent = true; }
  if (s.R.emberBurn && A.embers && A.sum) { const l = a.all ? alive(s, 'foe') : [someFoe()].filter(Boolean); for (const t of l) burnOn(t, s.R.emberBurn * A.embers * P); }
  if (!full && !fin && !done) { const n = costOf(D, id, u); if (n) { focus(D, s, u, n); out.back = `${n} Focus back`; } if (A.blood) { u.hp = Math.min(u.max, u.hp + A.blood); out.back = 'No blood spent'; } }
  if (a.mercy) for (const h of alive(s, 'hero')) heal(h, A.sum * a.mercy);
  if (s.R.carry && A.over) { const l = alive(s, 'foe'); if (l.length) extra(pickOf(s, l), A.over, 'domino'); }
  if (s.R.spill && s.spill > 3) { const l = alive(s, 'foe'); if (l.length) extra(pickOf(s, l), s.spill * s.R.spill, 'spill'); }
  if (A.bless) { s.bless.n = Math.min(M.blessMax * (1 + s.R.blessing) * (a.blessx || 1), Math.max(s.bless.n, A.bless)); s.bless.left = 1 + s.R.choir; out.bless = s.bless.n; }
  if (u.wing) { u.wing = 0; out.again = true; out.wing = true; } if (out.again && !out.wing) u.again = 1; s.atk = null;
  u.next += (full || fin ? a.delay * (full && a.haste ? a.haste : 1) * (full ? 1 - s.R.tick : 1) : a.delay * (D.broken + (1 - D.broken) * (done / a.at.length))); // a broken attack is a shorter one: the next turn comes sooner
  if (out.again) { const first = Math.min(...s.units.filter((x) => x.hp > 0 && x !== u).map((x) => x.next)); u.next = Math.min(u.next, first - 0.5); }
  for (const x of alive(s, 'foe')) if (x.held) { turnOver(D, s, x); out.turned = x.uid; out.stun = out.broke = false; if (out.stuns) out.stuns = out.stuns.filter((q) => q !== x.uid); }
  settle(s); return out;
}

// ---- supplies: used on a hero's turn, without ending it
export function useSupply(D, s, uid, i) {
  const id = s.supplies[i], S = D.supplies[id], u = unit(s, uid), out = { id, hits: [], heals: [], stuns: [] }; if (!S || (S.oil && u.oil) || (S.wing && u.wing) || (S.lesson && u.lesson) || (S.rally && alive(s, 'hero').length < 2 && u.wing) || (S.chalk && u.sure) || (S.twice && u.twice) || (S.paint && alive(s, 'hero').every((h) => h.bold >= S.paint))) return null; s.supplies.splice(i, 1); s.used.push(id);
  if (S.healAll) for (const h of alive(s, 'hero')) out.heals.push({ uid: h.uid, n: mend(s, h, h.max * S.healAll) }); if (S.focus) for (const h of alive(s, 'hero')) focus(D, s, h, S.focus);
  if (S.blast) for (const f of alive(s, 'foe')) { const n = Math.round(S.blast * D.counterScale[s.act || 0]); hurt(D, s, f, n); out.hits.push({ uid: f.uid, dmg: n, killed: f.hp <= 0 }); if (f.hp > 0 && S.burn) { f.burn = D.burnTurns; f.burnFor = Math.max(f.burnFor || 0, Math.round(S.burn * D.counterScale[s.act || 0] * s.R.fire)); } }
  if (S.block) s.block = Math.min(D.blockMax, s.block + S.block); if (S.oil) u.oil = S.oil; if (S.wing) u.wing = 1; if (S.lesson) u.lesson = S.lesson; if (S.rally && alive(s, 'hero').length < 2) u.wing = 1; else if (S.rally) alive(s, 'hero').filter((h) => h !== u).sort((a, b) => a.next - b.next).forEach((h, i) => { const first = Math.min(...alive(s, 'foe').map((f) => f.next)); h.next = Math.min(h.next, first - 0.4 + i * 0.1); }); if (S.chalk) u.sure = 1; if (S.twice) u.twice = S.twice; if (S.paint) for (const h of alive(s, 'hero')) h.bold = Math.max(h.bold, S.paint); if (S.acid) for (const f of alive(s, 'foe')) { f.crack = 1; f.ward = 0; }
  if (S.gong) { const up = alive(s, 'foe').filter((f) => !f.stun); let l = up.filter(winding); if (!l.length) l = up.sort((a, b) => a.next - b.next).slice(0, 1); for (const f of l) { f.stun = 1; out.stuns.push(f.uid); } }
  if (S.ash) { const d = s.units.find((h) => h.side === 'hero' && h.hp <= 0); if (d) { d.hp = Math.round(d.max * S.ash); d.next = u.next + 30; out.rose = d.uid; } else { const w = alive(s, 'hero').reduce((x, h) => (h.hp / h.max < x.hp / x.max ? h : x)); out.heals.push({ uid: w.uid, n: mend(s, w, w.max * S.ash) }); } }
  return out;
}

// ---- enemies. Their next move is decided ahead, so the screen can show it.
export function plan(D, s, f) {
  const F = D.foes[f.id], angry = F.loop2 && (F.alone ? alive(s, 'foe').length === 1 : f.hp < f.max * (F.rageAt || 0.5)); if (angry && !f.rage) { f.rage = 1; f.step = 0; f.news = true; } const L = f.rage ? F.loop2 : F.loop, id = L[f.step % L.length], m = F.moves[id], heroes = alive(s, 'hero');
  let pick = null; if (heroes.length) { if (m.hunt) pick = heroes.reduce((a, h) => (h.hp / h.max < a.hp / a.max ? h : a)).uid; else { const w = heroes.map((h) => D.heroes[h.id].taunt || 1), sum = w.reduce((x, y) => x + y); let r = rand(s) * sum; pick = heroes[Math.max(0, w.findIndex((x) => (r -= x) < 0))].uid; } }
  const at = m.grows ? Array.from({ length: Math.min(m.most || 7, m.at.length + f.rolls) }, (_, i) => i * m.grows) : m.at;
  f.plan = { id, ...m, at, blows: m.dmg ? (at || [0]).length : 0, target: m.all || m.charge || m.ward || m.heal || m.raise ? null : pick, spare: pick }; if (m.echo) answer(D, s, f);
}
// a healer with nobody to heal strikes instead
const ailing = (s) => alive(s, 'foe').filter((x) => x.hp < x.max * 0.93).sort((a, b) => a.hp / a.max - b.hp / b.max)[0], smite = (D, f) => { const m = D.foes[f.id].moves.smite; return { id: 'smite', ...m, blows: (m.at || [0]).length, target: f.plan.spare, spare: f.plan.spare }; };
const fallen = (s) => s.units.find((x) => x.side === 'foe' && x.hp <= 0);
export const planNow = (D, s, f) => ((f.plan?.heal && !ailing(s)) || (f.plan?.raise && !fallen(s)) ? smite(D, f) : f.plan);
// call at the start of an enemy's turn: burning, a lost turn, or the move it will make now
export function foeStart(D, s, uid) {
  const f = unit(s, uid), F = D.foes[f.id], out = { uid, plan: null }; s.turns++; f.ward = 0; f.news = false;
  if (f.burn) { if (!s.R.eternal) f.burn--; out.burn = hurt(D, s, f, f.burnFor); if (!f.burn) f.burnFor = 0; if (!f.hp) { out.dead = true; return out; } }
  if (f.stun) { f.stun = 0; f.steady = 1; out.stunned = true; if (f.plan.charge) f.step += 2; else if (f.plan.big) f.step++; plan(D, s, f); f.next += F.delay * s.pace * f.fast; return out; }
  f.steady = 0; let p = f.plan;
  if (p.heal) { const t = ailing(s); p = t ? { ...p, target: t.uid } : smite(D, f); }
  if (p.raise) { const t = fallen(s); p = t ? { ...p, target: t.uid } : smite(D, f); }
  if (p.dmg && !p.all && !(unit(s, p.target)?.hp > 0)) p = { ...p, target: pickOf(s, alive(s, 'hero')).uid };
  out.plan = p; return out;
}
// one blow of a string lands (k = which). ms = how far the guard press was from perfect (null = none), w = how wide its window was
export function foeBlow(D, s, uid, p, k, ms = null, w = s.w) {
  const f = unit(s, uid), M = D.mech, v = judge(D, ms, w, s.R.sharp), ok = landed(v), out = { verdict: v, hits: [], focus: 0 }; let share = v === 'perfect' ? D.guard.perfect : v === 'good' ? D.guard.good : D.guard.none;
  if (s.block && share) { s.block--; share = 0; out.blocked = true; } f.kept = k ? f.kept && v === 'perfect' : v === 'perfect'; if (ok) f.spiked = (f.spiked || 0) + 1;
  for (const h of p.all ? alive(s, 'hero') : [unit(s, p.target)]) {
    const raw = p.dmg * f.power; let d = share ? Math.max(1, Math.round(raw * share)) : 0; let skin = false; if (d && h.skin) { h.skin--; d = 0; skin = true; } if (d) hurt(D, s, h, d); const e = { uid: h.uid, dmg: d, skin, dead: !h.hp, rose: !!h.rose }; h.rose = false;
    if (h.hp > 0) { if (v === 'perfect') h.riposte = 1; const g = D.focus.wholeGuard && k < p.blows - 1 ? 0 : D.focus.lastGuard && landed(v) ? D.focus.lastGuard + s.R.guardFocus : v === 'perfect' && (!D.focus.wholeGuard || f.kept) ? D.focus.perfectGuard : landed(v) ? s.R.guardFocus : 0; if (g) out.focus = Math.max(out.focus, focus(D, s, h, g)); if (h.id === 'knight' && ok) { h.pay = Math.min(M.payMax, h.pay + (raw - d) * M.payback * (1 + s.R.payx)); e.pay = Math.round(h.pay); } if (d && !ok) breakStreak(s, h); if (v === 'perfect' && s.R.guardParty && h.id === 'knight' && !p.all) for (const x of alive(s, 'hero')) if (x !== h) focus(D, s, x, 1); if (d && s.R.thorn && h.id === 'paladin') f.thorns += d * s.R.thorn; }
    if (p.leech && d) { f.hp = Math.min(f.max, f.hp + Math.round(d * p.leech)); out.drank = true; } if (s.finishers && v === 'perfect') h.marks = Math.min(D.meter, h.marks + 1); out.hits.push(e);
  }
  if (out.hits.length && out.hits.every((h) => h.skin)) out.blocked = true; return out;
}
// the enemy's turn is over. perfects = how many blows were guarded perfectly: each one is a blow of the counter-attack
export function foeEnd(D, s, uid, p, perfects = 0) {
  const f = unit(s, uid), out = { counter: [] };
  if (p.heal) { const t = unit(s, p.target), g = Math.min(t.max - t.hp, Math.round(p.heal * (D.foes[f.id].healScale || 1))); t.hp += g; out.heal = { uid: t.uid, n: g }; }
  if (p.ward && !f.crack) f.ward = 1; if (p.grows) f.rolls++; if (p.raise) { const t = unit(s, p.target); Object.assign(t, { hp: Math.round(t.max * p.raise), burn: 0, burnFor: 0, stun: 0, steady: 0, crack: 0, prey: 0, ward: 0, next: f.next + 40 * s.pace }); plan(D, s, t); out.raise = t.uid; }
  const by = p.dmg ? (p.all ? alive(s, 'hero').sort((a, b) => D.heroes[b.id].counter - D.heroes[a.id].counter)[0] : unit(s, p.target)) : null, spike = Math.round(s.R.spike * D.counterScale[s.act || 0] * (f.spiked || 0) + f.thorns); f.spiked = 0; f.thorns = 0;
  if (perfects && by?.hp > 0) { out.by = by.uid; const hit = (n) => { const d = Math.round(n * (1 + s.R.all) * (f.crack ? D.crack : 1) * (1 + f.prey * D.mech.mark * (1 + s.R.markx))); hurt(D, s, f, d); out.counter.push(d); }; for (let i = 0; i < perfects && f.hp > 0; i++) hit((D.heroes[by.id].counter * D.counterScale[s.act || 0]) * s.R.counter); out.killed = f.hp <= 0; } if (spike && f.hp > 0) { hurt(D, s, f, spike); out.spike = spike; out.killed = f.hp <= 0; }
  if (s.R.mirror && p.dmg && f.kept && f.hp > 0 && !f.steady) { f.stun = 1; out.mirror = true; }
  if (f.hp > 0) { f.step++; const F = D.foes[f.id]; if (F.hastens) f.fast = Math.max(0.45, f.fast * F.hastens); f.next += F.delay * s.pace * f.fast; if (!s.over) plan(D, s, f); } return out;
}

// ---- who acts next. extra = how long the hero choosing now will take, to show where the choice puts them
export function orderOf(D, s, n = 8, extra = null) {
  const q = s.units.filter((u) => u.hp > 0).map((u) => ({ uid: u.uid, t: u.next, d: u.side === 'foe' ? D.foes[u.id].delay * s.pace * u.fast : 85, stun: u.stun, c: u.side === 'foe' && u.plan ? (u.plan.big ? 1 : u.plan.charge ? 2 : 0) : 0 })), out = [], first = actor(s); if (!first) return [];
  while (out.length < n) { const a = q.reduce((x, y) => (y.t < x.t ? y : x)); out.push({ uid: a.uid, stun: a.stun, big: a.c === 1 && !a.stun }); if (a.stun) a.c = 0; else a.c = Math.max(0, a.c - 1); a.stun = 0; a.t += out.length === 1 && extra !== null ? extra : a.d; }
  return out;
}
