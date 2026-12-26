// Every word of the movie page that is assembled while playing: ideas for people who are stuck, what happened on set, and the four critics. Nothing here comes from an AI service at play time.
import { TOPICS, GENRES, SHOTS, STAGES } from './data.js';

export const IDEAS = {
  studio: ['Second Kettle Pictures', 'Bad Weather Films', 'Tall Order Studios', 'Left Shoe Pictures', 'Quiet Tuesday', 'Big Spoon Productions', 'Wet Paint Films'],
  title: { ah: ['The Quiet Ones Glow', 'Nobody Turn The Light On', 'Lamplighters', 'Leave The Cars'], ac: ['Take Me To Your Cashier', 'They Came For The Gnomes', 'Mostly Peaceful', 'Mind The Ship'], ph: ['Low Tide', 'The Crew Below', 'What The Net Brought Up', 'Salt In The Lungs'], pc: ['Captain, That Is A Duck Pond', 'Swan Song', 'Shiver Me Timing', 'The Worst Ship Afloat'] },
  tagline: { ah: ['Do not answer the light.', 'They are already in the garden.', 'Keep the curtains closed.'], ac: ['First contact. Last gnome.', 'They come in peace. They leave with everything on sale.', 'Earth was not ready for customers.'], ph: ['The sea keeps its promises.', 'Every crew needs new hands.', 'Never count the lanterns.'], pc: ['Fortune favours the buoyant.', 'All hands on the wrong deck.', 'X marks the wrong spot.'] },
  lead: { a: ['June Halloway', 'Doug from the shop', 'Officer Pim', 'Marnie Voss'], p: ['Captain Dot Barrow', 'Redcoat Mabel', 'Captain Ignatius Plum', 'One-Boot Sal'] },
  premise: { ah: ['A night porter is the last person awake when the lights come down the road.', 'Every lamp in town goes out. Then the ones in the garden come on.'], ac: ['When aliens land in a seaside village, only the shop girl knows how to work the till.', 'They crossed the galaxy for one thing, and the garden centre is closed on Sundays.'], ph: ['A captain sells her drowned crew to the sea, and the sea sends them back.', 'The treasure was never lost. It was locked up.'], pc: ['The most feared captain on the coast has a secret: nobody aboard can swim, sail or read a map.', 'To win back a stolen ship, a captain must raise an army of rental swans.'] },
};

const q = (s) => `“${s}”`;
// What happened on set, by the thing the player paid most for. T = topic letter
export const SET_NEWS = {
  script: { a: 'The writers turned in draft nine. {lead} now has a reason to stay in town.', p: 'The writers turned in draft nine. {lead} finally gets the last word on page ninety.' },
  casting: { a: '{star} read one line as {lead} and the room went quiet.', p: '{star} tried on the hat, became {lead}, and has not given the hat back.' },
  sets: { a: 'The village was built twice. The first one was too nice to invade.', p: 'The ship is real wood. So are the splinters. {star} has counted them.' },
  acting: { a: 'Take thirty-one. {star} made the lantern man cry inside his lantern.', p: 'Take thirty-one. {star} shouted at the sea and the sea stopped.' },
  camera: { a: 'They waited four hours for the right dusk. It lasted six minutes and looks it.', p: 'They waited four hours for real fog. Then they lost the ship in it.' },
  stunts: { a: 'The raincoat went through a hedge, a fence and a second hedge. {star} asked to go again.', p: 'Eleven people fell off the ship on purpose, and two did not mean to.' },
  edit: { a: 'The editor cut forty minutes and says nobody will miss the vicar.', p: 'The editor cut forty minutes, most of it rowing.' },
  effects: { a: 'The mothership now has windows. Somebody is standing in one of them.', p: 'The sea is now eleven percent bigger.' },
  sound: { a: 'The hum under the ship is a fridge, a cello and somebody\'s uncle.', p: 'The creaking is one old door, recorded two hundred times.' },
};

export const CRITICS = [
  { id: 'crane', name: 'Hollis Crane', paper: 'The Evening Lantern', cares: 'story', bias: -.4 },
  { id: 'bibi', name: 'Bibi Okonjo-Bell', paper: 'Popcorn Weekly', cares: 'fun', bias: .4 },
  { id: 'quill', name: 'Dr. Ansel Quill', paper: 'Frame and Shadow', cares: 'craft', bias: -.2 },
  { id: 'midge', name: 'Midge', paper: 'Back Row Radio', cares: 'trailer', bias: .2 },
];
// Written parts. [who, when, text]. who: critic ids or * ; when: tests on m (see below). Every critic says one opening about the score and one line about something the player did.
const has = (k) => (m) => !!m[k], up = (m) => m.s >= 7.5, mid = (m) => m.s >= 5 && m.s < 7.5, down = (m) => m.s < 5, all = (...f) => (m) => f.every((g) => g(m)), is = (k, ...v) => (m) => v.includes(m[k]);
const noTitle = has('notitle');
const VERDICT = [
  ['crane', up, 'I put my pen down after ten minutes and did not pick it up again.'], ['crane', up, 'A picture with something to say, and the manners to say it well.'], ['crane', up, '{T} is the real thing.'],
  ['crane', mid, 'There is a good film in here. It comes out to wave now and then.'], ['crane', mid, 'Respectable. I have been married to worse.'], ['crane', mid, '{T} knows where it wants to go and takes the bus.'],
  ['crane', down, 'I have seen shorter winters.'], ['crane', down, '{T} is ninety-four minutes long. I counted them all.'], ['crane', down, 'Somebody should have stopped them. Nobody did.'],
  ['bibi', up, 'I screamed, I clapped, I spilled everything I owned.'], ['bibi', up, 'Go tonight. Take your mum. Take MY mum.'], ['bibi', up, '{T}! {T}! I am having it put on a shirt.'],
  ['bibi', mid, 'A proper Friday night out. Get the large popcorn.'], ['bibi', mid, 'Not perfect, but I had a lovely time and I would do it again.'], ['bibi', mid, '{T} is a good time with a few bald patches.'],
  ['bibi', down, 'I wanted to love it. We are still friends.'], ['bibi', down, 'The popcorn was excellent.'], ['bibi', down, 'I checked my phone twice, and my phone was dead.'],
  ['quill', up, 'Remarkable. I have rearranged my top ten, and it was in ink.'], ['quill', up, 'Every frame has been thought about by somebody who was awake.'], ['quill', up, 'I shall be teaching {T} in the spring.'],
  ['quill', mid, 'Uneven, but uneven in interesting places.'], ['quill', mid, 'One sees what they were reaching for. Now and then, they touch it.'], ['quill', mid, '{T} has a handful of images I will keep.'],
  ['quill', down, 'I admired the font.'], ['quill', down, 'A film made entirely of first ideas.'], ['quill', down, '{T} raises one question, and it is about the refund.'],
  ['midge', up, 'WE HAVE A WINNER, back row! Feet off the seats, show some respect.'], ['midge', up, 'Saw it twice. Paid once. Worth both.'], ['midge', up, '{T}: the whole back row stood up. The back row never stands up.'],
  ['midge', mid, 'Solid. The back row stayed till the end, and that is a rave from us.'], ['midge', mid, 'Good bits: good. Other bits: also in the film.'], ['midge', mid, '{T} gets a thumbs up from me and a sideways thumb from Gary.'],
  ['midge', down, 'Back row was asleep by the second reel. Gary snores.'], ['midge', down, 'We made our own fun.'], ['midge', down, '{T}? More like time for the bus.'],
];
const REASON = [
  // their own words
  ['crane', has('premise'), 'The pitch is {P} and, to its credit, it means it.'], ['crane', all(has('premise'), down), 'We are promised this: {P} We are still waiting.'], ['crane', all(has('premise'), up), 'You read {P} on the way in and roll your eyes. You do not roll them on the way out.'],
  ['crane', has('tagline'), 'The poster says {G} The film mostly agrees.'], ['crane', all(has('tagline'), down), 'The poster says {G} The poster is the best part.'],
  ['bibi', has('lead'), 'I am dressing up as {L} for the next three parties, sorry in advance.'], ['bibi', has('star'), '{S} as {L}? Whoever thought of that deserves a cake.'], ['bibi', all(has('star'), down), '{S} is trying so hard. Somebody give {S} a hug and a better film.'], ['bibi', all(has('star'), up), '{S} could read me a gas bill and I would cry.'],
  ['bibi', has('tagline'), '{G} I have said it to four people today already.'], ['bibi', has('premise'), 'My sister asked what it was about. I said {P} She already had her coat on.'],
  ['bibi', has('studio'), 'I cheered when the {U} logo came up and I do not even know them.'],
  ['quill', has('studio'), '{U} is a studio with a point of view. I look forward to finding out what it is.'], ['quill', has('star'), '{S} plays {L} from the shoulders down. It is a brave choice and the right one.'],
  ['crane', has('about'), 'I went in for the monsters and stayed for the {N}.'], ['crane', has('about'), 'A film about somebody like the {N} should know what that somebody does all day. This one does, just.'],
  ['bibi', has('about'), 'The {N}! I would follow the {N} into any building, lit or unlit.'], ['bibi', has('about'), 'Whoever decided the {N} should carry this one, I am buying you lunch.'],
  ['quill', has('about'), 'That it should all fall to the {N}, of all people, is the whole of the idea. It is a good idea.'], ['quill', has('about'), 'The {N} is all of us, on a bad night.'],
  ['midge', has('about'), 'Finally, the {N} gets a film. Gary has been asking since March.'], ['midge', has('about'), 'My uncle knew somebody just like the {N}. He says it is nothing like this. He cried anyway.'],
  ['crane', has('title'), 'I wrote {T} on my hand so I would remember to have an opinion.'], ['crane', has('title'), '{T} looks well on a marquee, which is half the battle.'],
  ['bibi', has('title'), 'I said {T} out loud on the bus and two people asked for tickets.'], ['bibi', has('title'), 'If you see one film called {T} this year, let it be this one.'],
  ['quill', has('title'), 'One leaves asking what {T} truly refers to. I have three theories.'], ['quill', has('title'), 'Say {T} slowly. That is most of the argument.'],
  ['midge', has('title'), 'Gary has been whispering {T} in a deep voice all day.'], ['midge', has('tagline'), 'Trailer goes {G} and the whole row went OOOOH.'], ['midge', has('lead'), 'Every time {L} came on we threw popcorn. In a good way.'], ['midge', has('star'), 'If {S} is reading this: hi.'], ['midge', has('premise'), 'It is about, and I quote, {P} Sold. Shut up. Sold.'], ['midge', noTitle, 'It has no title. No title! Gary asked for two tickets to nothing and got in.'],
  ['crane', noTitle, 'They have released it untitled. I respect the honesty.'], ['quill', noTitle, 'Leaving it untitled is either courage or an oversight. I have chosen courage.'], ['bibi', noTitle, 'It does not have a name, so I am calling it Kevin.'],
  // the pairing
  ['crane', all(is('combo', 'ah'), up), 'Alien horror is an old house, and they found a new room in it.'], ['crane', all(is('combo', 'ac'), up), 'I did not expect an invasion to hinge on garden gnomes, and I did not expect to care.'], ['crane', all(is('combo', 'ph'), up), 'Pirates have been a joke for so long that I forgot the sea is frightening.'], ['crane', all(is('combo', 'pc'), up), 'Pirates and pratfalls belong together, like rum and regret.'],
  ['crane', all(is('genre', 'h'), mid), 'It wants to frighten me and does so roughly every eleven minutes.'], ['crane', all(is('genre', 'c'), mid), 'I laughed four times, and I keep records.'], ['crane', all(is('topic', 'a'), down), 'The aliens come all that way and find nothing to do.'], ['crane', all(is('topic', 'p'), down), 'The ship leaves harbour. The story stays on the quay.'], ['crane', all(is('tone', 'grim'), (m) => !down(m)), 'It never winks, and I am grateful.'], ['crane', all(is('tone', 'camp'), (m) => !down(m)), 'It is all feathers, but somebody has counted the feathers.'], ['crane', all(is('tone', 'heartfelt'), (m) => !down(m)), 'It wears its heart where one can see it, slightly left of centre.'], ['crane', all(is('tone', 'nasty'), (m) => !down(m)), 'It looks like it cost nine pounds, and every pound is on screen.'], ['crane', is('top', 'sets', 'effects', 'stunts'), 'They spent on what one sees. I went looking for what one feels.'],
  ['quill', all(is('genre', 'h'), down), 'Darkness is not the same as depth, and here we have a great deal of darkness.'], ['quill', all(is('topic', 'p'), up), 'The red coat moves through every frame like a sentence with a point.'], ['quill', all(is('topic', 'a'), up), 'The yellow coat moves through every frame like a sentence with a point.'],
  ['midge', is('combo', 'ah', 'ac'), 'Lantern heads! Gary has made one out of a lampshade. It is stuck.'], ['midge', is('combo', 'ph', 'pc'), 'Boats! Finally! The back row is a very pro-boat row.'],
  ['bibi', is('combo', 'ah'), 'Alien horror just WORKS, and I slept with every light on. Then I remembered the lanterns.'], ['bibi', is('combo', 'ac'), 'Funny aliens! Queueing! I would let them invade my street.'], ['bibi', is('combo', 'ph'), 'Scary pirates, why is that not a thing already? Make it a thing.'], ['bibi', is('combo', 'pc'), 'Silly pirates are the best pirates and I will be taking no questions.'],
  // tone
  ['quill', all(is('tone', 'grim'), is('genre', 'h')), 'It is so grim that I found my own coat comforting. Correct.'], ['quill', all(is('tone', 'grim'), is('genre', 'c'), up), 'A comedy with a face like a funeral. The straighter it plays, the harder I laughed.'], ['quill', all(is('tone', 'grim'), is('genre', 'c'), (m) => !up(m)), 'A comedy lit like a funeral. Somebody blinked, and it was the jokes.'],
  ['quill', is('tone', 'camp'), 'High camp, played by people who know exactly how high.'], ['quill', all(is('tone', 'heartfelt'), is('genre', 'h'), up), 'It dares to be tender in the dark, and the monsters are sadder for it.'], ['quill', all(is('tone', 'heartfelt'), is('genre', 'h'), (m) => !up(m)), 'A horror film that wants a cuddle. I did not know where to put my hands.'], ['quill', all(is('tone', 'heartfelt'), is('genre', 'c')), 'It loves its idiots, which is the hard part of comedy.'],
  ['quill', is('tone', 'nasty'), 'It looks as if it was developed in a bucket. I mean this as praise.'], ['midge', is('tone', 'nasty'), 'Scratches on the film, hair in the gate, ten out of ten for filth.'], ['midge', is('tone', 'camp'), 'The big brass bit in the trailer made Gary dance. Nobody needed that.'], ['midge', is('tone', 'grim'), 'That one low note in the trailer moved my drink.'], ['midge', is('tone', 'heartfelt'), 'The piano started and Gary had something in his eye. It was tears.'],
  ['bibi', is('tone', 'heartfelt'), 'I cried off one eyelash and I am not even sorry.'], ['bibi', is('tone', 'camp'), 'So much glitter in the tone alone. My people.'],
  // money: most (top) and least (starved) paid-for things
  ['crane', is('top', 'script'), 'The money went into the script and you can hear it.'], ['crane', is('starved', 'script'), 'I am told the script cost next to nothing. I could have guessed the figure.'], ['quill', is('top', 'camera'), 'The camera and light were given a fortune, and they gave it back with interest.'], ['quill', is('starved', 'camera'), 'It was lit, I think, by somebody opening a fridge.'], ['quill', is('top', 'sets'), 'The sets are so good that I looked for the door.'], ['quill', is('top', 'edit'), 'Cut with a scalpel. Not one shot overstays.'], ['quill', is('starved', 'edit'), 'The scenes end when they get tired.'],
  ['bibi', is('top', 'casting'), 'Spent it all on the cast, and every face is a treat.'], ['bibi', is('top', 'acting'), 'The acting! I forgot I was sitting next to my ex.'], ['bibi', is('starved', 'acting'), 'Some of the acting could be sanded down and sold as shelves.'], ['bibi', is('starved', 'casting'), 'I am fairly sure one of them was just passing by.'],
  ['midge', is('top', 'stunts'), 'The STUNTS. Somebody\'s insurance man is crying and it was worth it.'], ['midge', is('starved', 'stunts'), 'The big stunt is a man sitting down quickly.'], ['midge', is('top', 'effects'), 'They blew the money on effects, the only correct place to blow it.'], ['midge', is('starved', 'effects'), 'I could see the string. Everybody could see the string. I loved the string.'], ['midge', is('top', 'sound'), 'So LOUD. My fillings are humming.'], ['midge', is('starved', 'sound'), 'Sounded like it was recorded in a sock.'],
  // the cut
  ['midge', has('hitShot'), 'The music drops right on {H} and the whole row lost it.'], ['midge', has('hitTitle'), 'The music drops right on the title. Goosebumps. On my KNEES.'], ['midge', has('first'), 'It opens on {F}. OPENS on it. Who does that? I love them.'], ['midge', all(has('short')), 'Tiny trailer. In, out, wallet gone.'], ['midge', has('fast'), 'That trailer is cut so fast I think I am in it.'],
  ['quill', has('first'), 'To begin with {F} is a statement.'], ['quill', has('slow'), 'The trailer lets its shots breathe. Nobody lets shots breathe any more.'], ['crane', has('lastTitle'), 'The trailer ends on the title, as God and the projectionist intended.'], ['bibi', has('last'), 'The trailer finishes on {Z} and I bought my ticket in the dark.'], ['bibi', has('hitShot'), 'When the music hit on {H} I grabbed a stranger. We are having lunch.'],
];
// a hash that turns one movie into one fixed set of reviews
export function seedOf(s) { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.codePointAt(0), 16777619); return h >>> 0; }
export function dice(seed) { let a = seed; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const stop = (s) => (/[.!?…。！？]$/.test(s) ? s : s + '.');
const low = (s) => `“${s}”`;

// facts: what rules.js knows about the movie. Returns one line of verdict and one of reason per critic; at least two of the four quote the player's own words.
// Who the premise is about: "A night janitor hears..." gives "night janitor". Only a plain "a" or "an" and at most three words before something that ends it; when in doubt, nothing.
const ENDS = /^(who|whose|that|which|and|or|but|with|in|on|at|of|from|to|for|when|while|is|was|has|had|can|must|will|would|may|gets|goes|the|a|an|her|his|their|must|cannot|won't|can't|about|by|under|inside|and|whom|made|found|lost)$|[^s]s$/i;
export function about(s) {
  const m = /^(?:when |after |if |as |one night,? )?an? (.+)/i.exec((s ?? '').trim()); if (!m) return ''; const out = [];
  for (const w of m[1].split(' ')) { if (out.length && ENDS.test(w)) return out.join(' ').toLowerCase(); if (!/^[a-z][a-z'-]*,?$/i.test(w) || out.length === 3) return ''; out.push(w.replace(',', '')); if (w.endsWith(',')) return out.join(' ').toLowerCase(); }
  return '';
}
export function reviews(m, scores) {
  const r = dice(seedOf(JSON.stringify([m.title, m.tagline, m.lead, m.premise, m.combo, m.tone, m.first, m.hit, m.last, scores]))), used = new Set(), themes = {};
  const say = { N: about(m.premise), T: m.title ? q(m.title) : 'This untitled thing', G: q(stop(m.tagline)), L: m.lead, S: m.star, U: m.studio, H: low(SHOTS[m.hitShot]?.[0] ?? ''), F: low(SHOTS[m.first]?.[0] ?? ''), Z: low(SHOTS[m.last]?.[0] ?? ''), P: q(stop(m.premise)), p: q(m.premise.replace(/[.\u3002]+$/, '')) };
  const fill = (t) => t.replace(/\{P\}(?= and| on)/g, '{p}').replace(/\{([TGLSUHFZPpN])\}/g, (_, k) => say[k]);   // one pass, so nothing the player types is ever read as a blank
  const own = (t) => /\{[TGLPSUN]\}/.test(t), take = (list) => { const x = list[Math.floor(r() * list.length)]; used.add(x[2]); return x[2]; };
  const tokens = (t) => t.match(/\{[A-Z]\}/g) ?? [];
  m = { ...m, about: about(m.premise) };
  const namer = Math.floor(r() * CRITICS.length), noticer = (namer + 1 + Math.floor(r() * 3)) % 4;   // one critic always names the movie, and another says who it is about, when the premise tells
  return CRITICS.map((c, i) => {   // three lines: a verdict, one that quotes the player's own words, one that reacts to a choice
    const f = { ...m, s: scores[i] }, ok = (x) => x[0] === c.id && x[1](f) && !used.has(x[2]) && !(x[2].includes('{T}') && m.notitle), fresh = (x) => tokens(x[2]).every((t) => (themes[t] ?? 0) < (t === '{T}' ? 2 : 1)), theirs = (x) => own(x[2]) || x[1] === noTitle;
    const from = (...lists) => { const l = lists.find((y) => y.length) ?? []; if (!l.length) return ''; const x = take(l); for (const t of tokens(x)) themes[t] = (themes[t] ?? 0) + 1; return x; }, R = REASON.filter(ok), V = VERDICT.filter(ok);
    const verdict = from(V.filter((x) => !own(x[2])), V), words = from(i === namer ? R.filter((x) => x[2].includes('{T}')) : i === noticer ? R.filter((x) => x[2].includes('{N}')) : [], R.filter((x) => theirs(x) && fresh(x)), V.filter((x) => own(x[2])), R.filter(theirs)), choice = from(R.filter((x) => !theirs(x) && fresh(x)), R.filter((x) => !theirs(x)));
    return { ...c, score: scores[i], lines: [verdict, words, choice].map(fill) };
  });
}
export const COUNT = { verdicts: VERDICT.length, reasons: REASON.length };
export const news = (id, m) => SET_NEWS[id][m.topic].replace(/\{(lead|star)\}/g, (_, k) => m[k] || 'the lead');
