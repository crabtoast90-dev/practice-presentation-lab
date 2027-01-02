// What the page offers. Moves come finished from tools/video-fit-scaling/; cameras, trail and sparks are those of the first page (src/swordswoman-video-fit/data.js).
export const OLD = './swordswoman-video-fit/', NEW = './video-fit-scaling/', STEP = .5;
const HERS = [{ id: 'combo', name: 'Four-hit combo' }, { id: 'slash', name: 'Overhead slash' }, { id: 'cuts', name: 'Two quick cuts' }];
// each part: its moves, and what can be held beside it. file: where a move of this choice lies; who: whose body plays it
export const PARTS = [
  { id: 'body', name: 'Her moves on the Knight', moves: HERS, ways: [{ id: 'knight', name: 'The Knight', who: 'knight', rest: NEW + 'k-stance', file: (m) => NEW + 'k-' + m }, { id: 'her', name: 'Her, for comparison', who: 'her', file: (m) => OLD + 'a-' + m }] },
  { id: 'three', name: 'Three moves, one clip', moves: [{ id: 'thrust', name: 'Long thrust' }, { id: 'sweep', name: 'Level sweep' }, { id: 'low', name: 'Low diagonal cut' }], ways: [{ id: 'clip', name: 'From one clip', who: 'her', file: (m) => NEW + 'c-' + m }] },
  { id: 'robot', name: 'The robot’s reactions', moves: HERS, ways: [{ id: 'new', name: 'New: made in code', who: 'her', file: (m) => NEW + 'r-' + m }, { id: 'old', name: 'Old: from the video', who: 'her', file: (m) => OLD + 'a-' + m }] },
  { id: 'hurt', name: 'She is hit', armed: true, moves: [{ id: 'light', name: 'Light hit' }, { id: 'heavy', name: 'Heavy hit, a step back' }, { id: 'fall', name: 'Thrown on her back' }], ways: [{ id: 'code', name: 'Made in code', who: 'her', file: (m) => NEW + 'h-' + m }] },
];
export const CAPE = { color: 0x6f1118, rough: .86 }, REACH = { her: 1.10, knight: 1.35 }, GONE = .16, LIE = .9;          // the Knight's cape; how far each blade reaches from the hands; the blink in which somebody who lies gets up again
