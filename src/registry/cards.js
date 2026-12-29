// The Registry, the night as a card game: every card, every number. Names and people come from the sheet in KellyNToast1 (prototypes/2026-12-28-registry-one-night/SHEET.md).
export const NATURES = { sight: { name: 'Sight', beats: 'guile' }, guile: { name: 'Guile', beats: 'force' }, force: { name: 'Force', beats: 'sight' } };
export const circle = (a, b) => (a === b ? 0 : NATURES[a].beats === b ? 1 : -1);

// The one use, in this version. `use` is the whole rule as printed on the card.
export const GIFTS = {
  quiet: { name: 'Quiet Cut', nature: 'guile', own: 'sayo', by: 'Her own', use: 'If it wins, they go first next.' },
  steady: { name: 'Steady', nature: 'sight', own: 'mikage', by: 'Her own', use: 'If they went first, it beats anything.' },
  red: { name: 'Red Edge', nature: 'force', own: 'akane', by: 'Her own', use: 'Once you have a point here, it beats anything, even Last Breath.' },
  ear: { name: 'True Ear', nature: 'sight', by: 'A court interpreter nobody has lied to in twenty years', use: 'Win or lose, you see their next card before you choose.' },
  hands: { name: 'Still Hands', nature: 'sight', by: 'A watch repairer whose hands have never shaken', use: 'It cannot miss: it also beats Sight.' },
  way: { name: 'Wayfinder', nature: 'sight', by: 'A long-haul driver who has never been lost', use: 'For the rest of this encounter, when you win, both choose in secret.' },
  faces: { name: 'Kept Faces', nature: 'sight', by: 'A retired schoolteacher who remembers every face', use: 'You see every card they hold, and the trick on their next card does nothing.' },
  borrowed: { name: 'Borrowed Face', nature: 'guile', by: 'A wedding singer everyone mistakes for someone they know', use: 'If you go first, they see another of your cards instead.' },
  second: { name: 'Second Self', nature: 'guile', by: 'A night nurse seen on two wards at once', use: 'If it loses, it comes back to your hand.' },
  sweet: { name: 'Sweet Word', nature: 'guile', by: 'A late-night radio host people simply believe', use: 'Name a nature. They will not play it next, if they can help it.' },
  luck: { name: 'Small Luck', nature: 'guile', by: 'A bus driver who has never hit a red light', use: 'If your next card loses, they do not score.' },
  skin: { name: 'Iron Skin', nature: 'force', by: 'A steelworker who has never broken a bone', use: 'If it loses, they do not score.' },
  heavy: { name: 'Heavy Hand', nature: 'force', by: 'A baker who once lifted a car off a child', use: 'If it wins, it counts as two.' },
  quick: { name: 'Quick', nature: 'force', by: 'A bicycle courier who is always already there', use: 'If it loses, play another card at once against the same card.' },
  tireless: { name: 'Tireless', nature: 'force', by: 'A lighthouse keeper who has not slept in nine years', use: 'Take back the card you played before this one.' },
};
export const LENT = ['ear', 'hands', 'way', 'faces', 'borrowed', 'second', 'sweet', 'luck', 'skin', 'heavy', 'quick', 'tireless'];

export const SPIES = {
  sayo: { name: 'Sayo', own: 'quiet', job: 'The ambusher', line: 'Strikes first and is gone.', charm: 'fair' },
  mikage: { name: 'Mikage', own: 'steady', job: 'The patient shot', line: 'Waits, then does not miss.', charm: 'strong' },
  akane: { name: 'Akane', own: 'red', job: 'The heavy blade', line: 'Weak first swing, terrifying after that.', charm: 'poor' },
};

// Ways in: cards added for Reyes only.
export const WAYS = {
  asylum: { name: 'Asylum', nature: 'force', by: 'The way out is real, and she can hold it', use: 'If you walked the yard, it also beats "You moved me twice".' },
  seduction: { name: 'Seduction', nature: 'guile', by: 'He has been alone a long time', use: '' },
  bargain: { name: 'A bargain', nature: 'sight', by: 'Promise to find Ana, and mean it', use: 'No trick. She means it.' },
  truth: { name: 'The truth', nature: 'sight', by: 'Lantern does not have Ana', use: 'Against "They have Ana", it counts as two.' },
};
export const CHARM = {
  strong: { use: 'It also beats "He has seen how this ends".', note: 'He cannot look away' },
  fair: { use: 'If it wins, he goes first next.', note: 'She can do this' },
  poor: { use: 'It convinces nobody. Akane flirts like she is choosing a target.', note: 'Not her strength' },
};
export const cardOf = (id, spy, lent = []) => { const c = GIFTS[id] ?? WAYS[id] ?? FOES[id]; return id === 'seduction' ? { ...c, id, use: CHARM[charm(spy, lent)].use, by: CHARM[charm(spy, lent)].note } : { ...c, id }; };
export const charm = (spy, lent) => (lent.includes('sweet') ? 'strong' : SPIES[spy].charm);

export const FOES = {
  cam: { name: 'Cameras', nature: 'sight', what: 'Six lenses and a man at the screens' },
  dog: { name: 'The dog', nature: 'sight', what: 'A handler, and a nose' },
  pair: { name: 'Plainclothes pair', nature: 'guile', what: 'A couple waiting for no one' },
  gate: { name: 'Staff gate', nature: 'force', what: 'Steel, a bolt and a guard' },
  ana: { name: 'They have Ana', nature: 'guile', what: 'What Lantern told him about his sister' },
  moved: { name: 'You moved me twice', nature: 'force', what: 'Then the Registry burned', use: 'If it loses, you do not score. He only needed to say it.', noScore: true },
  ahead: { name: 'He has seen how this ends', nature: 'sight', what: 'Ten seconds of it, anyway', use: 'Next exchange, he sees your card before he chooses.', sees: true },
  search: { name: 'Searchers', nature: 'force', what: 'Ten men in a line', use: 'If it loses, you do not score. There are more of them.', noScore: true },
  lights: { name: 'Headlights', nature: 'sight', what: 'A car at the end of every lane', use: 'Next exchange, they see your card before they choose.', sees: true },
  dead: { name: 'Dead end', nature: 'guile', what: 'A lane that looked open' },
  voice: { name: 'Ana on the loudspeaker', nature: 'guile', what: 'Calling his name through the fog', use: 'If it wins, it counts as two.', two: true },
  hear: { name: 'True Ear', nature: 'sight', copied: true, what: 'Copied from someone Lantern holds', use: 'Next exchange, she sees your card before she chooses.', sees: true },
  hskin: { name: 'Iron Skin', nature: 'force', copied: true, what: 'Copied', use: 'If it loses, you do not score.', noScore: true },
  hquick: { name: 'Quick', nature: 'force', copied: true, what: 'Copied', use: 'If it loses, she plays another card at once against yours.' },
  hush: { name: 'Hush', nature: 'guile', copied: true, what: 'Copied. You do not have this one', use: 'The trick on your card does nothing, now and next exchange.' },
  breath: { name: 'Last Breath', nature: 'force', copied: true, what: 'Copied. You do not have this one', use: 'Once Hollis is one point from losing, it beats anything.' },
};

export const PREPS = {
  watch: { name: 'Watch Hollis', get: 'Learn two of the four gifts she hides.' },
  file: { name: 'Read his file', get: 'Learn why Reyes holds out, and that Lantern is lying about Ana. The truth becomes a card.' },
  yard: { name: 'Walk the yard', get: 'Know what is in the yard, and a second way across: your first lost exchange there does not count.' },
  fog: { name: 'Wait for the fog', get: 'At the terminal, when you win, both choose in secret. Nothing you play there is reported to Hollis.' },
};

export const ENCOUNTERS = [
  { id: 'watchers', title: 'The watchers', goal: 'Get into the terminal', need: 2, lantern: true, pool: ['cam', 'dog', 'pair', 'gate'], deal: 3, lose: 'Hollis is told every gift you carry.', win: 'You are inside. Hollis hears only of the gifts you used.' },
  { id: 'reyes', title: 'Daniel Reyes', goal: 'Convince him to come', need: 2, pool: ['ana', 'moved', 'ahead'], deal: 3, lose: 'He comes, but he will not help in the yard or lend his gift.', win: 'He is coming. His gift helps once in the yard.' },
  { id: 'yard', title: 'The yard', goal: 'Cross to the pier', need: 2, lantern: true, pool: ['search', 'dead', 'voice'], always: ['lights'], deal: 3, lose: 'You reach the pier hurt. Hollis starts with one point.', win: 'You reach the pier whole.' },
  { id: 'hollis', title: 'Evelyn Hollis', goal: 'Reach the door in the customs shed', need: 3, lantern: true, pool: ['hear', 'hskin', 'hquick', 'hush', 'breath'], deal: 5, lose: 'Your spy is captured. The night ends here.', win: 'You take one of her gifts.' },
];
// How the other side chooses (brain.js). Bigger = stronger pull; `heat` is how much they wander from their best card.
export const MIND = { heat: .28, looksFirst: 1.0, wary: .55, keepLast: .9, expect: .8, spend: .16, think: 14, nerve: .05, habit: .16, looks: .5, hollisLooks: .3, warier: .1 };
export const HABITS = { look: 'Lantern looks first: three times in four it opens with Sight.', hollisLook: 'Hollis looks first less often: about two times in five.', last: 'Hollis keeps Last Breath for the end.', angry: 'Reyes starts with "You moved me twice", and keeps Ana for last.' };
