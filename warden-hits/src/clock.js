// THE CLOCK. Every time in the film, in seconds. The defender's moves, the dust, the sparks and the camera read from here.
globalThis.CLOCK = {
  loop: 7.800,
  // the attacker's own marks (first cut, second cut, slam). His moves are not changed.
  hits: [1.490, 3.490, 5.470],
  // his real blade meets the other's armour this much before each mark; at the slam the mark is the blade reaching the floor
  early: [0.010, 0.010, 0.042],
  // how a blow travels: struck part at once, then each of these later
  travel: { chest: 0.035, hips: 0.070, head: 0.110, arms: 0.150 },
  // getting up runs the other way round: the legs start it
  rise: { chest: 0.050, hips: 0.000, head: 0.110, arms: 0.070 },
  riseFrom: 5.980, riseBy: 6.200, travelFrom: 7.600,
  // the defender, first cut
  draw: 0.620, brace: 1.120,
  recoil1: 0.075, settle1: 0.300, regain1: 0.720,          // after the touch
  giveGround: [2.260, 2.740], giveMid: 2.500, counter: 2.950,
  // second cut
  recoil2: 0.085, fly2: 0.260, catch2: 0.480, sag2: 0.800,  // after the touch
  stagger: [0.060, 0.450],                                  // the long step, after the touch
  drag: [4.060, 4.420],                                     // the front foot drawn back under him
  lift: 4.750, raise: 5.100,
  // the slam
  crush: 0.060, fall: 0.130,                                // after the touch
  heelUp: [5.380, 6.980], knee: 5.600, kneeDip: 0.080, kneel: 6.050,
  plant: [5.700, 5.860, 6.980, 7.120],                      // sword point in the ground: from, firmly by, until, free by
  gather: 6.300, drive: 6.620, up: 6.950, stepUp: [6.900, 7.300], reguard: 7.420,
  wave: 0.250,                                              // after the slam, its shockwave runs on ahead over the floor
  struck: 0.050                                             // how fast the struck shoulder itself gives
};
