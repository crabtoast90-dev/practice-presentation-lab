// The operation round the nights: every number and every short word of the city. Rules op.js, picture city-view.js. Content: KellyNToast1, 2026-12-29-registry-operation/SHEET.md
export const DAYS = 10, NIGHTS = 2, HEAT_MAX = 10;
export const HEAT = [
  { from: 0, name: 'Quiet', does: 'Lantern does not know you are here. Nothing extra on the night.' },
  { from: 3, name: 'Careful', does: 'Two more watchers on every night.', watchers: 2 },
  { from: 6, name: 'Hunting', does: 'Two more watchers. The ace is close by: she comes 25 after an alarm, not 60. Each evening whoever did the loudest job is hurt.', watchers: 2, near: true, corner: true },
  { from: 9, name: 'Waiting for you', does: 'The ace is already standing there when you arrive, and Lantern\'s clocks run twice as fast.', watchers: 2, near: true, corner: true, waiting: true, fast: true },
];
export const LOUD = ['Silent', 'Heat 1', 'Heat 2', 'Heat 3'];
export const FRONTS = { person: 'The person', place: 'The place', rival: 'The rival', people: 'The city\'s people', side: 'Your side' };
export const STRONG = { mikage: 'person', kaya: 'place', sayo: 'rival', akane: 'people' };
export const LEADS = {
  reyes: { name: 'Daniel Reyes', short: 'Reyes', he: 'he', him: 'him', his: 'his', age: 44, rumour: 'A ship\'s mate who has never had an accident', job: 'Mate on the night ferry', gift: 'ten', nature: 'sight', good: 'Strong', day: 6, guards: 0, watched: 'Counted at both ends of every crossing', where: 'in the north-east office of the terminal', at: [9, 1], likes: ['mikage', 'kaya'],
    why: 'The Registry moved him twice, then burned. His sister Ana vanished that night, and Lantern says it has her.', ways: 'What can move him: the truth about Ana, a promise to find her, or a door he can believe in. He is lonely: Mikage or Kaya could simply win him.' },
  imani: { name: 'Imani Okoro', short: 'Imani', he: 'she', him: 'her', his: 'her', age: 31, rumour: 'A night medic nobody has ever died on', job: 'Medic at the terminal\'s aid post', gift: 'mend', nature: 'force', good: 'Rare. The prize', day: 4, guards: 2, watched: 'Two of Lantern\'s people on her at all times', where: 'in the aid post, the terminal\'s north-west room', at: [3, 1], likes: ['sayo', 'mikage'],
    why: 'She will not walk away from people who need her. Lantern has promised her a clinic, and she half believes it.', ways: 'What can move her: a place where she is needed, more so if one of yours is hurt; or what became of Lantern\'s last healer. Sayo or Mikage could simply win her.' },
  teddy: { name: 'Teddy Marsh', short: 'Teddy', he: 'he', him: 'him', his: 'his', age: 23, rumour: 'A pool player who has never missed off the cushion', job: 'Waves cars into the lanes, plays pool for money', gift: 'bank', nature: 'guile', good: 'Strong', day: 8, guards: -2, watched: 'Lightly. Lantern is not yet sure of him', where: 'out in the lanes, by the parked vans', at: [18, 6], likes: ['kaya', 'akane'],
    why: 'He thinks it is skill, not a gift. Life is fine, he owes the man who owns the pool hall, and he trusts nobody official.', ways: 'What can move him: seeing who is watching him, or his debt paid. A safe place means little until he is afraid. Kaya or Akane could simply win him.' },
};
export const CONTACTS = {
  clerk: { name: 'The harbour clerk', short: 'Clerk', steps: ['Shows which nights are foggy', 'Fog hides you a tile more', 'A boat on the north quay: a second way out'], burn: 'The ferry sails late: the yard stays full of cars and cover', favour: 'A crate has to vanish from a manifest', askDay: 2 },
  dispatcher: { name: 'A police dispatcher', short: 'Dispatcher', steps: ['Lantern\'s vans come 30 later', 'Vans come 70 later', 'Vans come 120 later'], burn: 'One false call: no tactical team all night', favour: 'Her brother needs a lift out of a bad flat', askDay: 3 },
  steward: { name: 'The union steward', short: 'Steward', steps: ['Shows when each lead is least watched: one guard fewer', 'Two guards fewer', 'Moves a lead off shift: nobody is watching them'], burn: 'A walkout: the terminal fills with people, and nobody sees far', favour: 'A picket line needs four hours of quiet', askDay: 4 },
};
// steps: how often it can still pay. heat: how loud. pay: what it gives today. night: what will be seen on the night
export const JOBS = {
  trace: { front: 'person', of: 'lead', name: 'Trace', steps: 1, heat: 0, pay: ['Who they are, the gift, how closely watched, and about when Lantern takes them'], night: 'You know who you are going for' },
  read: { front: 'person', of: 'lead', name: 'Read their life', steps: 2, heat: 0, pay: ['Why they hold out. Opens "a bargain" at the meeting', 'Which ways in can work, and who could win them by charm alone'], night: 'More ways in at the meeting' },
  word: { front: 'person', of: 'lead', name: 'Leave word', steps: 3, heat: 0, pay: ['A little trust before you meet', 'A little more trust', 'As much trust as a note can bring'], night: 'A warmer meeting' },
  meet: { front: 'person', of: 'lead', name: 'The meeting', steps: 1, heat: 1, pay: ['Ten stolen minutes: their yes, or their no'], night: 'Whether they help you on the night' },
  standin: { front: 'person', of: 'lead', name: 'Stand in', steps: 1, heat: 0, gift: 'borrowed', pay: ['She takes their place at work tomorrow: they can walk out unseen'], night: 'No watch on them, if you go tomorrow' },
  walk: { front: 'place', name: 'Walk it', steps: 2, heat: 0, pay: ['Every patrol\'s route', 'Every watch post, and what each can see'], night: ['Routes drawn on the ground', 'Every watcher and their sight shown from the start'] },
  entry: { front: 'place', name: 'Find a way in', steps: 1, heat: 1, pay: ['Three more places to start from'], night: 'You choose where the squad starts' },
  cache: { front: 'place', name: 'Plant a cache', steps: 2, heat: 1, pay: ['A marked spot: her own gift, ready again at once and free', 'A second marked spot'], night: 'A gold spot on the ground: step on it' },
  exit: { front: 'place', name: 'Lay the way out', steps: 2, heat: 0, pay: ['The door in the customs shed opens at once', 'A closer door, at the head of the pier'], night: ['The door is ready', 'A closer door'] },
  shadow: { front: 'rival', name: 'Shadow the ace', steps: 3, heat: 1, pay: ['Two of her gifts, and what breaks them', 'All of her gifts', 'Where she is alone: opens the hunt'], night: 'Breaking her moves costs her twice the time, and 100 Health' },
  listen: { front: 'rival', name: 'Listen in', steps: 1, heat: 0, pay: ['Lantern\'s exact clocks, and what it is lying about. Opens "the truth" at every meeting'], night: 'The first time somebody notices, you hear it called in: 20 more to stop them' },
  draw: { front: 'rival', of: 'lead', name: 'Draw them off', steps: 9, heat: 2, pay: ['Two more days before Lantern takes them. Nobody watches them tomorrow'], night: 'No watch on them, if you go tomorrow' },
  thin: { front: 'rival', name: 'Thin the watch', steps: 4, heat: 2, pay: ['Two watchers fewer on every night'], night: 'Fewer people standing watch' },
  work: { front: 'people', of: 'contact', name: 'Work', steps: 3, heat: 0 },
  favour: { front: 'people', of: 'contact', name: 'Do their favour', steps: 1, heat: 0 },
  burn: { front: 'people', of: 'contact', name: 'Burn them', steps: 1, heat: 2 },
  train: { front: 'side', name: 'Train with a gift', steps: 9, heat: 0, pay: ['One of her gifts can be used once more each night with no rest and no cost'], night: 'A gold mark on that gift\'s button' },
  low: { front: 'side', name: 'Lie low', steps: 9, heat: -2, pay: ['Heat falls by 2. Her wounds heal'], night: 'She arrives whole' },
};
export const WAYS_IN = { west: { name: 'The west front', at: [[1, 11], [0, 10], [1, 13], [0, 12]] }, quay: { name: 'The north quay', at: [[13, 0], [14, 0], [15, 0], [16, 0]] }, road: { name: 'The south road', at: [[18, 13], [20, 12], [23, 12], [22, 13]] }, pier: { name: 'The pier', at: [[25, 6], [25, 7], [26, 7], [26, 8]] } };
// what each lent gift opens in the city. free: a job that does not take her day
export const MOVES = {
  ear: 'Listens in without spending her day', still: 'Plants a cache with no heat', way: 'Lays the whole way out in one day', faces: 'Thins the watch with no heat', borrowed: 'Can stand in for a lead at work, so they can walk out', second: 'Does two jobs in one day, once', sweet: 'A contact\'s bond jumps one step more', luck: 'The first job of hers that would raise heat does not', iron: 'If Lantern corners her, she is not hurt', heavy: 'Thins the watch by three, not two', quick: 'Takes an opening without giving up her day', tire: 'Two steps of one job in a day',
  ten: 'Sees tomorrow\'s opening a day early', mend: 'Every evening one wounded spy heals', bank: 'Draws them off with one heat less', hush: 'Shadows the ace with no heat', breath: 'Draws them off for three days, not two',
};
export const OPENINGS = {
  alone: { name: 'The ace eats alone tonight', text: 'Follow her there. Tomorrow you can hunt her, with half her guard.', heat: 0, night: 'The hunt, with half her guard' },
  courier: { name: 'A courier carries Lantern\'s list', text: 'Take it: every clock stops for one day.', heat: 1 },
  fog: { name: 'Fog is coming in', text: 'Be ready for it: if you go tomorrow, Lantern sees 2 tiles less outdoors.', heat: 0, night: 'Fog, if you go tomorrow' },
  boat: { name: 'Alone on the late boat', text: 'A meeting with no heat, and a little trust to begin with.', heat: 0 },
  rest: { name: 'She asks for the day', text: 'Give it to her: she is whole again, and does two jobs tomorrow.', heat: 0 },
  crate: { name: 'An unlocked van', text: 'Lantern\'s own radio: hear their clocks, and one watcher fewer.', heat: 1 },
};
export const ACES = [
  { id: 'hollis', name: 'Hollis', full: 'Evelyn Hollis', gifts: ['ear', 'iron', 'quick', 'hush', 'breath'], hp: 1000 },
  { id: 'voss', name: 'Voss', full: 'Katherine Voss', gifts: ['iron', 'quick', 'breath', 'ear', 'sightline'], hp: 1250, note: 'Lantern\'s next ace. She carries most of what Hollis had, and Sightline: one shot as far as she can see.' },
];
export const KEEP = { ear: 'ear', iron: 'iron', quick: 'quick', hush: 'hush', breath: 'breath', sightline: 'still', ten: 'ten', mend: 'mend', bank: 'bank' }; // which gift of yours an ace's becomes
