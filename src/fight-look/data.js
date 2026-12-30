// Every number of the staged fight (fight-look.html). The fight itself has none here: its rules and numbers are the game's own (src/galaxy4/).
// Places are in points of the stage, middle of the picture = 0, forward: how far from the middle towards the own star, side: left or right. First place: the front, which takes the blows. unit: the size of screen these places were drawn for.
export const PLACES = {
  tall: { unit: [390, 720], lean: 16, star: 340, starR: 28, at: [[98, 0, 50], [180, -106, 35], [178, 104, 35], [262, 126, 28], [256, 2, 31], [266, -126, 28]] },
  wide: { unit: [1240, 600], lean: -34, star: 610, starR: 52, at: [[142, 0, 76], [304, -150, 53], [300, 150, 53], [462, 196, 43], [446, 0, 47], [466, -200, 43]] },
};
export const TIME = { intro: 1.7, fly: .2, freeze: .2, slow: .34, dark: 1.0, quick: .62, last: 2.3, after: 1.5 };   // seconds: the opening; a strike's flight; the still picture when a planet goes dark, how slow it runs after that, how long the fight clock waits in all, the same when the next follows within a moment, and for the last; before the result comes up
export const BLOW = { big: .085, huge: .13, most: .16 };        // share of the target's Health from which the camera minds a blow, from which the picture stops for a blink, and from which nothing grows further
export const CAMERA = { big: 1.13, dark: 1.5, last: 1.62, rest: 1.25, shake: 9, roll: .02 };
export const SPIN = 1.5;                                        // pictures of a planet's turn in a second, as in the game
export const ROWS = 5;                                          // rows of a planet's sheet that are kept on the graphics card (of 8): half a minute of turning
export const QUALITY = [{ px: .62e6, bloom: false }, { px: 1.0e6, bloom: true }, { px: 2.1e6, bloom: true }];   // pixels drawn at most, and whether bright things glow; the page steps down by itself when a device cannot keep up
export const SLOW = { ms: 21, for: 1.2 };                       // a picture that takes longer than this, for this many seconds, lowers the quality by a step
