// The reveal look test (reveal-look.html): which worlds, which sequences, every moment in seconds after the light arrives. The game itself is not touched and nothing here reads it.
export const ONE_COMMON = 'candela', TEN = ['tephra', 'hoar', 'lorelei', 'opaline', 'gloam', 'brasier', 'snowmere', 'marisol', 'tansy', 'umber'];
export const CAST = ['candela', 'thalor', 'phaedra', 'perenna', 'thetis', 'vesper', 'proserpine', ...TEN];
// What the page offers. The note says why a world is here.
export const WORLDS = [['candela', 'Common'], ['thalor', 'Rare, Water'], ['phaedra', 'Legendary, Fire'], ['perenna', 'Legendary, Ice'], ['thetis', 'Legendary, Water'], ['vesper', 'Legendary, Light'], ['proserpine', 'Legendary, Shadow'], ['ten', 'Ten commons in a row']];
export const SEQS = [
  { id: 'today', name: 'Today', bet: 'The game as it is, in the new typefaces: the same film change for every trait, and the last one gets a held breath and a flash.' },
  { id: 'trip', name: 'Today with the journey', bet: 'The bet: today’s music, sounds and flash, beat for beat. Only the way from place to place is new: you rise out of one place, see the planet turn, and sink into the next.' },
  { id: 'roll', old: true, name: 'Drum roll', bet: 'The bet: an old drum roll, played softly. Low drums swell under the art, and as they resolve into the music the name fades in.' },
  { id: 'swell', old: true, name: 'Swell', bet: 'The bet: no drums at all. Strings and voices rise, the picture slowly brightens with them, and light passes along the name as it appears.' },
  { id: 'hush', old: true, name: 'Hush', bet: 'The bet: quiet is the biggest effect. The music thins out to two far drum strokes and then nothing. The name fades in on the darkened picture, and the art and the music come back round it.' },
  { id: 'grand', old: true, name: 'Grand descent', bet: 'The bet: art first, then a real moment. The pace lies between the two other descents. Before a rare or unique trait the music climbs and the picture holds its breath, then light pours out of the film as the name lands.' },
  { id: 'calm', old: true, name: 'Slow descent', bet: 'The bet: the art is the suspense. The same journey without effects. Every film has the screen to itself first, then its words come up quietly, and only then you travel on.' },
  { id: 'element', old: true, name: 'The element', bet: 'The bet: the world itself does the revealing. Its element burns, freezes, floods, blinds or darkens the picture, and the next film comes out of it.' },
  { id: 'descent', old: true, name: 'The descent', bet: 'The bet: one unbroken journey. You never leave the planet, and the rarer it is, the deeper you fall.' },
  { id: 'rule', old: true, name: 'The rule', bet: 'The bet: what a unique planet does is the shock. The screen goes black, its rule is spoken, and you go through its name into the film.' },
];
// hit2: the second trait lands; hit3: the third, unique one; stay and rare: how long after the last landing a press goes on. The second film starts at 7.2 in all three (three bars of 2.4), where a common world's card comes.
// The slow descent (calm) names every trait in full: words at hit1 to hit3, the camera leaves at leave1 and leave2, the next film fills the screen at there2 and there3.
// The grand descent is the same journey in the middle between the slow one and the first; opens and closes: how long a film takes to open and to close; lift: the light at the moment of a rare and of a unique trait.
// Drum roll, swell and hush (Brian, 2026-12-31: less time on the common art, a slower way from the common to the rare, no sound effects at the names) share one timetable: the first film leaves 2.4 s earlier than in the grand descent, and both journeys take 3.6 s. mood: how picture and name behave at a rare or unique trait; soft: how strongly, for the rare and for the unique one.
// Today with the journey (trip): when the camera leaves and when the next film fills the screen, counted from the moment at which today's film changes; how long a film takes to close and to open; melt: the page's own film and the canvas over each other; words: how long before the change the words go.
export const TRIP = { before: 1.3, after: 2.1, closes: 1.4, opens: 1.8, melt: .35, words: .3 };
const SOFT = { hit1: 7.2, leave1: 9.6, there2: 13.2, hit2: 16.8, leave2: 20.4, there3: 24, hit3: 28.8, stay: 2.4, rare: 2.4, opens: 1.8, closes: 1.4, soft: [0, .7, 1] };
export const TIMES = { roll: { ...SOFT, mood: 'roll' }, swell: { ...SOFT, mood: 'swell' }, hush: { ...SOFT, mood: 'hush' }, grand: { hit1: 8.4, leave1: 12, there2: 14.4, hit2: 18, leave2: 21.6, there3: 25.2, hit3: 30, stay: 2.4, rare: 2.4, opens: 1.6, closes: 1.3, lift: [0, .6, 1] }, calm: { hit1: 9.6, leave1: 14.4, there2: 18, hit2: 22.8, leave2: 27.6, there3: 32.4, hit3: 38.4, stay: 2.4, rare: 2.4 }, element: { hit2: 12, hit3: 19.2, stay: 2.4, rare: 2.4 }, descent: { hit2: 12, hit3: 21.6, stay: 2.4, rare: 2.4 }, rule: { hit2: 12, hit3: 21.6, stay: 2.4, rare: 2.4 } };
// A unique trait's rule in four breaths. Put together they are the game's own words, which the check compares.
export const PHRASES = {
  phaedra: ['In every fight,', 'the first planet you lose', '*comes back at once*', 'with 60% of its Health.'],
  perenna: ['Each of your planets', 'strikes *2% harder*', 'for every year since you took it,', 'up to *80%*.'],
  thetis: ['Every planet and the capital', 'earn *3% more*', 'for each technology', 'you have.'],
  vesper: ['All your planets count as', '*being beside each other,*', 'so whatever helps a neighbour', '*helps all of them.*'],
  proserpine: ['Each Prestige planet you have', '*also earns Energy and Science,*', 'each worth 35%', "of its trait's Prestige."],
};
export const SAID = [15, 16.2, 17.4, 18.6], NAMED = 19.5;   // when each breath is spoken, and when the name stands there
export const KIND = { heat: 0, cold: 1, water: 2, light: 3, shadow: 4 };
export const ROOT = { heat: 50, cold: 52, water: 45, light: 57, shadow: 48 };
export const COLOUR = { heat: [1, .42, .18], cold: [.45, .74, 1], water: [.25, .9, .7], light: [1, .83, .42], shadow: [.68, .5, 1], energy: [1, .77, .24], food: [.62, .86, .38], science: [.44, .83, 1], prestige: [1, .9, .66] };
// Free places on the frozen map, in pixels of a 1280 x 720 and of a 390 x 844 screen. The first is for a single reveal.
export const PLACES = { laptop: [[1003, 227], [887, 171], [1072, 133], [602, 139], [489, 128], [680, 458], [1007, 465], [1031, 577], [858, 40], [535, 297], [773, 242]], phone: [[332, 72], [161, 245], [101, 386], [60, 235], [231, 530], [313, 336], [65, 495], [166, 595], [278, 622], [214, 749], [296, 790]] };
// A phone's limits, as set for the 3D fight test (BUDGET in src/fight-look-3d/data.js, middle step), copied so that this page depends on nothing.
export const BUDGET = { calls: 60, tris: 140000, screens: 8, gpu: 210, load: 5.6, think: 3 };
