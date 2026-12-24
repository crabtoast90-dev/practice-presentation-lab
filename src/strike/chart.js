// Version J: the game chooses the combos. Every attack of the fight has a fixed place in the song, so the song plays once from start to end
// and never repeats or skips. Pure: no clock, no sound, no screen; the page and the balance sim both read it.
// entry = { end: the bar line its last press lands on, id, big: 1 when that bar is a drop, foe: 1 when the enemy answers it }
export const startOf = (G, combos, e) => e.end - combos[e.id].beats.at(-1) / 4;                       // bar its count starts on
export const firstOf = (G, combos, e) => startOf(G, combos, e) + combos[e.id].beats[0] / 4;           // bar of its first press
// the next attack she can still reach from `bar`. A streak move may run over some of them: those are skipped, a drop never is (the check proves it)
export const nextEntry = (G, combos, bar, leadBeats = G.leadBeats) => G.chart.find((e) => firstOf(G, combos, e) >= bar + leadBeats / 4 - 1e-6) || null;
// where the fight stands after an attack, in bars: when she is free to begin the next one
export const freeAfter = (G, e, foe) => e.end + (foe ? G.foe.at + G.foe.beats : G.restBeats) / 4;
// ---- version K: a rhythm she has not met is played to her first, and until there is room for that it is not dealt (a drop is dealt regardless)
// call = its presses, some beats early. The shortest shift that keeps it on the same side of the beat; with little room the last note is left out, because your own first press falls there
export function callFor(G, def, first, free, seen) { // first = bar of its first press, free = bar the last attack ended on, seen = times met
  if (seen >= G.call.times) return null; const b0 = def.beats[0], span = def.beats.at(-1) - b0, room = (first - free) * 4 - G.call.after;
  const whole = 2 * Math.floor(span / 2) + 2, tight = 2 * Math.ceil(span / 2), shift = room >= whole ? whole : room >= tight ? tight : 0;
  return shift ? { from: first - shift / 4, beats: def.beats.map((b) => b - b0).filter((b) => b < shift) } : null;
}
export const nextNew = (G, combos, bar, met) => { // bar = when she is free again
  const E = bar - G.restBeats / 4; return G.chart.find((e) => { const first = firstOf(G, combos, e); return first >= bar + G.leadBeats / 4 - 1e-6 && (e.big || met[e.id] || callFor(G, combos[e.id], first, E, 0)); }) || null; };
