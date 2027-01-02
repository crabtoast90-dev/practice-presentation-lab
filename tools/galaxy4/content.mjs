// Every planet of the fourth open galaxy with its traits, written from the game's own data and in the game's own words.   node tools/galaxy4/content.mjs   (writes PLANETS-galaxy4.md)
import { writeFileSync } from 'node:fs';
const S = '../../src/galaxy4/', { WORLDS } = await import(S + 'worlds.js'), { worth, KEYS } = await import(S + 'words.js'), { traitLine } = await import('./trait-lines.mjs'), { HULL, PRICE, KINDS, RES } = await import(S + 'data.js');
const say = (h) => h.replace(/<\/span> (?=<span class="fx )/g, ', ').replace(/<span class="fxm">(.*?)<\/span>$/, '. $1.').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').replace(/ ([.,])/g, '$1').trim(), cap = (t) => t[0].toUpperCase() + t.slice(1), nm = (k) => (RES[k] ?? KINDS[k]).name;
const byName = (a, b) => a.name.localeCompare(b.name), of = (r) => WORLDS.filter((w) => w.rarity === r).sort(byName), home = (w) => (w.climate ? cap(w.climate) : 'None'), pair = (w) => `${w.res.length === 4 ? 'All four' : w.res.map(nm).join(' + ')} / ${w.kinds.length === 5 ? 'All five' : w.kinds.map(nm).join(' + ')}`;
const cell = ([n, d, t]) => `**${n}**${t.rare ? ' (rare trait)' : ''}<br>*${d}*<br>${say(traitLine(t))}`, row = (w) => { const T = (k) => w.traits.filter((t) => t[2].type === k).map(cell).join('<br><br>') || '-'; return w.rarity === 'legendary' ? `| **${w.name}**<br>${w.type} | ${home(w)} | ${T('one')} | ${T('eco')} | ${T('war')} |` : `| **${w.name}**<br>${w.type} | ${home(w)} | ${T('eco')} | ${T('war')} |`; };
const table = (r) => (r === 'legendary' ? '| World | Home | Unique | Earns | Fights |\n|---|---|---|---|---|\n' : '| World | Home | Earns | Fights |\n|---|---|---|---|\n') + of(r).map(row).join('\n');
const tally = (r) => Object.keys(RES).map((k) => `| ${nm(k)} | ${Object.keys(KINDS).map((e) => WORLDS.filter((w) => (!r || w.rarity === r) && w.res.length < 4 && w.res.includes(k) && w.kinds.includes(e)).length).join(' | ')} | ${WORLDS.filter((w) => w.res.length < 4 && w.res.includes(k)).length} |`).join('\n');
const same = new Map(); for (const w of WORLDS) for (const [n, , t] of w.traits) if (!same.has(n)) same.set(n, [w]); else same.get(n).push(w); const twice = [...same].filter(([, L]) => L.length > 1);
const n = (r) => of(r).length, climates = ['hot', 'mild', 'cold'].map((c) => `${WORLDS.filter((w) => w.climate === c).length} ${c}`).join(', ');
writeFileSync(new URL('../../PLANETS-galaxy4.md', import.meta.url), `# Every planet of the Open Galaxy and its traits

Written from the game's own data by \`node tools/galaxy4/content.mjs\`; run it again after a change. The rules behind the words (Strike, Burn, home rings, people, sets) are in \`DESIGN-galaxy4.md\`.

**${WORLDS.length} worlds:** ${n('common')} common, ${n('rare')} rare, ${n('legendary')} legendary. 71 of them lie on the map of a game, and five more are where the systems start. Home climates: ${climates}.

- Every world has one trait that **earns** and one that **fights**. A legendary world also has a **unique** trait that changes a rule and that no other world has.
- Common worlds have two ordinary traits. A rare world has one trait of rare strength, a legendary world has a rare trait and its unique one.
- Prices before anything makes them dearer: ${PRICE.common}, ${PRICE.rare} and ${PRICE.legendary} Energy. Health: ${HULL.common}, ${HULL.rare} and ${HULL.legendary}.
- All numbers are those of a fresh planet with one person, away from home, with nothing beside it. "Beside" means on the ring next to it.

## What some planets do in a fight

These stand beside the Strike, as Burn and Echo do:

${['all', 'quick', 'whirl', 'grow', 'grudge', 'surge', 'rage'].map((k) => `- **${KEYS[k][0]}:** ${KEYS[k][2]}`).join('\n')}

## Which pairs exist

How many worlds carry each resource together with each element (a world with two of either counts in both; the Heart, which has everything, is left out).

| | ${Object.keys(KINDS).map(nm).join(' | ')} | Worlds |
|---|${Object.keys(KINDS).map(() => '---').join('|')}|---|
${tally()}

## Legendary worlds (${n('legendary')})

${table('legendary')}

## Rare worlds (${n('rare')})

${table('rare')}

## Common worlds (${n('common')})

${table('common')}

## Trait names used on more than one world

${twice.length ? twice.map(([t, L]) => `- **${t}**: ${L.map((w) => w.name).join(', ')}`).join('\n') : 'None.'}

The Heart, ${WORLDS.find((w) => w.res.length === 4)?.name}, borrows its four films from Pyrrha, Skadi, Thalor and Aurelune. Every other film belongs to one world.
`); console.log(WORLDS.length, 'worlds written'); void worth; void pair;
