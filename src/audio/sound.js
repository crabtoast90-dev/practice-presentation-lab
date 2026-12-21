// Shared sound engine for fight.html and battle.html (and the blind music test, battle.html?listen).
// Set 1 = the page's own code-made sounds, untouched: the page hands in a function that plays them.
// Set 2 = generated takes (ElevenLabs Sound Effects v3), mixed here: a random take with a small pitch change,
// a cap on how many play at once, quieter and duller for far duels, music ducking under big hits,
// one master level into a limiter. Nothing makes a sound before the first tap.
// The page sets window.SoundConfig = { muted, set1(id, opts) } before this module loads.

const CFG = window.SoundConfig || {};
const Q = new URLSearchParams(location.search);

export const EVENTS = [
  ['sword_strike', 'Sword strike', 'Judgment lands'], ['palm_strike', 'Palm strike', 'Dawn Palm lands'],
  ['guard_block', 'Guard block', 'a bolt hits the Aegis'], ['spell_windup', 'Spell wind-up', 'hex and Judgment charge'],
  ['spell_cast', 'Spell cast', 'each hex bolt leaves'], ['spell_hit', 'Spell hit', 'a bolt hits the knight'],
  ['flinch', 'Flinch', 'whoever is hit'], ['knockout', 'Knockout', 'the loser falls'],
  ['win', 'Win', 'fight page: victory'], ['loss', 'Loss', 'fight page: defeat'], ['button', 'Button press', 'any button'],
  ['swing', 'Swing (extra)', 'palm wind-up whoosh'], ['shield_up', 'Shield up (extra)', 'Aegis raised'], ['beam', 'Beam (extra)', 'Judgment beam falls'],
];
// mix level per event, relative to one another (the takes themselves are already evened out)
const LEVEL = { sword_strike: 1, palm_strike: .85, guard_block: .7, spell_windup: .5, spell_cast: .55, spell_hit: .7, flinch: .45,
  knockout: .85, win: .8, loss: .8, button: .45, swing: .55, shield_up: .5, beam: .7 };
const DUCK = new Set(['sword_strike', 'knockout', 'beam']);    // the music dips under these
const MAX_VOICES = 10, MAX_SAME = 3, SAME_GAP = .04;            // a cap on voices; the same sound from the same spot within 40 ms is one sound
const MASTER = .9, MUSIC = .5;

let ac = null, master, sfxBus, musicBus, duck, meter, meterBuf;
let muted = CFG.muted ?? false, set = +(Q.get('set') || localStorage.getItem('sound-set') || 2), sfxOn = true;
const takes = {}, last = {}, voices = [], stats = { played: 0, dropped: 0, deduped: 0, peak: 0, lastDuck: 0, musicStarts: 0 };
let manifest = null;

function lead(buf) {   // skip codec padding at the start (the files themselves start on the sound)
  const d = buf.getChannelData(0), n = Math.min(d.length, 8192);
  for (let i = 0; i < n; i++) if (Math.abs(d[i]) > 1e-4) return Math.max(0, i - 8) / buf.sampleRate;
  return 0;
}

async function decode(url) {
  const r = await fetch(url); if (!r.ok) throw new Error(`sound failed to load: ${url} (${r.status})`);
  const buf = await ac.decodeAudioData(await r.arrayBuffer());
  return { buf, off: lead(buf) };
}

function unlock() {
  if (!ac) {
    try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    const lim = ac.createDynamicsCompressor();   // limiter: nothing past the master clips
    lim.threshold.value = -3; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = .002; lim.release.value = .15;
    master = ac.createGain(); master.gain.value = isMuted() ? 0 : MASTER;
    meter = ac.createAnalyser(); meter.fftSize = 2048; meterBuf = new Float32Array(meter.fftSize);
    master.connect(lim); lim.connect(ac.destination); lim.connect(meter);
    sfxBus = ac.createGain(); sfxBus.connect(master);
    duck = ac.createGain(); musicBus = ac.createGain(); musicBus.gain.value = MUSIC; musicBus.connect(duck); duck.connect(master);
    fetch('audio/sfx.json').then((r) => r.json()).then(async (m) => {
      manifest = m;
      await Promise.all(Object.entries(m).map(async ([id, list]) => { takes[id] = await Promise.all(list.map((t) => decode(t.file))); }));
      stats.loaded = true;
    }).catch((e) => console.error(e.message || e));
    (function watch() { if (meter && !document.hidden) { meter.getFloatTimeDomainData(meterBuf); let p = 0; for (const v of meterBuf) p = Math.max(p, Math.abs(v)); stats.peak = Math.max(stats.peak, p); } setTimeout(watch, 40); })();
  }
  if (ac.state === 'suspended') ac.resume().catch(() => {});
}
addEventListener('pointerdown', unlock, true);
addEventListener('keydown', unlock, true);

const isMuted = () => (CFG.isMuted ? CFG.isMuted() : muted);
function setMuted(m) {
  muted = m; if (!ac) return;
  master.gain.cancelScheduledValues(ac.currentTime); master.gain.setTargetAtTime(m ? 0 : MASTER, ac.currentTime, .02);
}

// play one event. opts: pan (-1..1), far (0 near .. 1 far back), force (ignore the Set switch: soundboard), take (1-3)
function play(id, opts = {}) {
  if (!opts.force && set === 1) { CFG.set1?.(id, opts); return; }
  if (!ac || isMuted() || (!sfxOn && !opts.force) || !takes[id]) return;
  const now = ac.currentTime, pan = opts.pan || 0, far = Math.max(0, Math.min(1, opts.far || 0));
  for (let i = voices.length - 1; i >= 0; i--) if (voices[i].end < now) voices.splice(i, 1);
  if (voices.some((v) => v.id === id && Math.abs(v.pan - pan) < .05 && now - v.t0 < SAME_GAP)) { stats.deduped++; return; }
  const same = voices.filter((v) => v.id === id);
  if (same.length >= MAX_SAME) stop(same[0]);                       // the oldest of the same sound makes room
  else if (voices.length >= MAX_VOICES) { const q = voices.reduce((a, b) => (a.gain < b.gain ? a : b)); if (q.gain > LEVEL[id] * (1 - .55 * far)) { stats.dropped++; return; } stop(q); }
  const list = takes[id];
  let k = opts.take ? opts.take - 1 : Math.floor(Math.random() * list.length);
  if (!opts.take && list.length > 1 && k === last[id]) k = (k + 1 + Math.floor(Math.random() * (list.length - 1))) % list.length;   // never the same take twice running
  last[id] = k;
  const t = list[k], src = ac.createBufferSource(); src.buffer = t.buf;
  src.playbackRate.value = opts.take ? 1 : Math.pow(2, (Math.random() * 2 - 1) * .6 / 12);   // +- 0.6 semitone
  const g = ac.createGain(), gain = LEVEL[id] * (1 - .55 * far) * Math.pow(10, (Math.random() * 2 - 1) * 1 / 20);
  g.gain.value = gain;
  let node = src;
  if (far > .05) { const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 16000 - far * 11000; node.connect(lp); node = lp; }   // far away = a little duller
  node.connect(g);
  if (ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = pan * .8; g.connect(p); p.connect(sfxBus); } else g.connect(sfxBus);
  src.start(now, t.off);
  const v = { id, pan, t0: now, end: now + (t.buf.duration - t.off) / src.playbackRate.value, src, g, gain };
  voices.push(v); stats.played++;
  src.onended = () => { const i = voices.indexOf(v); if (i >= 0) voices.splice(i, 1); };
  if (DUCK.has(id) && far < .5) {
    duck.gain.cancelScheduledValues(now); duck.gain.setTargetAtTime(.4, now, .015); duck.gain.setTargetAtTime(1, now + .25, .3); stats.lastDuck = now;
  }
}
function stop(v) {
  const now = ac.currentTime; v.g.gain.cancelScheduledValues(now); v.g.gain.setValueAtTime(v.g.gain.value, now); v.g.gain.linearRampToValueAtTime(0, now + .015);
  try { v.src.stop(now + .02); } catch (e) { /* already stopped */ }
  const i = voices.indexOf(v); if (i >= 0) voices.splice(i, 1);
}

// ---- music: one track at a time, looped sample-exact (loop length in samples comes from the manifest)
const musicCache = {}; let music = null, musicTok = 0;
async function playMusic(file, samples) {
  unlock(); stopMusic(.35);                               // stop (or cancel loading of) whatever was on first
  const tok = ++musicTok;
  musicCache[file] ||= decode(file);
  const t = await musicCache[file];
  if (tok !== musicTok || !ac) return;                    // a newer choice won while this one loaded: never two tracks at once
  const src = ac.createBufferSource(), g = ac.createGain(), now = ac.currentTime;
  src.buffer = t.buf; src.loop = true; src.loopStart = t.off; src.loopEnd = t.off + samples / 44100;
  g.gain.setValueAtTime(0, now); g.gain.linearRampToValueAtTime(1, now + .6);
  src.connect(g); g.connect(musicBus); src.start(now, t.off);
  music = { src, g, file, t0: now, loopLen: samples / 44100, decoded: t.buf.duration, off: t.off }; stats.musicStarts++;
}
function stopMusic(fade = .35) {
  musicTok++;   // also cancels a track still loading
  if (!music || !ac) return; const m = music, now = ac.currentTime; music = null;
  m.g.gain.cancelScheduledValues(now); m.g.gain.setValueAtTime(m.g.gain.value, now); m.g.gain.linearRampToValueAtTime(0, now + fade);
  try { m.src.stop(now + fade + .02); } catch (e) { /* stopped */ }
}

// ---- on-page controls: the Set 1 / Set 2 switch and the soundboard (each event alone)
const css = `
#snd{position:fixed;right:4px;top:50%;transform:translateY(-50%);z-index:20;display:flex;flex-direction:column;gap:6px;font:700 12px Barlow,system-ui,sans-serif}
#snd button{width:56px;height:34px;padding:0;border:2px solid #0A0C24;border-radius:9px;background:#232B7A;color:#fff;box-shadow:0 3px 0 #0A0C24;font:inherit;cursor:pointer}
#snd button.on{background:#F4C430;color:#0A0C24}
#board{position:fixed;box-sizing:border-box;right:66px;top:10px;z-index:20;max-height:calc(100% - 20px);overflow:auto;width:min(380px,calc(100% - 20px));padding:10px 12px;border:2px solid #0A0C24;border-radius:12px;background:#10133Aee;color:#fff;font:600 13px Barlow,system-ui,sans-serif;display:none}
#board.open{display:block}#board h3{margin:2px 0 8px;font-size:15px}#board .row{display:flex;align-items:center;gap:6px;padding:4px 0;border-top:1px solid #ffffff1a}
#board .row span{flex:1;line-height:1.15}#board .row small{display:block;opacity:.6;font-weight:500}
#board button{min-width:34px;height:30px;border:2px solid #0A0C24;border-radius:7px;background:#232B7A;color:#fff;font:700 12px Barlow,system-ui,sans-serif;cursor:pointer}
#board button.s2{background:#2FA89A}#board button:disabled{opacity:.3;cursor:default}
@media (max-width:640px){#snd{top:auto;bottom:10px;transform:none;flex-direction:row}#snd button{width:auto;padding:0 12px;font-size:14px}#board{right:10px;top:auto;bottom:54px;max-height:34vh}}
`;
function mountUI() {
  const st = document.createElement('style'); st.textContent = css; document.head.append(st);
  const bar = document.createElement('div'); bar.id = 'snd';
  bar.innerHTML = '<button id="set1">Set 1</button><button id="set2">Set 2</button><button id="boardBtn">Sounds</button>';
  document.body.append(bar);
  const board = document.createElement('div'); board.id = 'board';
  board.innerHTML = '<h3>Soundboard: each event alone</h3>' + EVENTS.map(([id, label, when]) =>
    `<div class="row" data-ev="${id}"><span>${label}<small>${when}</small></span><button data-set="1" ${CFG.set1Has?.(id) ? '' : 'disabled title="no sound for this in Set 1"'}>S1</button>` +
    `<button class="s2" data-set="2">S2</button><button class="s2" data-take="1">1</button><button class="s2" data-take="2">2</button><button class="s2" data-take="3">3</button></div>`).join('');
  document.body.append(board);
  const show = () => { bar.querySelector('#set1').classList.toggle('on', set === 1); bar.querySelector('#set2').classList.toggle('on', set === 2); };
  bar.querySelector('#set1').onclick = () => { setSet(1); play('button'); };
  bar.querySelector('#set2').onclick = () => { setSet(2); play('button'); };
  bar.querySelector('#boardBtn').onclick = () => { board.classList.toggle('open'); play('button'); };
  board.onclick = (e) => {
    const b = e.target.closest('button'); if (!b) return; const id = b.closest('.row').dataset.ev;
    if (b.dataset.set === '1') CFG.set1?.(id, { force: true }); else play(id, { force: true, take: +b.dataset.take || 0 });
  };
  show(); Sound._show = show;
}
function setSet(n) { set = n; localStorage.setItem('sound-set', String(n)); Sound._show?.(); }

const Sound = {
  EVENTS, play, unlock, setMuted, playMusic, stopMusic, setSet,
  get set() { return set; }, set sfxOn(v) { sfxOn = v; }, get sfxOn() { return sfxOn; },
  state: () => ({ set, muted: isMuted(), unlocked: !!ac, running: ac?.state, loaded: !!stats.loaded, voices: voices.length, ...stats,
    music: music && { file: music.file, loopLen: music.loopLen, decoded: music.decoded, off: music.off, playing: (ac.currentTime - music.t0) } }),
  resetPeak() { stats.peak = 0; },
};
window.Sound = Sound;
if (!CFG.noUI) mountUI();
export default Sound;
