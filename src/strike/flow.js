// Rounds 2 and 3 of the Strike test: attacks that stay inside the music. The song never jumps, stops or changes tune.
// C: every sound an attack adds is in the band's own instruments, on the chord the band is playing at that moment.
// D: her own electronic track. A combo is its build-up, the finisher is its drop. In a tag team her partner has a band
//    version of the same song (same beat, same bars, same chords), and the two hand over on a bar line.
// E: D's song in parts. Finished combos add parts for the rest of the fight, a miss takes a step back, the enemy changes nothing.
export function createFlow(D, A, now) {
  const F = D.flow2, S = D.sound; let kind = null, who = 0, dropUntil = null, energy = 0, since = 0; // energy = round 3's step; since = when the last drop began
  const band = () => kind === 'C' || who === 1;               // are the hits played by a band or by synths?
  const E = F.E, ZERO = Object.fromEntries([...Object.keys(E.top.at(-1)), ...Object.keys(E.rest.at(-1))].map((p) => [p, 0]));
  const arr = () => (kind === 'C' ? 'C' : who ? 'r' : 'e');   // which arrangement is sounding
  const scale = (l, k) => Object.fromEntries(Object.entries(l).map(([p, v]) => [p, v * k]));
  const cfg = () => { // the mixes in force now; in version E they come from the fight's energy
    if (kind !== 'E') return F[arr()];
    const rest = E.rest[energy], lean = scale(rest, E.buildLean);
    return { rest, start: { ...lean, high: E.high[0] }, startTau: E.startTau, climb: E.high.slice(1).map((high) => ({ ...lean, high })), low: E.low, gap: E.gap[energy] };
  };
  const chord = (t) => { const tab = F.chords[arr()], b = A.songAt(t) + 0.02; return F.tones[tab[((Math.floor(b / 2) % tab.length) + tab.length) % tab.length]]; };
  const levels = (l) => (kind === 'C' ? l : kind === 'E' ? { ...ZERO, high: 20, ...l } : { e_verse: 0, e_drop: 0, r_verse: 0, r_drop: 0, high: 20, ...l });
  const mix = (l, at, tau) => A.mix(levels(l), at, tau);
  // the chord tone nearest the wanted height, always above the note before it, so a combo climbs whatever the chord is
  const tone = (pcs, want, above = 0) => { let best = null; for (let m = Math.max(40, above + 1); m < 100; m++) if (pcs.includes(m % 12) && (best === null || Math.abs(m - want) < Math.abs(best - want))) best = m; return best; };

  function reset(k) { kind = k; who = 0; dropUntil = null; energy = 0; }
  function open() { A.playFrom(0, A.now() + 0.05, 0.012, kind === 'C' ? 'chorus' : kind === 'E' ? 'layers' : 'own'); mix(cfg().rest, 0, 0.02); }

  // when a combo runs: its last press falls on the first beat of a bar, soon enough to feel instant and late enough to be ready
  function plan(def, t) {
    const n = def.beats.at(-1), first = def.beats[0], ms = D.beatMs, lead = F.minLeadMs + (n - first) * ms;
    const at = A.nextBar(A.toAudio(t + lead)), T = A.toHeard(at); return { t0: T - n * ms, end: T };
  }
  const grow = () => (kind === 'E' ? E.rise[energy] : 1);
  const beatT = (c, b) => A.toAudio(c.t0 + b * D.beatMs);
  function start(c) {
    c.last = 0; c.top = 0; c.rise = false; c.settle = 0;
    const at = dropUntil ? c.settle = Math.max(A.nextBar(A.toAudio(now()) + 0.03), kind === 'E' ? since + E.holdBars * A.bar : 0) : A.nextBar(A.toAudio(now()) + 0.03, 1); dropUntil = null; // a song still at its height finishes its bar first
    if (kind === 'E') { mix(cfg().start, at, cfg().startTau); between(c, 0); } // the lead-in before the first press. C and D were scored without it, so they stay without it
  }
  // what the attack adds between this press and the next. Booked one press ahead, so a miss takes it back.
  function between(c, k) {
    const bs = c.def.beats, n = bs.length; if (k >= n) return; const to = bs[k], from = k ? bs[k - 1] : Math.max(0, to - 2), t = A.toAudio(now()) + 0.01;
    const put = (name, b, gain, tag) => { const w = beatT(c, b); if (w > t) A.play(name, { when: w, gain, group: 'combo', tag, vary: false }); };
    if (band()) { // a short drum pickup into every press
      put('taiko2', to - 0.5, F.pickup * (0.7 + 0.1 * k), 'fill'); put('taiko2', to - 0.25, F.pickup * (0.9 + 0.1 * k), 'fill');
      if (k === n - 1) for (const b of [1, 0.75]) put('taiko1', to - b, F.pickup, 'fill');
    } else { // a snare roll that doubles its speed as the combo climbs
      const step = F.roll[Math.min(F.roll.length - 1, Math.floor((k / (n - 1)) * (F.roll.length - 1) + 0.5))];
      for (let b = from + (k ? step : 0); b < to - (k === n - 1 ? F.gapBeats : 0) - 1e-6; b += step) put('e_snare', b, F.rollGain * grow() * (0.55 + 0.45 * ((b - bs[0] + 2) / (bs[n - 1] - bs[0] + 2))), 'fill');
      const left = bs[n - 1] - (k ? bs[k - 1] : from); if (!c.rise && k && left <= 4) { c.rise = true; const w = Math.max(t, beatT(c, bs[n - 1] - left)); A.play('e_riser', { when: w, from: Math.max(0, 1.6 - (beatT(c, bs[n - 1]) - w)), gain: F.riser * grow(), group: 'combo', tag: 'riser', vary: false }); }
    }
    // the breath before the finisher: the music holds back for a moment, then the last blow brings it in
    if (k === n - 1) { const g = cfg().gap; A.duck({ to: g.to, holdMs: g.beats * D.beatMs + D.press.halfWindowMs + 25, backMs: 60 }, beatT(c, to - g.beats)); }
  }
  function hit(c, k, v, t, wins) {
    const n = c.def.beats.length, fin = k === n - 1, at = beatT(c, c.def.beats[k]), late = at < A.now() ? 0 : at, pcs = chord(Math.max(at, A.now())), H = cfg();
    const top = (c.top = tone(pcs, F.climb[c.id][k], c.top)), under = [tone(pcs, top - 4 - 1, top - 9) ?? top - 12]; const lo = tone(pcs, under[0] - 4, under[0] - 9); if (lo && lo < under[0]) under.push(lo);
    const notes = [top, ...under.filter((m) => m < top)], g = F.hitGain * (0.85 + 0.15 * (k / (n - 1)));
    if (band()) { for (const m of notes) A.note('brass', m, { when: late, gain: g * F.brass, tag: 'hit' }); A.note('str', top + 12, { when: late, gain: g * 0.5, tag: 'hit' }); }
    else { A.play('e_zap' + (1 + Math.min(2, Math.floor((3 * k) / n))), { gain: F.zap, vary: false }); for (const m of notes) A.note('saw', m, { when: late, gain: g * F.saw, tag: 'hit' }); A.note('pluck', top + 12, { when: late, gain: g * 0.55, tag: 'hit' }); }
    if (v === 'perfect') A.note(band() ? 'bell' : 'pluck', top + (band() ? 12 : 24), { when: late, gain: 0.5, tag: 'hit' });
    if (!fin) { mix(H.climb[Math.min(H.climb.length - 1, Math.round((k / (n - 2 || 1)) * (H.climb.length - 1)))], Math.max(late, c.settle), 0.03); between(c, k + 1); return; }
    // the finisher: same song, same place in it, now at full height
    A.unduck(late); if (kind === 'E') { energy = Math.min(E.steps, energy + 1); since = at; }
    mix(kind === 'E' ? E.top[wins ? E.steps + 1 : energy] : H.top, late, 0.004); dropUntil = at + (kind === 'E' ? Infinity : F.topBars[arr()] * A.bar);
    A.play(band() ? 'crash' : 'e_boom', { when: late, gain: band() ? 0.8 : 0.9, vary: false }); if (!band()) A.play('crash', { when: late, gain: 0.45 });
    // the reward: a run up the chord after the blow, then the band answers on the next two bars
    const base = tone(pcs, 72); let m = base - 1; for (let i = 0; i < 6; i++) { const w = at + (1 + i * 0.25) * A.beat; m = tone(chord(w), m + 3, m); A.note(band() ? 'bell' : 'pluck', m, { when: w, gain: F.reward * (0.6 + 0.08 * i), group: 'combo', tag: 'reward' }); }
    if (band()) for (const b of [0, 1]) { const w = at + b * A.bar, p = chord(w); let x = 58; for (let i = 0; i < 3; i++) { x = tone(p, x + 3, x); A.note('horn', x, { when: b ? w : late, gain: F.answer * (b ? 0.8 : 1), dur: 1.3, group: 'combo', tag: 'answer' }); } }
  }
  function fail(wins) {
    if (kind === 'E') { // one step back, not a reset; and if the presses before the miss already won the fight, no penalty at all
      A.unduck(0); dropUntil = null; if (wins) { mix(E.top.at(-1), A.nextBar(A.now() + 0.03), 0.004); return; }
      energy = Math.max(0, energy - 1); A.duck(F.missDip, 0); mix(energy ? scale(E.top[energy], E.afterMiss) : E.rest[0], 0, 0.12); return;
    }
    A.unduck(0); A.duck(F.missDip, 0); mix(cfg().rest, 0, 0.12); dropUntil = null;
  }  // the song carries on: a stumble, not a stop
  // the other fighter steps in: the song changes players on the next bar line, with a fill into it
  function handover(t) {
    who = 1 - who; const at = A.nextBar(A.toAudio(t) + D.tag.swapMs / 1000 + 0.05); mix(cfg().top, at, 0.02); dropUntil = at + F.enterBars * A.bar;
    for (const [b, g] of [[1, 0.5], [0.75, 0.6], [0.5, 0.75], [0.25, 0.9]]) if (at - b * A.beat > A.now()) A.play(who ? 'taiko2' : 'e_snare', { when: at - b * A.beat, gain: g * 0.6, group: 'combo', tag: 'handover', vary: false }); A.play('crash', { when: at, gain: 0.4, group: 'combo', tag: 'handover' });
    return A.toHeard(at);
  }
  function tick() { if (dropUntil && A.now() > dropUntil - 0.06) { mix(cfg().rest, dropUntil, 0.05); dropUntil = null; } }
  const finale = (win) => { dropUntil = null; mix(win ? (kind === 'E' ? E.top.at(-1) : cfg().top) : cfg().low, 0, win ? 0.05 : 0.3); };
  return { steps: E.steps, get energy() { return kind === 'E' ? energy : null; }, reset, open, plan, start, hit, fail, handover, tick, finale, chord, get who() { return who; }, get band() { return band(); }, get arrangement() { return arr(); }, get high() { return !!dropUntil; } };
}
