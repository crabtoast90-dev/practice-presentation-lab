# One Nano Banana 3 Edit backdrop for the arena page (one paid call, about $0.10). Run from the repo root:
#   python3 -I tools/arena-backdrop.py <attempt> ["extra prompt words"]  -> hero/arena/backdrop-a<attempt>.png (kept as .jpg)
# The hero art is sent only as a style reference; the picture must have no people in it.
import json, subprocess, sys
n = sys.argv[1]; extra = sys.argv[2] if len(sys.argv) > 2 else ''
prompt = ("Use the attached character illustration only as a reference for the art style: the same soft anime painting, "
          "the same soft thin line work, the same gentle soft shading and muted colour handling. Do not draw the character or any person. "
          "Paint a wide, empty fantasy battlefield landscape at golden late afternoon: a broad open grassy plain seen from slightly above, "
          "with ruined stone arches and a distant castle on a ridge in the upper part, soft hazy mountains and a warm sky with drifting clouds. "
          "The lower third of the picture is calm, open, evenly lit flat ground with short grass and a little worn earth, low detail and low contrast, "
          "so small figures can stand on it and read clearly. No people, no creatures, no banners, no weapons, no text, no frame. " + extra)
body = {'prompt': prompt, 'image_urls': ['file:public/heroes/knight.jpg'], 'resolution': '2K', 'aspect_ratio': '16:9', 'output_format': 'png'}
json.dump(body, open(f'/tmp/arena-req-{n}.json', 'w'))
open(f'hero/arena/prompt-{n}.txt', 'w').write(prompt)
subprocess.run(['python3', '-I', 'tools/fal.py', 'google/nano-banana-3/edit', f'/tmp/arena-req-{n}.json', f'hero/arena/backdrop-a{n}'], check=True)
