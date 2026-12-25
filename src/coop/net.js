// The line between two devices. Every kind of link offers the same few things: send(message), on(what, fn), close().
// 'join' = the other player is there, 'lost' = they are gone, 'data' = something they sent (in order, never lost while the link holds).
import { D } from './data.js';
const hooks = () => { const h = {}; return { on: (k, f) => { h[k] = f; }, fire: (k, ...x) => h[k]?.(...x) }; };
export const newCode = () => Array.from(crypto.getRandomValues(new Uint8Array(D.duo.room)), (n) => 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[n % 31]).join('');
export const cleanCode = (x) => String(x || '').toUpperCase().replace(/[^A-Z2-9]/g, '').slice(0, 12);

// two windows of one browser: for trying the game on one computer, and for the check
function local(code, host) {
  const { on, fire } = hooks(), ch = new BroadcastChannel('coop-' + code), me = Math.random().toString(36).slice(2); let mate = null, dead = false; const put = (m) => { if (!dead) ch.postMessage({ from: me, host, ...m }); };
  ch.onmessage = ({ data: m }) => { if (dead || m.host === host) return; if (m.t === 'here' || m.t === 'back') { if (mate !== m.from) { if (mate) fire('lost'); mate = m.from; if (m.t === 'here') put({ t: 'back' }); fire('join'); } else if (m.t === 'here') put({ t: 'back' }); return; } if (m.from !== mate) return; if (m.t === 'bye') { mate = null; fire('lost'); return; } if (m.t === 'data') fire('data', m.d); };
  const bye = () => { put({ t: 'bye' }); dead = true; ch.close(); }; addEventListener('pagehide', bye); setTimeout(() => put({ t: 'here' }), 0); return { kind: 'local', on, send: (d) => put({ t: 'data', d }), close: () => { removeEventListener('pagehide', bye); if (!dead) bye(); } };
}
// the computer plays the other hero: main.js asks it directly, so nothing is sent
function bot() { const { on, fire } = hooks(); setTimeout(() => fire('join'), 0); return { kind: 'bot', on, send() {}, close() {} }; }
// two devices anywhere. Public relays only introduce the two; after that they talk to each other directly
const HERE = /^ws:\/\/localhost:\d+$/.exec(new URLSearchParams(location.search).get('relay') || '')?.[0]; // the check's own introduction server, on this machine only
function online(code, host) {
  const { on, fire } = hooks(); let room = null, act = null, mate = null, dead = false;
  import('trystero').then(({ joinRoom, getRelaySockets }) => {
    if (dead) return; room = joinRoom({ appId: 'two-heroes-coop-1', password: 'two-heroes-' + code, ...(HERE ? { relayConfig: { urls: [HERE] }, rtcConfig: { iceServers: [] } } : { relayConfig: { redundancy: D.duo.relays } }) }, code); act = room.makeAction('m');
    room.onError((e) => { if (!mate && ['room-full', 'peer-connect-failed'].includes(e.code)) fire('error', e.code); }); // one introduction server failing is normal; the others carry on
    setTimeout(() => { if (!dead && !mate && !Object.values(getRelaySockets()).some((w) => w?.readyState === 1)) fire('error', 'relays'); }, 15000);
    act.onMessage((d, { peerId }) => { if (d?.t === 'role') { if (d.host === host) return; if (mate && mate !== peerId) { if (host) act.send({ t: 'full' }, { target: peerId }); return; } if (!mate) { mate = peerId; act.send({ t: 'role', host }, { target: peerId }); fire('join'); } return; } if (d?.t === 'full') { fire('error', 'full'); return; } if (peerId === mate) fire('data', d); });
    room.onPeerJoin(({ peerId }) => { act.send({ t: 'role', host }, { target: peerId }); }); room.onPeerLeave(({ peerId }) => { if (peerId === mate) { mate = null; fire('lost'); } });
  }).catch((e) => fire('error', String(e?.message || e)));
  return { kind: 'online', on, send: (d) => { if (mate) act.send(d, { target: mate }).catch(() => {}); }, close: () => { dead = true; room?.leave(); } };
}
export const connect = (kind, code, host) => (kind === 'bot' ? bot() : kind === 'local' || !(D.duo.online || HERE) ? local(code, host) : online(code, host));
