# Camera layout and prompts for the second Atlas test (Atlas units, three.js axes; the concept camera stands at x=0, z=0 looking along -z).
# Same pattern as the courtyard: views-1 = a ring of 8 looking outward from the fight area, 4 high views looking in, 2 along the axis;
# views-2 = behind the concept camera, corners, landmark, close-ups.
import math
PICK = {'city': 1, 'valley': 1}   # the concept attempt each scene was built from
RIG = {   # fight-area centre (x, z), ring radius, eye height, ground height
 'city':   dict(c=(0, -12), r=3.0, eye=2.3, g=0.2),
 'valley': dict(c=(-1, -15), r=4.0, eye=3.2, g=0.8),
}
def ring(s):
    k = RIG[s]; (cx, cz), r, y = k['c'], k['r'], k['eye']; out = []
    for i in range(8):
        a = math.radians(22.5 + 45 * i); p = (cx + r * math.sin(a), y, cz - r * math.cos(a))
        out.append((p, (cx + 3 * r * math.sin(a), y - 0.3, cz - 3 * r * math.cos(a))))
    return out
def views1(s):
    k = RIG[s]; (cx, cz), r, y, g = k['c'], k['r'], k['eye'], k['g']; R = 2.2 * r; hi = g + 2.6 * (y - g)
    high = [((cx, hi, cz + R), (cx, g, cz)), ((cx + R, hi, cz), (cx, g, cz)), ((cx, hi, cz - R), (cx, g, cz)), ((cx - R, hi, cz), (cx, g, cz))]
    axis = [((cx, y, cz + 1.3 * r), (cx, y - 0.2, cz + 5 * r)), ((cx, y, cz - 1.3 * r), (cx, y, cz - 6 * r))]
    return ring(s) + high + axis
def views2(s):
    k = RIG[s]; (cx, cz), r, y, g = k['c'], k['r'], k['eye'], k['g']
    if s == 'city':
        return [((0, y, -2), (0, y - .2, 12)), ((3, y, -3), (8, y, 4)), ((-3, y, -3), (-8, y, 4)),      # behind the concept camera
                ((-4, y, -6), (-10, y - .5, -2)), ((4, y, -6), (10, y - .5, -2)),                          # near corners, side streets
                ((-4, y, -18), (-9, y - .5, -24)), ((4, y, -18), (9, y - .5, -24)),                        # far corners, stalls
                ((0, y, -20), (0, y + 4, -34)),                                                           # up at the pagoda
                ((-4.5, y - .6, -11), (-8, y - 1.2, -11)), ((4.5, y - .6, -11), (8, y - 1.2, -11))]       # close-ups: stalls, signs
    return [((0, y, -2), (0, y - .3, 12)), ((4, y, -4), (10, y - .3, 4)), ((-4, y, -4), (-10, y - .3, 4)),  # behind the concept camera
            ((-6, y, -12), (-12, y - 1.2, -17)), ((-5, y, -19), (-11, y - .8, -20)),                     # lake, stream and bridge
            ((5, y, -10), (12, y - .5, -12)), ((5, y, -21), (11, y - .5, -26)),                          # right-hand trees and flowers
            ((-1, y, -22), (-1, y + .5, -30)), ((3, y, -25), (-2, y, -30)),                               # shrine, from the front and the side
            ((-1, y + 1, -10), (-4, y + 1.5, -50))]                                                       # mountains behind
PROMPT = {
 'city': {
  'views-1': 'A stylized hand-painted fantasy game environment at night just after rain: a wide open cobblestone street crossing, empty, wet stones and puddles reflecting the lights, '
             'surrounded on every side by three- and four-storey half-timbered, red lacquered, plaster and brick buildings with green copper roofs, small balconies with plants, '
             'glowing shop signs in many colours made only of abstract shapes and symbols, paper lanterns on strings, tangled cables overhead, market stalls with striped awnings and fruit crates. '
             'A tall glowing pagoda tower rises above the roofs at the far end. Deep blue night sky. No people, no text.',
  'views-2': 'A stylized hand-painted fantasy game environment at night just after rain: a fantasy city street crossing closed in on all sides by colourful old buildings, the street also continues behind with more buildings, '
             'shopfronts, market stalls with striped awnings and fruit crates, glowing abstract-symbol signs in magenta, cyan, amber, lime and violet, paper lanterns, balconies, cables overhead, wet cobblestones and puddles. '
             'A tall glowing pagoda tower rises above the roofs at one end. Deep blue night sky. No people, no text.'},
 'valley': {
  'views-1': 'A stylized hand-painted fantasy game environment: a lakeside valley clearing in warm late-afternoon sunlight, a broad open flat meadow of short grass, empty, '
             'surrounded on every side by trees in strong colours (crimson maples, golden ginkgos, pink blossom trees, blue-green pines), beds of purple, white and orange flowers, boulders, '
             'a turquoise lake and stream with a red wooden arched bridge, a small vermilion shrine pavilion with a teal roof on a stone platform, blue-violet snowy mountains behind. No people.',
  'views-2': 'A stylized hand-painted fantasy game environment: a lakeside valley in warm late-afternoon sunlight, a flat meadow ringed on every side by colourful trees (crimson maples, golden ginkgos, pink blossom trees, blue-green pines), '
             'flower beds in purple, white and orange, a turquoise lake and stream with a red wooden arched bridge, a small vermilion shrine pavilion with a teal curved roof on stone steps, '
             'blue-violet snowy mountains behind under warm clouds. No people.'},
}
