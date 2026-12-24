// Version K: the lane. Every press she will be asked for travels along it toward a mark at a steady speed, so the gaps between the diamonds are the gaps
// between the presses. It only shows what main.js planned. items: { key, bar (its first press), beats (from the first press), name, kind: '' | 'drop' | 'fin' | 'call', color, state: ['hit' | 'miss'] }
export function createLane(el, D) {
  el.innerHTML = '<div class="ln-ticks"></div><div class="ln-in"></div><div class="ln-mark"></div>'; const [ticks, inn, mark] = el.children, live = new Map(); let base = 0, flashT = null;
  function draw(items, bar, tall, mid) { // mid = the mark stands nearer the fighters
    const w = el.clientWidth, X = w / (tall ? 8 : 11), at = Math.round(w * (mid ? 0.3 : tall ? 0.15 : 0.16)), x = (b) => (b - base) * 4 * X; if (bar - base > 40 || bar < base) { base = Math.floor(bar); for (const e of live.values()) e.el.dataset.sig = ''; }
    const keep = new Set();
    for (const it of items) {
      if ((it.bar - bar) * 4 * X > w || (it.bar + it.beats.at(-1) / 4 - bar) * 4 * X < -at - 80) continue; keep.add(it.key); let o = live.get(it.key);
      if (!o) { o = { el: document.createElement('div') }; inn.append(o.el); live.set(it.key, o); }
      const sig = `${it.kind}|${it.name}|${X.toFixed(2)}|${base}|${it.color}`; if (o.el.dataset.sig !== sig) { o.el.dataset.sig = sig; o.el.className = `ln-it ${it.kind}`; o.el.style.cssText = `left:${x(it.bar).toFixed(1)}px;width:${(it.beats.at(-1) * X).toFixed(1)}px;--c:${it.color}`; o.el.innerHTML = `<b class="cond">${it.name}</b>${it.beats.map((b, i) => `<i style="left:${(b * X).toFixed(1)}px"${i === it.beats.length - 1 && it.kind !== 'call' ? ' class="last"' : ''}></i>`).join('')}`; o.n = -1; }
      const n = (it.state || []).join(); if (o.n !== n) { o.n = n; o.el.querySelectorAll('i').forEach((i, k) => { i.classList.toggle('hit', it.state?.[k] === 'hit'); i.classList.toggle('miss', it.state?.[k] === 'miss'); }); o.el.classList.toggle('broken', !!it.state?.includes('miss')); }
    }
    for (const [k, o] of live) if (!keep.has(k)) { o.el.remove(); live.delete(k); }
    inn.style.transform = `translateX(${(at - x(bar)).toFixed(2)}px)`; mark.style.left = at + 'px'; ticks.style.backgroundSize = `${X}px 100%`; ticks.style.transform = `translateX(${(at - (((bar * 4) % 4) + 4) * X).toFixed(2)}px)`;
  }
  function flash(kind) { mark.dataset.k = kind; clearTimeout(flashT); mark.classList.remove('go'); void mark.offsetWidth; mark.classList.add('go'); }
  return { draw, flash, clear() { for (const o of live.values()) o.el.remove(); live.clear(); } };
}
