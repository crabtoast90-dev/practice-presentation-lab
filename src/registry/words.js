// Every written line of the Registry's night. Content from the shared sheet; the lines themselves are Claude's.
export const NATURE = {
  sight: { name: 'Sight', is: 'knowing', beats: 'sees through Guile' }, guile: { name: 'Guile', is: 'not being where the blow lands', beats: 'slips Force' }, force: { name: 'Force', is: 'overwhelming', beats: 'overruns Sight' },
};
export const SPY = {
  sayo: { name: 'Sayo', line: 'The ambusher. Strikes first and is gone.', arms: 'Short sword and pistol', gift: 'Quiet Cut', does: 'Her blade makes no sound, and what it cuts does not know for a breath.', use: 'Twice in the terminal, a clean strike leaves no body for anyone to find.', best: ['Best unseen', 'Convinces with a safe way out', 'In the yard: one silent strike, two squares'],
    pic: 'sayo-corridor', cuts: ['sayo-lunge', 'sayo-cut', 'sayo-rain'], win: 'sayo-beam' },
  mikage: { name: 'Mikage', line: 'The patient shot. Waits, then does not miss.', arms: 'Silenced pistol', gift: 'Steady', does: 'The last instant before she acts slows for her.', use: 'Two long shots across the yard. And in every press, the ring slows at the end.', best: ['Best as someone else', 'Attention comes naturally to her', 'In the yard: two long shots down a lane'],
    pic: 'mikage-walk', cuts: ['mikage-aim', 'mikage-roof', 'mikage-park'], win: 'mikage-chair' },
  akane: { name: 'Akane', line: 'Builds. Weak first swing, terrifying fifth.', arms: 'Katana and pistol', gift: 'Red Edge', does: 'Every blow that lands makes her next one heavier.', use: 'Against Hollis, every blow that lands adds to the next.', best: ['Best straight through', 'Convinces with a promise. Never with charm', 'In the yard: one strike that drops everyone near her, and is heard'],
    pic: 'akane-draw', cuts: ['akane-blade', 'akane-side', 'akane-draw'], win: 'akane-kneel' },
};
export const OWN = { cut: 'sayo', steady: 'mikage', edge: 'akane' };
export const GAME = {
  reach: { n: 1, name: 'Reach him', what: 'Get to the crew room without waking the terminal.' }, convince: { n: 2, name: 'Convince him', what: 'He has reasons to stay. Find the one that moves him.' }, yard: { n: 3, name: 'Cross the yard', what: 'From the terminal to the door in the customs shed.' }, hollis: { n: 4, name: 'Hollis', what: 'Lantern’s ace is on the pier.' },
};
export const GIFT = {
  ear: { name: 'True Ear', by: 'A court interpreter nobody has lied to in twenty years', use: 'Hear whether Reyes believes what Lantern told him. If he doubts it, the truth opens.', stand: 'One more look around his room.', act: 'She hears it before it moves.' },
  hands: { name: 'Still Hands', by: 'A watch repairer whose hands have never shaken', use: 'Against Hollis: one answer that needs no press. It lands.', stand: 'Every press is a little wider.', act: 'Nothing in her shakes.' },
  way: { name: 'Wayfinder', by: 'A long-haul driver who has never been lost', use: 'In the yard: see every light, and the way through them.', stand: 'Faster on her feet, and one more step a turn in the yard.', act: 'She sees the one place to stand.' },
  faces: { name: 'Kept Faces', by: 'A retired schoolteacher who remembers every face she has seen', use: 'In the terminal: know who among the travellers is Lantern’s, who carries a crew pass and who has the radio.', stand: 'See every hunter’s next move in the yard, however far.', act: 'She has seen that shoulder drop before.' },
  face: { name: 'Borrowed Face', by: 'A wedding singer everyone mistakes for someone they know', use: 'In the terminal: for seven seconds they take her for one of their own.', stand: 'Harder to notice.', act: 'For a moment Hollis sees a friend.' },
  self: { name: 'Second Self', by: 'A night nurse who has been seen on two wards at once', use: 'In the yard: leave an image behind. They run to it.', stand: 'Easier to slip out of a grip.', act: 'The one Hollis hits is not there.' },
  word: { name: 'Sweet Word', by: 'A late-night radio host people simply believe', use: 'With Reyes: one thing she says is simply believed.', stand: 'More charming, whoever she is. Attention sounds natural.', act: '“Behind you,” she says, and Hollis looks.' },
  luck: { name: 'Small Luck', by: 'A bus driver who has never hit a red light', use: 'In the terminal: the first time somebody notices her, he doesn’t.', stand: 'Exposure rises a fifth less.', act: 'Hollis’s heel finds the only wet plank.' },
  skin: { name: 'Iron Skin', by: 'A steelworker who has never broken a bone', use: 'Against Hollis: one blow does nothing to her.', stand: 'One more wound before she falls.', act: 'She lets it land.' },
  heavy: { name: 'Heavy Hand', by: 'A baker who once lifted a car off a child', use: 'Against Hollis: one blow that hits far harder.', stand: 'Every clean blow hits harder.', act: 'All of it, in one blow.' },
  quick: { name: 'Quick', by: 'A bicycle courier who is always already there', use: 'Against Hollis: answer, then strike again before she can.', stand: 'One move in the yard before anyone else.', act: 'She has already moved.' },
  tireless: { name: 'Tireless', by: 'A lighthouse keeper who has not slept in nine years', use: 'In the yard: move twice in one turn, once.', stand: 'Exposure cools between one part of the night and the next.', act: 'She is not even breathing hard.' },
  cut: { name: 'Quiet Cut', act: 'It is already done. Hollis has not noticed.' }, steady: { name: 'Steady', act: 'The last instant slows.' }, edge: { name: 'Red Edge', act: 'Heavier than the last one.' }, weapon: { name: 'No gift', act: 'Steel and nerve.' },
  ten: { name: 'Ten Ahead', by: 'Daniel Reyes, who has never had an accident', use: 'She sees what is about to happen and changes what she does.', stand: 'Harder to surprise.' },
  hush: { name: 'Hush', use: 'The gift she touches stops working for a while.' }, breath: { name: 'Last Breath', use: 'The worse she is hurt, the harder she hits.' },
};
export const PREP = {
  watch: { name: 'Watch Hollis', what: 'Two nights in a parked car outside her hotel.', gain: 'Lantern’s ace carries five gifts. Learn two of them before you lend yours.', back: 'Two of her gifts, seen with our own eyes.' },
  file: { name: 'Read his file', what: 'What burned, and what did not.', gain: 'Learn why Reyes holds out, and what Lantern is lying about.', back: 'The Registry moved him twice, then burned. His sister Ana vanished that night. Lantern says it has her. It does not: the woman in the photograph they gave him is somebody else.' },
  yard: { name: 'Walk the yard', what: 'By daylight, with a ticket to Bainbridge.', gain: 'Learn a second way across.', back: 'There is a walkway under the pier. It is slow and wet, and nobody lights it.' },
  fog: { name: 'Wait for the fog', what: 'One more night. The forecast is good. That is, bad.', gain: 'Lantern’s watchers see less far.', back: 'At one in the morning the end of the pier is a rumour. Their torches stop short.' },
};
export const BRIEF = ['Daniel Reyes works the night crossing. He sees ten seconds ahead, and he is on the list.', 'Lantern knows it too. Its people are watching the terminal, and its ace, Evelyn Hollis, is in the city.', 'Send one of ours. Bring him home.'];
export const APPROACH = {
  unseen: { name: 'Unseen', from: 'From the water', how: 'The quay is dark and long. In the dark, eyes are slow.' }, face: { name: 'As someone else', from: 'By the front door', how: 'A crew jacket. They look and look away, until the jacket wears thin. Stand at a lit spot to belong again.' }, straight: { name: 'Straight through', from: 'By the vehicle gate', how: 'She takes them down as she comes, from any side. Bodies get found.' },
};
export const REACHED = { in: { clean: ['Nobody looked up', 'The crew room door closes behind her.'], seen: ['Inside, and not quietly', 'Somebody out there is describing her on a radio.'] }, alarm: ['The terminal is awake', 'She gets to the crew room with the bell ringing. Everything after this is harder.'] };
export const NEWS = { noticed: 'He has seen her.', luck: 'He looks straight at her, and sneezes. Small Luck.', blown: 'The jacket has stopped working.', alarm: 'Seen a second time. The alarm goes.', alarmslip: 'He turns round and shouts. The alarm goes.', panic: 'People get up and run.', down: 'Down. Nobody heard.', cut: 'Quiet Cut. He is still standing. He does not know yet.', loud: 'Down, and somebody heard.', slipped: 'He turns round.', held: 'She tears loose. The whole hall heard it.', found: 'Somebody has found him.', pass: 'She has a crew pass.', radio: 'That was the man with the radio. They are slower without him.', coin: '', face: 'They nod to her. She is one of theirs.', lost: 'He has lost her.', grab: 'He has her by the arm.', in: '' };

export const WAY = { asylum: { name: 'A safe way out', short: 'Asylum' }, seduce: { name: 'Attention', short: 'Seduction' }, bargain: { name: 'A promise', short: 'A bargain' }, truth: { name: 'The truth', short: 'The truth' } };
export const MOOD = ['Shut', 'Listening', 'Wavering', 'Ready'];
export const LOOK = {
  photo: { name: 'The photograph', says: 'Two children on a jetty. On the back, in pencil: Ana, 9. Dan, 14. The frame is worn where he holds it.' }, bag: { name: 'The bag', says: 'A bag, packed. There is dust on it. He has been ready to leave for a long time.' },
  mugs: { name: 'The shelf', says: 'Two mugs. One of them has never been used.' }, phone: { name: 'The telephone', says: 'Lantern’s telephone, listening. She turns it face down. He breathes out. He will hear her for longer.' },
};
export const HOLDS = {
  who: 'You’re not with them. They knock.', burned: 'Twice, you people moved me. The third time I rang the number, and it was the number of a house on fire.', ana: 'My sister was on that list too. They tell me she’s comfortable. That’s the word they use. Comfortable, as long as I work my shifts.',
  alone: 'Two years on this boat. I say good night to four hundred people, and not one of them knows my name isn’t Dan.', ten: 'I see ten seconds ahead. It’s enough to keep a ferry off the rocks. It’s never been enough for anything that mattered.',
  door: 'If I walk out with you, there’s a whole pier with nothing on it, and a woman who runs faster than a car.', after: 'Say I come. Then what? Another town, another name, another job where I don’t talk to anyone.',
};
// [what she says, what he answers]. seduce: one for each spy
export const SAY = {
  who: { asylum: ['There’s a door at the end of the pier. For the next hour it leads somewhere else.', 'There’s always a door, with you people.'], bargain: ['Nobody stays anywhere this cold unless he’s being paid in something. What is it?', 'You’re direct, at least.'], truth: ['I’m going to tell you something you won’t like. It’s true, and you half know it.', 'That would make a change.'],
    seduce: { mikage: ['No. I thought you might like to be asked.', '…That’s new.'], sayo: ['I don’t knock. I was waiting for you to look up.', 'How long were you standing there?'], akane: ['You’re better looking than your file.', 'Is that what they told you to say?'] } },
  burned: { asylum: ['I know. I was in it. So this time I found the way out myself, and I walked it before I came to you.', 'You walked it. Nobody ever walked it first.'], bargain: ['Then we owe you. Say what it’s worth.', 'You can’t pay for that. You can say sorry for it.'], truth: ['Ask who lit it. The same people who tell you your sister is comfortable.', '…I did ask. They changed the subject.'],
    seduce: { mikage: ['Then forget the number. Tonight you’ve got me.', 'It was a lovely voice on the telephone, too.'], sayo: ['Forget the number. I’m here.', 'So was the last one.'], akane: ['Forget the number. I’ll give you mine.', 'My house burned down, and you’re flirting.'] } },
  ana: { asylum: ['You can’t help her from here. With us, you’d be safe.', 'I’d be safe. And what would she be?'], bargain: ['Come home with me, and I’ll look for her. Not the Registry. Me.', 'Say her name, then. …All right. You did your reading.'], truth: ['They haven’t got her. Ask them for one word only she would say.', 'I asked. A month ago. They’re still “arranging it”.'],
    seduce: { mikage: ['You carry that alone every night. You don’t have to, tonight.', 'Don’t. Not with her in it.'], sayo: ['Put it down for a minute. Look at me.', 'Not with her in it. No.'], akane: ['Let me take your mind off it.', 'Get out.'] } },
  alone: { asylum: ['There’s a house with people in it. You’d be one of them.', 'One more of them. I know how that goes.'], bargain: ['Ana would know your name.', 'That’s low. It’s true, but it’s low.'], truth: ['Lantern knows your name. That’s who says it.', 'I know who says it.'],
    seduce: { mikage: ['Daniel. I’ve wanted to say it since I saw you on the car deck.', '…Say that again some time.'], sayo: ['Daniel. I have two names as well. You’d have to come with me to learn the other one.', 'That’s not fair. Now I want to know.'], akane: ['So come home with me. I’m more fun than a ferry.', 'I’m sure you are. No.'] } },
  ten: { asylum: ['We had people who could teach you to hold it.', 'Had.'], bargain: ['Lend me your ten seconds, and I’ll use them to get her back.', 'Nobody’s ever asked to borrow it. They just measure it.'], truth: ['That’s what they want. Not you, and not her. They want to copy it.', 'I’d worked that much out.'],
    seduce: { mikage: ['And ten seconds from now, am I still here?', 'He looks, and nearly smiles. “You’re closer.”'], sayo: ['Then look. What do I do next?', 'He looks, and nearly smiles. “You stay.”'], akane: ['Ten seconds is plenty.', 'It really isn’t.'] } },
  door: { asylum: ['I’ve counted the steps and I’ve counted the men. You stay one step behind me, all the way.', 'One step. I can do one step.'], bargain: ['Get across that pier, and I owe you one. Anything.', 'You’ll owe me a funeral.'], truth: ['She’s decent, and she’s wrong. They lied to her about Ana as well.', '…She would be the last to know, wouldn’t she.'],
    seduce: { mikage: ['Then you’ll have to stay very close to me.', 'That’s not a plan. It’s not a bad one, though.'], sayo: ['Stay close. I won’t mind.', 'That’s not a plan.'], akane: ['Let her chase you. You’ll like me better.', 'This isn’t a game.'] } },
  after: { asylum: ['No. One house, one name, your own. Nobody moves you again unless you ask.', 'My own name.'], bargain: ['After that, we find Ana. That’s the work. You’d be in it.', 'In it. Not waiting for it.'], truth: ['After that, they’ve got nothing on you. They never had.', 'That’s not a life. That’s just the end of this one.'],
    seduce: { mikage: ['There’s a kitchen. I’m usually in it at four in the morning.', 'I’m usually up at four.'], sayo: ['I don’t talk to anyone either. We could not talk together.', 'That’s the best offer I’ve had in two years.'], akane: ['Then you buy me a drink, and we see.', 'And that’s the plan. For my life.'] } },
};
export const GUESS = { who: ['They’re lying to you. I can’t say about what.', 'Then come back when you can.'], other: ['What if they haven’t got her at all?', 'What if. I’ve had two years of what if.'] };
export const BELIEVED = 'He doesn’t argue. For a moment it is simply true.';
export const HEARD = 'She listens to how he says “comfortable”. He has never believed it. He only stopped saying so.';
export const ASK = { sayo: 'It’s time. Come with me.', mikage: 'Come with me, Daniel.', akane: 'Get your coat, Daniel.' };
export const YES = { asylum: 'He picks up the bag. It has been packed for two years.', seduce: '“One condition,” he says. “You keep calling me Daniel.”', bargain: '“You find her,” he says. “You, not the Registry.” He puts the photograph in his breast pocket.', truth: 'He picks up Lantern’s telephone, looks at it for about ten seconds, and drops it in the bin.' };
export const NOTYET = ['“No.” He says it kindly. “Not on that.”', '“You’re asking too soon,” he says. “I’d know.”'];
export const SHUT = 'He reaches for the telephone. Then headlights cross the ceiling, and nobody in the room is choosing any more. He comes because there is no other door. Not because of her.';

export const YARD = { in: ['Through the shed door', 'He goes first. She turns round to close it, and there is somebody on the pier.'], late: ['Headlights on the pier', 'They are out in the open when the car stops across the way. A woman gets out of it. She is not in a hurry.'], taken: ['They have him by the coat', 'She gets him back. It costs her, and it costs time. When the pier goes quiet it is because somebody else has arrived.'] };
export const H = {
  arrive: { won: ['Evelyn Hollis', '“Tell him he can still come back,” she says. “He’s safe with us. You people burned.”'], lost: ['Evelyn Hollis', '“Let go of him,” she says, quite gently. “You’ll only get him hurt.”'] },
  tell: { ear: 'She stops walking. Her head tilts. She is listening to you breathe.', quick: 'Her weight drops on to her front foot. Two blows are coming, not one.', skin: 'She lowers her guard and walks straight at you. She wants you to hit her.', hush: 'An open hand, reaching. Not for your throat. For your {gift}.', breath: 'She is failing now, and every beat costs her. She breathes out, and the planks crack under her.' },
  land: { win: { clean: 'She never had a chance to finish it.', close: 'It gets through.', miss: 'It should have worked. It came too late.' }, even: { clean: 'Blow for blow, and yours was better.', close: 'Blow for blow.', miss: 'Hers got there first.' }, lose: { clean: 'It should not have worked. It did.', close: 'She was ready for it.', miss: 'She was ready for it. It hurts.' }, plain: { clean: 'Plain steel, and enough of it.', close: 'A scratch, paid for.', miss: 'Not without a gift. Not against her.' } },
  won: ['She sits down', 'Against the shed door, as if she were only tired. “I was keeping them safe,” she says. She means it. Then the pier is quiet.'], lost: ['Taken', 'Hollis catches her before she hits the planks, and puts her own coat round her. “It’s all right,” she says. “You’re safe now.”'],
};
export const KEEP = { ear: 'Copied from an interpreter Lantern still holds. You already have the real one.', skin: 'Copied from a steelworker’s brother.', quick: 'Copied from a girl who ran for her school.', hush: 'You have never had this one.', breath: 'You have never had this one.' };
export const END = { full: ['Home', 'Reyes is through the door, and so is she.'], quiet: ['Home, but not ours', 'Reyes is safe. He has not forgiven anybody. He keeps his gift to himself.'], swap: ['He is home. She is not', 'Reyes went through the door. She stayed on the pier so that he could. Lantern has her.'], swapQuiet: ['He is home. She is not', 'Reyes went through the door she held for him. Lantern has her, and he will not say what he thinks of that.'], none: ['The pier is empty', 'Lantern has them both. The door in the customs shed is a cupboard again.'] };

// What each thing changed tonight. d is what the rules counted. Returns [text, did it matter].
export function did(id, n) {
  const d = n.did[id] ?? {}, r = n.reach, c = n.convince, y = n.yard, h = n.hollis, t = (k) => (k === 1 ? 'once' : k === 2 ? 'twice' : `${k} times`);
  switch (id) {
    case 'watch': { const met = n.watched.filter((g) => h?.log.some((e) => e.g === g)); return met.length ? [`You knew ${met.map((g) => GIFT[g].name).join(' and ')} on sight. Every press against ${met.length > 1 ? 'them' : 'it'} was wider.`, 1] : ['She never used the two you had watched.', 0]; }
    case 'file': return d.truth ? [`You knew Lantern was lying about Ana, and said so ${t(d.truth)}.`, 1] : ['You knew Lantern was lying about Ana. You never said it.', 0];
    case 'yard': return y?.under ? [`${y.under} of her ${y.turns} turns ended on the walkway under the pier, where nobody looks.`, 1] : ['The walkway was there. She stayed above it.', 0];
    case 'fog': return ['Every torch in the terminal and the yard reached less far.', 1];
    case 'ear': return d.truth ? ['She heard that he never believed them, and the truth opened.', 1] : d.look ? ['It gave her one more look around his room.', 1] : d.used ? ['She heard his doubt, and did not use it.', 0] : ['He never needed listening to that closely.', 0];
    case 'hands': return [d.used ? 'One answer landed without a press. Every other press was wider.' : 'It made every press a little wider.', 1];
    case 'way': return [d.used ? 'She saw every light in the yard and the way between them, and walked one step further each turn.' : 'One more step each turn in the yard.', 1];
    case 'faces': return d.pass ? ['She knew which of them carried a pass, and took it from him.', 1] : d.radio ? ['She knew who had the radio, and he went first.', 1] : ['She knew Lantern’s people from the travellers, and every hunter’s next move in the yard.', 1];
    case 'face': return [d.used ? 'For seven seconds they took her for one of their own.' : 'Eyes were slower to settle on her.', d.used || d.hid ? 1 : 0];
    case 'self': return d.used ? [`The hunters ran to somebody who was not there${d.fooled ? ', and looked straight past her' : ''}.`, 1] : d.slip ? ['She slipped out of a grip more easily.', 1] : ['The image was never needed.', 0];
    case 'word': return d.used ? ['He simply believed one thing she said.', 1] : d.charm ? ['Everything she said to him was worth a little more.', 1] : ['It was never spoken.', 0];
    case 'luck': return d.used || d.saved ? [`${d.used ? 'A man looked straight at her and saw nothing. ' : ''}${d.saved ? `It kept exposure ${d.saved} lower.` : ''}`.trim(), 1] : ['Nothing went wrong, so nothing had to go right.', 0];
    case 'skin': return [d.used ? 'One of Hollis’s blows did nothing at all. And she could take one wound more.' : 'She could take one wound more.', 1];
    case 'heavy': return d.used || d.blow ? [`${d.used ? 'One blow did the work of two. ' : ''}${d.blow ? `It made her clean blows heavier ${t(d.blow)}.` : ''}`.trim(), 1] : ['No clean blow landed for it to help.', 0];
    case 'quick': return [d.used ? `She struck twice before Hollis moved${d.dmg ? '' : ', and missed the second'}. She also moved first in the yard.` : 'She moved first in the yard.', 1];
    case 'tireless': return d.used || d.rested ? [`${d.used ? 'She moved twice in one turn in the yard. ' : ''}${d.rested ? `Exposure cooled by ${d.rested}.` : ''}`.trim(), 1] : ['She never had to do anything twice.', 0];
    case 'cut': return d.reach ? [`${d.reach === 1 ? 'One man' : 'Two men'} in the terminal went down without anyone finding out.`, 1] : ['Her blade stayed quiet by staying where it was.', 0];
    case 'steady': return [d.yard ? `She fired ${t(d.yard)} across the yard. And the last instant of every press slowed.` : 'The last instant of every press slowed for her.', 1];
    case 'edge': return d.hollis ? [`Her blows on Hollis added ${d.hollis} to one another.`, 1] : ['It never had the chance to build.', 0];
    case 'ten': return d.used ? ['He saw it ten seconds early, and it never happened.', 1] : ['He never had to say “wait”.', 0];
  }
}
