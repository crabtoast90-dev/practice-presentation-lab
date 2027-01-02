// Fights are shown on the 3D stage (Brian, 2027-01-01: "we can move forward with the 3D combat as what we plan to ship"). This loads it behind the page; everything else is in fight3d.js. There is no switch any more: whoever once chose "Flat" gets the stage too.
// The flat fight (view.js) stays, FROZEN, only for when the stage cannot show a fight: a browser that cannot draw it, the stage itself not there yet, a graphics card that stopped (a late globe is stood in for, fight3d.js). Nobody keeps it up: nothing new needs a flat look, and the two need not look alike. Whether it goes altogether is Brian's word before shipping (SHIPPING.md).
// For testing: ?fight3d=0 shows every fight flat. With ?test the clock stands still between steps and the stage is loaded only if asked for (?test&fight3d). The look tests that run the game in a frame (walled off from kept games, __walled) keep the page as it was scored.
const q = new URLSearchParams(location.search), WAIT = [3, 20, 60]; // seconds before the stage is tried again after it failed, the first, the second and the third time in a row
try { localStorage.removeItem('galaxy4.fight3d'); } catch { /* private window */ }
export const three = {
  on: q.has('fight3d') ? q.get('fight3d') !== '0' : !q.has('test') && !window.__walled, it: null, coming: null, tries: 0, flat: [], shown: [], // for the debug report, one line a fight: why it was shown flat, how it ran on the stage
  // deps: what it needs of the page.
  open(deps) {
    this.deps ??= deps; if (!this.on || this.it || this.coming) return this.coming; let it = null;
    return (this.coming = import('./fight3d.js').then(async (m) => { it = new m.Fight3d(this.deps); it.onlost = (e) => { it.broken = e; if (this.it === it) this.fail(e); }; it.onflat = (e) => this.flat.push(e); it.onshown = (e) => this.shown.push(e); await it.prepare(); if (it.broken) throw it.broken; this.it = it; }).catch((e) => { it?.end(); this.fail(e); }).finally(() => { this.coming = null; }));
  },
  // It did not load, or the card stopped (phones take it away from a page that was in the background). A fight that is on goes on flat from where it stands, and the stage is made anew, unless this browser cannot draw it at all.
  fail(e) {
    const it = this.it; this.it = null; if (it) { if (it.fights) this.tries = 0; if (it.busy) it.give(e); it.end(); } console.warn('3D fights:', e?.message ?? e); this.why = e?.message ?? String(e);
    if (/creating webgl/i.test(this.why) || this.tries >= WAIT.length) { this.on = false; return; } const again = () => { if (document.hidden) document.addEventListener('visibilitychange', again, { once: true }); else setTimeout(() => this.open(), WAIT[this.tries++] * 1000); }; again();
  },
  // A fight begins before the stage is there.
  miss() { if (this.on) this.flat.push(this.coming ? 'the stage was not open yet' : 'the stage was being made anew'); },
};
