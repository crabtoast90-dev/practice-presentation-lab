// The spy splash art page (spies.html): who she is, and which picture is which. Round two (lethal first) comes first; round one is TAKES, FINALISTS and SHEET below.
export const SPIES = {
  sayo: { name: 'Sayo', line: 'She was in the room before you were.', how: 'Short sword. Drawn by GPT Image 2.6, paid', hue: '#c4bfca' },
  mikage: { name: 'Mikage', line: 'She has been sitting there since nine.', how: 'Silenced pistol. Drawn by GPT Image 2.6, paid', hue: '#c4bfca' },
  nagi: { name: 'Nagi', line: 'If you heard her land, she wanted you to.', how: 'Combat knife. Drawn by ComfyUI, free', hue: '#c4bfca' },
  kaya: { name: 'Kaya', line: 'One cut. She has never needed a second.', how: 'Katana. Drawn by ComfyUI, free', hue: '#c4bfca' },
  fuyu: { name: 'Fuyu', line: 'She doesn’t run. She has never had to.', how: 'Dagger. Drawn by ComfyUI, free', hue: '#c4bfca' },
};
export const ROUND2 = [
  { id: 'sayo-corridor', who: 'sayo', alt: 'Sayo in a dark corridor, seen from behind, looking back over her bare shoulder, short sword low in her hand', face: [.42, .16] },
  { id: 'sayo-cut', who: 'sayo', alt: 'Sayo in a low lunge in a moonlit hall, her blade stretched out in one straight line', face: [.74, .24] },
  { id: 'mikage-aim', who: 'mikage', alt: 'Mikage close up, levelling a silenced pistol past the viewer', face: [.6, .3] },
  { id: 'mikage-chair', who: 'mikage', alt: 'Mikage in an armchair in a dark flat, legs crossed, her pistol already pointing at the opening door', face: [.3, .15] },
];
export const SHEET2 = []; // [picture, name, became a finalist]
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
