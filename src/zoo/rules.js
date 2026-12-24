// The rules of the zoo loop: pure and seeded, nothing about pictures. The page and the automatic players both use these.
import { rng } from '../sprites/sim.js';
import { BIRTH, DECK, EDGE, FOES, GENE_X, HAND, KINDS, LADDER, RUN, SPECIES, STARTERS, TRAITS } from './data.js';
import { fight } from './fight.js';
import { NAMES } from './names.js';

export const statOf = (trait) => TRAITS[trait];
export const statsOf = (kind, genes) => SPECIES[kind].base.map((b, i) => Math.round(b * GENE_X[genes[i]]));
const shuffle = (a, r) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, r) => a[Math.floor(r() * a.length)];

// ---- the brew. brew: [{ trait, grade, from: 'card' | 'parent' }]
export function possible(brew) {   // the best copy of every trait, and every animal the brew can make
  const best = {}; brew.forEach((c, i) => { if (best[c.trait] == null || c.grade > brew[best[c.trait]].grade) best[c.trait] = i; });
  const can = KINDS.filter((k) => SPECIES[k].needs.every((t) => best[t] != null));
  return { best, can };
}
export function animalOdds(brew) {   // a weighted roll among the rarest animals the brew can make
  const { best, can } = possible(brew); let list, loose = false;
  if (can.length) { const top = Math.max(...can.map((k) => SPECIES[k].rarity)); list = can.filter((k) => SPECIES[k].rarity === top).map((kind) => { const used = SPECIES[kind].needs.map((t) => best[t]); return { kind, used, w: Math.pow(used.reduce((n, i) => n + brew[i].grade + 1, 0), BIRTH.pull) }; }); }
  else { loose = true; list = KINDS.filter((k) => SPECIES[k].rarity === 0 && SPECIES[k].needs.some((t) => best[t] != null)).map((kind) => ({ kind, used: [], w: 1 })); if (!list.length) list = [{ kind: 'dog', used: [], w: 1 }]; }   // nothing complete: some common that shares a trait
  const sum = list.reduce((n, x) => n + x.w, 0); return { loose, list: list.map((x) => ({ kind: x.kind, used: x.used, p: x.w / sum })).sort((a, b) => b.p - a.p) };
}
export function geneOdds(brew, used, parent) {   // for each stat the chance of C, B, A, S, once the species is known
  return [0, 1, 2, 3].map((s) => {
    const need = used.filter((i) => statOf(brew[i].trait) === s), extra = brew.filter((c, i) => statOf(c.trait) === s && !used.includes(i)).reduce((n, c) => n + BIRTH.extra * (c.grade + 1), 0);
    const g = need.length ? Math.max(...need.map((i) => brew[i].grade)) : parent.genes[s], up = g > 2 ? 0 : Math.min(BIRTH.capUp, (need.length ? BIRTH.up + BIRTH.second * (need.length - 1) : BIRTH.parentUp) + extra), down = g < 1 ? 0 : need.length ? BIRTH.down : BIRTH.parentDown;
    const o = [0, 0, 0, 0]; o[g] += 1 - up - down; if (up) o[g + 1] += up; if (down) o[g - 1] += down; return Object.assign(o, { from: need.length ? 'cards' : 'parent' });
  });
}
export function preview(brew, parent) {
  const { loose, list } = animalOdds(brew), genes = [0, 1, 2, 3].map(() => [0, 0, 0, 0]), froms = [new Set(), new Set(), new Set(), new Set()];
  for (const a of list) { a.genes = geneOdds(brew, a.used, parent); a.genes.forEach((o, s) => { o.forEach((p, g) => { genes[s][g] += p * a.p; }); froms[s].add(o.from); }); }
  return { loose, list, genes: genes.map((o, s) => ({ odds: o, lo: o.findIndex((p) => p > 0.001), hi: 3 - [...o].reverse().findIndex((p) => p > 0.001), from: [...froms[s]] })) };
}
export const brewOf = (cards, offer) => [...cards.map((c) => ({ ...c, from: 'card' })), ...offer.gives.map((c) => ({ ...c, from: 'parent' }))];

// ---- animals
export const strength = (kind, genes, edge = 1) => strengthOf(statsOf(kind, genes), edge);
export function strengthOf([p, s, t, i], edge = 1) { return Math.sqrt((8 + 0.42 * p + 0.36 * i) * (1 + s * 0.004) * edge * (125 + 2.1 * t)); }   // one number for "how good in a fight", used by the automatic players and to pre-pick a squad
export const counters = (kind, foe) => SPECIES[kind].needs.some((t) => foe.weak.includes(t));

function makeAnimal(run, kind, genes, extra = {}) {
  const r = run.look, free = NAMES.filter((n) => !run.names.has(n)), name = pick(free.length ? free : NAMES, r); run.names.add(name);
  return { id: ++run.ids, name, kind, genes, look: { hue: r(), light: r(), pattern: r(), size: r() }, ...extra };
}
function rollGrade(mean, r) { const v = mean + (r() + r() - 1) * 1.1; return Math.max(0, Math.min(3, Math.round(v))); }
function makeFoe(run, n) {
  const L = LADDER[n], boss = n === RUN.fights - 1, r = run.foeRand;
  const pool = boss ? FOES.filter((f) => f.boss) : FOES.filter((f) => !f.boss && !run.met.includes(f.id) && L.rarity.every((q) => f.kinds.some((k) => SPECIES[k].rarity <= q)) && L.rarity.some((q) => f.kinds.some((k) => SPECIES[k].rarity === q)));
  const f = pick(pool, r); run.met.push(f.id); const count = {};
  const animals = L.rarity.map((q) => { const top = Math.max(...f.kinds.map((k) => SPECIES[k].rarity).filter((x) => x <= q)), c = f.kinds.filter((k) => SPECIES[k].rarity === top), least = Math.min(...c.map((k) => count[k] || 0)), kind = pick(c.filter((k) => (count[k] || 0) === least), r); count[kind] = (count[kind] || 0) + 1;
    return makeAnimal(run, kind, [0, 1, 2, 3].map(() => rollGrade(L.grade, r)), { foe: true }); });
  return { id: f.id, name: f.name, line: f.line, weak: f.weak, boss: !!f.boss, animals };
}

// ---- the run
export function newRun(seed = 1) {
  const run = { seed, rand: rng(seed * 101 + 7), foeRand: rng(seed * 211 + 3), look: rng(seed * 307 + 11), ids: 0, names: new Set(), met: [], round: 0, lives: RUN.lives, zoo: [], samples: [], deck: [], discovered: new Set(), born: [], results: [], phase: 'brew' }, r = run.rand;
  const all = Object.keys(TRAITS), nature = shuffle(all.filter((t) => TRAITS[t] === 3), r).slice(0, DECK.natures), body = all.filter((t) => TRAITS[t] !== 3 && t !== 'Fins');
  const traits = [...body.flatMap((t) => Array(DECK.body).fill(t)), ...nature.flatMap((t) => Array(DECK.natureCopies).fill(t)), ...(nature.includes('Aquatic') ? Array(DECK.natureCopies).fill('Fins') : [])], grades = shuffle(DECK.grades.flatMap((n, g) => Array(n).fill(g)), r);
  traits.forEach((trait, i) => run.deck.push({ id: ++run.ids, trait, grade: grades[i] ?? 0 }));
  for (const kind of shuffle(KINDS.filter((k) => SPECIES[k].rarity === 0), r).slice(0, STARTERS.commons)) { run.zoo.push(makeAnimal(run, kind, shuffle([...STARTERS.grades], r), { starter: true })); run.discovered.add(kind); }
  run.draw = shuffle([...run.deck], r); run.discard = []; startRound(run); return run;
}
function drawCards(run, n) { const out = []; while (out.length < n) { if (!run.draw.length) { if (!run.discard.length) break; run.draw = shuffle(run.discard, run.rand); run.discard = []; } out.push(run.draw.pop()); } return out; }
const gives = (run, a) => shuffle([...SPECIES[a.kind].needs], run.rand).slice(0, 2).map((trait) => ({ trait, grade: a.genes[statOf(trait)] }));
export function startRound(run) {
  const r = run.rand; run.phase = 'brew'; run.foe = makeFoe(run, run.round); run.redrawn = false;
  const rank = [...run.zoo].sort((a, b) => strength(b.kind, b.genes) - strength(a.kind, a.genes)), first = pick(rank.slice(0, 2), r);   // one of your two best is always on offer, so a line can go on
  run.offers = shuffle([first, ...shuffle(rank.filter((a) => a !== first), r).slice(0, RUN.offers - 1)], r).map((a) => ({ animal: a, gives: gives(run, a) }));
  for (const a of run.samples) run.offers.push({ animal: a, sample: true, gives: gives(run, a) });
  const soon = run.next || []; run.next = []; run.hand = [...soon, ...drawCards(run, HAND.size - soon.length)]; return run;   // a card won or raised is in the very next hand
}
export function redraw(run, ids) {   // once a hand, up to three cards
  if (run.redrawn || !ids.length || ids.length > HAND.redraw) return false; run.redrawn = true;
  const out = run.hand.filter((c) => ids.includes(c.id)), fresh = drawCards(run, out.length); let i = 0;
  run.hand = run.hand.map((c) => (ids.includes(c.id) ? fresh[i++] : c)).filter(Boolean); run.discard.push(...out); return true;
}
const roll = (odds, r) => { let x = r(); for (let i = 0; i < odds.length; i++) if ((x -= odds[i]) < 0) return i; return odds.findLastIndex((p) => p > 0); };
export function birth(run, offerIndex, ids) {
  const offer = run.offers[offerIndex], cards = run.hand.filter((c) => ids.includes(c.id)).slice(0, HAND.play), brew = brewOf(cards, offer), look = preview(brew, offer.animal), a = look.list[roll(look.list.map((x) => x.p), run.rand)];
  const genes = a.genes.map((o) => roll(o, run.rand)), fresh = !run.discovered.has(a.kind), animal = makeAnimal(run, a.kind, genes, { parent: offer.animal.name, round: run.round + 1, line: (offer.animal.line || 0) + 1 });
  run.zoo.push(animal); run.born.push(animal); run.discovered.add(a.kind); if (offer.sample) run.samples = run.samples.filter((s) => s !== offer.animal);
  run.discard.push(...run.hand); run.hand = []; run.phase = 'squad'; run.last = { animal, fresh, preview: look, odds: a, offer }; return run.last;
}
export function bestSquad(run, useEdge = true) { return [...run.zoo].sort((a, b) => val(b) - val(a)).slice(0, RUN.squad); function val(a) { return strength(a.kind, a.genes, useEdge && counters(a.kind, run.foe) ? EDGE : 1); } }
const fighter = (a, side, foe) => ({ id: a.id, side, kind: a.kind, name: a.name, animal: a, stats: statsOf(a.kind, a.genes), edge: side === 0 && counters(a.kind, foe) ? EDGE : 1 });
export function runFight(run, squad) {
  const out = fight([...squad.map((a) => fighter(a, 0, run.foe)), ...run.foe.animals.map((a) => fighter(a, 1, run.foe))], run.seed * 977 + run.round * 53 + 29); run.lastFight = out; const won = out.winner === 0;
  run.results.push({ won, foe: run.foe.name }); if (!won) run.lives--; run.phase = won && run.round < RUN.fights - 1 ? 'reward' : 'next'; if (run.phase === 'reward') run.rewards = makeRewards(run); return out;
}
function makeRewards(run) {   // three kinds, each from the squad just beaten
  const r = run.rand, squad = shuffle([...run.foe.animals], r), card = squad[0], have = (x) => run.deck.filter((c) => c.trait === x).length, t = shuffle([...SPECIES[card.kind].needs], r).sort((a, b) => have(a) - have(b) || card.genes[statOf(b)] - card.genes[statOf(a)])[0];   // the trait your deck has least of, so it opens something
  const dna = squad.slice(1).sort((a, b) => strength(b.kind, b.genes) - strength(a.kind, a.genes))[0];
  return [{ type: 'card', from: card, card: { trait: t, grade: card.genes[statOf(t)] } }, { type: 'dna', from: dna }, { type: 'lab' }];
}
export function takeReward(run, i, lab = {}) {   // lab: { id, act: 'raise' | 'remove' }
  const w = run.rewards[i];
  if (w.type === 'card') { const c = { id: ++run.ids, ...w.card }; run.deck.push(c); (run.next ||= []).push(c); }
  else if (w.type === 'dna') run.samples.push({ ...w.from, foe: false, sample: true });
  else { const c = run.deck.find((x) => x.id === lab.id); if (!c) return false; if (lab.act === 'remove') for (const k of ['deck', 'draw', 'discard']) run[k] = run[k].filter((x) => x !== c); else { if (c.grade > 2) return false; c.grade++; for (const k of ['draw', 'discard']) run[k] = run[k].filter((x) => x !== c); (run.next ||= []).push(c); } }
  run.phase = 'next'; return true;
}
export function nextRound(run) {
  if (run.lives <= 0 || run.round >= RUN.fights - 1) { run.phase = 'over'; run.cleared = run.lives > 0 && !!run.results.at(-1)?.won; return run; }
  run.round++; return startRound(run);
}

export function recap(run, squad) {   // what happened in the last fight, for the page: who did what, who fell when, and the plainest reason
  const out = run.lastFight, line = new Map(), all = [...squad.map((a) => ({ a, side: 0 })), ...run.foe.animals.map((a) => ({ a, side: 1 }))].map((x) => { const v = { ...x, dealt: 0, fell: 0, hp: 0, stats: statsOf(x.a.kind, x.a.genes) }; line.set(x.a.id, v); return v; });
  for (const u of out.units) { const v = line.get(u.id); v.hp = u.hp; v.max = u.max; }
  for (const ex of out.log) for (const [by, hits] of [[ex.pre[0]?.by, ex.pre], [ex.blow?.by, ex.blow?.hits], [ex.mid?.[0]?.by, ex.mid], [ex.answer?.by, ex.answer?.hits]]) for (const h of hits || []) { const v = line.get(h.by ?? by); if (v) v.dealt += h.dmg; if (h.ko) line.get(h.at).fell = ex.round; }
  const of = (s) => all.filter((x) => x.side === s), sum = (s, f) => of(s).reduce((n, x) => n + f(x), 0), hp = [0, 1].map((s) => sum(s, (x) => x.max)), avg = (i) => [0, 1].map((s) => Math.round(sum(s, (x) => x.stats[i]) / of(s).length));
  return { won: out.winner === 0, sides: [of(0), of(1)], dealt: [0, 1].map((s) => sum(s, (x) => x.dealt)), hp, power: avg(0), speed: avg(1), instinct: avg(3), edge: of(0).filter((x) => counters(x.a.kind, run.foe)).length };
}
