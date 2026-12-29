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


FIT['kaya'] = dict(shoulder=(.102, .800, -.010), elbow=(.168, .672, -.008), wrist=(.224, .568, .0), fist=(.243, .522, .005), hip=(.055, .540, .008), knee=(.090, .300, -.010), ankle=(.108, .080, -.022), armpit=.082, crotch=.51, fold=.03, lean=.33, cut=collar([(.8325, .062), (.840, .048), (.847, .040), (.852, .0385), (.862, .036)], -.008, (.822, -.047)), rig=dict(shw=.215),
    seat=(.193, .0, .8018, -.012, 0, 0), bust=(.25, .13), chin=.30, mouth=.395, eyes=.585, hairline=.76, tris=dict(body=41000, head=31000, far=13500),
    arms=(.0, .147, .02),
    gloss=lambda P: np.clip((.165 - P[:, 1]) / .01, 0, 1) + ((np.abs(P[:, 0]) > .15) & (P[:, 1] < .68)))      # boots and gloves: leather
FIT['hollis'] = dict(shoulder=(.105, .805, -.018), elbow=(.170, .672, -.016), wrist=(.222, .555, -.012), fist=(.236, .500, -.014), hip=(.055, .540, .0), knee=(.088, .300, -.008), ankle=(.102, .080, -.024), armpit=.092, crotch=.50, fold=.03, lean=.30, cut=lambda g: (g[:, 1] > .868) & (np.abs(g[:, 0]) < .1) & (np.hypot(g[:, 0], g[:, 2] - .02) < .1) & ~((g[:, 1] < .885) & (np.hypot(g[:, 0], g[:, 2] - .01) > .042)), rig=dict(shw=.220),
    parts=dict(head=dict(bone='head', pivot=(0, .20, 0), size=.56, px=1024, turn=[('y', 180)], keep=NECK(.26, .15))))
FIT['reyes'] = dict(shoulder=(.118, .800, -.006), elbow=(.186, .672, -.004), wrist=(.235, .555, .010), fist=(.250, .505, .018), hip=(.055, .530, .006), knee=(.086, .300, .0), ankle=(.100, .085, -.030), armpit=.106, crotch=.48, fold=.04, lean=.24, cut=off(.880, .085), rig=dict(shw=.240),
    parts=dict(head=dict(bone='head', pivot=(0, .20, 0), size=.56, px=1024, turn=[('y', 180)], keep=NECK(.24, .16))))
FIT['watcher'] = dict(shoulder=(.122, .805, -.020), elbow=(.200, .650, -.016), wrist=(.246, .525, -.002), fist=(.256, .478, .004), hip=(.060, .520, -.004), knee=(.090, .290, -.012), ankle=(.094, .080, -.036), armpit=.136, crotch=.43, fold=.05, foldsoft=.16, half=.16, lean=.12, cut=off(.872, .085), rig=dict(shw=.250),
    parts=dict(head=dict(bone='head', pivot=(0, .20, 0), size=.54, px=768, turn=[('y', 180)], keep=NECK(.24, .18))))
FIT['soldier'] = dict(shoulder=(.120, .800, -.014), elbow=(.185, .660, -.014), wrist=(.226, .535, -.006), fist=(.236, .490, -.002), hip=(.058, .530, -.004), knee=(.086, .300, .0), ankle=(.096, .090, -.026), armpit=.104, crotch=.47, fold=.04, lean=.26, cut=off(.868, .09), rig=dict(shw=.245),
    parts=dict(head=dict(bone='head', pivot=(0, .22, 0), size=.54, px=768, turn=[('y', 180)], keep=NECK(.26, .17))))


# seat, first number: .2732 / (crown minus chin in the head's own file, about .66 to .69, times the body's scale); the head is then as big as Kaya's in metres. Height: so that the chin sits a hair above the drawn one.
FIT['sayo'] = dict(shoulder=(.100, .800, -.005), elbow=(.165, .668, -.002), wrist=(.222, .560, .004), fist=(.240, .512, .018), hip=(.055, .535, .010), knee=(.082, .300, -.008), ankle=(.104, .085, -.030), armpit=.078, crotch=.497, fold=.03, lean=.35, rig=dict(shw=.215, tip=.62),
    cut=collar([(.850, .040), (.856, .0345), (.862, .034)], -.008), seat=(.1898, .0, .8107, -.007, 0, 0), facex=.023, bust=(.25, .135), nape=-.01, chin=.28, mouth=.37, eyes=.555, hairline=.75, skinfrom=(.36, .04, .30), haircolour=(.19, .20, .27), hairshine=.22, skinshine=.62, arms=(.0, .201, .015), collar=(.835, .862), tris=dict(body=41000, head=31000, far=13500),
    gloss=lambda P: np.clip((.10 - P[:, 1]) / .01, 0, 1))
