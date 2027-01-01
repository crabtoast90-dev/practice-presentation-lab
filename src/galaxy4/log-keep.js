// The log on this device: each entry is put into the browser's own storage once, as it is made, so nothing is ever written twice and closing the page loses nothing. And the one button that hands a log over, as a file, by the phone's own share sheet or as a download. Nothing is ever sent by itself.
// The game that is kept (KEEP in main.js) remembers how many entries belong to it. Taken up again, whatever was written after that moment is dropped, because it no longer happened.
import { fileOf, headOf } from './log.js';
import * as R from './game.js';

const LAST = 'galaxy4.finished', NAME = 'galaxy4.name', HOOKS = ['go', 'seed', 'first', 'year', 'bot', 'notips', 'test', 'q', 'debug', 'foes', 'size', 'rivals', 'elements', 'freeze', 'works']; // only hooks of the game are written down, never the rest of an address
const day = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, nth = (n) => n + (['th', 'st', 'nd', 'rd'][n] ?? 'th'), cap = (t) => t[0].toUpperCase() + t.slice(1), clean = (t) => t.replace(/[^\p{L}\p{N} '-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 24), esc = (t) => t.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
// The storage. A phone may close it behind the page's back, so it is opened again when it is found shut; where there is none, everything stays in memory and with the kept game.
let db = null; const open = () => (db ??= new Promise((ok) => { try { const o = indexedDB.open('galaxy4.log', 1); o.onupgradeneeded = () => o.result.createObjectStore('rows'); o.onsuccess = () => { o.result.onclose = o.result.onversionchange = () => { db = null; }; ok(o.result); }; o.onerror = o.onblocked = () => ok(null); } catch { ok(null); } }));
const rows = async (mode, f) => { for (let i = 0; i < 2; i++) { const d = await open(); if (!d) return null; try { return f(d.transaction('rows', mode).objectStore('rows')); } catch { db = null; } } return null; };
const all = (id) => IDBKeyRange.bound([id, 0], [id, Infinity]), asked = (r) => new Promise((ok) => { r.onsuccess = () => ok(r.result); r.onerror = () => ok(null); });
const rowsOf = async (id) => { const L = await rows('readonly', (s) => Promise.all([asked(s.getAllKeys(all(id))), asked(s.getAll(all(id)))])).catch(() => null); return new Map(L?.[0] && L[1] ? L[0].map((k, i) => [k[1], L[1][i]]) : []); };
const inOrder = (m) => [...m].sort((a, b) => a[0] - b[0]).map((x) => x[1]);

// quiet: a game that is only a test keeps nothing on the device. touch: a phone. store, save: small things in localStorage. where: the names of the levels and sizes of map.
export function makeKeep({ quiet, touch, store, save, q, FOES, SIZES }) {
  let id = null, mem = new Map(), had = 0, hold = null, said = '', busy = false, player = store(NAME, ''); const hooks = Object.fromEntries(HOOKS.filter((k) => q.has(k)).map((k) => [k, q.get(k)]));
  const wait = new Map(); // entries the storage has not yet confirmed: they go with the kept game, so that closing the page this very moment loses none
  const edit = (f) => { if (!quiet()) rows('readwrite', f).catch(() => {}); };
  const K = {
    day, get id() { return id; },
    // A new log, or that of a kept game { id, n } with its first n entries. kept: a game that can still be taken up again. All other logs go.
    begin(old, kept) { mem = new Map(); wait.clear(); hold = null; said = ''; had = old?.n ?? 0; id = old?.id ?? Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36); if (old) { edit((s) => s.delete(IDBKeyRange.bound([id, had], [id, Infinity]))); for (const [n, text] of old.late ?? []) if (n < had) { mem.set(n, text); K.put(text, n); } } else { const stay = new Set([id, kept, store(LAST, null)?.id]); edit((s) => { const c = s.openKeyCursor(); c.onsuccess = () => { const r = c.result; if (!r) return; if (!stay.has(r.key[0])) s.delete(r.key); r.continue(); }; }); } return had; },
    write(text, n) { mem.set(n, text); K.put(text, n); },
    put(text, n) { if (quiet()) return; const to = id; wait.set(n, text); edit((s) => { if (to !== id) { s.put(text, [to, n]); return; } const now = [...wait]; for (const [k, x] of now) s.put(x, [to, k]); /* with whatever was not taken last time */ s.transaction.oncomplete = () => { if (to === id) for (const [k] of now) wait.delete(k); }; s.transaction.commit?.(); }); },
    // What a kept game remembers of its log.
    note: (n) => ({ id, n, late: [...wait] }),
    head: (G) => { const F = R.final(G), my = F.findIndex((x) => !x.side); return headOf(G, { hooks, date: day(), on: touch ? 'phone' : 'laptop', finished: !!G.over, year: +G.t.toFixed(1), place: my + 1, standing: F.map((x) => [x.side ? G.sys[x.side].name : 'You', x.score]) }); },
    finish(G) { if (!quiet()) { const o = { id, head: K.head(G) }; if (!save(LAST, { ...o, late: [...wait] })) save(LAST, o); } },
    last: () => (quiet() ? null : store(LAST, null)),
    // Everything is made ready while the button is only being shown: a phone opens its share sheet only straight from a press.
    ready(G) {
      const l = G ? { id, head: K.head(G) } : K.last(), ours = G ? mem : new Map(l?.late ?? []); said = ''; hold = l && { head: l.head, now: !!G, lines: G && !had ? inOrder(mem) : null }; if (!hold || hold.lines) return; const h = hold;
      h.wait = (quiet() ? Promise.resolve(new Map()) : rowsOf(l.id)).then((m) => { h.lines = inOrder(new Map([...m, ...ours])); if (!h.lines.length && !h.now && hold === h) { save(LAST, null); document.querySelector('.logBox')?.remove(); } }); // a last game whose log is no longer there is not offered
    },
    file() { const h = hold.head; return new File([fileOf({ ...h, name: player }, hold.lines)], `open-galaxy-4 ${player} ${h.date} ${SIZES[h.map.size].name} ${FOES[h.rivals].name} ${h.finished ? nth(h.place) : `stopped year ${Math.floor(h.year)}`}.txt`, { type: 'text/plain' }); },
    html: () => (hold ? `<div class="logBox">${inner()}</div>` : ''),
    // A press on one of its buttons. Says whether it was one.
    async press(a, sheet) {
      if (!['log', 'logName', 'logAsk'].includes(a)) return; const box = sheet.querySelector('.logBox'), show = (h) => { box.innerHTML = h; };
      if (!box || busy) return; if (a === 'logAsk' || (a === 'log' && !player)) { show(ask()); box.querySelector('input').focus(); return; }
      if (a === 'logName') { const n = clean(box.querySelector('input').value); if (!n) return box.querySelector('input').focus(); player = n; save(NAME, n); }
      const h = hold; busy = true; let how = ''; try { if (!h.lines) await h.wait; if (hold !== h) return; how = h.lines.length ? await give(K.file(), touch) : null; } catch { how = null; } finally { busy = false; } if (how && hold.head.finished && !quiet()) save(LAST, null); /* handed over: no need to offer it again */ said = how === null ? 'That did not work. Press once more.' : how === 'share' ? 'Handed over. You can do it again.' : how ? `Saved among your downloads as “${how}”.` : 'Nothing was saved.'; if (hold === h) show(inner());
    },
  };
  const ask = () => `<form data-log><label for="logWho">Your first name, so we know whose game it is. Asked once, kept on this device.</label><input id="logWho" autocomplete="given-name" maxlength="24" value="${esc(player)}"><button class="main" data-act="logName">${player ? 'Save the log with this name' : 'Save the log'}</button></form>`;
  const inner = () => { const h = hold.head, n = player; return `${hold.now ? '' : `<p>Your last finished game, ${nth(h.place)} on ${h.date}, has not been saved yet.</p>`}<button data-act="log">Save this game's log</button><p class="soft">${said || `One file with every decision of this game${h.finished ? '' : ' so far'}, for ${touch ? 'your Google Drive or a message' : 'your downloads'}. Nothing is sent by itself.`}${n ? ` <button class="quiet" data-act="logAsk">Played by ${esc(n)}. Change</button>` : ''}</p>`; };
  return K;
}
// Hands a file over. Returns 'share', the name of the download, or '' when the player closed the share sheet.
async function give(file, touch) {
  if (touch && navigator.canShare?.({ files: [file] })) try { await navigator.share({ files: [file] }); return 'share'; } catch (e) { if (e.name === 'AbortError' || e.name === 'InvalidStateError') return ''; /* closed, or already open */ }
  const a = document.createElement('a'), u = URL.createObjectURL(file); a.href = u; a.download = file.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); return file.name;
}
