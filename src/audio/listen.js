// Blind music test: battle.html?listen. Tracks are labelled A-D per brief in a shuffled order; which is which
// is not on the page (the key is kept out of the site). Each plays under the battlefield with the Set 2 effects.
// Scores are kept on this device and shown as one line to send back.
if (new URLSearchParams(location.search).has('listen')) {
  const S = window.Sound;
  S.setSet(2);
  const KEY = 'blind-music-scores';
  const scores = JSON.parse(localStorage.getItem(KEY) || '{}');
  const st = document.createElement('style');
  st.textContent = `
#listen{position:fixed;box-sizing:border-box;left:10px;top:10px;z-index:20;width:min(330px,calc(100% - 20px));max-height:calc(100% - 20px);overflow:auto;padding:10px 12px;border:2px solid #0A0C24;border-radius:12px;background:#10133Aee;color:#fff;font:600 13px Barlow,system-ui,sans-serif}
#listen h3{margin:0 0 4px;font-size:16px}#listen h4{margin:10px 0 4px;font-size:14px;color:#FFE27A}#listen p{margin:0 0 6px;opacity:.75;font-weight:500;line-height:1.25}
#listen .tr{display:flex;align-items:center;gap:4px;padding:3px 0}
#listen button{height:30px;min-width:30px;border:2px solid #0A0C24;border-radius:7px;background:#232B7A;color:#fff;font:700 13px Barlow,system-ui,sans-serif;cursor:pointer}
#listen button.play{min-width:62px}#listen button.on{background:#F4C430;color:#0A0C24}#listen .row2{display:flex;gap:6px;margin-top:8px;flex-wrap:wrap}
#listen #sum{margin-top:8px;padding:6px;border-radius:6px;background:#0A0C24;font:600 12px ui-monospace,monospace;white-space:pre-wrap;user-select:text;-webkit-user-select:text}
#listen.min .body{display:none}
@media (max-width:640px){#listen{max-height:34vh}}`;
  document.head.append(st);
  const el = document.createElement('div'); el.id = 'listen';
  el.innerHTML = '<h3>Blind music test <button id="lmin" style="float:right;height:24px">–</button></h3><div class="body"><p>Tap a track to play it under the battle. Score each 1 to 5 (bar 4.0). Which is which is revealed after you send your scores.</p><div id="tracks"></div>' +
    '<div class="row2"><button id="lstop">Stop music</button><button id="lfx" class="on">Battle sounds on</button></div><div id="sum"></div></div>';
  document.body.append(el);
  el.querySelector('#lmin').onclick = () => el.classList.toggle('min');
  let playing = null;
  const summary = () => {
    const parts = [];
    for (const b of ['battle', 'menu']) parts.push(`${b}: ` + ['A', 'B', 'C', 'D'].map((l) => `${l} ${scores[b + l] ?? '-'}`).join(', '));
    el.querySelector('#sum').textContent = 'Your scores (send these):\n' + parts.join('\n');
  };
  fetch('audio/music/blind.json').then((r) => r.json()).then((blind) => {
    const box = el.querySelector('#tracks');
    for (const [brief, title] of [['battle', 'Battle theme (driving, ~90 s loop)'], ['menu', 'Menu theme (calm, ~60 s loop)']]) {
      const h = document.createElement('h4'); h.textContent = title; box.append(h);
      for (const t of blind[brief]) {
        const id = brief + t.label, row = document.createElement('div'); row.className = 'tr';
        row.innerHTML = `<button class="play" data-id="${id}">▶ ${t.label}</button>` + [1, 2, 3, 4, 5].map((n) => `<button class="sc" data-n="${n}">${n}</button>`).join('');
        row.querySelector('.play').onclick = (e) => {
          S.unlock(); el.querySelectorAll('.play').forEach((b) => b.classList.remove('on'));
          if (playing === id) { S.stopMusic(); playing = null; return; }
          playing = id; e.currentTarget.classList.add('on'); S.playMusic(t.file, t.samples);
        };
        const mark = () => row.querySelectorAll('.sc').forEach((b) => b.classList.toggle('on', +b.dataset.n === scores[id]));
        row.querySelectorAll('.sc').forEach((b) => { b.onclick = () => { scores[id] = +b.dataset.n; localStorage.setItem(KEY, JSON.stringify(scores)); mark(); summary(); }; });
        mark(); box.append(row);
      }
    }
    summary(); window.__listenReady = true;
  });
  el.querySelector('#lstop').onclick = () => { S.stopMusic(); playing = null; el.querySelectorAll('.play').forEach((b) => b.classList.remove('on')); };
  el.querySelector('#lfx').onclick = (e) => { S.sfxOn = !S.sfxOn; e.currentTarget.classList.toggle('on', S.sfxOn); e.currentTarget.textContent = S.sfxOn ? 'Battle sounds on' : 'Battle sounds off'; };
}
