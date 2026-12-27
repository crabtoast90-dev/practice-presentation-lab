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
  { id: 'nagi-roof', who: 'nagi', alt: 'Nagi lunging across a rooftop at night, knife drawn back, one hand reaching ahead', face: [.27, .3] },
  { id: 'nagi-beam', who: 'nagi', alt: 'Nagi crouched on a steel beam in a dark warehouse, knife low, looking down at the viewer', face: [.45, .18] },
  { id: 'kaya-corridor', who: 'kaya', alt: 'Kaya with her back half turned, looking over her shoulder, a bare katana low in her hand', face: [.64, .12] },
  { id: 'fuyu-ledge', who: 'fuyu', alt: 'Fuyu low on a wet ledge above the city in the rain, dagger held in a reverse grip', face: [.38, .16] },
];
export const SHEET2 = [ // [picture, who, became a finalist]
  ['s6', 'sayo', 1], ['s7', 'sayo', 1], ['s5', 'sayo', 0], ['s1', 'sayo', 0], ['s2', 'sayo', 0], ['s3', 'sayo', 0], ['s4', 'sayo', 0],
  ['m7', 'mikage', 1], ['m5', 'mikage', 1], ['m6', 'mikage', 0], ['m1', 'mikage', 0], ['m2', 'mikage', 0], ['m3', 'mikage', 0], ['m4', 'mikage', 0],
  ['k3-21', 'nagi', 1], ['k1-22', 'nagi', 1], ['k1-21', 'nagi', 0], ['k3-22', 'nagi', 0],
  ['n3-21', 'kaya', 1], ['n2-21', 'kaya', 0], ['n1-22', 'kaya', 0], ['n3-22', 'kaya', 0],
  ['r1-22', 'fuyu', 1], ['r1-21', 'fuyu', 0], ['r3-22', 'fuyu', 0], ['r2-22', 'fuyu', 0],
];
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
