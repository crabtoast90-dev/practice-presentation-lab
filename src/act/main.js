// Act one: the flow. Reads presses, asks the rules (sim.js) for every verdict, tells the picture and the sound.
import { ACT as D } from './data.js';
import { actor, alive, armoured, attackOf, carry, createFight, endAttack, foeLand, foeStart, judge, landPress, landed, levelOf, newParty, optionsOf, orderOf, rewards, take, unit } from './sim.js';
import { SKILL, sensible } from './players.js';
import { createAudio } from './audio.js';
import { createView } from './view.js';

const Q = new URLSearchParams(location.search), TEST = Q.has('test'), $ = (id) => document.getElementById(id), touch = matchMedia('(hover: none) and (pointer: coarse)').matches;
let virtual = 0, pausedAt = null, pausedFor = 0, frameMs = 1000 / 60;
const now = () => (TEST ? virtual : (pausedAt ?? performance.now()) - pausedFor);
const A = createAudio(D, TEST), V = createView(D, now), P = D.press, store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } };
let s = null, phase = 'load', mode = 'single', spec = D.single, round = 0, party = null, seed = +Q.get('seed') || 0, session = 0, guard = Q.has('guard') ? Q.get('guard') !== 'off' : store('party-guard') !== 'off', shift = Math.max(-D.calib.maxMs, Math.min(D.calib.maxMs, +store(D.calib.key) || 0));
let pick = null, who = false, target = null, cur = null, waits = [], loadedMs = 0, runSeed = 1, saw = +store('act-saw') || 0; const faces = {}, log = { cues: [], presses: [], attacks: [], guards: [], fights: [] }; let stat = null;
const auto = Q.get('auto') ? { land: SKILL[Q.get('auto')]?.land ?? +Q.get('auto'), guard: SKILL[Q.get('auto')]?.guard ?? +Q.get('auto') } : null; // ?auto=0.8 plays itself, for recordings

const until = (t) => new Promise((res) => waits.push({ t, res })), sleep = (ms) => until(now() + ms);
const key = touch ? 'Tap' : 'Press Space', seen = (n) => { if (n > saw) { saw = n; store('act-saw', n); } };
const hint = (t) => { $('hint').textContent = t || ''; $('hint').classList.toggle('on', !!t); };

// ---- the interface around the field
const H = (id) => D.heroes[id];
function partyUi() {
  const a = s && !s.over ? actor(s) : null; if (!s) { $('party').innerHTML = ''; return; }
  $('party').innerHTML = s.units.filter((u) => u.side === 'hero').map((u) => `<div class="h${a === u ? ' act' : ''}${u.hp <= 0 ? ' down' : ''}${u.marks >= D.meter ? ' rdy' : ''}"><img src="${faces[u.id]}" alt=""><div><div class="n cond"><span>${H(u.id).name}</span><small>${u.hp > 0 ? `${u.hp}/${u.max}` : 'Down'}</small></div><div class="bar"><i style="transform:scaleX(${u.hp / u.max})"></i></div><div class="marks">${Array.from({ length: D.meter }, (_, i) => `<b class="${i < u.marks ? 'on' : ''}"></b>`).join('')}<span>${u.marks >= D.meter ? 'Ready' : 'Finisher'}</span></div></div></div>`).join('');
}
function orderUi() { if (!s || s.over) { $('order').innerHTML = ''; return; } const me = actor(s), a = phase === 'choose' && pick ? attackOf(D, me, pick) : null; const extra = a ? (a.again ? 1 : a.delay) : null;
  $('order').innerHTML = orderOf(D, s, 8, extra).map((o, i) => { const u = unit(s, o.uid), foe = u.side === 'foe'; return `<div class="o${foe ? ' foe' : ''}${i ? '' : ' now'}${i && a && u === me ? ' mine' : ''}${o.stun ? ' stun' : ''}"><img src="${faces[foe ? 'f:' + u.id : u.id]}" alt="${foe ? D.foes[u.id].name : H(u.id).name}"></div>`; }).join(''); }
const toolsUi = () => { $('guardB').textContent = `Guarding: ${guard ? 'on' : 'off'}`; $('guardB').setAttribute('aria-pressed', guard); };
const single = (a) => !a.all && !a.heal;
function damageText(u, id) { const a = attackOf(D, u, id), pw = D.level.power[levelOf(D, u, id)], sum = a.dmg.reduce((x, y) => x + Math.round(y * pw), 0); if (a.heal) return `Heals <b>${sum}</b> each`; const f = pick && single(a) && target ? unit(s, target) : null, b = f && armoured(D, f) && !a.bites; return b ? `<span class="bad">${Math.round(sum * D.armour)}, bounces off ${D.foes[f.id].name}</span>` : `<b>${sum}</b> damage${a.all ? ' each' : ''}`; }
// what the picked attack takes off each target, landed in full: shown on their health bars
function costs(u, id, everyone = false) { const a = attackOf(D, u, id), pw = D.level.power[levelOf(D, u, id)]; if (a.heal) return null; return Object.fromEntries((a.all || everyone ? alive(s, 'foe') : [unit(s, target)]).map((f) => [f.uid, a.dmg.reduce((x, y) => x + Math.round(y * pw * (armoured(D, f) && !a.bites ? D.armour : 1) * (a.execute && f.hp < f.max / 2 ? a.execute : 1)), 0)])); }
function cmdUi() {
  const c = $('cmd'), on = phase === 'choose'; c.classList.toggle('on', on); if (!on) { c.innerHTML = ''; return; } const u = actor(s), h = H(u.id), ids = optionsOf(D, u); if (who && pick) return whoUi(c, u, h);
  c.innerHTML = `<div class="who"><b class="cond" style="color:${h.color}">${h.name}</b><span>${h.feel}</span></div><div class="row${ids.length > 3 ? ' many' : ''}">${ids.map((id, i) => { const a = attackOf(D, u, id), n = u.lands[id] || 0, lv = levelOf(D, u, id), next = D.level.at[lv]; return `<button class="a ${id === 'finisher' ? 'fin' : i > 2 ? 'x' : ''}" data-a="${id}" aria-pressed="${pick === id}"><kbd>${i + 1}</kbd><span class="t cond">${a.name}</span><span class="w">${id === 'finisher' ? 'Finisher. A miss does not stop it' : a.what}</span><span class="m">${a.at.length} presses, ${damageText(u, id)}<span class="lv"><br>${id === 'finisher' ? 'Uses all your marks' : next ? `Level ${lv + 1}, ${next - n} more to level up` : `Level ${lv + 1}, highest`}</span></span></button>`; }).join('')}</div>`;
}
function selUi() { if (phase !== 'choose') { V.select(null); return; } const u = actor(s), a = pick && attackOf(D, u, pick); V.select(!a ? [u.uid] : a.heal ? alive(s, 'hero').map((x) => x.uid) : a.all ? alive(s, 'foe').map((x) => x.uid) : [target], a?.heal ? '#9CFFB0' : a ? '#FFD65C' : H(u.id).color, a && costs(u, pick), a && single(a) ? foes().map((f) => f.uid) : null); }
function ui() { partyUi(); orderUi(); toolsUi(); cmdUi(); selUi(); document.body.classList.toggle('busy', phase !== 'choose'); }
// after an attack: who? Everyone who can be hit is numbered on the field and has a card; picking one starts the attack
const foes = () => alive(s, 'foe').sort((a, b) => V.units[a.uid].slot - V.units[b.uid].slot);
function whoUi(c, u, h) {
  const a = attackOf(D, u, pick), one = single(a), list = one ? foes() : [], cost = costs(u, pick, true) || {}, foe = (f) => { const left = f.hp - cost[f.uid], b = armoured(D, f) && !a.bites; return left <= 0 ? '<b class="ko">Defeats</b>' : b ? `<b class="bad">Bounces off: ${cost[f.uid]}</b>` : `Leaves <b>${left}</b> of ${f.max}`; };
  c.innerHTML = `<div class="who"><b class="cond" style="color:${h.color}">${a.name}</b><span class="ask cond">${one ? 'Who?' : a.heal ? 'The whole party' : 'Every enemy'}</span><button class="small" data-back>${touch ? 'Back' : 'Back (Esc)'}</button></div><div class="row tg">${one ? list.map((f, i) => `<button class="a t2" data-t="${f.uid}" aria-pressed="${target === f.uid}"><kbd>${i + 1}</kbd><img src="${faces['f:' + f.id]}" alt=""><span class="t cond">${D.foes[f.id].name}</span><span class="m">${foe(f)}</span></button>`).join('') : `<button class="a t2 wide" data-t="all" aria-pressed="true"><span class="t cond">${a.heal ? 'Heal everyone' : 'Hit everyone'}</span><span class="m">${damageText(u, pick)}</span></button>`}</div><p class="tip">${touch ? (one ? 'Tap an enemy to start the attack' : 'Tap to start the attack') : one ? 'Click an enemy or press its number to start. Arrows and Space also work' : 'Click or press Space to start'}</p>`;
}
function back() { if (phase !== 'choose' || !who) return; who = false; pick = null; A.play('button', 0.3); ui(); hint(''); }
function choose(id) { if (phase !== 'choose') return; if (!optionsOf(D, actor(s)).includes(id)) return; pick = id; who = true; A.play('button', 0.5); if (!target || !(unit(s, target)?.hp > 0)) target = foes()[0].uid; ui(); hint(''); }
function aimAt(uid) { if (phase !== 'choose' || !(unit(s, uid)?.hp > 0)) return; if (target === uid) return; target = uid; A.play('button', 0.25); ui(); }
function pickFoe(uid) { if (phase !== 'choose' || !who) return; if (uid !== 'all' && single(attackOf(D, actor(s), pick))) { if (!(unit(s, uid)?.hp > 0)) return; target = uid; } start(); }
function cycle(d) { const f = foes().map((u) => u.uid); aimAt(f[(f.indexOf(target) + d + f.length) % f.length]); }

// ---- turns
async function turn() {
  const mine = session; if (s.over) return over(mine); const u = actor(s); if (u.side === 'foe') return foeTurn(u, mine);
  phase = 'choose'; pick = null; who = false; if (!target || !(unit(s, target)?.hp > 0)) target = alive(s, 'foe')[0].uid; stat.choseAt = now(); ui(); hint(saw < 2 ? `${H(u.id).name}'s turn. Choose an attack` : '');
  if (auto) { const [id, t] = sensible(D, s, u, auto); await sleep(TEST ? 50 : 900); if (mine !== session || phase !== 'choose') return; if (t) target = t; choose(id); await sleep(TEST ? 50 : 1300); if (mine === session && phase === 'choose') start(); }
}
const autoMs = (p) => (Math.random() < p ? (Math.random() - 0.5) * 80 : 110);
async function start() {
  if (phase !== 'choose' || !pick || !who || pausedAt !== null) return; const mine = session, u = actor(s), id = pick, a = attackOf(D, u, id), t0 = now(), fin = id === 'finisher'; phase = 'attack'; seen(1); hint(saw < 3 ? `${key} when the box closes` : '');
  stat.think += t0 - stat.choseAt; stat.turns++; const T = a.heal ? alive(s, 'hero').map((x) => x.uid) : a.all ? alive(s, 'foe').map((x) => x.uid) : [target];
  const c = (cur = { kind: 'attack', u, id, a, target, fin, times: a.at.map((x) => t0 + x), late: a.late || [], k: 0, last: -1e9, n: 0, full: true, done: false, t0, verdicts: [], aim: auto ? autoMs(auto.land) : 0 }); ui(); A.play('swing', 0.35); if (fin) { A.duck(a.at.at(-1) + 1800); A.play('ready', 0.7); if (u.id !== 'rogue') A.play('windup', 0.35, { rate: 0.8 }); }
  log.attacks.push({ hero: u.id, id, target: c.target, times: c.times, verdicts: c.verdicts, late: c.late }); V.begin(u.uid, T, a, t0, c.times, c.late, fin, H(u.id).color); cue(c);
  await new Promise((r) => (c.end = r)); if (mine !== session) return; seen(c.full ? 3 : 2); hint(''); stat.act += now() - t0;
  const r = endAttack(D, s, u.uid, id, c.target, c.full, c.n), use = ((stat.used[u.id] ??= {})[id] ??= [0, 0]); use[0]++; use[1] += c.full; const tail = now();
  const dead = s.units.filter((x) => x.side === 'foe' && x.hp <= 0 && !V.units[x.uid].dead); if (c.fin) { if (dead.length) { await sleep(260); if (mine !== session) return; for (const x of dead) { V.fall(x.uid); A.play('ko', 0.7); } } await V.finish(); if (mine !== session) return; }
  else { if (dead.length) { await sleep(140); if (mine !== session) return; for (const x of dead) { V.fall(x.uid); A.play('ko', 0.7); } } if (r.stun) { V.say(c.target, r.broke ? 'Stunned! Wind-up broken' : 'Stunned', '#9FC4FF', 40); A.play('stun', 0.8); } else if (r.steady) V.say(c.target, 'Too steady to stun again', '#B9C2D0', 28); if (r.burn) V.say(c.target, 'Burning', '#FFB066', 40); if (r.rally) for (const x of alive(s, 'hero')) if (x !== u) V.say(x.uid, '+2 marks', '#FFD65C', 32); if (r.again) V.say(u.uid, 'Goes again!', H(u.id).color, 40); await sleep(c.full ? D.flow.afterFullMs - 300 : D.flow.afterMissMs - 200); if (mine !== session) return; }
  partyUi(); if (r.level) { V.say(u.uid, `${a.name} level ${r.level}`, '#FFD65C', 40, 1500); A.play('level', 0.8); } else if (r.ready) { V.say(u.uid, 'Finisher ready', '#FFD65C', 40, 1300); A.play('ready', 0.7); } cur = null; await V.goHome(u.uid); if (mine !== session) return; if (r.level && r.ready) { V.say(u.uid, 'Finisher ready', '#FFD65C', 40, 1300); A.play('ready', 0.7); } if (r.level) await sleep(350); await sleep(120); stat.watch += now() - tail; if (mine === session) turn();
}
// the riser for the next press: it begins when the body starts to coil
function cue(c) {
  c.hush?.(); c.hush = null; if (c.done || c.k >= c.times.length) return; const at = c.times[c.k], first = !c.k, prev = first ? at - 460 : now(), gap = at - prev, from = Math.max(now(), first ? prev : prev + Math.min(230, gap * 0.36)), late = c.late.includes(c.k); if (at - from < 50) return;
  const voice = c.kind === 'guard' ? 'foe' : c.u.id; log.cues.push({ kind: c.kind, k: c.k, from: Math.round(from), at }); c.hush = A.cue(voice, from - now(), at - now(), { late, step: c.k, vol: c.kind === 'guard' && c.p?.big ? 1.25 : 1 });
}
function hit(c, v, t) {
  const { u, a } = c, k = c.k, last = k === c.times.length - 1, out = landPress(D, s, u.uid, c.id, c.target, k, v); c.k++; c.n++; c.last = t; cue(c); const up = 1 + 0.045 * k; // the pitch climbs with the string
  if (a.heal) A.play('heal', last ? 0.9 : 0.45, { rate: up, vary: false });
  else if (out.every((o) => o.bounce)) A.play('bounce', 0.8); else { A.play('thump', 0.5 + 0.08 * k + (last ? 0.35 : 0), { vary: false }); const name = a.ranged === 'fire' ? (last && a.big ? 'meteor' : 'fire') : a.ranged === 'knife' ? 'knives' : u.id === 'rogue' && !last ? 'stab' : last && a.bites ? 'armour' : 'slash'; A.play(name, (last ? 0.95 : 0.7) * (name === 'armour' && u.id === 'rogue' ? 0.7 : 1), { rate: last ? 1 : up, pan: 0.15 }); if (last && u.id === 'rogue') A.play('stab', 0.8); }
  if (v === 'perfect') A.play('guard', 0.16, { rate: 1.3 * up, vary: false }); if (last && c.fin) A.play('sting-' + u.id, 1, { vary: false });
  V.land(k, v, out, last); partyUi(); if (c.aim !== null) c.aim = auto ? autoMs(auto.land) : 0; const gone = single(a) && unit(s, c.target).hp <= 0; if (last || (gone && !c.fin)) finish(c); // the target is down: the rest of the string is not needed, and it counts as landed
}
const finish = (c) => { c.done = true; c.hush?.(); c.end(); };
function miss(c, v, t) { c.full = false; c.last = t; c.hush?.(); A.play('swing', 0.8, { rate: 0.8 }); A.play('flinch', c.fin ? 0.3 : 0.6); V.miss(v === 'early' ? 'Early' : v === 'late' ? 'Late' : 'Missed'); c.k++; c.aim = auto ? autoMs(auto.land) : 0; if (!c.fin || c.k >= c.times.length) finish(c); else cue(c); }

async function foeTurn(u, mine) {
  phase = 'foe'; ui(); const w0 = now(), x = foeStart(D, s, u.uid); if (x.burn) { V.drain(u.uid, x.burn); A.play('fire', 0.5); await sleep(520); if (mine !== session) return; if (x.dead) { V.fall(u.uid); A.play('ko', 0.7); await sleep(700); if (mine === session) turn(); return; } }
  if (x.stunned) { V.say(u.uid, 'Loses the turn', '#9FC4FF', 38, 900); A.play('bounce', 0.4, { rate: 0.7 }); await sleep(800); stat.watch += now() - w0; if (mine === session) turn(); return; }
  const p = x.plan, F = D.foes[u.id];
  if (!p.dmg) { const r = foeLand(D, s, u.uid, p); if (r.heal) { A.play('heal', 0.7, { rate: 0.85 }); V.say(u.uid, p.name, '#FFE27A', 32, 800); } else A.play(p.ward ? 'block' : 'windup', 0.7); V.foeMove(u.uid, p, r.heal); await sleep(D.flow.foeMoveMs); stat.watch += now() - w0; if (mine === session) turn(); return; }
  V.say(u.uid, p.name, p.big ? '#FF9A7A' : '#fff', p.big ? 44 : 34, 900); const t0 = now() + D.flow.foeLeadMs, at = t0 + F.windMs + (p.all ? 250 : 0), late = !!F.late, live = guard; s.guard = live; V.foeBegin(u.uid, p, t0, at, late, live); if (live && saw < 5) hint(`${key} when the ring closes to guard`);
  const c = (cur = { kind: 'guard', u, p, times: [at], late: late ? [0] : [], k: 0, last: -1e9, done: false, ms: null, v: null, aim: auto ? autoMs(auto.guard) : 0, all: p.all }); cue(c); if (live) { await until(at + shift + P.halfWindowMs + (TEST ? 1 : touch ? P.graceTapMs : P.graceKeyMs)); } else await until(at); // with the guard on, the blow is shown the moment it lands and settled a blink later
  if (mine !== session) return; if (!c.done) guardLand(c, u, p); cur = null; await sleep(D.flow.foeAfterMs); if (mine !== session) return; hint(''); await V.foeHome(); if (live) stat.guard += at - w0, stat.watch += now() - at; else stat.watch += now() - w0; if (mine === session) turn();
}
function guardLand(c, u, p) { c.done = true; c.hush?.(); const r = foeLand(D, s, u.uid, p, c.ms); V.foeLand(r.hits, r.verdict); const ok = landed(r.verdict || ''); if (r.verdict) { log.guards.push({ ms: c.ms, v: r.verdict, at: c.times[0] }); stat.guards[ok ? 0 : 1]++; if (ok) seen(5); } if (ok) A.play('guard', r.verdict === 'perfect' ? 0.9 : 0.55); A.play(ok ? 'block' : p.big ? 'armour' : 'spell', ok ? 0.5 : 0.75, { pan: -0.2 }); if (!ok) A.play('flinch', 0.5, { pan: -0.2 }); for (const h of r.hits) if (h.dead) { V.fall(h.uid); A.play('ko', 0.8); } partyUi(); }

// ---- a press
function press(t) {
  if (phase === 'calib') return calibPress(t); const c = cur; if (!c || c.done || pausedAt !== null || !['attack', 'foe'].includes(phase)) return;
  if (c.kind === 'guard') { if (c.v || !s.guard) return; const ms = t - shift - c.times[0], lead = c.late.length ? P.lateLeadMs : P.boxLeadMs; if (ms < -lead) return; c.ms = ms; c.v = judge(D, ms); if (landed(c.v)) { guardLand(c, c.u, c.p); } return; }
  const ms = Math.round((t - shift - c.times[c.k]) * 10) / 10, late = c.late.includes(c.k), lead = late ? P.lateLeadMs : P.boxLeadMs; if (t - c.last < P.bounceMs || ms < -lead || (!c.k && t - c.t0 < 420)) return; // no box yet: nothing to press
  const v = judge(D, ms); c.verdicts.push(v); log.presses.push({ ms, v, k: c.k }); if (landed(v)) hit(c, v, t); else miss(c, v, t);
}

// ---- the end of a fight, the rewards, the run
function result() { const names = { quick: 0, heavy: 1, special: 2 }; const rows = D.order.map((h) => { const x = stat.used[h] || {}; return `<tr><td><b>${H(h).name}</b></td>${Object.entries(x).sort((a, b) => (names[a[0]] ?? 5) - (names[b[0]] ?? 5)).map(([id, [n, f]]) => `<td>${(H(h).attacks[id] || H(h).extra[id] || H(h).finisher).name} ${f}/${n}</td>`).join('')}</tr>`; }).join(''); const m = Math.floor((now() - stat.t0) / 60000), q = Math.round(((now() - stat.t0) % 60000) / 1000); return `<h2>What you used (landed in full / tried)</h2><table>${rows}</table><p>${m} min ${q} s, ${stat.turns} turns of yours.${stat.guards[0] + stat.guards[1] ? ` Guarded ${stat.guards[0]} of ${stat.guards[0] + stat.guards[1]} blows.` : ''}</p>`; }
async function over(mine) {
  phase = 'ending'; ui(); hint(''); A.song(false); const win = s.over === 'win'; const T = now() - stat.t0; log.fights.push({ mode, round, over: s.over, ms: Math.round(T), turns: stat.turns, act: Math.round(stat.act), guard: Math.round(stat.guard), think: Math.round(stat.think), watch: Math.round(stat.watch), used: stat.used, guards: stat.guards, hp: alive(s, 'hero').reduce((a, u) => a + u.hp, 0) }); A.play(win ? 'win' : 'loss', 0.8); V.pop(V.stage.W / 2, V.stage.H * 0.4, win ? 'Victory' : 'Defeat', win ? '#FFD65C' : '#FF8A8A', V.tall ? 130 : 150, 1500);
  await sleep(1500); if (mine !== session) return; phase = 'over'; ui(); const lastFight = round === D.run.length - 1;
  if (mode === 'single') card(`<h1>${win ? 'Victory' : 'Defeat'}</h1>${result()}<div class="btns"><button class="big cond" data-go="single">Fight again</button><button class="big alt cond" data-go="run">Three-fight run</button><button class="big alt cond" data-go="menu">Menu</button></div>`);
  else if (!win) card(`<h1>The run ends at fight ${round + 1}</h1>${result()}<div class="btns"><button class="big cond" data-go="run">New run</button><button class="big alt cond" data-go="menu">Menu</button></div>`);
  else if (lastFight) card(`<h1>Run complete</h1><p>All three fights won. The whole run took ${Math.round((now() - runAt) / 60000)} minutes.</p>${result()}<div class="btns"><button class="big cond" data-go="run">New run</button><button class="big alt cond" data-go="menu">Menu</button></div>`);
  else { party = carry(D, s); offer = rewards(D, party, runSeed * 10 + round); phase = 'reward'; card(`<h1>Fight ${round + 1} won</h1><p>Pick one. Health, levels and finisher marks carry over to the next fight${s.units.some((u) => u.side === 'hero' && u.hp <= 0) ? '; a fallen hero gets back up with a third of their health' : ''}.</p><div class="rw">${offer.map((w, i) => { if (w.kind === 'heal') return `<button data-w="${i}"><img src="${faces.mage}" alt=""><span class="k">Rest</span><span class="t cond">Heal the party</span><span class="w">Everyone gets back a quarter of their full health. Now: ${party.map((p) => `${H(p.id).name} ${p.hp}/${H(p.id).hp}`).join(', ')}.</span></button>`; const h = H(w.hero), a = w.kind === 'new' ? h.extra[w.id] : h.attacks[w.id]; return `<button data-w="${i}"><img src="${faces[w.hero]}" alt=""><span class="k">${w.kind === 'new' ? 'New attack' : 'Longer combo'} for ${h.name}</span><span class="t cond">${a.name}</span><span class="w">${w.kind === 'new' ? `${a.what}. ${a.at.length} presses, ${a.dmg.reduce((x, y) => x + y)} damage${a.all ? ' to each' : ''}.` : `One more press on the end: ${a.heal ? `heals ${a.plus.dmg} more each` : `${a.plus.dmg} more damage${a.all ? ' to each' : ''}`}. ${a.at.length} presses become ${a.at.length + 1}.`}</span></button>`; }).join('')}</div>`); }
}
let offer = null, runAt = 0;
const card = (html) => { $('card').innerHTML = html ? `<div class="box">${html}</div>` : ''; $('card').classList.toggle('on', !!html); $('card').scrollTop = 0; };
async function fight(m, next = false) {
  session++; const mine = session; for (const w of waits) w.res(); waits = []; cur?.hush?.(); cur?.end?.(); cur = null; mode = m; if (!next) { round = 0; party = newParty(D); runSeed = seed || 1 + Math.floor(Math.random() * 1e6); runAt = now(); if (Q.has('fight') && m === 'run') round = Math.min(2, Math.max(0, +Q.get('fight') - 1)); }
  spec = m === 'single' ? D.single : D.run[round]; card(''); s = createFight(D, spec, { party, seed: runSeed * 10 + round, guard }); stat = { t0: now(), choseAt: 0, turns: 0, act: 0, guard: 0, think: 0, watch: 0, used: {}, guards: [0, 0] }; target = null; pick = null; phase = 'intro'; V.setup(s, spec.bg, spec.at); ui(); A.song(true); V.pop(V.stage.W / 2, V.stage.H * (V.tall ? 0.13 : 0.2), m === 'single' ? 'Fight!' : `Fight ${round + 1}: ${spec.name}`, '#fff', V.tall ? 84 : 90, 1000); if (m === 'run') D.run.forEach((r) => V.backdrop(r.bg).catch(() => {}));
  await sleep(1100); if (mine === session) turn();
}
function menu() { session++; for (const w of waits) w.res(); waits = []; cur?.hush?.(); cur?.end?.(); cur = null; s = null; phase = 'menu'; A.song(false); hint(''); $('order').innerHTML = $('party').innerHTML = ''; $('cmd').classList.remove('on'); V.select(null); V.wide(); toolsUi();
  card(`<h1>Timed-press party</h1><p>Choose an attack, aim it, and start it when you are ready. Then ${touch ? 'tap anywhere' : 'press Space'} each time the closing box meets the white one. A miss ends the attack but keeps the damage. Each attack is always the same, so you can learn it. Perfect presses hit harder. Attacks landed in full fill a hero\u2019s finisher.</p><div class="btns"><button class="big cond" data-go="single">One fight</button><button class="big cond" data-go="run">Three-fight run</button></div><h2>Options</h2><div class="btns"><button class="small" data-go="guard">${guard ? 'Guard is on: press as a blow lands' : 'Guard is off: blows hit a little softer'}</button><button class="small" data-go="sound">Sound: ${A.muted ? 'off' : 'on'}</button><button class="small" data-go="music">Music: ${A.musicOn ? 'on' : 'off'}</button></div><h2>Timing</h2><p>If presses you are sure about read Late or Early, shift the timing. Screens and wireless speakers add a delay.</p><label>Shift <input type="range" id="shift" min="-${D.calib.maxMs}" max="${D.calib.maxMs}" step="5" value="${shift}"> <b id="shiftV">${shift} ms</b></label> <button class="small" data-go="calib">Set it for me (12 presses)</button><p style="margin-top:14px"><a href="./strike.html" style="color:#B4BBDD">The earlier music version</a></p>`); }
const paused = () => pausedAt !== null; function pause(v) { if (TEST) return; if (v && pausedAt === null) { pausedAt = performance.now(); A.pause(); } else if (!v && pausedAt !== null) { pausedFor += performance.now() - pausedAt; pausedAt = null; A.resume(); } }
function pauseCard() { if (!s || ['over', 'reward', 'menu', 'calib', 'ending'].includes(phase)) { if (phase !== 'menu') menu(); return; } pause(true); card(`<h1>Paused</h1><div class="btns"><button class="big cond" data-go="resume">Go on</button><button class="big alt cond" data-go="again">Start over</button><button class="big alt cond" data-go="menu">Menu and timing</button><button class="small" data-go="psound">Sound: ${A.muted ? 'off' : 'on'}</button><button class="small" data-go="pmusic">Music: ${A.musicOn ? 'on' : 'off'}</button></div>`); }

// ---- the timing check: press along with a steady closing box; the middle of your presses becomes the shift
let cal = null;
function calib() { phase = 'calib'; cal = { t0: now() + 1200, n: 12, got: [] }; card(`<h1>Timing check</h1><p>${touch ? 'Tap' : 'Press Space'} each time the box closes. The first two do not count.</p><canvas id="calC" width="300" height="300" style="width:300px;height:300px;display:block;margin:auto"></canvas><p id="calT" style="text-align:center">Get ready</p><div class="btns"><button class="small" data-go="menu">Cancel</button></div>`); }
function calibPress(t) { const k = Math.round((t - cal.t0) / D.calib.gapMs), ms = t - cal.t0 - k * D.calib.gapMs; if (k >= 2 && k < cal.n && Math.abs(ms) < 350) cal.got[k] = ms; const e = $('calT'); if (e && k >= 0) e.textContent = `${Math.max(0, cal.n - 1 - k)} to go`; }
function calibFrame(t) { const c = $('calC'); if (!c) return; const g = c.getContext('2d'), u = (t - cal.t0) / D.calib.gapMs, k = Math.ceil(u), left = (k - u) * D.calib.gapMs, f = Math.min(1, left / P.boxLeadMs); g.clearRect(0, 0, 300, 300); g.lineWidth = 5; g.strokeStyle = '#fff'; g.strokeRect(100, 100, 100, 100); if (left < P.boxLeadMs && k < cal.n) { const z = 100 * (1 + 1.9 * f); g.save(); g.translate(150, 150); g.rotate(0.5 * f); g.lineWidth = 7; g.strokeStyle = '#FFD65C'; g.strokeRect(-z / 2, -z / 2, z, z); g.restore(); }
  if (u > cal.n - 0.4) { const e = cal.got.filter((x) => x !== undefined).sort((a, b) => a - b); if (e.length >= 5) { shift = Math.round(Math.max(-D.calib.maxMs, Math.min(D.calib.maxMs, e[e.length >> 1])) / 5) * 5; store(D.calib.key, shift); phase = 'menu'; card(`<h1>Timing set</h1><p>Your presses land about ${Math.abs(shift)} ms ${shift < 0 ? 'before' : 'after'} the box closes. The judging now allows for that.</p><div class="btns"><button class="big cond" data-go="menu">Done</button></div>`); } else { phase = 'menu'; card('<h1>Not enough presses</h1><p>Nothing was changed.</p><div class="btns"><button class="big cond" data-go="calib">Try again</button><button class="big alt cond" data-go="menu">Menu</button></div>'); } } }

// ---- controls
const GO = { single: () => fight('single'), run: () => fight('run'), menu: () => { pause(false); menu(); }, resume: () => { card(''); pause(false); }, again: () => { pause(false); fight(mode); }, guard: () => { setGuard(!guard); menu(); }, sound: () => { A.setMuted(!A.muted); menu(); }, music: () => { A.setMusic(!A.musicOn); menu(); }, psound: () => { A.setMuted(!A.muted); pauseCard(); }, pmusic: () => { A.setMusic(!A.musicOn); pauseCard(); }, calib };
const setGuard = (v) => { guard = v; store('party-guard', v ? 'on' : 'off'); toolsUi(); };
$('card').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || b.disabled) return; A.unlock(); if (b.dataset.w) { party = take(D, party, offer[+b.dataset.w]); log.reward = offer[+b.dataset.w]; round++; A.play('level', 0.7); fight('run', true); } else GO[b.dataset.go]?.(); });
$('card').addEventListener('input', (e) => { if (e.target.id === 'shift') { shift = +e.target.value; $('shiftV').textContent = shift + ' ms'; store(D.calib.key, shift); } });
$('cmd').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.t) pickFoe(b.dataset.t); else if ('back' in b.dataset) back(); else choose(b.dataset.a); });
$('cmd').addEventListener('pointerover', (e) => { const b = e.target.closest('[data-t]'); if (b && !touch && b.dataset.t !== 'all') aimAt(b.dataset.t); });
addEventListener('pointermove', (e) => { if (touch || phase !== 'choose' || !who || !single(attackOf(D, actor(s), pick)) || e.target.id !== 'field') return; const f = V.hitFoe(e.clientX, e.clientY); if (f) aimAt(f); });
$('guardB').onclick = () => { setGuard(!guard); $('guardB').blur(); if (phase === 'menu') menu(); }; $('menuB').onclick = () => { $('menuB').blur(); pauseCard(); };
const stamp = (e) => { if (TEST) return now(); const t = e.timeStamp; return (Math.abs(performance.now() - t) < 250 ? t : performance.now()) - pausedFor; };
addEventListener('keydown', (e) => {
  if (e.code === 'Space') { if (e.target.closest?.('#card') && phase !== 'calib') return; e.preventDefault(); if (e.repeat) return; if (phase === 'choose') start(); else press(stamp(e)); return; }
  if (e.repeat || phase !== 'choose') { if (e.code === 'Escape' && s) (paused() ? GO.resume : pauseCard)(); return; }
  const n = /^(?:Digit|Numpad)([1-6])$/.exec(e.code); if (n && who) { const f = foes()[n[1] - 1]; if (f && single(attackOf(D, actor(s), pick))) pickFoe(f.uid); } else if (n) choose(optionsOf(D, actor(s))[n[1] - 1]); else if (['ArrowRight', 'ArrowDown', 'Tab'].includes(e.code)) { e.preventDefault(); cycle(1); } else if (['ArrowLeft', 'ArrowUp'].includes(e.code)) { e.preventDefault(); cycle(-1); } else if (['Escape', 'Backspace'].includes(e.code)) (who ? back : pauseCard)();
});
addEventListener('keyup', (e) => { if (e.code === 'Space' && !e.target.closest?.('#card')) e.preventDefault(); });
addEventListener('pointerdown', (e) => { if (e.target.closest?.('button,a,input') || (phase !== 'calib' && e.target.closest?.('#card'))) return; if (phase === 'choose') { const f = V.hitFoe(e.clientX, e.clientY); if (f && who) pickFoe(f); else if (who && !single(attackOf(D, actor(s), pick)) && f) pickFoe('all'); } else press(stamp(e)); });
addEventListener('contextmenu', (e) => { if (touch) e.preventDefault(); });
document.addEventListener('visibilitychange', () => { if (TEST || !s || phase === 'menu') return; if (document.hidden) { if (['choose', 'attack', 'foe', 'intro'].includes(phase) && !paused()) pauseCard(); } });

// ---- one step
let frames = 0, slow = 0, worst = 0, calmAt = 0, lastStep = 0;
function step(dt, draw = true) {
  const t = now(); if (!TEST && t - lastStep > 40) calmAt = t + 2 * P.graceTapMs; lastStep = t; if (phase === 'calib') calibFrame(t);
  if (auto && cur && !cur.done && cur.aim !== null && t >= cur.times[Math.min(cur.k, cur.times.length - 1)] + cur.aim + shift) { if (cur.kind === 'guard') cur.aim = null; press(t); }
  const c = cur; if (phase === 'attack' && c?.kind === 'attack' && !c.done && t >= calmAt && t > c.times[c.k] + shift + P.halfWindowMs + (TEST ? 0 : touch ? P.graceTapMs : P.graceKeyMs)) { c.verdicts.push('missed'); log.presses.push({ ms: null, v: 'missed', k: c.k }); miss(c, 'missed', t); }
  for (const w of [...waits]) if (t >= w.t) { waits.splice(waits.indexOf(w), 1); w.res(); } V.frame(dt, TEST ? 0 : frameMs, draw);
}
let lastT = 0; function loop(ts) { requestAnimationFrame(loop); const dt = Math.min(100, ts - lastT); lastT = ts; if (paused()) return; frames++; if (dt > 50) slow++; worst = Math.max(worst, dt); if (dt > 3 && dt < 40) frameMs += (dt - frameMs) * 0.05; step(dt); }

V.layout(); toolsUi(); card('<h1>Timed-press party</h1><p id="ld">Loading</p>'); let got = 0; const all = V.loadCount() + (TEST ? 0 : A.count), tick = () => { got++; const e = $('ld'); if (e) e.textContent = `Loading ${Math.round((100 * got) / all)}%`; };
Promise.all([V.load(tick), A.load(tick)]).then(() => {
  for (const h of D.order) faces[h] = V.face(h); for (const f of Object.keys(D.foes)) faces['f:' + f] = V.face(f, true); V.setup(createFight(D, D.single), D.single.bg); loadedMs = Math.round(performance.now()); menu(); A.loadRest().catch((e) => console.error(e.message)); if (!TEST) requestAnimationFrame(loop); else step(0); if (Q.has('go')) fight(Q.get('go') === 'run' ? 'run' : 'single');
}).catch((e) => { console.error(e.message || e); card('<h1>Loading failed</h1><p>Check the connection, then try again.</p><div class="btns"><button class="big cond" onclick="location.reload()">Try again</button></div>'); });
if (Q.has('debug')) { const d = document.createElement('div'); d.id = 'dbg'; document.body.append(d); let n = 0; setInterval(() => { d.textContent = `${frames - n} fps  slow ${slow}  worst ${worst.toFixed(0)} ms\nsound delay ${A.lagMs.toFixed(0)} ms  shift ${shift}\npresses ${log.presses.slice(-6).map((p) => (p.ms === null ? '-' : Math.round(p.ms))).join(' ')}`; n = frames; worst = 0; }, 1000); }

window.__game = {
  async advance(ms, dt = 1000 / 60) { let left = ms; while (left > 1e-6) { const d = Math.min(dt, left); virtual += d; left -= d; step(d, left <= 1e-6); for (let i = 0; i < 14; i++) await null; } },
  state: () => ({ loaded: !!loadedMs, loadedMs, phase, mode, round, now: now(), shift, guard, pick, who, target, frames, slow, over: s?.over, order: s && !s.over ? orderOf(D, s) : [], actor: s && !s.over ? actor(s)?.uid : null, units: s?.units.map((u) => ({ uid: u.uid, id: u.id, side: u.side, hp: u.hp, max: u.max, marks: u.marks, lands: u.lands, known: u.known, plus: u.plus, plan: u.plan, stun: u.stun })), cur: cur && { kind: cur.kind, id: cur.id, times: cur.times, late: cur.late, k: cur.k, done: cur.done, pressed: !!cur.v, hero: cur.u.id }, shown: s ? Object.fromEntries(Object.values(V.units).map((u) => [u.uid, u.hp])) : null, }),
  best: (skill) => sensible(D, s, actor(s), skill),
  log, spot: (id) => V.spot(id), audio: A, data: D, stat: () => stat,
};
