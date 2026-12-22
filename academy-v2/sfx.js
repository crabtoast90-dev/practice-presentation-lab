// Small synthesized sounds: nothing to download. Starts on the first click or key, as browsers require.
let A = null, master = null, on = true;
const ctx = () => { if (!A) { try { A = new AudioContext(); master = A.createGain(); master.gain.value = .32; master.connect(A.destination); } catch { on = false; } } if (A?.state === 'suspended') A.resume().catch(() => {}); return A; };
addEventListener('pointerdown', ctx, { capture: true }); addEventListener('keydown', ctx, { capture: true });
function tone(f, t0, dur, { type = 'sine', gain = .3, to = null, attack = .005 } = {}) {
  const a = A, o = a.createOscillator(), g = a.createGain(); o.type = type; o.frequency.setValueAtTime(f, t0); if (to) o.frequency.exponentialRampToValueAtTime(to, t0 + dur);
  g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(gain, t0 + attack); g.gain.exponentialRampToValueAtTime(.0001, t0 + dur); o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + dur + .05); return o;
}
function noise(t0, dur, { gain = .2, f0 = 800, f1 = 4000, q = .8 } = {}) {
  const a = A, n = a.createBufferSource(), b = a.createBuffer(1, a.sampleRate * dur, a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; n.buffer = b;
  const f = a.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = q; f.frequency.setValueAtTime(f0, t0); f.frequency.exponentialRampToValueAtTime(f1, t0 + dur);
  const g = a.createGain(); g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(gain, t0 + dur * .3); g.gain.exponentialRampToValueAtTime(.0001, t0 + dur); n.connect(f); f.connect(g); g.connect(master); n.start(t0);
}
let lastTick = 0, hum = null;
const play = (k) => { if (!on || !A || A.state !== 'running') return; const t = A.currentTime;
  if (k === 'tick') { if (t - lastTick < .03) return; lastTick = t; tone(2400, t, .05, { type: 'triangle', gain: .09 }); tone(3600, t + .01, .04, { gain: .04 }); }
  if (k === 'select') { tone(880, t, .16, { type: 'triangle', gain: .16 }); tone(1320, t + .05, .22, { type: 'sine', gain: .12 }); }
  if (k === 'back') { tone(660, t, .14, { type: 'triangle', gain: .14, to: 440 }); }
  if (k === 'wipe') { noise(t, .38, { gain: .22, f0: 500, f1: 5000 }); tone(220, t, .3, { type: 'sine', gain: .1, to: 440 }); }
  if (k === 'swap') { noise(t, .16, { gain: .12, f0: 1500, f1: 6000, q: 1.5 }); tone(1760, t + .1, .12, { type: 'triangle', gain: .06 }); }
  if (k === 'deny') { tone(180, t, .12, { type: 'square', gain: .06 }); tone(150, t + .08, .14, { type: 'square', gain: .06 }); }
  if (k === 'seal') { noise(t, .9, { gain: .35, f0: 200, f1: 8000, q: .5 }); [261.6, 329.6, 392, 523.3, 659.3, 784].forEach((f, i) => { tone(f, t + .02 + i * .035, 2.6, { type: i % 2 ? 'sine' : 'triangle', gain: .12, attack: .01 }); }); tone(65, t, 1.2, { type: 'sine', gain: .5, to: 40 }); }
  if (k === 'stamp') { noise(t, .18, { gain: .3, f0: 300, f1: 120, q: .7 }); tone(90, t, .3, { type: 'sine', gain: .45, to: 50 }); tone(1800, t + .01, .25, { type: 'triangle', gain: .05 }); }
  if (k === 'count') { tone(1200 + Math.random() * 300, t, .04, { type: 'triangle', gain: .03 }); }
  if (k.startsWith('node')) { const f = [392, 440, 523.3, 587.3, 659.3, 784][+k[4]]; tone(f, t, .5, { type: 'triangle', gain: .13 }); tone(f * 2, t + .02, .35, { gain: .06 }); }
  if (k === 'unlock') { noise(t, .06, { gain: .25, f0: 3000, f1: 1200, q: 2 }); tone(1046.5, t + .06, .5, { type: 'triangle', gain: .13 }); tone(1568, t + .14, .8, { type: 'triangle', gain: .11 }); }
  if (k === 'hoist') { noise(t, .7, { gain: .22, f0: 300, f1: 1400, q: .7 }); for (let i = 0; i < 4; i++) noise(t + .1 + i * .08, .09, { gain: .16, f0: 900 - i * 90, f1: 300 }); tone(98, t, 1.1, { gain: .28 }); }
  if (k === 'climb') { [196, 220, 261.6, 293.7, 329.6, 392, 440, 523.3].forEach((f, i) => { tone(f, t + i * .155, .32, { type: 'triangle', gain: .09 + i * .008 }); tone(f / 2, t + i * .155, .3, { type: 'sine', gain: .1 }); }); noise(t, 1.25, { gain: .1, f0: 300, f1: 2600 }); }
  if (k === 'strain') { tone(523.3, t, .58, { type: 'sawtooth', gain: .05, to: 622, attack: .2 }); tone(261.6, t, .58, { type: 'sawtooth', gain: .06, to: 311, attack: .2 }); noise(t, .58, { gain: .16, f0: 900, f1: 7000, q: 1.2 }); }
  if (k === 'break') { noise(t, 1.3, { gain: .5, f0: 180, f1: 6000, q: .4 }); tone(55, t, 1.6, { gain: .7, to: 34 }); [349.2, 440, 523.3, 698.5, 880, 1046.5].forEach((f, i) => tone(f, t + .02 + i * .025, 3.2, { type: i % 2 ? 'sine' : 'triangle', gain: .13, attack: .01 })); }
  if (k === 'cheer') { noise(t, 2.6, { gain: .13, f0: 700, f1: 1300, q: .6 }); noise(t + .2, 2.2, { gain: .09, f0: 1500, f1: 2100, q: .9 }); [0, .42, .84].forEach(d => { tone(698.5, t + .3 + d, 1.4, { type: 'sine', gain: .1 }); tone(1397, t + .3 + d, .9, { type: 'sine', gain: .05 }); }); }
  if (k === 'rise') { [523.3, 659.3, 784, 1046.5].forEach((f, i) => tone(f, t + i * .07, .7, { type: 'triangle', gain: .12 })); }
};
const charge = (k) => { if (!on || !A || A.state !== 'running') return; const t = A.currentTime;
  if (k > 0 && !hum) { const o = A.createOscillator(), o2 = A.createOscillator(), g = A.createGain(); o.type = 'sawtooth'; o2.type = 'sine'; const f = A.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 600; o.connect(f); o2.connect(g); f.connect(g); g.connect(master); g.gain.setValueAtTime(0, t); o.start(); o2.start(); hum = { o, o2, g, f }; }
  if (hum) { hum.o.frequency.setTargetAtTime(110 + k * 220, t, .03); hum.o2.frequency.setTargetAtTime(220 + k * 440, t, .03); hum.f.frequency.setTargetAtTime(600 + k * 2400, t, .03); hum.g.gain.setTargetAtTime(k ? .05 + k * .1 : 0, t, .04);
    if (!k) { const h = hum; hum = null; setTimeout(() => { h.o.stop(); h.o2.stop(); }, 300); } }
};
export const sfx = { play, charge, mute: v => { on = !v; if (master) master.gain.value = v ? 0 : .32; } };
