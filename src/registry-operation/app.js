// The page: ten days in the city, the meetings in between, the nights, and one last page.
import * as Op from './op.js'; import * as Fight from './main.js'; import { createCity } from './city-view.js'; import { meeting, pictures } from './meet-view.js'; import { lastPage, walkOut } from './last.js';
const Q = new URLSearchParams(location.search), TEST = Q.has('test'), KEY = 'registry-operation', root = document.getElementById('op'); let O = null, night = null;
const save = () => { if (!TEST) try { localStorage.setItem(KEY, JSON.stringify(O)); } catch { /* private windows */ } };
const city = createCity(root, { O: () => O, save, day, night: go, help });
const show = () => { root.onclick = null; root.dataset.on = ''; Fight.audio.under('quay'); if (O.over) { root.innerHTML = lastPage(O); root.querySelector('[data-again]').onclick = () => { O = Op.create((Date.now() % 1e6) | 0); save(); show(); }; } else { root.dataset.on = 'city'; city.draw(); } scrollTo(0, 0); };
async function day() { const met = {}; root.dataset.on = 'meet'; for (const m of Op.meetings(O)) { if (met[m.lead]) continue; root.onclick = null; met[m.lead] = (Fight.audio.under('calm'), await meeting(root, O, m.lead, m.spy, m.calm)); } Op.endDay(O, met); save(); show(); }
async function go(n, o) {
  night = n; if (n.kind === 'walk') { const by = O.leads[n.lead].by; root.dataset.on = 'walk'; await walkOut(root, O, n, by); Op.after(O, n, { won: true, home: true, captured: [], hurt: {}, changes: Op.changes(O, n) }); save(); show(); return; }
  const ch = Op.changes(O, n); O.going = { n, ch }; save(); await Fight.begin(Op.setup(O, n, o), (r) => back(n, ch, r));
}
function back(n, ch, r) { O.going = null; Op.after(O, n, { ...r, changes: ch }); save(); show(); }
function help() { const H = document.getElementById('help'); H.hidden = false; H.innerHTML = `<div class="card"><h1>How it works</h1><ul><li><b>Every day each of your four spies does one job.</b> Click a spy, then a job. Every job pays the same day, and says how loud it is first.</li><li><b>Each front has somebody who is good at it:</b> Mikage the person, Kaya the place, Sayo the rival, Akane the city's people. They do two steps a day there.</li><li><b>Win somebody over</b> at a meeting. Once they say yes, or once Lantern has them, you can go out for them at night. You choose which day. A night takes the whole day.</li><li><b>You have two nights and ten days.</b> There is not time for everything. Whoever you do not reach, Lantern does, and its next ace carries their gift.</li><li><b>Heat</b> is how much Lantern knows. The bar says what it does now and what it will do next.</li><li><b>Lent gifts</b> work in the city and on the night. Move them between the four whenever you like.</li></ul><footer><button id="hx">Back</button></footer></div>`; document.getElementById('hx').onclick = () => { H.hidden = true; }; }
if (!TEST && !Q.has('fresh')) try { const o = JSON.parse(localStorage.getItem(KEY)); if (o?.v === 1) O = o; } catch { /* starts anew */ }
O ??= Op.create(+(Q.get('seed') ?? 0) || (TEST ? 7 : (Date.now() % 1e6) | 0));
const k = O.going && Fight.kept(); if (k) Fight.begin(k.setup, (r) => back(O.going.n, O.going.ch, r), k.orders); else { O.going = null; show(); pictures('reyes'); }
for (const e of ['pointerdown', 'keydown']) addEventListener(e, () => { Fight.audio.unlock(); Fight.audio.city(); }, true); // a browser lets a page sound only once somebody has clicked
window.__op = { audio: Fight.audio, Op, get O() { return O; }, set(o) { O = o; show(); }, show, city, day, go, get night() { return night; } };
