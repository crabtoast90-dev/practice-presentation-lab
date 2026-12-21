# One Nano Banana 3 Edit pose for the fight page (one paid call, about $0.08). Run from the repo root:
#   python3 -I tools/fight-pose.py <hero> <pose> <attempt>   -> <hero>-<pose>-a<attempt>.png in the current folder
# Prompt parts are in hero/fight/prompts.json; the reference is the hero on the flat grey square canvas.
import json, subprocess, sys
hero, pose, n = sys.argv[1:4]
P = json.load(open('hero/fight/prompts.json'))
desc = P['outfit'][hero]
keep = (f"Redraw this exact character in a new pose: {P['poses'][hero][pose]} "
        f"Keep everything else identical to the reference: the same face, {P['face'].get(hero+':'+pose) or P['face'].get(pose) or P['face'].get(hero+':default') or P['face']['default']}, the same hair and fringe, "
        f"the same outfit with every detail ({desc}), the same colours. Match the reference drawing style exactly: the same soft anime painting, "
        "the same soft thin line work and the same gentle soft shading; do not sharpen, do not add extra detail or texture. "
        "Full body with the whole figure inside the frame and a margin all round, the same size in the frame as the reference, feet on the same ground line near the bottom. "
        "Plain flat grey background, the same grey as the reference, no floor shadow, no text, no magic effects, no extra objects.")
body = {'prompt': keep, 'image_urls': ['file:hero/acting/knight-flat-square.jpg' if hero == 'knight' else 'file:hero/fight/sorceress-flat-square.jpg'], 'resolution': '2K', 'aspect_ratio': '1:1', 'output_format': 'png'}
json.dump(body, open(f'req-{hero}-{pose}-{n}.json', 'w'))
open(f'prompt-{hero}-{pose}-{n}.txt', 'w').write(keep)
subprocess.run(['python3', '-I', 'tools/fal.py', 'google/nano-banana-3/edit', f'req-{hero}-{pose}-{n}.json', f'{hero}-{pose}-a{n}'], check=True)
