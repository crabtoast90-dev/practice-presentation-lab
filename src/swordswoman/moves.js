// What she does at each named moment. Angles in degrees, distances in metres; she faces +z, her left is +x.
// hips px py pz (from the stance), hy hp hr; chest cy cp cr; look ly lp (+ is down)
// hands: ga 0 hanging, 90 straight ahead, 180 overhead; gz to her left; gr how far from the shoulders. blade: be 0 level ahead, 90 up, 180 level behind; ba to her left. tilt leans the whole cut (+ falls from her right to her left)
// el er swing the elbows out; lh rh lift a heel
export const STANCE = { px: 0, py: -.075, pz: 0, hy: -28, hp: 4, hr: 0, cy: -16, cp: 6, cr: 0, ly: 0, lp: 3, ga: 38, gz: -6, gr: .43, be: 50, ba: 9, tilt: 0, el: 0, er: 0, lh: 0, rh: 14 };
export const FEET = { L: { x: .11, z: .27, yaw: 8 }, R: { x: -.13, z: -.21, yaw: -38 } };     // where the ball of each foot stands
export const LAGS = { words: 1, video: 1, combo: 1 };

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
export const MOVES = { words };
