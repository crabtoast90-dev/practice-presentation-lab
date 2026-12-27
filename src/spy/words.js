// Every written line of the one-week spy game. Short on purpose: the bar is the only long piece.
export const MOMENT = {
  sneak: { name: 'Getting in', day: 'Tuesday night', short: 'the service floor' },
  talk: { name: 'Setting up', day: 'Thursday night', short: 'the bar' },
  window: { name: 'The window', day: 'Sunday night', short: 'Verrek' },
  escape: { name: 'Getting out', day: 'Sunday night', short: 'to the car' },
};
export const BRIEF = [
  { pic: 'hotel', head: 'The Aurelia Sale', lines: ['Anton Verrek has bought a stolen file: the names and faces of agents in the field. Your agents.', 'On Sunday at midnight he sells it, in his suite at the Hotel Aurelia.'] },
  { pic: 'verrek', head: 'Anton Verrek', lines: ['Careful. Never alone for long. Keeps to a routine because he thinks routine is safe.', 'Your order: he dies on Sunday, before the sale and quietly, and the file comes home.', 'Lena Maas keeps his diary. She knows the hour and the room.'] },
  { pic: 'm-hotel-corridor', head: 'Mikage', lines: ['Your agent. Patient, exact. Her own face is in that file.', 'She checks in tonight. You have one week to make Sunday easy for her. Exposure is how much the hotel has noticed: the higher it is, the sooner they are after her on Sunday.', 'Her specialty, Steady: the last instant of any timed moment slows for her. The closer you two are, the more it slows.'] },
];
export const LOCK = {
  plan: { name: 'Service floor plan', does: 'Getting in: every guard’s route is drawn on the map.', got: ['The hotel was rewired in spring. The electrician kept his drawings, and drinks.', 'Routes, doors, the desk with the cameras. All of it.'] },
  rota: { name: 'Staff rota', does: 'Getting in: one guard is off shift.', got: ['Tuesday is thin. Somebody’s daughter has a recital.', 'The chair in the security office stays empty.'] },
  file: { name: 'Lena’s file', does: 'Setting up: lines that pull her pride or her fear are marked.', got: ['Lena Maas. Four languages, first in her year. Three aides before her, none reachable.', 'She is proud of the work and afraid of the man.'] },
  debts: { name: 'Lena’s debts', does: 'Setting up: lines about money are marked, and one line appears that ends it early.', got: ['A casino on the coast. It started as one weekend.', 'The debt is for sale. Now it is ours.'] },
  evening: { name: 'Verrek’s evening', does: 'The window: you see who is with him in every minute.', got: ['Two evenings behind the same newspaper.', 'Dinner, terrace, suite. He could be a train.'] },
  rifle: { name: 'A rifle on the roof opposite', does: 'The window: the terrace becomes possible.', got: ['It went up in a case for a cello. Nobody helps you carry a cello.', 'Clear line to the terrace. Ninety metres, no wind to speak of.'] },
  carpark: { name: 'The car park', does: 'Getting out: you see what is down each way before you choose.', got: ['Walked it four times, both directions, with a shopping bag.', 'I know which doors stick and who smokes where.'] },
  car: { name: 'A second car', does: 'Getting out: one more way at the end, the safest.', got: ['Grey, dull, paid for in coins.', 'It stands at the kerb outside. The key is on the wheel.'] },
};
export const CALLS = [
  { pic: 'm-waiting-forward', lines: ['Room 611. The window sticks. I have counted the exits twice and the minibar once.'], near: ['“Are you sleeping?”', 'In a chair. Facing the door. …Thank you for asking. Nobody does.'], work: ['“What have you noticed?”', 'The porter looks at hands, not faces. I’ll wear gloves less.'] },
  { pic: 'm-hotel-corridor', lines: ['I had dinner two tables from him. He cuts everything up first and then eats.'], near: ['“How did that feel?”', 'Like sitting beside my own photograph. I didn’t finish the fish.'], work: ['“Did he see you?”', 'He saw a woman reading. I’ll change my table tomorrow.'] },
  { pic: 'm-waiting-forward', lines: ['There is a piano in the lobby. Someone plays it badly at four every day. I’ve started to wait for it.'], near: ['“Do you play?”', 'I did. Tell no one. …Three years since I told anyone.'], work: ['“Be somewhere else at four.”', 'You’re right. That’s a habit. I’ll drop it.'] },
  { pic: 'm-hotel-corridor', lines: ['Quiet day. I cleaned the pistol. Then I cleaned it again.'], near: ['“When this is over, what then?”', 'A place with a door I don’t have to face. You could come and criticise the curtains.'], work: ['“Stay out of the lobby.”', 'I’ll take the back stairs. They’ve forgotten what I look like already.'] },
];
export const VISIT = {
  1: { pic: 'marg-desk', lines: ['Marguerite Oyelaran, night manager. Every quiet deal in this city sleeps in one of her hotels.', '“You’ll want to know which door matters most. I’ll tell you. That’s all it is, for now.”'], gives: 'From now on she points at the lock that matters most.' },
  2: { pic: 'marg-keys', lines: ['“You keep your word. That’s rarer than you’d think at this desk.”', '“Pick something you still need. I’ll see that it happens.”'], gives: 'She opens one lock for you, free.' },
  3: { pic: 'marg-low', lines: ['“There’s a book where we write down strange guests. I seem to have mislaid this week’s.”'], gives: 'Exposure falls.' },
};
export const FAVOUR = { pic: 'marg-low', lines: ['“The man in 412 has photographs of one of my maids. She’s nineteen, and he checks out tomorrow.”', '“Could your guest be in his room for five minutes before he does?”'], yes: ['Send Mikage to 412', 'The photographs burn in an ice bucket. He checks out early and tips badly. Marguerite sends up a bottle and no note.'], no: ['Refuse', '“I see. Then I’ll see to it myself.” The desk stops looking the other way.'] };
export const LETTER = { pic: 'm-waiting-forward', lines: ['I have written to my sister. She thinks I sell insurance.', 'It can’t be posted from this city. Somebody would have to drive.'], yes: ['Drive the letter out yourself', 'Two hours there, two hours back. You don’t read it. “Thank you,” she says, and for once doesn’t hang up first.'], no: ['Tell her there is no time', '“Understood.” She puts the letter away. The line stays open a second too long.'] };
export const TALK = {
  intro: ['Lena Maas, Verrek’s aide. She runs his diary and his bidders.', 'You choose what Mikage says.'],
  asks: ['“That seat is taken. It’s taken by my diary, which outranks you.”', '“My employer has guests on Sunday. I arranged all of it. He’ll thank the chef.”', 'Her phone lights up. She turns it over. “If I answer on the second ring he’s pleasant. I have not found out what happens on the fourth.”', '“You still haven’t asked me for anything. People who sit there always ask me for something.”'],
  lines: {
    a1: ['“Eleven dinners in that diary and not one collides. Whoever keeps it should be running the hotel.”', '“Twelve. One was moved twice and nobody noticed. That is what good looks like. …Sit.”', 'pleased'],
    a2: ['“I’ll stand, then. You took the only seat that sees every door. I used to do that.”', '“Used to? What did you do about it?” A pause. “No. Don’t tell me. Sit.”', 'afraid'],
    a3: ['“You look like you could use some company.”', '“I look like I’m working. Is something wrong with the other eleven stools?”', 'suspicious'],
    b1: ['“The chef can only cook. Who keeps five rivals from meeting in one lift?”', '“Six. Separate cars, ten minutes apart. There’s a chart.” She nearly smiles. “It’s a beautiful chart.”', 'pleased'],
    b2: ['“Chefs are paid on Fridays. When did he last pay you?”', '“That’s a rude question.” She turns her glass a quarter turn. “…October.”', 'tempted'],
    b3: ['“He must be a remarkable man to work for.”', '“People who say that usually want to meet him. Do you want to meet him?”', 'suspicious'],
    c1: ['“Who had your job before you?”', '“Pieter. There’s a plant where his desk was.” Very quietly: “It’s a nice plant.”', 'afraid'],
    c2: ['“Leaving costs money. How much would you need, never to hear that phone again?”', '“I know it to the cent. I do the sum most nights.”', 'tempted'],
    c3: ['“Tell him you’re ill. He’ll understand.”', '“You’ve never met him. Or you have, and you’re lying about it.”', 'suspicious'],
    d1: ['“No. I only wondered if anyone but you knows how Sunday really runs. He’d be lost in an hour.”', '“In ten minutes.” She squares the diary. She wants somebody to know.', 'pleased'],
    d2: ['“On Sunday, be somewhere with people in it. That’s all I came to say.”', 'She looks at the door, then at you. “Then you should know which room not to stand in.”', 'afraid'],
    d3: ['“Which room does he keep the file in?”', '“There it is.” She closes the diary.', 'suspicious'],
    e1: ['“The casino sold your debt. I bought it. One time, one room, and I tear it up.”', 'She doesn’t breathe for a while. Then she writes on a napkin, and slides it over face down.', 'tempted'],
  },
  again: { pride: '“You’ve admired me already. Twice is a technique.”', fear: '“You’re frightening me on purpose now. He does that.”', money: '“You keep coming back to money. Who sent you?”' },
  lever: { pride: 'her pride', fear: 'her fear', money: 'her money' }, miss: 'It missed',
  gives: { time: 'The sale is at midnight. He goes up to his suite at half past eleven.', room: 'The file is in the study of the suite, 801.', door: '“I check the balcony latch at eleven. On Sunday I may forget.”' },
  ends: { left: 'She is on the phone before she reaches the door. Verrek knows somebody is asking.', early: 'She will not talk to you again. She doesn’t need to.', done: 'She finishes the water, takes the diary, and leaves first.' },
};
export const WAY = {
  terrace: { name: 'The terrace', sub: 'From the roof opposite', note: 'The easiest shot. The furthest from the file.', pic: 'verrek-terrace', me: 'm-rooftop-aim', after: 'after-terrace' },
  corridor: { name: 'The corridor', sub: 'Face to face', note: 'The hardest shot. His guard is six seconds behind him.', pic: 'verrek-corridor', me: 'm-corridor-walk', after: 'after-corridor' },
  suite: { name: 'The suite', sub: 'Waiting in the dark', note: 'Through the balcony door Lena left unlatched. The file is in the next room.', pic: 'verrek-suite', me: 'm-armchair', after: 'after-suite' },
  burn: { name: 'The suite, with Marguerite’s key', sub: 'There is a price', note: 'The easiest window of all. Marguerite pays for it.', pic: 'verrek-suite', me: 'm-armchair', after: 'after-suite' },
};
export const MINUTE = {
  terrace: { best: 'He stands still, his back to the door, and smokes.', fair: 'He paces with the telephone.', poor: 'A waiter is standing beside him.' },
  corridor: { best: 'His guard has stopped to check the stairs.', fair: 'A couple comes out of 806 behind him.', poor: 'His guard is at his shoulder.' },
  suite: { best: 'Alone. He is looking for the light switch.', fair: 'On the telephone. Somebody is listening.', poor: 'Two men walk through the rooms with him.' },
};
MINUTE.burn = MINUTE.suite;
export const EVENING = [['20:00', 'Dinner', ''], ['21:10', 'The terrace', 'terrace'], ['22:40', 'The corridor', 'corridor'], ['23:30', 'The suite', 'suite'], ['24:00', 'The bidders', '']];
export const BURN = { pic: 'marg-desk', lines: ['Marguerite’s master key opens the suite. Mikage leaves it in the room, and the police find it before they find anything else.'], price: ['Marguerite is finished. She will be arrested by morning.', 'The hotels of this city are closed to you for the rest of the campaign.'], gain: ['The easiest window of the night.', 'The police go to her first, which buys Mikage time.'], yes: 'Burn Marguerite', no: 'Leave her out of it', stranger: 'She hardly knows you. She will work out who it was.', friend: 'She trusted you with that key.' };
export const SHOT = {
  clean: ['Silence.', 'Nobody has heard anything. His watch is still running.'], close: ['Down. Not quietly.', 'A lamp goes over. Somewhere a door opens, and then another.'], miss: ['He is hit, and he is alive.', 'He shouts. The whole floor is awake. Mikage takes the file and runs.'],
};
export const PLACE = {
  floor: { name: 'The top floor', pic: 'way-floor' }, service: { name: 'The service floor', pic: 'way-service' }, basement: { name: 'The basement', pic: 'way-basement' }, park: { name: 'The car park', pic: 'way-park' }, exit: { name: 'The way out', pic: 'way-exit' },
};
export const ROUTE = { // name, what is down there when there is trouble, when it is clear
  stairs: ['The main stairs', 'Two men are coming up.', 'Empty, all the way down.'], lift: ['The service lift', 'It stops a floor early. A porter, staring.', 'It goes down without stopping.'], balcony: ['The balconies', 'A guest is out there, smoking.', 'Slow, wet and nobody’s business.'],
  kitchen: ['Through the kitchen', 'The night cook drops a tray and shouts.', 'One cook, headphones on.'], laundry: ['Through the laundry', 'A guard is asleep in the sheets. Was asleep.', 'Only sheets.'],
  boiler: ['The boiler room', 'The far door is locked. Back again.', 'Hot, loud, open at the far end.'], stores: ['The stores', 'Somebody is counting wine.', 'Dust and chairs.'], duct: ['The air duct', 'The grille at the end is new. It takes a while.', 'Tight. Straight. Clear.'],
  lane: ['Down the driving lane', 'A car turns in and stops.', 'Lit, empty, quick.'], rows: ['Between the parked cars', 'A car alarm.', 'Bent low. Nobody looks.'],
  barrier: ['Drive through the barrier', 'The barrier stays down. She goes through it.', 'The booth is empty. The barrier lifts.'], ramp: ['Walk up the ramp', 'A guard is sheltering from the rain.', 'Up into the rain with everyone else.'], second: ['The second car', '', 'The engine is still warm. The key is on the wheel.'],
};
export const VERDICT = {
  ghost: ['Nobody was here', 'Verrek is dead, the file is yours, and the Aurelia thinks it had a quiet night.'], done: ['It is done', 'Verrek is dead and the file is yours. There will be questions.'], loud: ['Done, and heard', 'Verrek is dead and the file is yours. The whole street knows something happened.'],
  wounded: ['He is alive', 'The file is yours and the sale is off. Verrek is in a hospital bed with a good memory.'], taken: ['They have her', 'Mikage didn’t reach the street. You will get her back, and it will cost you. The pages with the names are gone.'],
};
export const CABLE = 'The buyer’s deposit was paid from an account I know. It is one of ours.';
const times = (n) => (n === 0 ? 'never' : n === 1 ? 'once' : n === 2 ? 'twice' : `${n} times`);
// The debrief: what an opened lock changed on this playthrough
export function did(id, w) {
  const t = w.talk, s = w.sneak, v = w.window, e = w.escape, used = (l) => t.said.filter((x) => l.includes(x.lever) && x.marked && x.id !== 'e1').length;
  switch (id) {
    case 'plan': return `Every guard’s route was drawn. ${s.seen ? `Mikage was seen ${times(s.seen)}.` : 'Nobody saw Mikage.'}`;
    case 'rota': return `The security office was empty: ${s.guards} guards on the floor instead of three.`;
    case 'file': return `Her pride and her fear were marked. You used ${used(['pride', 'fear'])} of those lines in ${t.said.length} exchanges.`;
    case 'debts': return t.how === 'early' ? 'You bought her debt, and it ended the talk there: the time and the room, no questions.' : t.offered ? `Money was marked, used ${times(used(['money']))}. The line that ends it early was there, and you left it.` : `Money was marked, used ${times(used(['money']))}. She left before the last line came up.`;
    case 'evening': return `You knew what every minute held, and took ${v.minute.t}: “${MINUTE[v.way][v.minute.q]}”`;
    case 'rifle': return w.talk.warned ? 'Lena warned him and he stayed off the terrace. The rifle was never used.' : v.way === 'terrace' ? 'It made the terrace possible, and that is where it ended.' : 'The terrace was possible. You chose another way.';
    case 'carpark': return `You saw what was down each way before choosing. ${e.trouble ? `Mikage met trouble ${times(e.trouble)}.` : 'Nobody stood in her way.'}`;
    case 'car': return e.second ? 'It was waiting at the kerb: three seconds, and nobody there.' : e.ok ? 'It was waiting at the kerb. You went another way.' : 'It was waiting at the kerb. She never reached it.';
  }
}
export const without = { plan: 'The guards’ routes had to be watched.', rota: 'A third guard sat in the security office.', file: 'Her pride and fear had to be guessed.', debts: 'Her money had to be guessed.', evening: 'You picked the minute blind.', rifle: 'The terrace was out of reach.', carpark: 'You chose the ways by their doors.', car: 'There was no third way at the end.' };
export const TIP = { plan: 'They walk the same loops every night.', rota: 'One chair too many down there.', file: 'She talks, if you know where to press.', debts: 'She owes somebody. Badly.', evening: 'He is only alone for minutes.', rifle: 'He smokes on that terrace. Always.', carpark: 'Everybody forgets the way out.', car: 'Have something waiting outside.' };
export const AFTER = { clean: 'Mikage has the file. A minute later his guard knocks, and nobody answers.', close: 'Mikage has the file. His guard heard the shot.', miss: 'Mikage has the file. Verrek is shouting for his guard.' };
export const WHY = { start: 'A new face in a quiet hotel', call: 'Mikage took your advice', marguerite: 'Marguerite mislaid the book', favourNo: 'You refused Marguerite', seen: 'Seen on the service floor', thrown: 'Walked out by security', talk: 'Lena wondered about you', left: 'Lena warned him', cameras: 'No camera schedule on the night', close: 'The shot was heard', miss: 'The shot missed', light: 'Caught in the headlights' };
export const LEAD = { base: 'A head start', shot: { clean: 'Nobody heard', close: 'They heard it', miss: 'They are already running' }, way: { terrace: 'The file is across the street', suite: 'The file is in the next room', burn: 'The file is in the next room' }, exposure: 'What they already suspected', room: 'Nobody told you which room: she had to search', burn: 'The police went to Marguerite' };
