// The page: planning, four encounters, the end. Rules in engine.js, the other side's mind in brain.js, numbers and card text in cards.js, results in results.js.
import { NATURES, GIFTS, WAYS, FOES, SPIES, LENT, PREPS, ENCOUNTERS, HABITS, circle, cardOf, charm } from './cards.js';
import * as R from './engine.js';
import { icon, mark } from './icons.js';
import { audio } from './audio.js';
import { moment, warm } from './moment.js';
import { report } from './report.js';

const Q = new URLSearchParams(location.search), TEST = Q.has('test'), $ = (s) => document.querySelector(s), stage = $('#stage'), bg = $('#bg');
const plan = { spy: null, lent: [], preps: [], seed: 0 }; let N = null, page = 'title', sel = null, look = null, others = [], last = null, busy = false, swapping = false;
const shows = Q.get('shows') === '2' ? 2 : 1, freshSeed = () => (Q.has('seed') ? +Q.get('seed') : Math.floor(Math.random() * 1e6) + 1);
const nat = (id) => R.natureOf(id), art = (p) => `registry/${p}.webp`;

const SHIFT = { 'reyes-crew': 25, 'hollis-pier': 28, 'hollis-hush': 34, 'hollis-breath': 38 };
function back(p, move = true) { bg.style.backgroundImage = p ? `url(${art(p)})` : ''; bg.style.setProperty('--shift', `${move ? SHIFT[p] ?? 0 : 0}%`); bg.className = move && SHIFT[p] ? 'aside' : ''; }
/* ---------- cards ---------- */
const badge = (w) => (w === null ? '' : w === true ? '<b class="v win">Wins</b>' : w === false ? '<b class="v lose">Loses</b>' : `<b class="v ${w}">${{ likely: 'Wins?', unlikely: 'Loses?', even: 'Either' }[w]}</b>`);
function card(id, { act = 'pick', on = false, verdict = null, tag = '', off = false, line = '' } = {}) {
  const c = cardOf(id, plan.spy ?? 'sayo', plan.lent), mine = !FOES[id];
  return `<button class="card ${c.nature}${on ? ' on' : ''}${off ? ' off' : ''}${WAYS[id] ? ' wayin' : ''}" data-${act}="${id}" ${off ? 'disabled' : ''}><span class="top">${mark(c.nature)}<i>${NATURES[c.nature].name}</i>${tag}</span>${icon(id)}<strong>${c.name}</strong><span class="use">${line || c.use || 'No trick.'}</span><small>${mine ? (GIFTS[id] && !c.own ? `Lent by ${c.by[0].toLowerCase()}${c.by.slice(1)}` : c.own ? 'Her own gift' : c.by) : c.what}</small>${badge(verdict)}</button>`;
}
const foeCard = (id, open, on, extra = '', use = '') => (open ? `<button class="fc ${nat(id)}${on ? ' on' : ''}" data-foe="${id}">${mark(nat(id))}${icon(id)}<strong>${FOES[id].name}</strong>${use ? `<span class="use">${use}</span>` : ''}${extra}</button>` : `<button class="fc back ${nat(id)}${on ? ' on' : ''}" data-foe="${id}" aria-label="An unseen ${NATURES[nat(id)].name} card">${mark(nat(id))}<em>${NATURES[nat(id)].name}</em><strong>Not seen yet</strong>${extra}</button>`);
const wheel = `<svg class="wheel" viewBox="0 0 132 92" role="img" aria-label="Sight beats Guile, Guile beats Force, Force beats Sight"><g class="sight"><circle cx="66" cy="15" r="13"/><text x="66" y="19">Sight</text></g><g class="guile"><circle cx="112" cy="76" r="13"/><text x="112" y="80">Guile</text></g><g class="force"><circle cx="20" cy="76" r="13"/><text x="20" y="80">Force</text></g><path d="M77 28 99 58M99 58l-1-8M99 58l-7-3M92 78H40M40 78l6-5M40 78l6 5M29 59 53 27M53 27l-7 3M53 27l1 8"/></svg>`;

/* ---------- what would happen ---------- */
// Against a card you have seen: the written result. Against one you have not: the circle, plus what you can be sure of.
function forecast(m, f, first = N.E.first) { if (N.known.has(f)) return R.outcome(N, m, f, first); const E = N.E, c = circle(nat(m), nat(f)), dud = m === 'seduction' && charm(plan.spy, plan.lent) === 'poor', sure = !E.hush && ((m === 'steady' && first === 'foe') || (m === 'red' && E.me >= 1) || (m === 'hands' && nat(f) === 'sight')); return { guess: dud ? 'unlikely' : sure || c > 0 ? 'likely' : c < 0 ? 'unlikely' : 'even', line: dud ? 'Not from Akane.' : sure ? 'Its trick should carry it. You have not seen this card.' : c ? `By the circle: ${NATURES[nat(c > 0 ? m : f)].name} beats ${NATURES[nat(c > 0 ? f : m)].name}. You have not seen this card, so an exception is possible.` : 'Same nature: the two cards decide it, and you have not seen this one.' }; }
const say = (o) => (o.guess ? o.guess : o.win);

/* ---------- planning ---------- */
const steps = (k) => `<ol class="steps">${['Who goes', 'Lend gifts', 'Prepare', 'Go'].map((t, i) => `<li class="${i === k ? 'now' : i < k ? 'done' : ''}">${t}</li>`).join('')}</ol>`;
const PAGES = {
  title() { back('hollis-pier', false); return `<section class="title"><p class="kick">Seattle, after midnight, in fog</p><h1>The Registry</h1><p class="lead">Daniel Reyes works the night ferry. He sees ten seconds ahead. Lantern, the American programme, has found him too, and sent its best: Evelyn Hollis. Get to him, convince him, bring him home.</p><div class="rules">${wheel}<ul><li>Both sides choose a card. Then both are shown.</li><li>Each card has a nature, and the circle decides. A few cards break it: ★</li><li>Two of the same nature: the cards themselves decide. Tap one of theirs to see.</li><li>Whoever wins goes first next, face up.</li><li>A card's trick works even if the card loses, unless it says otherwise.</li></ul></div><button class="go" data-to="who">Choose who goes</button></section>`; },
  who() { back('terminal'); return `${steps(0)}<h2>Who goes?</h2><p class="hint">Hollis is heavy in Force. Force loses to Guile and beats Sight.</p><div class="trio">${Object.entries(SPIES).map(([id, s]) => `<button class="spy ${id}${plan.spy === id ? ' on' : ''}" data-spy="${id}"><img src="${art(`${id}-who`)}" alt=""><span class="plate"><strong>${s.name}</strong><i>${s.job}. ${s.line}</i><span class="own ${GIFTS[s.own].nature}">${mark(GIFTS[s.own].nature)}<b>${GIFTS[s.own].name}</b> ${GIFTS[s.own].use}</span><small>Flirting: ${{ strong: 'she is very good at it', fair: 'she can', poor: 'please, no' }[s.charm]}</small></span></button>`).join('')}</div>`; },
  lend() {
    const known = N ? [...N.known] : [], full = plan.lent.length === 4;
    return `${steps(swapping ? 3 : 1)}<div class="bar"><h2>${swapping ? 'Change what she carries' : `Lend ${SPIES[plan.spy].name} four gifts`}</h2><button class="go" data-to="${swapping ? 'brief' : 'prepare'}" ${full ? '' : 'disabled'}>${full ? (swapping ? 'Done' : 'Next: prepare') : `${plan.lent.length} of 4`}</button></div>${known.length ? `<p class="hint">You have seen ${known.length} of their cards. The marks on each gift say how it does against them.</p>` : ''}<div class="grid">${card(SPIES[plan.spy].own, { act: 'none', tag: '<u>Always hers</u>' })}${LENT.map((g) => card(g, { act: 'lend', on: plan.lent.includes(g), off: full && !plan.lent.includes(g), tag: known.length ? `<u class="tally">${known.map((f) => `<s class="${R.outcome({ ...N, E: { me: 0, hush: false, first: null } }, g, f, null).win ? 'w' : 'l'}" title="${FOES[f].name}"></s>`).join('')}</u>` : '' })).join('')}</div>`;
  },
  prepare() { const full = plan.preps.length === 2; return `${steps(2)}<div class="bar"><h2>There is time for two things</h2><button class="go" data-to="brief" ${full ? '' : 'disabled'}>${full ? 'Do them' : `${plan.preps.length} of 2`}</button></div><div class="preps">${Object.entries(PREPS).map(([id, p]) => `<button class="prep${plan.preps.includes(id) ? ' on' : ''}" data-prep="${id}" ${full && !plan.preps.includes(id) ? 'disabled' : ''}><strong>${p.name}</strong><span>${p.get}</span></button>`).join('')}</div>`; },
  brief() {
    const learn = { watch: () => `<h3>Two of the gifts Hollis hides</h3><div class="foes">${N.watched.map((f) => foeCard(f, true, look === f)).join('')}</div>`, file: () => `<h3>Why Reyes holds out</h3><div class="foes">${N.deals.reyes.map((f) => foeCard(f, true, look === f)).join('')}</div><p>Lantern does not have Ana. <b>The truth</b> is now one of your ways in. ${HABITS.angry}</p>`, yard: () => `<h3>What is in the yard</h3><div class="foes">${N.deals.yard.map((f) => foeCard(f, true, look === f)).join('')}</div><p>And a second way across, used the first time something there goes wrong.</p>`, fog: () => '<h3>Fog, thick as wool</h3><p>At the terminal, when you win, both choose in secret. Nothing you play there reaches Hollis.</p>' };
    N.E = { me: 0, hush: false, first: null, hand: N.hand };
    return `${steps(3)}<div class="bar"><h2>What you found out</h2><button class="go" data-to="night">Go</button></div><div class="learn">${plan.preps.map((p) => `<article>${learn[p]()}</article>`).join('')}</div><div class="bar low"><p class="hint">${look ? `Against <b>${FOES[look].name}</b>${FOES[look].use ? `: ${FOES[look].use}` : ''}` : [...N.known].length ? 'Tap a card above to see how each of yours does against it.' : ''}</p><button class="alt" data-to="swap">Change gifts</button></div><div class="hand" style="--n:5">${N.hand.map((c) => { const o = look && R.outcome(N, c, look, null); return card(c, { act: 'none', verdict: o ? o.win : null, line: o ? o.line : '' }); }).join('')}</div>`;
  },
  play() { return table(); }, after() { return after(); }, prize() { return prize(); }, holder() { return holder(); }, end() { return debrief(); },
};
function draw() { stage.className = page; stage.innerHTML = PAGES[page](); document.body.dataset.enc = N?.E?.def && ['play', 'after'].includes(page) ? N.E.id : ''; if (page !== 'play') document.body.style.removeProperty('--foe'); stage.scrollTop = 0; }

/* ---------- the table ---------- */
const pips = (n, need, who) => `<span class="pips ${who}" aria-label="${n} of ${need}">${Array.from({ length: need }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span>`;
const them = () => ({ watchers: 'They', reyes: 'He', yard: 'They', hollis: 'Hollis' }[N.E.id]);
const verb = (a, b) => (['They'].includes(them()) ? a : b);
function reads() {
  const E = N.E, L = [], open = E.count === 0, T = them();
  if (E.ban) L.push(`Sweet Word: ${T.toLowerCase() === 'hollis' ? 'Hollis' : T.toLowerCase()} will not play <b>${NATURES[E.ban].name}</b> if there is anything else.`);
  if (E.luck) L.push('Small Luck: if this card loses, they do not score.'); if (E.hush) L.push('Hush: the trick on your next card does nothing.'); if (E.shut) L.push('Kept Faces: the trick on their next card does nothing.'); if (E.way) L.push('Wayfinder: when you win, both choose in secret.');
  if (E.back) L.push('Second way across: your first loss here does not count.'); if (E.aheadLeft) L.push('Ten Ahead: once, Reyes lets you change a losing card.');
  if (E.first === null && !E.pending) {
    if (open && E.def.lantern && N.habits.has('look')) L.push(`Habit: ${E.id === 'hollis' ? HABITS.hollisLook : HABITS.look}${N.opened.includes('force') ? ' Less often now that you have opened with Force.' : ''}`);
    if (open && E.id !== 'watchers' && E.def.lantern && N.opened.length) L.push(`${E.id === 'hollis' ? 'Hollis has' : 'They have'} heard how you opened: ${N.opened.map((o) => `<b>${NATURES[o].name}</b>`).join(', then ')}.`);
    if (E.id === 'reyes' && N.habits.has('angry')) L.push(`Habit: ${HABITS.angry}`);
  }
  if (E.id === 'hollis' && E.me >= 2 && E.foes.includes('breath') && !E.pending) L.unshift('Hollis is one point from losing: <b>Last Breath</b> now beats anything.');
  if (E.id === 'hollis' && N.habits.has('last')) L.push(`Habit: ${HABITS.last}`);
  if (E.id === 'hollis' && open) { const k = N.hand.filter((c) => N.seen.has(c)); L.push(k.length === 5 ? 'Hollis knows every gift you carry.' : k.length ? `Hollis has had reports of: ${k.map(R.name).join(', ')}.` : 'Hollis has no idea what you carry.'); }
  return L;
}
function call() { // the one line that says what to do now
  const E = N.E, T = them(), x = E.x;
  if (E.pending === 'ahead') return ['Reyes saw this ten seconds ago', `${R.name(x.mine)} loses to ${FOES[x.foe].name}. Choose another card, or let it stand.`];
  if (E.pending === 'again') return ['Quick: act again', `${FOES[x.foe].name} is still there. Play a second card at once.`];
  if (E.pending === 'name') return ['Sweet Word: name a nature', `${T} will not play it next, if there is anything else.`];
  if (sel && others.length < R.showsNeeded(N, sel)) return [sel === 'borrowed' && !E.hush ? 'Whose face?' : 'Show another card with it', sel === 'borrowed' && !E.hush ? `Choose the card ${T.toLowerCase() === 'hollis' ? 'Hollis' : T.toLowerCase()} will see instead.` : 'They see two and do not know which you play.'];
  if (E.first === 'foe') return E.foeShown.length > 1 ? [`${T} ${verb('show', 'shows')} two`, 'One of them is the real one.'] : [`${T} ${verb('go', 'goes')} first: ${FOES[E.foeShown[0]].name}`, 'You see it. Answer it.'];
  if (E.first === 'me') return ['You go first, face up', `${T} ${verb('see', 'sees')} your card and ${verb('answer', 'answers')}${E.foes.length > 1 ? ` with one of ${E.foes.length}` : ` with the last card`}.`];
  return ['Both choose in secret', E.count ? `${T} ${verb('have', 'has')} ${E.foes.length} left.` : `${E.def.goal}. First to ${E.need}.`];
}
function hints() { // what the marked card of theirs, or the chosen card of yours, would mean
  const E = N.E; const inView = E.pending === 'ahead' || E.pending === 'again' ? E.x.foe : E.first === 'foe' && E.foeShown.length === 1 ? E.foeShown[0] : null; return look ?? (E.pending === 'name' ? null : inView);
}
function table() {
  const E = N.E, d = E.def, against = hints(), [h, p] = call(), T = them(), need = sel ? R.showsNeeded(N, sel) : 0, picking = sel && others.length < need, hand = E.hand.filter((c) => !(E.pending && c === E.x?.mine)), can = !E.pending || E.pending !== 'name';
  back({ watchers: 'terminal', reyes: 'reyes-crew', yard: 'yard', hollis: E.me >= 2 ? 'hollis-breath' : 'hollis-pier' }[E.id]);
  const inPlay = E.pending === 'ahead' || E.pending === 'again' ? [E.x.foe] : E.first === 'foe' && E.pending !== 'name' ? E.foeShown : [], foes = [...E.foes];
  const weigh = !E.pending && !against && sel, fore = weigh ? new Map(E.foes.map((f) => [f, forecast(sel, f)])) : null, met = weigh ? E.foes.filter((f) => N.known.has(f)) : [];
  const list = weigh ? met.map((f) => `<li><b>${FOES[f].name}</b><span>${fore.get(f).line}${fore.get(f).odd ? ' ★' : ''}</span></li>`).join('') + (met.length < E.foes.length ? `<li class="dim">${met.length ? 'You have not met the rest' : 'You have not met any of these'}. The circle is all you have.</li>` : '') : '';
  return `<header><ol class="night">${ENCOUNTERS.map((e, i) => `<li class="${i === N.at ? 'now' : i < N.at ? N.done[i].end : ''}">${e.title}</li>`).join('')}</ol><button class="snd" data-sound aria-label="Sound">${audio.on ? 'Sound on' : 'Sound off'}</button></header>
  <section class="foe"><div class="name"><h2>${d.title}</h2><p class="stake"><b>Win:</b> ${d.win} <b>Lose:</b> ${d.lose}</p></div>
  <div class="foes">${foes.map((f) => foeCard(f, N.known.has(f), against === f || inPlay.includes(f), inPlay.includes(f) ? '<u>On the table</u>' : fore ? badge(say(fore.get(f))) : '', FOES[f].use ?? 'No trick.')).join('')}${E.spent.map((f) => `<span class="fc gone ${nat(f)}">${icon(f)}</span>`).join('')}</div></section>
  <section class="mid"><div class="score">${pips(E.me, E.need, 'me')}<b>${SPIES[N.spy].name}</b><span>${E.me} : ${E.foe}</span><b>${d.id === 'hollis' ? 'Hollis' : d.id === 'reyes' ? 'Reyes' : 'Lantern'}</b>${pips(E.foe, E.need, 'them')}</div>
  <div class="call"><h3>${h}</h3><p>${p}</p>${E.pending === 'name' ? `<div class="three">${Object.keys(NATURES).map((n) => `<button class="${n}" data-name="${n}" ${E.foes.some((f) => nat(f) === n) ? '' : 'disabled'}>${mark(n)}${NATURES[n].name}</button>`).join('')}</div>` : ''}${E.pending === 'ahead' ? '<button class="alt" data-stand>Let it stand</button>' : ''}${last ? `<p class="last">Last: ${last}</p>` : ''}</div>
  <div class="know">${list ? `<h4>If you play ${R.name(sel)}</h4><ul class="versus">${list}</ul>` : against ? `<h4>${N.known.has(against) ? FOES[against].name : `An unseen ${NATURES[nat(against)].name} card`}</h4><p>${N.known.has(against) ? FOES[against].use ?? 'No trick.' : 'You will know it once you have met it. By the circle for now.'}</p>${sel ? `<p class="line">${forecast(sel, against, E.pending ? E.x.first : E.first).line}</p>` : '<p class="dim">Each of your cards shows how it does against it.</p>'}` : `${reads().length ? `<h4>What you have to go on</h4><ul>${reads().map((l) => `<li>${l}</li>`).join('')}</ul>` : `<h4>What you have to go on</h4><ul><li>The natures of their cards. Tap one to weigh your hand against it.</li></ul>`}`}</div>${wheel}</section>
  <section class="hand${E.pending === 'name' ? ' wait' : ''}" style="--n:${hand.length}">${hand.map((c) => { const o = against && !picking ? forecast(c, against, E.pending ? E.x.first : E.first) : null; const seen = d.lantern && E.id !== 'hollis' && !(E.id === 'watchers' && N.preps.includes('fog')) ? '' : E.id === 'hollis' && N.seen.has(c) ? '<u class="eye">Hollis knows</u>' : ''; return card(c, { on: sel === c, off: !can || (picking && c === sel) || (E.pending === 'ahead' && c === E.x.mine), verdict: o ? say(o) : null, tag: others.includes(c) ? '<u>Shown</u>' : seen + (o?.odd ? '<u class="star">★</u>' : '') }); }).join('')}</section>
  <div class="act">${sel && !picking && can ? `<button class="go" data-play>Play ${R.name(sel)}</button>` : ''}</div>`;
}

/* ---------- playing a card ---------- */
async function playCard() {
  if (busy || !sel) return; busy = true; const E = N.E, c = sel, o = [...others], had = E.pending ? E.x.tries.length : 0; sel = null; look = null; others = [];
  audio.play('card'); let x; if (E.pending === 'ahead') x = R.ahead(N, c); else if (E.pending === 'again') x = R.again(N, c); else x = R.play(N, c, o);
  await showNew(x, had); busy = false; go();
}
async function showNew(x, had) {
  const E = N.E; for (let i = had; i < x.tries.length; i++) { const t = x.tries[i], end = i === x.tries.length - 1, settled = end && !['ahead', 'again'].includes(E.pending); if (end && E.pending === 'ahead') break; await moment({ N, t, x, settled, i, fast: TEST }); }
  if (!['ahead', 'again'].includes(E.pending)) { const t = x.tries.at(-1); last = x.tries.length > 1 ? `${x.tries.map((q, i) => `${i && q.mine === x.tries[i - 1].mine ? '' : R.name(q.mine)} ${q.win ? 'beat' : 'lost to'} ${FOES[q.foe].name}`.trim()).join(', then ')}.` : `${R.name(x.mine)} ${x.win ? 'beat' : 'lost to'} ${FOES[x.foe].name}. ${t.line}`; }
}
function go() { const E = N.E; if (E.end) { page = 'after'; } draw(); }
function after() {
  const E = N.E, i = N.at, won = E.end === 'win', nextOne = ENCOUNTERS[i + 1], x = E.log.at(-1); audio.play(won ? 'win' : 'lose');
  back(E.id === 'reyes' && won ? 'reyes-coming' : E.id === 'hollis' ? (won ? `${N.spy}-act` : 'hollis-hush') : E.id === 'reyes' ? 'reyes-crew' : E.id === 'yard' ? 'yard' : 'terminal', false);
  const text = E.id === 'hollis' ? (won ? 'Hollis is down. The door in the customs shed is ten steps away.' : `${SPIES[N.spy].name} is captured. Lantern has Reyes. The night ends here.`) : won ? E.def.win : E.def.lose, learned = E.log.map((l) => l.learned).filter(Boolean);
  const facts = [E.lastBlow ? 'Level when the cards ran out: the last blow decided it.' : '', x.ranOut === 'me' && !E.lastBlow ? 'You ran out of cards.' : '', x.ranOut === 'foe' && !E.lastBlow ? 'They ran out of cards.' : '', ...learned.map((l) => `Habit noted: ${HABITS[l]}`)].filter(Boolean);
  const to = E.id === 'hollis' ? (won ? 'prize' : 'end') : 'next';
  return `<section class="verdict ${E.end}"><p class="kick">${E.def.title}, ${E.me} to ${E.foe}</p><h1>${won ? { watchers: 'Inside', reyes: 'He is coming', yard: 'Across', hollis: 'You win' }[E.id] : { watchers: 'The alarm goes up', reyes: 'Not convinced', yard: 'Hurt, but across', hollis: 'Captured' }[E.id]}</h1><p class="lead">${text}</p>${facts.map((f) => `<p class="fact">${f}</p>`).join('')}<button class="go" data-to="${to}">${to === 'prize' ? 'Take one of her gifts' : to === 'end' ? 'What happened' : `Next: ${nextOne.title}`}</button></section>`;
}

/* ---------- after the night ---------- */
const prize = () => { back('hollis-breath'); return `<h2>Hollis carried five copies. Keep one.</h2><p class="hint">The people they were copied from are still out there.</p><div class="hand" style="--n:5">${ENCOUNTERS[3].pool.map((f) => card(f, { act: 'prize', on: N.prize === f, line: { hear: GIFTS.ear.use, hskin: GIFTS.skin.use, hquick: GIFTS.quick.use, hush: 'The trick on their card does nothing, now and next exchange.', breath: 'Once they have two points, it beats anything.' }[f] })).join('')}</div>`; };
function holder() { back('reyes-coming', false); return `<section class="lendto"><p class="kick">Daniel Reyes, safe</p><h1>Ten Ahead</h1><p class="lead">He lends it, and keeps it. Whoever holds it sees what is about to happen, and once an encounter changes what she does. Who gets it?</p><div class="three spies">${Object.entries(SPIES).map(([id, s]) => `<button data-holder="${id}"><img src="${art(`${id}-act`)}" alt=""><b>${s.name}</b><small>${{ sayo: 'An ambusher nobody can surprise', mikage: 'A patient shot who knows when', akane: 'A heavy blade that lands' }[id]}</small></button>`).join('')}</div></section>`; }
function debrief() {
  back(N.over === 'home' ? `${N.spy}-who` : 'hollis-hush'); const r = report(N);
  return `<section class="end"><p class="kick">${N.over === 'home' ? 'Home before light' : 'The night ends on the pier'}</p><h1>${N.over === 'home' ? (N.convinced ? 'Reyes is safe' : 'Reyes is home, for now') : `${SPIES[N.spy].name} is captured`}</h1>${N.over === 'home' ? `<p class="lead">${[N.prize && `You keep ${FOES[N.prize].name}.`, N.holder ? `${SPIES[N.holder].name} holds Ten Ahead.` : !N.convinced && 'He was never convinced, so he keeps his gift to himself.'].filter(Boolean).join(' ')}</p>` : ''}
  <h3>What preparing changed</h3><div class="learn">${r.preps.map((p) => `<article><h4>${PREPS[p.id].name}</h4><p>${p.text}</p></article>`).join('')}</div>
  <h3>${r.lost.length ? `Exchanges you lost (${r.lost.length})` : 'You did not lose an exchange'}</h3><ul class="lost">${r.lost.map((l) => `<li><i>${l.where}</i><b>${l.what}</b><span>${l.line}</span><small>${l.why}</small></li>`).join('')}</ul>
  <button class="go" data-to="again">Play another night</button></section>`;
}

/* ---------- clicks ---------- */
function to(p) {
  look = null; sel = null; others = [];
  if (p === 'brief') { if (!swapping) plan.seed = freshSeed(); N = R.newNight({ ...plan, shows }); swapping = false; page = 'brief'; }
  else if (p === 'swap') { swapping = true; page = 'lend'; }
  else if (p === 'night') { N = R.newNight({ ...plan, shows }); R.startEncounter(N); last = null; page = 'play'; audio.play('door'); }
  else if (p === 'next') { R.startEncounter(N); last = null; page = 'play'; }
  else if (p === 'again') { N = null; plan.lent = []; plan.preps = []; plan.spy = null; page = 'who'; }
  else page = p;
  draw();
}
stage.addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b || b.disabled || busy) return; const d = b.dataset, tog = (l, id, max) => (l.includes(id) ? l.filter((x) => x !== id) : l.length < max ? [...l, id] : l);
  if (d.to) { audio.play('tick'); return to(d.to); }
  if (d.spy) { plan.spy = d.spy; audio.play('card'); return to('lend'); }
  if (d.lend) { plan.lent = tog(plan.lent, d.lend, 4); audio.play('tick'); const y = stage.scrollTop, w = scrollY; draw(); stage.scrollTop = y; scrollTo(0, w); return; }
  if (d.prep) { plan.preps = tog(plan.preps, d.prep, 2); audio.play('tick'); return draw(); }
  if (d.foe) { look = look === d.foe ? null : d.foe; audio.play('tick'); return draw(); }
  if (d.pick) { audio.play('tick'); const need = sel ? R.showsNeeded(N, sel) : 0; if (sel && need && d.pick !== sel && others.length < need) others = [...others, d.pick]; else if (sel === d.pick) { if (others.length >= need) return playCard(); } else { sel = d.pick; others = []; } return draw(); }
  if ('play' in d) return playCard();
  if ('stand' in d) { const had = N.E.x.tries.length - 1; const x = R.ahead(N, null); busy = true; sel = null; showNew(x, had).then(() => { busy = false; go(); }); return; }
  if (d.name) { R.nameNature(N, d.name); audio.play('tick'); return draw(); }
  if (d.prize) { N.prize = d.prize; audio.play('sight'); return to(N.convinced ? 'holder' : 'end'); }
  if (d.holder) { N.holder = d.holder; audio.play('sight'); return to('end'); }
  if ('sound' in d) { audio.toggle(); return draw(); }
});
addEventListener('keydown', (e) => { if (page !== 'play' || busy) return; const i = +e.key - 1; const c = stage.querySelectorAll('.hand .card')[i]; if (c) c.click(); else if (e.key === 'Enter' && document.activeElement?.tagName !== 'BUTTON') playCard(); });
draw(); warm(art);
window.__registry = { get N() { return N; }, get page() { return page; }, get busy() { return busy; }, forecast, R, charm };
