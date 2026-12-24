// Every number and word of the orbit combat toy. Rules in sim.js, picture in view.js.

// What a planet can do. `out` is its strength on ring 1 (innermost) to ring 5.
export const JOBS = {
  beam: { name: 'Beam', does: 'Burns one enemy planet', unit: 'hits for', color: '#ff7a2f', out: [2, 2, 3, 4, 5] },
  grow: { name: 'Forge', does: 'Strikes one enemy planet, harder every time', unit: 'starts at', color: '#ffd23f', out: [1, 1, 1, 1, 1], growth: 1 },
  cannon: { name: 'Cannon', does: 'Hurls one huge shot at one enemy planet', unit: 'hits for', color: '#f4f1ff', out: [2, 3, 5, 9, 12] },
  pulse: { name: 'Pulse', does: 'Hits every enemy planet at once', unit: 'hits all for', color: '#c07bff', out: [1, 1, 1, 2, 2] },
  shield: { name: 'Shield', does: 'Shields the next planet outward', unit: 'blocks', color: '#7fe9ff', out: [2, 3, 4, 5, 6] },
  repair: { name: 'Repair', does: 'Rebuilds your most damaged planet', unit: 'rebuilds', color: '#5df08a', out: [1, 2, 3, 4, 5] },
};

// The worlds, all from the planet reveal. `size` is drawn size, `hp` how many buildings it carries.
export const WORLDS = {
  cinder: { name: 'Pyrrha', type: 'Molten world', job: 'beam', hp: 6, size: 1, lore: 'Lava wells feed one long burning lance.' },
  selene: { name: 'Quill', type: 'Crystal world', job: 'beam', hp: 5, size: .92, lore: 'Its salt flats focus starlight to a point.' },
  sahel: { name: 'Oriel', type: 'Dune world', job: 'beam', hp: 6, size: 1, lore: 'Mirrors of melted sand turn noon into a weapon.' },
  twochain: { name: 'Kiln', type: 'Furnace world', job: 'grow', hp: 5, size: .95, lore: 'Every firing leaves the forges hotter than the last.' },
  io: { name: 'Brimhold', type: 'Sulphur world', job: 'grow', hp: 5, size: .95, lore: 'Pressure builds in the vents, and never quite drains.' },
  twoash: { name: 'Cindral', type: 'Ash storm world', job: 'pulse', hp: 6, size: 1, lore: 'Its storms are let off the leash all at once.' },
  twolight: { name: 'Vigil', type: 'Polar light world', job: 'pulse', hp: 6, size: 1, lore: 'The northern lights, thrown outward.' },
  boreas: { name: 'Skadi', type: 'Ice world', job: 'shield', hp: 7, size: 1.04, lore: 'Glaciers are lifted into orbit as armour.' },
  eyeball: { name: 'Iris', type: 'Half-frozen world', job: 'shield', hp: 7, size: 1, lore: 'The frozen half is quarried for ice walls.' },
  thessaly: { name: 'Halden', type: 'Ocean world', job: 'repair', hp: 6, size: 1, lore: 'Green and wet. Things grow back here, and it exports the habit.' },
  twolamp: { name: 'Lumen', type: 'Glowing sea world', job: 'repair', hp: 6, size: 1, lore: 'The sea mends what is dipped in it.' },
  jove: { name: 'Bastion', type: 'Gas giant', job: 'cannon', hp: 8, size: 1.3, lore: 'It takes a giant to throw a piece of itself that far.' },
  tworift: { name: 'Scoria', type: 'Broken world', job: 'cannon', hp: 7, size: 1.08, lore: 'It is coming apart, and it aims the pieces.' },
};

// Laps are whole numbers of one beat (seconds), and first actions are placed so that no two planets ever act on the same beat, whatever the arrangement (scripts/orbit-tune.mjs).
export const BEAT = .62;
export const LAPS = [12, 18, 24, 36, 42];
const rings = (first) => first.map((f, i) => ({ lap: LAPS[i] * BEAT, first: f * BEAT }));

// mine and theirs run from the innermost ring to the outermost. `mine` is the lazy arrangement you start from.
export const MATCHUPS = [
  { id: 'speed', name: 'The furnace', hint: 'Kiln strikes harder every time it fires.', mine: ['boreas', 'thessaly', 'cinder', 'selene', 'twochain'], theirs: ['tworift', 'io', 'eyeball', 'sahel', 'twoash'], rings: { mine: rings([10, 6, 16, 3, 14]), theirs: rings([9, 7, 4, 15, 32]) } },
  { id: 'shield', name: 'The ice wall', hint: 'Skadi shields the next planet outward. Enemy shots go to your outermost planet.', mine: ['boreas', 'cinder', 'jove', 'selene'], theirs: ['io', 'twolamp', 'sahel', 'tworift'], rings: { mine: rings([5, 8, 19, 18]), theirs: rings([10, 15, 7, 23]) } },
  { id: 'cannon', name: 'The long gun', hint: 'Bastion hits far harder on a long lap.', mine: ['jove', 'cinder', 'thessaly', 'boreas'], theirs: ['twoash', 'io', 'sahel', 'eyeball'], rings: { mine: rings([11, 9, 10, 6]), theirs: rings([5, 8, 19, 14]) } },
];
export const RULES = { maxTime: 90 };

// How the fight is shown. Seconds unless said otherwise.
export const PACE = {
  flight: { beam: .34, grow: .42, cannon: .52, pulse: .5, shield: .4, repair: .45 },
  fade: .5, tail: 1.4,
  soloOrbit: 3.2, soloFlight: 1.35, soloRest: .72, soloBig: 1.25,   // version D: orbit speed between actions (times), and how long an action stays alone
};
// Version C only: which moments slow the fight, for how long, and how far (rate 1 is normal speed).
export const MOMENT = {
  bigHit: 5,
  dark: { time: 1.35, rate: .06, zoom: .1 },
  saved: { time: 1.1, rate: .08, zoom: .07 },
  big: { time: .55, rate: .03, zoom: .04 },
};
export const SIDE = { mine: { color: '#5db4ff', name: 'Your system', star: ['#fff6d8', '#ffc24a', '#ff8a1e'] }, theirs: { color: '#ff5470', name: 'Enemy system', star: ['#ffe3da', '#ff6a4a', '#b5122c'] } };
