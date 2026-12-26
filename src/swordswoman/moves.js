// What she does at each named moment. Angles in degrees, distances in metres; she faces +z, her left is +x.
// hips px py pz (from the stance), hy hp hr; chest cy cp cr; look ly lp (+ is down)
// hands: ga 0 hanging, 90 straight ahead, 180 overhead; gz to her left; gr how far from the shoulders. blade: be 0 level ahead, 90 up, 180 level behind; ba to her left. tilt leans the whole cut (+ falls from her right to her left)
// el er swing the elbows out; lh rh lift a heel
export const STANCE = { px: 0, py: -.075, pz: 0, hy: -28, hp: 4, hr: 0, cy: -16, cp: 6, cr: 0, ly: 0, lp: 3, ga: 38, gz: -6, gr: .43, be: 50, ba: 9, tilt: 0, el: 0, er: 0, lh: 0, rh: 14 };
export const FEET = { L: { x: .11, z: .27, yaw: 8 }, R: { x: -.13, z: -.21, yaw: -38 } };     // where the ball of each foot stands
export const LAGS = { words: 1, video: 0, combo: 0 };                             // the two studied moves carry their own delays, read off the clips part by part

// Version from words: BRIEF-W.md, written before any clip was made.
const words = {
  keys: [
    { at: 'start', ...STANCE },
    { at: 'shift', pz: -.07, py: -.10, hy: -36, cy: -30, cp: 2, ga: 50, gr: .44, be: 62 },
    { at: 'lift', pz: -.10, py: -.10, hy: -42, cy: -38, cp: -6, lp: -2, ga: 118, gr: .46, be: 92, ba: 4, el: 15, er: 15, lh: 18, rh: 6 },
    { at: 'top', pz: -.09, py: -.05, hy: -38, cy: -34, cp: -14, lp: 0, ga: 172, gr: .40, be: 208, ba: 0, el: 25, er: 25, lh: 0, rh: 6 },
    { at: 'go', pz: .04, py: -.05, hy: -14, cy: -22, cp: -8, ga: 170, gr: .42, be: 200 },
    { at: 'over', pz: .15, py: -.09, hy: 0, cy: -6, cp: 10, ga: 140, gr: .48, be: 122 },
    { at: 'hit', pz: .22, py: -.14, hy: 8, cy: 6, cp: 26, lp: 12, ga: 92, gr: .53, be: 22, ba: 0, el: 0, er: 0, rh: 34 },
    { at: 'low', pz: .25, py: -.18, hy: 12, cy: 12, cp: 38, ga: 58, gr: .53, be: -28, ba: 2, rh: 42 },
    { at: 'drag', pz: .27, py: -.20, hy: 13, cy: 15, cp: 43, lp: 14, ga: 48, gr: .52, be: -40, rh: 46 },
    { at: 'sag', pz: .28, py: -.19, hy: 12, cy: 14, cp: 42, ga: 47, gr: .51, be: -36, ba: 4 },
    { at: 'push', pz: .16, py: -.15, hy: -4, cy: 4, cp: 30, lp: 8, ga: 44, gr: .47, be: -14, rh: 24 },
    { at: 'back', pz: .02, py: -.10, hy: -24, cy: -12, cp: 12, lp: 4, ga: 39, gr: .43, be: 34, ba: 9 },
    { at: 'end', ...STANCE },
  ],
  steps: [{ foot: 'L', off: 'stepOff', on: 'stepOn', x: .10, z: .60, yaw: 4, lift: .09 }, { foot: 'L', off: 'homeOff', on: 'homeOn', ...FEET.L, lift: .06 }],
};
// Version from video: every pose here was measured on the reference clip (tools/swordswoman/study), then corrected by hand.
const video = {
  keys: [
    { at: 'start', ...STANCE },
    { at: 'brace', px: -.04, py: -.07, pz: -.04, hy: -37, hp: 7, hr: 0, cy: -30, cp: 10, cr: -2, ly: 4, lp: 18, ga: 47, gz: -10, gr: .47, be: 56, ba: 5, el: -3, er: 4 },
    { at: 'raise', px: -.01, py: -.06, pz: -.10, hy: -42, hp: 6, hr: -1, cy: -40, cp: 9, cr: 1, ly: 6, lp: 22, ga: 51, gz: -21, gr: .44, be: 84, ba: 4, el: -16, er: 7 },
    { at: 'high', px: .05, py: -.04, pz: -.12, hy: -47, hp: 4, hr: -1, cy: -51, cp: 9, cr: -1, ly: 7, lp: 27, ga: 74, gz: -17, gr: .43, be: 94, ba: -3, el: -30, er: 12 },
    { at: 'past', px: .07, py: -.04, pz: -.14, hy: -47, hp: 1, hr: 0, cy: -49, cp: 4, cr: 2, ly: 6, lp: 29, ga: 112, gz: -10, gr: .41, be: 140, ba: -5, el: -20, er: 9 },
    { at: 'back', px: .06, py: -.05, pz: -.14, hy: -34, hp: 2, hr: 1, cy: -37, cp: 3, cr: -3, ly: 4, lp: 27, ga: 155, gz: -2, gr: .39, be: 171, ba: -11, el: -2, er: 5 },
    { at: 'hang', px: .01, py: -.07, pz: -.14, hy: -29, hp: 2, hr: 1, cy: -24, cp: 6, cr: -3, ly: 2, lp: 29, ga: 175, gz: -2, gr: .47, be: 239, ba: -3, el: 4, er: 9 },
    { at: 'coil', px: -.12, py: -.11, pz: -.06, hy: -22, hp: 2, hr: 0, cy: -15, cp: 11, cr: -6, ly: 1, lp: 25, ga: 177, gz: 2, gr: .37, be: 229, ba: 8, el: 4, er: 7 },
    { at: 'go', px: -.14, py: -.12, pz: .02, hy: -2, hp: 1, hr: 0, cy: -9, cp: 15, cr: -6, ly: 3, lp: 32, ga: 149, gz: 12, gr: .46, be: 178, ba: 14, el: 6, er: 4 },
    { at: 'over', px: -.15, py: -.12, pz: .07, hy: 14, hp: 2, hr: -1, cy: 1, cp: 21, cr: -5, ly: 10, lp: 38, ga: 122, gz: 7, gr: .50, be: 126, ba: 6, el: 7, er: 2 },
    { at: 'fall', px: -.17, py: -.10, pz: .14, hy: 30, hp: 2, hr: -1, cy: 19, cp: 24, cr: -4, ly: 24, lp: 44, ga: 83, gz: 11, gr: .51, be: 65, ba: 2, el: 4, er: 2 },
    { at: 'hit', px: -.20, py: -.11, pz: .22, hy: 46, hp: 2, hr: -1, cy: 33, cp: 31, cr: -1, ly: 39, lp: 47, ga: 44, gz: 0, gr: .55, be: 6, ba: 3, el: 3, er: 1 },
    { at: 'low', px: -.22, py: -.14, pz: .29, hy: 57, hp: 2, hr: -1, cy: 39, cp: 39, cr: 3, ly: 48, lp: 48, ga: 20, gz: -8, gr: .58, be: -28, ba: -2, el: 2, er: 1 },
    { at: 'bite', px: -.22, py: -.18, pz: .35, hy: 63, hp: 7, hr: 1, cy: 41, cp: 50, cr: 6, ly: 57, lp: 50, ga: 5, gz: -5, gr: .58, be: -33, ba: -8, el: -1, er: 1 },
    { at: 'sag', px: -.17, py: -.13, pz: .38, hy: 59, hp: 12, hr: -1, cy: 41, cp: 57, cr: 6, ly: 64, lp: 43, ga: 7, gz: -5, gr: .59, be: -32, ba: -6, el: -6, er: 3 },
    { at: 'gather', px: -.15, py: -.12, pz: .34, hy: 47, hp: 2, hr: -1, cy: 37, cp: 49, cr: 7, ly: 58, lp: 49, ga: 9, gz: -7, gr: .58, be: -34, ba: -2, el: 0, er: 1 },
    { at: 'lift', px: -.08, py: -.07, pz: .20, hy: 41, hp: 0, hr: -2, cy: 30, cp: 34, cr: 5, ly: 51, lp: 55, ga: 23, gz: -7, gr: .56, be: -26, ba: 5, el: 3, er: 0 },
    { at: 'pull', px: -.06, py: -.02, pz: .09, hy: 25, hp: 2, hr: 2, cy: 14, cp: 23, cr: -1, ly: 42, lp: 47, ga: 38, gz: -2, gr: .54, be: -3, ba: 10, el: -3, er: -5 },
    { at: 'turn', px: -.09, py: -.03, pz: -.01, hy: -11, hp: 3, hr: 4, cy: -11, cp: 14, cr: 2, ly: 34, lp: 35, ga: 52, gz: 2, gr: .52, be: 27, ba: 11, el: -6, er: -1 },
    { at: 'ready', px: -.08, py: -.03, pz: -.05, hy: -29, hp: 1, hr: 1, cy: -28, cp: 7, cr: 0, ly: 30, lp: 29, ga: 50, gz: -2, gr: .48, be: 48, ba: 13, el: -2, er: -4 },
    { at: 'end', ...STANCE },
  ],
  steps: [
    { foot: 'R', off: 'backOff', on: 'backOn', x: -.11, z: -.36, yaw: -38, lift: .04 }, { foot: 'R', off: 'passOff', on: 'passOn', x: -.05, z: .72, yaw: 30, lift: .09 }, { foot: 'R', off: 'homeOff', on: 'homeOn', ...FEET.R, lift: .07 },
    { foot: 'L', off: 'pivotOff', on: 'pivotOn', x: .14, z: .20, yaw: 55, lift: .02, tip: 0 }, { foot: 'L', off: 'unpivotOff', on: 'unpivotOn', ...FEET.L, lift: .02, tip: 0 },
  ],
};
// Two quick cuts, from their own clip: down from her right shoulder on a passing step, then flat across and round to her left.
const combo = {
  keys: [
    { at: 'start', ...STANCE },
    { at: 'lift', px: -.08, py: -.07, pz: -.02, hy: -38, hp: 6, hr: 0, cy: -38, cp: 7, cr: -2, ly: 2, lp: 12, ga: 60, gz: -12, gr: .41, be: 77, ba: -2, el: -8, er: 6 },
    { at: 'high', px: -.08, py: -.08, pz: .01, hy: -41, hp: 8, hr: 0, cy: -45, cp: 9, cr: -4, ly: 8, lp: 11, ga: 86, gz: -17, gr: .38, be: 110, ba: -8, el: -13, er: 6 },
    { at: 'back', px: -.09, py: -.09, pz: .07, hy: -37, hp: 7, hr: 0, cy: -44, cp: 10, cr: -6, ly: 12, lp: 11, ga: 134, gz: -11, gr: .40, be: 153, ba: -14, el: -2, er: 6 },
    { at: 'coil', px: -.08, py: -.09, pz: .13, hy: -21, hp: 7, hr: -1, cy: -35, cp: 14, cr: -4, ly: 11, lp: 15, ga: 138, gz: -9, gr: .50, be: 159, ba: -9, el: -3, er: 3 },
    { at: 'go', px: -.10, py: -.09, pz: .19, hy: 3, hp: 6, hr: 0, cy: -12, cp: 13, cr: 1, ly: 13, lp: 18, ga: 114, gz: -4, gr: .52, be: 128, ba: 5, el: -12, er: 2 },
    { at: 'over', px: -.12, py: -.08, pz: .26, hy: 23, hp: 3, hr: 0, cy: 6, cp: 9, cr: 5, ly: 16, lp: 21, ga: 74, gz: -10, gr: .54, be: 54, ba: -16, el: -14, er: 1 },
    { at: 'hit1', px: -.14, py: -.09, pz: .32, hy: 38, hp: 2, hr: 0, cy: 22, cp: 8, cr: 5, ly: 20, lp: 26, ga: 46, gz: -7, gr: .56, be: -5, ba: 16, el: -10, er: 0 },
    { at: 'low', px: -.15, py: -.11, pz: .35, hy: 46, hp: 2, hr: 1, cy: 30, cp: 12, cr: 4, ly: 23, lp: 30, ga: 30, gz: -14, gr: .56, be: -31, ba: 14, el: -6, er: 0 },
    { at: 'drag', px: -.14, py: -.15, pz: .40, hy: 52, hp: 2, hr: 2, cy: 36, cp: 20, cr: 5, ly: 32, lp: 37, ga: 16, gz: -23, gr: .55, be: -39, ba: 2, el: -1, er: 1 },
    { at: 'turn', px: -.13, py: -.15, pz: .42, hy: 51, hp: 2, hr: 1, cy: 35, cp: 20, cr: 7, ly: 36, lp: 39, ga: 15, gz: -22, gr: .53, be: -30, ba: -24, el: 1, er: 5 },
    { at: 'loop', px: -.11, py: -.14, pz: .45, hy: 47, hp: 2, hr: 2, cy: 27, cp: 20, cr: 9, ly: 37, lp: 39, ga: 37, gz: -21, gr: .52, be: -16, ba: -75, el: 1, er: 10 },
    { at: 'draw', px: -.11, py: -.12, pz: .47, hy: 45, hp: 1, hr: 3, cy: 19, cp: 18, cr: 10, ly: 41, lp: 39, ga: 63, gz: -14, gr: .50, be: -5, ba: -103, el: -2, er: 10 },
    { at: 'load', px: -.10, py: -.11, pz: .48, hy: 55, hp: 2, hr: 3, cy: 31, cp: 15, cr: 13, ly: 56, lp: 34, ga: 82, gz: 13, gr: .53, be: -2, ba: -91, el: -8, er: 13 },
    { at: 'swing', px: -.09, py: -.11, pz: .46, hy: 63, hp: 2, hr: 2, cy: 55, cp: 12, cr: 10, ly: 65, lp: 27, ga: 85, gz: 40, gr: .53, be: -2, ba: -54, el: -9, er: 11 },
    { at: 'lash', px: -.09, py: -.10, pz: .46, hy: 72, hp: 3, hr: 2, cy: 74, cp: 11, cr: 9, ly: 69, lp: 25, ga: 85, gz: 66, gr: .53, be: -4, ba: -24, el: -10, er: 12 },
    { at: 'hit2', px: -.08, py: -.11, pz: .46, hy: 85, hp: 2, hr: 2, cy: 99, cp: 9, cr: 10, ly: 73, lp: 25, ga: 86, gz: 90, gr: .55, be: -6, ba: 24, el: -11, er: 14 },
    { at: 'past', px: -.07, py: -.11, pz: .47, hy: 97, hp: 2, hr: 2, cy: 123, cp: 7, cr: 12, ly: 76, lp: 26, ga: 86, gz: 107, gr: .57, be: -5, ba: 72, el: -11, er: 14 },
    { at: 'reach', px: -.05, py: -.14, pz: .49, hy: 119, hp: 2, hr: 3, cy: 145, cp: 7, cr: 11, ly: 77, lp: 26, ga: 90, gz: 116, gr: .56, be: -3, ba: 152, el: -1, er: 5 },
    { at: 'hold', px: -.02, py: -.15, pz: .50, hy: 124, hp: 3, hr: 3, cy: 143, cp: 10, cr: 10, ly: 77, lp: 27, ga: 87, gz: 112, gr: .56, be: -1, ba: 142, el: 15, er: 8 },
    { at: 'ease', px: -.04, py: -.15, pz: .48, hy: 121, hp: 4, hr: 2, cy: 143, cp: 12, cr: 10, ly: 68, lp: 26, ga: 81, gz: 113, gr: .56, be: -10, ba: 151, el: 13, er: 5 },
    { at: 'drop', px: .02, py: -.10, pz: .38, hy: 99, hp: 5, hr: 0, cy: 110, cp: 21, cr: 14, ly: 52, lp: 30, ga: 63, gz: 100, gr: .53, be: -23, ba: 92, el: 18, er: 6 },
    { at: 'sweep', px: .08, py: -.03, pz: .25, hy: 67, hp: 5, hr: -4, cy: 57, cp: 25, cr: 7, ly: 44, lp: 37, ga: 38, gz: 50, gr: .54, be: -22, ba: 43, el: 7, er: 5 },
    { at: 'round', px: .04, py: -.04, pz: .16, hy: 33, hp: 3, hr: -3, cy: 26, cp: 17, cr: 1, ly: 36, lp: 35, ga: 37, gz: 16, gr: .56, be: -3, ba: 12, el: 1, er: 1 },
    { at: 'ready', px: -.01, py: -.06, pz: .07, hy: -9, hp: 2, hr: 0, cy: -3, cp: 11, cr: 0, ly: 29, lp: 26, ga: 53, gz: 8, gr: .53, be: 38, ba: 2, el: 0, er: 3 },
    { at: 'end', ...STANCE },
  ],
  steps: [
    { foot: 'R', off: 'passOff', on: 'passOn', x: .02, z: .77, yaw: 36, lift: .09 }, { foot: 'R', off: 'followOff', on: 'followOn', x: .05, z: .82, yaw: 68, lift: .02, tip: 0 }, { foot: 'R', off: 'homeOff', on: 'homeOn', ...FEET.R, lift: .08 },
    { foot: 'L', off: 'pivotOff', on: 'pivotOn', x: .13, z: .21, yaw: 50, lift: .02, tip: 0 }, { foot: 'L', off: 'spinOff', on: 'spinOn', x: .13, z: .18, yaw: 115, lift: .02, tip: 0 }, { foot: 'L', off: 'unspinOff', on: 'unspinOn', ...FEET.L, lift: .02, tip: 0 },
  ],
};
export const MOVES = { words, video, combo };
