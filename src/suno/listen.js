// Blind listening test of 2026-12-28: seven battle loops and seven menu loops, labelled A to G in a shuffled order.
// Nothing here knows which is which; the key is in the repository, scrambled, and tools/suno-blind.py made both. Scores are kept on this device.
const $ = (id) => document.getElementById(id), KEY = 'suno-blind-scores', LISTS = [['battle', 'Battle', 'Energetic and determined, about a minute long before it repeats.'], ['menu', 'Menu', 'Calm and hopeful for a title screen, 24 seconds before it repeats.']];
let scores = {}; try { scores = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { /* private window: scores last as long as the page */ }
let ac, out, blind, now = null, want = 0; const cache = {}, name = (id) => { const [b, l] = id.split('-'); return `${b === 'battle' ? 'Battle' : 'Menu'} ${l}`; };
const one = (v) => Number(v).toFixed(1);
function summary() {
  const n = Object.keys(scores).length; $('sum').textContent = LISTS.map(([b, t]) => `${t}: ${blind[b].map((x) => `${x.label} ${scores[`${b}-${x.label}`] ? one(scores[`${b}-${x.label}`]) : '-'}`).join(', ')}`).join('\n');
  $('left').textContent = n < 14 ? `${14 - n} still to score.` : 'All scored. Send these.';
}
function score(id, v) { v = Math.round(Math.min(5, Math.max(1, v)) * 10) / 10; if (!Number.isFinite(v)) return; scores[id] = v; try { localStorage.setItem(KEY, JSON.stringify(scores)); } catch { /* private window */ } const r = document.querySelector(`[data-id="${id}"]`); r.classList.remove('none'); r.querySelector('[type=range]').value = v; r.querySelector('[type=number]').value = one(v); summary(); }
const show = () => { for (const b of document.querySelectorAll('.play')) { const on = now?.id === b.closest('.track').dataset.id; b.setAttribute('aria-pressed', on); b.textContent = `${on ? 'Stop' : 'Play'} ${b.dataset.l}`; } $('what').textContent = now ? `Playing ${name(now.id)}` : 'Nothing playing'; $('stop').disabled = $('seam').disabled = !now; };
function halt() { want++; if (now) { const { s, g } = now, t = ac.currentTime; g.gain.setTargetAtTime(0, t, 0.05); s.stop(t + 0.4); now = null; } show(); }
async function get(f) { return (cache[f] ||= fetch(f).then((r) => { if (!r.ok) throw new Error(f); return r.arrayBuffer(); }).then((b) => ac.decodeAudioData(b)).catch((e) => { delete cache[f]; throw e; })); }
async function play(id, from = 0) { // from: seconds into the loop; below 0 counts back from its end
  if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); out = ac.createGain(); out.gain.value = 0.9; out.connect(ac.destination); } ac.resume();
  halt(); const me = want, [b, l] = id.split('-'), t = blind[b].find((x) => x.label === l); $('what').textContent = `Loading ${name(id)}`; let buf; try { buf = await get(t.file); } catch { if (me === want) $('what').textContent = `${name(id)} did not load. Try again.`; return; }
  if (me !== want) return; const s = ac.createBufferSource(), g = ac.createGain(), off = buf.duration - t.samples / 44100 > 0.02 ? 1105 / 44100 : 0, len = Math.min(buf.duration - off, t.samples / 44100), at = from < 0 ? len + from : from, when = ac.currentTime + 0.02; s.buffer = buf; s.loop = true; s.loopStart = off; s.loopEnd = off + len; g.gain.setValueAtTime(0, when); g.gain.linearRampToValueAtTime(1, when + 0.05); s.connect(g); g.connect(out); s.start(when, off + at); now = { id, s, g, len, t0: when - at }; show();
}
const place = () => (now ? ((ac.currentTime - now.t0) % now.len) / now.len : 0);
(function tick() { $('line').firstElementChild.style.transform = `scaleX(${Math.max(0, place())})`; requestAnimationFrame(tick); })();
blind = await (await fetch('audio/suno/blind.json')).json();
$('lists').innerHTML = LISTS.map(([b, t, say]) => `<section><h2>${t}</h2><p>${say}</p>${blind[b].map(({ label: l }) => `<div class="track none" data-id="${b}-${l}"><button class="play" data-l="${l}" aria-pressed="false">Play ${l}</button><input type="range" min="1" max="5" step="0.1" value="3" aria-label="Score for ${t} ${l}"><input type="number" min="1" max="5" step="0.1" placeholder="-" inputmode="decimal" aria-label="Score for ${t} ${l}, as a number"></div>`).join('')}</section>`).join('');
for (const r of document.querySelectorAll('.track')) { const id = r.dataset.id, [a, b] = r.querySelectorAll('input'); r.querySelector('.play').onclick = () => (now?.id === id ? halt() : play(id)); a.oninput = () => score(id, a.value); a.onclick = () => score(id, a.value); b.onchange = () => (b.value ? score(id, +b.value) : (b.value = scores[id] ? one(scores[id]) : '')); if (scores[id]) score(id, scores[id]); }
$('stop').onclick = halt; $('seam').onclick = () => now && play(now.id, -5);
$('copy').onclick = async () => { try { await navigator.clipboard.writeText($('sum').textContent); $('copy').textContent = 'Copied'; } catch { getSelection().selectAllChildren($('sum')); $('copy').textContent = 'Selected, now copy'; } setTimeout(() => { $('copy').textContent = 'Copy scores'; }, 2000); };
summary(); show(); window.__suno = { get state() { return { playing: now?.id || null, place: place(), len: now?.len, running: ac?.state, scores: { ...scores } }; }, files: blind, decode: async (f) => { const c = new OfflineAudioContext(2, 44100, 44100); return (await c.decodeAudioData(await (await fetch(f)).arrayBuffer())).length; } };
