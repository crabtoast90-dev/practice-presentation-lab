// Does every world of the fourth open galaxy have its own films? Two lists (kickoff 54, 2026-12-31): every film file that two worlds play (or one world twice), and every pair of film stills that are nearly the same picture, for somebody to look at.
//   node scripts/galaxy4-films.mjs [--sheet=pairs.jpg] [--closest=20] [--with=two-light,two-gate]
// The first list needs only worlds.js and is part of the check (part "words"). The second reads the stills of the planet-clips repository, cloned beside this one (or CLIPS_DIR), and needs ffmpeg; about half a minute. --sheet puts the pairs side by side, --closest how many of the nearest pairs are listed even if none is alike (8), --with takes in stills no world plays any more.
import { execFile, execFileSync } from 'node:child_process'; import { existsSync, realpathSync } from 'node:fs'; import { promisify } from 'node:util'; import { fileURLToPath } from 'node:url';
import { ALL } from '../src/galaxy4/worlds.js';
export function shared(worlds = ALL) { const by = {}; for (const w of worlds) for (const c of w.clips) (by[c.src] ??= []).push(`${w.name}, "${w.traits[c.trait]?.[0]}"`); return Object.entries(by).filter(([, L]) => L.length > 1).map(([src, L]) => ({ src, by: L })); }
export const without = (worlds = ALL) => worlds.filter((w) => !w.clips.length).map((w) => w.name);

// How alike two stills are, 0 to 1. A small copy is cut into 48 pieces; each piece looks for itself in the other picture, up to 11 dots away, because a second take moves the camera a little. The piece's own shapes count, not its brightness: any pale sky over dark ground would look like any other. A mirrored copy counts too. Only pairs with roughly the same light and dark are looked at so closely.
// ALIKE was set on the audit of 2026-12-31: see the list with --with=two-light,two-gate,two-chain,two-split,two-ash,two-lamp, whose six second takes must all lie above it (0.80 to 0.93; the nearest strangers reach 0.75).
const W = 128, H = 72, PW = 16, PH = 12, FAR = 11, ALIKE = .78, run = promisify(execFile);
const small = async (f) => { const { stdout } = await run('ffmpeg', ['-v', 'error', '-i', f, '-vf', `scale=${W}:${H}:flags=area`, '-f', 'rawvideo', '-pix_fmt', 'gray', '-'], { encoding: 'buffer' }), y = Float32Array.from(stdout), m = new Float32Array(y.length), c = new Float32Array(144); for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { m[j * W + W - 1 - i] = y[j * W + i]; c[(j >> 3) * 16 + (i >> 3)] += y[j * W + i] / 64; } const flip = (a) => a.map((_, k) => a[(k >> 4) * 16 + 15 - (k & 15)]); return { y, m, c, cm: flip(c) }; };
function corr(a, b) { let sa = 0, sb = 0, aa = 0, bb = 0, ab = 0; const n = a.length; for (let i = 0; i < n; i++) { sa += a[i]; sb += b[i]; aa += a[i] * a[i]; bb += b[i] * b[i]; ab += a[i] * b[i]; } return (ab - sa * sb / n) / Math.sqrt((aa - sa * sa / n) * (bb - sb * sb / n) + 1); }
function pieces(a, b) { const got = []; for (let y0 = 0; y0 < H; y0 += PH) for (let x0 = 0; x0 < W; x0 += PW) {
  const N = PW * PH; let sa = 0, aa = 0; for (let j = 0; j < PH; j++) for (let i = 0; i < PW; i++) { const p = a[(y0 + j) * W + x0 + i]; sa += p; aa += p * p; } const va = aa - sa * sa / N; if (va < N * 40) continue; // an empty piece of sky says nothing
  let best = 0; for (let dy = -FAR; dy <= FAR; dy++) { const v = y0 + dy; if (v < 0 || v + PH > H) continue; for (let dx = -FAR; dx <= FAR; dx++) { const u = x0 + dx; if (u < 0 || u + PW > W) continue; let sb = 0, bb = 0, ab = 0; for (let j = 0; j < PH; j++) for (let i = 0, k = (y0 + j) * W + x0, l = (v + j) * W + u; i < PW; i++) { const q = b[l + i]; sb += q; bb += q * q; ab += a[k + i] * q; } best = Math.max(best, (ab - sa * sb / N) / Math.sqrt(va * (bb - sb * sb / N) + 1)); } } got.push(best); }
  if (got.length < 4) return 0; return got.reduce((x, y) => x + y, 0) / got.length; }
function alike(a, b) { let best = 0; for (const [y, c] of [[b.y, b.c], [b.m, b.cm]]) if (corr(a.c, c) > .7) best = Math.max(best, Math.min(pieces(a.y, y), pieces(y, a.y))); return best; }

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const arg = (k, d) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3) ?? d, S = shared(), none = without(), films = ALL.reduce((n, w) => n + w.clips.length, 0);
  console.log(`${ALL.length} worlds, ${films} films.\n\nFilm files played twice: ${S.length || 'none'}`); for (const s of S) console.log(`- ${s.src}: ${s.by.join(' and ')}`); if (none.length) console.log(`Worlds without a film: ${none.join(', ')}`);
  const dir = `${(process.env.CLIPS_DIR ?? fileURLToPath(new URL('../../planet-clips/clips', import.meta.url))).replace(/\/$/, '')}/`;
  if (!existsSync(dir)) console.log(`\nThe stills were not compared: no folder ${dir}`);
  else {
    const own = {}; for (const w of ALL) for (const c of w.clips) own[c.src] ??= `${w.name} (${w.rarity}), "${w.traits[c.trait][0]}"`; for (const k of arg('with', '').split(',').filter(Boolean)) own[k] ??= 'played by no world now';
    const names = Object.keys(own), gone = names.filter((k) => !existsSync(`${dir}${k}.jpg`) || !existsSync(`${dir}${k}.mp4`) || !existsSync(`${dir}../tall/${k}.mp4`)), have = names.filter((k) => existsSync(`${dir}${k}.jpg`)), pic = {}, todo = [...have]; await Promise.all(Array.from({ length: 8 }, async () => { for (let k; (k = todo.pop());) pic[k] = await small(`${dir}${k}.jpg`); }));
    const pairs = []; have.forEach((a, i) => have.slice(i + 1).forEach((b) => pairs.push([alike(pic[a], pic[b]), a, b]))); pairs.sort((a, b) => b[0] - a[0]); const L = pairs.slice(0, Math.max(+arg('closest', 8), pairs.filter((p) => p[0] >= ALIKE).length)), twins = pairs.filter((p) => p[0] >= ALIKE).length;
    if (gone.length) console.log(`\nFiles missing in planet-clips (film, still or narrow copy): ${gone.join(', ')}`);
    console.log(`\n${have.length} stills compared, ${pairs.length} pairs. Nearly the same picture: ${twins || 'none'}${L.length > twins ? `; the ${L.length} closest` : ''}`); for (const [s, a, b] of L) console.log(`- ${s.toFixed(2)}  ${a}: ${own[a]}  |  ${b}: ${own[b]}`);
    const sheet = arg('sheet'); if (sheet && L.length) execFileSync('montage', [...L.flatMap(([s, a, b]) => ['-label', `${a}  ${s.toFixed(2)}`, `${dir}${a}.jpg`, '-label', b, `${dir}${b}.jpg`]), '-tile', '4x', '-geometry', '420x+5+4', sheet]);
  }
  process.exitCode = S.length || none.length ? 1 : 0;
}
