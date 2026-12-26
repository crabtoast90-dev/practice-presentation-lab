// The one table of times (seconds). Every move reads its moments from here by name; nothing is timed anywhere else.
export const LENGTH = { stance: 3.2, words: 2.3, video: 2.9, combo: 3.1, hurt: 2.4 };
export const TIMES = {
  words: { start: 0, shift: .22, lift: .46, top: .70, go: .80, over: .88, hit: .96, low: 1.05, drag: 1.16, sag: 1.30, push: 1.52, back: 1.80, end: 2.16, stepOff: .72, stepOn: .94, homeOff: 1.46, homeOn: 1.74 },
  video: { start: 0, brace: .123, raise: .247, high: .37, past: .525, back: .679, hang: .895, coil: 1.08, go: 1.205, over: 1.289, fall: 1.373, hit: 1.456, low: 1.54, bite: 1.591, sag: 1.746, gather: 1.9, lift: 2.06, pull: 2.251, turn: 2.411, ready: 2.602, backOff: 0, backOn: .154, passOff: 1.08, passOn: 1.456, pivotOff: 1.08, pivotOn: 1.498, homeOff: 2.028, homeOn: 2.347, unpivotOff: 2.347, unpivotOn: 2.634, end: 2.9 },
  combo: { start: 0, lift: .143, high: .215, back: .323, coil: .43, go: .514, over: .599, hit1: .683, low: .768, drag: .905, turn: 1.033, loop: 1.128, draw: 1.214, load: 1.339, swing: 1.41, lash: 1.452, hit2: 1.493, past: 1.535, reach: 1.66, hold: 1.789, ease: 1.9, drop: 2.12, sweep: 2.34, round: 2.56, ready: 2.8, passOff: .287, passOn: .641, pivotOff: .323, pivotOn: .683, spinOff: 1.267, spinOn: 1.535, followOff: 1.303, followOn: 1.577, unspinOff: 1.94, unspinOn: 2.66, homeOff: 2.18, homeOn: 2.7, end: 3.1 },
  hurt: { start: 0, knock: .05, snap: .11, arch: .18, fling: .30, fold: .42, stagger: .55, sink: .70, low: .85, hold: 1.05, rise: 1.24, push: 1.48, pass: 1.67, set: 1.90, ready: 2.15, backOff: .24, backOn: .52, turnOff: .46, turnOn: .74, homeOff: 1.48, homeOn: 1.90, unturnOff: 1.84, unturnOn: 2.18, end: 2.4 },
};
// Force travels: how long after the legs each part of her follows.
export const LAG = { hips: 0, chest: .035, head: .05, arms: .065, blade: .095 };
// The moments a blow lands.
export const HITS = { words: ['hit'], video: ['hit'], combo: ['hit1', 'hit2'], hurt: ['arch'] };
