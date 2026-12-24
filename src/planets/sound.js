// All sound: one ambience per world, the clip sounds, the sting, and music that is started so its drop lands on a given moment.
const DIR = './planets/sound/';
export class Sound {
  constructor(info) { this.info = info; this.on = localStorage.getItem('planets.sound') !== 'off'; this.cache = {}; this.live = new Set(); }
  // Browsers only allow sound after a click, so the first click calls this.
  wake() { if (!this.ctx) { const c = this.ctx = new (window.AudioContext ?? window.webkitAudioContext)(); this.out = c.createGain(); this.out.gain.value = this.on ? 1 : 0; const l = c.createDynamicsCompressor(); l.threshold.value = -5; l.ratio.value = 12; l.attack.value = .003; l.release.value = .2; this.out.connect(l).connect(c.destination); } if (this.ctx.state === 'suspended' && !document.hidden) this.ctx.resume(); return this; }
  toggle() { this.on = !this.on; localStorage.setItem('planets.sound', this.on ? 'on' : 'off'); if (this.ctx) this.out.gain.setTargetAtTime(this.on ? 1 : 0, this.ctx.currentTime, .05); return this.on; }
  load(n) { return (this.cache[n] ??= fetch(`${DIR}${n}.mp3`).then((r) => r.arrayBuffer()).then((b) => this.ctx.decodeAudioData(b)).catch(() => { delete this.cache[n]; return null; })); }
  async play(n, { gain = 1, loop = false, fade = 0, offset = 0, at = 0, rate = 1, bus } = {}) {
    if (!this.ctx) return null; const h = { stop: () => { h.dead = true; } }, t0 = this.ctx.currentTime, b = await this.load(n); if (!b || h.dead) return h;
    const c = this.ctx, late = c.currentTime - t0, s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.loop = loop; s.playbackRate.value = rate; s.connect(g).connect(this.out); let when = t0 + at; let off = offset; if (when < c.currentTime) { if (!loop) off += c.currentTime - when; when = c.currentTime; } if (off < b.duration || loop) s.start(when, loop ? 0 : off);
    g.gain.setValueAtTime(fade ? 0 : gain, when); if (fade) g.gain.linearRampToValueAtTime(gain, when + fade); this.live.add(h); s.onended = () => this.live.delete(h); h.late = late; h.kind = bus;
    h.level = (v, d = .3) => { g.gain.cancelScheduledValues(c.currentTime); g.gain.setTargetAtTime(v, c.currentTime, d / 3); }; h.stop = (d = .5) => { h.level(0, d); try { s.stop(c.currentTime + d * 1.6); } catch { /* already over */ } }; return h;
  }
  // Any one of a sound's takes.
  any(n, o = {}) { const k = this.info.takes[n] ?? 1; return this.play(k > 1 ? `${n}-${1 + Math.floor(Math.random() * k)}` : n, { rate: .97 + Math.random() * .06, ...o }); }
  // Starts a track so that its drop falls `inSec` seconds from now.
  music(n, inSec, gain) { const d = this.info.drops[n], dropAt = this.ctx ? this.ctx.currentTime + inSec : 0; return this.play(n, { gain, offset: Math.max(0, d - inSec), at: Math.max(0, inSec - d), fade: d > inSec ? 1.2 : 0 }).then((h) => { if (h) h.dropAt = dropAt; return h; }); }
  hush(d = .4) { for (const h of this.live) if (h.kind !== 'keep') h.stop(d); }
}
