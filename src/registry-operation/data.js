// The Registry, the night as squad combat: every number of its rules. Names and gifts come from the shared sheet (KellyNToast1, registry-one-night).
// The timeline, the points and the sides are the castle's 3D fight (royal-squad-dynasty); cover, sneaking, the escort, the gifts and Hollis are new.
export const G = {
  line: { max: 100, half: 50 }, ap: 100, diag: 10 / 7,
  arc: { side: 60, back: 150, sideX: 1.25, backX: 1.5 }, critX: 1.5, crit: 10,
  edge: { each: 0.2, most: 5 },            // Red Edge: each blow Akane lands
  ambush: 2,                              // an attack from hiding: this many times the harm, and it cannot miss
  cover: { low: 30, high: 45, brace: 15 },           // taken off the chance to hit
  far: { from: 5, each: 5 },              // chance lost for each tile past this
  beats: { sight: 'guile', guile: 'force', force: 'sight' }, natureX: 1.4, natureLow: 0.8,
  // how far Lantern sees. half: half the angle of a calm person's sight. hide: past this, low cover in between hides whoever is behind it
  sight: { inside: 7, outside: 6, hunt: 9, huntOut: 8, half: 62, near: 1.5, hide: 3, fog: 2, loud: 9, thud: 3 },
  missed: 150, missedHeard: 60,            // after the first of theirs goes down unseen: how long until that one is missed and the alarm goes up, and how much longer if you have listened in
  wary: 1.3,                              // the ace, once she has been hit: an ambush is worth this much against her
  notice: 22,                             // whoever notices you calls it in this much later, unless somebody stops them
  vans: [[45, 3], [160, 3], [280, 3]],    // after the alarm: when, and how many
  hollis: { alarm: 60, near: 25 },       // when the ace arrives after the alarm: plainly, and when heat has her close by. She never comes by herself
  force: 60,                              // points it takes to force a door that nobody has made ready
  carry: { lift: 25, step: 3, time: 150 }, // a fallen spy: lifting her, what each step costs more, and how long before Lantern takes her
  most: 9,
  walkBlade: 0,
};
export const NATURE = { sight: 'Sight', guile: 'Guile', force: 'Force' };
// step: points for one tile. aim: chance to hit in the open, close by. back: earlier on the line by this much
export const SPIES = {
  sayo: { name: 'Sayo', hp: 125, step: 5, aim: 82, weapons: ['pistol', 'shortsword'], own: 'quietcut', job: 'The ambusher', look: 'Strikes first and is gone.' },
  mikage: { name: 'Mikage', hp: 110, step: 6, aim: 88, weapons: ['aimed'], own: 'steady', job: 'The patient shot', look: 'Waits, then does not miss.' },
  akane: { name: 'Akane', hp: 155, step: 5, aim: 74, weapons: ['pistol', 'katana'], own: 'rededge', job: 'The one who builds', look: 'Weak first swing, terrifying fifth.' },
  kaya: { name: 'Kaya', hp: 120, step: 5, aim: 80, weapons: ['pistol', 'smg'], own: 'windstep', job: 'The flanker', look: 'Fires, and is already somewhere else.' },
};
// the people the nights are for. gift: what they do for you if they said yes
export const WARDS = {
  reyes: { name: 'Reyes', hp: 90, step: 6, gift: 'ten' },
  imani: { name: 'Imani', hp: 95, step: 6, gift: 'mend' },
  teddy: { name: 'Teddy', hp: 90, step: 6, gift: 'bank' },
};
// kind gun or blade; melee ones reach the eight tiles round her. loud: calm people within earshot notice
export const WEAPONS = {
  pistol: { name: 'Pistol', kind: 'gun', ap: 25, reach: 7, hit: 40, text: 'A silenced shot. Cover protects against it.' },
  aimed: { name: 'Silenced pistol', kind: 'gun', ap: 25, reach: 9, hit: 46, still: { aim: 15, x: 1.35 }, text: 'Reaches further than the others. Surer and a third harder if she has not moved this turn.' },
  smg: { name: 'Submachine gun', kind: 'gun', ap: 30, reach: 6, n: 3, hit: 23, flank: 1.4, loud: true, text: 'Three shots. Much harder from the side or behind. Loud: calm people within 9 tiles hear it.' },
  shortsword: { name: 'Short sword', kind: 'blade', ap: 25, reach: 1, hit: 58, text: 'A cut at somebody beside her. Cover does not help them.' },
  katana: { name: 'Katana', kind: 'blade', ap: 30, reach: 1, hit: 50, text: 'A cut at somebody beside her. Red Edge makes it heavier.' },
};
// rest: how many of her own turns until it can be used again (0: whenever she has the points). aim: how it is pointed
//   foe: an enemy. tile: an empty tile. self. team: everybody. round: everyone beside her
export const GIFTS = {
  quietcut: { name: 'Quiet Cut', nature: 'guile', own: true, ap: 40, rest: 0, aim: 'foe', reach: 4, blade: true, hit: 52, stall: 30, bonus: '', text: 'She is behind them before they know it. Nobody notices, and whoever survives acts 30 later.' },
  steady: { name: 'Steady', nature: 'sight', own: true, ap: 45, rest: 1, aim: 'foe', reach: 12, gun: true, hit: 76, still: 1.5, bonus: '', text: 'One shot, up to 12 tiles, that cannot miss, once a turn. Half as hard again if she has not moved this turn.' },
  rededge: { name: 'Red Edge', nature: 'force', own: true, ap: 35, rest: 0, aim: 'round', reach: 1, blade: true, hit: 62, bonus: '', text: 'Cuts everyone beside her. Every blow she lands makes the next 20% heavier, up to five.' },
  windstep: { name: 'Wind Step', nature: 'guile', own: true, ap: 25, rest: 0, aim: 'tile', reach: 6, bonus: '', text: 'She is somewhere else, up to 6 tiles away. The next shot at her misses; her next attack is an ambush.' },

  ear: { name: 'True Ear', nature: 'sight', ap: 25, rest: 3, aim: 'around', reach: 8, text: 'She hears everyone within 8 tiles, through walls. Until her next turn nobody on your side can miss them.', bonus: 'Nobody hits her harder from the side or behind.' },
  still: { name: 'Still Hands', nature: 'sight', ap: 15, rest: 2, aim: 'self', text: 'Her next shot or cut cannot miss and is a critical.', bonus: 'Her aim is 10 better.' },
  way: { name: 'Wayfinder', nature: 'sight', ap: 20, rest: 3, aim: 'team', text: 'Steps cost everyone half until the end of their next turn.', bonus: 'Each step costs her 1 point less.' },
  faces: { name: 'Kept Faces', nature: 'sight', ap: 15, rest: 1, aim: 'foe', reach: 10, more: 40, text: 'She knows who they are: they take 40% more harm for the rest of the night, and cannot call it in.', bonus: 'You see every patrol\'s route on the ground.' },
  borrowed: { name: 'Borrowed Face', nature: 'guile', ap: 25, rest: 3, aim: 'self', text: 'Until her next turn everybody takes her for one of theirs. Her next attack is an ambush, and ends it.', bonus: 'Calm people see her from 2 tiles less away.' },
  second: { name: 'Second Self', nature: 'guile', ap: 20, rest: 3, aim: 'tile', reach: 6, hits: 3, text: 'Leaves an image of her up to 6 tiles away. They walk to it, and shoot at it before anybody else, three times.', bonus: 'She is 15% harder to hit.' },
  sweet: { name: 'Sweet Word', nature: 'guile', ap: 30, rest: 3, aim: 'foe', reach: 6, stall: 25, text: 'Somebody within 6 tiles believes her: a calm one forgets what they saw, the others fight for you on their next turn.', bonus: 'They shoot at somebody else if they can.' },
  luck: { name: 'Small Luck', nature: 'guile', ap: 20, rest: 3, aim: 'team', text: 'Until her next turn every shot is rolled twice, and your side gets the better one. Theirs too.', bonus: 'Critical hits 15% more often.' },
  iron: { name: 'Iron Skin', nature: 'force', ap: 20, rest: 3, aim: 'self', hits: 2, text: 'The next two hits do nothing to her.', bonus: '25 more Health.' },
  heavy: { name: 'Heavy Hand', nature: 'force', ap: 35, rest: 3, aim: 'foe', reach: 1, blade: true, hit: 120, text: 'One blow that ends it: anybody ordinary beside her goes down. Hollis takes 120, more with Red Edge.', bonus: 'Her blades hit 25% harder.' },
  quick: { name: 'Quick', nature: 'force', ap: 0, rest: 3, aim: 'self', gain: 50, text: '50 more points this turn.', bonus: 'Her next turn comes 8 sooner.' },
  tire: { name: 'Tireless', nature: 'force', ap: 10, rest: 3, aim: 'again', text: 'Does the last thing she did this turn once more, for nothing, even if it has to rest.', bonus: 'Her gifts rest one turn less.' },

  // these cannot be borrowed: they come with people brought home, or from an ace
  ten: { name: 'Ten Ahead', nature: 'sight', ap: 20, rest: 3, aim: 'team', text: 'The next shot at each of yours misses.', bonus: 'In the city you see tomorrow\'s opening a day early.' },
  mend: { name: 'Mend', nature: 'force', ap: 30, rest: 2, aim: 'friend', reach: 3, heal: 60, text: 'Gives somebody within 3 tiles 60 Health. Somebody who has fallen gets up again.', bonus: 'She gets 8 Health back every turn.' },
  bank: { name: 'Bank Shot', nature: 'guile', ap: 30, rest: 1, aim: 'foe', reach: 8, gun: true, hit: 46, sure: true, text: 'A shot off the wall: up to 8 tiles, round corners, always from behind, and cover does not help.', bonus: 'In the city, drawing them off costs one heat less.' },
  hush: { name: 'Hush', nature: 'guile', ap: 25, rest: 3, aim: 'foe', reach: 5, stall: 45, text: 'Whoever she looks at stops: they act 45 later and forget what they saw. Breaks anything an ace is about to do.', bonus: 'Shadowing the ace costs no heat.' },
  breath: { name: 'Last Breath', nature: 'force', ap: 45, rest: 3, aim: 'cone', reach: 5, blade: true, loud: true, hit: 55, more: 80, text: 'Everything in front of her, 5 tiles deep. The worse she is hurt, the harder it hits. Loud.', bonus: 'In the city, drawing them off lasts a day longer.' },
};
export const LENT = ['ear', 'still', 'way', 'faces', 'borrowed', 'second', 'sweet', 'luck', 'iron', 'heavy', 'quick', 'tire'];
export const LENDER = { ear: 'a court interpreter nobody has lied to in twenty years', still: 'a watch repairer whose hands have never shaken', way: 'a long-haul driver who has never been lost', faces: 'a retired schoolteacher who remembers every face she has seen', borrowed: 'a wedding singer everyone mistakes for someone they know', second: 'a night nurse who has been seen on two wards at once', sweet: 'a late-night radio host people simply believe', luck: 'a bus driver who has never hit a red light', iron: 'a steelworker who has never broken a bone', heavy: 'a baker who once lifted a car off a child', quick: 'a bicycle courier who is always already there', tire: 'a lighthouse keeper who has not slept in nine years', ten: 'Daniel Reyes, who has never had an accident', mend: 'Imani Okoro, on whose shift nobody has ever died', bank: 'Teddy Marsh, who has never missed off the cushion', hush: 'the ace you brought down', breath: 'the ace you brought down' };
// who gets what if he just presses Go
export const SUGGEST = { sayo: ['borrowed', 'second'], mikage: ['still', 'ear'], akane: ['iron', 'heavy'], kaya: ['quick', 'sweet'] };
export const FOES = {
  watcher: { name: 'Watcher', nature: 'sight', hp: 88, walk: 4, move: 4, back: 50, aim: 62, reach: 6, hit: 18, know: 'Plain clothes. An ambush drops one. Once they know about you, a shot from the front does not. Whoever notices you calls it in on their next turn.' },
  soldier: { name: 'Tactical', tac: true, nature: 'force', hp: 115, move: 5, back: 50, aim: 74, reach: 8, hit: 30, know: 'Comes by van once the alarm is raised. Looks for cover, and for your side. Fires at once at whoever walks up to them.' },
  caller: { name: 'Caller', like: 'watcher', nature: 'sight', hp: 80, walk: 4, move: 4, back: 50, aim: 58, reach: 6, hit: 16, quick: 6, know: 'Already on the phone. If a caller notices you, the alarm goes up almost at once.' },
  marksman: { name: 'Marksman', like: 'soldier', tac: true, scope: true, nature: 'sight', hp: 100, move: 3, back: 50, aim: 95, reach: 13, hit: 58, know: 'Reaches 13 tiles. Shows a red line first, and fires on the next turn: leave the line.' },
  shield: { name: 'Shield', like: 'soldier', tac: true, nature: 'force', hp: 130, move: 4, back: 50, aim: 66, reach: 5, hit: 26, shield: 0.4, know: 'Takes 60% less from the front. Go round.' },
  hollis: { name: 'Hollis', nature: null, hp: 850, move: 4, back: 26, aim: 80, reach: 8, hit: 26, boss: true, know: 'Lantern\'s ace, carrying five copied gifts. She shows what she will do next. Answer it.' },
};
// What Hollis reaches for. Shown when she decides, done on her next turn. A gift of the nature that beats it breaks it
export const INTENTS = {
  ear: { name: 'True Ear', nature: 'sight', reach: 7, text: 'She listens. Everyone within 7 tiles of her is found, and her next hit on them is half as hard again.', out: 'Be outside the ring.' },
  iron: { name: 'Iron Skin', nature: 'force', less: 0.8, text: 'Until she acts again, blows and bullets do 80% less to her. She fires meanwhile.', out: 'Do something else with your turn.' },
  quick: { name: 'Quick', nature: 'force', reach: 8, hit: 30, text: 'She crosses up to 8 tiles and strikes twice, whoever she has marked.', out: 'Get out of her reach, or be ready for two blows.' },
  hush: { name: 'Hush', nature: 'guile', reach: 4, hit: 18, turns: 3, text: 'She touches whoever she has marked, up to 4 tiles away: her own gift stops working for 3 turns.', out: 'Be more than 4 tiles away.' },
  breath: { name: 'Last Breath', nature: 'force', reach: 6, hit: 42, more: 50, text: 'Everything in front of her, 6 tiles deep. The worse she is hurt, the harder it hits.', out: 'Leave the red tiles.' },
  sightline: { name: 'Sightline', nature: 'sight', reach: 16, hit: 62, text: 'One shot at whoever she has marked, as far as she can see.', out: 'Get out of her sight.' },
  ten: { name: 'Ten Ahead', nature: 'sight', hits: 2, text: 'The next two hits on her miss.', out: 'Waste two small ones, or break it.' },
  mend: { name: 'Mend', nature: 'force', heal: 160, text: 'She gets 160 Health back.', out: 'Break it with Guile.' },
  bank: { name: 'Bank Shot', nature: 'guile', reach: 8, hit: 46, text: 'A shot off the wall at whoever she has marked, up to 8 tiles. Cover does not help.', out: 'Be more than 8 tiles away.' },
  shot: { name: 'Two shots', nature: null, text: 'She fires twice at whoever she has marked.', out: 'Put cover between you.' },
};
export const HOLLIS = { last: 0.4, broken: 22, rise: 16, read: ['iron', 'hush'], hurt: 100, near: 8 };
