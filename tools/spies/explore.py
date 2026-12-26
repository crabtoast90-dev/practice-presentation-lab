# The same brief to four models, two pictures each -> jobs json on stdout.   python3 tools/spies/explore.py
import json, sys; sys.path.insert(0, 'tools/spies'); from prompts import prompt
S = {'width': 2560, 'height': 1440}
M = {'seedream55': ('bytedance/seedream/v5.5/text-to-image', {'image_size': S}, .06), 'nano3': ('google/nano-banana-3', {'aspect_ratio': '16:9', 'resolution': '2K'}, .16),
     'gpt26': ('openai/gpt-image-2.6/sunburst/text-to-image', {'image_size': {'width': 2048, 'height': 1152}, 'quality': 'high'}, .25), 'krea3': ('krea/v3/text-to-image', {'image_size': {'width': 2560, 'height': 1440}}, .06)}
print(json.dumps([dict(ep=e, input=dict(i, prompt=prompt(p)), out=f'hero/spies/x-{m}-{p}', note=f'model test, {m}, {p}', max=c) for m, (e, i, c) in M.items() for p in ('k1', 't2')]))
