# Second Atlas test: one concept painting per call on fal (Nano Banana 3, text to image, about $0.07).
#   python3 -I tools/atlas-concept.py <city|valley> <attempt>   -> hero/atlas/<scene>/concept-<attempt>.png
import json, subprocess, sys, tempfile
STYLE = (' Stylized hand-painted fantasy game environment, the same look as a modern stylized console game: chunky solid shapes, clean readable forms, rich painted textures. '
         'Eye-level view from a person standing at one edge of the open ground, looking straight across it, horizon near the middle of the picture. '
         'Every surface clearly separated, strong sense of depth from the near ground to the far landmark. No people, no creatures, no text, no letters, no logos, no frame.')
SCENES = {
 'city': 'A fantasy city street crossing at night just after rain. A wide open paved crossing fills the middle, empty, its wet cobblestones and puddles reflecting the lights. '
         'Around it, three- and four-storey buildings of different materials: dark timber, red lacquered wood, pale plaster, green copper roofs, brick. '
         'Glowing shop signs in many colours (magenta, cyan, amber, lime green, violet) made only of abstract shapes and symbols, paper lanterns on strings, small balconies with plants, '
         'tangled cables between the buildings, market stalls with striped awnings and crates of fruit along the edges. '
         'At the far end of the street one tall landmark: a slender glowing pagoda tower rising high above the roofs. Deep blue night sky with soft clouds.',
 'valley': 'A lakeside valley clearing in warm late-afternoon sunlight. A broad open flat meadow of short grass fills the middle, empty. '
           'Around it, trees in several strong colours: crimson maples, golden yellow ginkgos, pink blossom trees, deep blue-green pines; beds of purple, white and orange flowers. '
           'On one side a clear turquoise lake with a red wooden arched bridge crossing a stream into it. '
           'At the far side of the meadow one landmark: a small vermilion and white shrine pavilion with a curved teal roof on a stone platform. '
           'Behind everything, blue-violet mountains with snowy peaks under a bright sky with warm clouds. Colourful, not brown and not all green.',
}
s, a = sys.argv[1], sys.argv[2]
body = {'prompt': SCENES[s] + STYLE, 'aspect_ratio': '16:9', 'resolution': '2K', 'output_format': 'png', 'num_images': 1, 'seed': int(a) * 101}
f = tempfile.NamedTemporaryFile('w', suffix='.json', delete=False); json.dump(body, f); f.close()
subprocess.run(['python3', '-I', 'tools/fal.py', 'google/nano-banana-3', f.name, f'hero/atlas/{s}/concept-{a}'], check=True)
