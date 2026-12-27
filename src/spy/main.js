// The one-week spy game: title, briefing, the week, the four moments, the debrief. Rules live in week.js and the four minigames' own files.
import { WEEK, LOCKS, SNEAK, TALK, ESCAPE, WINDOW } from './data.js'; import { BRIEF, MOMENT, LOCK, CALLS, VISIT, FAVOUR, LETTER, VERDICT, CABLE, WHY, WAY, did, without } from './words.js'; import * as T from './words.js';
import * as W from './week.js'; import { $, h, back, show, leave, button, press, sleep, load, pic, tell } from './ui.js'; import { audio } from './audio.js';
import * as sneak from './sneak.js'; import * as esc from './escape.js'; import { playSneak, playTalk } from './players.js';
import * as vSneak from './view-sneak.js'; import * as vTalk from './view-talk.js'; import * as vWindow from './view-window.js'; import * as vEscape from './view-escape.js';
const q = new URLSearchParams(location.search), seed0 = +q.get('seed') || Math.floor(Math.random() * 1e9); let w = W.newWeek(seed0), S = null, live = 0;
const game = window.__spy = { ready: false, get w() { return w; }, get S() { return S; }, get screen() { return document.body.dataset.busy ? 'busy' : document.body.dataset.screen; }, W, sneak, esc, times: [] };
const roman = ['', 'I', 'II', 'III'], left = (n) => `${n} slot${n === 1 ? '' : 's'}`;

// The bar along the top: the days, exposure, sound
let exposureShown = null;
function top(week = true) {
  const t = $('#top'); t.hidden = false; const d = exposureShown === null ? 0 : w.exposure - exposureShown; exposureShown = w.exposure;
  t.replaceChildren(week ? h('ol.days', { ariaLabel: 'The week' }, WEEK.names.map((n, i) => { const m = WEEK.moment[i + 1]; return h(`li${i + 1 === w.day ? '.now' : i + 1 < w.day ? '.past' : ''}${m ? '.night' : ''}`, {}, h('b', {}, n.slice(0, 3)), h('span', {}, m ? (m === 'window' ? 'The operation' : MOMENT[m].name) : ''), h('i', {}, Array.from({ length: WEEK.slots[i] }, (_, k) => h(`u${i + 1 < w.day || (i + 1 === w.day && k < w.slot) ? '.used' : ''}`)))); })) : h('p.bench', {}, 'Trying one minigame'),
    h('div.exp', { title: 'Every mistake raises it, and the next moment inherits it' }, h('small', {}, 'Exposure'), h('div', {}, h('i', { style: `width:${w.exposure}%` })), h('b', {}, String(w.exposure)), d ? h(`em${d > 0 ? '.up' : '.down'}`, {}, `${d > 0 ? '+' : '−'}${Math.abs(d)}`) : null),
    h('button.snd', { type: 'button', ariaPressed: String(audio.on), title: 'Sound', onclick: (e) => { audio.mute(audio.on); e.currentTarget.ariaPressed = String(audio.on); e.currentTarget.textContent = audio.on ? 'Sound on' : 'Sound off'; } }, audio.on ? 'Sound on' : 'Sound off'));
}
// A picture, a few lines, and buttons. Resolves with the number of the button.
async function scene({ pic: p, at, head = null, lines = [], cls = '', after = [], choices }) { await back(p, { at }); const ps = choices.map(([label, note, c]) => press(label, { note, cls: c ?? 'go' })); show('scene', h(`div.words${cls ? '.' + cls : ''}`, {}, head && h('h2', {}, head), lines.map((l) => h('p', {}, l)), after, h('div.row', {}, ps.map(([b]) => b)))); tell(lines.join(' ')); return leave(await Promise.race(ps.map(([, x], i) => x.then(() => i)))); }
const effect = (...l) => h('ul.effect', {}, l.filter(Boolean).map((x) => h('li', {}, x)));

async function title() {
  $('#top').hidden = true; exposureShown = null; audio.bed(null); back('hotel', { at: '50% 60%' }); const [a, pa] = press('Begin the week', { cls: 'go', id: 'begin' }), [b, pb] = press('Try one minigame', { cls: 'quiet', id: 'bench' });
  show('title', h('h1', {}, 'The Aurelia', h('br'), 'Sale'), h('p', {}, 'One spy. One week. One night that has to go quietly.'), h('div.row', {}, a, b), h('p.soft', {}, 'About twenty minutes. Best with sound.')); game.ready = true;
  const i = await Promise.race([pa.then(() => 0), pb.then(() => 1)]); leave(); audio.ready(['tick', 'open', 'page', 'day', 'step', 'seen', 'copy', 'glass', 'phone', 'door']); if (i) return bench(); w = W.newWeek(q.has('seed') ? seed0 : Math.floor(Math.random() * 1e9)); audio.bed('hotel'); for (const [k, x] of BRIEF.entries()) await scene({ ...x, at: k === 0 ? '50% 60%' : k === 2 ? '50% 10%' : '75% 20%', choices: [[k === 2 ? 'Check in' : 'Next', null]] }); return week();
}
async function dayCard() { audio.play('day'); $('#top').hidden = true; await back('hotel', { at: '50% 60%', dim: .5 }); const m = WEEK.moment[w.day]; show('day', h('p', {}, `Day ${w.day} of 7`), h('h1', {}, WEEK.names[w.day - 1]), h('p', {}, m === 'window' ? 'The operation. Tonight.' : m ? `Tonight: ${MOMENT[m].name.toLowerCase()}.` : w.day === 1 ? 'Getting in is tomorrow night.' : w.day === 6 ? 'The last day to prepare.' : 'Two slots. Nothing fixed tonight.')); await sleep(q.has('test') ? 300 : 1700); leave(); }

async function week() {
  for (;;) {
    await dayCard(); const ask = W.asks(w);
    if (ask === 'favour') await request(FAVOUR, 'Marguerite asks a favour', w.marg ? 'Marguerite trusts you more' : 'Marguerite trusts you', 'She closes a little, and exposure rises');
    if (ask === 'letter') await request(LETTER, 'Mikage asks something of you', 'The bond grows by two', 'The bond falls by two');
    while (W.left(w) > 0) await hub();
    const m = W.moment(w);
    if (m === 'window') { await moment('window'); await moment('escape'); return debrief(); }
    if (m) await moment(m); W.nextDay(w);
  }
}
async function request(R, head, y, n) { top(); const yes = !(await scene({ pic: R.pic, at: R.pic.startsWith('m-') ? '60% 10%' : '75% 20%', head, lines: R.lines, choices: [[R.yes[0], `Costs one of today’s two slots. ${y}.`], [R.no[0], `${n}.`, 'quiet']] })), was = { marg: w.marg, exp: w.exposure, st: W.steady(w) }; W.answer(w, yes); top(); await scene({ pic: R.pic, at: R.pic.startsWith('m-') ? '60% 10%' : '75% 20%', lines: [yes ? R.yes[1] : R.no[1]], after: [effect(R === FAVOUR && yes && `Marguerite: level ${w.marg}. ${VISIT[w.marg].gives}`, R === FAVOUR && !yes && w.exposure > was.exp && `Exposure +${w.exposure - was.exp}`, R === LETTER && `Bond ${yes ? '+2' : '−2'}. Steady ${roman[W.steady(w)]}${W.steady(w) > was.st ? ', up from ' + roman[was.st] : W.steady(w) < was.st ? ', down from ' + roman[was.st] : ''}.`)], choices: [['Go on', null]] }); if (w.free) await freeLock(); }

// One slot: the assignment page, and the two people
async function hub(free = false) {
  top(); await back(w.day % 2 ? 'm-hotel-corridor' : 'm-waiting-forward', { at: '30% 10%', dim: .62 }); const tip = w.marg ? W.advice(w) : null, n = W.left(w), next = w.day <= 2 ? 'sneak' : w.day <= 4 ? 'talk' : 'window'; let ok; const choice = new Promise((r) => { ok = r; });
  const lock = (l) => { const L = LOCK[l.id], on = w.locks[l.id], late = !on && w.day > l.until, b = h(`button.lock${on ? '.on' : late ? '.late' : ''}${tip === l.id ? '.tip' : ''}`, { type: 'button', disabled: !W.can(w, l.id), onclick: () => ok(l.id) }, h('img', { src: `spy/lock/${l.id}.webp`, alt: '' }), h('span', {}, h('b', {}, L.name), h('em', {}, L.does.replace(/^[^:]+: /, '').replace(/^./, (c) => c.toUpperCase())), h('small', {}, on ? 'Open' : late ? 'Too late' : free ? 'Open it, free' : tip === l.id ? 'Marguerite: “This one.” · 1 slot' : '1 slot'))); b.dataset.lock = l.id; return b; };
  const sheet = h('section.sheet', {}, Object.entries(MOMENT).map(([id, m]) => h(`div.col${id === next || (next === 'window' && id === 'escape') ? '.next' : ''}${w[id] ? '.done' : ''}`, {}, h('h3', {}, m.name, h('small', {}, w[id] ? 'done' : WEEK.moment[w.day] === id ? 'Tonight' : m.day)), LOCKS.filter((l) => l.of === id).map(lock))));
  const st = W.steady(w), nextSt = [0, 3, 6][st], person = (id, img, at, name, rank, text, can, label, note) => { const b = button(label, () => ok(id), { note, disabled: !can, cls: 'who' }); b.dataset.act = id; return h('div.person', {}, h('img', { src: pic(img), alt: '', style: `object-position:${at}` }), h('div', {}, h('h3', {}, name, h('small', {}, rank)), h('p', {}, text), b)); };
  const people = h('section.people', {}, person('call', 'm-aiming-close', '68% 20%', 'Mikage', `Steady ${roman[st]}`, st < 3 ? `Timed moments slow down for her. ${nextSt - w.bond} more bond to Steady ${roman[st + 1]}.` : 'Timed moments slow down for her as far as they can.', W.canCall(w), 'Call Mikage', w.today.call ? 'You called today' : 'Bond · 1 slot'), person('visit', 'marg-desk', '72% 10%', 'Marguerite', `Level ${w.marg} of 3`, w.marg < 3 ? `Next: ${VISIT[w.marg + 1].gives.replace(/^./, (c) => c.toLowerCase())}` : 'She has done what she can.', W.canVisit(w), 'See Marguerite', w.today.visit ? 'You saw her today' : w.marg >= 3 ? 'Nothing more this week' : 'Trust · 1 slot'));
  show('hub', h('div.head', {}, h('h2', {}, free ? 'Marguerite opens one for you' : 'The assignment'), h('p', {}, free ? 'Choose any lock you still need.' : [h('b', {}, `${left(n)} left today`), w.day === 1 ? '. Ten in the whole week, and more worth doing than ten.' : '.'])), sheet, free ? null : people, free ? null : h('div.row.end', {}, button('Let this slot go', () => ok('skip'), { cls: 'quiet', id: 'skip' })));
  const c = leave(await choice); if (free) { W.openFree(w, c); await opened(c, true); return; }
  if (c === 'skip') { w.slot++; w.spent.push({ day: w.day, what: 'skip' }); return; }
  if (c === 'call') return call(); if (c === 'visit') return visit(); W.open(w, c); await opened(c);
}
async function freeLock() { if (LOCKS.some((l) => W.can(w, l.id))) await hub(true); }
async function opened(id, free) { audio.play('open'); top(); const L = LOCK[id]; await back('m-hotel-corridor', { at: '50% 10%', dim: .7 }); const [b, p] = press('Go on', { cls: 'go' }); show('opened', h('img', { src: `spy/lock/${id}.webp`, alt: '' }), h('div', {}, h('small', {}, free ? 'Marguerite opened it' : 'Opened'), h('h2', {}, L.name), h('div.cable', {}, L.got.map((l) => h('p', {}, l))), h('p.does', {}, L.does), b)); tell(`${L.name}. ${L.does}`); await p; leave(); }
async function call() { audio.play('phone'); const c = CALLS[w.calls % CALLS.length], st = W.steady(w), at = '50% 10%'; const near = !(await scene({ pic: c.pic, at, head: 'Mikage', lines: c.lines, choices: [[c.near[0], 'Bond +2'], [c.work[0], 'Bond +1, exposure −8']] })); W.call(w, near); top(); const s2 = W.steady(w); await scene({ pic: c.pic, at, lines: [(near ? c.near : c.work)[1]], after: [effect(s2 > st ? `Steady grows to ${roman[s2]}: the last instant slows more.` : `Bond ${near ? '+2' : '+1'}. Steady ${roman[s2]}.`)], choices: [['Hang up', null]] }); }
async function visit() { const l = W.visit(w), V = VISIT[l]; top(); await scene({ pic: V.pic, head: 'Marguerite', lines: V.lines, after: [effect(V.gives, l === 1 && W.advice(w) ? `Tonight she says: ${LOCK[W.advice(w)].name.toLowerCase()}.` : null)], choices: [['Go on', null]] }); if (w.free) await freeLock(); }

// One screen of rules before each minigame: what to do, how it goes wrong, and what the week brought along
const RULES = {
  sneak: ['Move one step at a time, or wait. Each time you do, every guard takes a step.', 'Stay out of the amber. A trolley, a cabinet or a door hides you.', `Reach the monitors, wait there ${SNEAK.copy} turns, and leave by the guest lift.`, `${SNEAK.moves} moves. Seen ${SNEAK.strikes} times, or out of moves, and security walks her out.`],
  talk: ['Four exchanges. In each, three things to say: two pull at something she cares about, one misses.', 'She cares about her pride, her fear and her money. Pull the same one twice running and she notices.', 'Trust gets you the time, then the room, then a door left open on Sunday.', 'Too much suspicion and she leaves, and warns him.'],
  window: ['Choose where, then which minute.', 'Then one press, once. A ring closes on a mark: press when they meet.', 'The bright band is clean. The faint band is loud. Outside it, he lives.', 'A better minute makes the band wider.'],
  escape: ['Your lead is in seconds. At zero they have her.', `Five places. At each, choose a way within ${ESCAPE.choose} seconds. Every way costs time.`, `If somebody is there, it costs ${ESCAPE.loss} more.`, 'Halfway, headlights: cross while it is dark.'],
};
function brought(id) {
  const L = (l) => [!!w.locks[l], w.locks[l] ? LOCK[l].does.replace(/^[^:]+: /, '').replace(/^./, (c) => c.toUpperCase()) : without[l]], out = LOCKS.filter((l) => l.of === id).map((l) => L(l.id)), st = W.steady(w);
  if (id === 'window') out.push([st > 1, `Steady ${roman[st]}: the ring slows ${['', 'a little', 'to half its speed', 'to a crawl'][st]} at the end.`], w.sneak?.seen ? [false, 'She was seen on Tuesday: a second bodyguard, and a narrower band.'] : [true, 'Nobody saw her on Tuesday: only the one bodyguard.'], ...(w.talk ? [w.talk.door ? [true, 'Lena left a door unlatched: the suite is open.'] : w.talk.warned ? [false, 'Lena warned him: the terrace is gone.'] : [w.talk.time, w.talk.time ? 'Lena gave you the hour.' : 'Lena gave you nothing about the hour.']] : []));
  if (id === 'escape') out.push([st > 1, `Steady ${roman[st]}: your last three seconds at each junction run slower.`]); return out;
}
async function rules(id) {
  await back({ sneak: 'way-service', talk: 'bar', window: 'verrek', escape: 'way-floor' }[id], { at: id === 'window' ? '75% 20%' : '50% 50%', dim: .45 }); const [b, p] = press({ sneak: 'Go down', talk: 'Sit down', window: 'Begin', escape: 'Begin' }[id], { cls: 'go', id: 'start' }), pad = h('div.pad', {}), k = h('div.row', {}, b);
  if (id === 'window') k.append(button('Practise the press', async (e) => { const t = e.currentTarget; t.disabled = true; pad.classList.add('on'); await vWindow.ring(pad, .042, W.steady(w), { practice: true }); pad.classList.remove('on'); t.disabled = false; }, { cls: 'quiet', id: 'practise' }));
  show('rules', h('div.card', {}, h('small', {}, MOMENT[id].day), h('h2', {}, MOMENT[id].name), h('ol', {}, RULES[id].map((r) => h('li', {}, r))), h('h3', {}, 'What the week brought'), h('ul.brought', {}, brought(id).map(([y, t]) => h(`li${y ? '.yes' : '.no'}`, {}, t))), k), pad); await p; leave();
}
async function moment(id) {
  if (w.day === 7) { const el = $('#top'); el.hidden = false; } top(!game.bench); if (id !== 'escape') await rules(id); else if (!game.escapeRules) { await rules(id); }
  const t0 = performance.now(); S = W.start[id](w); audio.bed({ sneak: 'hotel', talk: 'bar-bed', window: 'hotel', escape: 'hotel' }[id]);
  if (id === 'sneak') { await back('way-service', { at: '50% 50%', dim: .82 }); await vSneak.play(S, show('sneak')); }
  if (id === 'talk') await vTalk.play(S, show('talk'));
  if (id === 'window') await vWindow.play(S, show('window'), { level: W.steady(w), marg: w.marg });
  if (id === 'escape') await vEscape.play(S, show('escape'), { level: W.steady(w) });
  leave(); game.times.push([id, Math.round((performance.now() - t0) / 1000)]); const was = w.exposure; W.finish[id](w, S); if (id !== 'window') { audio.bed('hotel'); top(!game.bench); await after(id, w.exposure - was); }
}
async function after(id, d) {
  const e = d ? `Exposure ${d > 0 ? '+' : '−'}${Math.abs(d)}.` : 'Exposure has not moved.';
  if (id === 'sneak') { const r = w.sneak; await scene({ pic: r.ok ? 'm-hotel-corridor' : 'way-service', at: '50% 10%', head: r.ok ? (r.seen ? 'Out, but noticed' : 'Out, unseen') : r.how === 'late' ? 'Missed upstairs' : 'Walked out', lines: [r.ok ? 'The camera schedule is copied. Verrek’s floor is open to her for the rest of the week.' : r.how === 'late' ? 'The desk rang her room and nobody answered. She talks her way back up without the schedule.' : 'A polite hand on her elbow. She plays lost, and pays for it with attention.'], after: [effect(r.seen ? 'Verrek hears about it. On Sunday there will be a second bodyguard.' : 'Nobody will remember her on Sunday.', !r.ok && 'No camera schedule: on Sunday the cameras on his floor will see her.', e)], choices: [['Go on', null]] }); }
  if (id === 'talk') { const r = w.talk, G = T.TALK; await scene({ pic: r.how === 'left' ? 'lena-leaving' : r.how === 'early' ? 'lena-tempted' : r.door ? 'lena-pleased' : 'lena', at: '78% 20%', head: r.warned ? 'She is gone' : r.door ? 'She is yours' : r.room ? 'You have what you came for' : r.time ? 'Half of it' : 'Nothing', lines: [G.ends[r.how]], after: [effect(r.time && G.gives.time, r.room && G.gives.room, r.door && G.gives.door, r.warned && 'On Sunday he stays off the terrace, and hurries.', !r.warned && !r.room && 'You don’t know which room the file is in. On Sunday she will have to search.', e)], choices: [['Go on', null]] }); }
}
async function debrief() {
  audio.bed(null); const v = W.verdict(w), [head, line] = VERDICT[v], ok = LOCKS.filter((l) => w.locks[l.id]), no = LOCKS.filter((l) => !w.locks[l.id]); $('#top').hidden = true; await back({ taken: 'm-car-park', wounded: 'way-exit' }[v] ?? (w.burned ? 'marg-burned' : 'way-exit'), { at: '60% 30%', dim: .5 });
  const [b, p] = press('One last cable', { cls: 'go', id: 'cable' }), item = (l, t) => h('li', {}, h('img', { src: `spy/lock/${l.id}.webp`, alt: '' }), h('div', {}, h('b', {}, LOCK[l.id].name), h('p', {}, t)));
  show('debrief', h('div.sum', {}, h('small', {}, 'Debrief'), h('h1', {}, head), h('p', {}, line), h('dl', {}, h('dt', {}, 'The shot'), h('dd', {}, `${WAY[w.window.way].name}, ${w.window.minute.t}. ${{ clean: 'Clean', close: 'Loud', miss: 'Missed' }[w.window.grade]}.`), h('dt', {}, 'Getting out'), h('dd', {}, w.escape.ok ? `${Math.round(w.escape.gap)} seconds ahead at the street` : 'Caught before the street'), h('dt', {}, 'Exposure'), h('dd', {}, `Ended at ${w.exposure}`)), h('ul.trace', {}, w.trace.map(([k, n]) => h(`li${n > 0 ? '.up' : '.down'}`, {}, h('span', {}, WHY[k]), h('b', {}, `${n > 0 ? '+' : '−'}${Math.abs(n)}`))))),
    h('div.locks', {}, h('h3', {}, ok.length ? 'What you opened, and what it changed' : 'You opened nothing'), h('ul.did', {}, ok.map((l) => item(l, did(l.id, w)))), no.length ? h('h3', {}, 'What you went without') : null, h('ul.did.not', {}, no.map((l) => item(l, without[l.id])))),
    h('div.folk', {}, h('div', {}, h('h3', {}, 'Mikage'), h('p', {}, !w.escape.ok ? 'She is in a room without a window, saying nothing. She asked for one thing: that you be told it wasn’t your fault.' : W.steady(w) === 3 ? 'She calls before you do. “I’m out. I’m all right. …I wanted you to know first.”' : W.steady(w) === 2 ? 'She calls when she is across the border. “It’s done. Thank you for staying on the line.”' : 'A message, four words: “Out. Going dark. Later.”'), w.letter !== null && h('p.soft', {}, w.letter ? 'Her sister wrote back.' : 'The letter was still in her coat.')), h('div', {}, h('h3', {}, 'Marguerite'), h('p', {}, w.burned ? (w.marg >= 2 ? 'Arrested at five in the morning. She looked at the key for a long time, and gave them no name. The hotels are closed to you.' : 'Arrested at five in the morning. She gave them your description within the hour. The hotels are closed to you.') : w.marg >= 2 ? 'Still at the night desk. “Quiet weekend,” she wrote in the book. The city’s hotels are open to you.' : 'Still at the night desk. She remembers you, a little.'))), h('div.row', {}, b));
  await p; leave(); $('#top').hidden = true; audio.play('cable'); await back('m-hotel-corridor', { at: '50% 10%', dim: .78 }); const [x, px] = press('Another week', { cls: 'go', id: 'again' }), [y, py] = press('Try one minigame', { cls: 'quiet', id: 'bench' }), line2 = h('p.type'); show('cable', h('small', {}, w.escape.ok ? 'Mikage, 04:12. She has opened the file.' : 'Mikage, by way of a lawyer. She had opened the file.'), line2, h('div.row', {}, x, y)); tell(CABLE);
  if (q.has('test')) line2.textContent = CABLE; else for (let i = 1; i <= CABLE.length && line2.isConnected; i++) { line2.textContent = CABLE.slice(0, i); await sleep(34); }
  return Promise.race([px, py.then(() => 1)]).then((r) => { leave(); exposureShown = null; if (r === 1) return bench(); w = W.newWeek(Math.floor(Math.random() * 1e9)); audio.bed('hotel'); return week(); });
}
// The bench: any one minigame, prepared as you like
const B = { game: 'sneak', locks: {}, steady: 1, seen: false, talk: 'room', shot: 'clean', way: 'corridor', exposure: 25 };
async function bench() {
  $('#top').hidden = true; audio.bed(null); await back('m-waiting-forward', { at: '50% 10%', dim: .72 });
  const id = await new Promise((ok) => {
    const opt = (label, key, list) => h('div.opt', {}, h('h3', {}, label), h('div.seg', {}, list.map(([v, n]) => { const b = h(`button${B[key] === v ? '.on' : ''}`, { type: 'button', ariaPressed: String(B[key] === v), onclick: () => { audio.play('tick'); B[key] = v; draw(); } }, n); b.dataset.set = `${key}:${v}`; return b; })));
    function draw() {
      const own = LOCKS.filter((l) => l.of === B.game), steady = opt('Bond with Mikage', 'steady', [[1, 'Steady I'], [2, 'Steady II'], [3, 'Steady III']]);
      show('bench', h('h2', {}, 'Try one minigame'), h('div.seg.games', {}, Object.entries(MOMENT).map(([k, m]) => { const b = h(`button${B.game === k ? '.on' : ''}`, { type: 'button', ariaPressed: String(B.game === k), onclick: () => { audio.play('page'); B.game = k; draw(); } }, m.name); b.dataset.game = k; return b; })),
        h('h3', {}, 'Its locks'), h('div.pair', {}, own.map((l) => { const b = h(`button.lock${B.locks[l.id] ? '.on' : ''}`, { type: 'button', ariaPressed: String(!!B.locks[l.id]), onclick: () => { audio.play('open'); B.locks[l.id] = !B.locks[l.id]; draw(); } }, h('img', { src: `spy/lock/${l.id}.webp`, alt: '' }), h('span', {}, h('b', {}, LOCK[l.id].name), h('em', {}, LOCK[l.id].does), h('small', {}, B.locks[l.id] ? 'Open. Press to close it' : 'Closed. Press to open it'))); b.dataset.lock = l.id; return b; })),
        B.game === 'window' ? [steady, opt('Tuesday', 'seen', [[false, 'Nobody saw her'], [true, 'She was seen']]), opt('Lena', 'talk', [['warned', 'Warned him'], ['room', 'Gave time and room'], ['door', 'Left a door open']])] : null,
        B.game === 'escape' ? [steady, opt('The shot', 'shot', [['clean', 'Clean'], ['close', 'Loud'], ['miss', 'Missed']]), opt('From', 'way', [['corridor', 'The corridor'], ['terrace', 'The terrace'], ['suite', 'The suite']]), opt('Exposure', 'exposure', [[10, 'Low'], [25, 'Some'], [60, 'High']])] : null,
        h('div.row', {}, button('Play it', () => ok(B.game), { cls: 'go', id: 'play' }), button('Back', () => ok(null), { cls: 'quiet', id: 'home' })));
    } draw();
  });
  leave(); if (!id) return title(); game.bench = true; w = W.newWeek(q.has('seed') ? seed0 : Math.floor(Math.random() * 1e9)); exposureShown = null; for (const l of LOCKS) if (B.locks[l.id]) w.locks[l.id] = 1; w.bond = [0, 1, 3, 6][B.steady]; if (id === 'escape') w.exposure = B.exposure;
  const said = []; w.sneak = id === 'sneak' ? null : { ok: true, seen: B.seen && id === 'window' ? 1 : 0, how: 'out', guards: 3 }; w.talk = id === 'talk' || id === 'sneak' ? null : { how: B.talk === 'warned' ? 'left' : 'done', warned: B.talk === 'warned' && id === 'window', time: B.talk !== 'warned', room: true, door: B.talk === 'door', said }; if (id === 'escape') w.window = { grade: B.shot, way: B.way, minute: { t: WINDOW.ways[B.way].at[1], q: 'best' } };
  await moment(id); game.bench = false; if (id === 'escape') await scene({ pic: w.escape.ok ? 'way-exit' : 'm-car-park', at: '50% 40%', head: w.escape.ok ? 'Out' : 'They have her', lines: [w.escape.ok ? `${Math.round(w.escape.gap)} seconds ahead at the street.` : 'She did not reach the street.'], choices: [['Go on', null]] }); return bench();
}
(async () => { for (;;) await title(); })();
