// Today's screen: the page as the game wrote it, frozen, with its own look.
import './today.css';
export async function open(F, E) {
  const size = innerHeight > innerWidth ? 'phone' : 'laptop', html = await (await fetch(`./end-look/today/${E.e}-${size}.html`)).text(); document.body.dataset.mode = 'sheet'; const ui = document.createElement('div'); ui.id = 'ui'; ui.innerHTML = html; document.body.append(ui); const S = ui.querySelector('#sheet'); S.hidden = false; E.scroller = S; await document.fonts.ready;
}
