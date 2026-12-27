# The spies' art library: every distinct picture at full quality (lossless WebP), by character, with a catalogue. Needs the PNG masters in hero/spies, so it only runs where they were drawn.   python3 tools/spies/library.py
import json, os, sys
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
sys.path.insert(0, 'tools/spies')
A = 'art-library/spies/'
B = '"just spectacular"'
# master, name, what it shows, a story moment it could carry (Claude's idea), Brian
SPIES = {
'sayo': ("Sayo", "Short sword. Black jaw-length hair, a scar through one eyebrow. Brian: \"an excellent portrayal of the realistic version of the character I had in mind\", usable \"right out of the box\"", [
 ('g-s6-1','corridor-look-back','From behind in a dark corridor, looking back over her bare shoulder','Main splash. She has noticed someone','4.7'),
 ('g-s7-1','moonlit-lunge','Low lunge in a moonlit hall, blade in one straight line','A fight begins, or a win','4.5'),
 ('w2-s5','beam-from-below','Crouched on a beam, looking down at you','You have been caught',B),
 ('w2-s1','beam-crouch','Crouched in dark rafters, sword along her arm','Waiting above a target','"stunning"'),
 ('w2-s2','paper-corridor','Standing far down a corridor of paper screens','Entering a house, a witness','"stunning"'),
 ('w2-s3','cut-screen','Wide stance, a paper screen falling apart behind her','The strike','"stunning"'),
 ('g-s4-2','drawing-in-rain','Close, drawing the sword in the rain, light across her eyes','A decision, a betrayal','"stunning, especially" this one. Sheath made longer at his word'),
 ('w2-s4','drawing-in-rain-first','The rain picture before its fix (the sheath too short for the blade)','',''),
 ('w2-s6','corridor-look-back-first','The corridor picture before its fix (a slit at the hip, hair cropped)','',''),
 ('w2-s7','moonlit-lunge-first','The lunge before its fix (a slit at the hip)','','')]),
'mikage': ("Mikage", "Silenced pistol. Long dark brown hair, wine-red lips. Brian: usable \"right out of the box\"", [
 ('w2-m7','aiming-close','Close up, pistol levelled just past you','Main splash. A stand-off','4.7'),
 ('w2-m5','armchair','In an armchair in the dark, pistol already on the opening door','She was waiting for you','4.7'),
 ('w2-m6','corridor-walk','Walking at you down a corridor, seen from low','On her way to a target',B),
 ('w2-m1','hotel-corridor','Walking down a hotel corridor, one lamp lit','Arriving, or leaving afterwards','"stunning"'),
 ('w2-m2','car-park','Back to a pillar in a car park, headlights passing','Hunted, an ambush','"stunning"'),
 ('w2-m3','waiting-forward','Sitting forward, pistol loose in her hand, the door opening','An interrogation, bad news','"stunning"'),
 ('w2-m4','rooftop-aim','On one knee on a rooftop, aiming','The shot','"stunning"')]),
'kaya': ("Kaya", "Katana. Wavy dark brown hair, green eyes. Brian: \"maybe Kaya as well\"", [
 ('h-n3-21','over-shoulder','Half turned away, bare katana low in her hand','Main splash','4.3'),
 ('c-n2-22','half-drawn','Close in the rain, the blade half out of its sheath','A challenge accepted',B),
 ('h-n2-21','across-body','Close in the rain, blade across her body. The hands are wrong','A duel, once the hands are fixed',''),
 ('c-n3-22','sheathed','From behind, the sword sheathed','Walking away',''),
 ('c-n1-22','low-hall','Low on a wooden floor, one hand down','Cornered, or about to move',''),
 ('c-n1-21','iaido','Wide low stance in a dark hall','Training',''),
 ('c-n3-21','over-shoulder-first','The main picture before it was redrawn larger','',''),
 ('c-n2-21','across-body-first','The duel picture before it was redrawn larger','','')]),
'akane': ("Akane (Claude's placeholder name)", "Katana. Very long dark red hair, bandage wrap, wide black trousers. Thrown out by Claude for looking like a known character; Brian: \"I also like the red haired swordswoman character quite a lot. We should absolutely not throw her away\"", [
 ('c-n2-1','blade-before-face','Blade held level under her eyes','Main splash candidate','liked'),
 ('c-n3-11','kneeling','Kneeling before a bright paper window, sword across her lap','Before the mission, a vow','liked'),
 ('c-n1-11','hall-draw','Standing in a strip of light, about to draw','A duel','liked'),
 ('c-n1-1','hall-side','From the side in a dark hall, sword at her hip','Waiting','liked')]),
'nagi': ("Nagi", "Combat knife. Dark skin, black hair in a bun, amber eyes. 3.8 and 3.6; Brian prefers `many-blades`", [
 ('c-k3-11','many-blades','Low on a roof, knives between her fingers','Main splash candidate','"looks much better"'),
 ('h-k3-21','roof-lunge','Lunging across a roof, knife drawn back','The chase','3.8'),
 ('h-k1-22','warehouse-beam','On a steel beam, knife low','Watching from above','3.6'),
 ('c-k3-1','roof-throw','Mid-leap over a roof, knives in the air','The attack',''),
 ('c-k1-11','falling','Dropping through a warehouse roof','Breaking in',''),
 ('c-k1-21','beam-crouch','Crouched on a beam against the skylight','Waiting',''),
 ('c-k3-22','roof-reach','Lunging, open hand towards you','The chase',''),
 ('c-k2-21','doorway','Beside a bright doorway, knife ready','Listening',''),
 ('c-k2-22','wall','Pressed to a wall, looking back','Hiding',''),
 ('c-k3-21','roof-lunge-first','The roof lunge before it was redrawn larger','',''),
 ('c-k1-22','warehouse-beam-first','The beam before it was redrawn larger','','')]),
'fuyu': ("Fuyu", "Dagger. Short ash-grey hair", [
 ('h-r1-22','wet-ledge','Low on a wet ledge above the city','Main splash','4.0'),
 ('c-r1-1','ledge-side','Crouched on a roof edge in the rain, from the side','Watching a target',''),
 ('c-r1-21','ledge-front','Crouched on a sloping roof, one hand down','About to jump',''),
 ('c-r3-22','drop','Dropping from the rafters','The attack',''),
 ('c-r3-21','drop-side','Dropping, dagger out','The attack',''),
 ('c-r2-21','corridor','Walking out of the dark','Arriving',''),
 ('c-r2-22','corridor-front','Walking straight at you','Arriving',''),
 ('c-r1-22','wet-ledge-first','The ledge before it was redrawn larger','','')]),
'round-one': ("Round one: Kohaku, Tsumugi, Rin", "The flashy three. Brian: \"too flashy and colorful\"", [
 ('f-k3','kohaku-moon','Kohaku seated under the moon','','4.7'), ('f-k4','kohaku-rain','Kohaku spinning in the rain','',''),
 ('w-t1','tsumugi-threads','Tsumugi reclining on her threads','','4.4'), ('e5-t3-2','tsumugi-lunge','Tsumugi in a low lunge','',''),
 ('w-r1','rin-explosion','Rin walking from an explosion','','3.6'), ('f-r4','rin-airship','Rin on an airship','','')]
 + [(f'w-{k}{n}', f'{w}-first-{n}', f'{w.title()}, first picture {n}', '', '') for k, w in (('k','kohaku'),('t','tsumugi'),('r','rin')) for n in (1,2,3,4) if f'{k}{n}' not in ('t1','r1')]
 + [(f'x-{m}-{p}', f'{w}-by-{m}', f'{w.title()} in the comparison of picture models', '', '') for m in ('gpt26','seedream55','nano3','krea3') for p, w in (('k1','kohaku'),('t2','tsumugi'))]),
}
def one(a):
    src, dst = a; im = Image.open(f'hero/spies/{src}.png').convert('RGB'); im.save(dst, lossless=True, quality=80, method=4)
    back = Image.open(dst).convert('RGB'); assert back.tobytes() == im.tobytes(), dst
    return os.path.getsize(dst), im.size
def words(m):
    j = f'hero/spies/{m}.png.json'
    if os.path.exists(j): d = json.load(open(j)); return f"ComfyUI, seed {d['seed']}" + (f", redrawn from `{os.path.basename(d['from'])[:-4]}`" if d.get('from') else ''), d['prompt']
    import prompts, prompts2
    if m.startswith('w2-'): p = m[3:]; return 'GPT Image 2.6', prompts2.prompt2(p) if p in prompts2.POSES2 else prompts2.prompt(p)
    if m.startswith('x-'): return {'gpt26': 'GPT Image 2.6', 'seedream55': 'Seedream 5.5', 'nano3': 'Nano Banana 3', 'krea3': 'Krea 3'}[m.split('-')[1]], prompts.prompt(m[-2:])
    if m.startswith('w-'): return 'GPT Image 2.6', prompts.prompt(m[2:])
    return 'GPT Image 2.6, then fixed', None
if __name__ == '__main__':
    jobs = [(m, f'{A}{k}/{n}.webp') for k, (_, _, L) in SPIES.items() for m, n, *_ in L]
    for k in SPIES: os.makedirs(A + k, exist_ok=True)
    with ProcessPoolExecutor(4) as ex: got = dict(zip([d for _, d in jobs], ex.map(one, jobs)))
    o = ['# Spies: the art library', '', 'Every distinct picture of the Super Anime Spies test (Dec 26, 2026), at the full quality it was drawn in, sorted by character. Brian: "we could use multiple art per character for additional story beats, we don\'t only value the one splash/portrait piece."', '',
         'Lossless WebP: opens in any browser. `words.json` holds the exact words and seed behind each picture. How to draw more: [`hero/spies/STYLE-NOTE.md`](../../hero/spies/STYLE-NOTE.md). See them all: https://crabtoast90-dev.github.io/practice-presentation-lab/spies.html', '',
         '"Story moment" is Claude\'s suggestion. "Brian" is his score out of 5 or his words. "Code" is the name used while drawing. Not kept: the in-between tries while round one was being fixed.', '']
    W = {}
    for k, (name, about, L) in SPIES.items():
        o += [f'## {name}', '', about + '.', '', '| Picture | What it shows | Story moment | Brian | Size | Made by | Code |', '|---|---|---|---|---|---|---|']
        for m, n, what, beat, b in L:
            how, p = words(m); s = got[f'{A}{k}/{n}.webp'][1]; W[f'{k}/{n}'] = dict(code=m, made=how, words=p)
            o.append(f'| [{n}]({k}/{n}.webp) | {what} | {beat} | {b} | {s[0]} x {s[1]} | {how} | `{m}` |')
        o.append('')
    open(A + 'README.md', 'w').write('\n'.join(o)); json.dump(W, open(A + 'words.json', 'w'), indent=1)
    print(len(jobs), 'pictures', round(sum(v[0] for v in got.values()) / 1e6), 'MB')
