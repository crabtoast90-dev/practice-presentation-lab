// Every number of the 3D fight stage (fight-look-3d.html). The fight has none here: its rules and numbers are the game's own (src/galaxy4/), played by src/fight-look/bout.js.
// The stage, in units of space. Every planet flies its own ring round its star, and a lap is its shot (Brian, 2026-12-30): lap 0 is the point of the ring that looks at the other star, there it fires. star: where it stands; up: which way its rings lie; big: everything of that side times this; turn: which way round. cam: the wide view, from where and at what.
export const STAGE = {
  tall: { fov: 50, cam: [[-.7, 65, 51.6], [-.7, 0, -1]], fill: .92, sides: [
    { star: [-1, 0, 15.5], up: [.10, 1, .06], big: .93, turn: 1 },
    { star: [1.2, 0, -17], up: [-.12, 1, .20], big: 1.10, turn: -1 }] },
  wide: { fov: 38, cam: [[-2, 42.5, 54.5], [-.6, -.2, .8]], fill: .5, sides: [
    { star: [-13.5, 0, 9], up: [-.10, 1, .10], big: .95, turn: 1 },
    { star: [14, 1, -11], up: [.12, 1, .24], big: 1.10, turn: -1 }] },
};
export const RINGS = { clear: .35, gap: 1.7, high: 2.8, star: 1.75, most: 14 }; // room between the star and the first planet; the least way from ring to ring (large planets push their neighbours further out); every other ring lies this much above or below; the star; the widest a system may be, wider ones are drawn smaller
export const SIZE = { common: 1.2, rare: 1.45, legendary: 1.9, front: 1.05, dark: .72 }; // how large a planet is: its rarity decides, not its ring (Brian, 2026-12-30); the one that takes the blows, and one that has gone dark
// The camera is calm (Brian, 2026-12-30: "worried about causing nausea"): one view of both systems, a slow drift, never a shake, a tilt or a turn, and it comes nearer twice, in a straight line: for the hardest blow and for the last planet.
export const CAM = { drift: [.9, .5], pace: [.11, .083], blow: .15, last: .21, least: .8, settle: .25 }; // units it drifts and how fast; the share of the picture's shorter side the planet's radius fills when it comes near; how near it may come as rings empty, and how slowly
export const CUT = { blow: 1.0, last: 1.1, wide: 1.5, end: 2.4 };   // seconds it takes to get to each view
export const DIVE = { in: 1.6, out: 1.3, show: [.94, .62] };       // from the map into the fight and back, seconds; how far out (1 the map, 0 the fight) the stage begins to show and hides the map
export const GLIDE = { wait: .30, most: .15, back: 1.6, end: .55 }; // while the clock waits the planets glide on at this share of their pace, at most this much of a lap, and lose that lead again this fast; how fast the winner's planets go on circling at the end
export const TIME = { intro: 1.9, fly: .30, flyBig: 1.0, big: .34, freeze: .22, slow: .3, dark: .95, quick: .62, last: 2.8, after: 1.4 }; // seconds: from the map to the first shot; a strike's flight, and that of the hardest one; how long the clock still waits after it; a planet going dark: the light breaks out, time runs slowly, all of it, one of several, the last; the closing card
export const BLOW = { most: .16, from: 3, till: 2.5 };            // share of the target's Health from which nothing grows further; the hardest blow is looked for this long after the start and before the end
// How a build looks. Two, four and six planets of an element are steps 1, 2 and 3.
export const BUILD = { fire: [0, .22, .55, 1], frost: [0, .25, .6, 1], caught: [.6, .5, .34, .12], strike: [1, 1.06, 1.14, 1.25], embers: [0, 2, 6, 13], jump: .75, hop: .10, shell: 1.05, legend: 1.3 }; // fire and frost on the rings, and how much of the enemy's fire takes hold of them, less the more frost there is; how much wider the strikes; embers or snow a second; seconds between two times Burn is seen to jump, and from planet to planet; the shell of ice, larger than the system by; a legendary planet's strike
export const STAR = { heat: [1, .46, .12], cold: [.36, .62, 1], water: [.16, .85, .62], light: [1, .80, .42], shadow: [.50, .30, 1] }; // the star takes the colour of the element there is most of
export const HEAVEN = { heat: '#ff7a34', cold: '#4f8dff', water: '#2fcf9a', light: '#e8b55a', shadow: '#8a5cff' }; // and so does its half of the sky
export const SPIN = .16;                                            // turns of a globe, radians a second
export const SKY = { span: 1.95 };  // how far round the painted sky reaches, radians from straight ahead

// ---- The budget, set for a phone before anything was drawn. The check counts against it (scripts/fight-look-3d-check.mjs).
export const BUDGET = { calls: 60, triangles: 140e3, fill: { low: 6, mid: 8, high: 11 }, memory: { low: 90, mid: 210, high: 620 }, load: { low: 2.6, mid: 5.6, high: 11 }, think: 3 }; // things drawn in one picture; triangles; how many times over the screen may be painted, everything counted; MB on the graphics card; MB to fetch; ms of thinking a picture on this check's machine
// px: pixels drawn at most; ratio: at most so many to a point of the screen; edge: smoothing of edges; map: size of a globe's picture per cube side; sky; glow: how much smaller the first picture of the glow is, and how many follow; sprites, shards: at most at once; paint: screens' worth of new effects allowed at once
export const QUALITY = {
  low:  { px: .55e6, ratio: 1.25, edge: 0, map: 192, sky: 1024, glow: [4, 3], sprites: 130, shards: 60, paint: 1.3, seg: 40, rocks: 26, stars: 260 },
  mid:  { px: 1.15e6, ratio: 2, edge: 2, map: 384, sky: 2048, glow: [2, 5], sprites: 260, shards: 130, paint: 2.8, seg: 56, rocks: 44, stars: 520 },
  high: { px: 3.4e6, ratio: 2.5, edge: 4, map: 640, sky: 2048, glow: [2, 6], sprites: 420, shards: 240, paint: 5, seg: 96, rocks: 70, stars: 900 },
};
export const STEPS = ['low', 'mid', 'high'], TOUCH_MAP = 384;     // a phone never loads the largest globes, even on the highest step
export const TRY = { good: 9, bad: 24 };                           // the trial before the fight: ms the card needs for one busy picture; under good a phone goes up a step, over bad anything goes down one
export const SLOW = { ms: 22, for: 1.2, gain: .12, after: 1.6, good: 18, calm: 2.5, up: 20 };   // while the fight plays: pictures longer than this, for so many seconds, lower the step; if that does not make them shorter by this share, the step was not the reason and it goes back up. good, calm: a step the trial took away is tried once more after so many seconds of pictures shorter than good, and stays if they stay shorter than up
