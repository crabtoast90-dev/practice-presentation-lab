// The spy splash art page: finalists large, a full-size viewer, and the sheet of everything that was passed over.
import { SPIES, ROUND2, SHEET2, TAKES, FINALISTS, SHEET } from './data.js';
const $ = (s) => document.querySelector(s);
const card = (f, no, t, first) => `<article style="--hue:${t.hue}" id="${f.id}">
  <img src="./spies/${f.id}.webp" width="1600" height="900" alt="${f.alt}"${first ? ' fetchpriority="high"' : ' loading="lazy"'}>
  <div class="who"><b class="no">${no}</b><h2>${t.name}${t.code ? ` <em>“${t.code}”</em>` : ''}</h2><p class="line">${t.line}</p><p class="take">${t.take || t.how}</p>
  <button type="button" data-src="./spies/${f.id}-full.jpg" data-x="${f.face[0]}" data-y="${f.face[1]}" data-alt="${f.alt}">See it full size</button></div></article>`;
$('#round2').innerHTML = ROUND2.map((f, i) => card(f, i + 1, SPIES[f.who], !i)).join('');
$('#finalists').innerHTML = FINALISTS.map((f, i) => card(f, i + 1, TAKES[f.take])).join('');
$('#sheet2').innerHTML = Object.entries(SPIES).map(([k, t]) => `<h3 style="--hue:${t.hue}">${t.name}. ${t.how}</h3><div class="row" style="--hue:${t.hue}">${SHEET2.filter((x) => x[1] === k).map(([id, , kept], n) => `<button type="button" class="${kept ? 'kept' : ''}" data-src="./spies/two-${id}-full.jpg" data-x=".5" data-y=".3" data-alt="${t.name}, first picture ${n + 1}"><img src="./spies/two-${id}.webp" width="800" height="450" loading="lazy" alt="${t.name}, first picture ${n + 1}${kept ? ' (became a finalist)' : ''}"></button>`).join('')}</div>`).join('');
$('#sheet').innerHTML = Object.entries(TAKES).map(([k, t]) => `<h3 style="--hue:${t.hue}">${t.take}</h3><div class="row" style="--hue:${t.hue}">${[1, 2, 3, 4].map((n) => `<button type="button" class="${SHEET[k].includes(n) ? 'kept' : ''}" data-src="./spies/sheet-${k}${n}-full.jpg" data-x=".5" data-y=".3" data-alt="${t.name}, first picture ${n}"><img src="./spies/sheet-${k}${n}.webp" width="800" height="450" loading="lazy" alt="${t.name}, first picture ${n}${SHEET[k].includes(n) ? ' (became a finalist)' : ''}"></button>`).join('')}</div>`).join('');

const full = $('#full'), pan = $('#pan'), big = $('#big');
document.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-src]'); if (!b) return;
  full.classList.add('loading'); big.src = b.dataset.src; big.alt = b.dataset.alt; full.showModal(); document.documentElement.classList.add('held');
  // open on her face rather than on a corner of the sky
  big.decode().then(() => { full.classList.remove('loading'); pan.scrollTo(b.dataset.x * big.offsetWidth - pan.clientWidth / 2, b.dataset.y * big.offsetHeight - pan.clientHeight / 2); }, () => {});
});
$('#close').onclick = () => full.close();
full.onclose = () => { document.documentElement.classList.remove('held'); big.removeAttribute('src'); };
let grab = null; // with a mouse, drag to look around
pan.onpointerdown = (e) => { if (e.pointerType === 'mouse') { grab = [e.clientX + pan.scrollLeft, e.clientY + pan.scrollTop]; pan.setPointerCapture(e.pointerId); e.preventDefault(); } };
pan.onpointermove = (e) => { if (grab) pan.scrollTo(grab[0] - e.clientX, grab[1] - e.clientY); };
pan.onpointerup = pan.onpointercancel = () => { grab = null; };
window.__spies = { ready: true };
