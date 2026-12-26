// What she does at each named moment. Angles in degrees, distances in metres; she faces +z, her left is +x.
// hips px py pz (from the stance), hy hp hr; chest cy cp cr; look ly lp (+ is down)
// hands: ga 0 hanging, 90 straight ahead, 180 overhead; gz to her left; gr how far from the shoulders. blade: be 0 level ahead, 90 up, 180 level behind; ba to her left. tilt leans the whole cut (+ falls from her right to her left)
// dr how low on her the hands aim their backs (it keeps the sword from rolling over in the grip)
// el er swing the elbows out; lh rh lift a heel
export const STANCE = { px: 0, py: -.075, pz: 0, hy: -28, hp: 4, hr: 0, cy: -16, cp: 6, cr: 0, ly: 0, lp: 3, ga: 38, gz: -6, gr: .43, be: 50, ba: 9, tilt: 0, dr: .10, el: 0, er: 0, lh: 0, rh: 14 };
export const FEET = { L: { x: .11, z: .27, yaw: 8 }, R: { x: -.13, z: -.21, yaw: -38 } };     // where the ball of each foot stands
export const LAGS = { words: 1, video: 0, combo: 0, hurt: 0 };                             // the studied moves carry their own delays, read off the clips part by part

// Version from words: BRIEF-W.md, written before any clip was made.
const words = {
  keys: [
    { at: 'start', ...STANCE },
    { at: 'shift', pz: -.07, py: -.10, hy: -36, cy: -30, cp: 2, ga: 53, gr: 0.44, be: 61, gz: -6, ba: 8, dr: 0.1, tilt: 1, el: 3, er: 0 },
    { at: 'lift', pz: -.10, py: -.10, hy: -42, cy: -38, cp: -6, lp: -2, ga: 110, gr: 0.46, be: 96, ba: 2, el: 17, er: 15, lh: 18, rh: 6, tilt: 7, gz: -7, dr: 0.1 },
    { at: 'top', pz: -.09, py: -.05, hy: -38, cy: -34, cp: -14, lp: 0, ga: 168, gr: .47, be: 210, ba: -2, el: 23, er: 24, lh: 0, rh: 6, tilt: 26, gz: -6, dr: 0.11 },
    { at: 'go', pz: .04, py: -.05, hy: -14, cy: -22, cp: -8, ga: 170, gr: .46, be: 200, tilt: 25 },
    { at: 'over', pz: .15, py: -.09, hy: 0, cy: -6, cp: 10, ga: 140, gr: .48, be: 122, tilt: 16 },
    { at: 'hit', pz: .22, py: -.14, hy: 8, cy: 6, cp: 26, lp: 12, ga: 92, gr: .53, be: 22, ba: 0, el: 0, er: 0, rh: 34, tilt: 0 },
    { at: 'low', pz: .25, py: -.18, hy: 12, cy: 12, cp: 38, ga: 51, gr: 0.55, be: -13, ba: 2, rh: 42, gz: -10, dr: 0.12, tilt: -1, el: 4, er: -1 },
    { at: 'drag', pz: .27, py: -.20, hy: 13, cy: 15, cp: 36, lp: 14, ga: 39, gr: 0.5, be: -14, rh: 46, gz: -6, ba: 2, dr: 0.1, tilt: 0, el: 0, er: 0 },
    { at: 'sag', pz: .28, py: -.19, hy: 12, cy: 14, cp: 36, ga: 38, gr: 0.48, be: -9, ba: 4, gz: -6, dr: 0.1, tilt: 0, el: 0, er: 0 },
    { at: 'push', pz: .16, py: -.15, hy: -4, cy: 4, cp: 30, lp: 8, ga: 38, gr: 0.45, be: 6, rh: 24, gz: -6, ba: 5, dr: 0.1, tilt: 0, el: 0, er: 0 },
    { at: 'back', pz: .02, py: -.10, hy: -24, cy: -12, cp: 12, lp: 4, ga: 39, gr: .43, be: 36, ba: 9 },
    { at: 'end', ...STANCE },
  ],
  steps: [{ foot: 'L', off: 'stepOff', on: 'stepOn', x: .10, z: .60, yaw: 4, lift: .09 }, { foot: 'L', off: 'homeOff', on: 'homeOn', ...FEET.L, lift: .06 }],
};
// Version from video: every pose here was measured on the reference clip (tools/swordswoman/study), then corrected by hand.
const video = {
  keys: [
    { at: 'start', ...STANCE },
    { at: 'brace', px: -.04, py: -.07, pz: -.04, hy: -37, hp: 7, hr: 0, cy: -30, cp: 10, cr: -2, ly: 2, lp: 8, ga: 47, gz: -10, gr: .47, be: 56, ba: 5, el: -3, er: 4 },
    { at: 'raise', px: -.01, py: -.06, pz: -.10, hy: -42, hp: 6, hr: -1, cy: -40, cp: 9, cr: 1, ly: 6, lp: 6, ga: 51, gz: -21, gr: .44, be: 84, ba: 4, el: -16, er: 7, tilt: 5 },
    { at: 'high', px: .05, py: -.04, pz: -.12, hy: -47, hp: 4, hr: -1, cy: -51, cp: 9, cr: -1, ly: 2, lp: 4, ga: 74, gz: -17, gr: .45, be: 94, ba: -3, el: -30, er: 12, tilt: 12 },
    { at: 'past', px: .07, py: -.04, pz: -.14, hy: -47, hp: 1, hr: 0, cy: -49, cp: 4, cr: 2, ly: 0, lp: 2, ga: 112, gz: -10, gr: .47, be: 140, ba: -5, el: -20, er: 9, tilt: 24 },
    { at: 'back', px: .06, py: -.05, pz: -.14, hy: -34, hp: 2, hr: 1, cy: -37, cp: 3, cr: -3, ly: 0, lp: 0, ga: 155, gz: -2, gr: .47, be: 171, ba: -11, el: -2, er: 5, tilt: 26 },
    { at: 'hang', px: .01, py: -.07, pz: -.14, hy: -29, hp: 2, hr: 1, cy: -24, cp: 6, cr: -3, ly: 2, lp: 2, ga: 170, gz: -2, gr: 0.45, be: 230, ba: -3, el: 4, er: 9, tilt: 25, dr: 0.09 },
    { at: 'coil', px: -.12, py: -.11, pz: -.06, hy: -22, hp: 2, hr: 0, cy: -15, cp: 11, cr: -6, ly: 1, lp: 6, ga: 166, gz: 2, gr: 0.45, be: 222, ba: 6, el: 4, er: 8, tilt: 25, dr: 0.12 },
    { at: 'go', px: -.14, py: -.12, pz: .02, hy: -2, hp: 1, hr: 0, cy: -9, cp: 15, cr: -6, ly: 3, lp: 10, ga: 149, gz: 12, gr: 0.49, be: 178, ba: 12, el: 6, er: 5, tilt: 22, dr: 0.11 },
    { at: 'over', px: -.15, py: -.12, pz: .07, hy: 14, hp: 2, hr: -1, cy: 1, cp: 21, cr: -5, ly: 2, lp: 14, ga: 122, gz: 7, gr: .53, be: 126, ba: 6, el: 7, er: 2, tilt: 10 },
    { at: 'fall', px: -.17, py: -.10, pz: .14, hy: 30, hp: 2, hr: -1, cy: 19, cp: 24, cr: -4, ly: 4, lp: 17, ga: 83, gz: 11, gr: .56, be: 65, ba: 2, el: 4, er: 2, tilt: 4 },
    { at: 'hit', px: -.20, py: -.15, pz: .27, hy: 46, hp: 2, hr: -1, cy: 33, cp: 31, cr: -1, ly: 6, lp: 20, ga: 52, gz: 0, gr: .59, be: 6, ba: 3, el: 3, er: 1, tilt: 0 },
    { at: 'low', px: -.22, py: -.19, pz: .36, hy: 57, hp: 2, hr: -1, cy: 39, cp: 39, cr: 3, ly: 8, lp: 24, ga: 35, gz: -4, gr: 0.56, be: -23, ba: -2, el: 2, er: 1, dr: 0.1, tilt: 1 },
    { at: 'bite', px: -.22, py: -.22, pz: .41, hy: 63, hp: 7, hr: 1, cy: 41, cp: 50, cr: 6, ly: 9, lp: 26, ga: 35, gz: -5, gr: 0.56, be: -26, ba: -6, el: -1, er: 1, dr: 0.09, tilt: 0 },
    { at: 'sag', px: -.17, py: -.19, pz: .42, hy: 59, hp: 12, hr: -1, cy: 41, cp: 50, cr: 6, ly: 9, lp: 22, ga: 34, gz: -6, gr: 0.55, be: -23, ba: -5, el: -6, er: 3, dr: 0.11, tilt: 0 },
    { at: 'gather', px: -.15, py: -.12, pz: .38, hy: 47, hp: 2, hr: -1, cy: 37, cp: 49, cr: 7, ly: 8, lp: 20, ga: 33, gz: -7, gr: 0.56, be: -24, ba: -2, el: 0, er: 1, dr: 0.1, tilt: 0 },
    { at: 'lift', px: -.08, py: -.07, pz: .20, hy: 41, hp: 0, hr: -2, cy: 30, cp: 34, cr: 5, ly: 6, lp: 16, ga: 36, gz: -7, gr: 0.56, be: -26, ba: 5, el: 3, er: 0, dr: 0.1, tilt: 0 },
    { at: 'pull', px: -.06, py: -.02, pz: .09, hy: 25, hp: 2, hr: 2, cy: 14, cp: 23, cr: -1, ly: 4, lp: 12, ga: 38, gz: -2, gr: .54, be: -3, ba: 10, el: -3, er: -5 },
    { at: 'turn', px: -.09, py: -.03, pz: -.01, hy: -11, hp: 3, hr: 4, cy: -11, cp: 14, cr: 2, ly: 2, lp: 8, ga: 52, gz: 2, gr: .52, be: 27, ba: 11, el: -6, er: -1 },
    { at: 'ready', px: -.08, py: -.03, pz: -.05, hy: -29, hp: 1, hr: 1, cy: -28, cp: 7, cr: 0, ly: 1, lp: 5, ga: 50, gz: -2, gr: .48, be: 48, ba: 13, el: -2, er: -4 },
    { at: 'end', ...STANCE },
  ],
  steps: [
    { foot: 'R', off: 'backOff', on: 'backOn', x: -.11, z: -.36, yaw: -38, lift: .04 }, { foot: 'R', off: 'passOff', on: 'passOn', x: -.05, z: .84, yaw: 30, lift: .11 }, { foot: 'R', off: 'homeOff', on: 'homeOn', ...FEET.R, lift: .07 },
    { foot: 'L', off: 'pivotOff', on: 'pivotOn', x: .14, z: .20, yaw: 55, lift: .035, tip: 6 }, { foot: 'L', off: 'unpivotOff', on: 'unpivotOn', ...FEET.L, lift: .035, tip: 6 },
  ],
};
// Two quick cuts, from their own clip: down from her right shoulder on a passing step, then flat across and round to her left.
const combo = {
  keys: [
    { at: 'start', ...STANCE },
    { at: 'lift', px: -.08, py: -.07, pz: -.02, hy: -38, hp: 6, hr: 0, cy: -38, cp: 7, cr: -2, ly: 2, lp: 6, ga: 60, gz: -12, gr: .45, be: 77, ba: -2, el: -8, er: 6, tilt: 4 },
    { at: 'high', px: -.08, py: -.08, pz: .01, hy: -41, hp: 8, hr: 0, cy: -45, cp: 9, cr: -4, ly: 3, lp: 4, ga: 86, gz: -17, gr: .46, be: 110, ba: -8, el: -13, er: 6, tilt: 14 },
    { at: 'back', px: -.09, py: -.09, pz: .07, hy: -37, hp: 7, hr: 0, cy: -44, cp: 10, cr: -6, ly: 2, lp: 3, ga: 134, gz: -11, gr: .45, be: 153, ba: -14, el: -2, er: 6, tilt: 20 },
    { at: 'coil', px: -.08, py: -.09, pz: .13, hy: -21, hp: 7, hr: -1, cy: -35, cp: 14, cr: -4, ly: 2, lp: 6, ga: 138, gz: -9, gr: .50, be: 159, ba: -9, el: -3, er: 3, tilt: 20 },
    { at: 'go', px: -.10, py: -.09, pz: .19, hy: 3, hp: 6, hr: 0, cy: -12, cp: 13, cr: 1, ly: 3, lp: 8, ga: 114, gz: -4, gr: .52, be: 128, ba: 5, el: -12, er: 2, tilt: 14 },
    { at: 'over', px: -.12, py: -.08, pz: .26, hy: 23, hp: 3, hr: 0, cy: 6, cp: 9, cr: 5, ly: 4, lp: 10, ga: 74, gz: -10, gr: .54, be: 54, ba: -16, el: -14, er: 1, tilt: 9 },
    { at: 'hit1', px: -.14, py: -.09, pz: .32, hy: 38, hp: 2, hr: 0, cy: 22, cp: 8, cr: 5, ly: 5, lp: 12, ga: 46, gz: -7, gr: .56, be: -5, ba: 16, el: -10, er: 0, tilt: 4 },
    { at: 'low', px: -.15, py: -.12, pz: .35, hy: 46, hp: 2, hr: 1, cy: 30, cp: 12, cr: 4, ly: 8, lp: 15, ga: 36, gz: -14, gr: .56, be: -31, ba: 14, el: -6, er: 0, tilt: 0 },
    { at: 'drag', px: -.12, py: -.15, pz: .40, hy: 52, hp: 2, hr: 2, cy: 36, cp: 20, cr: 5, ly: 10, lp: 16, ga: 34, gz: -22, gr: 0.56, be: -35, ba: -9, el: 4, er: 1, dr: 0.05, tilt: 0 },
    { at: 'turn', px: -.13, py: -.15, pz: .42, hy: 51, hp: 2, hr: 1, cy: 35, cp: 20, cr: 7, ly: 10, lp: 14, ga: 39, gz: -26, gr: 0.53, be: -25, ba: -23, el: 15, er: 5, dr: 0.06, tilt: -2 },
    { at: 'loop', px: -.11, py: -.14, pz: .45, hy: 47, hp: 2, hr: 2, cy: 27, cp: 20, cr: 9, ly: 10, lp: 12, ga: 44, gz: -19, gr: 0.53, be: -14, ba: -64, el: -24, er: 9, dr: 0.06, tilt: -2 },
    { at: 'draw', px: -.11, py: -.12, pz: .47, hy: 45, hp: 1, hr: 3, cy: 19, cp: 18, cr: 10, ly: 12, lp: 10, ga: 62, gz: -14, gr: 0.5, be: -4, ba: -102, el: -3, er: 10, dr: 0.1, tilt: 0 },
    { at: 'load', px: -.10, py: -.11, pz: .48, hy: 55, hp: 2, hr: 3, cy: 16, cp: 15, cr: 13, ly: 20, lp: 8, ga: 84, gz: 6, gr: 0.53, be: 0, ba: -93, el: -8, er: 12, dr: 0.1, tilt: 0 },
    { at: 'swing', px: -.09, py: -.11, pz: .46, hy: 63, hp: 2, hr: 2, cy: 55, cp: 12, cr: 10, ly: 32, lp: 8, ga: 82, gz: 43, gr: 0.54, be: 0, ba: -57, el: -9, er: 10, dr: 0.1, tilt: 0 },
    { at: 'lash', px: -.09, py: -.10, pz: .46, hy: 72, hp: 3, hr: 2, cy: 74, cp: 11, cr: 9, ly: 42, lp: 8, ga: 81, gz: 74, gr: 0.52, be: 0, ba: -28, el: -24, er: 9, dr: 0.07, tilt: 0 },
    { at: 'hit2', px: -.08, py: -.11, pz: .46, hy: 85, hp: 2, hr: 2, cy: 99, cp: 9, cr: 10, ly: 52, lp: 8, ga: 74, gz: 90, gr: 0.57, be: -1, ba: 14, el: -44, er: 0, dr: 0.41, tilt: 0 },
    { at: 'past', px: -.07, py: -.11, pz: .47, hy: 97, hp: 2, hr: 2, cy: 123, cp: 7, cr: 12, ly: 60, lp: 8, ga: 79, gz: 106, gr: .47, be: -3, ba: 83, el: 10, er: 8, dr: .44, tilt: 0 },
    { at: 'reach', px: -.05, py: -.14, pz: .49, hy: 119, hp: 2, hr: 3, cy: 145, cp: 7, cr: 11, ly: 66, lp: 8, ga: 85, gz: 96, gr: 0.51, be: 0, ba: 118, el: 46, er: 17, dr: 0.47, tilt: 0 },
    { at: 'hold', px: -.02, py: -.15, pz: .50, hy: 124, hp: 3, hr: 3, cy: 138, cp: 10, cr: 10, ly: 62, lp: 8, ga: 86, gz: 112, gr: 0.54, be: 0, ba: 159, el: -17, er: 1, dr: 0.3, tilt: 0 },
    { at: 'ease', px: -.04, py: -.15, pz: .48, hy: 121, hp: 4, hr: 2, cy: 143, cp: 12, cr: 10, ly: 52, lp: 8, ga: 73, gz: 117, gr: 0.56, be: 4, ba: 161, el: 0, er: 5, dr: 0.1, tilt: 0 },
    { at: 'drop', px: .02, py: -.10, pz: .38, hy: 99, hp: 5, hr: 0, cy: 110, cp: 21, cr: 14, ly: 36, lp: 10, ga: 56, gz: 58, gr: 0.49, be: 34, ba: 94, el: 0, er: 26, dr: 0.11, tilt: 0 },
    { at: 'sweep', px: .08, py: -.03, pz: .25, hy: 67, hp: 5, hr: -4, cy: 57, cp: 25, cr: 7, ly: 22, lp: 10, ga: 46, gz: 30, gr: 0.47, be: 54, ba: 36, el: 1, er: 2, dr: 0.1, tilt: 1 },
    { at: 'round', px: .04, py: -.04, pz: .16, hy: 33, hp: 3, hr: -3, cy: 26, cp: 17, cr: 1, ly: 12, lp: 8, ga: 44, gz: 8, gr: 0.49, be: 50, ba: 15, el: 0, er: 0, dr: 0.1, tilt: -1 },
    { at: 'ready', px: -.01, py: -.06, pz: .07, hy: -9, hp: 2, hr: 0, cy: -3, cp: 11, cr: 0, ly: 5, lp: 5, ga: 53, gz: 8, gr: .53, be: 38, ba: 2, el: 0, er: 3 },
    { at: 'end', ...STANCE },
  ],
  steps: [
    { foot: 'R', off: 'passOff', on: 'passOn', x: .02, z: .77, yaw: 36, lift: .09 }, { foot: 'R', off: 'followOff', on: 'followOn', x: .05, z: .82, yaw: 68, lift: .035, tip: 6 }, { foot: 'R', off: 'homeOff', on: 'homeOn', ...FEET.R, lift: .08 },
    { foot: 'L', off: 'pivotOff', on: 'pivotOn', x: .13, z: .21, yaw: 50, lift: .035, tip: 6 }, { foot: 'L', off: 'spinOff', on: 'spinOn', x: .13, z: .18, yaw: 115, lift: .035, tip: 6 }, { foot: 'L', off: 'unspinOff', on: 'unspinOn', ...FEET.L, lift: .035, tip: 6 },
  ],
};
// Taking a hit, from the third clip. The blow lands at the first moment: here the force comes in at the chest and runs outwards and down, not up from the legs.
const hurt = {
  keys: [
    { at: 'start', ...STANCE },
    { at: 'knock', px: -.09, py: -.07, pz: -.01, hy: -28, hp: 1, hr: -1, cy: -18, cp: -14, cr: -1, ly: 3, lp: 16, ga: 51, gz: -3, gr: .52, be: 51, ba: 4, el: 1, er: -1 },
    { at: 'snap', px: -.06, py: -.05, pz: -.01, hy: -24, hp: -7, hr: -2, cy: -15, cp: -38, cr: 0, ly: 10, lp: -8, ga: 70, gz: -2, gr: .52, be: 62, ba: -1, el: -8, er: -1 },
    { at: 'arch', px: -.02, py: -.04, pz: -.09, hy: -18, hp: -7, hr: -2, cy: -16, cp: -44, cr: 2, ly: 20, lp: -34, ga: 88, gz: 5, gr: .51, be: 88, ba: -2, el: -15, er: 0 },
    { at: 'fling', px: .04, py: -.07, pz: -.16, hy: -8, hp: 6, hr: -1, cy: -12, cp: -30, cr: 3, ly: 17, lp: -24, ga: 89, gz: 16, gr: 0.51, be: 104, ba: -45, el: -6, er: -1, dr: 0.1, tilt: 0 },
    { at: 'fold', px: .02, py: -.10, pz: -.30, hy: -11, hp: 11, hr: 1, cy: -10, cp: -14, cr: 5, ly: 6, lp: -4, ga: 82, gz: 24, gr: 0.5, be: 112, ba: -60, el: 2, er: -3, dr: 0.1, tilt: 0 },
    { at: 'stagger', px: .10, py: -.18, pz: -.45, hy: -6, hp: 13, hr: 1, cy: -13, cp: 6, cr: 3, ly: -3, lp: 8, ga: 74, gz: 28, gr: 0.47, be: 118, ba: -68, el: 1, er: -7, dr: 0.1, tilt: 0 },
    { at: 'sink', px: .14, py: -.20, pz: -.54, hy: 6, hp: 14, hr: 1, cy: -1, cp: 26, cr: -8, ly: 11, lp: 14, ga: 65, gz: 32, gr: 0.45, be: 122, ba: -70, el: -1, er: -14, dr: 0.1, tilt: 0 },
    { at: 'low', px: .15, py: -.18, pz: -.60, hy: 18, hp: 13, hr: 1, cy: 13, cp: 40, cr: -11, ly: 24, lp: 16, ga: 55, gz: 36, gr: 0.43, be: 126, ba: -72, el: 8, er: -10, dr: 0.1, tilt: 0 },
    { at: 'hold', px: .13, py: -.12, pz: -.63, hy: 26, hp: 10, hr: 1, cy: 15, cp: 38, cr: -11, ly: 28, lp: 14, ga: 48, gz: 34, gr: 0.43, be: 122, ba: -72, el: 8, er: -10, dr: 0.1, tilt: 0 },
    { at: 'rise', px: .04, py: -.10, pz: -.56, hy: 30, hp: 8, hr: 1, cy: 13, cp: 32, cr: -4, ly: 25, lp: 10, ga: 46, gz: 24, gr: 0.43, be: 118, ba: -72, el: 6, er: -8, dr: 0.1, tilt: 0 },
    { at: 'push', px: -.05, py: -.11, pz: -.54, hy: 19, hp: 11, hr: -1, cy: 9, cp: 20, cr: 4, ly: 17, lp: 10, ga: 50, gz: 6, gr: .43, be: 107, ba: -68, el: -2, er: -14, dr: 0.1, tilt: 1 },
    { at: 'pass', px: -.10, py: -.05, pz: -.44, hy: -6, hp: 9, hr: -2, cy: -1, cp: 12, cr: -3, ly: 21, lp: 10, ga: 50, gz: -4, gr: .455, be: 84, ba: -45, el: -4, er: -15, dr: 0.1, tilt: 1 },
    { at: 'set', px: -.09, py: -.09, pz: -.22, hy: -33, hp: 5, hr: -1, cy: -21, cp: 16, cr: 0, ly: 20, lp: 10, ga: 38, gz: -8, gr: 0.43, be: 66, ba: -8, el: 4, er: -14, dr: 0.1, tilt: 0 },
    { at: 'ready', px: -.05, py: -.05, pz: -.07, hy: -37, hp: 4, hr: -2, cy: -32, cp: 12, cr: -2, ly: 17, lp: 8, ga: 43, gz: -4, gr: .44, be: 55, ba: 5, el: 2, er: -5 },
    { at: 'end', ...STANCE },
  ],
  steps: [
    { foot: 'L', off: 'backOff', on: 'backOn', x: .18, z: -.86, yaw: 42, lift: .08 }, { foot: 'L', off: 'homeOff', on: 'homeOn', ...FEET.L, lift: .08 },
    { foot: 'R', off: 'turnOff', on: 'turnOn', x: -.14, z: -.25, yaw: -12, lift: .035, tip: 6 }, { foot: 'R', off: 'unturnOff', on: 'unturnOn', ...FEET.R, lift: .035, tip: 6 },
  ],
};
export const MOVES = { words, video, combo, hurt };
