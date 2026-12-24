// Version J: the game chooses the combos. Every attack of the fight has a fixed place in the song, so the song plays once from start to end
// and never repeats or skips. Pure: no clock, no sound, no screen; the page and the balance sim both read it.
// entry = { end: the bar line its last press lands on, id, big: 1 when that bar is a drop, foe: 1 when the enemy answers it }
export const startOf = (G, combos, e) => e.end - combos[e.id].beats.at(-1) / 4;                       // bar its count starts on
export const firstOf = (G, combos, e) => startOf(G, combos, e) + combos[e.id].beats[0] / 4;           // bar of its first press
// the next attack she can still reach from `bar`. A streak move may run over some of them: those are skipped, a drop never is (the check proves it)
export const nextEntry = (G, combos, bar, leadBeats = G.leadBeats) => G.chart.find((e) => firstOf(G, combos, e) >= bar + leadBeats / 4 - 1e-6) || null;
// where the fight stands after an attack, in bars: when she is free to begin the next one
export const freeAfter = (G, e, foe) => e.end + (foe ? G.foe.at + G.foe.beats : G.restBeats) / 4;
