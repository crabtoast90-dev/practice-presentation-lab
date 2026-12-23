// Round 5 of the Strike test (version G): the song plays straight through and the fight rides on it.
// Ordinary combos land on the groove, and the song itself answers them (it brightens, and an echo of it rings out), so nothing can
// clash. Full energy lets the song walk into its own build; the big combo rides it and its last blow lands with the drop.
import { gate, choose, toDrop } from './song-path.js';
import NOTES from './song-notes.json';
export function createStraightSong(D, A, now) {
  const G = D.flow2.G, bar = A.bar; let stage = 0, energy = 0, big = null, live = null, high = false, over = false, repeats = 0, through = false; // through = the song passed this stage's door for a reason
  const beatT = (c, b) => A.toAudio(c.t0 + b * D.beatMs), pos = (t = A.now()) => G.fromBar + A.songAt(t) / 4;
  const go = (b, at) => { through = high = false; A.jump({ file: 'f_long', bar: b - G.fromBar, bars: G.toBar - b }, at, { gain: G.gain, tail: 0.03, name: `bar ${b}` }); };
  const full = () => energy >= G.need;
  function reset() { stage = 0; energy = G.startEnergy; big = live = null; high = over = false; repeats = 0; through = false; }
  function open() { A.mix({ f_long: 1, high: 20 }, 0, 0.004); go(G.fromBar, A.now() + 0.05); }
  const beatsToDrop = (t) => toDrop(G, stage, pos(t)) * 4;
  function pick(def, t) { const at = A.toAudio(t), b = A.songAt(at); return choose(G, { ready: full() && stage < G.stages.length, drop: stage < G.stages.length ? beatsToDrop(at) : Infinity, bar4: Math.ceil(b / 4 - 1e-6) * 4 - b, beats: def.beats, minLead: G.minLeadBeats, bigLead: G.bigLeadBeats, fits: G.fitsBeats }); }
  function plan(def, t) { const r = pick(def, t), end = t + r.end * D.beatMs; return { t0: end - def.beats.at(-1) * D.beatMs, end, big: r.big }; }
  const fill = (c) => { const n = c.def.beats.length, to = c.def.beats[n - 1]; if (!c.big) for (const [b, g] of [[1, 0.5], [0.75, 0.6], [0.5, 0.75], [0.25, 0.9]]) { const w = beatT(c, to - b); if (w > A.now() + 0.01) A.play('e_snare', { when: w, gain: G.fill * g, group: 'combo', tag: 'fill', vary: false }); } };
  function start(c) {
    live = c; if (!c.big) return; big = c; const T = beatT(c, c.def.beats.at(-1));
    for (const [b, hz] of G.ride.sweep) if (T - b * A.beat > A.now()) A.mix({ high: hz }, T - b * A.beat, 0.2);
    A.mix({ high: 20 }, T, 0.003);
  }
  // the hit itself: drum and clap at once, and on the beat a short note the song is already holding, higher with every press
  function strike(c, k, at, late, fin) {
    const K = G.kit, n = c.def.beats.length, g = c.big ? K.big : 1, bars = pos(Math.max(at, A.now())) + 0.02 - G.fromBar, pcs = NOTES[Math.min(NOTES.length - 1, Math.max(0, Math.floor(bars * 2)))];
    if (fin) A.play('g_slam', { gain: c.big ? K.slam : K.slamSmall, vary: false }); else { A.play('g_punch', { gain: K.punch * (0.8 + 0.2 * (k / n)), vary: false }); A.play('g_clap', { gain: K.clap * g * (0.6 + 0.4 * (k / (n - 1))), vary: false }); }
    const want = K.climb[0] + ((K.climb[1] - K.climb[0]) * k) / (n - 1), near = (pc, w) => { let m = Math.round(w) - 6; while (m % 12 !== pc) m++; return m; }, top = near(pcs[0], want);
    for (const [m, v] of [[top, 1], [top - 12, 0.8], ...(pcs[1] === undefined ? [] : [[near(pcs[1], top - 5), 0.6]])]) A.note('saw', m, { when: late, gain: K.stab * g * v, dur: fin ? K.dur * 2.5 : K.dur, tag: 'hit' });
    A.note('pluck', top + 12, { when: late, gain: K.stab * g, tag: 'hit' });
  }
  function hit(c, k, v, t, wins) {
    const n = c.def.beats.length, at = beatT(c, c.def.beats[k]), late = at < A.now() ? 0 : at;
    A.play('e_zap' + (1 + Math.min(2, Math.floor((3 * k) / n))), { gain: G.zap, vary: false }); strike(c, k, at, late, k === n - 1);
    if (k < n - 1) { A.answer(G.answer.hit, late); if (k === n - 2) fill(c); return; }
    live = null;
    if (c.big) { big = null; energy = 0; repeats = 0; through = false; stage++; high = true; over = wins; A.play('crash', { when: late, gain: 0.55 }); return; } // the drop is already playing: the song simply went on
    energy = Math.min(G.need, energy + 1); A.answer(G.answer.finish, late); A.play('crash', { when: late, gain: 0.3 });
  }
  function fail() {
    const was = big; live = big = null; if (was) { energy = Math.max(0, energy - 1); A.mix({ high: 20 }, 0, 0.02); } A.duck(D.flow2.missDip, 0); if (stage >= G.stages.length) return;
    // the song only turns back if it already went through on the strength of this combo: a missed last press is known just after its beat
    const p = pos(), s = G.stages[stage], line = A.nextBar(A.now()) - bar;
    if (p >= s.drop || (p >= s.build && p < s.build + 0.6 && !full())) go(s.hold, line);
  }
  // just before a door or a drop: go on, or repeat the groove. A combo whose last press lands exactly there gets the benefit of the doubt.
  function tick() {
    const t = A.now(), p = pos(t); if (over || stage >= G.stages.length) { if (p > G.toBar - 2) high = false; return; }
    const door = G.stages[stage].build; if (p >= door && !through) { if (full()) through = true; else { repeats++; go(G.stages[stage].hold, t - (p - door) * bar); return; } } // a stuck frame slept through the door
    const g = gate(G, stage, p, repeats); const left = (g.at - p) * bar; if (high && p > (G.stages[stage - 1]?.drop ?? 0) + 7.9) high = false;
    if (left > 0.1) return; const at = t + left, ends = live && Math.abs(beatT(live, live.def.beats.at(-1)) - at) < 0.05;
    if (g.kind === 'door' ? full() || (ends && energy + 1 >= G.need) : big && ends) { through = true; return; }
    repeats = g.kind === 'door' ? repeats + 1 : 0; go(g.back, at);
  }
  // after an ordinary combo, does the enemy still have time for her turn before the big one has to start?
  const staggered = (t) => full() && stage < G.stages.length && beatsToDrop(A.toAudio(t)) < G.enemyBeats + G.rideBeats && !over;
  const finale = (win) => { over = true; if (!win) { high = false; A.mix({ f_long: 0.35, high: 300 }, 0, 0.3); } };
  return { get energy() { return energy; }, steps: G.need, get stage() { return stage; }, get ready() { return full(); }, kit: G.kit, get high() { return high; }, get pos() { return pos(); }, bigNow: (id, t) => full() && pick(D.combos[id], t).big, staggered, who: 0, band: false, arrangement: 'straight', reset, open, plan, start, hit, fail, finale, tick };
}
