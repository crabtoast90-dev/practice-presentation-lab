// Party fight sound: hits, stings and a quiet background track. No song drives anything. Silent in ?test, where it only keeps a log.
const OWN = ['bounce', 'armour', 'slash', 'stab', 'knives', 'fire', 'meteor', 'stun', 'heal', 'level', 'ready', 'guard', 'sting-knight', 'sting-rogue', 'sting-mage'];
const OLD = { swing: 'swing', flinch: 'flinch', block: 'guard_block', windup: 'spell_windup', cast: 'spell_cast', spell: 'spell_hit', ko: 'knockout', win: 'win', loss: 'loss', button: 'button' };
const LATER = /sting|meteor|win|loss|ko/;
export function createAudio(D, silent) {
  const buf = {}, last = {}, log = []; let ac, master, bus, music, duckG, src = null, muted = false, want = null, on = true;
  if (!silent) {
    ac = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' });
    const lim = ac.createDynamicsCompressor(); lim.threshold.value = -5; lim.ratio.value = 12; lim.attack.value = 0.002; lim.release.value = 0.12;
    master = ac.createGain(); master.gain.value = D.sound.master; master.connect(lim); lim.connect(ac.destination); bus = ac.createGain(); bus.connect(master);
    music = ac.createGain(); music.gain.value = D.sound.music; duckG = ac.createGain(); music.connect(duckG); duckG.connect(master);
    const n = Math.floor(ac.sampleRate * 0.26), b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); let ph = 0; // the low thump under every blow
    for (let i = 0; i < n; i++) { const t = i / ac.sampleRate; ph += (6.2832 * (52 + 190 * Math.exp(-t / 0.028))) / ac.sampleRate; d[i] = Math.tanh(1.6 * Math.sin(ph)) * Math.exp(-t / 0.075) * Math.min(1, i / 40); } buf.thump = [{ b, off: 0 }];
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { /* older phones */ }
  }
  const lead = (b) => { const d = b.getChannelData(0); for (let i = 0; i < Math.min(8192, d.length); i++) if (Math.abs(d[i]) > 2e-3) return Math.max(0, i - 8) / b.sampleRate; return 0; };
  const get = async (url) => { for (let i = 0; ; i++) { try { const r = await fetch(url); if (r.ok) return ac.decodeAudioData(await r.arrayBuffer()); throw new Error(`${url} ${r.status}`); } catch (e) { if (i > 1) throw e; await new Promise((r) => setTimeout(r, 400)); } } };
  const names = [...OWN, ...Object.keys(OLD)], url = (n, i) => (OLD[n] ? `audio/sfx/${OLD[n]}-${i}.mp3` : `party/sound/${n}-${i}.mp3`);
  const fetchAll = (list, tick) => Promise.all(list.flatMap((n) => [1, 2, 3].map(async (i) => { const b = await get(url(n, i)); (buf[n] ??= [])[i - 1] = { b, off: lead(b) }; tick?.(); })));
  const load = async (tick) => { if (silent) return; await fetchAll(names.filter((n) => !LATER.test(n)), tick); };
  const loadRest = async () => { if (silent) return; await fetchAll(names.filter((n) => LATER.test(n))); buf.music = [{ b: await get('audio/music/battle-C.mp3') }]; if (want) song(true); };
  function play(name, gain = 1, { rate = 1, vary = true, pan = 0 } = {}) {
    log.push(name); if (log.length > 500) log.shift(); if (silent || ac.state !== 'running' || !buf[name]?.length) return;
    let i = Math.floor(Math.random() * buf[name].length); if (i === last[name] && buf[name].length > 1) i = (i + 1) % buf[name].length; last[name] = i; const s = buf[name][i]; if (!s) return;
    const n = ac.createBufferSource(), g = ac.createGain(); n.buffer = s.b; n.playbackRate.value = rate * (vary ? 1 + (Math.random() - 0.5) * 0.06 : 1); g.gain.value = gain; n.connect(g);
    if (pan && ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = pan; g.connect(p); p.connect(bus); } else g.connect(bus); n.start(0, s.off);
  }
  function song(go) { want = go; if (silent) return; if (!go) { if (src) { const s = src.g; s.gain.setTargetAtTime(0, ac.currentTime, 0.4); const n = src.n; setTimeout(() => n.stop(), 2500); src = null; } return; } if (src || !buf.music) return; const n = ac.createBufferSource(), g = ac.createGain(); n.buffer = buf.music[0].b; n.loop = true; g.gain.value = 0; g.gain.setTargetAtTime(1, ac.currentTime, 0.8); n.connect(g); g.connect(music); n.start(); src = { n, g }; }
  const duck = (ms) => { if (silent) return; const t = ac.currentTime; duckG.gain.cancelScheduledValues(t); duckG.gain.setTargetAtTime(D.sound.duck / D.sound.music, t, 0.05); duckG.gain.setTargetAtTime(1, t + ms / 1000, 0.5); };
  return { load, loadRest, count: names.filter((n) => !LATER.test(n)).length * 3, play, song, duck, log, unlock: () => (silent ? null : ac.resume()), pause: () => !silent && ac.suspend(), resume: () => !silent && ac.resume(),
    get muted() { return muted; }, setMuted(m) { muted = m; if (!silent) master.gain.setTargetAtTime(m ? 0 : D.sound.master, ac.currentTime, 0.01); },
    get musicOn() { return on; }, setMusic(v) { on = v; if (!silent) music.gain.setTargetAtTime(v ? D.sound.music : 0, ac.currentTime, 0.1); },
    get lagMs() { return silent ? 0 : 1000 * (ac.outputLatency || ac.baseLatency || 0); } };
}
