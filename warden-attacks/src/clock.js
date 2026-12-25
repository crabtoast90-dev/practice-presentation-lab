// THE CLOCK. Every time in the three attacks, in seconds from the start of each loop. Moves, dust, sparks, trails and camera read from here.
globalThis.CLOCK = {
  order: ['thrust', 'sweep', 'ram'],
  // the body leads, the sword comes last: how much earlier (-) or later (+) each part runs than the marks below
  lead: { hips: -0.030, chest: -0.008, head: -0.040, grip: 0.012, blade: 0.026 },
  thrust: {
    loop: 3.200,
    sink: 0.420, drawn: 0.820, aim: 0.970,                       // wind-up: down, sword back to the hip, a last look
    push: 1.060, reach: 1.145, drive: 1.225, deep: 1.290,        // strike: legs, hips and chest, arms, all the way in
    hold: 1.800, free: 1.950, back: 2.280, rise: 2.620,          // held, pulled free, back to guard
    lunge: [0.960, 1.160], drag: [1.080, 1.330], stepBack: [1.960, 2.420], settle: [2.440, 2.740],
    touch: 1.207, release: 1.860,
    him: { ready: 0.700, fold: 0.110, stuck: 0.420, tug: 0.660, off: 0.820, catch: 1.060, sag: 1.240, regain: 1.560 },   // the other: ready by, then after the touch
    himStep: [0.690, 0.990], himReturn: [2.520, 2.920],
    travel: { hips: 0.030, chest: 0.000, head: 0.030, arms: 0.050 },
    trail: null
  },
  sweep: {
    loop: 3.400,
    sink: 0.420, wound: 0.840, coil: 1.000,                      // wind-up: down, sword low behind him, coiled
    q1: 1.170, q2: 1.340, q3: 1.510, face: 1.640, cut: 1.720,    // the turn, a quarter at a time, and the cut
    past: 1.850, dragged: 2.090, hold: 2.330,                    // the sword drags him on
    heave: 2.620, back: 2.850, rise: 2.990,
    open: [0.440, 0.720], step1: [1.010, 1.230], leap: [1.240, 1.660], follow: [1.460, 1.790], pulled: [1.860, 2.180],
    backR: [2.360, 2.640], backL: [2.620, 2.900], settle: [2.880, 3.110],
    touch: 1.714,
    him: { ready: 0.700, wary: 1.350, fold: 0.065, fly: 0.280, catch: 0.500, sag: 0.780, regain: 1.140 },
    himStep: [0.050, 0.380], himDrag: [0.140, 0.520], himReturnL: [2.500, 2.800], himReturnR: [2.750, 3.070],
    travel: { hips: 0.000, chest: 0.012, head: 0.040, arms: 0.040 },
    trail: [1.060, 1.900]
  },
  ram: {
    loop: 3.400,
    sink: 0.400, set: 0.760, crouch: 0.880,                      // wind-up: down, shoulder in behind the sword
    push: 0.980, one: 1.170, air: 1.320, two: 1.460, crash: 1.520, through: 1.720,
    hold: 1.980, heave: 2.260, back: 2.620, rise: 2.960,
    step1: [0.900, 1.160], step2: [1.150, 1.460], follow: [1.290, 1.580],
    back1: [2.040, 2.420], back2: [2.380, 2.820], back3: [2.780, 3.120],
    touch: 1.484, release: 1.760,
    him: { ready: 0.700, wary: 1.200, fold: 0.060, fly: 0.250, reel: 0.460, catch: 0.660, sag: 0.860, regain: 1.260 },
    himStep1: [0.010, 0.190], himStep2: [0.150, 0.400], himStep3: [0.400, 0.620], himGather: [2.260, 2.540], himReturnL: [2.540, 2.840], himReturnR: [2.820, 3.140],
    travel: { hips: 0.012, chest: 0.000, head: 0.030, arms: 0.030 },
    trail: null
  },
  fade: 0.500,                                                    // the last half second eases into the guard every loop starts from
  struck: 0.050                                                   // how fast a struck plate itself gives
};
