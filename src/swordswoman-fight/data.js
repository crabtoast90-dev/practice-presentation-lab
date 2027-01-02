// Every number of the fight page. Distances in metres, times in seconds.
export const MOVES_DIR = './swordswoman-fight/', HER = './swordswoman/', SLOW = .25, RING = 6;
// the attacks: key, name, and from when after the last blow she may leave the move for the next thing
export const ATTACKS = [
  { id: 'combo', key: 'J', name: 'Combo', hint: 'press again to go on', leave: .40 }, { id: 'slash', key: 'K', name: 'Overhead', leave: .46 }, { id: 'cuts', key: 'L', name: 'Two cuts', hint: 'press again for the second', leave: .40 },
  { id: 'thrust', key: 'U', name: 'Thrust', leave: .34 }, { id: 'sweep', key: 'I', name: 'Sweep', leave: .30 }, { id: 'low', key: 'O', name: 'Diagonal', leave: .34 },
];
// how far her steps may be stretched or shortened before one blow so that the blade meets the body where the move expects it, and how much of it the robot may take over with a step of its own
export const REACH = { back: .50, on: .62, robot: .18, speed: 4.2, turn: 14, from: .05, until: .035, see: 4.2, round: 1.9 };
// seconds a press is remembered
export const PRESS = .48;
export const WALK = { speed: 1.45, run: 3.7, gain: 9, stop: 11, turn: 10, period: [.94, .60], duty: [.62, .36], lift: [.075, .13], heel: [26, 52], toe: [15, 9] };
export const ROBOT = { stand: 2.05, near: 1.55, walk: 1.05, gap: .98, wait: [1.0, 2.1], lie: [.7, 1.1], enter: 5.2, lunge: [.45, 1.2] };
export const CAMS = { high: { at: [-4.9, 5.9, -3.9], to: [0, .55, .5], fov: 24 }, close: { back: 2.55, side: 2.75, up: 1.0, look: .84, on: .95, fov: 40 } };
export const TRAIL = { time: .10, steps: 26, from: .62, tip: 1.10, speed: [9, 20], color: 0xff1a14, alpha: .55 };
export const BURST = { cut: [[1, .62, .28], [1, .25, .05], 0xffb070, .75, 3], thrust: [[1, .75, .4], [1, .3, .08], 0xffc890, 1.0, 4], kick: [[.93, .94, .97], [.7, .72, .78], 0xe8ecf4, .5, 0], land: [[.5, .52, .58], [.42, .44, .5], 0xaab0bb, 0, 0], hurt: [[1, .5, .2], [1, .2, .05], 0xff8040, .8, 3] };
export const SPARKS = { cut: 70, kick: 34, thrust: 100, land: 50, hurt: 60, life: .5, speed: 5.5, drag: 5, fall: 7 }, SHAKE = { cut: .022, kick: .03, thrust: .036, land: .018, hurt: .03, time: .22 };
