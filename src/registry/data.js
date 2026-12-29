// Every number of the Registry's one night (registry-night.html). Rules: reach.js, convince.js, yard.js, hollis.js, night.js. Words: words.js.
// Content: KellyNToast1, prototypes/2026-12-28-registry-one-night/SHEET.md
export const NATURES = ['sight', 'guile', 'force'];
export const BEATS = { sight: 'guile', guile: 'force', force: 'sight' };

// use: the one game where the gift opens an option. stand: what holding it does everywhere.
export const GIFTS = {
  ear: { nature: 'sight', use: 'convince', stand: { looks: 1 } },
  hands: { nature: 'sight', use: 'hollis', stand: { press: 1.18 } },
  way: { nature: 'sight', use: 'yard', stand: { move: 1 } },
  faces: { nature: 'sight', use: 'reach', stand: { spot: 1 } },
  face: { nature: 'guile', use: 'reach', stand: { hide: .88 } },
  self: { nature: 'guile', use: 'yard', stand: { slip: 1 } },
  word: { nature: 'guile', use: 'convince', stand: { charm: 1 } },
  luck: { nature: 'guile', use: 'reach', stand: { luck: .8 } },
  skin: { nature: 'force', use: 'hollis', stand: { tough: 1 } },
  heavy: { nature: 'force', use: 'hollis', stand: { blow: 1 } },
  quick: { nature: 'force', use: 'hollis', stand: { sooner: 1 } },
  tireless: { nature: 'force', use: 'yard', stand: { rest: 8 } },
};
export const SPIES = {
  sayo: { own: 'cut', nature: 'guile', use: 'reach', approach: 'unseen', way: 'asylum', bad: null },
  mikage: { own: 'steady', nature: 'sight', use: 'yard', approach: 'face', way: 'seduce', bad: null },
  akane: { own: 'edge', nature: 'force', use: 'hollis', approach: 'straight', way: 'bargain', bad: 'seduce' },
};
export const PREPS = ['watch', 'file', 'yard', 'fog'];
export const LEND = 4, PREPARE = 2;
export const EXPOSURE = { start: 10, max: 100 };

// One press: a ring closes on a mark. clean and close are shares of the ring's way.
export const PRESS = { ring: 1.55, end: 1.28, slowFrom: .68, steady: .55, clean: .043, close: 2.1, exposure: 320 };

export const REACH = {
  // # wall, . floor, comma outside, T tall thing (hides), o low thing (blocks the way, not the eye), D door, ~ water, R Reyes
  map: [
    '############################',
    '#,,,,#......#.......##.....#',
    '#,,,,D..TT..D..TT...##...R.#',
    '#,,,,#..TT..#..TT...##.....#',
    '#,TT,#......#.......####D###',
    '#,TT,#...o..#...o...D......#',
    '#,,,,#######D########..o...#',
    '#,,,,#..............#......#',
    '#,,,,D..oo..TT..oo..D...TT.#',
    '#,,,,#..oo..TT..oo..#...TT.#',
    '#,TT,#..............#......#',
    '#,TT,######D###########D####',
    '#,,,,,,,,,,,,,,,,,,,,,,,,,,#',
    '#,,,,TT,,,TT,,oo,,TT,,,TT,,#',
    '#,,,,,,,,,,,,,,,,,,,,,,,,,,#',
    '#~~~~~~~~~~~~~~~~~~~~~~~~~~#',
  ],
  lamps: [[7.5, 1.6, 3], [15, 4.6, 3], [19, 1.8, 2.6], [8, 7.5, 3.2], [13.5, 10.4, 3], [18, 7.5, 3], [23.5, 5.6, 3], [25, 9.9, 2.6], [24, 2, 3.4], [3, 8.5, 2.6], [11.5, 12.2, 2.4], [23.5, 12.2, 2.4]],
  start: { unseen: [2.5, 14.4], face: [2.5, 8.5], straight: [2.5, 2.5] },
  passes: { straight: [18.5, 1.6], face: [7, 10.4], unseen: [25.4, 14.4], hall: [18.4, 10.4] }, passFar: 11, passFor: 1.1, // where the crew pass may hang; never near where she comes in
  walk: 2.1, run: 3.7, noise: 4.2, body: .3,
  luckFor: .9, see: 6, half: .56, fill: 3.1, near: 1.5, fade: .4, dark: .5, // how fast an eye fills up; in the dark at this share
  fogPrep: .78, chase: 3.3, stroll: 1.25, lose: 3.2, strike: 1.25, coins: 2, coinEar: 6.5,
  notice: 12, grab: 14, loud: 5, found: 6, alarm: 2, // exposure for each; noticed this many times, the terminal is on alarm
  cover: { drain: .5, near: 1.6, rest: .3, run: 2.5 }, spots: [[10.5, 7.4], [18.8, 9.5], [6.6, 10.4], [25.6, 6.6], [14.5, 10.5]],
  approach: { unseen: { dark: .2, mine: .42 }, face: { mine: .95 }, straight: { press: 1.35, mine: 1.25 } },
  faceFor: 7,
  // plain: looks like a traveller. radio: with this one down, being noticed costs half
  watchers: [
    { path: [[3.5, 3], [3.5, 7], [1.7, 10.5], [3.5, 7]], torch: 1 },
    { path: [[7, 12.5], [13, 12.5], [13, 14.4], [7, 14.4]], torch: 1 },
    { path: [[25.5, 14.4], [16.5, 14.4], [16.5, 12.5], [25.5, 12.5]], torch: 1 },
    { path: [[7, 1.6], [11, 1.6], [11, 5], [7, 5]], torch: 1 },
    { path: [[19, 2], [14, 2], [14, 5.3], [19, 5.3]], torch: 1, radio: 1 },
    { path: [[7, 7.5], [18.5, 7.5], [18.5, 10.5], [7, 10.5]], carries: 1 },
    { path: [[19, 9.2], [19, 7.4]], plain: 1, wait: 3 },
    { path: [[11, 10.5], [11, 7.4]], plain: 1, wait: 2.4 },
    { path: [[22, 7], [25.5, 7], [25.5, 5.5], [22, 5.5], [22, 10.4]] },
  ],
  people: [[[9, 7.4], [15, 7.4]], [[8.5, 10.5]], [[16.5, 10.6], [12, 10.6]], [[6.6, 7.5]], [[17.4, 7.3]]],
};

export const CONVINCE = {
  need: 9, patience: 3, tired: 45, tiredPatience: 2, asks: 5, askFrom: 2, looks: 2, commit: 1, late: 3, // from this exchange on each one costs a turn in the yard
  ways: ['asylum', 'seduce', 'bargain', 'truth'],
  // what each answer is worth to him at that moment
  fit: {
    who: { asylum: 1, seduce: 1, bargain: 1, truth: 1 },
    burned: { asylum: 3, seduce: 0, bargain: 1, truth: 2 },
    ana: { asylum: 0, seduce: 0, bargain: 2, truth: 3 },
    alone: { asylum: 1, seduce: 3, bargain: 1, truth: 0 },
    ten: { asylum: 1, seduce: 2, bargain: 2, truth: 1 },
    door: { asylum: 2, seduce: 1, bargain: 1, truth: 2 },
    after: { asylum: 2, seduce: 2, bargain: 2, truth: 0 },
  },
  spots: { photo: 'bargain', bag: 'asylum', mugs: 'seduce', phone: null }, // what a look makes stronger; the phone buys patience
  gap: 2, // how many moods below the ask
};

export const YARD = {
  // . lane, C car, T truck or container, S start, X the shed door, = the walkway under the pier (only if you walked the yard)
  map: [
    '..................T',
    '.CC.CCC.CC.CCC.TT..',
    '.CC.CCC.CC.CCC.....',
    '...............T...',
    '.CCC.CC.CCC.CC.T...',
    'SCCC.CC.CCC.CC....X',
    '...............T...',
    '.CC.CCC.CC.CCC.TT..',
    '.CC.CCC.CC.CCC.....',
    '..................T',
    '========.========..',
  ],
  gate: [[0, 10], [17, 10]], under: 2,
  steps: 4, unwilling: 3, clock: 13, perExposure: 25, see: 5, fogSee: 4, walk: 2, chase: 5, carWalk: 4, carSee: 6, known: 11, knownCar: 14,
  radio: 12, grips: 2, seen: 8, seenClock: 1, shotReach: 7, shotDown: 3, grab: 10, alarms: 2, alarmReach: 4, alarmEar: 7, alarmFor: 2, down: 4, lost: 3, decoyFor: 3, aheadFor: 5,
  hunters: [
    { loop: [[7, 0], [7, 3], [3, 3], [3, 0]] },
    { loop: [[11, 6], [7, 6], [7, 9], [11, 9]] },
    { loop: [[14, 2], [14, 6], [10, 6], [10, 3], [14, 3]] },
    { loop: [[17, 3], [17, 8]] },
    { loop: [[14, 9], [3, 9]] },
  ],
  more: [0, 30], // exposure from which the fourth and the fifth come
  car: { loop: [[14, 3], [0, 3], [0, 6], [14, 6]] },
};

export const HOLLIS = {
  hp: 22, hearts: 3, order: ['ear', 'quick', 'skin', 'hush'], last: 'breath', lastAt: 7, known: 1.2,
  gifts: { ear: 'sight', skin: 'force', quick: 'force', hush: 'guile', breath: 'force' },
  // window: how wide the press is. clean and close: what the blow does. miss: what it costs her
  match: { win: { window: 1.3, clean: 3, close: 2, hurtClose: 0, hurt: 1 }, even: { window: 1, clean: 2, close: 1, hurtClose: 1, hurt: 1 }, lose: { window: .72, clean: 1, close: 0, hurtClose: 1, hurt: 1 } },
  plain: { window: .85, clean: 1, close: 1, hurtClose: 1, hurt: 1 }, // her own weapon, no gift
  fadeAt: .66, skinTakes: 1, breathHurt: 2, bleeds: 1, breathFast: .84, faster: .04, fastest: 1.3, edge: .5, heavy: 2, again: 2, wounded: 1,
};
