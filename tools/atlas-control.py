# Part A control: the same four camera angles asked of Nano Banana 3 Edit in words, original backdrop as the reference (paid, about $0.10 each).
#   python3 -I tools/atlas-control.py <1-4> [attempt]
import json, subprocess, sys, tempfile
ANGLES = {
 '1': 'The camera has moved to the right side of the plain and turned left: the group of large ruined arches on its grassy hill is now in the middle of the picture, in the distance, seen from the right, with mountains behind it. The castle and the small arch are out of frame.',
 '2': 'The camera has moved to the left side of the plain and turned right: the distant castle in the haze is now left of centre, the small single ruined arch on its low hill is in the middle, and only the last broken pillars of the large ruins show at the far left edge.',
 '3': 'The camera has risen high above the plain and tilts gently down: the large ruins are at upper left, the castle in the haze at upper centre, the small arch at upper right, and more of the open grassland between them is visible.',
 '4': 'The camera has walked forward toward the large ruins on the left and looks slightly up at them: the big arch stands right of centre on its hill against the sky, closer and larger, with the edge of the castle just visible at the far right.'}
n = sys.argv[1]; a = sys.argv[2] if len(sys.argv) > 2 else '1'
prompt = ('This is a painted game backdrop. Paint the same place from a different camera position, as a second backdrop for the same game. ' + ANGLES[n] +
          ' Keep the same ruins, castle, hills, mountains and golden late-afternoon sky, the same colours and exactly the same soft anime painting style with thin line work. '
          'The lower third of the picture is calm, open, flat short grass with a little worn earth, low detail and low contrast, so small figures can stand on it. '
          'It must clearly be a new camera angle, not a crop of the original. No people, no creatures, no text, no frame.')
body = {'prompt': prompt, 'image_urls': ['file:hero/arena/backdrop-a1.jpg'], 'resolution': '2K', 'aspect_ratio': '16:9', 'output_format': 'png'}
f = tempfile.NamedTemporaryFile('w', suffix='.json', delete=False); json.dump(body, f); f.close()
subprocess.run(['python3', '-I', 'tools/fal.py', 'google/nano-banana-3/edit', f.name, f'hero/atlas/a/control/angle-{n}-a{a}'], check=True)
