// Round 4 of the Strike test (version F): one long song, and the fight skips around inside it on bar lines.
// Choosing a combo skips to the two-bar build of a drop not heard yet; the finisher opens that drop; the drop plays on until the
// player acts. A miss steps back to the drop before. The song's last drop is kept for the winning blow. Nothing is stacked on it.
import BLOCKS from './song.json';
export function createLongSong(D, A, now) {
  const F = D.flow2.F, DROPS = [1, 2, 3, 4], LAST = 5, bar = A.bar;
  let energy = 0, path = [], heard = [], next = 1, high = false; // path = the drops climbed so far; a miss takes the last one off
  const beatT = (c, b) => A.toAudio(c.t0 + b * D.beatMs);
  const jump = (name, at, gain, o) => A.jump(BLOCKS[name], at, { gain, name, ...o });
  const sfx = (name, when, gain, o) => A.play(name, { when, gain, group: 'combo', vary: false, ...o });
  function reset() { energy = 0; path = []; heard = []; next = 1; high = false; }
  function open() { A.mix({ f_song: 1, high: 20 }, 0, 0.004); jump('wait', A.now() + 0.05, F.gain[0]); }
  // the whole build is always heard: it starts on the next bar line, and the last press lands where it ends
  function plan(def, t) { const at = A.nextBar(A.toAudio(t) + 0.06), T = A.toHeard(at); return { t0: T, end: T + F.buildBars * bar * 1000 }; }
  const fresh = () => DROPS.find((n) => !heard.includes(n)) ?? DROPS.filter((n) => n !== heard.at(-1)).sort((a, b) => heard.lastIndexOf(a) - heard.lastIndexOf(b))[0]; // never the same drop twice until all four are heard
  function start(c, wins) {
    next = wins ? LAST : fresh(); c.drop = next; const at = beatT(c, 0), room = Math.min(0.8, at - A.now() - 0.01);
    if (room > 0.15) sfx('f_swell', at - room, F.swell, { from: 0.8 - room, tag: 'swell' }); // a sweep into the skip
    sfx('crash', at, F.crash, { tag: 'swell' }); jump(`b${next}`, at, wins ? F.win : F.gain[Math.min(energy + 1, F.gain.length - 1)], { tail: F.tail });
  }
  function hit(c, k, v, t, wins) {
    const n = c.def.beats.length, at = beatT(c, c.def.beats[k]), late = at < A.now() ? 0 : at;
    A.play('e_zap' + (1 + Math.min(2, Math.floor((3 * k) / n))), { gain: F.zap, vary: false }); if (k < n - 1) return;
    energy = Math.min(F.gain.length - 1, energy + 1); high = true;
    if (wins) next = LAST; path.push(next); heard.push(next); jump(`d${next}`, at, wins ? F.win : F.gain[energy]);
    A.play('e_boom', { when: late, gain: 0.9, vary: false }); A.play('crash', { when: late, gain: 0.45 });
  }
  function fail(wins) {
    const line = A.nextBar(A.now() + 0.03), begun = line - bar;
    if (wins) { high = true; heard.push(LAST); jump(`d${LAST}`, A.now() - begun < 0.3 ? begun : line, F.win); /* a missed finisher is only known just after its beat: join the bar that has begun, or there is a hole */ return; } // the presses before the miss already won
    energy = Math.max(0, energy - 1); path.pop(); high = path.length > 0; A.duck(D.flow2.missDip, 0);
    // back to the groove from before, on the same beat of the bar, so the pulse never breaks; a drop picks up from its second half
    const here = A.nextBar(A.now()) - bar, from = A.now() - here, back = path.at(-1), m = back ? { ...BLOCKS[`d${back}`] } : BLOCKS.wait, half = back ? 4 * bar : 0;
    A.jump(m, here - half, { gain: F.gain[energy] * F.afterMiss, from: half + from, tail: 0.03, name: back ? `d${back}` : 'wait' });
  }
  const finale = (win) => { if (!win) { high = false; A.mix(F.low, 0, 0.3); } };
  return { get energy() { return energy; }, get steps() { return F.gain.length - 1; }, get power() { return F.rules.power[energy]; }, get heard() { return [...heard]; }, who: 0, band: false, arrangement: 'long', get high() { return high; }, reset, open, plan, start, hit, fail, finale, tick() {} };
}
