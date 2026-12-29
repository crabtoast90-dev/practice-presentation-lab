// The quick check of the card night (registry-cards.html) (pieces run side by side, about a minute).   node scripts/registry-sim.mjs [--n=600] [--shows=1|2] writes BALANCE-registry.md when run without --shows
import { writeFileSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { cpus } from 'node:os';
import * as R from '../src/registry/engine.js';
import { playNight, playEncounter, reader, thinker, randomPlayer, randomSetup } from '../src/registry/players.js';
import { RESULTS } from '../src/registry/results.js';
import { GIFTS, WAYS, LENT, SPIES, PREPS, ENCOUNTERS, FOES } from '../src/registry/cards.js';
const arg = (k, d) => process.argv.find((a) => a.startsWith(`--${k}=`))?.split('=')[1] ?? d, n = +arg('n', 200), only = arg('shows'), out = [], say = (s = '') => { out.push(s); console.log(s); }, pc = (x) => `${Math.round(100 * x)}%`;
let pairs = 0, odd = 0, same = 0, bad = 0; for (const [f, row] of Object.entries(RESULTS)) for (const [m, r] of Object.entries(row)) { pairs++; if (R.exception(m, f)) odd++; if (R.natureOf(m) === R.natureOf(f)) same++; if (!/^[WL]$/.test(r[0]) || !r[1]) { bad++; console.log('BAD', f, m); } }
for (const f of Object.keys(FOES)) for (const m of [...Object.keys(GIFTS), ...(ENCOUNTERS[1].pool.includes(f) ? Object.keys(WAYS) : [])]) if (!RESULTS[f][m]) { bad++; console.log('MISSING', f, m); }
say('# The Registry, the night as a card game: the quick check'); say(); say(`Written by \`scripts/registry-sim.mjs\`. Scripted players; this does not show that it is fun.`); say(); say(`Written results: ${pairs} pairings, ${same} of them matching natures, ${odd} exceptions to the circle (${pc(odd / pairs)} of all). Problems: ${bad}.`);
const won = (X) => X.filter((N) => N.done[3].end === 'win').length / X.length;
const perms = (l) => (l.length < 2 ? [l] : l.flatMap((c, i) => perms([...l.slice(0, i), ...l.slice(i + 1)]).map((q) => [c, ...q])));
const fixed = (o) => ({ ...reader, pick: (N) => { const c = o.find((q) => N.E.hand.includes(q)); return [c, N.E.hand.filter((q) => q !== c).slice(0, R.showsNeeded(N, c))]; } });
const versus = (h, who, k, from = 100) => { let w = 0; for (let i = 0; i < k; i++) { const N = R.newNight({ ...h, seed: from + i }); N.at = 2; N.depth = 6; N.think = 6; if (playEncounter(N, who, R.dice(i + 5)).end === 'win') w++; } return w / k; };
// Each piece is its own process, so they run side by side; the parent puts the text together.
const PIECES = {
  players(shows) {
    const run = (who) => Array.from({ length: n }, (_, i) => playNight(randomSetup(i + 1, shows), who)), A = run(reader), B = run(randomPlayer), C = run(thinker);
    say('| Player | Watchers | Reyes | Yard | Hollis beaten |'); say('|---|---|---|---|---|');
    for (const [name, X] of [['Uses what they have seen', A], ['Uses it and thinks ahead', C], ['Random cards', B]]) say(`| ${name} | ${[0, 1, 2].map((k) => pc(X.filter((N) => N.done[k].end === 'win').length / n)).join(' | ')} | ${pc(won(X))} |`);
    let sec = 0, open = 0, sure = 0, ex = 0, flip = 0, fl = 0; for (const N of C) { for (const d of N.done) for (const x of d.log) { ex++; if (x.first === null) sec++; if (x.first === 'foe' && x.foeShown.length === 1) sure++; if (x.first === 'me') open++; } const L = N.done[3].log; for (let i = 1; i < L.length; i++) { fl++; if (L[i].win !== L[i - 1].win) flip++; } }
    say(); say(`Exchanges a night: ${(ex / n).toFixed(1)}. Both in secret: ${pc(sec / ex)}. Their exact card already in view: ${pc(sure / ex)}. You went first: ${pc(open / ex)}. Against Hollis the exchange goes to the other side from the one before ${pc(flip / fl)} of the time.`);
  },
  spies(shows) { say('| Spy | Hollis beaten |'); say('|---|---|'); for (const s of Object.keys(SPIES)) { const X = nights(shows, () => ({ spy: s })); say(`| ${SPIES[s].name} | ${pc(won(X))} |`); } say(); say('| Preparation | Hollis beaten |'); say('|---|---|'); for (const k of Object.keys(PREPS)) { const X = nights(shows, (i) => ({ preps: [k, Object.keys(PREPS).filter((q) => q !== k)[i % 3]] })); say(`| ${PREPS[k].name} | ${pc(won(X))} |`); } },
  gifts(shows, half) { for (const g of LENT.slice(half * 6, half * 6 + 6)) { const X = nights(shows, (i) => ({ lent: [g, ...R.shuffle(LENT.filter((x) => x !== g), R.dice(i + 9)).slice(0, 3)] })); say(`| ${GIFTS[g].name} | ${pc(won(X))} | ${(X.reduce((s, N) => s + N.done.filter((d) => d.end === 'win').length, 0) / X.length).toFixed(2)} |`); } },
  orders(shows, k) { const h = randomSetup(300 + k, shows), all = perms([SPIES[h.spy].own, ...h.lent]).map((o) => [versus(h, fixed(o), 6), o]).sort((a, b) => b[0] - a[0]).slice(0, 6).map(([, o]) => [versus(h, fixed(o), 30, 900), o]).sort((a, b) => b[0] - a[0]), f = versus(h, fixed(all[0][1]), 100, 3000), t = versus(h, thinker, 100, 3000), z = versus(h, randomPlayer, 100, 3000); say(`| ${SPIES[h.spy].name}: ${h.lent.map(R.name).join(', ')} | ${all[0][1].map(R.name).join(', ')} | ${pc(f)} | ${pc(t)} | ${pc(z)} |`); },
};
function nights(shows, over) { return Array.from({ length: Math.round(n * .8) }, (_, i) => playNight({ ...randomSetup(i + 5001, shows), ...over(i) }, thinker)); }
const piece = arg('piece');
if (piece) { out.length = 0; const [k, a] = piece.split(':'); PIECES[k](+only, +a); process.stdout.write('\u0001' + out.join('\n')); process.exit(); }
const child = (shows, p) => new Promise((ok) => execFile(process.execPath, [process.argv[1], `--piece=${p}`, `--shows=${shows}`, `--n=${n}`], { maxBuffer: 1e7 }, (e, so) => ok(e ? `FAILED ${e.message}` : so.split('\u0001')[1])));
const list = ['players', 'spies', 'gifts:0', 'gifts:1', ...[0, 1, 2, 3, 4, 5].map((k) => `orders:${k}`)], modes = only ? [+only] : [1, 2], jobs = modes.flatMap((m) => list.map((p) => [m, p])), got = {}; let next = 0;
await Promise.all(Array.from({ length: Math.max(2, cpus().length) }, async () => { while (next < jobs.length) { const [m, p] = jobs[next++]; got[m + p] = await child(m, p); } }));
for (const m of modes) {
  say(); say(`## ${m === 1 ? 'The winner goes first, one card face up (the rule as written)' : 'The winner shows two cards and plays one of them'}`); say(); say(got[m + 'players']); say(); say(got[m + 'spies']); say();
  say('| Gift | Hollis beaten with it | Encounters won of 4 |'); say('|---|---|---|'); say((got[m + 'gifts:0'] + '\n' + got[m + 'gifts:1']).split('\n').sort((a, b) => parseInt(b.split('|')[2]) - parseInt(a.split('|')[2])).join('\n')); say();
  say('Hollis alone: the best of all 120 fixed orders of a hand, against a player who thinks each exchange through, and random cards.'); say(); say('| Hand | Best fixed order | It beats her | Thinking beats her | Random beats her |'); say('|---|---|---|---|---|'); say([0, 1, 2, 3, 4, 5].map((k) => got[m + `orders:${k}`]).join('\n'));
}
if (!only) writeFileSync('BALANCE-registry.md', out.join('\n') + '\n');
