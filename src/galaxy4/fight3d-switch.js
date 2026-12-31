// The switch for fights on the 3D stage (Brian, 2026-12-30: "Build it into the game"): off unless the player turns it on, and as long as it is off nothing of it is loaded and the fight is today's. Everything else is in fight3d.js.
const KEY = 'galaxy4.fight3d', q = new URLSearchParams(location.search); let mine = null; try { mine = JSON.parse(localStorage.getItem(KEY)); } catch { /* private window */ }
export const three = {
  on: q.has('fight3d') ? q.get('fight3d') !== '0' : !!mine, it: null, why: '', coming: null,
  // Loads the stage behind the page. deps: what it needs of the page.
  open(deps) { this.deps ??= deps; if (!this.on || this.it || this.coming) return this.coming; this.why = ''; return (this.coming = import('./fight3d.js').then(async (m) => { const it = new m.Fight3d(this.deps); await it.prepare(); if (this.on) this.it = it; else it.end(); }).catch((e) => this.fail(e)).finally(() => { this.coming = null; this.told?.(); })); },
  fail(e) { this.it?.end(); this.it = null; this.on = false; this.why = /webgl/i.test(e?.message ?? '') ? 'This browser cannot draw the 3D stage, so fights stay flat.' : 'The 3D stage did not load, so fights stay flat. Reload the page to try again.'; console.warn('3D fights off:', e?.message ?? e); this.told?.(); },
  set(v) { this.on = v; try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* only for this visit then */ } if (v) this.open(); else if (this.it && !this.it.busy) { this.it.end(); this.it = null; } this.told?.(); },
  html() { return `<div class="foes f3pick" role="group" aria-label="How fights look">${[[false, 'Flat', 'as they are now'], [true, '3D stage', 'a trial: Fire and Ice have their full looks, the other elements follow']].map(([v, n, l]) => `<button data-fight3="${+v}" aria-pressed="${this.on === v}"><b>${n}</b><small>${l}</small></button>`).join('')}</div><p class="soft f3why" ${this.why ? '' : 'hidden'}>${this.why}</p>`; },
};
three.told = () => { for (const b of document.querySelectorAll('[data-fight3]')) b.setAttribute('aria-pressed', !!+b.dataset.fight3 === three.on); for (const p of document.querySelectorAll('.f3why')) { p.textContent = three.why; p.hidden = !three.why; } };
