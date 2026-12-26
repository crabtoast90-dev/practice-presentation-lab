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
// beats: how many beats a long shot, a quick shot and a card last. drop: where the hit sits in the music file (tools/movie/sound-build.py prints it).
export const TONES = {
  grim: { name: 'Grim', line: 'Cold, slow, no jokes.', bpm: 80, drop: 51.098, long: 4, quick: 2, rate: .92, cross: .3, aspect: 2.39, card: 4, title: 6 },
  camp: { name: 'Camp', line: 'More sequins. No, more.', bpm: 120, drop: 46.103, long: 6, quick: 2, rate: 1, cross: .4, aspect: 1.85, card: 6, title: 8 },
  heartfelt: { name: 'Heartfelt', line: 'Bring tissues for the row behind.', bpm: 90, drop: 45.461, long: 6, quick: 3, rate: .9, cross: .7, aspect: 2, card: 5, title: 6 },
  nasty: { name: 'Cheap and nasty', line: 'Shot in nine days. Looks like eight.', bpm: 143.09, drop: 37.104, long: 6, quick: 2, rate: 1.1, cross: 0, aspect: 4 / 3, card: 6, title: 10 },
};
export const FIT = {   // tone against genre: shown while picking
  hgrim: { label: 'Great fit', pts: .8 }, hcamp: { label: 'Good fit', pts: .4 }, hheartfelt: { label: 'Odd fit, critics will split', pts: 0, split: 1.3 }, hnasty: { label: 'Good fit', pts: .4 },
  cgrim: { label: 'Odd fit, critics will split', pts: 0, split: 1.3 }, ccamp: { label: 'Great fit', pts: .8 }, cheartfelt: { label: 'Good fit', pts: .4 }, cnasty: { label: 'Good fit', pts: .4 },
};
export const KINDS = { big: 'Big picture', close: 'Up close', jolt: 'Jolt' };
// Shots: name on the strip, kind, and the second in the clip where a long and a quick use start
export const SHOTS = {
  ah1: ['The sky over Main Street', 'big', .1, 1], ah2: ['A field of empty cars', 'big', .1, 1.4], ah3: ['The thing in the corridor', 'close', .5, 1.2], ah4: ['Faces at the window', 'close', .5, 1], ah5: ['Hands on the glass', 'jolt', .3, .9], ah6: ['Dinner goes up', 'jolt', .3, 1.1],
  ac1: ['Bad parking', 'big', .1, .8], ac2: ['Beach day', 'big', .3, 1], ac3: ['Thirty garden gnomes', 'close', .4, .7], ac4: ['Walking the pet', 'close', .2, .7], ac5: ['Toast', 'jolt', .1, .2], ac6: ['The bouncy castle leaves', 'jolt', .9, 1.5],
  ph1: ['Out of the fog', 'big', .3, 1.2], ph2: ['Low tide', 'big', .1, .5], ph3: ['Below deck', 'close', 1.2, 2.8], ph4: ['All hands', 'close', .3, .8], ph5: ['The deck gives way', 'jolt', .1, .5], ph6: ['What was in the chest', 'jolt', .3, .8],
  pc1: ['Stuck under the bridge', 'big', 1.2, 3.4], pc2: ['The swan armada', 'big', .1, 1], pc3: ['The big map', 'close', .1, .5], pc4: ['A large parrot', 'close', .2, .3], pc5: ['Wrong way round', 'jolt', .1, .3], pc6: ['Broadside of pies', 'jolt', .3, .8],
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
export const CUT = { least: 3, most: 6, bonus: .15 };
export const RULES = [   // the only three things the cut changes, shown to the player all the time
  { id: 'kinds', name: 'Show all three kinds of shot', small: 'Big picture, Up close and Jolt' },
  { id: 'jolt', name: 'Music hits on a Jolt', small: 'Put the hit on a Jolt shot' },
  { id: 'title', name: 'End on the title', small: 'Title card last in the strip' },
];
export const SCORE = { base: 5.4, craft: 3.4, low: 2, high: 10 };
export const OPENING = { base: 11.5, power: 1.7, mid: 6.5 };   // millions: base x (average score / mid) ^ power x 15% per rule kept
export const LIMIT = { studio: 26, star: 28, title: 44, tagline: 74, lead: 28, premise: 120 };
export const SHAPES = ['disc', 'arch', 'ticket', 'burst', 'drop', 'tower'];
export const EMBLEMS = ['moth', 'whale', 'cactus', 'teapot', 'key', 'bell', 'snail', 'hand'];
export const INKS = ['#e4492f', '#efb01f', '#1f7f78', '#24417f', '#d85f8b', '#6b3fa0', '#f7e8cb', '#1c1518'];
