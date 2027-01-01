// The elements as Brian reworked them on 2026-12-30 (DECISIONS.md, "The elements, third round"): Fire ramps, Shadow reaches, Ice shatters, Water quickens. Light was left alone then and came down with four and six on 2026-12-31 (Brian).
// Each of the five can be put back alone, with its old sets, technologies and rules of single worlds, to how it was at rules number 10. On the page: ?elements=old (all five), ?elements=old:fire or old:ice,water (only these); ?freeze=off leaves out the freeze alone. In a script: the same words in the environment, ELEMENTS=old:fire FREEZE=off node scripts/...
// It is decided once, when the page or the script starts. Everything new is in this file; the old numbers and words stand where they always stood (data.js, tech.js, words.js) and are what is played for an element that is put back.
const page = new URLSearchParams(globalThis.location?.search ?? ''), env = globalThis.process?.env ?? {};
// The two fight look tests replay fights as Brian scored them, so on their pages all are put back (src/fight-look/rules-then.js does the same for the numbers).
const scored = /\/fight-look/.test(globalThis.location?.pathname ?? '') ? 'old' : null, told = scored ?? page.get('elements') ?? env.ELEMENTS ?? '', NAMES = { fire: 'heat', ice: 'cold', water: 'water', shadow: 'shadow', light: 'light' };
const back = /^old/.test(told) ? (told.split(':')[1] ? told.split(':')[1].split(/[,+ ]/) : Object.keys(NAMES)) : [];
export const NEW = Object.fromEntries(Object.entries(NAMES).map(([n, k]) => [k, !back.includes(n)])); // which of the five play by the new rules
export const BACK = back.filter((n) => NAMES[n]), OLD = BACK.length === 5; // the ones put back, by name; all: the game of rules 10
// What the other elements of a Shadow planet do, they do once for every planet its strike hits (Brian, 2026-12-31; DECISIONS.md, "Shadow hits count"). ?hits=old, or HITS=old before a script, plays the rule before: once for the whole strike. With Shadow put back there are no such strikes.
export const HITS = (page.get('hits') ?? env.HITS) !== 'old' && NEW.shadow;
// Seconds the freeze after a shatter lasts: half of one (Brian, 2026-12-31: "It doesn't need to be long to be satisfying"), one until then. ?freeze=off none, ?freeze=1 (FREEZE=1) a full second; the rule before (hits=old) brings the full second back with it.
const asked = page.get('freeze') ?? env.FREEZE, freeze = asked === 'off' ? 0 : +asked > 0 ? +asked : (page.get('hits') ?? env.HITS) === 'old' ? 1 : .5, p = (x) => `${Math.round(x * 100)}%`;

// ---- The numbers
// Fire. leave: share of a hit that stays as Burn; pass: share of a planet's Burn that goes on to the next one when it goes dark; four: the share that passes on with four (until 2026-12-31 four made all Burn half again as strong; Brian: "burn transfer 75% instead of being 50% stronger"); six: with six; flash: what the technology Flashover adds to the share. How fast Burn hurts and fades is as before (BURN in data.js).
export const FIRE = { leave: 1.1, pass: .5, four: .75, six: 1, flash: .5, steam: .5, strike: 1.25 };
// Shadow. bounce: strength of a bounce; reach: how many planets further in it goes; two, more: the same with two and with four; pair: strength with two; four: strength with four; six: strength with six; full: strength with Morrow; strike: how hard Shadow planets hit
export const SHADOW = { bounce: .5, reach: 1, two: 2, more: 4, pair: .75, four: .75, six: .75, full: 1, echo: .5, strike: 1.6 };
// Ice. every: which Ice strike of the whole system shatters; hit: how many times as hard; four: the same with four; freeze: seconds the planet it hits stands still (0: no freeze); share: with six, the share of all your Armour an Ice strike adds; put: Armour for each point of strike; crack, temper, plates: what the technologies Brittle Cold, Tempered Ice and Glacier Plates do
export const ICE = { every: 4, hit: 2, four: 3.5, freeze, share: .0125, crack: 1, temper: 1, plates: .5, strike: 1.35, put: .85 };
// Water. fast: how much faster a mended planet turns and strikes; last: for how many seconds; next: what a second, third... Water planet on the same planet adds, as a share of the one before; four and six: how much faster then; put: mending for each point of strike; more: how much stronger Mending is with six, on top of two
export const WATER = { fast: .25, last: 1.5, next: .5, four: .4, six: .6, more: .75, put: 1.1, flood: .3, strike: 1.2 };
// Light. four: how many times as hard a charged strike hits with four (3 until 2026-12-31); each: what every further Charge adds with six, as a share of the first one's bonus (1 until then)
export const LIGHT = { four: 2.5, each: 1 / 3 };
// Strength is shown on the scale of rules 10: the same middling systems of years 25 to 72 show about the same number as before (core.js, paper; then scripts/galaxy4-strength.mjs --fit).
export const LIFT = [-0.27, 1.09];
for (const s of (env.ELEMENTS_SET ?? '').split(',').filter(Boolean)) { const [k, v] = s.split(':'), [a, b] = k.split('.'); ({ FIRE, SHADOW, ICE, WATER, LIGHT })[a][b] = +v; } // for tuning: ELEMENTS_SET=FIRE.leave:.2,ICE.hit:2.5
