// Loads a sprite sheet and answers "which frame is showing". Attack timing bends so the hit frame lands on the sim's hit.
const cache = {};
const img = (src) => new Promise((ok, no) => { const im = new Image(); im.onload = () => (im.decode ? im.decode().then(() => ok(im), () => ok(im)) : ok(im)); im.onerror = () => no(new Error('picture failed to load: ' + src)); im.src = src; });
export function loadAtlas(name) {
  return (cache[name] ||= Promise.all([fetch(`sprites/${name}.json`).then((r) => { if (!r.ok) throw new Error('missing sprite data: ' + name); return r.json(); }), img(`sprites/${name}.webp`)]).then(([m, im]) => {
    for (const a of Object.values(m.anims)) { a.len = a.ms.reduce((x, y) => x + y, 0) / 1000; a.hitT = a.hit == null ? 0 : a.ms.slice(0, a.hit).reduce((x, y) => x + y, 0) / 1000; }
    return { ...m, name, im };
  }).catch((e) => { delete cache[name]; throw e; })); // a failed download may be tried again
}
export function frameAt(atlas, anim, t, hit, total) {
  const a = atlas.anims[anim];
  if (hit) t = t < hit ? (t / hit) * a.hitT : a.hitT + ((t - hit) / (total - hit)) * (a.len - a.hitT);
  t = a.loop ? ((t % a.len) + a.len) % a.len : Math.min(t, a.len - 1e-4);
  let i = 0, ms = t * 1000 + 1e-6; while (i < a.ms.length - 1 && ms >= a.ms[i]) ms -= a.ms[i++];
  return a.first + i;
}
export function drawFrame(g, atlas, n, x, y, k, flip) {   // k: canvas pixels per sheet pixel
  const { w, h, cols } = atlas; g.save(); g.translate(Math.round(x), Math.round(y)); if (flip) g.scale(-1, 1);
  g.imageSmoothingEnabled = !atlas.pixel; if (!atlas.pixel) g.imageSmoothingQuality = 'high';
  g.drawImage(atlas.im, (n % cols) * w, Math.floor(n / cols) * h, w, h, atlas.pixel ? -Math.round(atlas.anchorX) * k : -atlas.anchorX * k, atlas.pixel ? -Math.round(atlas.groundY) * k : -atlas.groundY * k, w * k, h * k); g.restore();
}

// the pose-swap heroes: same pictures as battle.html, answering the same questions with their single poses and blur frames
const POSE = { knight: { face: 1, up: 'windup', via: ['windup-strike-1', 'windup-strike-2'], hit: 'strike' }, sorceress: { face: -1, up: 'windup', via: ['windup-release-1', 'windup-release-2'], hit: 'release' } };
export function loadPoses(key) {
  return (cache['pose:' + key] ||= fetch(`battle/${key}.json`).then((r) => r.json()).then(async (m) => {
    const names = [...m.poses, 'defeat-ko', ...m.smears.map((s) => 'smear-' + s)], ims = {};
    await Promise.all(names.map(async (n) => { ims[n] = await img(`battle/${key}-${n}.webp`); }));
    return { m, ims, key, ...POSE[key] };
  }));
}
export function poseAt(P, u) {
  const S = 1 / 24, has = (n, d) => (P.ims[n] ? n : d);
  if (u.st === 'dead') return u.t < S ? has('smear-recoil-defeat', 'defeat') : u.t < 0.9 ? 'defeat' : 'defeat-ko';
  if (u.st === 'flinch') return u.t > 0.34 - S ? has('smear-recoil-idle', 'recoil') : 'recoil';
  if (u.st === 'attack') { const { hit, total } = u.d; if (u.t < S) return has('smear-idle-windup', P.up); if (u.t < hit - 2 * S) return P.up; if (u.t < hit - S) return 'smear-' + P.via[0]; if (u.t < hit) return 'smear-' + P.via[1];
    if (u.t < hit + (total - hit) * 0.72) return P.hit; return u.t > total - S ? has(`smear-${P.hit}-idle`, 'idle') : P.key === 'knight' ? 'recoil' : 'idle'; }
  return 'idle';
}
