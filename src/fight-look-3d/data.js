// Every number of the 3D fight stage (fight-look-3d.html). The fight has none here: its rules and numbers are the game's own (src/galaxy4/), played by src/fight-look/bout.js.
// The stage, in units of space. Every planet flies its own ring round its star, and a lap is its shot (Brian, 2026-12-30): lap 0 is the point of the ring that looks at the other star, there it fires. star: where it stands; up: which way its rings lie; big: everything of that side times this; turn: which way round. cam: the wide view, from where and at what.
export const STAGE = {
  tall: { fov: 50, cam: [[0, 63, 50], [0, 0, -1]], fill: .92, sides: [
    { star: [-1, 0, 15.5], up: [.10, 1, .06], big: .93, turn: 1 },
    { star: [1.2, 0, -17], up: [-.12, 1, .20], big: 1.10, turn: -1 }] },
  wide: { fov: 38, cam: [[-2, 37, 48], [.3, -1, 0]], fill: .5, sides: [
    { star: [-13.5, 0, 9], up: [-.10, 1, .10], big: .95, turn: 1 },
    { star: [14, 1, -11], up: [.12, 1, .24], big: 1.10, turn: -1 }] },
};
export const RINGS = { inner: 3.3, gap: 2.1, high: 2.0, size: 1.1, more: .08, front: 1.17, star: 1.75 }; // the innermost ring, the way to the next; every other ring lies this much above or below, so that large planets pass each other; size of the innermost planet, more for each ring further out, and for the one that takes the blows; the star
export const CUT = { blow: .60, dark: .36, near: .36, last: .45, end: 1.7, wide: .85 }; // seconds the camera takes to get to each kind of shot
export const GLIDE = { wait: .30, most: .15, back: 1.6, end: .55 }; // while the clock waits the planets glide on at this share of their pace, at most this much of a lap, and lose that lead again this fast; how fast the winner's planets go on circling at the end
export const TIME = { intro: 2.7, fly: .30, flyBig: .58, big: .34, freeze: .24, slow: .3, dark: 1.25, quick: .74, last: 3.0, after: 1.6 }; // seconds: the opening; a strike's flight, and that of one the camera goes to; how long the clock still waits after such a one lands; the still moment before a planet bursts, how slow the picture runs after it, how long the clock waits in all, the same when the next follows at once, and for the last planet; before the result comes up
export const BLOW = { most: .16, close: [.045, .098], rest: 2.6 };   // share of the target's Health from which nothing grows further; from which the camera goes close (your blows, theirs: yours are many and small); seconds between two such moments
export const SPIN = .16;                                            // turns of a globe, radians a second
export const SKY = { you: '#ff7a34', them: '#4f8dff', span: 1.95 };  // the colours of the two halves of the sky; how far round the painted sky reaches, radians from straight ahead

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
