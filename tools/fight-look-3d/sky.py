# The words for the deep space round the 3D fight stage. Drawn without colour: the page tints it by the two sides.   python3 -I tools/fight-look-3d/sky.py > /tmp/jobs.json
import json
P = ('A square matte painting of deep space, seen straight ahead, for the sky dome of a space battle. Monochrome: only neutral silver-grey tones on black, no colour at all. '
     'Colossal nebula walls like a storm front, lit from within: towering pillars and torn curtains of dust with sharp, finely detailed edges, bright thin rims and deep black hollows, rising along the lower left and the upper right of the picture, and between them a wide, calm, almost black rift that crosses the middle diagonally. '
     'Strong sense of enormous depth: nearer dark dust in front of farther glowing gas. Everything fades to pure black towards all four edges of the picture. Cinematic, photographic like the best telescope pictures, crisp fine structure, high contrast. '
     'No planet, no moon, no star disc, no ship, no person, no text, no frame, no lens flare, no pure white areas, no blur.')
print(json.dumps([dict(ep='google/nano-banana-3/edit', out='hero/galaxy4/fight-look-3d/sky', note='deep space for the dome', max=.35, input=dict(prompt=P, image_urls=['file:hero/galaxy4/fight-look/stage/wide.jpg'], aspect_ratio='1:1', resolution='4K', output_format='jpeg'))]))
