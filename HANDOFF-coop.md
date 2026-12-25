# Handoff: two heroes, the co-op version (`coop.html`)

**The question:** is the timed-press roguelike better with one hero each, on two devices? Brian asked for it on Dec 25, 2026: "a new modified prototype for co-op multiplayer, in this case for 2 players where each controls one character", on "Own devices, online".

## State
Built and checked. **Online play is switched off** until Brian approves the public introduction service (below). Until then the page plays with the computer as partner, or between two windows of one browser. Not yet scored.

**To switch online play on after his yes:** `online: true` in `src/coop/data.js`, run `npm run check -- --only=coop`, merge, then try it once between two real networks.

## What two players change
- **The last beat belongs to both.** When the partner attacks, press on the last blow too: 15% of what the attack did again for a good press, 25% for a perfect one, and your hero leaps in. When the partner guards alone, landing their last blow with them makes both strike back.
- **Everyone guards for themselves.** A blow on both asks both to press, and each verdict counts for that hero only.
- **Own attacks, shared road.** Each player learns, practises, trains and buys attacks for their own hero. Road, Relics and events need both to pick the same. One purse, one pouch. One-try events: one landing it is enough, both landing it pays 30 gold more.
- Each hero starts with two attacks and learns two in act one, one in act two, one in act three. Nothing is ever replaced (the slower progression).
- Clicking an enemy on the partner's turn suggests it to them. You see what they are looking at.

## How it works
- Both devices run the same fight from the same dice and send only choices and presses. Your own presses are judged on your own device at once, so the line never delays them. Pages between fights go through whoever opened the game (the host), so both devices apply things in one order.
- Both compare the whole fight at the start of every turn; if they ever differ, both go back to the last stop and the check fails.
- A lost line: the host keeps the run; when the partner opens the link again, both go on from the last stop and a fight starts over.
- `src/coop/`: numbers `data.js`, rules `rules.js`, automatic pairs `players.js`, the line `net.js`, flow `main.js`, pages `pages.js`. The rest is `src/roguelike/`, whose pages play as before.

## The introduction service (needs his yes)
Trystero 0.27.0 (free, MIT licence, no account). Public Nostr relays carry a short scrambled introduction; after that the two devices talk directly, encrypted. A public address helper (Google, Cloudflare) tells each device its own address. So the two players can see each other's internet address. By the maker's own figure some pairs of networks (roughly one in ten) cannot connect directly, and there is no fallback without a paid or signed-up service. PeerJS was ruled out: its free helper servers are gone.

## Checked
`npm run check -- --only=coop --no-build --device=laptop|phone --part=pair|uneven|late|drop|bot|online|live`. Two linked pages play whole runs with uneven clocks; a partner leaves in a fight and comes back; the computer partner; the real online link between two separate browsers, introduced by a small server on the same machine.
`npm run coop-sim` writes `BALANCE-coop.md`: two players who land 88% win 48% of runs (the slower solo version: 45%).

## Not checked
Two real devices on two networks, the public relays themselves, a real phone, and how the shared beat feels with a real delay between two people.
