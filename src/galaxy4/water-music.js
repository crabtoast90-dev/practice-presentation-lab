// The page where Kelly hears four pieces for the Water reveal (2026-12-26). The parts are joined on the same bars as in a reveal (plan() in reveal.js); the pieces come from tools/galaxy4/music.py.
const BAR = 2.4, LIST = [
  ['A', 'In the game today', 'Bright and flowing: a harp runs the whole way, with high strings over it.', 'g4/water', true],
  ['B', 'The deep', 'Far down. A slow heartbeat, a low choir and single drops falling into a large dark room. The nearest to the Shadow music.', 'g4-water/deep'],
  ['C', 'The tide', 'Broad strings that rise and break like waves, one wave to a bar.', 'g4-water/tide'],
  ['D', 'Storm at sea', 'Bad weather on open water: low strings that never stop, drums and brass.', 'g4-water/storm'],
];
// [part, when it starts in bars, when it is cut off in bars or null]
const WAYS = { common: [['a', 0, 3], ['e1', 3, null]], legendary: [['a', 0, null], ['b', 5, null], ['c', 8, null], ['e3', 11, null]] };
const $ = (s, e = document) => e.querySelector(s); let ctx = null, on = null; const files = {};
$('#list').innerHTML = LIST.map(([k, name, told, , now], i) => `<article data-i="${i}" class="${now ? 'now' : ''}"><h2>${k}. ${name}</h2><p>${told}</p><div class="row"><button data-way="common">▶ A common world</button><button data-way="legendary">▶ A legendary world</button></div><div class="bar"><i></i></div></article>`).join('');
const load = (n) => (files[n] ??= fetch(`./planets/sound/${n}.mp3`).then((r) => { if (!r.ok) throw new Error(n); return r.arrayBuffer(); }).then((b) => ctx.decodeAudioData(b)));
function stop() { if (!on) return; const o = on; on = null; o.gain.gain.setTargetAtTime(0, ctx.currentTime, .12); setTimeout(() => o.nodes.forEach((n) => { try { n.stop(); } catch { /* not started */ } }), 700); o.b.classList.remove('on'); o.b.textContent = o.text; o.art.classList.remove('on'); $('.bar i', o.art).style.width = 0; }
async function play(b) {
  const same = on?.b === b; stop(); if (same) return; ctx ??= new AudioContext(); ctx.resume(); const art = b.closest('article'), me = on = { b, art, text: b.textContent, nodes: [], gain: ctx.createGain() }; b.classList.add('on'); art.classList.add('on'); b.textContent = '■ Stop'; me.gain.connect(ctx.destination);
  const way = WAYS[b.dataset.way], bufs = await Promise.all(way.map(([p]) => load(`${LIST[art.dataset.i][3]}-${p}`))).catch(() => null); if (on !== me) return; if (!bufs) { stop(); b.textContent = 'This did not load, press again'; for (const k in files) delete files[k]; return; }
  const t0 = ctx.currentTime + .1; let end = 0; way.forEach(([, at, cut], i) => { const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = bufs[i]; s.connect(g).connect(me.gain); s.start(t0 + at * BAR); if (cut) { g.gain.setValueAtTime(1, t0 + cut * BAR); g.gain.linearRampToValueAtTime(0, t0 + cut * BAR + .4); } me.nodes.push(s); end = Math.max(end, at * BAR + (cut ? 0 : bufs[i].duration)); });
  me.end = end; (function step() { if (on !== me) return; const k = (ctx.currentTime - t0) / end; $('.bar i', art).style.width = Math.max(0, Math.min(1, k)) * 100 + '%'; if (k >= 1) stop(); else requestAnimationFrame(step); })();
}
document.addEventListener('click', (e) => { const b = e.target.closest('[data-way]'); if (b) play(b); });
window.__water = { state: () => (on ? { i: +on.art.dataset.i, end: on.end ?? null } : null) };
