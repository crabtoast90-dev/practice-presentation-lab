"""Her finished moves on a second body: the same turns of every joint, its own bone lengths, its own sword.   python3 tools/video-fit-scaling/second.py        then cloth.mjs
What had to be told per body stands in ADJUST; the rest follows from the two skeletons."""
from moves import *
K = knight(); H = HERS; leg = lambda b: b['L'][2] + b['L'][3]; top = lambda b: (b['rest']['uarmL'] + b['rest']['uarmR']) / 2
LEG = leg(K) / leg(H); ARM = (K['L'][0] + K['L'][1]) / (H['L'][0] + H['L'][1]); HIP_K, HIP_H = K['rest']['pelvis'][1], H['rest']['pelvis'][1]; BLADE = 1.35 / 1.10
FROM = dict(cuts='u-cuts')          # her quick cuts with the underhand swing reworked (kickoff 86)
ADJUST = dict(aim=dict(cuts=[(1.385, .24, .13)]), wide=.03, low=.0,
    round=dict(combo=[(.345, .035, [.001, .046, .027], [4.6, -6.8, 3.3]), (2.12, .045, [-.006, .009, .005], [2.5, -5.8, 5.6])]))          # round: (when, how long, hands in metres, blade in degrees, both as his chest sees them) the sword goes round his big shoulder plate; found by around.py
          # aim: (when, metres, how long around it) the blade is lowered so that it still meets a robot that has not grown; wide: feet further apart; low: hips lower
def past(c, t, rows):
    for at_, w, hands, deg in rows:
        e = np.exp(-.5 * ((t - at_) / w) ** 2); M = c['rot']['chest']
        if e > .003: T = M @ R.from_rotvec(np.radians(deg) * e).as_matrix() @ M.T; c['grip'] = c['grip'] + M @ (np.array(hands) * e); c['blade'] = T @ c['blade']; c['edge'] = T @ c['edge']
    return c
def shoulders(c, rest): return c['pel'] + c['rot']['pelvis'] @ (rest['spine'] - rest['pelvis']) + c['rot']['spine'] @ (rest['chest'] - rest['spine']) + c['rot']['chest'] @ ((rest['uarmL'] + rest['uarmR']) / 2 - rest['chest'])
def onto(c, drop=0.):
    """One moment of hers as one of his."""
    scale = np.array([LEG, LEG, LEG]); p = c['pel'] * scale; p[1] = c['pel'][1] / HIP_H * HIP_K - ADJUST['low']; q = dict(c, pel=p); s0, s1 = shoulders(c, H['rest']), shoulders(q, K['rest']); f = lambda x: s1 + (x - s0) * ARM
    q['grip'] = f(c['grip']) - Y * drop; q['elbow'] = {}; q['knee'] = {}; q['ball'] = {}
    for s, k in (('L', 1), ('R', -1)): q['elbow'][s] = f(c['elbow'][s]); q['knee'][s] = c['knee'][s] * scale; b = c['ball'][s]; q['ball'][s] = np.array([b[0] * LEG + k * ADJUST['wide'], K['sole'] + (b[1] - .022) * LEG, b[2] * LEG])
    return q
if __name__ == '__main__':
    use(K); rows = json.load(open(NEW + 'knight.json')); print('leg', round(LEG, 3), 'arm', round(ARM, 3))
    for name, folder in (('stance', OLD), *(('a-' + m, OLD) for m in (sys.argv[1:] or ('slash', 'combo', 'cuts')))):
        m, C, B = read(FROM.get(name[2:], name) if name[:2] == 'a-' else name, folder); bare = name.replace('a-', ''); far = B[0][0][2]; move = [(np.array([t[0], t[1], t[2] + far * (LEG - 1)]), r) for t, r in B]; Q = [past(onto(c, sum(d * np.exp(-.5 * ((i / FPS - t) / w) ** 2) for t, d, w in ADJUST['aim'].get(bare, []))), i / FPS, ADJUST['round'].get(bare, [])) for i, c in enumerate(C)]
        info = {k: v for k, v in m.items() if k not in ('frames', 'bones', 'robot', 'width', 'cloth')}; info['root'] = [0, 0, m['root'][2] * LEG]; info['tip'] = 1.35
        save('k-' + bare if bare != 'stance' else 'stance', Q, move, info)
