// Plays the effects: a random take each time, a slight pitch change, and never more than a handful at once.
const DIR = './orbit/sound/', NAMES = ['beam', 'forge', 'cannon', 'pulse', 'shield', 'repair', 'hit', 'bighit', 'block', 'dark', 'win', 'lose', 'start'], TAKES = 3, MOST = 7;

export class Sound {
  constructor() { try { this.on = localStorage.getItem('orbit.sound') !== 'off'; } catch { this.on = true; } this.buffers = {}; this.playing = 0; this.log = []; }
  wake() { // browsers only allow sound after a click
    if (!this.ctx) {
      const c = this.ctx = new (window.AudioContext ?? window.webkitAudioContext)(), limit = c.createDynamicsCompressor();
      limit.threshold.value = -8; limit.ratio.value = 10; limit.attack.value = .003; limit.release.value = .2;
      this.out = c.createGain(); this.out.gain.value = this.on ? 1 : 0; this.out.connect(limit).connect(c.destination);
      for (const n of NAMES) for (let i = 1; i <= TAKES; i++) fetch(`${DIR}${n}-${i}.mp3`).then((r) => r.arrayBuffer()).then((b) => c.decodeAudioData(b)).then((b) => { (this.buffers[n] ??= []).push(b); }).catch(() => {});
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
  }
  toggle() { this.on = !this.on; try { localStorage.setItem('orbit.sound', this.on ? 'on' : 'off'); } catch { /* private window */ } if (this.ctx) this.out.gain.setTargetAtTime(this.on ? 1 : 0, this.ctx.currentTime, .04); return this.on; }
  play(name, { gain = 1, rate = 1, pan = 0 } = {}) {
    this.log.push(name); const takes = this.buffers[name];
    if (!this.ctx || !takes?.length || (this.playing >= MOST && gain < 1)) return;
    const c = this.ctx, s = c.createBufferSource(), g = c.createGain(), p = c.createStereoPanner();
    s.buffer = takes[Math.floor(Math.random() * takes.length)]; s.playbackRate.value = rate * (.96 + Math.random() * .08); g.gain.value = gain; p.pan.value = pan;
    s.connect(g).connect(p).connect(this.out); this.playing++; s.onended = () => { this.playing--; }; s.start();
  }
}
