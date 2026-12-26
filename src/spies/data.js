// The spy splash art page (spies.html): who she is in each take, and which picture is which.
export const TAKES = {
  k: { name: 'Kohaku Amano', code: 'Last Umbrella', line: 'She returns every umbrella she borrows, and every bullet she’s sent.', take: 'Take 1: gold, a bladed steel parasol, amused and elegant', hue: '#f6a512' },
  t: { name: 'Tsumugi Aoi', code: 'Loose End', line: 'By the time you feel the thread, she is holding the other end.', take: 'Take 2: electric blue, razor thread and a bladed braid, sly and patient', hue: '#5b8cff' },
  r: { name: 'Rin Hibana', code: 'Curtain Call', line: 'She always leaves by the front door. There isn’t always a door left.', take: 'Take 3: hot magenta, a giant folding throwing star, a brazen show-off', hue: '#ff3fa4' },
};
export const FINALISTS = [
  { id: 'kohaku-rain', take: 'k', alt: 'Kohaku in a low spin on a rainy rooftop, bladed gold parasol behind her, beckoning', face: [.62, .28] },
  { id: 'tsumugi', take: 't', alt: 'Tsumugi in a low lunge under a broken glass dome, glowing blue threads running from her fingers', face: [.75, .28] },
  { id: 'rin-airship', take: 'r', alt: 'Rin kneeling on the roof of an airship, reaching out, holding her giant throwing star', face: [.4, .22] },
  { id: 'kohaku-moon', take: 'k', alt: 'Kohaku sitting on a railing under a full moon, a stolen data card between two fingers', face: [.65, .2] },
];
export const SHEET = { k: [3, 4], t: [3], r: [4] }; // the pictures of each take that became finalists
