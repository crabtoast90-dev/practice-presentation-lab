// The game's two small signs and how a trait's effect reads.
export const SUP = '<svg class="ic sup" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.8l7 4v8.400l-7 4-7-4V5.800z"/></svg>', PRO = '<svg class="ic pro" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.500l2.500 5.700 6 .600-4.600 4.100 1.400 6.100-5.300-3.200-5.300 3.200 1.400-6.100L1.500 7.800l6-.600z"/></svg>';
export const S_ = (n) => `<bdi class="n">${SUP}${n}<span class="sr"> Supply</span></bdi>`, P_ = (n) => `<bdi class="n">${PRO}${n}<span class="sr"> Prosperity</span></bdi>`;
const SAY = {
  s: (n) => `${S_('+' + n)} every turn`, p: (n) => `${P_('+' + n)} every turn`, gs: (n) => `${S_('+' + n)} at once`, gp: (n) => `${P_('+' + n)} at once`,
  each: (n) => `${S_('+' + n)} from every other world you own`, speed: () => 'Your ships fly twice as fast', perSurvey: (n) => `${P_('+' + n)} for every world you survey, and for all you have`, gate: () => 'Your ships reach any world in one turn. Worlds cost you half',
  hoard: (n) => `Every ${n} Supply you hold gives ${P_('+1')} a turn`, ships: (n) => `${n} new ships, free`, double: () => `Every other world you own gives double ${PRO}Prosperity`,
};
export const fxWords = (f) => Object.entries(f).map(([k, v]) => SAY[k](v)).join('<br>');
export const gain = (s, p) => [s ? S_('+' + s) : '', p ? P_('+' + p) : ''].join('');
