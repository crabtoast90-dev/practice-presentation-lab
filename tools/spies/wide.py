# Step 3: four pictures for each of the three takes -> jobs json.   python3 tools/spies/wide.py
import json, sys; sys.path.insert(0, 'tools/spies'); from prompts import prompt, POSES
print(json.dumps([dict(ep='openai/gpt-image-2.6/sunburst/text-to-image', input=dict(prompt=prompt(p), image_size={'width': 2560, 'height': 1440}, quality='xhigh', reasoning_effort='high', output_format='png'), out=f'hero/spies/w-{p}', note=f'wide sheet, {p}', max=.4) for p in POSES]))
