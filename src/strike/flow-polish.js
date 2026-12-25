// Version H of the Strike test: a copy of version G's music rules (flow-straight.js, frozen), with polish behind switches (polish.js).
// The song plays straight through and the fight rides on it.
// Ordinary combos land on the groove, and the song itself answers them (it brightens, and an echo of it rings out), so nothing can
// clash. Full energy lets the song walk into its own build; the big combo rides it and its last blow lands with the drop.
import { gate, choose, toDrop } from './song-path.js';
import NOTES from './song-notes.json';
export function createPolishedSong(D, A, now, P, key = 'H') {
  const G = D.flow2[key], X = D.polish, held = (at) => NOTES[Math.min(NOTES.length - 1, Math.max(0, Math.floor((pos(Math.max(at, A.now())) + 0.02 - G.fromBar) * 2)))], bar = A.bar; let skips = 0, stage = 0, energy = 0, big = null, live = null, high = false, over = false, repeats = 0, through = false; // through = the song passed this stage's door for a reason
  const beatT = (c, b) => A.toAudio(c.t0 + b * D.beatMs), pos = (t = A.now()) => G.fromBar + A.songAt(t) / 4;
  const worn = {}; let extras = [], booked = []; const book = (e) => { booked.push(e); return e; }; // booked = count-in, victory phrase, breaking bar: taken back when a new fight starts
  // version K: which of its two selves the song wears. low = after a missed drop, big = after a landed one (or a finisher), plain = as written: the start, and every build
  let dress2 = 'plain', warm = 0, spent = null; // spent = the build she has already had her answer for
  const answered = () => { const p = pos(A.now()), s = G.stages.find((x) => x.drop > p + 0.01); if (s && p >= s.build) spent = s; };
  const T2 = G.two, HUSH = { f_long: 1, k_low: 0, k_lift: 0 };
  function wear(name, at = 0, tau = 0.02) { dress2 = name; if (name !== 'low') warm = 0; const w = Math.min(T2.warmMax, warm) * T2.warm; A.mix(name === 'low' ? { f_long: w, k_low: T2.low * (1 - w), k_lift: 0 } : { ...HUSH, k_lift: name === 'big' ? T2.lift : 0 }, at, tau); A.shine(name === 'big' ? T2.air : 0, at); }
  // a rhythm she is about to be asked for, played once: a clear plucked note and a tick on each of its beats, on notes the song is holding
  function call(times) { times.forEach((ms, i) => { const t = A.toAudio(ms); if (t < A.now() + 0.02) return; const pc = held(t)[0]; let m = 72 + i * 2; while (m % 12 !== pc) m++; for (const [v, d, g] of [['pluck', 0, 1.3], ['bell', 0, 0.5]]) book(A.note(v, m + d, { when: t, gain: G.call.gain * g, dur: 0.35, tag: 'call' })); book(A.play('h_hat', { when: t, gain: G.call.gain, vary: false, tag: 'call' })); }); }
  function quiet() { spent = null; if (dress2 !== 'plain') { dress2 = 'plain'; warm = 0; A.mix(HUSH, 0, 0.004); } A.drop([...extras, ...booked], 0); extras = []; booked = []; A.plain(); }
  const go = (b, at, again = true) => { through = high = false; A.drop(extras, at - 0.01); extras = []; A.shine(0, at); const look = again && P.on('loops') ? dress(b, at) : undefined; A.jump({ file: 'f_long', bar: b - G.fromBar, bars: G.toBar - b, ...(G.two && { beside: ['k_low', 'k_lift'] }) }, at, { gain: G.gain, tail: 0.03, name: `bar ${b}`, look }); };
  // a phrase that comes round again is the same music in different clothes: drums without a pitch, or the low end held back for a bar or two. Nothing here can clash, and the song itself never changes course.
  function dress(b, at) {
    const names = Object.keys(X.loops.looks), n = (worn[b] = (worn[b] ?? -1) + 1), name = names[(n + (b % names.length)) % names.length], L = X.loops.looks[name], bars = Math.max(1, (G.stages.find((s) => s.build > b)?.build ?? b + 4) - b), t = Math.max(at, A.now());
    if (L.high) { const from = Math.max(t, at + (L.thinFrom < 0 ? bars + L.thinFrom : L.thinFrom) * bar); A.mix({ high: L.high }, from, 0.02); A.mix({ high: 20 }, from + L.thinBars * bar - Math.max(0, t - at) * (L.thinFrom >= 0), 0.004); }
    A.shine(L.air || 0, t);
    for (const [k, snd] of [['hat', 'h_hat'], ['ohat', 'h_ohat'], ['clap', 'g_clap']]) for (let i = 0; i < bars; i++) for (const q of L[k] || []) { const w = at + (i * 4 + q) * A.beat; if (w > A.now()) extras.push(A.play(snd, { when: w, gain: X.loops.gain[k] * (q % 1 ? 1 : 0.8), vary: false, tag: 'dress' })); }
    return name;
  }
  const full = () => energy >= G.need;
  function reset() { stage = 0; energy = G.startEnergy; big = live = null; high = over = false; repeats = 0; through = false; A.shine(0); }
  function open() {
    A.mix({ f_long: 1, high: 20, ...(T2 && HUSH) }, 0, 0.004); dress2 = 'plain'; warm = 0; const lead = P.on('ends') ? X.ends.countBeats * A.beat : 0, at = A.now() + 0.05 + lead; for (const k in worn) delete worn[k]; go(G.fromBar, at, false);
    if (lead) { for (let i = 0; i < X.ends.countBeats; i++) book(A.play('g_clap', { when: at - (X.ends.countBeats - i) * A.beat, gain: X.ends.count, vary: false, tag: 'count' })); for (const [q, g] of [[1, 0.5], [0.75, 0.6], [0.5, 0.75], [0.25, 0.9]]) book(A.play('e_snare', { when: at - q * A.beat, gain: G.fill * g, vary: false, tag: 'count' })); book(A.play('g_slam', { when: at, gain: 0.5, vary: false, tag: 'count' })); }
    return lead * 1000;
  }
  const left = (ms) => (T2 ? (over ? null : dropAfter(pos(A.toAudio(ms)))) : stage < G.stages.length && !over ? beatsToDrop(A.toAudio(ms)) : null);
  const dropAfter = (p) => { const s = G.stages.find((x) => x.drop > p + 0.01); return s ? (s.drop - p) * 4 : null; };
  const beatsToDrop = (t) => toDrop(G, stage, pos(t)) * 4;
  function pick(def, t) { const at = A.toAudio(t), b = A.songAt(at); return choose(G, { ready: full() && stage < G.stages.length, drop: stage < G.stages.length ? beatsToDrop(at) : Infinity, bar4: Math.ceil(b / 4 - 1e-6) * 4 - b, beats: def.beats, minLead: G.minLeadBeats, bigLead: G.bigLeadBeats, fits: G.fitsBeats }); }
  function plan(def, t) { const r = pick(def, t), end = t + r.end * D.beatMs; return { t0: end - def.beats.at(-1) * D.beatMs, end, big: r.big }; }
  const fill = (c) => { const n = c.def.beats.length, to = c.def.beats[n - 1]; if (!c.big) for (const [b, g] of [[1, 0.5], [0.75, 0.6], [0.5, 0.75], [0.25, 0.9]]) { const w = beatT(c, to - b); if (w > A.now() + 0.01) A.play('e_snare', { when: w, gain: G.fill * g, group: 'combo', tag: 'fill', vary: false }); } };
  function start(c) {
    live = c; if (!c.big) return; big = c; const T = beatT(c, c.def.beats.at(-1));
    if (T2) { wear('plain', 0, 0.15); if (!c.entry.big) { const len = Math.min(4, (T - A.now()) / A.beat - 0.1); if (len > 0.5) A.play('e_riser', { when: T - len * A.beat, gain: 0.34, dur: len * A.beat, group: 'combo', tag: 'riser' }); for (let b = 4; b > 0; b -= b > 2 ? 0.5 : 0.25) if (T - b * A.beat > A.now()) A.play('e_snare', { when: T - b * A.beat, gain: G.fill * (0.45 + 0.13 * (4 - b)), group: 'combo', tag: 'fill', vary: false }); } } // a finisher away from the song's own builds brings its own
    for (const [b, hz] of G.ride.sweep) if (T - b * A.beat > A.now()) A.mix({ high: hz }, T - b * A.beat, 0.2);
    if (!T2) A.mix({ high: 20 }, T, 0.003); // version K: the low end stays away until her press lets it back in
  }
  // the hit itself: drum and clap at once, and on the beat a short note the song is already holding, higher with every press
  function strike(c, k, at, late, fin) {
    const K = G.kit, n = c.def.beats.length, g = c.big ? K.big : 1, bars = pos(Math.max(at, A.now())) + 0.02 - G.fromBar, pcs = NOTES[Math.min(NOTES.length - 1, Math.max(0, Math.floor(bars * 2)))];
    if (fin) A.play('g_slam', { gain: c.big ? K.slam : K.slamSmall, vary: false, own: true }); else { A.play('g_punch', { gain: K.punch * (0.8 + 0.2 * (k / n)), vary: false, own: true }); A.play('g_clap', { gain: K.clap * g * (0.6 + 0.4 * (k / (n - 1))), vary: false, own: true }); }
    const want = K.climb[0] + ((K.climb[1] - K.climb[0]) * k) / (n - 1), near = (pc, w) => { let m = Math.round(w) - 6; while (m % 12 !== pc) m++; return m; }, top = near(pcs[0], want);
    for (const [m, v] of [[top, 1], [top - 12, 0.8], ...(pcs[1] === undefined ? [] : [[near(pcs[1], top - 5), 0.6]])]) A.note('saw', m, { when: late, gain: K.stab * g * v, dur: fin ? K.dur * 2.5 : K.dur, tag: 'hit' });
    A.note('pluck', top + 12, { when: late, gain: K.stab * g, tag: 'hit' });
  }
  function hit(c, k, v, t, wins) {
    const n = c.def.beats.length, at = beatT(c, c.def.beats[k]), late = at < A.now() ? 0 : at;
    A.play('e_zap' + (1 + Math.min(2, Math.floor((3 * k) / n))), { gain: G.zap, vary: false, own: true }); strike(c, k, at, late, k === n - 1);
    if (P.on('mix') && !(c.big && k === n - 1)) A.duck(X.mix.dip, 0); // the song leans back under the hit; never on the drop, which needs all of it
    if (P.on('grade') && v === 'perfect') { const pc = held(at)[0]; let m = 84; while (m % 12 !== pc) m++; A.note('pluck', m, { when: late, gain: X.grade.ting, dur: 0.5, tag: 'ting' }); }
    if (k < n - 1) { A.answer(G.answer.hit, late); if (k === n - 2) fill(c); return; }
    live = null;
    if (T2) { over = wins; if (!c.big) { if (dress2 === 'low') { warm++; wear('low', late, 0.05); } A.answer(G.answer.finish, late); A.play('crash', { when: late, gain: 0.3 }); return; }
      big = null; high = true; answered(); A.mix({ high: 20 }, late, 0.002); wear('big', late, 0.002); A.play('crash', { when: late, gain: 0.7 }); A.play('e_boom', { when: late, gain: 0.6 }); return; } // she opened the drop
    if (c.big) { big = null; energy = G.chart ? Math.min(G.need, energy + 1) : 0; repeats = 0; through = false; stage++; high = true; over = wins; A.play('crash', { when: late, gain: 0.55 }); if (P.on('enemy')) book(A.play('h_break' + (1 + ((stage - 1) % 3)), { when: beatT(c, c.def.beats[k] + 1), gain: X.enemy.break, vary: false, tag: 'break' })); return; } // the drop is already playing: the song simply went on
    energy = Math.min(G.need, energy + 1); A.answer(G.answer.finish, late); A.play('crash', { when: late, gain: 0.3 });
  }
  function fail() {
    const was = big; live = big = null; if (was) { energy = Math.max(0, energy - 1); A.mix({ high: 20 }, 0, 0.02); } A.duck(P.on('skip') ? X.skip.dip : D.flow2.missDip, 0); const scratch = () => P.on('skip') && A.play('h_scratch' + (1 + (skips++ % 2)), { gain: X.skip.gain, vary: false, tag: 'skip' }); // by the time it sounds after a lost drop, the song has already gone back to the groove
    if (T2) { if (was) { high = false; warm = 0; answered(); wear('low', 0, 0.03); } return scratch(); } // the drop she missed never comes: the song goes on from the next room until its next build
    if (G.chart) { if (was) stage++; else energy = Math.max(0, energy - 1); return scratch(); } // version J: the song never turns back
    if (stage >= G.stages.length) return scratch();
    // the song only turns back if it already went through on the strength of this combo: a missed last press is known just after its beat
    const p = pos(), s = G.stages[stage], line = A.nextBar(A.now()) - bar;
    if (gate(G, stage, p).kind !== 'wrap' && (p >= s.drop || (p >= s.build && p < s.build + 0.6 && !full()))) go(s.hold, line);
    scratch();
  }
  // just before a door or a drop: go on, or repeat the groove. A combo whose last press lands exactly there gets the benefit of the doubt.
  function tick() {
    const t = A.now(), p = pos(t); if (T2) { stage = G.stages.filter((s) => s.drop <= p + 0.01).length; const s = G.stages[stage]; if (!over && !live && s && s !== spent && p >= s.build && dress2 !== 'plain') { high = false; wear('plain', 0, 0.12); } return; }
    if (G.chart) { if (high && p > (G.stages[stage - 1]?.drop ?? 0) + 7.9) high = false; return; }
    if (over || stage >= G.stages.length) { if (p > G.toBar - 2) high = false; return; }
    const door = G.stages[stage].build; if (p >= door && !through && gate(G, stage, p).kind !== 'wrap') { if (full()) through = true; else { repeats++; go(G.stages[stage].hold, t - (p - door) * bar); return; } } // a stuck frame slept through the door
    const g = gate(G, stage, p, repeats); const left = (g.at - p) * bar; if (high && p > (G.stages[stage - 1]?.drop ?? 0) + 7.9) high = false;
    if (left > 0.1) return; const at = t + left, ends = live && Math.abs(beatT(live, live.def.beats.at(-1)) - at) < 0.05;
    if (g.kind === 'wrap') { repeats = 0; return go(g.back, at); }
    if (g.kind === 'door' ? full() || (ends && energy + 1 >= G.need) : big && ends) { through = true; return; }
    repeats = g.kind === 'door' ? repeats + 1 : 0; go(g.back, at);
  }
  // after an ordinary combo, does the enemy still have time for her turn before the big one has to start?
  const staggered = (t) => full() && stage < G.stages.length && beatsToDrop(A.toAudio(t)) < G.enemyBeats + G.rideBeats && !over;
  // Version I: the sounds of a streak move, all booked at once on the song's own beats. Every blow plays a note the song is holding, climbing to the last one
  function encore(plan, tier, T, wins) {
    over = wins; const X = D.encore[tier], K = G.kit, at0 = A.toAudio(T), at = (b) => at0 + b * A.beat, n = plan.hits.length - 1, v = X.loud, pick = (pc, w) => { let m = Math.round(w) - 6; while (m % 12 !== pc) m++; return m; };
    const put = (name, b, gain, o = {}) => at(b) > A.now() && book(A.play(name, { when: at(b), gain, vary: false, tag: 'encore', ...o })), sing = (voice, midi, b, gain, dur) => at(b) > A.now() && book(A.note(voice, midi, { when: at(b), gain, dur, tag: 'encore' }));
    put('e_riser', plan.first - Math.min(4, plan.first - 0.5), 0.3 * v, { dur: Math.min(4, plan.first - 0.5) * A.beat }); put('swing', 1, 0.4);
    plan.hits.forEach((h, i) => { const pcs = held(at(h.b)), f = i / n;
      if (h.last) { put('g_slam', h.b, K.slam * v); put('crash', h.b, 0.6); put('finisher2', h.b, 0.5 * v); put('e_boom', h.b, 0.75 * v); put('g_punch', h.b, K.punch * v); [60, 72, 84].forEach((w, j) => { const pc = pcs[j % pcs.length]; sing('saw', pick(pc, w), h.b, 0.62 * v, 1.1); if (tier >= 3) sing('choir', pick(pc, w), h.b, 0.5 * v, 1.8); }); return; }
      put('g_punch', h.b, K.punch * v * (0.75 + 0.25 * f)); put('g_clap', h.b, K.clap * v * (0.6 + 0.4 * f)); put('impact' + (1 + (i % 3)), h.b, 0.3 * v); put('e_zap' + (1 + Math.min(2, Math.floor(3 * f))), h.b, G.zap); sing('saw', pick(pcs[0], K.climb[0] + (K.climb[1] - K.climb[0]) * f), h.b, K.stab * v, K.dur); sing('pluck', pick(pcs[0], K.climb[0] + 12 + (K.climb[1] - K.climb[0]) * f), h.b, K.stab, K.dur); });
    const L = plan.last; if (tier >= 3) { for (const [b, hz] of [[2, 110], [1, 260], [0.5, 400]]) A.mix({ high: hz }, at(L - b), 0.1); A.mix({ high: 20 }, at(L), 0.003); } A.mix({ f_long: 0.42 }, at(L - (tier === 2 ? 0.75 : 1.25)), 0.05); A.mix({ f_long: 1 }, at(L) - 0.004, 0.002); // the low end holds its breath with her, then all of it lands
    const roll = tier >= 4 ? [2, 1.5, 1, 0.75, 0.5, 0.375, 0.25, 0.125] : [1, 0.75, 0.5, 0.25]; roll.forEach((b, i) => put('e_snare', L - b, G.fill * v * (0.5 + (0.6 * i) / roll.length))); high = true;
  }
  // the winning blow is the song's last drop; when the banner lands, a short phrase climbs the notes the song is holding, on its beat
  function sting(at) { const pcs = held(at), up = [0, 1, 2, 3, 4].map((i) => { let m = 60 + i * 5; while (!(pcs.length > 1 ? pcs : [pcs[0], (pcs[0] + 7) % 12]).includes(m % 12)) m++; return m; }); for (const [b, i] of X.ends.sting) for (const [v, d, g] of [['saw', 0, 1], ['pluck', 12, 1.2], ['saw', -12, 0.7]]) book(A.note(v, up[i] + d, { when: at + b * A.beat, gain: X.ends.stingGain * g * (i === 4 ? 1.2 : 0.8), dur: i === 4 ? 0.9 : 0.18, tag: 'sting' })); book(A.play('crash', { when: at + 2 * A.beat, gain: 0.45 })); book(A.play('g_slam', { when: at + 2 * A.beat, gain: 0.55, vary: false })); }
  function wind() { over = true; high = false; A.drop(extras, 0); A.windDown(X.ends.windMs / 1000); }
  const lament = () => { for (const m of [41, 53, 56, 60]) A.note('choir', m + 12, { gain: 0.32, tag: 'loss' }); A.play('g_slam', { gain: 0.45, vary: false }); }; // F minor, the song's home chord
  const finale = (win) => { over = true; A.drop(extras, 0); if (!win) { high = false; if (T2) A.mix({ k_low: 0.5, k_lift: 0 }, 0, 0.3); A.mix({ f_long: T2 ? 0.1 : 0.35, high: 300 }, 0, 0.3); } };
  return { call, noteAt: (ms) => held(A.toAudio(ms)), get wears() { return T2 ? dress2 : null; }, barAt: (ms) => pos(A.toAudio(ms)), toDrop: left, get energy() { return energy; }, steps: G.need, get stage() { return stage; }, get ready() { return full(); }, kit: G.kit, get high() { return high; }, get pos() { return pos(); }, bigNow: (id, t) => full() && pick(D.combos[id], t).big, staggered, who: 0, band: false, arrangement: 'straight', get drop() { return G.stages[stage - 1]?.drop; }, encore, quiet, reset, open, plan, start, hit, fail, finale, sting, wind, lament, tick };
}
