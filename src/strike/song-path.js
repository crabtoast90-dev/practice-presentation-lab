// Where the song goes in version G. Pure: positions are bars of the song, no clock and no sound, so the balance sim uses it too.
// The song runs in its own order. Each stage ends in a build and a drop. At the build's door it asks one thing: is energy full?
// If not, the groove before the door repeats a whole phrase; a second time in a row it goes back further where it can. If a build ends without its big combo, the song returns to that groove.
export const stageOf = (G, bar) => { const i = G.stages.findIndex((s) => bar < s.drop - 1e-6); return i < 0 ? G.stages.length : i; };
const wrapping = (s, bar) => s.wrap && bar > s.drop - 1e-6; // version I: this stage lies earlier in the song; play on to `wrap`, then go back
export const toDrop = (G, stage, bar) => { const s = G.stages[stage]; return wrapping(s, bar) ? s.wrap - bar + s.drop - s.hold : s.drop - bar; }; // bars left until this stage's drop, if energy is full by the door
// the next bar where the song has to choose, and where it goes if the answer is no
export const gate = (G, stage, bar, repeats = 0) => { const s = G.stages[stage]; return !s ? null : wrapping(s, bar) ? { kind: 'wrap', at: s.wrap, back: s.hold } : bar < s.build - 1e-6 ? { kind: 'door', at: s.build, back: (repeats && s.far) || s.hold } : { kind: 'drop', at: s.drop, back: s.hold }; };
// Which combo is this? With full energy it is the big one, unless another ordinary one still fits before the build has to be ridden.
// Times in beats from now. Returns the beat its last press lands on.
export function choose(G, { ready, drop, bar4, beats, minLead, bigLead, fits }) { // drop, bar4: beats to the drop / to the next bar line
  const span = beats.at(-1) - beats[0], need = minLead + span, line = bar4 + 4 * Math.max(0, Math.ceil((need - bar4) / 4 - 1e-6));
  if (!ready || drop < bigLead + span - 1e-6) return { big: false, end: line };
  return drop >= need && line + fits + 1e-6 < drop ? { big: false, end: line } : { big: true, end: drop };
}
