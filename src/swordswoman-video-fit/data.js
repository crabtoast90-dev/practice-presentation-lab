// Every number of the page. Moves themselves come from tools/swordswoman-video-fit/ as finished files.
export const DIR = './swordswoman-video-fit/', HER = './swordswoman/', FPS = 60;
export const MOVES = [{ id: 'combo', name: 'Four-hit combo', stops: ['combo-1', 'combo-2', 'combo-3'] }, { id: 'slash', name: 'Overhead slash' }, { id: 'cuts', name: 'Two quick cuts', stops: ['cuts-1'] }];
// the moment of a blow in six ways (u: A, with the underhand swing driven from legs and hips; its other two moves are A's); k: how hard the camera shakes
export const HITS = [{ id: '', name: 'Today', k: 1 }, { id: 'a', name: 'A: she never slows', k: 1 }, { id: 'b', name: 'B: blade drags', k: 1 }, { id: 'c', name: 'C: robot hit harder', k: 1.7 }, { id: 'd', name: 'D: one clean cut', k: 1 }, { id: 'u', name: 'A + new underhand', k: 1, only: 'cuts' }];
export const CAMS = {
  high: { name: 'High', at: [-4.7, 5.5, -2.9], to: [0, .5, .55], fov: 24, follow: .9 },
  close: { name: 'Close', at: [-4.1, 1.0, -.35], to: [0, .78, 1.0], fov: 39, follow: 1 },
};
// the very camera of the clips, for the view with the clip above
export const CLIP = { combo: { at: [-9.6, 1.42, 3.55], to: [0, 1.42, 2.02], fov: 21.2 }, near: { at: [-7.3, 1.30, 1.95], to: [0, 1.30, .72], fov: 23.5 } }, BAND = [200, 800];
// colour of what flies off, of the flash and its size, and how much it lights the room
export const BURST = { cut: [[1, .62, .28], [1, .25, .05], 0xffb070, .75, 3], thrust: [[1, .75, .4], [1, .3, .08], 0xffc890, 1.0, 4], kick: [[.93, .94, .97], [.7, .72, .78], 0xe8ecf4, .5, 0], land: [[.62, .64, .69], [.55, .57, .62], 0xaab0bb, 0, 0] };
export const BLEND = .12, ROBOT_AT = 2.05, FADE = .22, SLOW = .25;
export const TRAIL = { time: .10, steps: 22, from: .62, tip: 1.10, speed: [9, 20], color: 0xff1a14, alpha: .5 };
export const SPARKS = { cut: 70, kick: 34, thrust: 100, land: 60, life: .5, speed: 5.5, drag: 5, fall: 7 }, SHAKE = { cut: .022, kick: .03, thrust: .036, land: .018, time: .22 };
