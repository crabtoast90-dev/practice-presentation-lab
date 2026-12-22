# Second Atlas test: build a scene from its concept, one stage per call (each stage is one PAID Atlas task, logged in hero/atlas/calls.jsonl).
#   python3 tools/atlas-scene.py <city|valley> pose          concept -> camera and depth
#   python3 tools/atlas-scene.py <scene> views-1 / views-2   generated views with depth (cameras from atlas_rig.py)
#   python3 tools/atlas-scene.py <scene> draft / refined     splats from every posed frame
# Request bodies follow last time's (recovered with GET /operations/<id>:trace, kept in hero/atlas/b/requests/) and are saved beside each result.
import json, os, sys
from PIL import Image
sys.path.insert(0, os.path.dirname(__file__))
import atlas, atlas_cam as C, atlas_rig as R
s, stage = sys.argv[1:3]; D = f'hero/atlas/{s}'; out = f'{D}/{stage}'
if os.path.exists(out + '/operation.json'): sys.exit(f'{out} already done: never submit twice (python3 tools/atlas.py resume <id> {out} if it was cut off)')
def save(body): os.makedirs(out, exist_ok=True); json.dump(body, open(out + '/request.json', 'w'), indent=1)
def gen(ctx, cams, note):
    body = {'contextFrames': ctx, 'targetCameras': [C.cam(p, C.look(p, a), 600) for p, a in cams], 'prompt': R.PROMPT[s][stage],
            'enhancePrompt': True, 'returnDepth': True, 'modelParameters': {'seed': 42}}
    save(body); atlas.run('atlasGenerate', body, out, note)
if stage == 'pose':
    Image.open(f'{D}/concept-{R.PICK[s]}.png').convert('RGB').resize((1280, 720), Image.LANCZOS).save(f'{D}/concept-1280.jpg', quality=93)
    body = {'frames': [{'imageAsset': {'assetId': atlas.upload(f'{D}/concept-1280.jpg')}}], 'canonicalizeToFirstFrame': False, 'targetResolution': [1280, 720]}
    save(body); atlas.run('images2PosedRGBD', body, out, 'concept camera and depth')
elif stage == 'views-1':
    gen(C.frames(f'{D}/pose'), R.views1(s), f'{len(R.views1(s))} views around the fight area with depth')
elif stage == 'views-2':
    gen(C.frames(f'{D}/pose') + C.frames(f'{D}/views-1')[::2][:9], R.views2(s), f'{len(R.views2(s))} more views: edges, corners, landmark')
elif stage in ('draft', 'refined'):
    fr = [f for d in ('pose', 'views-1', 'views-2') if os.path.exists(f'{D}/{d}/operation.json') for f in C.frames(f'{D}/{d}')]
    body = {'posedFrames': fr, 'enhancePrompt': True, 'refine': stage == 'refined'}
    save(body); atlas.run('posedImages2Splats', body, out, 'REFINED $5.00' if stage == 'refined' else 'DRAFT $0.50')
