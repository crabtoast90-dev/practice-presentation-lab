// The layout test of a world's card (card-look.html): the moments it shows, the layouts and what each one bets on. The moments are cut from games Brian played (tools/card-look/cases.mjs).
export const CASES = [
  { id: 'guarded', name: 'Guarded legendary', world: 'mirador', log: 'BRIAN_2026-12-28_Standard_Fierce_1st', at: [6.5, 'moon'], line: 'Mirador, year 6.5 of your game of Dec 28: raiders in front of it, and not enough Energy yet.' },
  { id: 'replace', name: 'Rare, rings full', world: 'thalor', log: 'BRIAN_2026-12-28_Standard_Fierce_1st', at: [51, 'survey'], line: 'Thalor, year 51 of the same game: all six rings are taken, so it would replace a planet.' },
  { id: 'common', name: 'Early common', world: 'citrine', log: 'BRIAN_2026-12-28_Standard_Fierce_1st', at: [1.2, 'survey'], line: 'Citrine, year 1: you can pay, and nothing stands in the way.' },
  { id: 'mine', name: 'Your own planet', world: 'calypso', mine: true, log: 'BRIAN_2026-12-28_Standard_Fierce_5th', at: [37.5, 'survey'], line: 'Calypso, year 37 of your other game of Dec 28: with a Relay and a Fire moon.' },
  { id: 'heart', name: 'The Heart', world: 'cynosure', log: 'BRIAN_2026-12-28_Large_Fierce_1st', at: [67.2, 'fight'], line: 'Cynosure, year 67 on the Large map: two Unique rules, five elements, four resources.' },
  { id: 'long', name: 'Longest words', world: 'proserpine', log: 'BRIAN_2026-12-28_Large_Fierce_1st', at: [26.6, 'fight'], line: 'Proserpine, year 27: one of our longest names with one of our longest Unique rules.' },
];
export const LAYOUTS = [
  { id: 'today', name: 'Today', long: 'Today’s card', bet: 'The game’s own card, unchanged: everything on one list, the rest below by scrolling.' },
  { id: 'halves', name: 'Two sides', long: 'Two sides', bet: 'Bets that “what is it” and “what does it do for me” deserve a page each: two columns on a laptop, two tabs on a phone.' },
  { id: 'strip', name: 'One strip', long: 'One strip', bet: 'Bets that five numbers in five fixed places are enough of a verdict, so nothing has to hide behind a tab.' },
  { id: 'rows', name: 'What you get', long: 'What you get', bet: 'Breaks the idea: “it earns 5” and “you would earn 7 more” are one fact told twice, so each row says only what you get.' },
];
export const SIZES = { laptop: { name: 'Laptop', w: 1280, h: 720 }, phone: { name: 'Phone', w: 390, h: 844 } };
