// SHARED: the tab bar (one tab per format) and the hero switch.
// A format the current hero doesn't have is shown but disabled (the knight has A and C only).
import { FORMATS, HEROES } from '../lab/data.js';

export function createTabBar({ $, onTab, onHero }) {
  const tabs = $('tabs');
  const heroes = $('heroes');
  for (const f of FORMATS) {
    const b = document.createElement('button');
    b.role = 'tab';
    b.dataset.tab = f.id;
    b.textContent = f.short;
    b.title = f.name + (f.status === 'coming' ? ' (coming)' : '');
    if (f.status === 'coming') b.classList.add('coming');
    b.addEventListener('click', () => onTab(f.id));
    tabs.append(b);
  }
  const fight = document.createElement('a'); // the 2D fight slice is its own page
  fight.href = 'fight.html';
  fight.id = 'fight-link';
  fight.textContent = 'Fight';
  fight.title = '2D fight slice v2 (pose swaps)';
  tabs.append(fight);
  const battle = document.createElement('a'); // five small duels on one field
  battle.href = 'battle.html';
  battle.id = 'battle-link';
  battle.textContent = 'Battle';
  battle.title = 'Battlefield test: five small duels with the same poses';
  tabs.append(battle);
  const arena = document.createElement('a'); // test 5: the whole battle screen (backdrop, 5 vs 5, comic interface)
  arena.href = 'arena.html';
  arena.id = 'arena-link';
  arena.textContent = 'Arena';
  arena.title = 'Combined battle screen: five against five on an illustrated field';
  tabs.append(arena);
  const listen = document.createElement('a'); // blind music test: the battlefield with tracks A-D and the Set 2 effects
  listen.href = 'battle.html?listen';
  listen.id = 'listen-link';
  listen.textContent = 'Music';
  listen.title = 'Blind music test: score tracks A-D under the battlefield';
  tabs.append(listen);
  for (const [href, id, text, title] of [   // Atlas test: blind backdrop sets behind the arena, and the walkable 3D place
    ['arena.html?backdrops', 'backdrops-link', 'Backdrops', 'Blind backdrop test: set 1 and set 2 behind the battle'],
    ['world.html', 'world-link', 'World', 'Walk around a 3D place made from one picture'],
    ['strike.html', 'strike-link', 'Strike', 'Timed-press attack with the music built in'],
  ]) {
    const a = document.createElement('a');
    Object.assign(a, { href, id, textContent: text, title });
    tabs.append(a);
  }
  for (const [id, h] of Object.entries(HEROES)) {
    const b = document.createElement('button');
    b.dataset.hero = id;
    b.textContent = h.name;
    b.addEventListener('click', () => onHero(id));
    heroes.append(b);
  }
  return {
    show(hero, tab) {
      for (const b of tabs.children) {
        b.setAttribute('aria-selected', String(b.dataset.tab === tab));
        b.disabled = !HEROES[hero].formats.includes(b.dataset.tab);
      }
      for (const b of heroes.children) b.setAttribute('aria-pressed', String(b.dataset.hero === hero));
    },
  };
}
