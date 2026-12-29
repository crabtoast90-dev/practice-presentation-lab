// Rhythm fight page: reads the presses, asks the rules what they did, and tells the sound and the picture. The song never waits for anyone.
// Hooks: ?test (silent; the clock moves only on window.__game.advance(ms)), ?layout=split|under, ?stats=even|over, ?level=easy|medium|hard, ?auto=0.9 (a made-up player hits that share), ?seed=N, ?fight=one|two|three|four, ?party=striker,marksman,guardian,spark or ?party=none (no jobs, as first scored), ?debug (fps)
import { FIGHTS, LOOK, cast } from './data.js';
import CHART1 from './chart.json';
import CHART2 from './chart2.json';
import CHART3 from './chart3.json';
import CHART4 from './chart4.json';
import { barsLeft, createFight, makeNotes, judge, note, stray, drop, resting, buildAcc, meter, tierOf, accuracy, player, rng } from './sim.js';
import { createAudio } from './audio.js';
import { createView } from './view.js';
import { portrait } from './units.js';
const $ = (id) => document.getElementById(id), Q = new URLSearchParams(location.search), TEST = Q.has('test'), pick = (x, ok, d) => (ok.includes(x) ? x : d);
const CHARTS = { one: CHART1, two: CHART2, three: CHART3, four: CHART4 }, JOBS = FIGHTS.one.jobs, JOB_IDS = ['striker', 'marksman', 'guardian', 'spark'], store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { /* private window */ } return null; };
const readParty = (s) => { if (s === 'none') return null; const p = (s || '').split(','); return p.length === 4 && p.every((j) => JOB_IDS.includes(j)) ? p : undefined; };
let fid = pick(Q.get('fight'), Object.keys(FIGHTS), pick(TEST ? null : store('rhythm-fight'), Object.keys(FIGHTS), 'one')), jobs = readParty(Q.get('party')) ?? (Q.get('party') === 'none' ? null : (TEST ? undefined : readParty(store('rhythm-party'))) ?? (!TEST && store('rhythm-party') === 'none' ? null : [...JOBS.list]));
let D = cast(FIGHTS[fid], jobs), lastJobs = jobs || [...JOBS.list];
let vt = 0; const now = () => (TEST ? vt : performance.now());
const A = createAudio(D, { silent: TEST, clock: now }), V = createView(D, $('cv')), IDS = D.levels.map((l) => l.id); let dropT;
const times = () => { dropT = D.song.stages.map((s) => (s.drop - D.song.fromBar) * D.barMs); }; times();
let level = pick(Q.get('level'), IDS, 'medium'), notes = makeNotes(CHARTS[fid], IDS.indexOf(level)), layout = pick(Q.get('layout'), ['split', 'under'], 'under'), stats = pick(Q.get('stats'), ['even', 'over'], 'even'), phase = 'load', f = createFight(D, notes, stats, jobs), res = [], at = [0, 0, 0, 0], lanes, events = [], stage = 0, told = -1, queue = new Set(), soaked = 0, bossAt = null, blows = 0, lifted = 0, overAt = null, T0 = -D.song.lead, offset = 0, touch = false, bot = null, loadedMs = 0, fps = 60, longest = 0, late = [];
try { offset = Math.max(-D.calib.maxMs, Math.min(D.calib.maxMs, +localStorage.getItem(D.calib.key) || 0)); } catch { /* private window: check the timing each visit */ }
const byLane = () => [0, 1, 2, 3].map((l) => notes.filter((q) => q.lane === l)); lanes = byLane();
const T = (ms = now()) => (A.t0 === null || phase === 'gate' || phase === 'load' || phase === 'calib' ? T0 : phase === 'paused' ? T0 : A.heardT(ms) - offset);

// ---- a fight
function begin() { free = -1e9; soaked = 0;
  f = createFight(D, notes, stats, jobs); res = []; at = [0, 0, 0, 0]; events = []; stage = 0; told = -1; queue.clear(); soaked = 0; bossAt = null; blows = 0; lifted = 0; overAt = null; V.reset(); V.combo(0); $('panel').hidden = true; late = []; setTimeout(busy);
  bot = Q.has('auto') ? robot(+Q.get('auto') || 0.9, +(Q.get('seed') || 1)) : null; phase = 'play'; T0 = -D.song.lead; A.start(T0); for (let b = 4; b > 0; b--) A.click(A.t0 - (b * D.beatMs) / 1000, b === 4);
}
function settle(q, v, t, stamp = null) { // one note is decided
  res[q.id] = { v, t }; at[q.lane] = lanes[q.lane].indexOf(q) + 1; const did = note(D, f, q, v); events.push(['note', q.id, v]);
  if (v === 'miss') { V.missed(q.lane, t, stamp !== null, did); queue.add(q.lane); if (did.soak > 0) soaked += did.soak; V.owe(did.hurt); } else { V.hit(q, v, t, did); A.hit(q.lane, v, q, t, stamp, did); } V.combo(f.streak); lost(t);
}
function lost(t) { if (f.over === 'fell' && overAt === null) { overAt = t; phase = 'over'; V.fall(t); A.muffle(); A.play('ko', { gain: 0.8 }); A.play('loss', { gain: 0.6, at: A.now() + 0.5 }); } }
function settleMisses(t) { for (;;) { let q = null; for (let l = 0; l < 4; l++) { const c = lanes[l][at[l]]; if (c && c.t + D.press.goodMs < t && (!q || c.t < q.t)) q = c; } if (!q || f.over) return; if (q.stage > stage) return; settle(q, 'miss', t); } }
function pressLane(l, t, stamp) {
  if (phase !== 'play') return; settleMisses(t); if (phase !== 'play') return; V.press(l, t); const q = lanes[l][at[l]], v = q && judge(D, t - q.t);
  if (v) { settle(q, v === 'early' ? 'miss' : v, t, stamp); if (v !== 'early') late.push(t - q.t); } else if (!resting(D, t) && t >= free) { stray(D, f); events.push(['stray', l]); V.stray(l, t); V.combo(0); A.play('punch', { gain: D.sound.punch * 0.35, stamp }); lost(t); } else A.play('punch', { gain: D.sound.punch * 0.35, stamp });
}
const shown = (f, s) => V.plus() ? Math.round(f.stages[s].damage * 10) : Math.round((f.stages[s].damage / f.n[s]) * D.view.showDamage); // the blow's own strength, not swollen by how many notes the stage had
function step(t) {
  if (phase === 'calib' && cal && !cal.done && A.now() > cal.start + ((D.calib.listen + D.calib.taps) * D.calib.beatMs + 700) / 1000) finishCal();
  if (phase !== 'play' && phase !== 'over') return; if (bot) while (bot.length && bot[0].t <= t && phase === 'play') { const b = bot.shift(); pressLane(b.lane, b.t, null); }
  if (phase === 'play') settleMisses(t);
  // the payoff: its size is known once the build's last note is settled, and it lands on the drop
  if (phase === 'play' && stage < dropT.length && told < stage && t >= dropT[stage] - D.view.payIn) { told = stage; const st = f.stages[stage], tier = tierOf(D, meter(st)), leader = st.lanes.indexOf(Math.max(...st.lanes)); V.payoff({ stage, tier, leader, T: dropT[stage], win: false, damage: 0, acc: meter(st), spark: !!jobs && tierOf(D, buildAcc(st)) < tier }); if (tier) A.play('cast', { gain: 0.35 + 0.2 * tier }); queue.clear(); soaked = 0; bossAt = null; }
  if (phase === 'play' && stage < dropT.length && t >= dropT[stage]) {
    const from = barsLeft(f), r = drop(D, f, stage), p = V.busy; events.push(['drop', stage]); Object.assign(p, { win: r.win, damage: shown(f, stage), from }); V.land(t); blows = 0; stage++;
    A.land(r.tier, A.t0 + dropT[stage - 1] / 1000); A.play('slam', { gain: D.sound.slam[r.tier] }); if (D.sound.crash[r.tier]) A.play('crash', { gain: D.sound.crash[r.tier] }); if (r.tier) { A.play('sword0', { gain: 0.5 }); A.play('spell0', { gain: 0.45 }); } else A.play(D.party[p.leader].kind === 'sword' ? 'sword1' : 'spell1', { gain: 0.45 }); if (r.win) A.play('ko', { gain: 0.7, at: A.now() + (r.tier === 2 || V.plus() ? V.fallAt(p) / 1000 : 0.25) }); if (f.over) { overAt = dropT[stage - 1]; phase = 'over'; }
  }
  const p = V.busy; if (p && t >= p.T) while (blows < V.blowsOf(p).length && t >= p.T + V.blowsOf(p)[blows][0]) { V.blow(blows, t); A.play(blows === 3 ? 'slam' : 'punch', { gain: blows === 3 ? 0.7 : 0.7 }); A.play(blows % 2 ? 'spell1' : 'sword1', { gain: 0.35 }); blows++; }
  if (phase === 'play' && lifted < (D.song.lifts || []).length && t >= (D.song.lifts[lifted] - D.song.fromBar) * D.barMs) { lifted++; if (t - (D.song.lifts[lifted - 1] - D.song.fromBar) * D.barMs < 200) { V.lift(t); A.play('crash', { gain: 0.4 }); if (D.boss.shot) A.play(D.boss.shot.sound, { gain: 0.6 }); } }
  if (phase === 'play' && p && p.tier === 0 && V.plus() && barsLeft(f).left === p.from?.left && !p.shrugged && t >= p.T + 3 * D.beatMs) { p.shrugged = true; if (t < p.T + 3 * D.beatMs + 200) { V.shrug(t); A.play('stomp', { gain: 0.4 }); if (D.boss.shot) A.play(D.boss.shot.sound, { gain: 0.4 }); } }
  // missed notes: the boss answers on the next beat it can
  if (phase === 'play') { if (queue.size && bossAt === null) { const b = Math.ceil((t + D.view.bossWait) / D.beatMs) * D.beatMs, d = dropT.find((x) => x > t); if (b < d - 700) { bossAt = b; V.bossHits(b, [...queue], soaked > 0); if (D.boss.shot) A.play(D.boss.shot.sound, { gain: 0.5, at: A.now() + Math.max(0, b - t - 260) / 1000 }); } else { queue.clear(); soaked = 0; } } else if (bossAt !== null && t >= bossAt) { V.hurt([...queue], t, soaked); if (soaked > 0) A.play('block', { gain: D.sound.block }); soaked = 0; A.play('stomp', { gain: D.boss.shot ? 0.25 : 0.5 }); A.play('hurt' + (events.length % 2), { gain: 0.3 }); queue.clear(); bossAt = null; } }
  if (phase === 'over' && t >= overAt + (f.over === 'fell' ? 2400 : V.busy?.win && V.busy.tier === 2 ? D.view.bigWinMs : D.view.resultMs)) results();
}
function robot(skill, seed) { const r = rng(seed), out = []; player(notes, skill, r).forEach((v, i) => { const q = notes[i], s = r() < 0.5 ? -1 : 1; if (v === 'perfect') out.push({ t: q.t + s * r() * 30, lane: q.lane }); else if (v === 'good') out.push({ t: q.t + s * (55 + r() * 40), lane: q.lane }); else if (v === 'slip') out.push({ t: q.t, lane: (q.lane + 1) % 4 }); }); return out.sort((a, b) => a.t - b.t); }

// ---- the cards
const card = (html) => { $('card').innerHTML = html; $('panel').hidden = false; $('panel').scrollTop = 0; }, on = (id, fn) => { $(id).onclick = fn; };
const bpm = (F) => Math.round(60000 / F.beatMs), NUM = ['', 'one', 'two', 'three', 'four', 'five', 'six'], cap = (s) => s[0].toUpperCase() + s.slice(1);
function gate() { // before the first fight, and whenever the player wants another fight or party
  const was = phase === 'gate' ? $('panel').scrollTop : 0;
  phase = 'gate'; A.stop(); T0 = -D.song.lead; f = createFight(D, notes, stats, jobs); res = []; V.reset(); $('panel').hidden = false;
  card(`<h1>Rhythm fight</h1><p>Each hero has a lane. Hit its notes on the beat and that hero attacks. ${touch ? 'Tap the lanes.' : 'Use the letters or the arrows, one hand or both.'} Play a build cleanly and the drop after it hits harder. Miss, and the boss hits back.</p>
<h2>Fight</h2><div class="fights" id="pickFight">${Object.values(FIGHTS).map((F) => `<button data-v="${F.id}" aria-pressed="${F.id === fid}"><canvas data-boss="${F.id}" width="150" height="104"></canvas><span><b>${F.name}: ${F.boss.name}</b><small>${F.title}<i>. ${bpm(F)} beats a minute, ${NUM[F.song.stages.length]} drops</i></small>${bestLine(F.id)}</span></button>`).join('')}</div>${jobs ? `<p class="tip">${D.boss.name}: ${D.boss.tip}</p>` : ''}
<h2>Party <button class="flat" id="classic" aria-pressed="${!jobs}">${jobs ? 'Play without jobs' : 'Use jobs'}</button></h2>${jobs ? `<div class="party" id="pickParty">${jobs.map((j, l) => `<div class="hero" style="--c:${LOOK[j].color}"><canvas data-hero="${j}" width="150" height="150"></canvas><div class="key">${touch ? '' : `<kbd>${D.keyNames[l]}</kbd>`}<kbd>${'←↓↑→'[l]}</kbd></div><div class="jobs" role="group" aria-label="Lane ${l + 1}">${JOB_IDS.map((k) => `<button data-l="${l}" data-j="${k}" style="--c:${LOOK[k].color}" aria-pressed="${k === j}">${JOBS[k].name}</button>`).join('')}</div></div>`).join('')}</div>
<ul class="what">${JOB_IDS.map((k) => `<li class="${jobs.includes(k) ? '' : 'off'}" style="--c:${LOOK[k].color}"><b>${JOBS[k].name}</b> ${JOBS[k].does}</li>`).join('')}</ul>` : '<p>Four heroes who all do the same thing, as in the first test.</p>'}
<div class="row stick"><button class="go" id="skip">Fight</button><button id="first">${offset ? `Check timing again (saved: ${Math.round(offset)} ms)` : 'Timing check first (15 seconds)'}</button></div>`);
  on('first', () => unlock(() => calibrate(true))); on('skip', () => unlock(begin)); on('classic', () => setParty(jobs ? null : lastJobs));
  $('pickFight').onclick = (e) => { const b = e.target.closest('button'); if (b && b.dataset.v !== fid) setFight(b.dataset.v); }; if (jobs) $('pickParty').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; const p = [...jobs]; p[+b.dataset.l] = b.dataset.j; setParty(p); };
  $('panel').scrollTop = was; portraits(); busy(); hudRoom();
}
async function portraits() { for (const c of document.querySelectorAll('#card canvas')) portrait(c, c.dataset.boss ? FIGHTS[c.dataset.boss] : cast(FIGHTS.one, [c.dataset.hero, 'spark', 'spark', 'spark']), !!c.dataset.boss).catch(() => {}); }
let dressing = 0, free = -1e9; // free: after a pause, presses in the four beats already played cost nothing
async function change(refocus) { // another fight or party: new rules, new figures, and the song if it is not here yet
  const mine = ++dressing; D = cast(FIGHTS[fid], jobs); times(); notes = makeNotes(CHARTS[fid], IDS.indexOf(level)); lanes = byLane(); A.stop(); A.use(D); f = createFight(D, notes, stats, jobs); try { await V.use(D); } catch (e) { if (mine !== dressing) return; console.warn(e.message); card('<h1>Could not load</h1><p class="err">This fight\'s pictures did not arrive. Check the connection.</p><div class="row"><button class="go" id="rl">Try again</button><button id="party">Change fight or party</button></div>'); on('rl', () => { changing = change(); }); on('party', gate); return false; } if (mine !== dressing) return; V.fit(layout); gate(); refocus && document.querySelector(refocus)?.focus({ preventScroll: true });
}
const taste = async (v) => { if (TEST) return; await A.unlock(); await Promise.resolve(); try { await A.load(); } catch { return; } await changing; if (fid === v && phase === 'gate') A.preview(); }; // hear the song of the fight just picked
const setFight = (v) => { fid = v; if (!TEST) store('rhythm-fight', v); taste(v); return (changing = change(`#pickFight [data-v=${v}]`)); }, setParty = (p) => { const l = document.activeElement?.dataset?.l, j = document.activeElement?.dataset?.j; jobs = p; if (p) lastJobs = p; if (!TEST) store('rhythm-party', p ? p.join(',') : 'none'); return (changing = change(l ? `#pickParty [data-l="${l}"][data-j=${j}]` : '#classic')); };
async function ready() { if (A.has(fid)) return true; const id = fid; card('<h1>Loading the song</h1>'); try { await A.load(); } catch (e) { console.error(e.message); card(`<h1>Could not load</h1><p class="err">${e.message}</p><div class="row"><button class="go" id="rl">Try again</button><button id="party">Change fight or party</button></div>`); on('rl', () => unlock(begin)); on('party', gate); return false; } return id === fid; }
let changing = null; // a fight or party still being put on
async function unlock(then) { await A.unlock(); if ((await changing) === false) { changing = change(); return; } if (!(await ready())) return; if (!TEST) for (let i = 0; i < 60 && !A.ready; i++) { A.sync(); await new Promise((r) => setTimeout(r, 25)); } then(); if (document.hidden && !TEST) pause(); }
let cal = null;
function calibrate() {
  A.stop(); phase = 'calib'; const C = D.calib, start = A.now() + 0.6; cal = { start, taps: [] }; for (let i = 0; i < C.listen + C.taps + 1; i++) A.click(start + (i * C.beatMs) / 1000, i % 4 === 0);
  card(`<h1>Timing check</h1><p>Listen to four clicks, then ${touch ? 'tap' : 'press any key'} on every click after that. Go by ear.</p><div class="pad" id="pad">Listen</div><div class="dots">${'<i></i>'.repeat(C.taps)}</div><div class="row"><button id="quit">Skip</button></div>`); on('quit', () => { cal = null; endCal(); });
  $('pad').onpointerdown = (e) => { e.preventDefault(); tapCal(stampOf(e)); };
}
const endCal = () => begin();
function tapCal(stamp) {
  if (!cal || cal.done) return; const C = D.calib, x = (A.toAudio(stamp) - cal.start) * 1000, i = Math.round(x / C.beatMs); if (i < C.listen - 1 || cal.taps.some((q) => q.i === i)) return; cal.taps.push({ i, e: x - i * C.beatMs }); document.querySelectorAll('.dots i').forEach((d, k) => d.classList.toggle('on', k < cal.taps.length)); $('pad').textContent = 'Keep going'; if (cal.taps.length >= C.taps) finishCal();
}
function finishCal() {
  const C = D.calib, e = cal.taps.map((q) => q.e).sort((a, b) => a - b); cal.done = true; if (e.length < 6) { card('<h1>Timing check</h1><p>I did not get enough presses to measure. Nothing changed.</p><div class="row"><button class="go" id="re">Try again</button><button id="ok">Fight anyway</button></div>'); on('re', calibrate); on('ok', endCal); return; }
  const mid = e.slice(2, -2), m = mid.reduce((a, b) => a + b, 0) / mid.length, wide = mid.at(-1) - mid[0]; offset = Math.max(-C.maxMs, Math.min(C.maxMs, Math.round(m))); try { localStorage.setItem(C.key, offset); } catch { /* not saved */ }
  card(`<h1>Timing set</h1><p>Your presses land ${Math.abs(offset)} ms ${offset < 0 ? 'before' : 'after'} the beat. The notes and the judging now allow for that.</p>${wide > 110 ? '<p>Your presses were spread out, so another try may help.</p>' : ''}<div class="row"><button class="go" id="ok">Fight</button><button id="re">Check again</button></div>`); on('ok', endCal); on('re', calibrate);
}
function jobLines() { // what each hero did, in one line each
  if (!jobs) return ''; const all = f.dealt.reduce((a, b) => a + b, 0) || 1, blows = f.soaked + (f.partyMax - f.party), n = (l) => notes.filter((q) => q.lane === l && res[q.id]).length;
  return `<ul class="what">${jobs.map((j, l) => { const hits = notes.filter((q) => q.lane === l && res[q.id] && res[q.id].v !== 'miss'), crits = hits.filter((q) => res[q.id].v === 'perfect').length; let run = 0, top = 0; for (const q of notes) if (q.lane === l && res[q.id]) { run = res[q.id].v === 'miss' ? 0 : run + 1; top = Math.max(top, run); }
    const did = j === 'striker' ? `longest streak ${top}` : j === 'marksman' ? `${crits} critical hit${crits === 1 ? '' : 's'}` : j === 'guardian' ? `soaked ${Math.round((100 * f.soaked) / Math.max(1e-9, blows))}% of the boss's blows${jobs.filter((x) => x === 'guardian').length > 1 ? ' (with the other shield)' : ''}` : `filled ${Math.round((100 * hits.length * JOBS.spark.charge * D.stats[stats].mag * f.weight) / D.song.stages.length)}% of each build meter`;
    return `<li style="--c:${LOOK[j].color}"><b>${JOBS[j].name}</b> hit ${hits.length} of ${n(l)}, ${did}, ${Math.round((100 * f.dealt[l]) / all)}% of the hit damage</li>`; }).join('')}</ul>`;
}
const bests = () => { try { return JSON.parse(store('rhythm-best') || '{}'); } catch { return {}; } };
function keepBest() { // the best win per fight and level, shown on the fight's button
  if (TEST || Q.has('auto') || f.over !== 'win') return false; const b = bests(), k = `${fid} ${level}`, a = Math.round(accuracy(f) * 100); if ((b[k] || 0) >= a) return false; b[k] = a; store('rhythm-best', JSON.stringify(b)); return true;
}
const bestLine = (id) => { const b = bests()[`${id} ${level}`]; return b ? `<em>Won on ${level}, best ${b}%</em>` : ''; };
function results() {
  const fresh = keepBest(); phase = 'done'; if (f.over === 'fell') A.fade(); const win = f.over === 'win', why = win ? `The last drop finished ${D.boss.name}.` : f.over === 'fell' ? 'The party fell. Too many missed notes.' : `The song ended with ${D.boss.name} still standing.`, pc = (x) => Math.round(x * 100) + '%', last = f.stages.length - 1;
  card(`<h1 class="${win ? 'win' : 'loss'}">${win ? 'Victory' : 'Defeat'}</h1><p>${why} You hit ${pc(accuracy(f))} of the notes. Longest run, all lanes together: ${f.best}.${fresh ? ' Your best yet on this fight and difficulty.' : ''}</p><table><tr><th>Build</th><th>Build notes hit</th><th>Payoff at the drop</th><th>Damage</th></tr>${f.stages.map((s, i) => `<tr><td>${i === last ? 'Final' : i + 1}</td><td>${s.tier === null ? '-' : pc(buildAcc(s))}</td><td class="${s.tier === null ? '' : D.rules.tiers[s.tier].id}">${s.tier === null ? 'Not reached' : D.rules.tiers[s.tier].name}</td><td>${s.tier === null ? '-' : shown(f, i)}</td></tr>`).join('')}</table>${jobLines()}<p class="end">${D.name}, ${D.levels[IDS.indexOf(level)].name.toLowerCase()}, ${D.stats[stats].name.toLowerCase()}${jobs ? '' : ', no jobs'}.</p><div class="row"><button class="go" id="re">Fight again</button><button id="party">Change fight or party</button></div>`);
  on('re', () => unlock(begin)); on('party', gate);
}
function pause() { if (phase !== 'play') return; T0 = T(); phase = 'paused'; A.pause(); busy(); card('<h1>Paused</h1><p>The song goes back four beats, so you can find the rhythm again.</p><div class="row"><button class="go" id="go">Carry on</button><button id="re">Restart</button><button id="party">Change fight or party</button></div>'); on('party', gate); on('go', () => unlock(() => { const last = stage ? dropT[stage - 1] : -1e9, to = Math.max(T0 - 4 * D.beatMs, last); V.calm(to); told = stage - 1; blows = V.busy ? V.blowsOf(V.busy).filter(([ms]) => V.busy.T + ms < to).length : 0; soaked = 0; free = T0; $('panel').hidden = true; phase = 'play'; bossAt = null; queue.clear(); A.start(to); })); on('re', () => unlock(begin)); }

// ---- input
const stampOf = (e) => (TEST ? vt : e.timeStamp > 0 && Math.abs(performance.now() - e.timeStamp) < 1000 ? e.timeStamp : performance.now());
const laneOf = (code) => D.keys.findIndex((k) => k.includes(code));
addEventListener('keydown', (e) => {
  const l = laneOf(e.code); if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) { if (e.repeat && l >= 0) e.preventDefault(); return; } if (phase === 'calib' && cal && !cal.done && e.code !== 'Escape' && e.code !== 'Tab') { e.preventDefault(); return tapCal(stampOf(e)); }
  if (e.code === 'Escape' && phase === 'calib') return $('quit')?.click(); if (e.code === 'Escape') return phase === 'paused' ? $('go')?.click() : pause(); if (l < 0) return; e.preventDefault(); V.held(l, true); pressLane(l, T(stampOf(e)), stampOf(e));
});
addEventListener('keyup', (e) => { const l = laneOf(e.code); if (l >= 0) V.held(l, false); }); addEventListener('blur', () => { for (let l = 0; l < 4; l++) V.held(l, false); });
const fingers = new Map(); $('cv').addEventListener('pointerdown', (e) => { e.preventDefault(); if (e.pointerType === 'touch') touch = true; const l = V.laneAt(e.clientX, e.clientY, e.pointerType === 'touch'); if (l < 0) return; fingers.set(e.pointerId, l); V.held(l, true); pressLane(l, T(stampOf(e)), stampOf(e)); });
for (const k of ['pointerup', 'pointercancel']) addEventListener(k, (e) => { const l = fingers.get(e.pointerId); if (l !== undefined) { V.held(l, false); fingers.delete(e.pointerId); } });
document.addEventListener('visibilitychange', () => { if (document.hidden && !TEST) pause(); });

// ---- switches
const show = () => { for (const [g, v] of [['gLayout', layout], ['gStats', stats], ['gLevel', level]]) for (const b of $(g).children) b.setAttribute('aria-pressed', String(b.dataset.v === v)); };
function setLayout(v) { layout = v; V.fit(v); show(); if (phase === 'done') results(); }
$('gLayout').onclick = (e) => { const b = e.target.closest('button'); if (b) { b.blur(); setLayout(b.dataset.v); } };
$('gStats').onclick = (e) => { const b = e.target.closest('button'); if (!b || b.dataset.v === stats) return; b.blur(); stats = b.dataset.v; show(); if (['play', 'over', 'paused', 'done'].includes(phase)) unlock(begin); else if (phase === 'gate') f = createFight(D, notes, stats, jobs); };
$('gLevel').onclick = (e) => { const b = e.target.closest('button'); if (!b || b.dataset.v === level) return; b.blur(); level = b.dataset.v; notes = makeNotes(CHARTS[fid], IDS.indexOf(level)); lanes = byLane(); show(); if (['play', 'over', 'paused', 'done'].includes(phase)) unlock(begin); else if (phase === 'gate') gate(); };
on('setup', () => { $('setup').blur(); if (phase !== 'load' && phase !== 'gate') { cal = null; gate(); } });
on('again', () => { $('again').blur(); if (phase !== 'load') unlock(begin); }); on('timing', () => { $('timing').blur(); if (phase !== 'load') { A.stop(); unlock(calibrate); } }); on('mute', () => { $('mute').blur(); A.setMuted(!A.muted); $('mute').textContent = A.muted ? 'Sound off' : 'Sound on'; $('mute').setAttribute('aria-pressed', String(A.muted)); });
const busy = () => { document.body.classList.toggle('choosing', phase === 'gate'); const on = phase === 'play' || phase === 'over'; if (document.body.classList.contains('playing') !== on) { document.body.classList.toggle('playing', on); hudRoom(); V.fit(); } }; on('pause', () => { $('pause').blur(); pause(); });
const hudRoom = () => document.documentElement.style.setProperty('--hud', $('hud').offsetHeight + 'px'); addEventListener('resize', () => { hudRoom(); V.fit(); });

// ---- running
let last = null; const paint = (dt) => { busy(); V.draw(T(), dt, f, notes, res, phase === 'done' ? 'over' : phase); };
function frame() { requestAnimationFrame(frame); const n = performance.now(), dt = last === null ? 16 : n - last; last = n; fps += (1000 / Math.max(1, dt) - fps) * 0.05; longest = Math.max(longest, phase === 'play' ? dt : 0); A.sync(); step(T()); paint(Math.min(60, dt)); if (dbg) dbg.textContent = fps.toFixed(0) + ' fps'; }
let dbg = null; if (Q.has('debug')) { dbg = document.createElement('div'); dbg.id = 'fps'; document.body.append(dbg); }
touch = matchMedia('(pointer: coarse)').matches; show(); hudRoom(); V.fit(layout);
Promise.all([V.load(), A.load((p) => { if (phase === 'load') $('card').innerHTML = `<h1>Loading ${Math.round(p * 100)}%</h1>`; }), document.fonts?.load('italic 800 40px "Barlow Condensed"').catch(() => {})]).then(() => { loadedMs = performance.now(); gate(); if (TEST) paint(16); else frame(); }).catch((e) => { console.error(e.message); card(`<h1>Could not load</h1><p class="err">${e.message}</p><div class="row"><button class="go" id="rl">Try again</button></div>`); on('rl', () => location.reload()); });
window.__calStart = () => performance.now() + (cal.start - A.toAudio(performance.now())) * 1000; // when the first click is heard, for the check
window.__game = {
  advance(ms) { const to = vt + ms; while (vt < to - 1e-6) { const d = Math.min(1000 / 60, to - vt); vt += d; step(T()); } paint(16); }, settleFx(n = 1) { for (let i = 0; i < n; i++) { vt += 1000 / 60; step(T()); paint(1000 / 60); } }, // settleFx draws every frame, for pictures
  begin: () => unlock(begin), setFight, setParty, get notes() { return notes; }, get events() { return events; }, get audioLog() { return A.log; }, audio: A, view: V, late: () => late.slice(),
  state: () => ({ loaded: phase !== 'load', loadedMs, phase, T: T(), layout, stats, level, fightId: fid, jobs, offset, stage, fps, longest, fight: JSON.parse(JSON.stringify(f)), over: f.over, view: V.state(), boxes: phase === 'load' ? null : V.boxes(T(), f, notes, res) }),
};
