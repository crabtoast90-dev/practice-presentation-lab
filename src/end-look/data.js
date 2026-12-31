// The end screen test of the open galaxy (end-look.html): what can be switched, what each version bets on, and every number of the drawing.
export const VERSIONS = [
  { id: 'today', name: 'Today', long: "Today's screen", bet: 'The game as it is: one long page over a flat picture of the winner\'s system.' },
  { id: 'system', name: 'Your system', long: '1. Your system', bet: 'Bets that the last picture should be your own six planets, as real as in the 3D fight. You scroll, and they leave their rings and line up beside what they earned.' },
  { id: 'worlds', name: 'Your worlds', long: '2. Your worlds', bet: 'Bets that the films of your worlds are the best pictures the game has. Five full-screen chapters, one tap or swipe each, nothing to scroll.' },
  { id: 'race', name: 'The race', long: '3. The race', bet: 'Bets that the standing and how it came about are one picture: ninety years as five trails of light that end in the names. Everything else is folded beneath it.' },
];
export const ENDINGS = [
  { id: 'won', name: 'Won', say: "Brian, December 31, Large, Fierce: first with 30,662." },
  { id: 'last', name: 'Came last', say: 'Brian, December 28, Standard, Fierce: fifth with 3,437.' },
  { id: 'close', name: 'Closest finish', say: 'Brian, December 28, Large, Fierce: first by 3.2k, the closest finish of his in the logs. No log holds a close second: the only second place was 26k behind.' },
  { id: 'kelly', name: "Kelly's game", say: 'Kelly, December 29, Standard, Tough: first with 18,205.' },
  { id: 'hard', name: 'Hardest case', say: 'Made up: long names, four legendary worlds of six, six-figure Prestige, second place.' },
];
export const CLIPS = 'https://crabtoast90-dev.github.io/planet-clips/clips/'; // the films' own site, as the game reads them
export const SOUND = './planets/sound/';
