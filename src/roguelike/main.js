// Act one: the flow of a fight and of a run. Reads presses, asks the rules for every verdict, tells the picture and the sound.
import { ACT as D } from './data.js';
import { actor, alive, armoured, attackOf, canUse, costOf, createFight, endAttack, foeBlow, foeEnd, foeStart, judge, landPress, landed, optionsOf, orderOf, pay, powerOf, pressDamage, rankOf, unit, winding } from './sim.js';
import { arrive, buy, choose as chooseEvent, equip, gain, healAll, heroOf, join, newRun, nextNodes, node, specOf, startFight, trainUp, wonFight } from './run.js';
import { SKILL, playRun, sensible } from './players.js';
import { createAudio } from './audio.js';
import { createView } from './view.js';
import { createScreens, relicIcon } from './stops.js';

const Q = new URLSearchParams(location.search), TEST = Q.has('test'), $ = (id) => document.getElementById(id), touch = matchMedia('(hover: none) and (pointer: coarse)').matches;
let virtual = 0, pausedAt = null, pausedFor = 0, frameMs = 1000 / 60;
const now = () => (TEST ? virtual : (pausedAt ?? performance.now()) - pausedFor);
const A = createAudio(D, TEST), V = createView(D, now), P = D.press, store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch { return null; } };
let s = null, R = null, phase = 'load', screen = '', session = 0, shift = Math.max(-D.calib.maxMs, Math.min(D.calib.maxMs, +(store(D.calib.key) ?? store(D.calib.old)) || 0));
let pick = null, who = false, target = null, cur = null, waits = [], loadedMs = 0, saw = +store('act-saw') || 0, stat = null, endFight = null, yard = null;
const faces = {}, log = { cues: [], presses: [], attacks: [], guards: [], counters: [], fights: [], stops: [] };
const auto = Q.get('auto') ? { land: SKILL[Q.get('auto')]?.land ?? +Q.get('auto'), guard: SKILL[Q.get('auto')]?.guard ?? +Q.get('auto') } : null; // ?auto=good plays the fights itself, for recordings

const until = (t) => new Promise((res) => waits.push({ t, res })), sleep = (ms) => until(now() + ms);
const key = touch ? 'Tap' : 'Press Space', seen = (n) => { if (n > saw) { saw = n; store('act-saw', n); } };
const hint = (t) => { $('hint').textContent = t || ''; $('hint').classList.toggle('on', !!t); };
const X = createScreens(D, faces, touch);

// ---- the interface around the field
const H = (id) => D.heroes[id];
function pips(u) { const c = phase === 'choose' && pick && actor(s) === u ? costOf(D, pick) : 0; return `<div class="marks fo" aria-label="Focus ${u.focus} of ${D.focus.max}">${Array.from({ length: D.focus.max }, (_, i) => `<b class="${i < u.focus - c ? 'on' : i < u.focus ? 'on use' : ''}"></b>`).join('')}<span>Focus</span></div>`; }
function partyUi() {
  const a = s && !s.over && !yard ? actor(s) : null; if (!s || s.demo || yard) { $('party').innerHTML = ''; return; }
  $('party').innerHTML = s.units.filter((u) => u.side === 'hero').map((u) => `<div class="h${a === u ? ' act' : ''}${u.hp <= 0 ? ' down' : ''}"><img src="${faces[u.id]}" alt=""><div><div class="n cond"><span>${H(u.id).name}</span><small>${u.hp > 0 ? `${u.hp}/${u.max}` : 'Down'}</small></div><div class="bar"><i style="transform:scaleX(${u.hp / u.max})"></i></div>${pips(u)}${s.finishers ? `<div class="marks fi">${Array.from({ length: D.meter }, (_, i) => `<b class="${i < u.marks ? 'on' : ''}"></b>`).join('')}<span>${u.marks >= D.meter ? 'Ready' : 'Finisher'}</span></div>` : ''}</div></div>`).join('') + (s.block ? '<div class="note cond">Next blow is blocked</div>' : '');
}
function orderUi() { if (!s || s.over || yard || s.demo) { $('order').innerHTML = ''; return; } const me = actor(s), a = phase === 'choose' && pick ? attackOf(D, me, pick) : null, extra = a ? a.delay : null;
  $('order').innerHTML = orderOf(D, s, 8, extra).map((o, i) => { const u = unit(s, o.uid), foe = u.side === 'foe'; return `<div class="o${foe ? ' foe' : ''}${i ? '' : ' now'}${i && a && u === me ? ' mine' : ''}${o.stun ? ' stun' : ''}${o.big ? ' boom' : ''}"><img src="${faces[foe ? 'f:' + u.id : u.id]}" alt="${foe ? D.foes[u.id].name : H(u.id).name}${o.big ? ', big blow' : ''}"></div>`; }).join(''); }
const single = (a) => !a.all && !a.heal;
// what an attack takes off each enemy, landed in full with ordinary presses
function costs(u, id, everyone = false) { const a = attackOf(D, u, id); if (a.heal) return null; return Object.fromEntries((a.all || everyone ? alive(s, 'foe') : [unit(s, target)]).map((f) => [f.uid, a.dmg.reduce((x, _, k) => x + Math.round(pressDamage(D, s, u, id, f, k)), 0)])); }
const plain = (u, id) => { const a = attackOf(D, u, id); return a.dmg.reduce((x, y) => x + Math.round(y * powerOf(D, u, id) * (a.heal ? 1 : 1 + s.R.all + (a.at.length >= 5 && id !== 'finisher' ? s.R.long : 0))), 0); };
const costTag = (u, id) => { const n = costOf(D, id); return id === 'finisher' ? '<span class="cost gold">Uses the full Finisher bar</span>' : n ? `<span class="cost${n > u.focus ? ' no' : ''}">${n} Focus</span>` : '<span class="cost free">Builds Focus</span>'; };
function cmdUi() {
  const c = $('cmd'), on = phase === 'choose' || phase === 'ready'; c.classList.toggle('on', on); if (!on) { c.innerHTML = ''; return; } if (phase === 'ready') return yardUi(c); const u = actor(s), h = H(u.id), ids = optionsOf(D, s, u); if (who && pick) return whoUi(c, u, h);
  c.innerHTML = `<div class="who"><b class="cond" style="color:${h.color}">${h.name}</b><span>${h.feel}</span></div><div class="row n${ids.length}">${ids.map((id, i) => { const a = attackOf(D, u, id), can = canUse(D, u, id), spent = a.again && u.again; return `<button class="a ${id === 'finisher' ? 'fin' : ''}${can ? '' : ' poor'}" data-a="${id}" aria-disabled="${!can}"><kbd>${i + 1}</kbd><span class="t cond">${a.name}</span>${costTag(u, id)}<span class="w">${id === 'finisher' ? 'Finisher. A miss does not stop it' : spent ? 'Already acted again this turn' : a.what}</span><span class="m">${a.at.length} presses, ${a.heal ? `heals <b>${plain(u, id)}</b> each` : `<b>${plain(u, id)}</b> damage${a.all ? ' each' : ''}`}${id === 'finisher' ? '' : `<span class="lv">, rank&nbsp;${rankOf(D, u, id)}</span>`}</span></button>`; }).join('')}</div>`;
}
const foes = () => alive(s, 'foe').sort((a, b) => V.units[a.uid].slot - V.units[b.uid].slot);
function selUi() { if (phase !== 'choose') { V.select(null); return; } const u = actor(s), a = pick && attackOf(D, u, pick); V.select(!a ? [u.uid] : a.heal ? alive(s, 'hero').map((x) => x.uid) : a.all ? alive(s, 'foe').map((x) => x.uid) : [target], a?.heal ? '#9CFFB0' : a ? '#FFD65C' : H(u.id).color, a && costs(u, pick), a && single(a) ? foes().map((f) => f.uid) : null); }
function ui() { partyUi(); orderUi(); cmdUi(); selUi(); document.body.classList.toggle('busy', phase !== 'choose'); document.body.classList.toggle('carded', $('card').classList.contains('on')); }
// after an attack: who? Everyone who can be hit is numbered on the field and has a card; picking one starts the attack
function whoUi(c, u, h) {
  const a = attackOf(D, u, pick), one = single(a), list = one ? foes() : [], cost = costs(u, pick, true) || {}, foe = (f) => { const left = f.hp - cost[f.uid], b = armoured(D, f) && !a.bites, w = !b && left > 0 && !f.stun && (a.stun || (a.kind === 'heavy' && (f.plan.big || f.plan.charge))); return left <= 0 ? '<b class="ko">Defeats</b>' : b ? `<b class="bad">Bounces off: ${cost[f.uid]}</b>` : `Leaves <b>${left}</b> of ${f.max}${w ? '<br><b class="st">Stuns if landed in full</b>' : ''}`; };
  c.innerHTML = `<div class="who"><b class="cond" style="color:${h.color}">${a.name}</b><span class="ask cond">${one ? 'Who?' : a.heal ? 'The whole party' : 'Every enemy'}</span><button class="small" data-back>${touch ? 'Back' : 'Back (Esc)'}</button></div><div class="row tg">${one ? list.map((f, i) => `<button class="a t2" data-t="${f.uid}" aria-pressed="${target === f.uid}"><kbd>${i + 1}</kbd><img src="${faces['f:' + f.id]}" alt=""><span class="t cond">${D.foes[f.id].name}</span><span class="m">${foe(f)}</span></button>`).join('') : `<button class="a t2 wide" data-t="all" aria-pressed="true"><span class="t cond">${a.heal ? 'Heal everyone' : 'Hit everyone'}</span><span class="m">${a.heal ? `<b>${plain(u, pick)}</b> each` : `<b>${plain(u, pick)}</b> damage each`}</span></button>`}</div><p class="tip">${touch ? (one ? 'Tap an enemy to start the attack' : 'Tap to start the attack') : one ? 'Click an enemy or press its number to start. Arrows and Space also work' : 'Click or press Space to start'}</p>`;
}
function back() { if (phase !== 'choose' || !who) return; who = false; pick = null; A.play('button', 0.3); ui(); hint(''); }
function choose(id) { if (phase !== 'choose') return; const u = actor(s); if (!optionsOf(D, s, u).includes(id)) return; if (!canUse(D, u, id)) { A.play('bounce', 0.4); hint(`${D.attacks[id].name} needs ${costOf(D, id)} Focus. Quick attacks and guards build it`); return; } pick = id; who = true; A.play('button', 0.5); if (!target || !(unit(s, target)?.hp > 0)) target = foes()[0].uid; ui(); hint(''); }
function aimAt(uid) { if (phase !== 'choose' || !(unit(s, uid)?.hp > 0)) return; if (target === uid) return; target = uid; A.play('button', 0.25); ui(); }
function pickFoe(uid) { if (phase !== 'choose' || !who) return; if (uid !== 'all' && single(attackOf(D, actor(s), pick))) { if (!(unit(s, uid)?.hp > 0)) return; target = uid; } start(); }
function cycle(d) { const f = foes().map((u) => u.uid); aimAt(f[(f.indexOf(target) + d + f.length) % f.length]); }

// ---- turns
async function turn() {
  const mine = session; if (s.over) return over(mine); const u = actor(s); if (u.side === 'foe') return foeTurn(u, mine);
  phase = 'choose'; pick = null; who = false; if (!target || !(unit(s, target)?.hp > 0)) target = alive(s, 'foe')[0].uid; stat.choseAt = now(); ui(); hint(saw < 2 && !V.tall ? `${H(u.id).name}'s turn. Choose an attack` : '');
  if (auto) { const [id, t] = sensible(D, s, u, auto); await sleep(TEST ? 50 : 900); if (mine !== session || phase !== 'choose') return; if (t) target = t; choose(id); await sleep(TEST ? 50 : 1300); if (mine === session && phase === 'choose') start(); }
}
const autoMs = (p) => (Math.random() < p ? (Math.random() - 0.5) * 80 : 110);
// one attack, from its first wind-up to its last press. Used in fights and in training
async function swing(u, id) {
  const mine = session, a = attackOf(D, u, id), t0 = now(), fin = id === 'finisher'; phase = 'attack'; if (pay(D, s, u.uid, id)) A.play('spend', 0.5);
  const T = a.heal ? alive(s, 'hero').map((x) => x.uid) : a.all ? alive(s, 'foe').map((x) => x.uid) : [target];
  const c = (cur = { kind: 'attack', u, id, a, target: a.all || a.heal ? null : target, fin, times: a.at.map((x) => t0 + x), late: a.late || [], k: 0, last: -1e9, n: 0, full: true, done: false, t0, verdicts: [], aim: auto ? autoMs(auto.land) : 0 }); ui(); if (fin) { A.duck(a.at.at(-1) + 1800); A.play('ready', 0.7); if (u.id !== 'rogue') A.play('windup', 0.35, { rate: 0.8 }); }
  log.attacks.push({ hero: u.id, id, target: c.target, times: c.times, verdicts: c.verdicts, late: c.late }); V.begin(u.uid, T, a, t0, c.times, c.late, fin, H(u.id).color); cue(c); await new Promise((r) => (c.end = r)); return mine === session ? c : null;
}
async function start() {
  if (phase !== 'choose' || !pick || !who || pausedAt !== null) return; const mine = session, u = actor(s), id = pick, a = attackOf(D, u, id), t0 = now(); seen(1); hint(saw < 3 ? `${key} when the box closes, as the blow lands` : ''); stat.think += t0 - stat.choseAt; stat.turns++;
  const c = await swing(u, id); if (!c) return; seen(c.full ? 3 : 2); hint(''); stat.act += now() - t0;
  const r = endAttack(D, s, u.uid, id, c.target, c.full, c.n), use = ((stat.used[u.id] ??= {})[id] ??= [0, 0]); use[0]++; use[1] += c.full; const tail = now();
  for (const x of r.spread) { V.extra(x.uid, x.dmg); A.play('slash', 0.7); } if (r.spread.length) V.say(u.uid, 'Splinters!', H(u.id).color, 40);
  const fallen = async (wait) => { const dead = s.units.filter((x) => x.side === 'foe' && x.hp <= 0 && !V.units[x.uid].dead); if (!dead.length) return; await sleep(wait); if (mine !== session) return; for (const x of dead) { V.fall(x.uid); A.play('ko', 0.7); } V.sync(); };
  if (c.fin) { await fallen(260); if (mine !== session) return; await V.finish(); if (mine !== session) return; }
  else { await fallen(140); if (mine !== session) return; if (r.stun) { V.say(c.target, r.broke ? 'Stunned! Wind-up broken' : 'Stunned', '#9FC4FF', 42, 1300); A.play('stun', 0.8); if (r.broke) A.play('break', 0.6); } else if (r.steady) V.say(c.target, 'Too steady to stun again', '#B9C2D0', 28); if (!c.full && c.target && (a.stun || a.kind === 'heavy') && unit(s, c.target).hp > 0 && winding(unit(s, c.target))) V.say(c.target, 'The wind-up goes on!', '#FF9A7A', 36, 1200); if (r.burn) { V.say(c.target, 'On fire', '#FFB066', 40); A.play('fire', 0.4); } if (r.rally) { for (const x of alive(s, 'hero')) V.say(x.uid, `+${a.rally} Focus`, '#FFD65C', 34); A.play('gain', 0.7); } if (r.block) { V.say(u.uid, 'Next blow blocked', '#C9D6FF', 36); A.play('block', 0.6); } if (r.again) { V.say(u.uid, 'Goes again!', H(u.id).color, 46); A.play('crit', 0.5); } await sleep(c.full ? D.flow.afterFullMs - 300 : D.flow.afterMissMs - 200); if (mine !== session) return; }
  V.sync(); partyUi(); if (r.rank) { V.say(u.uid, `${a.name} rank ${r.rank}`, '#FFD65C', 40, 1500); A.play('level', 0.8); } else if (r.ready) { V.say(u.uid, 'Finisher ready', '#FFD65C', 40, 1300); A.play('ready', 0.7); } cur = null; await V.goHome(u.uid); if (mine !== session) return; if (r.rank) await sleep(350); await sleep(100); stat.watch += now() - tail; if (mine === session) turn();
}
// the riser for the next press: it begins when the body starts to coil
function cue(c) {
  c.hush?.(); c.hush = null; if (c.done || c.k >= c.times.length) return; const at = c.times[c.k], first = !c.k, prev = first ? at - 460 : now(), gap = at - prev, from = Math.max(now(), first ? prev : prev + Math.min(c.kind === 'guard' ? 130 : 230, gap * 0.36)), late = c.late.includes(c.k); if (at - from < 50) return;
  const voice = c.kind === 'guard' ? 'foe' : c.u.id; log.cues.push({ kind: c.kind, k: c.k, from: Math.round(from), at }); c.hush = A.cue(voice, from - now(), at - now(), { late, step: c.k, vol: c.kind === 'guard' && c.p?.big ? 1.25 : 1 });
}
function hit(c, v, t) {
  const { u, a } = c, k = c.k, last = k === c.times.length - 1, out = landPress(D, s, u.uid, c.id, c.target, k, v); c.k++; c.n++; c.last = t; cue(c); const up = 1 + 0.045 * k; // the pitch climbs with the string
  if (a.heal) A.play('heal', last ? 0.9 : 0.45, { rate: up, vary: false });
  else if (out.every((o) => o.bounce)) A.play('bounce', 0.8); else { A.play('thump', 0.5 + 0.08 * k + (last ? 0.35 : 0), { vary: false }); const name = a.ranged === 'fire' ? (last && a.big ? 'meteor' : 'fire') : a.ranged === 'knife' ? 'knives' : u.id === 'rogue' && !last ? 'stab' : last && a.bites ? 'armour' : 'slash'; A.play(name, (last ? 0.95 : 0.7) * (name === 'armour' && u.id === 'rogue' ? 0.7 : 1), { rate: last ? 1 : up, pan: 0.15 }); if (last && u.id === 'rogue') A.play('stab', 0.8); }
  if (out.some((o) => o.crit)) A.play('crit', 0.8); if (out.some((o) => o.cracked)) A.play('break', 0.9); if (out.focus > 0) A.play('gain', 0.3, { rate: 1 + 0.06 * u.focus, vary: false });
  if (v === 'perfect') A.play('guard', 0.16, { rate: 1.3 * up, vary: false }); if (last && c.fin) A.play('sting-' + u.id, 1, { vary: false });
  V.land(k, v, out, last); partyUi(); if (c.aim !== null) c.aim = auto ? autoMs(auto.land) : 0; const gone = single(a) && unit(s, c.target).hp <= 0; if (last || (gone && !c.fin) || (a.all && s.over && !c.fin)) finish(c); // the target is down: the rest of the string is not needed, and it counts as landed
}
const finish = (c) => { c.done = true; c.hush?.(); c.end(); };
function miss(c, v, t) { c.full = false; c.last = t; c.hush?.(); A.play('swing', 0.8, { rate: 0.8 }); A.play('flinch', c.fin ? 0.3 : 0.6); V.miss(v === 'early' ? 'Early' : v === 'late' ? 'Late' : 'No press'); c.k++; c.aim = auto ? autoMs(auto.land) : 0; if (!c.fin || c.k >= c.times.length) finish(c); else cue(c); }

async function foeTurn(u, mine) {
  phase = 'foe'; ui(); const w0 = now(), x = foeStart(D, s, u.uid); if (x.burn) { V.drain(u.uid, x.burn); A.play('fire', 0.5); await sleep(520); if (mine !== session) return; if (x.dead) { V.fall(u.uid); A.play('ko', 0.7); V.sync(); await sleep(700); if (mine === session) turn(); return; } }
  if (x.stunned) { V.say(u.uid, 'Loses the turn', '#9FC4FF', 38, 900); A.play('bounce', 0.4, { rate: 0.7 }); await sleep(800); stat.watch += now() - w0; if (mine === session) turn(); return; }
  const p = x.plan, F = D.foes[u.id]; stat.acts++;
  if (!p.dmg) { const r = foeEnd(D, s, u.uid, p); if (r.heal) { A.play('heal', 0.7, { rate: 0.85 }); V.say(u.uid, p.name, '#FFE27A', 32, 800); } else A.play(p.ward ? 'block' : 'windup', 0.8); V.foeMove(u.uid, p, r.heal); if (p.charge && saw < 6) { hint(`${F.name} winds up. Land a heavy attack in full to stop it`); } await sleep(D.flow.foeMoveMs + (p.charge ? 250 : 0)); if (mine !== session) return; hint(''); stat.watch += now() - w0; turn(); return; }
  V.say(u.uid, p.name, p.big ? '#FF9A7A' : '#fff', p.big ? 46 : 36, 900); const t0 = now() + D.flow.foeLeadMs, first = t0 + F.windMs + (p.all ? 200 : 0), late = !!(p.late ?? F.late), times = (p.at || [0]).map((d) => first + d); V.foeBegin(u.uid, p, t0, times, late, s.w); if (saw < 5) hint(`${key} as the blow lands to guard`);
  const c = (cur = { kind: 'guard', u, p, times, late: late ? [0] : [], k: 0, last: -1e9, done: false, v: [], perfects: 0, aim: auto ? autoMs(auto.guard) : 0, all: p.all }); cue(c); const grace = TEST ? 1 : touch ? P.graceTapMs : P.graceKeyMs;
  for (let k = 0; k < times.length && !c.done; k++) { await until(times[k] + shift + P.halfWindowMs * s.w + grace); if (mine !== session) return; if (c.k === k && !c.done) blow(c, null); } // with no guard the blow lands a blink after it could still have been guarded
  await sleep(c.perfects ? D.flow.counterMs : D.flow.foeAfterMs); if (mine !== session) return; const r = foeEnd(D, s, u.uid, p, c.perfects);
  if (r.counter.length) { log.counters.push(r.counter); for (const [i, d] of r.counter.entries()) { V.counter(r.by, u.uid, i, d, i === r.counter.length - 1); A.play('counter', 0.85, { rate: 1 + 0.07 * i }); A.play('thump', 0.7); await sleep(210); if (mine !== session) return; } if (r.killed) { V.fall(u.uid); A.play('ko', 0.8); await sleep(320); } else await sleep(180); if (mine !== session) return; }
  cur = null; V.sync(); partyUi(); hint(''); await V.foeHome(); if (mine !== session) return; stat.guard += times.at(-1) - w0; stat.watch += now() - times.at(-1); turn();
}
// one blow of an enemy's string lands. press = { ms, v } or null
function blow(c, press) {
  const k = c.k, r = foeBlow(D, s, c.u.uid, c.p, k, press ? press.ms : c.v[k]?.ms ?? null), ok = landed(r.verdict); c.k++; c.last = now(); log.guards.push({ ms: press?.ms ?? c.v[k]?.ms ?? null, v: r.verdict, at: c.times[k], k }); if (r.verdict === 'perfect') c.perfects++; stat.guards[ok ? 0 : 1]++; if (ok) seen(5);
  const down = r.hits.filter((h) => h.dead); if (c.k >= c.times.length || s.over || (!c.p.all && down.length)) c.done = true; c.hush?.(); V.foeLand(r.hits, r.verdict, r.blocked); if (!c.done) { cue(c); c.aim = auto ? autoMs(auto.guard) : 0; }
  if (ok) A.play('guard', r.verdict === 'perfect' ? 0.95 : 0.5, { rate: 1 + 0.06 * k, vary: false }); A.play(ok || r.blocked ? 'block' : c.p.big ? 'armour' : 'spell', ok ? 0.5 : 0.75, { pan: -0.2 }); if (r.focus > 0) A.play('gain', 0.35); if (!ok && !r.blocked) A.play('flinch', 0.5, { pan: -0.2 });
  for (const h of r.hits) { if (h.dead) { V.fall(h.uid); A.play('ko', 0.8); } if (h.rose) { V.revive(h.uid); V.say(h.uid, 'The feather burns: up again!', '#FFB066', 38, 1500); A.play('relic', 0.9); setTimeout(() => V.sync(), 0); } } partyUi();
}

// ---- a press
function press(t) {
  if (phase === 'calib') return calibPress(t); if (phase === 'ready') return yard?.go?.(); const c = cur; if (!c || c.done || pausedAt !== null || !['attack', 'foe'].includes(phase)) return;
  if (c.kind === 'guard') { const k = c.k, ms = t - shift - c.times[k], gap = k ? c.times[k] - c.times[k - 1] : 1e9, lead = Math.min(c.late.includes(k) ? P.lateLeadMs : P.boxLeadMs, gap * 0.5); if (c.v[k] || ms < -lead) return; const v = judge(D, ms, s.w); c.v[k] = { ms, v }; if (landed(v)) blow(c, c.v[k]); return; }
  const ms = Math.round((t - shift - c.times[c.k]) * 10) / 10, late = c.late.includes(c.k), lead = late ? P.lateLeadMs : P.boxLeadMs; if (t - c.last < P.bounceMs || ms < -lead || (!c.k && t - c.t0 < 420)) return; // no box yet: nothing to press
  const v = judge(D, ms, s.w); c.verdicts.push(v); log.presses.push({ ms, v, k: c.k }); if (landed(v)) hit(c, v, t); else miss(c, v, t);
}

// ---- a fight, from the first turn to the last
function newStat() { stat = { t0: now(), choseAt: 0, turns: 0, acts: 0, act: 0, guard: 0, think: 0, watch: 0, used: {}, guards: [0, 0] }; }
async function fight() { // gives back 'win' or 'loss'
  const mine = session, spec = specOf(D, R), n = node(R, R.at); phase = 'intro'; await V.backdrop(spec.bg).catch(() => {}); if (mine !== session) return; s = startFight(D, R); newStat(); target = null; pick = null; phase = 'intro'; card(''); V.setup(s, spec.bg); ui(); A.song(n.kind === 'boss' ? 'boss' : 'fight'); V.pop(V.stage.W / 2, V.stage.H * (V.tall ? 0.13 : 0.2), n.kind === 'boss' ? 'The Red Warden' : n.kind === 'elite' ? 'The Gilded Captain' : `Fight ${R.fights + 1}`, '#fff', V.tall ? 84 : 90, 1000);
  const done = new Promise((r) => (endFight = r)); await sleep(1000); if (mine === session) turn(); return done;
}
async function over(mine) {
  phase = 'ending'; ui(); hint(''); const win = s.over === 'win', T = now() - stat.t0; log.fights.push({ layer: node(R, R.at).y, kind: node(R, R.at).kind, over: s.over, ms: Math.round(T), turns: stat.turns, acts: stat.acts, act: Math.round(stat.act), guard: Math.round(stat.guard), think: Math.round(stat.think), watch: Math.round(stat.watch), used: stat.used, guards: stat.guards, hp: alive(s, 'hero').reduce((a, u) => a + u.hp, 0) }); A.song(null); A.play(win ? 'win' : 'loss', 0.8); V.pop(V.stage.W / 2, V.stage.H * 0.4, win ? 'Victory' : 'Defeat', win ? '#FFD65C' : '#FF8A8A', V.tall ? 130 : 150, 1400);
  await sleep(1450); if (mine === session) endFight(s.over);
}

// ---- pages between fights: show one, wait for a button
let asking = null, news = ''; const card = (html, cls = '') => { $('card').innerHTML = html ? `<div class="box ${cls}">${html}</div>` : ''; $('card').classList.toggle('on', !!html); document.body.classList.toggle('carded', !!html); };
const ask = (name, html, cls = '') => new Promise((res) => { const same = screen === name, y = $('card').scrollTop; phase = 'page'; screen = name; cur = null; card(html, cls); $('card').scrollTop = same ? y : 0; $('party').innerHTML = $('order').innerHTML = ''; $('cmd').classList.remove('on'); V.select(null); asking = res; });
const save = () => { if (!TEST || Q.has('savetest')) store('act-run', R ? JSON.stringify(R) : null); };
const list = (xs) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}` : xs[0]);

async function loadout(back) { for (;;) { const v = await ask('loadout', X.loadout(R, back), 'wide'); if (v === 'done') { save(); return; } const [, h, id, i] = v.split(':'); if (equip(D, R, h, id, +i)) A.play('button', 0.5); else A.play('bounce', 0.3); } }
// something new: an attack goes to the free slot, or asks what it should replace
async function got(x, how = null) {
  const r = how || gain(D, R, x); A.play(x.kind === 'relic' ? 'relic' : 'level', 0.8); if (x.kind === 'relic') { await ask('got', `<h1>Relic found</h1><div class="three one">${X.relic(x.id)}</div>${X.relicRow(R)}<div class="btns"><button class="big cond" data-v="on">Go on</button></div>`); return; }
  if (r.placed) { await ask('got', `<h1>New attack</h1><p>It goes into ${H(x.hero).name}\u2019s free slot.</p><div class="three one">${X.attack(R, x.id)}</div><div class="btns"><button class="big cond" data-v="on">Go on</button></div>`); return; }
  const v = await ask('swap', X.swap(R, x), 'wide'); if (v.startsWith('r:')) equip(D, R, x.hero, x.id, +v.slice(2));
}
async function offers(xs, title, text, skip) { const v = await ask('offer', X.offer(R, xs, title, text, skip), 'wide'); if (v !== 'skip') { const x = xs[+v.slice(2)]; log.stops.push(['took', x.id]); await got(x); } }

const STOPS = {
  async battle(st) { const r = st.won ? 'win' : await fight(); if (r !== 'win') return 'end'; if (!st.won) wonFight(D, R, s); save(); A.song('map'); if (st.gold) A.play('coin', 0.8); if (st.kind === 'fight') { news = `<b class="cond">Fight won</b> You gain ${st.gold} gold. Choose where to go next.`; return; } await ask('won', X.won(R, st)); if (st.relicOffer?.length) { const o = st.relicOffer; st.relicOffer = null; await offers(o, 'Take a Relic', 'It works for the whole party until the run ends.'); save(); }
    if (st.kind === 'boss') { const o = st.offer; if (o?.length) { const v = await ask('offer', X.offer(R, o, 'The Warden\u2019s last lesson', 'Pick an attack to learn, and try it out in the yard.', 'Skip'), 'wide'); if (v !== 'skip') { const x = o[+v.slice(2)]; gain(D, R, x); await train(x.hero, x.id, true); } } return 'end'; }
    if (st.offer?.length) { const o = st.offer; st.offer = null; await offers(o, 'Learn an attack', 'The Captain\u2019s own drill book. Pick one.'); } },
  async shop() { for (;;) { const v = await ask('shop', X.shop(R), 'wide'); if (v === 'done') return; if (v === 'load') { await loadout('Back to the shop'); continue; } const i = +v.slice(2), g = R.stop.goods[i], r = buy(D, R, i); if (!r) continue; log.stops.push(['bought', g.id || 'heal']); A.play('coin', 0.8); if (g.kind === 'heal') A.play('heal', 0.7); else await got(g, r); save(); } },
  async chest(st) { A.play('chest', 0.9); await offers(st.offer, 'The chest', 'Take one. The others stay behind.', 'Leave it all'); },
  async event(st) { const e = D.events[st.event], v = await ask('event', X.event(R)), c = e.choices[+v.slice(2)], r = chooseEvent(D, R, c), L = []; log.stops.push([st.event, +v.slice(2)]); if (r.hp) { const n = r.hp.map((d, i) => `${H(R.party[i].id).name} ${d < 0 ? 'loses' : 'gets back'} ${Math.abs(d)} health`); L.push(list(n) + '.'); A.play(r.hp[0] < 0 ? 'flinch' : 'heal', 0.7); } if (r.gold) { L.push(r.gold > 0 ? `You gain ${r.gold} gold.` : `You pay ${-r.gold} gold.`); A.play('coin', 0.7); } if (r.rank) { L.push(`<b>${D.attacks[r.rank].name}</b> gains a rank.`); A.play('level', 0.7); } st.done = !r.offer; save();
    if (r.relic) { const q = R.relics.at(-1); A.play('relic', 0.8); L.push('A Relic is yours:'); await ask('result', `<h1>${e.name}</h1>${L.map((l) => `<p>${l}</p>`).join('')}<div class="three one">${X.relic(q)}</div>${X.bars(R)}<div class="btns"><button class="big cond" data-v="on">Go on</button></div>`); } else if (L.length) await ask('result', X.result(R, e.name, L)); if (r.offer?.length) await offers(r.offer, 'Learn an attack', 'Pick one.'); },
  async camp() { A.play('camp', 0.8); for (;;) { const v = await ask('camp', X.camp(R)); if (v === 'load') { await loadout('Back to the fire'); continue; } if (v === 'rest') { const h = healAll(D, R, D.rest); A.play('heal', 0.8); log.stops.push(['rest']); await ask('result', X.result(R, 'Morning', [list(h.map((d, i) => `${H(R.party[i].id).name} gets back ${d} health`)) + '.'])); return; }
      const t = await ask('trainPick', X.trainPick(R), 'wide'); if (t === 'back') continue; const [, h, id] = t.split(':'), was = rankOf(D, heroOf(R, h), id); if (!(await train(h, id))) continue; trainUp(R, h, id); log.stops.push(['train', id]); A.play('level', 1); save(); await ask('result', X.result(R, `${D.attacks[id].name}: rank ${was + 1}`, [`${H(h).name} lands it clean. It hits ${Math.round(D.rank.step * 100)}% of its first strength harder from now on.`])); return; } },
  async join(st) { const v = await ask('join', X.join(R)), id = v.slice(2), extra = join(D, R, id); log.stops.push(['join', id]); A.play('ready', 0.8); st.done = true; save(); await ask('got', `<h1>${H(id).name} joins you</h1><p>${H(id).name} brings four attacks. The one from the road is already in the free slot. Everyone gets back some health.</p><div class="three one">${X.attack(R, extra)}</div>${X.bars(R)}<div class="btns"><button class="big cond" data-v="on">Go on</button></div>`); },
};
for (const k of ['fight', 'elite', 'boss']) STOPS[k] = STOPS.battle;

// ---- training: the same attack as in a fight, on a partner who does not hit back, as often as you like
function yardUi(c) { const p = yard, a = D.attacks[p.id]; c.innerHTML = `<div class="who"><b class="cond" style="color:${H(p.hero).color}">${a.name}</b><span>${p.word}</span></div><div class="row tg"><button class="a t2 wide" data-t="yard"><span class="t cond">${p.n ? 'Again' : 'Start'}${touch ? '' : ' (Space)'}</span>${X.rhythm(p.id)}<span class="m">${a.at.length} presses. ${a.late ? 'A diamond hangs, then falls late' : a.what}</span></button></div><div class="btns"><button class="small" data-stop>${p.free ? 'Done' : 'Stop training'}</button></div>`; }
async function train(hero, id, free = false) {
  const mine = session, p = heroOf(R, hero), bg = R.stop.kind === 'boss' ? D.fights[11].bg : D.fights[0].bg; s = createFight(D, { foes: ['dummy'], hp: 1, dmg: 0 }, { party: [{ ...p, hp: H(hero).hp }], relics: R.relics, seed: 3 }); const u = s.units[0]; target = 'f0'; card(''); screen = 'yard'; V.setup(s, bg); newStat(); yard = { hero, id, n: 0, free, word: free ? 'Try it as often as you like' : 'Land every press once to raise its rank' }; if (D.attacks[id].heal) u.hp = Math.round(u.max * 0.4), (V.units.h0.hp = u.hp);
  for (;;) {
    phase = 'ready'; ui(); if (auto) setTimeout(() => yard?.go?.(), 600); const go = await new Promise((r) => { yard.go = () => r(true); yard.stop = () => r(false); }); if (mine !== session) return; yard.go = yard.stop = null; if (!go) { yard = null; V.goHome('h0'); return false; }
    u.focus = D.focus.max; unit(s, 'f0').hp = 99999; unit(s, 'f0').burn = 0; V.units.f0.hp = V.units.f0.lag = 99999; if (D.attacks[id].heal) { u.hp = Math.round(u.max * 0.4); V.units.h0.hp = u.hp; } yard.n++; const c = await swing(u, id); if (!c) return; endAttack(D, s, 'h0', id, c.target, c.full, c.n); log.stops.push(['try', id, c.full]);
    await sleep(c.full ? 520 : 420); if (mine !== session) return; if (c.full) { V.say('h0', 'Landed!', '#FFD65C', 60, 900); A.play('ready', 0.7); } cur = null; await V.goHome('h0'); if (mine !== session) return; const l = c.times.length, w = c.verdicts.at(-1); yard.word = c.full ? `All ${l} landed` : `Press ${c.n + 1} of ${l} was ${w === 'missed' ? 'missed' : 'too ' + w}. Try again`;
    if (c.full && !free) { await sleep(500); if (mine !== session) return; yard = null; return true; }
  }
}

// ---- the run
async function run() {
  const mine = session, t0 = now(), ms0 = R.ms; const clock = () => (R.ms = ms0 + now() - t0); A.song('map');
  for (;;) {
    if (!R.stop || R.stop.done) {
      let sel = nextNodes(R).length === 1 ? nextNodes(R)[0].id : null; clock(); save();
      for (;;) { const v = await ask('map', X.map(R, innerHeight > innerWidth * 1.1, sel, news), 'mapbox'); if (v === 'load') { await loadout('Back to the map'); continue; } if (v === 'go') break; sel = v.slice(2); A.play('button', 0.35); }
      news = ''; A.play('step', 0.8); arrive(D, R, sel); log.stops.push(['at', node(R, sel).kind, sel]); save();
    }
    const kind = R.stop.kind, r = await STOPS[kind](R.stop); if (mine !== session) return; R.stop.done = true; clock();
    if (r === 'end') { const win = kind === 'boss' && R.stop.won, mins = Math.max(1, Math.round(R.ms / 60000)), where = kind === 'fight' ? `fight ${R.fights + 1}` : kind === 'boss' ? 'the Red Warden' : 'the Gilded Captain', done = R; log.end = { win, ms: R.ms }; R = null; save(); R = done; A.song(null); const v = await ask('end', X.end(done, win, mins, where)); if (v === 'new') return heroPick(); return menu(); }
  }
}
async function heroPick() { reset(); const v = await ask('pick', X.pick(), 'wide'); if (v === 'back') return menu(); begin(v, +Q.get('seed') || 1 + Math.floor(Math.random() * 1e6)); }
function begin(hero, seed) { reset(); R = newRun(D, hero, seed); run(); }
function reset() { session++; for (const w of waits) w.res(); waits = []; cur?.hush?.(); cur?.end?.(); cur = null; yard = null; asking = null; hint(''); if (pausedAt !== null) pause(false); }
const saved = () => { try { const r = JSON.parse(store('act-run')); return r?.v === 1 ? r : null; } catch { return null; } };

const optionButtons = (p = '') => `<button class="small" data-go="${p}sound">Sound: ${A.muted ? 'off' : 'on'}</button><button class="small" data-go="${p}music">Music: ${A.musicOn ? 'on' : 'off'}</button>`;
function menu() { reset(); phase = 'menu'; screen = 'menu'; s = null; R = null; A.song(null); partyUi(); orderUi(); $('cmd').classList.remove('on'); V.select(null); V.wide(); const g = saved(); demo();
  card(`<h1>Timed-press roguelike, act one</h1><p>Choose your road, choose your attacks, and land them yourself: ${touch ? 'tap anywhere' : 'press Space'} as each blow lands. Guard the same way. If everyone falls, the run is over.</p><div class="btns">${g ? `<button class="big cond" data-go="cont">Go on with ${H(g.party[0].id).name}\u2019s run</button>` : ''}<button class="big cond${g ? ' alt' : ''}" data-go="start">New run</button></div><h2>How a fight works</h2><ul><li><b>Pick an attack, then who.</b> The blow lands when the closing box meets the white one. A miss ends the attack but keeps the damage.</li><li><b>Focus</b> pays for heavy attacks and specials. Quick attacks and guards build it.</li><li><b>Guard</b> as an enemy\u2019s blow lands. A perfect guard takes no damage and strikes back.</li><li><b>Wind-ups</b> are shown in red. Land a heavy attack in full, or kill them, before the big blow comes.</li></ul><h2>Options</h2><div class="btns">${optionButtons()}</div><h2>Timing</h2><p>If presses you are sure about read Late or Early, shift the timing. Screens and wireless speakers add a delay.</p><label>Shift <input type="range" id="shift" min="-${D.calib.maxMs}" max="${D.calib.maxMs}" step="5" value="${shift}"> <b id="shiftV">${shift} ms</b></label> <button class="small" data-go="calib">Set it for me (12 presses)</button>`); }
function demo() { const r = newRun(D, 'knight', 4); s = createFight(D, { foes: ['quick', 'iron', 'priest'], hp: 1, dmg: 1 }, { party: [r.party[0], { ...r.party[0], id: 'rogue', slots: D.heroes.rogue.start }], seed: 4 }); s.demo = true; V.setup(s, D.fights[0].bg); }
const paused = () => pausedAt !== null; function pause(v) { if (TEST) return; if (v && pausedAt === null) { pausedAt = performance.now(); A.pause(); } else if (!v && pausedAt !== null) { pausedFor += performance.now() - pausedAt; pausedAt = null; A.resume(); } }
let heldCard = null;
function pauseCard() { if (phase === 'menu' || phase === 'calib' || phase === 'load') { menu(); return; } if (phase === 'ending') return; pause(true); if (phase === 'page' && !heldCard) heldCard = [$('card').innerHTML, $('card').scrollTop, asking]; asking = null; $('card').innerHTML = `<div class="box"><h1>Paused</h1>${R ? X.relicRow(R) : ''}<div class="btns"><button class="big cond" data-go="resume">Go on</button><button class="big alt cond" data-go="menu">Menu and timing</button><button class="big alt cond" data-go="quit">Give up this run</button></div><p style="margin-top:12px">Your place is kept${phase === 'page' ? '' : '; a fight you leave starts over'}.</p><div class="btns">${optionButtons('p')}</div></div>`; $('card').classList.add('on'); }
function resume() { if (heldCard) { [$('card').innerHTML, , asking] = heldCard; $('card').scrollTop = heldCard[1]; heldCard = null; } else card(''); pause(false); }

// ---- the timing check: press along with a steady closing box; the middle of your presses becomes the shift
let cal = null;
function calib() { phase = 'calib'; cal = { t0: now() + 1200, n: 12, got: [] }; card(`<h1>Timing check</h1><p>${touch ? 'Tap' : 'Press Space'} each time the box closes. The first two do not count.</p><canvas id="calC" width="300" height="300" style="width:300px;height:300px;display:block;margin:auto"></canvas><p id="calT" style="text-align:center">Get ready</p><div class="btns"><button class="small" data-go="menu">Cancel</button></div>`); }
function calibPress(t) { const k = Math.round((t - cal.t0) / D.calib.gapMs), ms = t - cal.t0 - k * D.calib.gapMs; if (k >= 2 && k < cal.n && Math.abs(ms) < 350) cal.got[k] = ms; const e = $('calT'); if (e && k >= 0) e.textContent = `${Math.max(0, cal.n - 1 - k)} to go`; }
function calibFrame(t) { const c = $('calC'); if (!c) return; const g = c.getContext('2d'), u = (t - cal.t0) / D.calib.gapMs, k = Math.ceil(u), left = (k - u) * D.calib.gapMs, f = Math.min(1, left / P.boxLeadMs); g.clearRect(0, 0, 300, 300); g.lineWidth = 5; g.strokeStyle = '#fff'; g.strokeRect(100, 100, 100, 100); if (left < P.boxLeadMs && k < cal.n) { const z = 100 * (1 + 1.9 * f); g.save(); g.translate(150, 150); g.rotate(0.5 * f); g.lineWidth = 7; g.strokeStyle = '#FFD65C'; g.strokeRect(-z / 2, -z / 2, z, z); g.restore(); }
  if (u > cal.n - 0.4) { const e = cal.got.filter((x) => x !== undefined).sort((a, b) => a - b); phase = 'menu'; if (e.length >= 5) { shift = Math.round(Math.max(-D.calib.maxMs, Math.min(D.calib.maxMs, e[e.length >> 1])) / 5) * 5; store(D.calib.key, shift); card(`<h1>Timing set</h1><p>Your presses land about ${Math.abs(shift)} ms ${shift < 0 ? 'before' : 'after'} the box closes. The judging now allows for that.</p><div class="btns"><button class="big cond" data-go="menu">Done</button></div>`); } else card('<h1>Not enough presses</h1><p>Nothing was changed.</p><div class="btns"><button class="big cond" data-go="calib">Try again</button><button class="big alt cond" data-go="menu">Menu</button></div>'); } }

// ---- controls
const GO = { start: heroPick, cont: () => { const g = saved(); if (!g) return menu(); reset(); R = g; run(); }, menu: () => { heldCard = null; pause(false); menu(); }, resume, quit: () => { heldCard = null; pause(false); store('act-run', null); menu(); }, sound: () => { A.setMuted(!A.muted); menu(); }, music: () => { A.setMusic(!A.musicOn); menu(); }, psound: () => { A.setMuted(!A.muted); pauseCard(); }, pmusic: () => { A.setMusic(!A.musicOn); pauseCard(); }, calib };
$('card').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || b.disabled) return; A.unlock(); if (b.dataset.v !== undefined) { const r = asking; asking = null; if (r) { A.play('button', 0.4); r(b.dataset.v); } } else GO[b.dataset.go]?.(); });
$('card').addEventListener('input', (e) => { if (e.target.id === 'shift') { shift = +e.target.value; $('shiftV').textContent = shift + ' ms'; store(D.calib.key, shift); } });
$('cmd').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if ('stop' in b.dataset) yard?.stop?.(); else if (b.dataset.t === 'yard') yard?.go?.(); else if (b.dataset.t) pickFoe(b.dataset.t); else if ('back' in b.dataset) back(); else choose(b.dataset.a); });
$('cmd').addEventListener('pointermove', (e) => { if (!e.movementX && !e.movementY) return; const b = e.target.closest('[data-t]'); if (b && !touch && phase === 'choose' && b.dataset.t !== 'all') { const id = b.dataset.t; if (target !== id) { target = id; for (const x of $('cmd').querySelectorAll('[data-t]')) x.setAttribute('aria-pressed', x.dataset.t === id); selUi(); } } });
addEventListener('pointermove', (e) => { if (touch || (!e.movementX && !e.movementY) || phase !== 'choose' || !who || !single(attackOf(D, actor(s), pick)) || e.target.id !== 'field') return; const f = V.hitFoe(e.clientX, e.clientY); if (f) aimAt(f); });
$('menuB').onclick = () => { $('menuB').blur(); if (paused() || heldCard) resume(); else pauseCard(); };
const stamp = (e) => { if (TEST) return now(); const t = e.timeStamp; return (Math.abs(performance.now() - t) < 250 ? t : performance.now()) - pausedFor; };
addEventListener('keydown', (e) => {
  const carded = $('card').classList.contains('on'); if (e.code === 'Space') { if (carded && phase !== 'calib') { if (!e.target.closest?.('#card')) e.preventDefault(); return; } e.preventDefault(); if (e.repeat) return; if (phase === 'choose') start(); else press(stamp(e)); return; }
  if (e.repeat) return; if (carded || phase !== 'choose') { if (e.code === 'Escape' && !['menu', 'load'].includes(phase)) (paused() || heldCard ? resume : yard?.stop ? yard.stop : pauseCard)(); return; }
  const n = /^(?:Digit|Numpad)([1-6])$/.exec(e.code); if (n && who) { const f = foes()[n[1] - 1]; if (f && single(attackOf(D, actor(s), pick))) pickFoe(f.uid); } else if (n) choose(optionsOf(D, s, actor(s))[n[1] - 1]); else if (['ArrowRight', 'ArrowDown', 'Tab'].includes(e.code)) { e.preventDefault(); cycle(1); } else if (['ArrowLeft', 'ArrowUp'].includes(e.code)) { e.preventDefault(); cycle(-1); } else if (['Escape', 'Backspace'].includes(e.code)) (who ? back : pauseCard)();
});
addEventListener('keyup', (e) => { if (e.code === 'Space' && !e.target.closest?.('#card')) e.preventDefault(); });
addEventListener('pointerdown', (e) => { if (e.target.closest?.('button,a,input') || (phase !== 'calib' && e.target.closest?.('#card'))) return; if (phase === 'choose') { const f = V.hitFoe(e.clientX, e.clientY); if (f && who) pickFoe(single(attackOf(D, actor(s), pick)) ? f : 'all'); } else press(stamp(e)); });
addEventListener('contextmenu', (e) => { if (touch) e.preventDefault(); });
document.addEventListener('visibilitychange', () => { if (TEST || !s || phase === 'menu') return; if (document.hidden && ['choose', 'attack', 'foe', 'intro', 'ready'].includes(phase) && !paused()) pauseCard(); });
addEventListener('resize', () => { if (screen === 'map' && phase === 'page' && asking && !heldCard) { const b = $('card').querySelector('.nd.sel'), r = asking; card(X.map(R, innerHeight > innerWidth * 1.1, b?.dataset.v?.slice(2) || null), 'mapbox'); asking = r; } });

// ---- one step
let frames = 0, slow = 0, worst = 0, calmAt = 0, lastStep = 0;
function step(dt, draw = true) {
  const t = now(); if (!TEST && t - lastStep > 40) calmAt = t + 2 * P.graceTapMs; lastStep = t; if (phase === 'calib') calibFrame(t);
  if (auto && cur && !cur.done && cur.aim !== null && t >= cur.times[Math.min(cur.k, cur.times.length - 1)] + cur.aim + shift) { if (cur.kind === 'guard') cur.aim = null; press(t); }
  const c = cur; if (phase === 'attack' && c?.kind === 'attack' && !c.done && t >= calmAt && t > c.times[c.k] + shift + P.halfWindowMs * s.w + (TEST ? 0 : touch ? P.graceTapMs : P.graceKeyMs)) { c.verdicts.push('missed'); log.presses.push({ ms: null, v: 'missed', k: c.k }); miss(c, 'missed', t); }
  for (const w of [...waits]) if (t >= w.t) { waits.splice(waits.indexOf(w), 1); w.res(); } V.frame(dt, TEST ? 0 : frameMs, draw);
}
let lastT = 0; function loop(ts) { requestAnimationFrame(loop); const dt = Math.min(100, ts - lastT); lastT = ts; if (paused()) return; frames++; if (dt > 50) slow++; worst = Math.max(worst, dt); if (dt > 3 && dt < 40) frameMs += (dt - frameMs) * 0.05; step(dt); }

V.layout(); card('<h1>Timed-press roguelike, act one</h1><p id="ld">Loading</p>'); let done = 0; const all = V.loadCount() + (TEST ? 0 : A.count), tick = () => { done++; const e = $('ld'); if (e) e.textContent = `Loading ${Math.round((100 * done) / all)}%`; };
Promise.all([V.load(tick), A.load(tick)]).then(() => {
  for (const h of D.order) faces[h] = V.face(h); for (const f of Object.keys(D.foes)) faces['f:' + f] = V.face(f, true); loadedMs = Math.round(performance.now()); menu(); A.loadRest().catch((e) => console.error(e.message)); if (!TEST) requestAnimationFrame(loop); else step(0); for (const f of Object.values(D.fights)) V.backdrop(f.bg).catch(() => {});
  // ?hero=mage starts at once; &layer=6 walks an automatic player that far first (layer 1 is the first fight, 12 the boss)
  if (Q.has('hero')) { const h = Q.get('hero'), n = +Q.get('layer') || 0, seed = +Q.get('seed') || 1; if (n > 1) { reset(); R = playRun(D, h, seed, SKILL.perfect, { until: n - 1, kinds: Q.get('kinds')?.split(',') }).R; for (const x of (Q.get('relics') || '').split(',')) if (D.relics[x] && !R.relics.includes(x)) R.relics.push(x); run(); } else begin(h, seed); }
}).catch((e) => { console.error(e.message || e); card('<h1>Loading failed</h1><p>Check the connection, then try again.</p><div class="btns"><button class="big cond" onclick="location.reload()">Try again</button></div>'); });
if (Q.has('debug')) { const d = document.createElement('div'); d.id = 'dbg'; document.body.append(d); let n = 0; setInterval(() => { d.textContent = `${frames - n} fps  slow ${slow}  worst ${worst.toFixed(0)} ms\nsound delay ${A.lagMs.toFixed(0)} ms  shift ${shift}\npresses ${log.presses.slice(-6).map((p) => (p.ms === null ? '-' : Math.round(p.ms))).join(' ')}`; n = frames; worst = 0; }, 1000); }

window.__game = {
  async advance(ms, dt = 1000 / 60) { let left = ms; while (left > 1e-6) { const d = Math.min(dt, left); virtual += d; left -= d; step(d, left <= 1e-6); for (let i = 0; i < 24; i++) await null; } },
  state: () => ({ loaded: !!loadedMs, loadedMs, phase, screen, now: now(), shift, pick, who, target, frames, slow, over: s?.over, w: s?.w, order: s && !s.over ? orderOf(D, s) : [], actor: s && !s.over ? actor(s)?.uid : null, units: s?.units.map((u) => ({ ...u, options: u.side === 'hero' ? optionsOf(D, s, u) : null })), cur: cur && { kind: cur.kind, id: cur.id, times: cur.times, late: cur.late, k: cur.k, done: cur.done, pressed: cur.kind === 'guard' && !!cur.v[cur.k], hero: cur.u.id, big: !!cur.p?.big }, shown: s ? Object.fromEntries(Object.values(V.units).map((u) => [u.uid, u.hp])) : null, yard: yard && { id: yard.id, n: yard.n, word: yard.word }, run: R && { party: R.party, gold: R.gold, relics: R.relics, at: R.at, path: R.path, stop: R.stop, fights: R.fights, next: nextNodes(R).map((n) => ({ id: n.id, kind: n.kind, foes: n.foes })) } }),
  best: (skill) => sensible(D, s, actor(s), skill), relicIcon,
  log, spot: (id) => V.spot(id), audio: A, data: D, stat: () => stat,
};
