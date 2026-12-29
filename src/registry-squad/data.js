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
  notice: 22,                             // whoever notices you calls it in this much later, unless somebody stops them
  vans: [[45, 3], [175, 3], [300, 3]],    // after the alarm: when, and how many
  hollis: { alarm: 70, reached: 30 },     // when she arrives, after whichever comes first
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
export const REYES = { name: 'Reyes', hp: 90, step: 6, fast: 5 };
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
  steady: { name: 'Steady', nature: 'sight', own: true, ap: 45, rest: 1, aim: 'foe', reach: 12, gun: true, hit: 62, still: 1.5, bonus: '', text: 'One shot, up to 12 tiles, that cannot miss, once a turn. Half as hard again if she has not moved this turn.' },
  rededge: { name: 'Red Edge', nature: 'force', own: true, ap: 35, rest: 0, aim: 'round', reach: 1, blade: true, hit: 62, bonus: '', text: 'Cuts everyone beside her. Every blow she lands makes the next 20% heavier, up to five.' },
  windstep: { name: 'Wind Step', nature: 'guile', own: true, ap: 25, rest: 0, aim: 'tile', reach: 6, bonus: '', text: 'She is somewhere else, up to 6 tiles away. The next shot at her misses; her next attack is an ambush.' },

  ear: { name: 'True Ear', nature: 'sight', ap: 25, rest: 3, aim: 'around', reach: 8, text: 'She hears everyone within 8 tiles, through walls. Until her next turn nobody on your side can miss them.', bonus: 'Nobody hits her harder from the side or behind.' },
  still: { name: 'Still Hands', nature: 'sight', ap: 15, rest: 2, aim: 'self', text: 'Her next shot or cut cannot miss and is a critical.', bonus: 'Her aim is 10 better.' },
  way: { name: 'Wayfinder', nature: 'sight', ap: 20, rest: 3, aim: 'team', text: 'Steps cost everyone half until the end of their next turn.', bonus: 'Each step costs her 1 point less.' },
  faces: { name: 'Kept Faces', nature: 'sight', ap: 15, rest: 1, aim: 'foe', reach: 10, more: 40, text: 'She knows who they are: they take 40% more harm for the rest of the night, and cannot raise the alarm.', bonus: 'You see every patrol\'s route on the ground.' },
  borrowed: { name: 'Borrowed Face', nature: 'guile', ap: 25, rest: 3, aim: 'self', text: 'Until her next turn everybody takes her for one of theirs. Her next attack is an ambush, and ends it.', bonus: 'Calm people see her from 2 tiles less away.' },
  second: { name: 'Second Self', nature: 'guile', ap: 20, rest: 3, aim: 'tile', reach: 6, hits: 3, text: 'Leaves an image of her up to 6 tiles away. They walk to it, and shoot at it before anybody else, three times.', bonus: 'She is 15% harder to hit.' },
  sweet: { name: 'Sweet Word', nature: 'guile', ap: 30, rest: 3, aim: 'foe', reach: 6, stall: 25, text: 'Somebody within 6 tiles believes her: a calm one forgets what they saw, the others fight for you on their next turn.', bonus: 'They shoot at somebody else if they can.' },
  luck: { name: 'Small Luck', nature: 'guile', ap: 20, rest: 3, aim: 'team', text: 'Until her next turn every shot is rolled twice, and your side gets the better one. Theirs too.', bonus: 'Critical hits 15% more often.' },
  iron: { name: 'Iron Skin', nature: 'force', ap: 20, rest: 3, aim: 'self', hits: 2, text: 'The next two hits do nothing to her.', bonus: '25 more Health.' },
  heavy: { name: 'Heavy Hand', nature: 'force', ap: 35, rest: 3, aim: 'foe', reach: 1, blade: true, hit: 120, text: 'One blow that ends it: anybody ordinary beside her goes down. Hollis takes 120, more with Red Edge.', bonus: 'Her blades hit 25% harder.' },
  quick: { name: 'Quick', nature: 'force', ap: 0, rest: 3, aim: 'self', gain: 50, text: '50 more points this turn.', bonus: 'Her next turn comes 8 sooner.' },
  tire: { name: 'Tireless', nature: 'force', ap: 10, rest: 3, aim: 'again', text: 'Does the last thing she did this turn once more, for nothing, even if it has to rest.', bonus: 'Her gifts rest one turn less.' },
};
export const LENT = ['ear', 'still', 'way', 'faces', 'borrowed', 'second', 'sweet', 'luck', 'iron', 'heavy', 'quick', 'tire'];
export const LENDER = { ear: 'a court interpreter nobody has lied to in twenty years', still: 'a watch repairer whose hands have never shaken', way: 'a long-haul driver who has never been lost', faces: 'a retired schoolteacher who remembers every face she has seen', borrowed: 'a wedding singer everyone mistakes for someone they know', second: 'a night nurse who has been seen on two wards at once', sweet: 'a late-night radio host people simply believe', luck: 'a bus driver who has never hit a red light', iron: 'a steelworker who has never broken a bone', heavy: 'a baker who once lifted a car off a child', quick: 'a bicycle courier who is always already there', tire: 'a lighthouse keeper who has not slept in nine years' };
// who gets what if he just presses Go
export const SUGGEST = { sayo: ['borrowed', 'second'], mikage: ['still', 'ear'], akane: ['iron', 'heavy'], kaya: ['quick', 'sweet'] };
export const PREP = {
  hollis: { name: 'Watch Hollis', text: 'Learn two of her five gifts, Iron Skin and Hush: breaking either costs her twice the time, and 100 Health.' },
  file: { name: 'Read his file', text: 'Learn why Reyes holds out, and that Lantern is lying about his sister. He trusts you: he comes at once and keeps up.' },
  yard: { name: 'Walk the yard', text: 'Learn a second way across: the gate to the quay walk behind the containers will be open, straight to the pier.' },
  fog: { name: 'Wait for the fog', text: 'Everyone who works for Lantern sees 2 tiles less far outdoors, all night.' },
};
export const FOES = {
  watcher: { name: 'Watcher', nature: 'sight', hp: 88, walk: 4, move: 4, back: 50, aim: 62, reach: 6, hit: 18, know: 'Plain clothes. A quiet shot from the side or from behind drops one, from the front it does not. Whoever notices you calls it in on their next turn.' },
  soldier: { name: 'Tactical', nature: 'force', hp: 115, move: 5, back: 50, aim: 76, reach: 8, hit: 32, know: 'Comes by van once the alarm is raised. Looks for cover, and for your side. Fires at once at whoever walks up to them.' },
  hollis: { name: 'Hollis', nature: null, hp: 900, move: 4, back: 26, aim: 80, reach: 8, hit: 26, boss: true, know: 'Lantern\'s ace, carrying five copied gifts. She shows what she will do next. Answer it.' },
};
// What Hollis reaches for. Shown when she decides, done on her next turn. A gift of the nature that beats it breaks it
export const INTENTS = {
  ear: { name: 'True Ear', nature: 'sight', reach: 7, text: 'She listens. Everyone within 7 tiles of her is found, and her next hit on them is half as hard again.', out: 'Be outside the ring.' },
  iron: { name: 'Iron Skin', nature: 'force', less: 0.8, text: 'Until she acts again, blows and bullets do 80% less to her. She fires meanwhile.', out: 'Do something else with your turn.' },
  quick: { name: 'Quick', nature: 'force', reach: 8, hit: 30, text: 'She crosses up to 8 tiles and strikes twice, whoever she has marked.', out: 'Get out of her reach, or be ready for two blows.' },
  hush: { name: 'Hush', nature: 'guile', reach: 4, hit: 18, turns: 3, text: 'She touches whoever she has marked, up to 4 tiles away: her own gift stops working for 3 turns.', out: 'Be more than 4 tiles away.' },
  breath: { name: 'Last Breath', nature: 'force', reach: 6, hit: 42, more: 50, text: 'Everything in front of her, 6 tiles deep. The worse she is hurt, the harder it hits.', out: 'Leave the red tiles.' },
  shot: { name: 'Two shots', nature: null, text: 'She fires twice at whoever she has marked.', out: 'Put cover between you.' },
};
export const HOLLIS = { last: 0.4, broken: 22, rise: 16, read: ['iron', 'hush'], hurt: 100, near: 8 };
