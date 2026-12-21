// Format F: the 2D acting test. The hero cutout stands idle on a plain stage; two buttons play one
// move (a side palm strike) two ways:
//   "Video take": a Kling 4.5 clip that starts and ends on the idle still, background removed.
//     The clip carries its transparency as a second picture under the colour (stacked), drawn here
//     with a small WebGL shader, so it plays the same on iPhones (which ignore WebM transparency).
//   "Pose swaps": wind-up, strike, recoil stills on the beat, with one-frame smears between them.
// No effects: those are proven elsewhere. In ?test the clock drives both, so screenshots repeat.
import { placeShowcase } from './fit.js';

const VERT = `attribute vec2 p; varying vec2 uv; void main() { uv = vec2(p.x * 0.5 + 0.5, 0.5 - p.y * 0.5); gl_Position = vec4(p, 0.0, 1.0); }`;
const FRAG = `precision mediump float; varying vec2 uv; uniform sampler2D tex; uniform bool stacked;
void main() {
  if (stacked) {
    vec3 c = texture2D(tex, vec2(uv.x, uv.y * 0.5)).rgb;          // colour on black (top half)
    float a = texture2D(tex, vec2(uv.x, 0.5 + uv.y * 0.5)).r;     // alpha (bottom half)
    gl_FragColor = vec4(c, a);                                   // already premultiplied (colour on black)
  } else gl_FragColor = texture2D(tex, uv);                      // images uploaded premultiplied
}`;

function createGL(canvas) {
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const uStacked = gl.getUniformLocation(prog, 'stacked');
  const textures = new Map();
  const texture = (key) => {
    if (textures.has(key)) return textures.get(key);
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    textures.set(key, t);
    return t;
  };
  return {
    draw(source, key, stacked, upload) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      if (!source) return;
      gl.bindTexture(gl.TEXTURE_2D, texture(key));
      if (upload) {
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !stacked);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
      }
      gl.uniform1i(uStacked, stacked);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
    dispose() { gl.getExtension('WEBGL_lose_context')?.loseContext(); },
  };
}

function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => { console.error(`acting image failed to load: ${src}`); resolve(null); };
    img.src = src;
  });
}

export async function createActing({ host, hero, size, lab, test }) {
  const A = lab.acting;
  const cfg = hero.acting;
  const aspect = cfg.aspect;
  const frame = document.createElement('div');
  frame.className = 'framed acting';
  const floor = document.createElement('div');
  floor.className = 'acting-floor';
  const canvas = document.createElement('canvas');
  frame.append(floor, canvas);
  host.append(frame);

  const ui = document.createElement('div');
  ui.id = 'acting-ui';
  const btnVideo = document.createElement('button');
  btnVideo.className = 'chip';
  btnVideo.dataset.act = 'video';
  btnVideo.textContent = '▶ Video take';
  const btnPoses = document.createElement('button');
  btnPoses.className = 'chip';
  btnPoses.dataset.act = 'poses';
  btnPoses.textContent = '▶ Pose swaps';
  ui.append(btnVideo, btnPoses);
  document.body.append(ui);

  const gl = createGL(canvas);
  const names = ['idle', ...new Set(A.swap.map(([n]) => n))];
  const imgs = Object.fromEntries(await Promise.all(names.map(async (n) => [n, await loadImage(`${cfg.dir}-${n}.webp`)])));

  const video = document.createElement('video');
  video.muted = true;
  video.playsInline = true;
  video.setAttribute('playsinline', '');
  video.preload = 'auto';
  video.crossOrigin = 'anonymous';
  video.src = `${cfg.dir}-strike.${video.canPlayType('video/webm; codecs="vp9"') ? 'webm' : 'mp4'}`;
  const videoReady = new Promise((resolve) => {
    if (video.readyState >= 2) resolve();
    video.addEventListener('loadeddata', () => resolve(), { once: true });
    video.addEventListener('error', () => { console.error(`acting video failed to load: ${video.src}`); resolve(); }, { once: true });
  });

  // Pose-swap timeline in frames at A.fps: [image, frames].
  const timeline = [];
  let total = 0;
  for (const [n, frames] of A.swap) { timeline.push({ n, from: total, to: total + frames }); total += frames; }
  const swapSeconds = total / A.fps;

  let mode = 'idle'; // idle | video | poses
  let time = 0; // seconds into the current mode (test clock, and the pose swaps always)
  let plays = { video: 0, poses: 0 };
  let shown = 'idle';
  let dirty = true;

  function start(m) {
    mode = m;
    time = 0;
    plays[m]++;
    dirty = true;
    if (m === 'video') {
      video.currentTime = 0;
      if (!test) video.play().catch(() => {});
    } else video.pause();
  }
  const onVideo = () => start('video');
  const onPoses = () => start('poses');
  btnVideo.addEventListener('click', onVideo);
  btnPoses.addEventListener('click', onPoses);
  const onEnded = () => { if (mode === 'video') { mode = 'idle'; dirty = true; } };
  const onSeeked = () => { dirty = true; draw(); };
  video.addEventListener('ended', onEnded);
  video.addEventListener('seeked', onSeeked);

  function poseAt(t) {
    const f = Math.floor(t * A.fps);
    return timeline.find((s) => f >= s.from && f < s.to)?.n ?? 'idle';
  }

  function draw() {
    if (mode === 'video' && video.readyState >= 2) {
      gl.draw(video, 'video', true, true);
      shown = 'video';
    } else {
      const n = mode === 'poses' ? poseAt(time) : 'idle';
      if (n === shown && !dirty) return;
      gl.draw(imgs[n], n, false, true);
      shown = n;
    }
    dirty = false;
  }

  function resize() {
    placeShowcase(frame, size, aspect);
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.max(2, Math.round(r.width * dpr));
    canvas.height = Math.max(2, Math.round(r.height * dpr));
    dirty = true;
  }

  await videoReady;

  return {
    id: 'F',
    get ready() { return !video.seeking; },
    resize,
    update(dt) {
      time += dt;
      if (mode === 'poses' && time >= swapSeconds) { mode = 'idle'; dirty = true; }
      if (mode === 'video' && test) {
        const want = Math.min(time, (video.duration || 4) - 0.01);
        if (time >= (video.duration || 4)) { mode = 'idle'; dirty = true; } // back to the still, like a real play
        else if (Math.abs(video.currentTime - want) > 0.001) video.currentTime = want;
      }
    },
    render: draw,
    play: start, // window.__game.act('video' | 'poses')
    state: () => ({ time: +time.toFixed(3), mode, shown, plays: { ...plays }, video: +video.currentTime.toFixed(3), duration: +(video.duration || 0).toFixed(2), ready: !video.seeking, src: video.currentSrc.split('/').pop(), swapSeconds: +swapSeconds.toFixed(3) }),
    dispose() {
      btnVideo.removeEventListener('click', onVideo);
      btnPoses.removeEventListener('click', onPoses);
      video.removeEventListener('ended', onEnded);
      video.removeEventListener('seeked', onSeeked);
      video.pause();
      video.removeAttribute('src');
      video.load();
      gl.dispose();
      ui.remove();
      frame.remove();
    },
  };
}
