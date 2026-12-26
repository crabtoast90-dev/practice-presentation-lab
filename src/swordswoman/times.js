// The one table of times (seconds). Every move reads its moments from here by name; nothing is timed anywhere else.
export const LENGTH = { stance: 3.2, words: 2.3, video: 2.3, combo: 2.3 };
export const TIMES = {
  words: { start: 0, shift: .22, lift: .46, top: .70, go: .80, over: .88, hit: .96, low: 1.05, drag: 1.16, sag: 1.30, push: 1.52, back: 1.80, end: 2.16, stepOff: .72, stepOn: .94, homeOff: 1.46, homeOn: 1.74 },
  video: {},
  combo: {},
};
// Force travels: how long after the legs each part of her follows.
export const LAG = { hips: 0, chest: .035, head: .05, arms: .065, blade: .095 };
// The moments a blow lands.
export const HITS = { words: ['hit'], video: ['hit'], combo: ['hit1', 'hit2'] };
