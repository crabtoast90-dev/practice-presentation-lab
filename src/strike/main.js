// Strike test: the fight's flow. Reads presses, asks the rules (sim.js) for every verdict, tells the picture (view.js) and
// the sound (audio.js). Version A plays the band and the effects side by side. Version B ties them together with four ideas.
import { STRIKE as D } from './data.js';
import { createFight, judge, windowOf, landed, resolveCombo, enemyTurn, rulesFor, damageOf, streakMove, floorOf } from './sim.js';
import { createAudio } from './audio.js';
import { createView } from './view.js';
import { createFlow } from './flow.js';
import { createLongSong } from './flow-long.js';
import { createStraightSong } from './flow-straight.js';
import { createPolishedSong } from './flow-polish.js';
import { createPolish } from './polish.js';
import { createHud } from './hud.js';
import { planMove, tierOf } from './encore.js';
import { nextEntry, startOf, firstOf, freeAfter, nextNew, callFor } from './chart.js';
import { settle, firesOn, freeFrom } from './levels.js';
import { createLane } from './lane.js';

const Q = new URLSearchParams(location.search), TEST = Q.has('test'), $ = (id) => document.getElementById(id);
let virtual = 0, pausedAt = null, pausedFor = 0, frameMs = 1000 / 60;
const now = () => (TEST ? virtual : (pausedAt ?? performance.now()) - pausedFor);      // ms; stops while the page is hidden
const isH = () => 'HIJKL'.includes(version), fins = () => 'KL'.includes(version), reads = () => version === 'L', auto = () => version === 'J' || fins(), chart = () => D.flow2[version]; /* fins = version K: energy sets off the finishers; reads = version L: K, but the attack itself shows when to press, and there is no lane */ // I = H plus the drop streak; J = I, but the game deals the combos (chart.js)
const P = createPolish(Q, isH);                                          // version H's switches; all off in every other version
const A = createAudio(D, { silent: TEST, clock: now, P });
const V = createView(D, now, P), flow = createFlow(D, A, now), long = createLongSong(D, A, now), straight = createStraightSong(D, A, now), polished = createPolishedSong(D, A, now, P), streaky = createPolishedSong(D, A, now, P, 'I'), nonstop = createPolishedSong(D, A, now, P, 'J'), twofold = createPolishedSong(D, A, now, P, 'K'), clearer = createPolishedSong(D, A, now, P, 'L'); let W = flow; // W = the music rules in force: flow for versions C to E, long for F, straight for G
const on = Object.fromEntries(D.ideas.map((i) => [i.id, true]));
const asked = Q.get('ideas'); if (asked !== null) for (const i of D.ideas) on[i.id] = asked.split(',').includes(i.id);
let version = D.versions.some(([v]) => v === Q.get('v')) ? Q.get('v') : asked !== null ? 'B' : D.startOn;
let tag = Q.has('tag'); // version D: a partner takes every other turn
const flows = () => 'CDEFGHIJKL'.includes(version), own = () => 'DEFGHIJKL'.includes(version), through = () => 'GHIJKL'.includes(version); // own = her electronic song
let active = null; // a combo keeps the ideas it started with; a button pressed meanwhile counts from the next one
const idea = (id) => version === 'B' && (active || on)[id];
const onTheBeat = () => flows() || idea('beat');
let G = rulesFor(D, version); // the fight's numbers: version F has its own
let fight = createFight(G), phase = 'gate', combo = null, session = 0, choruses = 0;
const log = { combos: [], presses: [], fights: 0 };

// ---- waiting on the page clock
let waits = [];
const until = (t, each) => new Promise((res) => waits.push({ t, each, res }));
const sleep = (ms) => until(now() + ms);

// ---- where a beat of the combo falls, on the page clock. With no beat to follow, the same tune is squeezed onto the plain timing.
const S = D.sound;
function timeOf(c, b) {
  if (c.synced) return c.t0 + b * D.beatMs;
  const xs = [0, ...c.def.beats], ys = [0, ...c.def.plainMs]; let i = 1; while (i < xs.length - 1 && b > xs[i]) i++;
  return c.t0 + ys[i - 1] + ((b - xs[i - 1]) * (ys[i] - ys[i - 1])) / (xs[i] - xs[i - 1]);
}
const onBeat = (c, b) => A.toAudio(timeOf(c, b));

async function start(id, entry = null) { // entry = version J: this attack's place in the song
  if (phase !== (entry ? 'deal' : 'choose') || pausedAt !== null) return;
  phase = 'combo'; active = { ...on }; const mine = session, def = G.combos[id]; controls();
  const c = (combo = { id, def, entry, was: fight, damage: null, big: false, synced: onTheBeat(), k: 0, presses: [], verdicts: [], ended: false, last: -1e9 });
  if (flows()) { const p = entry ? { t0: timeAt(startOf(chart(), G.combos, entry)), big: entry.big } : W.plan(def, now()); c.t0 = p.t0; c.big = !!p.big; }
  else if (c.synced) { // wait for the next beat when the music jumps to a fresh bar anyway (ideas 2 and 4), else for the next bar
    const barAt = A.nextBar(A.toAudio(now()) + D.flow.startLeadMs / 1000, idea('build') || idea('motif') ? 1 : D.beatsPerBar); c.t0 = A.toHeard(barAt); c.barAt = barAt;
  } else c.t0 = now() + D.flow.plainLeadMs;
  c.damage = damageOf(G, fight, id, c.big); if (fins()) { c.drop = !!entry.big; c.fires = fires(entry); c.big = c.drop || c.fires; c.tier = moveNow(); seen[id] = (seen[id] || 0) + 1; } // big = it rides a build: the song's own, or a finisher's
  c.times = c.synced ? def.beats.map((b) => c.t0 + b * D.beatMs) : def.plainMs.map((m) => c.t0 + m); c.wide = c.times.map((_, k) => windowOf(G, id, k));
  log.combos.push({ id, big: fins() ? c.drop : c.big, fires: c.fires, first: fight.turn === 0, version, by: W.who, ideas: { ...on }, synced: c.synced, t0: c.t0, times: c.times, song: A.songAt(A.toAudio(c.t0)), presses: c.presses, verdicts: c.verdicts });
  A.play('swing', { gain: 0.35 });
  const cutAt = c.times[0] - 640 - 1800, cut = () => V.cutIn(id, flows() ? Math.max(560, Math.min(1800, c.times[0] - now() - 640)) : Math.min(1150, c.times[0] - now() - 420)); if (fins()) { if (c.big && c.times[0] - now() > 1500) V.cutIn(id, Math.min(1500, c.times[0] - now() - 640), c.fires ? moveNow() : 0); } else if (entry && !entry.big && met.has(id)) { /* version J: a move's cut-in shows the first time you meet it, and for every drop */ } else if (cutAt > now() + 200) until(cutAt).then(() => mine === session && !c.ended && cut()); else cut(); /* round 2: the cut-in lasts until the first square */ met.add(id); V.begin(id, flows() ? now() : c.t0, c.times, entry && def.beats, reads() && { ...chart().cue, wide: c.wide, big: c.big }); windup(c);
  if (c.big) V.ride(now(), c.times.at(-1), c.fires ? moveNow() : 0);
  if (flows()) W.start(c, c.damage.reduce((a, b) => a + b) >= fight.enemy);
  else if (idea('build')) {
    const at = onBeat(c, 0), lead = (c.t0 - now()) / 1000; const rise = Math.min(1.5, Math.max(0.2, lead));
    A.play('riser', { when: at - rise, from: 1.55 - rise, gain: 0.5, group: 'combo' });
    A.playFrom(S.quietBars[choruses % 2], c.synced ? c.barAt : at); // drop to the quiet section, so the build has somewhere to go
    A.mix(S.levels[id][0], at, 0.02);
  }
  else if (idea('motif')) { A.playFrom(S.quietBars[choruses % 2], c.synced ? c.barAt : onBeat(c, 0)); A.mix(c.synced ? S.motifBed : S.motifBedLoose, onBeat(c, 0), 0.03); }
  else A.mix(S.full, 0, 0.05);
  if (!flows()) tune(c, 0); hint(c.big ? 'big' : 'press');
  await new Promise((res) => (c.done = res)); if (mine !== session) return;
  await (fins() ? afterLevel(c, mine) : entry ? afterDealt(c, mine) : finish(c, mine));
}

// The music between this press and the next: the combo's own tune, and the extra drums of the build. Only ever booked one
// press ahead, so the music cannot carry on past a miss.
function tune(c, k) {
  const from = k ? c.def.beats[k - 1] : 0, to = k < c.def.beats.length ? c.def.beats[k] : from + 4, last = k === c.def.beats.length;
  if (idea('motif')) {
    const m = S.motif[c.id];
    const one = (voice, b, midi, len, g) => { if (b >= from && b < to) A.note(voice, midi, { when: onBeat(c, b), gain: m.gain * g * (idea('notes') && c.def.beats.includes(b) ? S.motifUnderHit : 1), dur: (timeOf(c, b + len) - timeOf(c, b)) / 1000, group: 'combo', tag: 'motif' }); };
    // with idea 3 on, the tune steps back on each press beat, so your hit is what plays that note
    for (const [b, midi, len, g] of m.notes) one(m.voice, b, midi, len, g);
    for (const [b, midi, len, g] of m.brass || []) one('brass', b, midi, len, g);
    for (const [b, run] of m.run || []) run.forEach((midi, i) => one(m.voice, b + i / run.length, midi, 0.3, i ? 0.8 : 1));
  }
  // idea 1: a drum on every beat from the start, so you feel the pulse before the first square closes
  if (c.synced && !last) for (let b = from; b < to; b++) if (!(idea('build') && S.taiko[c.id][k].includes(0))) A.play('taiko1', { when: onBeat(c, b), gain: S.pulse, group: 'combo', tag: 'pulse', vary: false });
  if (idea('build') && c.synced && !last) for (let b = from; b < to; b++) for (const f of S.taiko[c.id][k] || []) A.play(f ? 'taiko2' : 'taiko1', { when: onBeat(c, b + f), gain: S.taiko.gain * (f ? 0.7 : 1), group: 'combo', tag: 'taiko', vary: false });
}

function press(t) {
  const c = combo; if (phase !== 'combo' || !c || pausedAt !== null) return;
  if (c.ended) { if (c.verdicts[c.k] === 'missed' && !c.told && t - c.times[c.k] < 260) { c.told = true; V.word('Late'); } return; } // tell a near miss from no press
  const k = c.k, ms = Math.round((t - c.times[k]) * 10) / 10;
  if (t < c.times[0] - D.press.squareLeadMs || (!flows() && t - c.t0 < D.press.ignoreBeforeMs) || t - c.last < G.press.bounceMs) return;
  const v = judge(G, ms, c.wide[k]); c.presses[k] = ms; c.verdicts[k] = v; log.presses.push({ k, ms, v, t, combo: log.combos.length - 1 });
  if (landed(v)) hit(c, k, v, t); else fail(c, k, v);
}
// version L: the tone that climbs through the wind-up and peaks on the press. It starts when her body starts to coil (windupFor in view.js)
function windup(c) {
  c.hush?.(); c.hush = null; if (!reads() || c.ended || c.k >= c.times.length) return; const X = chart().cue, k = c.k, at = c.times[k], prev = k ? Math.max(c.last, c.times[k - 1]) : now(), gap = at - prev, from = k ? prev + Math.min(X.holdMs, gap * X.holdPart) : at - Math.min(X.first, gap * 0.6), low = X.rise.from + X.rise.step * k, held = W.noteAt(at); let m = low; while (!held.some((x) => (x - m) % 12 === 0)) m++;
  c.hush = A.windup(from, at, m, X.rise.gain);
}
function hit(c, k, v, t) {
  const n = c.def.beats.length, fin = k === n - 1; c.last = t; c.k = k + 1; windup(c);
  // 1. sound first, straight away: the blow itself never waits for anything
  const tone = W.kit ? W.kit.body : idea('notes') ? 0.8 : flows() ? D.flow2.blow : 1;
  A.play('impact' + (1 + (k % 3)), { gain: (0.55 + 0.1 * k) * tone, pan: 0.15, own: true }); A.play('palm', { gain: 0.55 * tone, pan: 0.15, own: true });
  if (!W.kit) A.play('thump', { gain: S.thump * (0.75 + 0.12 * k + (fin ? 0.3 : 0)), vary: false });
  if (fin && W.kit) A.play('sword', { gain: 0.3, own: true }); else if (fin) { A.play(c.id === 'three' ? 'finisher1' : 'finisher2', { gain: 0.95, dur: idea('build') ? S.finisherCut : 0 }); A.play('sword', { gain: 0.5 }); }
  // the musical part of a slightly early press waits the few ms to its beat; a late one plays at once
  const at = c.synced ? onBeat(c, c.def.beats[k]) : 0;
  if (flows()) { W.hit(c, k, v, t, shownAfter(c, k) <= 0); }
  if (idea('notes')) {
    const m = S.hitNotes[c.id][k], g = S.hitGain;
    for (const x of S.hitHarmony[c.id][k]) A.note('brass', x, { when: at, gain: g.brass * (0.85 + 0.08 * k), tag: 'hit' }); A.note('bell', m + 12, { when: at, gain: v === 'perfect' ? g.perfectBell : g.bell, tag: 'hit' });
    if (fin) for (const x of S.finisherChord) A.note(x < 60 ? 'brass' : 'choir', x, { when: at, gain: 0.26, dur: 0.5, tag: 'chord' });
  }
  if (idea('build')) {
    if (fin) { A.playFrom(S.chorusBars[choruses++ % 2], at); /* off the beat, the blow itself makes the downbeat */ A.mix(S.chorus, at, 0.004); A.duck(S.duck, 0); A.play('crash', { when: (at || A.now()) + S.duck.holdMs / 1000, gain: 0.9 }); }
    else A.mix(S.levels[c.id][k + 1], at, 0.01);
  } else if (fin && !flows()) A.duck(S.plainDuck, 0);
  if (!fin && !flows()) A.duck(S.hitDip, 0);
  if (!flows()) tune(c, k + 1);
  // 2. then the picture
  if (fins()) lane.flash(v); V.land(k, v, c.damage[k], c.big); shown = shownAfter(c, k); if (fin && c.big && P.on('enemy')) { V.holdBar(Math.max(0, shown) / G.enemy.hp); const mine = session; until(c.times[k] + D.beatMs).then(() => mine === session && V.breakBar()); } bars(); if (fin) mood();
  if (fin) { c.ended = true; c.done(); }
}
function fail(c, k, v) {
  c.ended = true; c.hush?.(); A.cancel(); const hush = P.on('mix') ? D.polish.mix.miss : 1; A.play('swing', { gain: 0.8 * hush }); A.play('flinch', { gain: 0.7 * hush });
  if (fins()) lane.flash('miss'); if (flows()) { W.fail(shown <= 0); mood(); }
  if (idea('build')) { A.play('stop', { gain: 0.55 }); A.mix(S.afterMiss, 0, 0.03); }
  V.miss(k, v === 'early' ? 'Early' : v === 'late' ? 'Late' : 'Missed'); c.done();
}

let shown = G.enemy.hp;
const shownAfter = (c, k) => Math.max(G.floors ? floorOf(G, fight, c.big && k === c.damage.length - 1 ? 1 : 0) : -Infinity, shown - c.damage[k]);
const bars = () => V.bars(Math.max(0, fight.hero) / G.hero.hp, Math.max(0, shown) / G.enemy.hp, [version === 'D' && (tag || W.who) ? D.tag.name : D.hero.name, D.enemy.name]);

async function won(mine) { A.play('ko', { gain: 0.9 }); V.fall('enemy'); await sleep(750); if (mine !== session) return; V.home(false); await sleep(D.flow.koMs - 750); if (mine === session) await end('win', mine); }
// ---- version J: the song deals the attacks
let dealt = null; const met = new Set(); // the attack coming next; the moves already met in this fight
const timeAt = (bar) => { const t = now(); return t + (bar - W.barAt(t)) * D.beatMs * D.beatsPerBar; };
const upcoming = (bar) => { if (!fins()) { dealt = nextEntry(D.flow2.J, G.combos, bar); return; } freeBar = bar; dealt = nextNew(chart(), G.combos, bar, seen); heard = dealt && callOf(dealt, bar, seen); if (heard) W.call(heard.beats.map((b) => timeAt(heard.from + b / 4))); };
function deal(t) { // every frame while nothing is going on: begin the next attack when its place in the song comes, or end the fight with the song
  const J = chart(), bar = W.barAt(t); if (dealt && (startOf(J, G.combos, dealt) - bar) * 4 + G.combos[dealt.id].beats[0] < (fins() ? 0.5 : 1)) upcoming(bar); // a long stall ran past it
  if (!dealt) { if (bar >= J.endBar) { fight = { ...fight, over: 'loss' }; phase = 'ending'; end('loss', session); } return; }
  if ((startOf(J, G.combos, dealt) - bar) * 4 <= (dealt.big || (fins() && fires(dealt)) ? 6 : 1)) start(dealt.id, dealt);
}
// version K: energy, the finisher it sets off, and everything the lane shows
let seen = {}, freeBar = 0, heard = null; const lane = createLane($('lane'), D); // seen = times each combo was met; heard = the coming combo's rhythm being played to her
const fires = (e, s = fight) => firesOn(D, chart(), G, s, e), moveNow = (s = fight) => G.levels[s.part].move, callOf = (e, free, met) => callFor(chart(), G.combos[e.id], firstOf(chart(), G.combos, e), free - chart().restBeats / 4, met[e.id] || 0);
async function afterLevel(c, mine) {
  const e = c.entry, T = timeAt(e.end), r = resolveCombo(G, fight, c.id, c.presses, c.drop), x = settle(D, chart(), G, r.state, e, r.complete), before = fight; fight = x.state; shown = fight.enemy; bars(); mood(); hint('');
  Object.assign(log.combos.at(-1), { total: r.total, complete: r.complete }); hud.finished(c, r.complete);
  if (x.move) {
    const { tier, plan } = x.move; upcoming(freeFrom(e, plan)); fight = streakMove(fight, plan.total, G); V.streak(fight.part); W.encore(plan, tier, T, fight.over === 'win'); (log.encores ??= []).push({ tier, T, drop: e.end, plan, hits: [] });
    await V.encore.play(plan, tier, T, until, () => mine === session, (n) => { shown = Math.max(fight.enemy, shown - n); log.encores.at(-1).hits.push(now()); bars(); }); if (mine !== session) return; shown = fight.enemy; bars();
    if (fight.over === 'win') { await won(mine); return; } ready(); return;
  }
  upcoming(freeAfter(chart(), e)); if (r.complete && !before.over && fires(dealt || e) && dealt && !c.drop) V.call(D.encore[moveNow()]); // one combo away: say so
  await sleep(r.complete ? 340 : 280); if (mine !== session) return; V.home(!r.complete); await sleep(260); if (mine === session) ready();
}
function laneItems(bar) { // what is running, then what follows if she lands everything, up to the next finisher: after that the song decides
  const J = chart(), out = [], look = { three: '#FFE27A', five: '#FF8BE0' }, live = combo?.entry && !combo.ended ? combo : null; let s = fight, met = { ...seen }, at = freeBar;
  const put = (e, st, c) => { const def = G.combos[e.id], f = c ? c.fires : fires(e, st), first = firstOf(J, G.combos, e); out.push({ key: 'e' + e.end, bar: first, beats: def.beats.map((b) => b - def.beats[0]), name: f ? D.encore[moveNow(st)].name + '!' : e.big ? 'Drop' : def.name, kind: f ? 'fin' : e.big ? 'drop' : '', color: f ? D.encore[moveNow(st)].color : look[def.art || e.id] || '#fff', state: c?.verdicts.map((v) => (landed(v) ? 'hit' : 'miss')) }); return f; };
  const listen = (e, free, m) => { const h = callOf(e, free, m); if (h) out.push({ key: 'c' + e.end, bar: h.from, beats: h.beats, name: 'Listen', kind: 'call', color: '#fff' }); };
  if (combo?.entry && phase === 'combo') { const f = put(combo.entry, combo.was, combo); if (live) { if (f) return out; s = settle(D, J, G, fight, combo.entry, true).state; at = freeAfter(J, combo.entry); } }
  if (!live && !dealt) return out;
  for (let i = 0, e = live ? nextNew(J, G.combos, at, met) : dealt; e && i < 6 && firstOf(J, G.combos, e) < bar + 3.2; i++) { listen(e, at, met); met[e.id] = (met[e.id] || 0) + 1; if (put(e, s)) break; s = settle(D, J, G, s, e, true).state; at = freeAfter(J, e); e = nextNew(J, G.combos, at, met); }
  return out;
}
const ready = () => { phase = 'deal'; combo = null; ideasNow(); controls(); };
async function afterDealt(c, mine) {
  const J = D.flow2.J, e = c.entry, T = timeAt(e.end), r = resolveCombo(G, fight, c.id, c.presses, c.big), had = fight.chain; fight = r.state; shown = fight.enemy; bars(); mood(); hint('');
  log.combos.at(-1).total = r.total; log.combos.at(-1).complete = r.complete; hud.finished(c, r.complete); if (c.big) V.streak(Math.min(5, fight.chain), had > 0 && !r.complete);
  if (fight.over === 'win') { await sleep(620); if (mine === session) await won(mine); return; }
  const tier = c.big && r.complete ? tierOf(G, fight.chain) : 0;
  if (tier) {
    const plan = planMove({ ...D.encore[tier], damage: G.moves[tier] }, e.end); upcoming(e.end + plan.end / 4); fight = streakMove(fight, plan.total, G); W.encore(plan, tier, T, fight.over === 'win'); (log.encores ??= []).push({ tier, T, drop: e.end, plan, hits: [] });
    await V.encore.play(plan, tier, T, until, () => mine === session, (n) => { shown = Math.max(fight.enemy, shown - n); log.encores.at(-1).hits.push(now()); bars(); }); if (mine !== session) return; shown = fight.enemy; bars(); if (!fight.chain) V.streak(0);
    if (fight.over === 'win') { await won(mine); return; } ready(); return;
  }
  upcoming(freeAfter(J, e, e.foe)); await sleep(r.complete ? 420 : 300); if (mine !== session) return; V.home(!r.complete);
  if (e.foe) { // her turn has its own place in the song too. A finished combo takes the sting out of it
    const t0 = T + J.foe.at * D.beatMs, foe = P.on('mix') ? D.polish.mix.foe : 1, go = t0 + D.flow.enemyWindupMs, x = enemyTurn(G, fight, r.complete); await until(t0); if (mine !== session) return; A.play('windup', { gain: 0.45 * foe, pan: 0.4 });
    await V.enemyCast(go, go + D.flow.enemyFlightMs, until, () => mine === session, () => A.play('cast', { gain: 0.5 * foe, pan: 0.3 }), () => { A.play('spellhit', { gain: 0.6 * foe, pan: -0.3 }); A.play('flinch', { gain: 0.35 * foe, pan: -0.3 }); }); if (mine !== session) return;
    fight = x.state; V.hurtPop('hero', x.damage); bars();
    if (fight.over === 'loss') { if (P.on('ends')) W.wind(); A.play('ko', { gain: 0.9 }); V.fall('hero'); await sleep(D.flow.koMs); if (mine === session) await end('loss', mine); return; }
  }
  await sleep(e.foe ? 200 : 360); if (mine === session) ready();
}
async function finish(c, mine) {
  const r = resolveCombo(G, fight, c.id, c.presses, c.big); const before = fight; fight = r.state; shown = fight.enemy; bars(); hint('');
  log.combos.at(-1).total = r.total; log.combos.at(-1).complete = r.complete; hud.finished(c, r.complete);
  if (G.chain && c.big) V.streak(Math.min(5, fight.chain), before.chain > 0 && !r.complete);
  if (fight.over === 'win') { await sleep(r.complete ? 620 : 250); if (mine === session) await won(mine); return; }
  // version I: two or more drops in a row. She takes the bars after the drop for herself, and the enemy is too dazed to answer
  const tier = c.big && r.complete ? tierOf(G, fight.chain) : 0;
  if (tier) {
    const T = c.times.at(-1), plan = planMove(D.encore[tier], W.drop); fight = streakMove(fight, plan.total); W.encore(plan, tier, T, fight.over === 'win'); (log.encores ??= []).push({ tier, T, drop: W.drop, plan, hits: [] });
    await V.encore.play(plan, tier, T, until, () => mine === session, (n) => { shown = Math.max(fight.enemy, shown - n); log.encores.at(-1).hits.push(now()); bars(); }); if (mine !== session) return; shown = fight.enemy; bars(); if (!fight.chain) V.streak(0);
    if (fight.over === 'win') { await won(mine); return; }
    phase = 'choose'; ideasNow(); controls(); return;
  }
  if (idea('motif') && !idea('build')) A.mix(S.full, r.complete ? A.now() + 0.9 : 0, 0.15);
  const quick = through() && W.staggered(now() + D.flow.afterFinishMs) ? D.flow2.G.quickMs : 0; // the build is on: no time for her turn
  await sleep(quick ? quick * 0.4 : r.complete ? D.flow.afterFinishMs - 700 : D.flow.afterMissMs - 400); if (mine !== session) return;
  V.home(!r.complete); if (!r.complete && idea('build')) A.mix(S.recover, idea('beat') ? A.nextBar(A.now()) : 0, 0.05);
  await sleep(quick ? quick * 0.6 : r.complete ? 700 : 400); if (mine !== session) return;
  if (quick) { V.word('Now!'); phase = 'choose'; ideasNow(); controls(); return; }
  // her turn. On the beat (idea 1): wind-up on a beat, the bolt lands on a beat.
  let t0 = now() + 120; if (onTheBeat()) { const b = A.songAt(A.toAudio(t0)); t0 += (Math.ceil(b - 1e-6) - b) * D.beatMs; }
  await until(t0); if (mine !== session) return; const foe = P.on('mix') ? D.polish.mix.foe : 1; A.play('windup', { gain: 0.45 * foe, pan: 0.4 });
  const go = t0 + D.flow.enemyWindupMs, land = go + D.flow.enemyFlightMs, e = enemyTurn(G, fight);
  await V.enemyCast(go, land, until, () => mine === session, () => A.play('cast', { gain: 0.5 * foe, pan: 0.3 }), () => { A.play('spellhit', { gain: 0.6 * foe, pan: -0.3 }); A.play('flinch', { gain: 0.35 * foe, pan: -0.3 }); });
  if (mine !== session) return; fight = e.state; V.hurtPop('hero', e.damage); bars();
  const swaps = version === 'D' && (tag || W.who) && fight.over !== 'loss';
  if (fight.over === 'loss') { if (P.on('ends')) W.wind(); A.play('ko', { gain: 0.9 }); V.fall('hero'); await sleep(D.flow.koMs); if (mine === session) await end('loss', mine); return; }
  if (idea('build')) A.mix(r.complete ? S.between : { ...S.between, melody: 0 }, idea('beat') ? A.nextBar(A.now()) : 0, 0.05);
  await sleep(swaps ? 120 : D.flow.afterEnemyMs); if (mine !== session) return;
  if (swaps) { const at = W.handover(now()); await until(at - D.tag.swapMs); if (mine !== session) return; await V.tagIn(D.tag.swapMs, () => { looks(); bars(); }, D.tag.enter[W.who]); if (mine !== session) return; }
  phase = 'choose'; ideasNow(); controls();
}
function ideasNow() { const was = idea('build'); active = null; if (was !== idea('build')) A.mix(idea('build') ? S.between : S.full, 0, 0.05); }
async function end(kind, mine) {
  const ends = P.on('ends'); if (ends && kind === 'win') { const at = A.nextBar(A.now() + 0.05, 2); W.sting(at); await until(A.toHeard(at)); if (mine !== session) return; } else if (ends) W.lament();
  phase = 'over'; if (flows() && !(ends && kind === 'loss')) W.finale(kind === 'win'); log.fights++; V.banner(kind, kind === 'win' ? 'Victory' : auto() && fight.hero > 0 ? 'Song over' : 'Defeat'); if (isH()) hud.result(kind, log.combos.slice(log.combos.findLastIndex((x) => x.first)), G.parts, G.chain, G.levels && fight.part); if (!(kind === 'win' && (flows() || idea('build')))) A.play(kind, { gain: 0.8 }); if (idea('build')) A.mix(kind === 'win' ? S.chorus : S.afterMiss, 0, 0.1); controls(); }

const mood = () => fins() ? V.mood(fight.energy, fight.over ? 0 : G.levels[fight.part].need, fight.part > 3 ? '' : D.encore[moveNow()].name, W.wears === 'low' ? 0 : 2 + 1.6 * fight.part) : auto() ? V.mood(W.energy, W.steps, `x${G.power[W.energy]}`, 1.6 * W.stage) : through() ? V.mood(fight.over === 'win' || shown <= 0 ? W.steps : W.energy, W.steps, W.ready ? 'Full' : '', 1.6 * W.stage) : V.mood(W.energy === null ? null : fight.over === 'win' || shown <= 0 ? W.steps + 1 : W.energy, W.steps + 1, W.power ? `Power x${W.power}` : ''); // the energy meter and the stage light
// who is fighting: her colours follow the music she fights to
const looks = () => V.setLook(own() && !W.who ? D.looks.neon : null, version === 'D' && W.who === 1);
async function restart() {
  if (!A.ownReady(version)) { phase = 'loading'; controls(); $('hint').textContent = own() ? 'Loading her track' : 'Loading the song'; $('hint').classList.add('on'); const mine = ++session, tell = through() && setInterval(() => { $('hint').textContent = `Loading her song ${Math.round(100 * A.songIn)}%`; }, 100); const ok = await A.loadOwn(version).then(() => true, (e) => { console.warn(e.message); return false; }); clearInterval(tell); if (mine !== session) return; hint('');
    if (!ok) { A.stopSong(); phase = 'over'; controls(); $('hint').textContent = 'The song did not load. Press the button to try again.'; $('hint').classList.add('on'); return; } }
  polished.quiet(); streaky.quiet(); nonstop.quiet(); twofold.quiet(); clearer.quiet(); combo?.hush?.(); session++; dealt = heard = null; met.clear(); seen = {}; lane.clear(); for (const w of waits) w.res(); waits = []; A.cancel(); combo?.done?.(); combo = null; choruses = 0; active = null;
  G = rulesFor(D, version); W = version === 'F' ? long : version === 'G' ? straight : version === 'H' ? polished : version === 'I' ? streaky : version === 'J' ? nonstop : version === 'K' ? twofold : version === 'L' ? clearer : flow; P.apply(); fight = createFight(G); if (G.chain) fight.chain = Math.min(4, Math.max(0, +Q.get('streak') || 0)); /* ?streak=4: start as if four drops were landed, to see a move sooner */ shown = G.enemy.hp; V.unride(); V.reset(); V.notches(G.parts || 0, G.floors); V.streak(G.chain ? fight.chain : G.levels ? 0 : null, false, !!G.levels); bars(); hint('');
  W.reset(flows() ? version : null); looks(); mood(); bars();
  const lead = flows() ? W.open() : 0; if (lead) { phase = 'count'; controls(); const mine = session; V.count?.(lead); await sleep(lead); if (mine !== session) return; } else if (!flows()) A.playFrom(0, A.now() + 0.05), A.mix(idea('build') ? { ...S.between, melody: 0 } : S.full, 0, 0.02);
  phase = auto() ? 'deal' : 'choose'; if (auto()) upcoming(chart().fromBar); foughtAt = now(); hud.start(); controls();
}

// ---- controls
const touch = matchMedia('(hover: none) and (pointer: coarse)').matches;
const hud = createHud(D, P, { touch, quiet: Q.has('noguide') }); let foughtAt = 0;
const howTo = () => { $('how').textContent = reads() ? `The game picks each attack. ${touch ? 'Tap anywhere' : 'Press the Space bar'} as each box closes. Several boxes on screen means quick blows are coming. Finished combos fill your energy, and full energy sets off a finisher. Land all four before the song ends.` : fins() ? `Diamonds travel to the mark. ${touch ? 'Tap anywhere' : 'Press the Space bar'} as each one arrives. Finished combos fill your energy, and full energy sets off a finisher. Land all four before the song ends.` : auto() ? `The game picks each move. ${touch ? 'Tap anywhere' : 'Press the Space bar'} each time the two squares meet. The song plays once: win before it ends.` : `Pick a combo, then ${touch ? 'tap anywhere' : 'press the Space bar'} each time the two squares meet. A missed press ends the combo.`; }; howTo(); if (Q.has('bare')) document.body.classList.add('bare'); /* no boxes: can the moment be read off her body alone? */
function hint(kind) { const h = $('hint'), on = kind === 'press' || kind === 'big'; h.classList.toggle('on', on); h.textContent = kind === 'big' ? 'Ride the build' : kind === 'press' ? (touch ? 'Tap when the squares meet' : 'Space when the squares meet') : h.textContent; if (kind === 'press' && log.combos.length > 3) h.classList.remove('on'); }
function controls() {
  P.apply();
  for (const b of $('ver').children) b.setAttribute('aria-pressed', b.dataset.v === version);
  $('ideas').hidden = version !== 'B' && version !== 'A'; $('ideas').classList.toggle('off', version === 'A'); $('extra').hidden = !flows(); if (phase !== 'over') $('card').hidden = true; document.body.classList.toggle('vJ', auto()); document.body.classList.toggle('vK', fins()); document.body.classList.toggle('vL', reads()); { const up = fins() && Q.get('lane') !== 'low'; if (document.body.classList.contains('laneUp') !== up) { document.body.classList.toggle('laneUp', up); V.layout(); } } /* the lane over their heads (Brian), or ?lane=low where it was */ howTo(); $('energy').querySelector('span').textContent = version === 'J' ? 'Power' : 'Energy'; $('note').textContent = through() ? 'Fill your energy, then ride the build to the drop.' : version === 'F' ? 'Energy makes you hit harder. A miss costs a level.' : version === 'E' ? 'Every finished combo lifts the song. A miss costs a step.' : version === 'C' ? 'The song never stops. Each hit plays along with it.' : tag ? 'Same song. Your partner brings their own band into it.' : 'The combo is the build-up. The finisher is the drop.'; $('tag').hidden = version !== 'D'; $('tag').setAttribute('aria-pressed', tag); for (const b of $('ideas').children) b.setAttribute('aria-pressed', on[b.dataset.i]);
  $('mute').textContent = A.muted ? 'Sound off' : 'Sound on';
  const p = $('pick'), mode = phase === 'over' ? 'over' : 'choose';
  if (p.dataset.mode !== mode) { p.dataset.mode = mode; p.innerHTML = mode === 'over' ? '<button class="cond again" data-again>Fight again</button>' : Object.entries(D.combos).map(([id, c], i) => { const n = c.beats, w = n.at(-1); return `<button class="cond ${id}" data-c="${id}"><kbd>${i + 1}</kbd>${c.name}<div class="r">${n.map((b) => `<i style="left:${8 + (84 * (b - n[0])) / (w - n[0])}%"></i>`).join('')}</div></button>`; }).join(''); }
  p.classList.toggle('off', phase !== 'choose' && phase !== 'over');
}
$('ideas').innerHTML = D.ideas.map((i) => `<button data-i="${i.id}" title="${i.hint}">${i.label}</button>`).join('');
const go = async () => { if ($('go').disabled || failed || phase !== 'gate') return; phase = 'opening'; if (!await Promise.race([A.unlock().then(() => true, () => false), new Promise((r) => setTimeout(r, 1500, false))])) { phase = 'gate'; $('go').textContent = 'Press again for sound'; return; } for (let i = 0; i < 60 && !A.ready; i++) { A.sync(); if (!A.ready) await new Promise((r) => setTimeout(r, 20)); } $('gate').hidden = true; restart(); };
$('go').onclick = go;
$('ver').onclick = (e) => { const b = e.target.closest('button'); if (!b || b.dataset.v === version) return; version = b.dataset.v; if (phase === 'gate') controls(); else restart(); };
$('ideas').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; const id = b.dataset.i; on[id] = !on[id]; if (id === 'build' && phase === 'choose' && version === 'B') A.mix(on.build ? S.between : S.full, 0, 0.05); controls(); };
// A to F are finished rounds of the test: off the picker (Brian, 2026-12-23), still there by link (?v=D, or ?old for all of them)
const OLD = Q.has('old') || !through();
$('ver').innerHTML = D.versions.filter(([v]) => OLD || 'JKL'.includes(v) || v === version).map(([v, n]) => `<button data-v="${v}" class="cond">${v}<small>${n}</small></button>`).join('');
$('tag').onclick = () => { tag = !tag; controls(); bars(); }; // counts from the end of this turn
// version H's switches: a small panel, one line each
P.changed(() => { $('polishB').hidden = !isH(); $('polishB').textContent = `Polish ${P.count()}/${P.list.length}`; if (!isH()) $('polish').hidden = true; for (const b of $('polish').querySelectorAll('[data-p]')) b.setAttribute('aria-pressed', P.get(b.dataset.p)); });
$('polish').innerHTML = `<div class="ph"><b class="cond">Polish</b><span>Everything off is version G.</span><button data-all="1">All on</button><button data-all="0">All off</button><button data-x aria-label="Close">Close</button></div><div class="pl">${P.list.map((s) => `<button data-p="${s.id}"><b>${s.name}</b><span>${s.what}</span></button>`).join('')}</div>`;
$('polishB').onclick = () => { $('polish').hidden = !$('polish').hidden; };
$('polish').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; if ('x' in b.dataset) $('polish').hidden = true; else if (b.dataset.all) P.set('all', b.dataset.all === '1'); else { P.set(b.dataset.p, !P.get(b.dataset.p)); if (b.dataset.p === 'guide' && P.get('guide')) hud.relearn(); } }; // switching the tips on again shows them again
$('mute').onclick = () => { A.setMuted(!A.muted); controls(); };
$('pick').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; if ('again' in b.dataset) { if (phase === 'over') restart(); } else start(b.dataset.c); };
const stamp = (e) => { if (TEST) return now(); const t = e.timeStamp; return (Math.abs(performance.now() - t) < 250 ? t : performance.now()) - pausedFor; };
addEventListener('keydown', (e) => {
  if (e.code === 'Space') { e.preventDefault(); if (e.repeat) return; if (phase === 'gate') go(); else press(stamp(e)); }
  else if (e.repeat && isH()) return;
  else if (e.code === 'Digit1' || e.code === 'Numpad1') start('three'); else if (e.code === 'Digit2' || e.code === 'Numpad2') start('five');
  else if (e.code === 'Enter' && phase === 'over') restart();
});
addEventListener('keyup', (e) => { if (e.code === 'Space') e.preventDefault(); }); // a focused button must not also fire
addEventListener('pointerdown', (e) => { if (!e.target.closest?.('button,a,#gate,#polish')) press(stamp(e)); });
addEventListener('contextmenu', (e) => { if (touch) e.preventDefault(); });
document.addEventListener('visibilitychange', () => { if (TEST || phase === 'gate' || waiting) return; if (document.hidden) { pausedAt = performance.now(); A.pause(); } else if (pausedAt !== null) { pausedFor += performance.now() - pausedAt; pausedAt = null; A.resume(); } });

// ---- one step
let frames = 0, slow = 0;
let calmAt = 0, lastStep = 0;
function step(dt) {
  A.sync(); const t = now(); if (flows() && phase !== 'gate') W.tick(); if (!TEST && t - lastStep > 40) calmAt = t + 2 * D.press.graceTapMs; lastStep = t;
  // a miss is only declared once a press made in time must have arrived: a short grace, and never right after a stuck frame
  const c = combo; if (phase === 'combo' && c && !c.ended && t >= calmAt && t > c.times[c.k] + D.press.halfWindowMs * c.wide[c.k] + (TEST ? 0 : touch ? D.press.graceTapMs : D.press.graceKeyMs)) { c.presses[c.k] = null; c.verdicts[c.k] = 'missed'; log.presses.push({ k: c.k, ms: null, v: 'missed', t, combo: log.combos.length - 1 }); fail(c, c.k, 'missed'); }
  for (const w of [...waits]) { w.each?.(); if (t >= w.t) { waits.splice(waits.indexOf(w), 1); w.res(); } }
  if (phase === 'deal') deal(t); strip(t); $('lane').hidden = !fins() || reads() || !['deal', 'combo'].includes(phase); if (!$('lane').hidden) { const b = W.barAt(t + (TEST ? 0 : frameMs * D.press.lookAheadFrames)); const it = laneItems(b); lane.draw(it, b, V.tall || innerHeight < 480, !V.tall && document.body.classList.contains('laneUp')); $('lane').classList.toggle('away', V.encore.on && !it.some((x) => x.bar > b && x.bar - b < 2)); }
  if (through()) { for (const b of $('pick').querySelectorAll('[data-c]')) b.classList.toggle('ride', phase === 'choose' && W.bigNow(b.dataset.c, t)); }
  hud.frame({ version, phase, t, t0: foughtAt, combo, energy: W.energy, need: auto() ? 0 : W.steps, drop: fins() ? rideLeft(t) : W.toDrop?.(t) ?? null, fin: fins() && (combo?.entry && !combo.ended ? combo.fires : dealt && fires(dealt)) ? D.encore[moveNow()]?.name : '', wears: W.wears, heard: !!heard && phase === 'deal' && !!dealt && W.barAt(t) >= heard.from - 0.1, level: fight.part, chain: fight.chain, beat: isH() ? A.songAt(A.toAudio(t)) : 0, square: V.square, tall: V.tall, bigNow: through() && phase === 'choose' && ['three', 'five'].some((id) => W.bigNow(id, t)) });
  V.frame(dt, TEST ? 0 : frameMs * D.press.lookAheadFrames, onTheBeat() && !['gate', 'opening', 'loading'].includes(phase) ? A.songAt(A.toAudio(t)) : null, own() && W.high);
}
// version J: the rhythm of the attack now running, or of the one coming next, drawn to scale: the wider the gap, the longer the wait
const rideLeft = (t) => { const e = combo?.entry && !combo.ended ? combo.entry : dealt; return e && (e.big || (combo?.entry === e ? combo.fires : fires(e))) ? (e.end - W.barAt(t)) * 4 : null; }; // version K: beats to the drop or finisher she is about to ride
let stripId = null; function strip(t) {
  const el = $('deal'), live = combo?.entry && !combo.ended ? combo : null, e = (version === 'J' || reads()) && ['deal', 'combo'].includes(phase) && !V.encore.on ? live?.entry || dealt : null; el.hidden = !e; if (!e) { stripId = null; return; }
  if (reads()) { rhythm(el, e, live, t); return; }
  const def = G.combos[e.id], b0 = def.beats[0], X = V.tall ? 17 : 24, key = `${e.end}${live ? 'now' : 'next'}`;
  if (key !== stripId) { stripId = key; el.className = `cond${live ? ' live' : ''}${e.big ? ' big' : ''}`; el.innerHTML = `<small>${live ? (e.big ? 'Drop' : 'Now') : 'Next'}</small><b>${def.name}</b><div class="r" style="width:${(def.beats.at(-1) - b0) * X + 20}px">${def.beats.map((b) => `<i style="left:${(b - b0) * X}px"></i>`).join('')}<u></u></div>`; }
  if (live) { const at = (t - live.t0) / D.beatMs - b0, u = el.querySelector('u'); u.style.opacity = at < -1 ? 0 : 1; u.style.transform = `translateX(${(Math.max(0, at) * X).toFixed(1)}px)`; el.querySelectorAll('i').forEach((i, k) => i.classList.toggle('hit', k < live.k)); }
}
// version L: a small still line of marks, spaced like the presses. Nothing travels along it, so there is nothing to play from; while the song plays a new rhythm to her, each mark lights as it sounds
function rhythm(el, e, live, t) {
  const def = G.combos[e.id], n = def.beats.length, f = live ? live.fires : fires(e), at = W.barAt(t), hear = !live && heard && at >= heard.from - 0.1, X = innerHeight < 480 ? 20 : V.tall ? 16 : 28, key = `${e.end}${f}${!!live}${!!hear}`;
  if (key !== stripId) { stripId = key; el.className = `cond${live ? ' live' : ''}${f ? ' fin' : e.big ? ' big' : ''}`; el.innerHTML = `<small>${hear ? 'Listen' : live ? 'Now' : 'Next'}</small><b>${f ? D.encore[live ? live.tier : moveNow()].name : e.big ? 'Drop' : def.name}</b><div class="r" style="width:${(def.beats[n - 1] - def.beats[0]) * X + 20}px">${def.beats.map((b) => `<i style="left:${(b - def.beats[0]) * X}px"></i>`).join('')}</div>`; }
  el.querySelectorAll('i').forEach((m, k) => { m.classList.toggle('hit', !!live && k < live.k); m.classList.toggle('call', !!hear && at >= heard.from + heard.beats[k] / 4 && at < heard.from + heard.beats[k] / 4 + 0.09); });
}
let lastT = 0;
// version H: a phone can take the sound away in the middle of a fight (a call, another app). The fight then waits, and your next tap brings both back
let quietAt = null, waiting = false, kept = null; // the page clock goes back to the moment the sound died, and is trued up against the song once it runs again
function soundLost(t) { if (waiting || !isH() || !P.on('steady') || ['gate', 'opening', 'loading', 'over'].includes(phase) || A.live) { quietAt = null; return; } if ((quietAt ??= t) + 200 > t) return; waiting = true; pausedAt = quietAt; kept = A.state().K; A.pause(); $('wait').hidden = false; }
async function soundBack() { if (!waiting) return; await A.unlock(); if (!waiting || !A.live) return; waiting = false; quietAt = null; $('wait').hidden = true; A.resume(); pausedFor += performance.now() - pausedAt; pausedAt = null; const mine = session; setTimeout(() => { if (mine !== session || waiting || pausedAt !== null || kept === null) return; const off = (A.state().K - kept) * 1000; if (Math.abs(off) < 120) pausedFor -= off; kept = null; A.fresh(); }, 250); }
for (const e of ['pointerup', 'keydown', 'touchend']) addEventListener(e, () => { if (waiting) soundBack().catch(() => {}); });
function loop(ts) { requestAnimationFrame(loop); const dt = Math.min(100, ts - lastT); lastT = ts; if (pausedAt !== null) return; soundLost(performance.now()); if (pausedAt !== null) return; frames++; if (dt > 50) slow++; if (dt > 3 && dt < 40) frameMs += (dt - frameMs) * 0.05; step(dt); }

controls();
const loadT = performance.now(); let pa = 0, pv = 0, failed = false; const prog = () => { if (!failed) $('go').textContent = `Loading ${Math.round((pa + pv) * 50)}%`; };
Promise.all([A.load((p) => { pa = p; prog(); }), V.load((p) => { pv = p; prog(); })]).then(() => {
  log.loadMs = Math.round(performance.now()); bars(); step(0); $('go').disabled = false; $('go').textContent = 'Fight'; A.loadOwn(version).then(() => A.loadOwn('H')).then(() => OLD && A.loadOwn('A')).catch((e) => console.error(e.message)); if (!TEST) requestAnimationFrame(loop);
}).catch((e) => { console.error(e.message || e); failed = true; $('go').textContent = 'Loading failed. Try again'; $('go').disabled = false; $('go').onclick = () => location.reload(); });
if (Q.has('debug')) { const d = document.createElement('div'); d.id = 'dbg'; document.body.append(d); let n = 0; setInterval(() => { const s = A.state(); d.textContent = `${frames - n} fps  slow frames ${slow}\nsound ${s.running}  output delay ${s.lagMs} ms\nlast presses ${log.presses.slice(-5).map((p) => (p.ms === null ? '-' : Math.round(p.ms))).join(' ')} ms`; n = frames; }, 1000); }
setInterval(() => { const l = A.state().lagMs; if (phase === 'choose' && l > 120) { $('hint').textContent = 'Your speaker or headphones add a delay. Wired sound will feel tighter.'; $('hint').classList.add('on'); } }, 3000);

window.__game = {
  async advance(ms, dt = 1000 / 60) { let left = ms; while (left > 1e-6) { const d = Math.min(dt, left); virtual += d; left -= d; step(d); for (let i = 0; i < 12; i++) await null; } },
  state: () => ({ loaded: !!log.loadMs, loadMs: log.loadMs, phase, version, tag, energy: fins() ? fight.energy : W.energy, level: fight.part, wears: W.wears, call: heard, lane: fins() && !$('lane').hidden ? laneItems(W.barAt(now())).map((x) => [x.name, +x.bar.toFixed(3), x.kind]) : null, heard: W.heard, stage: W.stage, songBar: through() && W.pos !== undefined ? +W.pos.toFixed(3) : null, dealt: dealt && { ...dealt }, entry: combo?.entry || null, bigNow: through() && W.bigNow && phase === 'choose' ? ['three', 'five'].map((id) => W.bigNow(id, now())) : null, rules: { enemyHp: G.enemy.hp, power: G.power }, who: W.who, arrangement: flows() ? W.arrangement : null, ideas: { ...on }, now: +now().toFixed(1), hero: fight.hero, enemy: fight.enemy, over: fight.over, combo: combo && { id: combo.id, k: combo.k, ended: combo.ended, synced: combo.synced, t0: combo.t0, times: combo.times }, sound: A.state(), boxes: units(), tall: V.tall, frames, slow }),
  polish: P, log, audioLog: A.log, audio: A, view: V, data: D,
};
function units() { try { return V.boxes(); } catch { return null; } }
