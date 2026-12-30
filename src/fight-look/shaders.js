// What the graphics card runs for the staged fight. Everything is flat: quads on one plane. Colours come out multiplied by their own opacity, so light (opacity 0) and solid things go through the same pass.
const HEAD = `#version 300 es
precision highp float;
`;
export const QUAD_VS = `${HEAD}
layout(location=0) in vec2 q; layout(location=1) in vec4 iA; layout(location=2) in vec4 iB; layout(location=3) in vec4 iC; layout(location=4) in vec4 iD;
uniform vec4 cam; uniform vec2 halfv, shift; uniform float band; out vec2 p; flat out vec4 B, C, D;
void main() { vec2 Q = q; if (band > .5) { float l = length(q); Q = q / l * (l > 1.5 ? 1.03 : iB.y > 4.5 ? .94 : max(0., 1. - 4.2 * iB.z)); } float c = cos(iB.x), s = sin(iB.x); vec2 w = Q * iA.zw; w = vec2(w.x * c - w.y * s, w.x * s + w.y * c) + iA.xy - cam.xy; float rc = cos(cam.w), rs = sin(cam.w); w = vec2(w.x * rc - w.y * rs, w.x * rs + w.y * rc) * cam.z + shift; gl_Position = vec4(w.x / halfv.x, -w.y / halfv.y, 0., 1.); p = Q; B = iB; C = iC; D = iD; }`;
export const QUAD_FS = `${HEAD}
in vec2 p; flat in vec4 B, C, D; uniform sampler2D noise, letters; uniform float T; out vec4 o;
float N(vec2 u) { return texture(noise, u).r; } float N2(vec2 u) { return texture(noise, u).b; }
vec3 fire(float h) { return mix(mix(vec3(.55, .05, .01), vec3(1., .33, .05), smoothstep(.05, .5, h)), vec3(1., .86, .52), smoothstep(.5, 1.15, h)); }
vec3 rainbow(float x) { return clamp(vec3(abs(x * 6. - 3.) - 1., 2. - abs(x * 6. - 2.), 2. - abs(x * 6. - 4.)), 0., 1.); }
void main() {
  int k = int(B.y + .5); float d = length(p), seed = D.x; vec3 c = C.rgb; float a = 0.; vec3 rgb = vec3(0.);
  if (k == 0) { float g = max(0., 1. - d); rgb = c * (g * g + pow(g, 6.) * B.z); }
  else if (k == 1) { float w = B.z, e = abs(d - 1. + w * 1.6), l = exp(-e * e / (w * w)); if (B.w > 0.) { float n = N(vec2(atan(p.y, p.x) * .4775 + seed, d * .35 - T * .1)); l *= mix(1., smoothstep(.3, .7, n) * 1.6, B.w); } rgb = c * l * step(d, 1.); }
  else if (k == 2) { float e = max(0., 1. - abs(p.x)); float v = exp(-p.y * p.y * 9. / max(.05, e)); rgb = mix(c, vec3(1.), v * v * .5) * v * e; }
  else if (k == 3) { float e = abs(p.x) * (p.x > 0. ? 1. : 1.7) + abs(p.y); float s = smoothstep(1., .9, e); float f = p.y > 0. ? .55 : 1.; f += .5 * smoothstep(.1, .0, abs(p.y)); rgb = c * f * s; a = C.a * s * .8; }
  else if (k == 4) { float n = N(p * .23 + seed + vec2(0., T * .05)) * .7 + N2(p * .5 - seed) * .3; float m = smoothstep(B.z, B.z + .35, n * (1.25 - d) * 1.55) * smoothstep(1., .6, d); if (B.w > .5) { float h = m * (1.3 - B.z) + n * .35; rgb = fire(h) * m * C.r; a = m * .35 * C.a; } else { rgb = c * m; a = m * C.a; } }
  else if (k == 5) { float w = fwidth(d) * B.z; float l = smoothstep(w, 0., abs(d - .985)); float an = dot(normalize(p + 1e-5), vec2(cos(B.w), sin(B.w))); rgb = c * l * smoothstep(D.y, 1., an); }
  else if (k == 6) { float r = d * 3.4; float disc = smoothstep(1., .94, r); float n = N(p * .5 + T * .012 + seed); float co = exp(-max(0., r - 1.) * 1.7); float an = atan(p.y, p.x) * .4775; float rays = N(vec2(an * 2., T * .02 + seed)) * N(vec2(an * 5., -T * .015)); rgb = ((mix(c, vec3(1., .97, .9), .45 + n * .35) * (1.5 + n * 1.2) + c * smoothstep(.5, 1., r) * 1.5) * disc + c * co * (.6 + rays * 2.6) * (1. - disc)) * B.z * smoothstep(1., .55, d); a = disc * min(1., B.z); }
  else if (k == 7) { float x = abs(p.x), y = abs(p.y); float f = exp(-y * 38.) * exp(-x * 3.2) + exp(-x * 38.) * exp(-y * 4.2) + .35 * exp(-abs(x - y) * 26.) * exp(-d * 6.); float g = max(0., 1. - d); rgb = mix(c, vec3(1.), min(1., f * 1.2)) * f * g * 1.7 + c * g * g * g * .7; }
  else if (k == 8) { vec2 uv = mix(D.xy, D.zw, p * .5 + .5); vec4 t = texture(letters, uv); rgb = c * t.r * t.a * C.a; a = t.a * C.a; }
  else if (k == 9) { float n = N(p * .3 + seed + T * .2); float e = d + (n - .5) * .35; float in_ = smoothstep(.62, .5, e); float rim = exp(-abs(e - .62) * 14.); rgb = c * rim * 1.3 * C.a; a = in_ * .95 * C.a; }
  else if (k >= 10) {
    float x = p.x * .5 + .5, y = p.y, asp = D.w, pw = D.y, q = B.z, tail = B.w; float m = smoothstep(tail - .12, tail + .03, x) * (1. - smoothstep(q - .012, q + .004, x)) * D.z; float hx = (q - x) * asp;
    if (m <= .001) { o = vec4(0.); return; }
    if (k == 10) { float n = N(vec2(x * asp * .045 - T * 1.9, y * .16 + seed)), n2 = N2(vec2(x * asp * .09 - T * 3.1, y * .3 - seed)); float w = .2 + .42 * smoothstep(0., .8, x) + .15 * pw; float yy = abs(y + (n - .5) * 1.1 * smoothstep(0., .15, x)); float b = smoothstep(w, 0., yy); float h = b * (.55 + n2 * .95) + exp(-abs(y) * 13.) * .55; rgb = fire(h) * smoothstep(.04, .5, h) * 1.25 + vec3(.5, .1, .02) * exp(-abs(y) * 3.2) * .35; a = 0.; }
    else if (k == 11) { float w = .62 * min(hx * .26, max(0., 1. - (hx - 3.) / 7.)); float sp = smoothstep(w, w - .07, abs(y)) * step(0., hx); float fac = y > .0 ? .5 : .95; fac += .7 * smoothstep(.09, 0., abs(y)); float cell = floor(x * asp * .5 - T * 7.), fx = fract(x * asp * .5 - T * 7.); float rr = N2(vec2(cell * .137 + seed, seed * 1.7)), ry = (rr - .5) * 1.5; float sh = smoothstep(1., .8, abs(fx - .5) * 2.4 + abs(y - ry) * 9.) * step(.42, rr); float mist = N(vec2(x * asp * .05 - T * .9, y * .3 + seed)) * exp(-abs(y) * 3.) ; rgb = mix(vec3(.25, .55, 1.), vec3(.92, .98, 1.), fac * .75) * sp * (.75 + fac * .5) + vec3(.75, .92, 1.) * sh * .9 + vec3(.2, .5, 1.) * mist * .75 + vec3(.6, .85, 1.) * exp(-abs(y) * 22.) * .55; a = sp * .5; }
    else if (k == 12) { float env = smoothstep(0., .12, x), s1 = sin(x * asp * .5 - T * 12. + seed * 9.) * .4 * env, s2 = -s1 * .8 + sin(x * asp * .23 - T * 7.) * .12; float n = N(vec2(x * asp * .06 - T * 1.3, y * .25 + seed)); float l1 = exp(-abs(y - s1) * 11.), l2 = exp(-abs(y - s2) * 11.); float lo = min(s1, s2), hi = max(s1, s2); float b = smoothstep(lo - .12, lo + .05, y) * smoothstep(hi + .12, hi - .05, y); rgb = vec3(.1, .8, .6) * (b * (.3 + n * .8)) + vec3(.55, 1., .86) * (l1 + l2 * .8) * (.55 + n * .7) + vec3(1.) * pow(l1, 4.) * .5; rgb += vec3(.05, .5, .4) * exp(-abs(y) * 3.) * .3; }
    else if (k == 13) { float yy = y / (.55 + .45 * x); float n = N(vec2(x * 1.1 - T * 2.6, yy * .35 + seed)); vec3 rb = rainbow(clamp(yy * .62 + .5, 0., 1.)); rgb = rb * smoothstep(.85, .1, abs(yy)) * (.25 + n * .95) * .8 + vec3(1., .9, .6) * exp(-abs(y) * 8.) * .8 + vec3(1.) * exp(-abs(y) * 24.) * 1.2; }
    else { float st = floor(T * 26.); float en = sin(x * 3.14159); float j = (N2(vec2(x * asp * .035, st * .37 + seed)) - .5) * 1.5 * en, j2 = (N2(vec2(x * asp * .05 + .5, st * .53 - seed)) - .5) * 2. * en; float d1 = abs(y - j), d2 = abs(y - j2); float ed = exp(-d1 * 8.) + exp(-d2 * 16.) * .7; float co = smoothstep(.13, .05, d1); rgb = vec3(.56, .27, 1.) * ed * (1. - co) * 1.5 + vec3(.9, .8, 1.) * exp(-abs(d1 - .14) * 26.) * .7 + vec3(.3, .1, .7) * exp(-abs(y) * 3.) * .35; a = co * .92 + exp(-d1 * 5.) * .3; }
    rgb *= m; a *= m; }
  if (k != 8 && k != 6 && k != 9 && k != 3 && k < 10) { if (k != 4) a = 0.; }
  o = vec4(rgb, a);
}`;
// One planet with everything that clings to it: light and night, cracks and flames of Burn, the ice shell of Armour, the ring of a Charge, what Health is left, and the moment it goes dark.
export const REACH = 2.2; // how far beyond its rim a planet's own effects reach, in radii
export const PLANET_VS = `${HEAD}
layout(location=0) in vec2 q; uniform vec4 cam, at; uniform vec2 halfv, shift; out vec2 p;
void main() { vec2 w = q * at.z * ${REACH.toFixed(1)} + at.xy - cam.xy; float rc = cos(cam.w), rs = sin(cam.w); w = vec2(w.x * rc - w.y * rs, w.x * rs + w.y * rc) * cam.z + shift; gl_Position = vec4(w.x / halfv.x, -w.y / halfv.y, 0., 1.); p = q * ${REACH.toFixed(1)}; }`;
export const PLANET_FS = `${HEAD}
in vec2 p; uniform sampler2D pic, noise; uniform vec4 frames; uniform vec3 grid; // frames: column and row of two pictures; grid: cells across, rows kept, mix
uniform float T, seed, burn, plate, charge, hurt, dark, crack, hp, was, wind, front; uniform vec3 tint, team, glare; uniform vec2 sun, foe, blow; out vec4 o;
float N(vec2 u) { return texture(noise, u).r; } float R(vec2 u) { return texture(noise, u).g; } float N2(vec2 u) { return texture(noise, u).b; }
vec3 fire(float h) { return mix(mix(vec3(.5, .04, .01), vec3(1., .33, .05), smoothstep(.05, .5, h)), vec3(1., .88, .56), smoothstep(.5, 1.15, h)); }
void main() {
  float d = length(p); vec2 n2 = p / max(d, 1e-4); float an = atan(p.x, -p.y) / 6.28318; if (an < 0.) an += 1.; float lit = 1. - dark; vec3 rgb = vec3(0.); float a = 0.; float px = fwidth(d);
  float body = smoothstep(1. + px, 1. - px, d);
  if (body > 0.) {
    vec2 uv = p * .4417 + .5; vec4 s = mix(texture(pic, (frames.xy + uv) / grid.xy), texture(pic, (frames.zw + uv) / grid.xy), grid.z); vec3 c = s.rgb;
    float z = sqrt(max(0., 1. - d * d)); vec3 nn = vec3(p, z); float day = dot(nn, normalize(vec3(sun, .55))); c = c * c * (1.5 - c * .5); c *= .16 + .92 * smoothstep(-.3, .85, day);
    float rim = pow(1. - z, 2.5); c += tint * rim * .4 * lit; c += glare * smoothstep(.1, 1., dot(nn, normalize(vec3(foe, .1)))) * (.12 + rim * .8);
    vec2 sp = p / (.6 + .4 * z) * .24 + seed; float cr = max(R(sp * 1.25), R(sp * 2.6 + .3) * .8), n = N(sp * 1.7 + vec2(0., -T * .04));
    float b = clamp(burn, 0., 1.); if (b > .01) { float e = smoothstep(.84 - b * .24, 1.2 - b * .14, cr * .85 + n * .4); c = mix(c, c * vec3(.75, .5, .42), b * .6); c += fire(e * (.35 + n * .8)) * e * 1.25; c += vec3(1., .25, .04) * rim * b * .8; }
    float f = clamp(plate, 0., 1.); if (f > .01) { float fr = smoothstep(.75 - f * .5, 1.05, d + (N2(sp * 2.) - .5) * .6); c = mix(c, vec3(.72, .88, 1.) * (.45 + .75 * smoothstep(-.4, .8, day)), fr * .75 * f); }
    vec3 dead = vec3(dot(c, vec3(.3, .5, .2))) * vec3(.5, .55, .7) * .75 + vec3(.1, .12, .17) * rim + tint * smoothstep(.78, .98, cr) * .3 * (.6 + .4 * sin(T * 1.3 + seed * 9.)); c = mix(c, dead, dark);
    if (crack > 0.) { float k = smoothstep(1. - crack * .85, 1.02 - crack * .6, cr + n * .25); c = mix(c * (1. - crack * .7), vec3(1., .9, .72) * 2.2, k); }
    c = mix(c, vec3(1., .98, .95), hurt * .7 * smoothstep(-.5, 1., dot(p, -blow)));
    rgb = c; a = 1.; rgb *= body; a *= body;
  }
  if (lit > .01) {
    float g = exp(-max(0., d - 1.) * 4.5) * (1. - body); rgb += tint * g * (.32 + wind * .9) * lit;
    if (wind > .01) { float s = abs(d - (1.9 - wind * .85)); rgb += tint * exp(-s * 16.) * wind * (1. - body) * .8; }
    float b = clamp(burn, 0., 1.4); if (b > .02) { vec2 u = vec2(p.x * .5 + seed, p.y * .34 + T * .75); float n = N(u + (N2(u * .6) - .5) * .12) * .62 + N2(u * 1.3 + vec2(0., T * .6)) * .48; float up = smoothstep(.95, -.9, p.y / max(d, .001)); float len = mix(.16, 1.05, up * up) * (.35 + b * .75); float h = n * 1.45 - .12 - (d - .97) / len; h *= smoothstep(.8, 1.0, d) * smoothstep(2.18, 1.5, d); float m = smoothstep(.12, .62, h); rgb = rgb * (1. - m * .55) + fire(h * 1.25) * m * min(1., b * 2.6) * 1.35 * lit; }
    float w = .034 + front * .012; float ring = smoothstep(w + px, w - px, abs(d - 1.17)); if (ring > 0.) { vec3 rc = an < hp ? mix(team, vec3(1.), .1) : an < was ? vec3(1., .5, .3) : vec3(.05, .06, .1); float ra = ring * lit; rgb = mix(rgb, rc, ra * .95); a = mix(a, 1., ra * .8); }
    if (charge > .5) { for (float i = 0.; i < min(charge, 3.); i++) { float r = 1.31 + i * .13; float seg = fract(an * 7. + T * (mod(i, 2.) < .5 ? .5 : -.5)); float l = exp(-pow((d - r) * 24., 2.)) * smoothstep(.0, .1, seg) * smoothstep(.72, .55, seg); rgb += vec3(1., .82, .36) * l * 1.35; } }
    if (plate > .01) { float s = min(1., plate); float q = 1.0472, t = atan(p.y, p.x) + T * .12 + seed; float he = d * cos(mod(t, q) - q * .5) / 1.36; float cell = floor(t / q); float e = exp(-abs(he - 1.) * (34. - s * 20.)); float fill = smoothstep(1., .97, he) * smoothstep(.72, 1., he); float gl = N2(p * .5 + cell * .31 + T * .015); rgb += vec3(.42, .72, 1.) * e * (.5 + s) + vec3(.5, .8, 1.) * fill * (.1 + .42 * s * smoothstep(.45, .8, gl)); rgb += vec3(1.) * exp(-abs(he - 1.) * 60.) * smoothstep(.55, .9, gl) * s; }
    if (hurt > .01) rgb += vec3(1., .95, .9) * exp(-abs(d - 1.) * 9.) * hurt * .8 * smoothstep(-.5, .9, dot(n2, -blow));
  }
  if (crack > 0.) { float ray = R(vec2(an * 1.6 + seed, .3)); rgb += vec3(1., .95, .85) * exp(-max(0., d - 1.) * 3.5) * crack * (.4 + ray * 1.4) * (1. - body); }
  o = vec4(rgb, a);
}`;
export const FULL_VS = `${HEAD}
layout(location=0) in vec2 q; out vec2 u; void main() { u = q * .5 + .5; gl_Position = vec4(q, 0., 1.); }`;
// The painting behind it all: moved less than what stands before it, and its two halves breathe with whoever is winning.
export const SKY_FS = `${HEAD}
in vec2 u; uniform sampler2D pic, noise; uniform vec4 view; uniform vec4 crop; uniform vec3 lead; uniform float T, dim; out vec4 o; // view: shift x, y, zoom, roll; crop: scale and middle; lead: direction of our side, lead
void main() { vec2 q = u - .5; q.y = -q.y; float c = cos(view.w), s = sin(view.w); vec2 r = vec2(q.x * c - q.y * s, q.x * s + q.y * c); vec2 v = r * crop.xy / view.z + view.xy + .5; float n = texture(noise, v * .55 + T * .004).r; v += (vec2(n, texture(noise, v * .5 - T * .005 + .4).r) - .5) * .012; vec3 col = texture(pic, v).rgb; float side = dot(q, lead.xy) * 2.; float hot = smoothstep(.12, .5, max(col.r, col.b)); col *= dim * (1. + lead.z * side * .55) * (1. + hot * (.25 + .5 * n * sin(T * .7 + v.y * 5.))); o = vec4(col, 1.); }`;
export const DOWN_FS = `${HEAD}
in vec2 u; uniform sampler2D pic; uniform vec2 px; out vec4 o; void main() { vec3 c = (texture(pic, u + px * vec2(-1., -1.)).rgb + texture(pic, u + px * vec2(1., -1.)).rgb + texture(pic, u + px * vec2(-1., 1.)).rgb + texture(pic, u + px).rgb) * .25; float l = max(c.r, max(c.g, c.b)); o = vec4(c * smoothstep(.75, 1.6, l), 1.); }`;
export const BLUR_FS = `${HEAD}
in vec2 u; uniform sampler2D pic; uniform vec2 px; out vec4 o; void main() { vec3 c = texture(pic, u).rgb * .227; c += (texture(pic, u + px * 1.385).rgb + texture(pic, u - px * 1.385).rgb) * .316; c += (texture(pic, u + px * 3.231).rgb + texture(pic, u - px * 3.231).rgb) * .0703; o = vec4(c, 1.); }`;
// Last pass: shock waves bend the picture, bright things glow, edges darken, a hold drains the colour, a flash lights everything.
export const LAST_FS = `${HEAD}
in vec2 u; uniform sampler2D pic, glow; uniform vec4 shocks[3]; uniform vec2 size; uniform float bloom, grey, punch; uniform vec4 flash, edge; out vec4 o;
void main() { vec2 v = u, add = vec2(0.); for (int i = 0; i < 3; i++) { vec4 s = shocks[i]; if (s.w <= 0.) continue; vec2 d = (u - s.xy) * size; float l = length(d), e = (l - s.z) / (18. + s.z * .16); add -= d / max(l, 1.) * exp(-e * e) * s.w * e; } v += add / size;
  vec3 c; if (punch > .002) { vec2 r = (v - .5) * punch * .02; c = vec3(texture(pic, v + r).r, texture(pic, v).g, texture(pic, v - r).b); } else c = texture(pic, v).rgb;
  if (bloom > 0.) c += texture(glow, v).rgb * bloom; float g = dot(c, vec3(.3, .55, .15)); c = mix(c, vec3(g) * vec3(.92, .96, 1.1), grey * smoothstep(1.1, .4, g)); vec2 q = (u - .5) * 2.; float vg = smoothstep(.55, 1.5, length(q * vec2(.95, .9))); c *= 1. - vg * .7; c += edge.rgb * edge.a * smoothstep(.55, 1.25, length(q)); c = mix(c, flash.rgb, flash.a); float m = max(c.r, max(c.g, c.b)); if (m > .8) { c *= (.8 + .2 * (1. - exp(-(m - .8) * 4.))) / m; c = mix(c, vec3(max(c.r, max(c.g, c.b))), smoothstep(1.3, 7., m) * .8); } c = mix(c, c * c * (3. - 2. * c), .4); c += (fract(sin(dot(u, vec2(12.9898, 78.233))) * 43758.5) - .5) / 255.; o = vec4(c, 1.); }`;
