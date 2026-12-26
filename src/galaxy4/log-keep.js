// The log on this device: each entry is put into the browser's own storage once, as it is made, so nothing is ever written twice and closing the page loses nothing. And the one button that hands a log over, as a file, by the phone's own share sheet or as a download. Nothing is ever sent by itself.
// The game that is kept (KEEP in main.js) remembers how many entries belong to it. Taken up again, whatever was written after that moment is dropped, because it no longer happened.
import { fileOf, headOf } from './log.js';
import * as R from './game.js';

const LAST = 'galaxy4.finished', NAME = 'galaxy4.name', HOOKS = ['go', 'seed', 'first', 'year', 'bot', 'notips', 'test', 'q', 'debug', 'foes', 'size', 'rivals', 'probe']; // only hooks of the game are written down, never the rest of an address
const day = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, nth = (n) => n + (['th', 'st', 'nd', 'rd'][n] ?? 'th'), cap = (t) => t[0].toUpperCase() + t.slice(1), clean = (t) => t.replace(/[^\p{L}\p{N} '-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 24), esc = (t) => t.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
let db = null; const open = () => (db ??= new Promise((ok) => { try { const o = indexedDB.open('galaxy4.log', 1); o.onupgradeneeded = () => o.result.createObjectStore('rows'); o.onsuccess = () => ok(o.result); o.onerror = o.onblocked = () => ok(null); } catch { ok(null); } }));
const all = (id) => IDBKeyRange.bound([id, 0], [id, Infinity]);
const rowsOf = async (id) => { const d = await open(); return d ? new Promise((ok) => { const r = d.transaction('rows').objectStore('rows').getAll(all(id)); r.onsuccess = () => ok(r.result); r.onerror = () => ok([]); }) : []; };

// quiet: a game that is only a test keeps nothing on the device. touch: a phone. store, save: small things in localStorage. where: the names of the levels and sizes of map.
export function makeKeep({ quiet, touch, store, save, q, FOES, SIZES }) {
  let id = null, mem = [], had = 0, hold = null, said = ''; const hooks = Object.fromEntries(HOOKS.filter((k) => q.has(k)).map((k) => [k, q.get(k)]));
  const wait = new Map(); // entries the storage has not yet confirmed: they go with the kept game, so that closing the page this very moment loses none
  const edit = (f) => { if (!quiet()) open().then((d) => { try { if (d) f(d.transaction('rows', 'readwrite').objectStore('rows')); } catch { /* full, or gone: the log of this visit is still in memory */ } }); };
  const K = {
    day, get id() { return id; },
    // A new log, or that of a kept game { id, n } with its first n entries. kept: a game that can still be taken up again. All other logs go.
    begin(old, kept) { mem = []; wait.clear(); hold = null; said = ''; had = old?.n ?? 0; id = old?.id ?? Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36); if (old) { edit((s) => s.delete(IDBKeyRange.bound([id, had], [id, Infinity]))); for (const [n, text] of old.late ?? []) if (n < had) K.put(text, n); } else { const stay = new Set([id, kept, store(LAST, null)?.id]); edit((s) => { const c = s.openKeyCursor(); c.onsuccess = () => { const r = c.result; if (!r) return; if (!stay.has(r.key[0])) s.delete(r.key); r.continue(); }; }); } return had; },
    write(text, n) { mem.push(text); K.put(text, n); },
    put(text, n) { if (quiet()) return; const to = id; wait.set(n, text); edit((s) => { s.put(text, [to, n]); s.transaction.oncomplete = () => { if (to === id) wait.delete(n); }; s.transaction.commit?.(); }); },
    // What a kept game remembers of its log.
    note: (n) => ({ id, n, late: [...wait] }),
    head: (G) => { const F = R.final(G), my = F.findIndex((x) => !x.side); return headOf(G, { hooks, date: day(), on: touch ? 'phone' : 'laptop', finished: !!G.over, year: +G.t.toFixed(1), place: my + 1, standing: F.map((x) => [x.side ? G.sys[x.side].name : 'You', x.score]) }); },
    finish(G) { if (!quiet()) save(LAST, { id, head: K.head(G) }); },
    last: () => (quiet() ? null : store(LAST, null)),
    // Everything is made ready while the button is only being shown: a phone opens its share sheet only straight from a press.
    ready(G) { const l = G ? { id, head: K.head(G) } : K.last(), mine = G ? mem : null, from = G ? had : 0; hold = l && { ...l, now: !!G, lines: mine && !from ? mine : null }; if (hold && !hold.lines) { const h = hold; h.wait = rowsOf(l.id).then((r) => { h.lines = !r.length && mine ? mine : r; }); } said = ''; },
    file() { const name = store(NAME, ''), h = hold.head; return new File([fileOf({ ...h, name }, hold.lines)], `open-galaxy-4 ${name} ${h.date} ${SIZES[h.map.size].name} ${FOES[h.rivals].name} ${h.finished ? nth(h.place) : `stopped year ${Math.floor(h.year)}`}.txt`, { type: 'text/plain' }); },
    html: () => (hold ? `<div class="logBox">${inner()}</div>` : ''),
    // A press on one of its buttons. Says whether it was one.
    async press(a, sheet) {
      if (!['log', 'logName', 'logAsk'].includes(a)) return; const box = sheet.querySelector('.logBox'), show = (h) => { box.innerHTML = h; };
      if (a === 'logAsk' || (a === 'log' && !store(NAME, ''))) { show(ask()); box.querySelector('input').focus(); return; }
      if (a === 'logName') { const n = clean(box.querySelector('input').value); if (!n) return box.querySelector('input').focus(); save(NAME, n); }
      if (!hold.lines) await hold.wait; const how = await give(K.file(), touch); if (how && hold.head.finished && !quiet()) save(LAST, null); /* handed over: no need to offer it again */ said = how === 'share' ? 'Handed over. You can do it again.' : how ? `Saved among your downloads as “${how}”.` : 'Nothing was saved.'; show(inner());
    },
  };
  const ask = () => `<form data-log><label for="logWho">Your first name, so we know whose game it is. Asked once, kept on this device.</label><input id="logWho" autocomplete="given-name" maxlength="24" value="${esc(store(NAME, ''))}"><button class="main" data-act="logName">Save the log</button></form>`;
  const inner = () => { const h = hold.head, n = store(NAME, ''); return `${hold.now ? '' : `<p>Your last finished game, ${nth(h.place)} on ${h.date}, has not been saved yet.</p>`}<button data-act="log">Save this game's log</button><p class="soft">${said || `One file with every decision of this game${h.finished ? '' : ' so far'}, for ${touch ? 'your Google Drive or a message' : 'your downloads'}. Nothing is sent by itself.`}${n ? ` <button class="quiet" data-act="logAsk">Played by ${esc(n)}. Change</button>` : ''}</p>`; };
  return K;
}
// Hands a file over. Returns 'share', the name of the download, or '' when the player closed the share sheet.
async function give(file, touch) {
  if (touch && navigator.canShare?.({ files: [file] })) try { await navigator.share({ files: [file] }); return 'share'; } catch (e) { if (e.name === 'AbortError') return ''; }
  const a = document.createElement('a'), u = URL.createObjectURL(file); a.href = u; a.download = file.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); return file.name;
}
