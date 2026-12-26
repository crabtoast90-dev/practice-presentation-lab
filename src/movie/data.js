// The one-movie studio (movie.html): every number, name and fixed word. ?tune is not used here; change values in this file.
export const TOPICS = {
  a: { name: 'Alien Invasion', line: 'They came a very long way. They have lanterns for heads.', lead: 'The lead wears a yellow raincoat.' },
  p: { name: 'Pirates', line: 'Salt, rope, bad decisions and one very good hat.', lead: 'The lead wears a red captain\'s coat.' },
};
export const GENRES = {
  h: { name: 'Horror', line: 'Send them home with the lights on.' },
  c: { name: 'Comedy', line: 'Send them home with sore ribs.' },
};
export const PAIR = {   // how well a topic and a genre go together: shown while picking. pts goes on every critic's score
  ah: { label: 'Great fit', pts: 1.1, why: 'Something in the sky and nowhere to hide.' },
  ac: { label: 'Good fit', pts: .5, why: 'Nobody expects the invaders to queue politely.' },
  ph: { label: 'Good fit', pts: .5, why: 'The sea gives back what it took. Rarely done, so it had better be good.' },
  pc: { label: 'Great fit', pts: 1.1, why: 'Big hats, small brains, open water.' },
};
// card, title: seconds a card stays up at the least. drop: where the hit sits in the music file (tools/movie/sound-build.py prints it).
export const TONES = {
  grim: { name: 'Grim', line: 'Cold, slow, no jokes.', bpm: 80, drop: 51.098, rate: .92, cross: .3, aspect: 2.39, card: 2.6, title: 3.4, pace: 1.15 },
  camp: { name: 'Camp', line: 'More sequins. No, more.', bpm: 120, drop: 46.103, rate: 1, cross: .4, aspect: 1.85, card: 1.9, title: 2.6, pace: 1 },
  heartfelt: { name: 'Heartfelt', line: 'Bring tissues for the row behind.', bpm: 90, drop: 45.461, rate: .9, cross: .7, aspect: 2, card: 2.8, title: 3.4, pace: 1.2 },
  nasty: { name: 'Cheap and nasty', line: 'Shot in nine days. Looks like eight.', bpm: 143.09, drop: 37.104, rate: 1.1, cross: 0, aspect: 4 / 3, card: 1.6, title: 2.4, pace: 0.85 },
};
export const FIT = {   // tone against genre: shown while picking
  hgrim: { label: 'Great fit', pts: .8 }, hcamp: { label: 'Good fit', pts: .4 }, hheartfelt: { label: 'Odd fit, critics will split', pts: 0, split: 1.3 }, hnasty: { label: 'Good fit', pts: .4 },
  cgrim: { label: 'Odd fit, critics will split', pts: 0, split: 1.3 }, ccamp: { label: 'Great fit', pts: .8 }, cheartfelt: { label: 'Good fit', pts: .4 }, cnasty: { label: 'Good fit', pts: .4 },
};
// The trailers. The game cuts them; the player never sees a clip before the premiere. A shot is [clip, second it starts from, seconds on screen]; the seconds are stretched by the tone's pace and rounded to beats.
// Told the way real trailers are: open = shots between the parts of the premise, then the star, then run = the music's hit and the big moments, the tagline, flash = a burst of glimpses, the title, and last = one more joke or scare after the title.
export const CUTS = {
  pc: [
    { open: [['pc1', .5, 2], ['pc2', .2, 2]], run: [['pc5', .35, 1.6], ['pc4', .35, 1.3], ['pc3', .35, 1.6], ['pc6', 1.6, 1.4]], flash: [['pc2', 3.4, .5], ['pc5', 1, .5], ['pc6', 3.8, .5]], last: ['pc1', 3.5, 1.5] },
    { open: [['pc4', .3, 1.8], ['pc1', .5, 1.8]], run: [['pc6', 1.7, 1.6], ['pc2', .3, 1.6], ['pc5', .35, 1.5]], flash: [['pc4', 2.2, .5], ['pc6', 3.8, .5], ['pc1', 4, .5]], last: ['pc3', .4, 2.2] }],
  ac: [
    { open: [['ac2', .3, 2], ['ac3', .5, 1.8]], run: [['ac5', .8, 1.6], ['ac1', .5, 1.3], ['ac4', .4, 1.5]], flash: [['ac2', 2.2, .5], ['ac5', 2.2, .5], ['ac3', 3, .5]], last: ['ac6', 1.7, 2.2] },
    { open: [['ac1', .4, 2], ['ac4', .3, 1.8]], run: [['ac6', 1.8, 1.8], ['ac3', .5, 1.4], ['ac2', 1.6, 1.5]], flash: [['ac4', 3, .5], ['ac1', 2.4, .5], ['ac6', 3.8, .5]], last: ['ac5', .7, 2] }],
  ph: [
    { open: [['ph1', .5, 2.2], ['ph3', 1.8, 2]], run: [['ph4', .4, 1.6], ['ph2', .6, 1.4], ['ph5', .4, 1.6]], flash: [['ph3', 3.6, .5], ['ph1', 3, .5], ['ph4', 2.6, .5]], last: ['ph6', .5, 1.9] },
    { open: [['ph2', .4, 2.2], ['ph1', .5, 2]], run: [['ph6', .5, 1.7], ['ph4', .4, 1.5], ['ph3', 2.4, 1.6]], flash: [['ph2', 2.8, .5], ['ph6', 3.2, .5], ['ph4', 2.6, .5]], last: ['ph5', .4, 1.9] }],
  ah: [
    { open: [['ah1', .4, 2.2], ['ah2', .6, 2]], run: [['ah4', .6, 1.8], ['ah3', 1.2, 1.5], ['ah6', .6, 1.5]], flash: [['ah2', 3, .5], ['ah1', 3.2, .5], ['ah6', 3, .5]], last: ['ah5', 1.3, 1.9] },
    { open: [['ah2', .4, 2.2], ['ah4', .6, 2]], run: [['ah5', 1.4, 1.7], ['ah1', .8, 1.4], ['ah6', .6, 1.5]], flash: [['ah4', 3.2, .5], ['ah5', 3.4, .5], ['ah2', 3, .5]], last: ['ah3', .6, 2.2] }],
};
export const SHOTS_OF = (combo) => [1, 2, 3, 4, 5, 6].map((i) => combo + i);
export const STARS = {
  s1: { type: 'The legend', line: 'Forty films. Has never once blinked first.', idea: 'Odette Marlowe' },
  s2: { type: 'The nice one', line: 'Learned every crew member\'s name by lunch.', idea: 'Teddy Moon' },
  s3: { type: 'The big personality', line: 'Asks for a wind machine. Brings her own.', idea: 'Ruby Vantongeren' },
};
export const STAGES = [   // three stages, three things to pay for in each. want: the share that suits a horror and a comedy
  { name: 'Before the shoot', slate: 'Pre-production', things: [
    { id: 'script', name: 'Script', want: { h: 40, c: 45 }, hint: { h: 'Fear needs a reason. Pay the writer.', c: 'The jokes have to be on the page first.' } },
    { id: 'casting', name: 'Casting', want: { h: 25, c: 35 }, hint: { h: 'Somebody has to scream well.', c: 'Funny people are expensive. They know they are funny.' } },
    { id: 'sets', name: 'Sets and costumes', want: { h: 35, c: 20 }, hint: { h: 'A good dark room does half the work.', c: 'Nobody laughs at a wall.' } }] },
  { name: 'The shoot', slate: 'Production', things: [
    { id: 'acting', name: 'Acting', want: { h: 25, c: 45 }, hint: { h: 'Panic is hard to fake for six weeks.', c: 'More takes, better faces.' } },
    { id: 'camera', name: 'Camera and light', want: { h: 45, c: 20 }, hint: { h: 'What they cannot quite see scares them most.', c: 'Keep it bright, keep it simple.' } },
    { id: 'stunts', name: 'Stunts', want: { h: 30, c: 35 }, hint: { h: 'Somebody gets dragged off. Do it properly.', c: 'Falling over is an art.' } }] },
  { name: 'After the shoot', slate: 'Post-production', things: [
    { id: 'edit', name: 'Editing', want: { h: 30, c: 45 }, hint: { h: 'Hold it one second longer than is polite.', c: 'A joke dies half a second late.' } },
    { id: 'effects', name: 'Effects', want: { h: 25, c: 30 }, hint: { h: 'One good monster beats ten cheap ones.', c: 'Enough to sell the gag.' } },
    { id: 'sound', name: 'Sound', want: { h: 45, c: 25 }, hint: { h: 'Audiences hear a horror film before they see it.', c: 'A good splat needs a good splat noise.' } }] },
];
export const BUDGET = [4, 9, 5];   // millions per stage
export const SCORE = { base: 5.4, craft: 3.4, low: 2, high: 10 };
export const OPENING = { base: 15, power: 1.7, mid: 6.5 };   // millions: base x (average score / mid) ^ power
export const LIMIT = { studio: 26, star: 28, title: 44, tagline: 74, lead: 28, premise: 120 };
export const SHAPES = ['disc', 'arch', 'ticket', 'burst', 'drop', 'tower'];
export const EMBLEMS = ['moth', 'whale', 'cactus', 'teapot', 'key', 'bell', 'snail', 'hand'];
export const INKS = ['#e4492f', '#efb01f', '#1f7f78', '#24417f', '#d85f8b', '#6b3fa0', '#f7e8cb', '#1c1518'];
