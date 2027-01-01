// The game must not die from its picture (Brian, 2026-12-31: zooming out threw the camera out of the world, the drawing stopped with an error, and no further picture was ever asked for).
// Every picture of the map goes through picture(): one that fails is written down for the debug panel and drawn again at once, with everything that is kept painted thrown away.
//   The camera has lost its place: back to where the last good picture was.
//   Something on the map cannot be drawn: for some seconds only that piece is left out, then the whole is tried again.
//   Even that fails: back to the last good view, and a pause between tries.
//   It takes too long, twice in a row: the next one waits three times as long as it took, so that buttons answer and the years go on in between.
// What a picture that never ends would do cannot be helped from here: the page has one pair of hands.
export const GUARD = { slow: 400, rest: 4000, careful: 5000 }; // milliseconds: a picture that is too slow, the longest pause after one, how long the careful way is kept (six times as long after a piece was left out)
const PIECES = ['ways', 'route', 'stops', 'trail', 'nodes', 'node', 'still', 'light', 'comets', 'earns', 'marks', 'found', 'pointAt', 'system', 'sparks', 'speak', 'title', 'arena'], sound = (c) => Number.isFinite(c.x + c.y + c.z) && c.z > 0;

export function guard(view, { tell, test = false }) {
  let good = null, fails = 0, slow = 0, rest = 0, careful = 0; const now = () => performance.now();
  // Nothing half painted stays: not on the map, not on what is kept (keep.js).
  const forget = (all = false) => {
    view.c.width = view.c.width; /* clears it, and every setting left open on it */ for (const k of [view.lanes, view.places, view.smalls]) k.c.width = 1; view.lanes.key = view.places.key = null; view.lanes.w = view.places.w = 0; view.smalls.cell = 0; view.smalls.all.clear(); view.were = []; view.edge = view.mapping = 0; view.names = null;
    if (all) { view.glows = {}; view.tails = view.hole = null; view.discOf = view.fogOf = null; view.strips.all.clear(); }
  };
  // Each piece by itself: one that fails is left out and written down, the others are drawn.
  const pieces = (m, dt) => {
    const own = PIECES.filter((k) => Object.hasOwn(view, k)).map((k) => [k, view[k]]); for (const k of PIECES) { const f = view[k]; view[k] = function (...a) { const g = this.g, t = g.getTransform(); try { return f.apply(this, a); } catch (e) { careful = now() + GUARD.careful * 6; tell(e, `left out: ${k}`); g.setTransform(t); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.setLineDash([]); return k === 'trail' ? [0, 0] : undefined; } }; }
    try { view.draw(m, dt); } finally { for (const k of PIECES) delete view[k]; for (const [k, f] of own) view[k] = f; }
  };
  const back = () => { if (good) Object.assign(view.cam, good, { goal: null }); else Object.assign(view.cam, { x: 0, y: 0, z: 6, goal: null }); };
  const where = () => `zoom ${view.cam.z}, at ${view.cam.x}, ${view.cam.y}`, lost = () => { const c = { ...view.cam }; back(); tell(new Error('The camera lost its place'), `zoom ${c.z}, at ${c.x}, ${c.y}`); forget(); };
  // A browser that takes the map's canvas away (its graphics card was reset) gives it back empty.
  view.c.addEventListener('contextlost', () => tell(new Error('The browser took the picture of the map away'))); view.c.addEventListener('contextrestored', () => forget(true));
  return function picture(m, dt) {
    const t = now(); if (t < rest) { view.time += dt; return false; } // the last picture stays
    try { if (!m.hidden && !sound(view.cam)) lost(); if (t < careful) pieces(m, dt); else view.draw(m, dt); }
    catch (e) { // once more at once, so that nobody sees an empty map
      tell(e, where()); forget(); careful = now() + GUARD.careful; try { if (!sound(view.cam)) back(); pieces(m, 0); } catch (e) { tell(e, where()); forget(); back(); rest = now() + Math.min(2000, 150 * ++fails); return false; }
    }
    fails = 0; if (m.hidden) return true; good = { x: view.cam.x, y: view.cam.y, z: view.cam.z }; const cost = now() - t; slow = cost > GUARD.slow ? slow + 1 : 0;
    if (slow > 1 && !test) { rest = now() + Math.min(GUARD.rest, cost * 3); tell(new Error('The map is slow to draw, so it is drawn less often'), `${Math.round(cost)} ms, ${where()}`, true /* nothing is broken: no error */); } return true;
  };
}
