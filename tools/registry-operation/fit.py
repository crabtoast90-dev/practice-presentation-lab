"""Where each raw body's joints are, and how its head sits. Body numbers: its own height is 1. Head sizes and places: metres in the joint's own space (Y up, Z forward, X to its left).
The bodies were drawn with heads on; that head is cut away (`cut`) and the detailed one, made from its own sheet, put in its place."""
import numpy as np
def off(y0, r=.075, back=None):
    """Takes away the drawn head: everything over y0 near the middle; `back` also takes long hair behind the shoulders."""
    def f(g):
        a = (g[:, 1] > y0) & (np.abs(g[:, 0]) < r)
        return a if back is None else a | back(g)
    return f


FIT = {}
NECK = lambda y, r, x=0, z=0: (lambda g, t: (g[:, 1] > y) | (np.hypot(g[:, 0] - x, g[:, 2] - z) < r))      # the head sheet's shoulders go, its neck stays
OLD_sayo = dict(shoulder=(.100, .800, -.005), elbow=(.165, .668, -.002), wrist=(.222, .560, .004), fist=(.240, .512, .018), hip=(.055, .535, .010), knee=(.082, .300, -.008), ankle=(.104, .085, -.030), armpit=.078, crotch=.497, fold=.03, lean=.35, cut=off(.862, .10), rig=dict(shw=.215, tip=.62),
    parts=dict(head=dict(bone='head', pivot=(.0, .20, -.02), size=.56, px=1024, keep=NECK(.30, .17))))
OLD_mikage = dict(shoulder=(.094, .805, .004), elbow=(.150, .668, .006), wrist=(.186, .560, .006), fist=(.200, .505, .012), hip=(.055, .535, .010), knee=(.078, .300, .0), ankle=(.080, .085, -.012), armpit=.080, crotch=.46, fold=.05, foldsoft=.12, half=.14, lean=.24, cut=off(.872, .10), rig=dict(shw=.205),
    parts=dict(head=dict(bone='head', pivot=(0, .20, 0), size=.56, px=1024, turn=[('y', 180)], keep=NECK(.28, .16))))
OLD_akane = dict(shoulder=(.102, .805, -.002), elbow=(.168, .672, .0), wrist=(.222, .560, .010), fist=(.243, .515, .016), hip=(.055, .540, .010), knee=(.090, .300, .0), ankle=(.120, .075, .004), armpit=.092, crotch=.50, fold=.03, half=.03, lean=.30, legout=.30, cut=off(.872, .09), rig=dict(shw=.215),
    parts=dict(head=dict(bone='head', pivot=(0, .20, 0), size=.56, px=1024, turn=[('y', 180)], keep=NECK(.26, .16))))
# ---- the new way (forge.py). cut: what of the drawn body goes: over the shoulders only a cone round the neck stays, `collar` = (height, radius) pairs round (0, back).
# seat: size and place of the separate head in body units (seat.py lays it over the drawn head), then turns about y and x. bust: under this height of the head's own file only the neck and what is hair stays.
def collar(pairs, back, hairback=None):
    ys, rs = zip(*pairs)
    def f(g): r = np.hypot(g[:, 0], g[:, 2] - back); a = (g[:, 1] > ys[0]) & (r > np.interp(g[:, 1], ys, rs)); a |= g[:, 1] > ys[-1]; return a if hairback is None else a | ((g[:, 1] > hairback[0]) & (g[:, 2] < hairback[1]))
    return f


FIT['kaya'] = dict(allskin=lambda P, u, r: np.clip((np.abs(P[:, 0]) - .058 - np.maximum(0, P[:, 1] - .80) * .33) / .005, 0, 1) * (np.abs(P[:, 0]) < .13) * np.clip((P[:, 1] - .772) / .006, 0, 1) * np.clip((.848 - P[:, 1]) / .005, 0, 1), shoulder=(0.09, 0.8, -0.011), elbow=(0.158, 0.672, -0.011), wrist=(0.228, 0.568, 0.0), fist=(0.243, 0.518, 0.005), hip=(.055, .540, .008), knee=(.090, .300, -.010), ankle=(.108, .080, -.022), armpit=0.062, crotch=.51, fold=.03, lean=0.33, cut=collar([(.8325, .062), (.840, .048), (.847, .040), (.852, .0385), (.862, .036)], -.008, (.822, -.047)), soft=.026, rig=dict(shw=.194),
    seat=(.193, .0, .8018, -.012, 0, 0), bust=(.25, .13), chin=.30, mouth=.395, eyes=.585, hairline=.76, tris=dict(body=41000, head=31000, far=13500),
    arms=(.0, .149, .02),
    gloss=lambda P: np.clip((.165 - P[:, 1]) / .01, 0, 1) + ((np.abs(P[:, 0]) > .15) & (P[:, 1] < .68)))      # boots and gloves: leather
OLD_hollis = dict(shoulder=(.105, .805, -.018), elbow=(.170, .672, -.016), wrist=(.222, .555, -.012), fist=(.236, .500, -.014), hip=(.055, .540, .0), knee=(.088, .300, -.008), ankle=(.102, .080, -.024), armpit=.092, crotch=.50, fold=.03, lean=.30, cut=lambda g: (g[:, 1] > .868) & (np.abs(g[:, 0]) < .1) & (np.hypot(g[:, 0], g[:, 2] - .02) < .1) & ~((g[:, 1] < .885) & (np.hypot(g[:, 0], g[:, 2] - .01) > .042)), rig=dict(shw=.220),
    parts=dict(head=dict(bone='head', pivot=(0, .20, 0), size=.56, px=1024, turn=[('y', 180)], keep=NECK(.26, .15))))
FIT['reyes'] = dict(shoulder=(.118, .800, -.006), elbow=(.186, .672, -.004), wrist=(.235, .555, .010), fist=(.250, .505, .018), hip=(.055, .530, .006), knee=(.086, .300, .0), ankle=(.100, .085, -.030), armpit=.106, crotch=.48, fold=.04, lean=.24, cut=off(.880, .085), rig=dict(shw=.240),
    parts=dict(head=dict(bone='head', pivot=(0, .20, 0), size=.56, px=1024, turn=[('y', 180)], keep=NECK(.24, .16))))
FIT['watcher'] = dict(shoulder=(.122, .805, -.020), elbow=(.200, .650, -.016), wrist=(.246, .525, -.002), fist=(.256, .478, .004), hip=(.060, .520, -.004), knee=(.090, .290, -.012), ankle=(.094, .080, -.036), armpit=.136, crotch=.43, fold=.05, foldsoft=.16, half=.16, lean=.12, cut=off(.872, .085), rig=dict(shw=.250),
    parts=dict(head=dict(bone='head', pivot=(0, .20, 0), size=.54, px=768, turn=[('y', 180)], keep=NECK(.24, .18))))
FIT['soldier'] = dict(shoulder=(.120, .800, -.014), elbow=(.185, .660, -.014), wrist=(.226, .535, -.006), fist=(.236, .490, -.002), hip=(.058, .530, -.004), knee=(.086, .300, .0), ankle=(.096, .090, -.026), armpit=.104, crotch=.47, fold=.04, lean=.26, cut=off(.868, .09), rig=dict(shw=.245),
    parts=dict(head=dict(bone='head', pivot=(0, .22, 0), size=.54, px=768, turn=[('y', 180)], keep=NECK(.26, .17))))


# seat, first number: .2732 / (crown minus chin in the head's own file, about .66 to .69, times the body's scale); the head is then as big as Kaya's in metres. Height: so that the chin sits a hair above the drawn one.
FIT['sayo'] = dict(shoulder=(0.088, 0.8, -0.008), elbow=(0.152, 0.67, -0.006), wrist=(0.224, 0.56, 0.008), fist=(0.245, 0.51, 0.015), hip=(.055, .535, .010), knee=(.082, .300, -.008), ankle=(.104, .085, -.030), armpit=0.067, crotch=.497, fold=.03, lean=0.22, soft=.026, rig=dict(shw=0.190, tip=.62),
    cut=collar([(.850, .040), (.856, .0345), (.862, .034)], -.008), seat=(.1898, .0, .8107, -.007, 0, 0), facex=.023, bust=(.25, .135), nape=-.01, chin=.28, mouth=.37, eyes=.555, hairline=.75, skinfrom=(.36, .04, .30), haircolour=(.19, .20, .27), hairshine=.22, skinshine=.62, arms=(.0, .204, .015), allskin=lambda P, u, r: np.maximum(np.clip((np.abs(P[:, 0]) - .062) / .012, 0, 1) * np.clip((P[:, 1] - .775) / .012, 0, 1), np.clip((u - .300) / .006, 0, 1) * (r < .06) * (np.abs(P[:, 0]) > .15)), collar=(.835, .862), tris=dict(body=41000, head=31000, far=13500),
    gloss=lambda P: np.clip((.10 - P[:, 1]) / .01, 0, 1))
FIT['mikage'] = dict(lashcool=.03, eyelight=.05, recolour=lambda y, M, H, hair, skin: (lambda L, f: y + (L * np.array([1.10, .97, .95]) - y) * f * .75)((y @ LUM)[..., None], ((M[..., 1] < .345) & (M[..., 1] > .01))[..., None]), shoulder=(0.082, 0.805, 0.002), elbow=(0.128, 0.67, 0.007), wrist=(0.182, 0.56, 0.019), fist=(0.195, 0.508, 0.022), hip=(.055, .535, .010), knee=(.072, .300, .0), ankle=(.080, .085, -.012), armpit=0.066, crotch=.46, fold=.05, foldsoft=.12, half=.14, lean=0.24, mane=-.036, soft=.026, rig=dict(shw=0.190),
    mirror=True, allskin=lambda P, u, r: np.clip((np.abs(P[:, 0]) - .076) / .006, 0, 1) * np.clip((P[:, 1] - .775) / .012, 0, 1) * np.clip((P[:, 2] + .034) / .006, 0, 1),
    cut=lambda g: (lambda r: (g[:, 1] > .872) | (g[:, 1] > .866) & (g[:, 2] > -.022) | (g[:, 1] > .840) & ((g[:, 2] > -.022) | (np.abs(g[:, 0]) > .062)) & (r > np.interp(g[:, 1], [.840, .850, .866], [.055, .038, .0315])))(np.hypot(g[:, 0], g[:, 2] - .010)),
    seat=(.2032, .0, .8095, .004, 0, 0), facex=.02, bust=(.27, .14), bustfloor=-1, nape=.03, chin=.32, mouth=.415, eyes=.60, hairline=.80, skinfrom=(.34, .34, .64), haircolour=(.36, .19, .17), hairshine=.27, hairlift=.12, skinshine=.56, arms=(.0, .263, .012), armr=.042, armback=-.034, armslim=.94, collar=(.838, .866), tris=dict(body=42000, head=30000, far=13500),
    gloss=lambda P: np.clip((.13 - P[:, 1]) / .01, 0, 1) + ((np.abs(P[:, 0]) > .15) & (P[:, 1] < .56)))
def fringe(y, M, H, hair, skin):
    """The tip of her fringe lay in flecks on the bridge of the nose: below the eyes' line it becomes skin."""
    x, h, z = H[..., 0], H[..., 1], H[..., 2]; near = (z > .10) & (np.abs(x) < .08) & (h > .47) & (h < .54); tone = np.median(y[near & (y @ LUM > .5)], 0); d = (y @ LUM) / (tone @ LUM)
    f = np.clip((.578 - h) / .008, 0, 1) * np.clip((h - .495) / .008, 0, 1) * np.clip((x + .002) / .008, 0, 1) * np.clip((.074 - x) / .006, 0, 1) * (z > .10) * np.clip((.97 - d) / .05, 0, 1); y = y + (tone * .97 - y) * f[..., None]
    b = (M[..., 1] > .60) & (M[..., 1] < .712) & (np.abs(M[..., 0]) < .085) & (M[..., 2] > -.02); L = y @ LUM; own = np.median(y[b & (L > .45) & (y[..., 0] > y[..., 2] + .06)], 0)      # smudges on the belly
    g = np.clip((M[..., 1] - .627) / .004, 0, 1) * np.clip((.690 + .016 * (np.abs(M[..., 0]) < .024) - M[..., 1]) / .004, 0, 1) * b * np.clip((own @ LUM * .93 - L) / .08, 0, 1) * .85; return y + (own * .95 - y) * g[..., None]


FIT['akane'] = dict(recolour=fringe, shoulder=(0.09, 0.805, -0.004), elbow=(0.152, 0.672, -0.003), wrist=(0.231, 0.56, 0.012), fist=(0.243, 0.515, 0.016), hip=(.055, .540, .010), knee=(.090, .300, .0), ankle=(.120, .075, .004), armpit=0.075, crotch=.50, fold=.03, half=.03, lean=0.28, legout=.30, mane=-.050, soft=.026, rig=dict(shw=0.193),
    cut=lambda g: (g[:, 1] > .864) | (g[:, 1] > .846) & (np.hypot(g[:, 0], g[:, 2] + .012) < .034) | (g[:, 1] > .840) & ((np.abs(g[:, 0]) > .050) | (g[:, 2] < -.056)),
    seat=(.195, .0, .8113, -.008, 0, 0), facex=.022, bust=(.206, .15), bustfloor=-1, nape=-.03, flare=(.12, -.03), chin=.30, mouth=.40, eyes=.585, hairline=.74, skinfrom=(.55, .20, .50), haircolour=(.38, .10, .165), hairshine=.21, hairlift=.10, lash=0, sure=1, hairflare=.22, skinshine=.84, allskin=lambda P, u, r: np.maximum(.9 * np.clip((u - .280) / .008, 0, 1) * (r < .06) * (np.abs(P[:, 0]) > .2), .9 * np.clip((P[:, 1] - .628) / .005, 0, 1) * np.clip((.690 - P[:, 1]) / .005, 0, 1) * (np.abs(P[:, 0]) < .085) * (P[:, 2] > -.02)), arms=(.166, .290), armslim=.98, collar=(.832, .862), tris=dict(body=43000, head=29000, far=14000))
FIT['hollis'] = dict(shoulder=(0.092, 0.805, -0.018), elbow=(0.141, 0.672, -0.021), wrist=(0.209, 0.555, -0.014), fist=(0.231, 0.5, -0.006), hip=(.055, .540, .0), knee=(.088, .300, -.008), ankle=(.102, .080, -.024), armpit=0.062, crotch=.50, fold=.03, lean=0.22, soft=.026, rig=dict(shw=0.196),
    cut=lambda g: (g[:, 1] > .884) | (g[:, 1] > .838) & (np.hypot(g[:, 0], g[:, 2] + .006) < np.interp(g[:, 1], [.838, .85], [.030, .0345])) | (g[:, 1] > .866) & (g[:, 2] > .026),
    seat=(.2050, .0, .8030, -.009, 0, 0), facex=.02, bust=(.13, .16), bustfloor=-1, nape=.0, flare=(.10, .0), chin=.33, mouth=.45, eyes=.62, hairline=.80, skinfrom=(.36, .135, .40), hairshine=.60, hairlift=0, skinshine=.66, allskin=lambda P, u, r: np.clip((np.minimum(.030, .016 + (P[:, 1] - .812) * .45) - np.abs(P[:, 0])) / .004, 0, 1) * np.clip((P[:, 1] - .812) / .004, 0, 1) * (P[:, 1] < .90) * np.clip((P[:, 2] + .022) / .006, 0, 1), clothkeep=.08, clothshine=.23, collar=(.845, .880), tris=dict(body=43000, head=29000, far=13500),
    gloss=lambda P: np.clip((.14 - P[:, 1]) / .01, 0, 1) + ((np.abs(P[:, 0]) > .15) & (P[:, 1] < .545)))


# ---- soldier: helmet and mask, no skin at all; watcher: a heavy coat; Reyes: rain jacket with a hood
FIT['soldier'] = dict(shoulder=(0.106, 0.8, -0.016), elbow=(0.156, 0.66, -0.023), wrist=(0.221, 0.535, -0.012), fist=(0.234, 0.49, -0.004), hip=(.058, .530, -.004), knee=(.086, .300, .0), ankle=(.096, .090, -.026), armpit=0.074, crotch=.47, fold=.04, lean=0.20, soft=.026, rig=dict(shw=0.218),
    cut=lambda g: g[:, 1] > np.interp(g[:, 2], [-.05, .02], [.862, .848]), seat=(.206, .0, .7990, -.010, 0, 0), facex=.0, bust=(.13, .0), bustfloor=.14, nape=-.02, chin=.29, mouth=.40, eyes=.60, hairline=.9, skinfrom=(9, 9), hairshine=.30, hairlift=.30, clothlift=.04, handlight=.05, clothkeep=.25, collar=(.830, .858), tris=dict(body=45000, head=27000, far=13500),
    gloss=lambda P: np.clip((.13 - P[:, 1]) / .01, 0, 1) * .6)
FIT['watcher'] = dict(shoulder=(0.108, 0.805, -0.02), elbow=(0.174, 0.65, -0.017), wrist=(0.236, 0.525, -0.006), fist=(0.25, 0.478, 0.0), hip=(.060, .520, -.004), knee=(.090, .290, -.012), ankle=(.094, .080, -.036), armpit=0.100, crotch=.355, fold=.05, foldsoft=.16, half=.16, lean=0.15, soft=.026, bodyskin=lambda P: (np.abs(P[:, 0]) > .20) & (P[:, 1] < .56), rig=dict(shw=0.222),
    cut=lambda g: (g[:, 1] > .876) | (g[:, 1] > .846) & (np.hypot(g[:, 0], g[:, 2] - .004) < np.interp(g[:, 1], [.846, .856], [.0345, .0415])) | (g[:, 1] > .856) & (g[:, 2] > .036),
    seat=(.187, .0, .8115, -.016, 0, 0), facex=.0, bust=(.17, .20), bustfloor=-1, nape=-.02, chin=.26, mouth=.39, eyes=.61, hairline=.82, skinfrom=(.36, .06, .35), hairshine=.40, hairlift=.10, skinshine=.62, collar=(.845, .872), tris=dict(body=42000, head=28000, far=13000))
FIT['reyes'] = dict(shoulder=(0.104, 0.8, -0.006), elbow=(0.16, 0.672, -0.009), wrist=(0.231, 0.555, 0.01), fist=(0.253, 0.505, 0.019), hip=(.055, .530, .006), knee=(.086, .300, .0), ankle=(.100, .085, -.030), armpit=0.082, crotch=.48, fold=.04, lean=0.24, soft=.026, rig=dict(shw=0.212),
    cut=lambda g: (g[:, 1] > .890) | (g[:, 1] > .846) & (np.hypot(g[:, 0], g[:, 2] - .006) < .0345) | (g[:, 1] > .872) & (g[:, 2] > .030),
    seat=(.183, .0, .8330, -.006, 0, 0), facex=.0, bust=(.17, .19), bustfloor=-1, nape=-.02, chin=.245, mouth=.385, eyes=.59, hairline=.79, skinfrom=(.26, .40, .95), onbody=dict(skinfrom=(.16, .12, .95)), bodyskin=lambda P: ((P[:, 1] > .84) & (np.hypot(P[:, 0], P[:, 2] - .006) < .042) | (np.abs(P[:, 0]) > .215) & (P[:, 1] < .548)), allskin=lambda P, u, r: .6 * np.clip((u - .285) / .006, 0, 1) * (r < .06) * (np.abs(P[:, 0]) > .2), hairshine=.24, hairlift=.25, skinshine=.55, clothshine=.50, collar=(.845, .885), tris=dict(body=43000, head=31000, far=14000))

# ---- the same figures in other colours: a second colour picture on the same mesh. The paint gets every point's colour, its place on the body and in the head, and how much of it is hair and skin
LUM = np.array([.3, .59, .11]); ramp = lambda x, a, b: np.clip((x - a) / (b - a), 0, 1)[..., None]
def cloth(y, colour, mid=.20, k=1.0):
    """Cloth in one colour, folds kept: `mid` is how light it was, `colour` what that becomes."""
    L = (y @ LUM)[..., None]; return np.array(colour) * (L / mid) ** k
def voss(y, M, H, hair, skin):
    L = (y @ LUM)[..., None]; warm = (y[..., 0] - y[..., 2]) / (L[..., 0] + .05); f = (H[..., 1] < .78) * (H[..., 1] > .30) * (H[..., 2] > .02) * (np.abs(H[..., 0]) < .19); hair = hair * (H[..., 1] > .36) * (1 - f * np.clip((warm - .10) / .03, 0, 1) * np.clip((L[..., 0] - .36) / .06, 0, 1)) * (1 - (H[..., 2] > .19) * (np.abs(H[..., 0]) < .12) * (H[..., 1] < .60)); skin = np.maximum(skin, f * (H[..., 1] < .74) * (1 - hair)); lining = np.clip((warm - .42) / .15, 0, 1) * ((H[..., 1] < .34) | (np.abs(H[..., 0]) > .16)); skin = skin * (1 - lining); hair = hair * (1 - lining); hair, skin = hair[..., None], skin[..., None]; wear = np.minimum(L, .24 + (L - .24) * .3); o = np.array([.215, .20, .195]) * (wear / .21) ** .9
    red = ramp(y[..., 0] - y[..., 1], .13, .19) * ((H[..., 2] > .12) & (H[..., 0] > .02) & (H[..., 1] > .33) & (H[..., 1] < .535) & ~((H[..., 1] > .395) & (H[..., 1] < .495) & (H[..., 0] < .068)))[..., None]; face = np.array([.60, .47, .40]); tan = y * np.array([1.02, .95, .84]); tan = tan + (face - tan) * red      # no blood on her
    black = np.array([.105, .10, .125]) * (L / .42) ** 1.25; grey = np.array([.52, .52, .55]) * (L / .5); streak = ramp(-np.abs(H[..., 0] + .075 + (H[..., 1] - .8) * .25), -.030, -.018) * ((H[..., 1] > .55) & (H[..., 2] > .02))[..., None]; black = black + (grey - black) * streak
    return o * (1 - np.maximum(hair, skin)) + black * hair * (1 - skin) + tan * skin
def caller(y, M, H, hair, skin): hair, skin = hair[..., None], skin[..., None]; low = ramp(-M[..., 1], -.37, -.35); o = cloth(y, [.50, .41, .31], .36); o = o + (cloth(y, [.16, .15, .15], .22) - o) * low; dark = cloth(y, [.085, .085, .105], .34, .6); return o * (1 - np.maximum(hair, skin)) + dark * hair * (1 - skin) + y * skin
def suit(colour, k=1.0): return lambda y, M, H, hair, skin: (lambda L, s: cloth(y, colour, .22, k) * (1 - s) + y * s)(0, ramp(y[..., 0] - y[..., 2], .10, .16))
FIT['voss'] = dict(FIT['hollis'], of='hollis', recolour=voss)
def rollneck(y, M, H, hair, skin):
    """A clean edge where his neck goes into the dark rollneck."""
    f = (np.clip((.095 + .55 * np.maximum(0, -H[..., 2]) - H[..., 1]) / .012, 0, 1) * (np.hypot(M[..., 0], M[..., 2] + .01) < .062) * (H[..., 1] > -.15))[..., None]; y = y + (np.array([.10, .10, .125]) - y) * f
    back = (M[..., 2] < -.045) & (M[..., 1] > .70) & (M[..., 1] < .80); coat = np.median(y[back], 0); warm = (y[..., 0] - y[..., 2]) / ((y @ LUM) + .05); g = ((M[..., 2] < -.028) & (M[..., 1] > .815) & (M[..., 1] < .868) & ((y @ LUM > coat @ LUM + .03) | (warm > .12)))[..., None]; return y + (coat - y) * g


def tailor(P):
    """His coat closer to the body, most at the waist: the arms and all above the armpits stay as they are."""
    S = lambda t: (lambda t: t * t * (3 - 2 * t))(np.clip(t, 0, 1)); y = P[:, 1]; k = S((.775 - y) / .13) * S((y - .30) / .05) * (.13 - .05 * S((.52 - y) / .12)); trunk = S((.106 + .15 * np.maximum(0, .805 - y) + .008 - np.abs(P[:, 0])) / .012); P = P.copy(); P[:, 0] *= 1 - k * trunk; P[:, 2] = -.004 + (P[:, 2] + .004) * (1 - .9 * k * trunk); return P
def lit(y, M, H, hair, skin): return rollneck(y * (1 + .16 * skin[..., None]), M, H, hair, skin)
FIT['watcher'].update(tailor=tailor, recolour=lit, seat=(.187, .0, .8190, -.016, 0, 0))
FIT['caller'] = dict(FIT['watcher'], of='watcher', recolour=lambda *a: caller(lit(*a), *a[1:]))
FIT['marksman'] = dict(FIT['soldier'], of='soldier', recolour=suit([.150, .150, .122]))
FIT['shield'] = dict(FIT['soldier'], of='soldier', recolour=suit([.235, .220, .215], .9))

# ---- the two worth saving: a finished body in their own colours, their own head
def onto(y, skin, M, tone, was, top=.90, near=lambda M: np.hypot(M[..., 0], M[..., 2]) < .05):
    """The skin of the borrowed body in the tone of the head."""
    L = (y @ LUM)[..., None]; w = ((y[..., 0] - y[..., 2]) / (L[..., 0] + .05)); f = skin[..., None] * (np.abs(w - was) < .16)[..., None]; t = np.array(tone); return y + (t * (L / .50) - y) * f
def darkhair(y, H, hair, skin, colour):
    """Dark hair in a neutral brown-black, its strands kept: painted blue-black it shines bright blue in the cold light."""
    h = (hair * (1 - skin) * (H[..., 1] > .2))[..., None]; L = (y @ LUM)[..., None]; m = np.median(L[(h > .9)]); return y + (np.array(colour) * np.clip(L / m, .55, 1.9) - y) * h
def imani(y, M, H, hair, skin):
    """Her skin a little lighter, so that the face is there in the night; her braids in a neutral brown-black."""
    x, h, z = H[..., 0], H[..., 1], H[..., 2]; L = y @ LUM; eye = (np.abs(x) < .15) & (np.abs(h - .585) < .06) & (z > .1); tone = np.median(y[(skin > .95) & (h > .3) & (h < .75) & (z > .1)], 0); rim = np.clip((y[..., 2] - y[..., 0] - .02) / .05, 0, 1) * np.clip((L - .28) / .06, 0, 1) * (h > -.1) * (h < .74) * (z > -.12) * (np.hypot(x, z + .02) < .30) * ~eye * (1 - hair * (z < .05) * (h > .33)); y = y + (tone * 1.12 - y) * rim[..., None]; skin = np.maximum(skin, rim)      # the drawing's lilac edge light becomes skin
    cloth = (M[..., 2] < -.018) & (M[..., 1] > .838) & (M[..., 1] < .868) & (h < .30) & (np.hypot(x, z) < .20); skin = skin * ~cloth; y = y * (1 + np.array([.16, .30, .34]) * skin[..., None]); y = darkhair(y, H + [0, .4, 0], hair, skin, [.150, .124, .115])
    # her clothes in the colours of her portrait, by their place on her: jacket violet-navy, scrubs teal, shoes pale. The folds stay
    X, Y, Z = np.abs(M[..., 0]), M[..., 1], M[..., 2]; L = y @ LUM; w = (y[..., 0] - y[..., 2]) / (L + .05); on = 1 - np.maximum(hair, skin); below = (Y < .605) & ((X < .135) | (Y < .3)) & ((Y < .575) | (L < .34)); top = (X < np.interp(Y, [.60, .72, .76, .80, .82], [.050, .046, .037, .027, .023])) & (Z > .005) & (Y > .575) & (Y < .822) & (L < .34) & ~below; shoe = np.clip((.054 - Y) / .004, 0, 1)
    side = ~below & ~top; orange = side & (w > .62); mo, mc, ms, mb = [np.median(L[k & (on > .9)]) for k in (orange, side & (w < .35) & (L > .4), top | (below & (Y > .06)), below & (Y < .045))]; f = np.where(side, np.where(orange, L / mo, L / mc), np.where(shoe > .5, L / mb, L / ms)); f = np.clip(f, .30, 1.7) ** .9
    c = np.where(side[..., None], np.array([.275, .285, .420]), np.array([.150, .235, .215])); c = c + (np.array([.58, .57, .55]) - c) * (shoe * ~side)[..., None]; return y + (c * f[..., None] - y) * on[..., None]
def teddy(y, M, H, hair, skin):
    L = (y @ LUM)[..., None]; w = (y[..., 0] - y[..., 2]) / (L[..., 0] + .05); s = np.maximum(hair, skin)[..., None]; up = ramp(M[..., 1], .535, .545); jacket = ramp(w, .15, .30) * up; olive = np.array([.205, .205, .150]) * (np.minimum(L, .6) / .36); dark = np.array([.15, .14, .15]) * (np.minimum(L, .6) / .24); boots = ramp(-M[..., 1], -.12, -.11); band = ramp(L[..., 0], .5, .6) * up; o = dark + (olive - dark) * np.maximum(jacket, band); o = o + (y - o) * boots; return darkhair(o * (1 - s) + y * s, H, hair, skin, [.115, .088, .075])
FIT['reyes']['recolour'] = lambda y, M, H, hair, skin: darkhair(y, H, hair, skin, [.098, .082, .075])
from braids import imani as hanging
FIT['imani'] = dict(shoulder=(.086, .797, -.013), elbow=(.148, .672, -.019), wrist=(.221, .552, -.002), fist=(.243, .503, .007), hip=(.053, .530, .004), knee=(.076, .300, -.011), ankle=(.098, .075, -.020), armpit=.062, crotch=.49, fold=.03, lean=.24, soft=.026, rig=dict(shw=.188),
    cut=lambda g: (g[:, 1] > .866) | (g[:, 1] > .832) & (np.hypot(g[:, 0], g[:, 2] + .004) < np.interp(g[:, 1], [.832, .845, .86], [.0215, .0265, .0285])) | (g[:, 1] > .850) & ((g[:, 2] > .022) | (np.abs(g[:, 0]) > .0365)) | (g[:, 1] > .855) & (g[:, 2] < -.0365),
    seat=(.190, .0, .8100, -.004, 0, 0), facex=.005, bust=(.13, .16), bustfloor=-1, bustall=(.27, .165), nape=-.01, chin=.275, mouth=.40, eyes=.585, hairline=.80, skinfrom=(.20, .45, .95), onbody=dict(skinfrom=(.12, .45, 1.0)), bodyskin=lambda P: ((P[:, 1] > .813) & (np.hypot(P[:, 0], P[:, 2] + .004) < .0265) & (P[:, 2] > -.016)) | ((np.abs(P[:, 0]) > .205) & (P[:, 1] < .56)), ropes=hanging(), never=lambda P: (P[..., 2] < -.016) & (P[..., 1] > .815) & (P[..., 1] < .8605) & (P[..., 2] > -.047) | (np.abs(P[..., 0]) > .031) & (P[..., 1] > .60) & (P[..., 1] < .836),
    hairshine=.22, hairlift=.45, skinshine=.60, clothshine=.62, clothkeep=.45, handlight=0, collar=(.835, .866), recolour=imani, tris=dict(body=40000, head=32000, far=13500))
FIT['teddy'] = dict(FIT['reyes'], body='reyes', seat=(.185, .0, .8320, -.004, 0, 0), facex=.0, bust=(.17, .19), nape=-.02, chin=.25, mouth=.375, eyes=.57, hairline=.72, recolour=teddy, skinfrom=(.32, .50, .95), hairshine=.26, hairlift=.30, skinshine=.60)
