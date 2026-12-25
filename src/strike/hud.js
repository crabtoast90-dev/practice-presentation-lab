// Version H's interface extras, each behind its switch: tips for a first fight ("guide"), the road to the drop and a bigger energy
// meter ("meter"), and what happened at the end ("result"). It only shows what main.js and the rules decided.
const KEY = 'strike.learned';
export function createHud(D, P, { touch, quiet }) {
  const $ = (id) => document.getElementById(id), add = (parent, id, html = '') => { const e = document.createElement('div'); e.id = id; e.hidden = true; e.innerHTML = html; parent.append(e); return e; };
  const road = add(document.body, 'road', '<span class="cond"></span><div class="rail"><i></i><b></b></div><em class="cond">Drop</em>'), tip = add(document.body, 'tip', '<p></p><button data-skip>Skip tips</button>'), cue = add($('cam'), 'cue'), card = add(document.body, 'card');
  const [label, fill, end] = [road.querySelector('span'), road.querySelector('i'), road.querySelector('em')];
  let learned = quiet; try { learned ||= localStorage.getItem(KEY) === '1'; } catch { /* private window: tips every time */ }
  const guiding = () => P.on('guide') && !learned;
  function learn() { learned = true; try { localStorage.setItem(KEY, '1'); } catch { /* nothing to keep */ } }
  tip.onclick = (e) => { if (e.target.closest('[data-skip]')) { learn(); tip.hidden = cue.hidden = true; } };
  const text = (e, s) => { if (e.textContent !== s) e.textContent = s; }, act = touch ? 'Tap' : 'Space', foe = D.enemy.name;
  let done = 0, big = 0; // combos finished and drops landed in this fight, for the tips
  function start() { done = big = 0; card.hidden = true; }
  // every frame
  function frame(s) { // s: phase, t (ms), combo, energy, need, drop (beats to the next drop, null after the last), square [x, y, size], beat, bigNow
    const K = 'KL'.includes(s.version), L = s.version === 'L', auto = s.version === 'J' || K, playing = ['choose', 'combo', 'deal'].includes(s.phase) && 'HIJKL'.includes(s.version), full = s.energy >= s.need && s.drop !== null;
    // the road to the drop: only there once the energy is full, so its arrival is the message
    const show = playing && P.on('meter') && full && s.drop > 0 && (!auto || s.drop <= 16); road.hidden = !show;
    if (show) { const near = s.drop <= 16; road.classList.toggle('near', near); fill.style.transform = `scaleX(${near ? Math.max(0, 1 - s.drop / 16).toFixed(3) : 0})`; text(label, near ? 'Build' : 'Build coming'); text(end, K ? s.fin || 'Drop' : s.chain ? `Drop x${Math.min(5, s.chain + 1)}` : 'Drop'); road.style.setProperty('--b', Math.exp(-4 * (((s.beat % 1) + 1) % 1)).toFixed(2)); }
    if (!playing || !guiding()) { tip.hidden = cue.hidden = true; return; }
    // tips: one sentence at a time, about the thing you are doing right now
    const c = s.combo, live = s.phase === 'combo' && c && !c.ended; tip.hidden = s.phase === 'choose' && !s.combo && s.t < s.t0 + 450; tip.classList.toggle('low', s.phase === 'combo' && !auto);
    if (K) { const bad = c?.verdicts?.some((v) => v === 'missed' || v === 'early' || v === 'late'); text(tip.firstChild, live ? (c.fires ? `Land this and ${s.fin} goes off!` : c.big ? 'The last press opens the drop. Miss it, and the song goes quiet.' : L ? `${touch ? 'Tap' : 'Press Space'} as each box closes. Boxes close together mean quick blows.` : `${touch ? 'Tap' : 'Press Space'} as each diamond reaches the mark.`)
      : s.heard ? 'Listen: this is the rhythm of your next combo.' : !c && !done ? L ? 'Watch her wind up: every blow lands exactly when you should press.' : 'Watch the lane. The gaps between diamonds are the gaps between presses.' : bad ? 'Missed: no energy. Nothing else is lost.' : s.fin ? `Your next combo sets off ${s.fin}!` : 'Finished combos fill your energy. A drop fills three pieces at once.'); }
    else if (auto) { const bad = c?.verdicts?.some((v) => v === 'missed' || v === 'early' || v === 'late'); text(tip.firstChild, live ? (c.big ? 'Hit every square. The last one lands on the drop!' : `${touch ? 'Tap' : 'Press Space'} as the big square closes on the small one.`) : !c ? 'The game picks each move. Its rhythm shows below before it starts.' : bad ? (c.big ? 'Missed the drop: your streak starts again.' : `Missed: you lose a step of power, and ${foe} hits harder.`) : c.big ? 'That was the drop. Land the next one too for a special move!' : 'Combo finished: a step more power for every hit.'); }
    else    text(tip.firstChild, s.phase === 'choose' ? (full ? (s.bigNow ? 'Energy is full. Pick a move and ride the build to the drop!' : 'Energy is full. The build is coming: one more move, then the big one.') : done || s.t > s.t0 + 30000 ? 'Finish a whole combo: each one fills a piece of your energy.' : `Pick a move. Then ${touch ? 'tap' : 'press Space'} each time the big square closes on the small one.`)
      : live ? (c.big ? 'Hit every square. The last one lands on the drop!' : `${touch ? 'Tap' : 'Press Space'} as the big square closes on the small one.`) : c?.verdicts?.some((v) => v === 'missed' || v === 'early' || v === 'late') ? (c.big ? 'Missed the drop: you lose a piece of energy, and the build comes round again.' : `Missed: the combo ends there and gives no energy. ${foe} attacks.`) : c?.big ? `That was the drop. One of ${foe}'s health bars is gone!` : `Combo finished: energy up. Now ${foe} attacks.`);
    // the key's name by the square, for the first two combos and the first big one. It swells as the square closes and turns gold on the beat, so you see
    // the moment coming; a word that only popped up on the beat would teach you to press late
    const teach = live && !K && (done < 2 || (c.big && !big)), left = teach ? c.times[c.k] - s.t : 1e9, near = Math.max(0, 1 - Math.max(0, left) / 500); cue.hidden = left > (c?.k ? 280 : 500); // under the square, where the grade then lands; later presses wait for the last grade to clear
    if (!cue.hidden) { text(cue, act); cue.className = `cond${left <= D.press.halfWindowMs ? ' now' : ''}`; cue.style.left = s.square[0] + 'px'; cue.style.top = s.square[1] + s.square[2] * 0.5 + 150 + 'px'; cue.style.opacity = (0.35 + 0.65 * near).toFixed(2); cue.style.transform = `translate(-50%,-50%) scale(${(0.55 + 0.45 * near * near).toFixed(3)})`; }
  }
  const finished = (c, complete) => { if (complete) { done++; if (c.big) big++; } };
  // the end of a fight, in four plain numbers
  function result(kind, combos, parts, streaks, fired) { // streaks = version I: the card counts drops tried and drops in a row
    learn(); if (!P.on('result')) return; const hits = combos.flatMap((c) => c.verdicts), good = combos.filter((c) => c.complete), perfect = hits.filter((v) => v === 'perfect').length, landed = hits.filter((v) => v === 'perfect' || v === 'good').length;
    let run = 0, best = 0; for (const c of combos) { run = c.complete ? run + 1 : 0; best = Math.max(best, run); }
    const bigs = combos.filter((c) => c.big); if (streaks) { run = best = 0; for (const c of bigs) { run = c.complete ? run + 1 : 0; best = Math.max(best, run); } }
    const cell = (n, of, l) => `<div><b class="cond">${n}<small>${of}</small></b><span>${l}</span></div>`;
    card.innerHTML = cell(good.length, ` / ${combos.length}`, 'combos finished') + cell(landed ? Math.floor((100 * perfect) / hits.length) : 0, '%', 'of presses perfect') + cell(good.filter((c) => c.big).length, ` / ${streaks || fired !== undefined ? bigs.length : parts}`, 'drops landed') + (fired !== undefined ? cell(fired, ' / 4', 'finishers') : cell(best, '', streaks ? 'drops in a row' : 'longest streak')); card.hidden = false;
  }
  const relearn = () => { learned = false; };
  return { relearn, frame, start, finished, result, get guiding() { return guiding(); } };
}
