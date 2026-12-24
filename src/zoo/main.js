// The page: brew, birth, squad, fight, reward, result. The rules are in rules.js; nothing here decides an outcome.
// Hooks: ?seed=N, ?test (time moves only on __zoo.tick), ?tokens (no drawings), ?debug (fps), ?round=N (start later, auto-played up to there), ?nohelp, ?parade=dog,cat and ?pit=dog,cat:frog,cobra (parade.js, for looking at the drawings).
import { EDGE, GRADES, HAND, RARITY, RUN, SPECIES, STATS, TRAITS, KINDS } from './data.js';
import { bestSquad, birth, brewOf, counters, newRun, nextRound, possible, preview, recap, redraw, runFight, statOf, statsOf, strength, takeReward } from './rules.js';
import { RARE_COLOR, artOf, isTop, keepOnly, portrait, ready } from './art.js';
import { createFightView } from './fight-view.js';
import { playBirth } from './birth.js';

const $ = (id) => document.getElementById(id), Q = new URLSearchParams(location.search), TEST = Q.has('test'); let muted = false, errors = 0; addEventListener('error', () => errors++);
window.SoundConfig = { muted, isMuted: () => muted, noUI: true, set1() {} }; import('../audio/sound.js').then(() => window.Sound.setSet(2)).catch(() => {});
export const play = (id, x) => window.Sound?.play(id, { pan: x == null ? 0 : Math.max(-1, Math.min(1, x / 720 - 1)), far: 0 });
let run, ui, live = [], clock = 0, birthShow = null, lastFocus = null; const born = new Map();
const freshUi = () => ({ screen: 'brew', offer: null, cards: new Set(), toss: null, squad: new Set(), lab: null });
function start(seed) { run = newRun(seed); ui = freshUi(); keepOnly([]); window.__run = run; for (const a of [...run.zoo, ...run.foe.animals]) artOf(a); render(); }

// ---- small pieces
const G = (g) => `<span class="g g${GRADES[g]}">${GRADES[g]}</span>`, tag = (t, g) => `<span class="tag t${statOf(t)}">${t}${g != null ? ' ' + G(g) : ''}</span>`, rc = (k) => `--rc:${RARE_COLOR[SPECIES[k].rarity]}`, pc = (x) => (x > 0.995 ? 100 : Math.max(1, Math.min(99, Math.round(x * 100)))) + '%';
const pt = (a, o = '') => `<canvas data-pt="${a.id}" ${o}></canvas>`, genes = (a) => `<div class="genes" title="Power, Speed, Toughness, Instinct">${a.genes.map((g, i) => `<span class="t${i}">${G(g)}</span>`).join('')}</div>`;
const PLUS = `+${Math.round((EDGE - 1) * 100)}% damage`, genesNum = (a) => { const v = statsOf(a.kind, a.genes); return `<div class="genes num">${a.genes.map((g, i) => `<span class="t${i}">${G(g)}<small>${v[i]}</small></span>`).join('')}</div>`; };
const genes4 = (a) => `<div class="genes4">${a.genes.map((g, i) => `<div class="t${i}"><span class="ab">${STATS[i].name}</span>${G(g)}</div>`).join('')}</div>`;
const SIGS = { big: 'one huge hit', flurry: 'three hits', sweep: 'hits every enemy', drain: 'heals itself', venom: 'keeps hurting' };
const statRows = (a) => { const v = statsOf(a.kind, a.genes); return `<div class="st">${v.map((x, i) => `<span class="t${i}">${STATS[i].name}</span><span class="v"><i style="width:${Math.min(100, x / 1.7)}%;background:var(--s${i})"></i></span><span>${G(a.genes[i])} <b>${x}</b></span>`).join('')}</div><div class="sig"><b>${SPECIES[a.kind].sig.name}</b>: ${SIGS[SPECIES[a.kind].sig.kind]}</div>`; };
const kindOf = (a) => `${SPECIES[a.kind].name} · <span style="color:${RARE_COLOR[SPECIES[a.kind].rarity]}">${RARITY[SPECIES[a.kind].rarity]}</span>`;
const beast = (a, cls = '', attr = '', extra = '') => `<${attr ? 'button' : 'div'} class="beast ${cls}" ${attr}>${pt(a)}<div class="nm">${a.name}</div><div class="kind">${kindOf(a)}</div>${statRows(a)}${extra}</${attr ? 'button' : 'div'}>`;
const cardEl = (c, cls = '', attr = '', extra = '') => `<${attr ? 'button' : 'div'} class="card ${cls}" style="--c:var(--s${statOf(c.trait)})" ${attr}><b>${c.trait}</b>${G(c.grade)}<em>${STATS[statOf(c.trait)].name}</em>${extra}</${attr ? 'button' : 'div'}>`;
const known = (k) => run.discovered.has(k);

function top() {
  const n = run.round; $('top').innerHTML = `<div class="run" title="Fights">${Array.from({ length: RUN.fights }, (_, i) => `<i class="${run.results[i] ? (run.results[i].won ? 'w' : 'l') : i === n ? 'now' : ''} ${i === RUN.fights - 1 ? 'boss' : ''}">${i === RUN.fights - 1 ? 'B' : i + 1}</i>`).join('')}</div>
  <div class="lives" aria-label="${run.lives} lives left">${'♥'.repeat(Math.max(0, run.lives))}<b>${'♥'.repeat(RUN.lives - Math.max(0, run.lives))}</b></div><div class="sp"></div>
  <button data-act="deck">Deck ${run.deck.length}</button><button data-act="book">Book ${run.discovered.size}/${KINDS.length}</button><button data-act="help">How to play</button><button data-act="mute" aria-pressed="${muted}">Sound ${muted ? 'off' : 'on'}</button>`;
}
function foePane(full) {
  const f = run.foe; return `<section class="pane foe"><div class="who"><h2>${f.boss ? 'Boss' : 'Next enemy'}: ${f.name}</h2><p>${f.line}${f.boss ? ' <b>One attempt: beat them to win the run.</b>' : ''}</p><div class="row" style="gap:5px"><span>${PLUS} against them:</span>${f.weak.map((t) => tag(t)).join('')}</div></div>
  <div><div class="legend"><span class="t0">Power</span><span class="t1">Speed</span><span class="t2">Toughness</span><span class="t3">Instinct</span></div><div class="list">${f.animals.map((a) => `<div class="mini" title="${a.name}">${pt(a, 'data-flip')}<b>${SPECIES[a.kind].name}</b>${genesNum(a)}</div>`).join('')}</div></div></section>`;
}
// ---- the brew
const chosen = () => run.hand.filter((c) => ui.cards.has(c.id)), offer = () => run.offers[ui.offer];
const PARTNER = { id: -1, genes: [0, 0, 0, 0] };
function look() { const o = offer() || { gives: [], animal: PARTNER }, brew = brewOf(chosen(), o); return brew.length ? { brew, ...preview(brew, o.animal) } : null; }
function quickPick(kind) {   // the best copies of what this animal needs, leaving out what the parent already gives as well
  const o = offer() || { gives: [] }, ids = []; for (const t of SPECIES[kind].needs) { const p = o.gives.find((g) => g.trait === t), c = run.hand.filter((x) => x.trait === t).sort((a, b) => b.grade - a.grade)[0]; if (c && (!p || c.grade > p.grade)) ids.push(c.id); } return ids;
}
function brewScreen() {
  const o = offer(), L = look(), cs = chosen(), used = new Set(L && !L.loose ? L.list.flatMap((a) => a.used) : []), usedCards = new Set(L ? L.brew.filter((_, i) => used.has(i)).map((c) => c.id).filter(Boolean) : []), usedGives = new Set(L ? L.brew.filter((c, i) => c.from === 'parent' && used.has(i)).map((c) => c.trait) : []);
  const can = possible(brewOf(run.hand, o || { gives: [] })).can.sort((a, b) => SPECIES[b].rarity - SPECIES[a].rarity), hid = [0, 0, 0, 0]; for (const k of can) if (!known(k)) hid[SPECIES[k].rarity]++;
  const toss = ui.toss, step = !o ? 'Pick a parent first: its two traits go into the brew for free.' : !cs.length ? 'Now play up to five cards. The traits decide the animal, the grades decide its genes.' : '';
  return `<div class="brew">${foePane()}
  <section class="pane"><h2>1. Pick a parent <small>It adds two traits, and passes on its genes for any stat the needed cards leave out</small></h2><div class="parents ${run.offers.length > 4 ? 'four five' : run.offers.length > 3 ? 'four' : ''}">${run.offers.map((x, i) => `<button class="parent ${ui.offer === i ? 'on' : ''}" data-act="offer" data-i="${i}">${x.sample ? '<span class="once">DNA, once</span>' : ''}${pt(x.animal)}<div class="nm">${x.animal.name}</div><div class="kind">${SPECIES[x.animal.kind].name}</div>${genes4(x.animal)}<div class="adds">Adds ${x.gives.map((g) => tag(g.trait, g.grade)).join('')}</div></button>`).join('')}</div></section>
  <section class="pane"><h2>2. ${toss ? 'Pick up to three cards to swap' : `Play up to five cards <small>${cs.length} of ${HAND.play} chosen</small>`}</h2>
    ${toss ? '' : `<div class="make"><span>${o ? 'This hand and parent can make' : 'This hand can make'}:</span>${can.filter(known).map((k) => `<button data-act="quick" data-i="${k}" style="${rc(k)}" title="Choose its cards">${SPECIES[k].name}</button>`).join('')}${hid.map((n, q) => (n ? `<span class="q" style="--rc:${RARE_COLOR[q]}">${n} ??? ${RARITY[q].toLowerCase()}</span>` : '')).reverse().join('')}${can.length ? '' : '<span>nothing complete yet</span>'}</div>`}
    <div class="hand">${run.hand.map((c) => cardEl(c, toss ? (toss.has(c.id) ? 'off' : '') : ui.cards.has(c.id) ? 'on' : '', `data-act="card" data-i="${c.id}"`, !toss && ui.cards.has(c.id) && L ? `<span class="use ${usedCards.has(c.id) ? 'y' : 'n'}">${usedCards.has(c.id) ? 'needed' : 'extra'}</span>` : '')).join('')}</div>
    <div class="acts">${toss ? `<button class="go" data-act="toss" ${toss.size ? '' : 'disabled'}>Swap ${toss.size || ''}</button><button data-act="keep">Keep my hand</button>` : `<button data-act="redraw" ${run.redrawn ? 'disabled' : ''}>${run.redrawn ? 'Redraw used' : 'Redraw up to three'}</button><button data-act="clear" ${cs.length ? '' : 'disabled'}>Clear cards</button>`}</div></section>
  <aside class="side"><section class="pane"><h2>What could be born</h2><div class="odds">${L && (cs.length || o) ? `${L.loose ? '<p class="hint warn">No animal is complete, so you would get a common that shares a trait:</p>' : ''}${L.list.slice(0, 4).map((a) => `<div class="odd" style="${rc(a.kind)}">${known(a.kind) ? face(a.kind) : '<span class="qm">?</span>'}<b>${known(a.kind) ? SPECIES[a.kind].name : '???'}</b><span class="pc">${pc(a.p)}</span><small>${RARITY[SPECIES[a.kind].rarity]}${known(a.kind) ? '' : ', not yet discovered'}</small></div>`).join('')}${L.list.length > 4 ? `<p class="hint">and ${L.list.length - 4} more</p>` : ''}` : `<p class="hint">${step}</p>`}</div>
    ${usedGives.size ? `<p class="hint" style="margin-top:6px">${o.animal.name}'s ${[...usedGives].join(' and ')} ${usedGives.size > 1 ? 'are' : 'is'} needed too.</p>` : ''}</section>
    <section class="pane"><h2>Its genes</h2>${L && o ? `<div class="range" style="margin-top:6px">${L.genes.map((s, i) => `<div class="n t${i}">${STATS[i].name}<small>${s.from.length > 1 ? 'depends' : s.from[0] === 'cards' ? 'from the cards' : 'from ' + o.animal.name}</small></div><div class="bar">${s.odds.map((p, g) => (p > 0.004 ? `<i style="flex:${Math.max(0.12, p)} 1 0;background:var(--g${GRADES[g]})">${GRADES[g]}${p > 0.2 ? `<small>${pc(p)}</small>` : ''}</i>` : '')).join('')}</div>`).join('')}</div>` : `<p class="hint">${step || 'Pick a parent to see the genes.'}</p>`}</section>
    <section class="sticky row"><div class="sum">${L && cs.length ? `${L.list.slice(0, 2).map((a) => `${known(a.kind) ? SPECIES[a.kind].name : '??? ' + RARITY[SPECIES[a.kind].rarity].toLowerCase()} ${pc(a.p)}`).join(', ')}${L.list.length > 2 ? ` +${L.list.length - 2}` : ''}${o ? ' · ' + L.genes.map((x, i) => `<span class="t${i}">${STATS[i].name.slice(0, 3)}</span> ${G(x.odds.indexOf(Math.max(...x.odds)))}`).join(' ') : ''}` : step}</div><button class="go" data-act="brew" style="flex:1" ${o && cs.length && !toss ? '' : 'disabled'}>Brew</button></section></aside></div>`;
}
const faces = {}; const face = (kind) => { const a = (faces[kind] ||= run.zoo.find((z) => z.kind === kind) || { id: 9000 + KINDS.indexOf(kind), name: SPECIES[kind].name, kind, genes: [0, 0, 0, 0], look: { hue: 0, light: 0.5, pattern: 0.5, size: 0.5 } }); return pt(a); };
// ---- the squad
function squadScreen() {
  const list = [...run.zoo].sort((a, b) => strength(b.kind, b.genes) - strength(a.kind, a.genes)), n = ui.squad.size;
  return `<div class="wrap">${foePane()}<div class="row" style="margin-top:12px"><h2>Choose up to five for the fight <small>${n} of ${RUN.squad} chosen. Your five strongest are ticked, without looking at the enemy</small></h2><span class="sp"></span><button class="go" data-act="fight" ${n ? '' : 'disabled'}>Fight</button></div>
  <div class="zoo">${list.map((a) => beast(a, ui.squad.has(a.id) ? 'on' : '', `data-act="pick" data-i="${a.id}" aria-pressed="${ui.squad.has(a.id)}"`, `${counters(a.kind, run.foe) ? `<div class="edge">${PLUS} against them</div>` : ''}${run.last?.animal === a ? '<span class="new">New</span>' : ''}`)).join('')}</div></div>`;
}
// ---- the rewards
function rewardScreen() {
  const [c, d] = run.rewards, have = run.deck.filter((x) => x.trait === c.card.trait), uses = KINDS.filter((k) => SPECIES[k].needs.includes(c.card.trait)), kn = uses.filter(known), un = uses.length - kn.length;
  if (ui.lab) return `<div class="wrap"><div class="row"><h2>Lab upgrade <small>${ui.lab.act === 'raise' ? 'Choose a card to raise one grade' : 'Choose a card to remove from your deck'}</small></h2><span class="sp"></span><button data-act="labmode" data-i="raise" aria-pressed="${ui.lab.act === 'raise'}">Raise a grade</button><button data-act="labmode" data-i="remove" aria-pressed="${ui.lab.act === 'remove'}">Remove a card</button><button data-act="labback">Back</button><button class="go" data-act="labgo" ${ui.lab.pick ? '' : 'disabled'}>${(() => { const c = run.deck.find((x) => x.id === ui.lab.pick); return !c ? 'Choose a card' : ui.lab.act === 'raise' ? `${c.trait} to ${GRADES[c.grade + 1]}` : `Remove ${c.trait}`; })()}</button></div>${deckGrid((x) => (ui.lab.act === 'raise' && x.grade > 2 ? 'disabled' : `data-act="lab" data-i="${x.id}"`))}</div>`;
  return `<div class="wrap"><h2>You beat ${run.foe.name.toLowerCase().replace('a pack', 'the pack').replace('a horned', 'the horned')}. Take one <small>All three come from the squad you beat</small></h2><div class="rewards">
  <button class="reward" data-act="take" data-i="0"><h3>Gene card</h3>${cardEl(c.card)}<div>From ${c.from.name} the ${SPECIES[c.from.kind].name}. Joins your deck for good, and is in your next hand.</div><div>You have <b>${have.length}</b> ${c.card.trait}${have.length ? ` (${have.map((x) => GRADES[x.grade]).join(', ')})` : ''}. Used by ${kn.map((k) => SPECIES[k].name).join(', ') || 'nothing you know'}${un ? `${kn.length ? ' and' : ', but'} ${un} undiscovered` : ''}.</div><div class="why">For making new kinds of animal</div></button>
  <button class="reward" data-act="take" data-i="1"><h3>DNA sample</h3>${pt(d.from)}<div><b>${d.from.name}</b>, ${SPECIES[d.from.kind].name}</div>${genes4(d.from)}<div>An extra parent to pick from, once. It adds two of: ${SPECIES[d.from.kind].needs.join(', ')}.</div><div class="why">For bringing better genes into your line</div></button>
  <button class="reward" data-act="lab0"><h3>Lab upgrade</h3><div style="display:flex;gap:10px;align-items:center;margin:14px 0;font-size:34px">${G(1)}<span>➜</span>${G(2)}</div><div>Raise one card in your deck by a grade and have it in your next hand, or remove a card you never want to draw.</div><div class="why">For sharpening the deck you already have</div></button></div>${recapPane()}</div>`;
}
const deckGrid = (attr) => `<div class="deck">${[...run.deck].sort((a, b) => statOf(a.trait) - statOf(b.trait) || a.trait.localeCompare(b.trait) || b.grade - a.grade).map((c) => cardEl(c, ui.lab?.pick === c.id ? 'on' : '', attr ? attr(c) : '')).join('')}</div>`;
// ---- how the fight went
function recapPane() {
  const r = ui.recap; if (!r) return ''; const ratio = [['health', r.hp], ['Power', r.power], ['Speed', r.speed], ['Instinct', r.instinct]].map(([n, [a, b]]) => ({ n, a, b, q: a / b })).sort((x, y) => (r.won ? y.q - x.q : x.q - y.q))[0], clear = r.won ? ratio.q > 1.08 : ratio.q < 0.92;
  const why = !clear ? 'The two squads were close; it could have gone either way.' : ratio.n === 'health' ? `The biggest gap was health: ${ratio.a} in your squad against ${ratio.b} in theirs.` : `The biggest gap was ${ratio.n}: ${ratio.a} on average against their ${ratio.b}.`;
  const row = (s) => `<div class="rrow ${s ? 'r' : 'b'}">${r.sides[s].slice().sort((a, b) => b.dealt - a.dealt).map((x) => `<div class="rc ${x.hp > 0 ? '' : 'out'}">${pt(x.a, s ? 'data-flip' : '')}<b>${x.a.name}</b><span><em>${x.dealt}</em> damage</span><small>${x.hp > 0 ? 'standing' : x.fell ? 'fell in round ' + x.fell : 'fell'}</small></div>`).join('')}</div>`;
  return `<section class="pane recap"><h2>How the fight went <small>${why} ${r.edge ? `${r.edge} of yours had ${PLUS} against them.` : 'None of yours had the bonus against them.'}</small></h2><div class="rtwo">${row(0)}${row(1)}</div></section>`;
}
function lostScreen() { const last = run.round >= RUN.fights - 1; return `<div class="wrap"><div class="row"><h2 style="font-size:34px;color:#FF8A80">You lost to ${ui.recap.foe} <small>${last ? 'That was the last fight.' : run.lives ? `${run.lives} ${run.lives === 1 ? 'life' : 'lives'} left. No reward this time, but your zoo is unharmed.` : 'That was your last life.'}</small></h2><span class="sp"></span><button class="go" data-act="next">Go on</button></div>${recapPane()}</div>`; }
function overScreen() {
  const all = [...run.zoo], best = all.sort((a, b) => strength(b.kind, b.genes) - strength(a.kind, a.genes))[0], won = run.results.filter((r) => r.won).length, found = run.discovered.size;
  return `<div class="wrap"><h2 style="font-size:46px;text-align:center">${run.cleared ? 'You beat the apex' : run.lives > 0 ? 'The apex held on' : 'Out of lives'}</h2><div class="end"><div><b>${won} / ${RUN.fights}</b>fights won</div><div><b>${run.born.length}</b>animals born</div><div><b>${found} / ${KINDS.length}</b>species discovered</div><div><b>${Math.max(0, ...run.zoo.map((a) => a.line || 0))}</b>generations in your longest line</div></div>
  <div class="row" style="align-items:flex-start;gap:18px"><div style="width:260px"><h2>Best animal</h2>${beast(best)}</div><div style="flex:1;min-width:260px"><h2>Born this run</h2><div class="zoo">${run.born.map((a) => `<div class="beast">${pt(a)}<div class="nm">${a.name}</div><div class="kind">${kindOf(a)}</div>${genes(a)}</div>`).join('')}</div></div></div><div class="row" style="justify-content:center;margin-top:12px"><button class="go" data-act="again">New run</button></div></div>`;
}
// ---- pop-up pages
function modal(kind) {
  const close = '<button data-act="close">Close</button>'; let h = '';
  if (kind === 'book') h = `<div class="row"><h2>Book of animals <small>${run.discovered.size} of ${KINDS.length} discovered this run. An animal is born when all its traits are in the brew</small></h2><span class="sp"></span>${close}</div>${RARITY.map((r, q) => `<h2 style="margin-top:8px;color:${RARE_COLOR[q]}">${r} <small>${q + 2} traits</small></h2><div class="book">${KINDS.filter((k) => SPECIES[k].rarity === q).sort((a, b) => known(b) - known(a)).map((k) => (known(k) ? `<div class="page" style="${rc(k)}">${face(k)}<b>${SPECIES[k].name}</b><div class="ts">${SPECIES[k].needs.map((t) => tag(t)).join('')}</div></div>` : `<div class="page no" style="${rc(k)}"><b>???</b><div class="hint">${r}, ${q + 2} traits</div></div>`)).join('')}</div>`).join('')}`;
  if (kind === 'deck') h = `<div class="row"><h2>Your deck <small>${run.deck.length} cards. ${run.draw.length} still to draw before it is shuffled again</small></h2><span class="sp"></span>${close}</div>${deckGrid()}`;
  if (kind === 'help') h = `<div class="row"><h2>How to play</h2></div><ol class="how"><li><b>Brew an animal each round.</b> Every card is a trait with a grade. The <b>traits</b> decide which animal is born: Fur and Fangs make a dog, and more traits make rarer animals. The <b>grades</b>, C, B, A up to S, decide its genes.</li><li><b>Pick a parent.</b> It adds two of its traits for free, and passes on its genes for any stat the needed cards leave out. The three on offer are picked from your zoo each round, and one of your two best is always among them. Good genes carry on from parent to child.</li><li><b>Fight.</b> Send up to five animals. Power is damage, Speed is who acts first, Toughness is health, Instinct is the signature move.</li><li><b>Win and take one reward.</b> Lose and you lose one of three lives. Eight fights. The last is a boss, and you get one attempt at it.</li></ol><div class="row" style="justify-content:center"><button class="go" data-act="close">Start</button></div>`;
  $('over').innerHTML = `<div class="box">${h}</div>`; $('over').hidden = false; ui.modal = kind; bind($('over'));
}
// ---- drawing the page
const animals = () => { const m = new Map(); for (const a of [...run.zoo, ...run.foe.animals, ...run.samples, ...run.offers.map((o) => o.animal), ...(run.rewards || []).map((r) => r.from).filter(Boolean), ...Object.values(faces), ...(ui.recap ? ui.recap.sides.flat().map((x) => x.a) : [])]) if (!m.has(a.id)) m.set(a.id, a); return m; };
function bind(root) { const m = animals(); for (const cv of root.querySelectorAll('canvas[data-pt]')) { const a = m.get(+cv.dataset.pt); if (a) { live.push({ cv, a, flip: 'flip' in cv.dataset }); portrait(cv, a, clock, { flip: 'flip' in cv.dataset }); } } }
function render() {
  const keep = $('screen').scrollTop, S = { brew: brewScreen, squad: squadScreen, reward: rewardScreen, lost: lostScreen, over: overScreen }[ui.screen]; top(); live = []; $('screen').innerHTML = S ? S() : ''; $('screen').scrollTop = ui.shown === ui.screen + !!ui.lab ? keep : 0; ui.shown = ui.screen + !!ui.lab; bind($('screen')); if (lastFocus) { const el = document.querySelector(lastFocus); el?.focus({ preventScroll: true }); lastFocus = null; }
}
const goTo = (screen, more) => { Object.assign(ui, { screen }, more); render(); };

const view = createFightView($('cv'), { play, onBanner: (t, d) => banner(t, d), onPips: (p) => document.querySelectorAll('#fnames .pips').forEach((el, i) => { el.innerHTML = (i ? p[1] : [...p[0]].reverse()).map((on) => `<i class="${on ? '' : 'out'}"></i>`).join(''); }), onQueue: (list) => { $('queue').innerHTML = list.map((u) => `<span class="${u.side ? 'r' : ''}"><canvas></canvas></span>`).join(''); [...$('queue').querySelectorAll('canvas')].forEach((cv, i) => portrait(cv, list[i].animal, 0, { red: !!list[i].side, flip: !!list[i].side })); } });
let banT = 0; function banner(t, d = 1) { const b = $('banner'); b.classList.remove('on'); if (!t) { banT = 0; return; } b.textContent = t; void b.offsetWidth; b.classList.add('on'); banT = d; }
async function startFight() {
  const squad = run.zoo.filter((a) => ui.squad.has(a.id)), foe = run.foe, out = runFight(run, squad); ui.screen = 'fight'; ui.busy = true; $('screen').innerHTML = ''; live = []; $('fight').hidden = false; $('foeName').textContent = foe.name; setFast(fastOn); roster(squad, foe.animals); $('queue').innerHTML = ''; banner(foe.boss ? 'Boss fight' : 'Fight ' + (run.round + 1), 1.2);
  const f = [...squad.map((a) => ({ a, side: 0 })), ...foe.animals.map((a) => ({ a, side: 1 }))].map(({ a, side }) => ({ id: a.id, side, kind: a.kind, name: a.name, animal: a })); view.start(() => endFight(squad)); await view.load(f, out); ui.busy = false;
}
let fastOn = false, bars = [];   // fast forward stays as you left it
function roster(a, b) { const el = $('roster'); el.innerHTML = [a, b].map((l, s) => `<div class="${s ? 'r' : 'b'}">${l.map((x) => `<span data-id="${x.id}"><canvas></canvas><i><u></u></i></span>`).join('')}</div>`).join(''); bars = [...el.querySelectorAll('span')].map((x, i) => ({ el: x, u: x.querySelector('u'), cv: x.querySelector('canvas'), a: [...a, ...b][i], red: i >= a.length, drawn: false })); }
function rosterTick() { if (!$('roster').clientHeight) return; const U = view.units(); for (const b of bars) { const u = U.find((x) => x.id === b.a.id); if (!u) continue; if (!b.drawn) { portrait(b.cv, b.a, 0, { red: b.red, flip: b.red }); b.drawn = true; } b.u.style.width = Math.max(0, u.hp / u.max) * 100 + '%'; b.el.className = u.st === 'dead' ? 'out' : ''; } }
const setFast = (on) => { ui.fast = fastOn = on; view.setFast(on); $('fast').setAttribute('aria-pressed', String(on)); };
function endFight(squad) { $('fight').hidden = true; ui.recap = { ...recap(run, squad), foe: run.foe.name.toLowerCase().replace('a pack', 'the pack').replace('a horned', 'the horned') }; if (run.phase === 'reward') goTo('reward', { lab: null }); else if (!ui.recap.won) goTo('lost'); else advance(); }
function advance() { nextRound(run); if (run.phase === 'over') return goTo('over'); keepOnly([...animals().values()]); ui = freshUi(); for (const a of [...run.offers.map((o) => o.animal), ...run.foe.animals]) artOf(a); render(); }
function toast(t) { const d = document.createElement('div'); d.textContent = t; d.style.cssText = 'position:fixed;left:50%;top:64px;transform:translateX(-50%);z-index:30;background:#C9302C;border:3px solid #0A0C24;border-radius:10px;padding:8px 18px;font-weight:700;font-size:17px;pointer-events:none'; document.body.append(d); setTimeout(() => d.remove(), 3200); }

const ACTS = {
  offer(i) { ui.offer = +i; }, clear() { ui.cards.clear(); }, redraw() { ui.toss = new Set(); }, keep() { ui.toss = null; },
  card(i) { i = +i; const s = ui.toss || ui.cards, max = ui.toss ? HAND.redraw : HAND.play; if (s.has(i)) s.delete(i); else if (s.size < max) s.add(i); },
  toss() { redraw(run, [...ui.toss]); ui.cards = new Set([...ui.cards].filter((id) => run.hand.some((c) => c.id === id))); ui.toss = null; },
  quick(k) { ui.cards = new Set(quickPick(k)); },
  brew() { if (!offer() || !ui.cards.size) return; const b = birth(run, ui.offer, [...ui.cards]); artOf(b.animal); ui.screen = 'birth'; ui.squad = new Set(bestSquad(run, false).map((a) => a.id)); birthShow = playBirth(b, { play, known, done: () => { birthShow = null; goTo('squad'); } }); $('screen').innerHTML = ''; live = []; top(); return true; },
  pick(i) { i = +i; if (ui.squad.has(i)) ui.squad.delete(i); else if (ui.squad.size < RUN.squad) ui.squad.add(i); else toastOnce('Five is the most. Tap one to leave it out first.'); },
  fight() { if (ui.squad.size) startFight(); return true; }, fast() { setFast(!ui.fast); return true; }, skip() { if (!ui.busy) view.skip(); return true; },
  take(i) { takeReward(run, +i); advance(); return true; }, lab0() { ui.lab = { act: 'raise' }; }, labback() { ui.lab = null; }, labmode(m) { ui.lab = { act: m }; },
  lab(i) { ui.lab.pick = +i; }, next() { advance(); return true; },
  labgo() { if (ui.lab.pick && takeReward(run, 2, { id: ui.lab.pick, act: ui.lab.act })) { play('spell_cast'); advance(); return true; } },
  deck() { modal('deck'); return true; }, book() { modal('book'); return true; }, help() { modal('help'); return true; }, close() { $('over').hidden = true; $('over').innerHTML = ''; ui.modal = null; live = live.filter((l) => l.cv.isConnected); return true; },
  mute() { muted = !muted; window.Sound?.setMuted(muted); top(); return true; }, again() { start(Math.floor(Math.random() * 1e6) + 1); return true; },
};
const toastOnce = (t) => { if (!document.querySelector('.tst')) toast(t); };
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-act]'); if (!b || b.disabled) return; const { act, i } = b.dataset; play('button'); if (['card', 'offer', 'pick', 'quick'].includes(act)) lastFocus = `[data-act="${act}"][data-i="${i}"]`; if (!ACTS[act](i)) render();
});
addEventListener('keydown', (e) => { if (e.key === 'Escape' && ui.modal) ACTS.close(); });
addEventListener('resize', () => { if (ui.screen === 'fight') view.fit(); });

let slow = 0;
let show = null;
function tick(dt) {
  if (show) return show.tick(dt); clock += dt; if (ui.screen === 'fight') { if (!ui.busy) { view.tick(dt); rosterTick(); } if (banT > 0) { banT -= dt * (ui.fast ? 2 : 1); if (banT <= 0) $('banner').classList.remove('on'); } } else if (birthShow) birthShow.tick(dt); slow += dt; if (slow > 0.12 && live.length) { slow = 0; for (const l of live) portrait(l.cv, l.a, clock, l); }
}
start(+(Q.get('seed') || 0) || Math.floor(Math.random() * 1e6) + 1);
if (Q.has('round')) import('./players.js').then(({ PLAYERS }) => { while (run.round < +Q.get('round') - 1 && run.phase !== 'over') { const p = PLAYERS.weighs.plan(run); birth(run, p.offer, p.cards.map((c) => c.id)); runFight(run, bestSquad(run)); run.lives = RUN.lives; if (run.phase === 'reward') takeReward(run, 0); nextRound(run); } ui = freshUi(); render(); });
if (Q.has('parade') || Q.has('pit')) import('./parade.js').then((m) => m.parade(Q, view)).then((x) => { show = window.__show = x; }); else if (!TEST && !Q.has('nohelp')) modal('help');
let last = performance.now(), fps = 60, dbg = null; if (Q.has('debug')) { dbg = document.createElement('div'); dbg.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:99;padding:4px 8px;background:#000a;color:#0f0;font:600 14px monospace'; document.body.append(dbg); }
requestAnimationFrame(function frame(t) { requestAnimationFrame(frame); const real = Math.min(0.05, (t - last) / 1000); if (t > last) fps += (1000 / (t - last) - fps) * 0.05; last = t; if (!TEST) tick(real); if (dbg) dbg.textContent = fps.toFixed(0) + ' fps'; });
window.__zoo = { tick, view, state: () => ({ screen: ui.screen, busy: !!ui.busy, round: run.round, lives: run.lives, phase: run.phase, offer: ui.offer, cards: [...ui.cards], modal: ui.modal || null, birth: birthShow?.state() || null, loaded: animals().size > 0 && [...run.zoo, ...run.foe.animals].every((a) => ready(a)), discovered: run.discovered.size, zoo: run.zoo.length, results: run.results, cleared: run.cleared, fps, errors, fight: ui.screen === 'fight' && !ui.busy ? view.state() : null }) };
