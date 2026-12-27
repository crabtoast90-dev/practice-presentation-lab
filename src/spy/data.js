// Every number of the one-week spy game (spy.html). Rules: week.js, sneak.js, talk.js, window.js, escape.js. Words: words.js. Design: KellyNToast1, prototypes/2026-12-26-spy-one-week/DESIGN.md
export const WEEK = {
  names: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
  slots: [2, 1, 2, 1, 2, 2, 0],            // free slots of each day; the free slot always comes before that day's moment
  moment: { 2: 'sneak', 4: 'talk', 7: 'window' }, favour: 3, letter: 5,
};
export const LOCKS = [ // in the order of the sheet; `until` is the last day it can still be opened
  { id: 'plan', of: 'sneak', until: 2 }, { id: 'rota', of: 'sneak', until: 2 },
  { id: 'file', of: 'talk', until: 4 }, { id: 'debts', of: 'talk', until: 4 },
  { id: 'evening', of: 'window', until: 6 }, { id: 'rifle', of: 'window', until: 6 },
  { id: 'carpark', of: 'escape', until: 6 }, { id: 'car', of: 'escape', until: 6 },
];
export const BOND = {
  start: 1, near: 2, work: 1, workExposure: -8,   // a call: ask about her, or ask about the job
  letterYes: 2, letterNo: -2, steady: [0, 3, 6],  // bond needed for Steady I, II, III
  favourNoExposure: 8, keepQuiet: -15,            // Marguerite: refused, and what her third level does
};
export const EXPOSURE = { start: 10, seen: 9, thrown: 12, talk: .2, left: 26, close: 14, miss: 28, noCameras: 12, caughtLight: 10 };

export const SNEAK = {
  map: ['##############', '#S..#...#..CO#', '#...D...D...O#', '#..C#...#....#', '##D###D###D###', '#............#', '#.C..CC..C.C.#', '#............#', '####X#########'],
  moves: 42, copy: 2, strikes: 3, range: 3,
  guards: [
    { id: 'porter', loop: ['1,5', '12,5', '12,7', '1,7'] },
    { id: 'patrol', loop: ['6,2', '10,2', '10,5', '6,5'] },
    { id: 'desk', loop: ['9,1', '10,1', '10,3', '9,3'], rota: true },   // the one the staff rota takes off shift
  ],
};
export const TALK = {
  repeatTrust: .5, repeatSuspicion: 22, leaves: 60,      // the same lever twice running; the suspicion at which she goes
  time: 3, room: 5, door: 9, doorSuspicion: 40,          // trust needed for each thing she gives
  // t trust, s suspicion. lever '' is a line that misses
  lines: [
    [{ id: 'a1', lever: 'pride', t: 2, s: 0 }, { id: 'a2', lever: 'fear', t: 1, s: 10 }, { id: 'a3', lever: '', t: 0, s: 22 }],
    [{ id: 'b1', lever: 'pride', t: 2, s: 0 }, { id: 'b2', lever: 'money', t: 3, s: 12 }, { id: 'b3', lever: '', t: 0, s: 26 }],
    [{ id: 'c1', lever: 'fear', t: 3, s: 8 }, { id: 'c2', lever: 'money', t: 2, s: 0 }, { id: 'c3', lever: '', t: 0, s: 26 }],
    [{ id: 'd1', lever: 'pride', t: 2, s: 0 }, { id: 'd2', lever: 'fear', t: 3, s: 12 }, { id: 'd3', lever: '', t: 0, s: 30 }],
  ],
  early: { id: 'e1', at: 2, s: 6 },                       // the line that ends it early: third exchange, only with her debts
};
export const WINDOW = {
  ring: 1.7, slowFrom: .7, end: 1.3, steady: [.85, .6, .42],   // seconds to the mark at full speed; Steady's speed over the last part
  close: 2.3,                                                  // "close" reaches this many times as far as "clean"
  minute: { best: 1, fair: .66, poor: .42 }, guard: .74, warned: .85,
  ways: { // clean: how far from the mark still counts, as a share of the ring's way. gap: seconds of lead it gives or costs
    terrace: { from: '21:10', to: '21:16', at: ['21:10', '21:12', '21:15'], clean: .042, gap: -8 },
    corridor: { from: '22:40', to: '22:42', at: ['22:40', '22:41', '22:42'], clean: .031, gap: 0 },
    suite: { from: '23:30', to: '24:00', at: ['23:31', '23:40', '23:52'], clean: .04, gap: 12 },
    burn: { from: '23:30', to: '24:00', at: ['23:31', '23:40', '23:52'], clean: .062, gap: 12 },
  },
};
export const ESCAPE = {
  base: 62, clean: 10, closeShot: -8, miss: -20, exposure: -.2, noRoom: -10, noTime: -4, burn: 8, burnPerLevel: 4, max: 100,
  choose: 10, slowLast: 3, dither: 6, loss: 15,      // seconds to choose; Steady works on the last three; cost of not choosing; what trouble costs
  // t: seconds it costs. r: chance in a hundred that something is there
  junctions: [
    { id: 'floor', routes: [{ id: 'stairs', t: 5, r: 55 }, { id: 'lift', t: 9, r: 28 }, { id: 'balcony', t: 14, r: 6 }] },
    { id: 'service', routes: [{ id: 'kitchen', t: 6, r: 45 }, { id: 'laundry', t: 11, r: 14 }] },
    { id: 'basement', routes: [{ id: 'boiler', t: 5, r: 55 }, { id: 'stores', t: 9, r: 28 }, { id: 'duct', t: 14, r: 6 }] },
    { id: 'park', routes: [{ id: 'lane', t: 5, r: 50 }, { id: 'rows', t: 10, r: 18 }] },
    { id: 'exit', routes: [{ id: 'barrier', t: 6, r: 50 }, { id: 'ramp', t: 14, r: 12 }, { id: 'second', t: 3, r: 0, needs: 'car' }] },
  ],
  breath: { after: 2, cross: .95, lit: .8, darks: [.75, 1.7, .8, 1.9, 1.9], wait: 1.4, caught: 13 },  // seconds of dark between the headlights; what each second of waiting costs
};
// What the scripted players should show (npm run spy-sim)
export const TARGETS = { nightGap: 25, lockMoves: .08, passPrepared: [.8, 1], passBare: [.25, .7] };
