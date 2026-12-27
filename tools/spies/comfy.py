# Free pictures from a local ComfyUI with Anima Turbo v1.2 (no paid call).   python3 tools/spies/comfy.py jobs.json
# A job: {"prompt","seed","w","h","out"} draws one; add "from": a picture already drawn, and "denoise", to redraw it larger with the same words.
import json, os, shutil, sys, time, urllib.request
HOST = os.environ.get('COMFY', 'http://127.0.0.1:8188')
def api(p, b=None):
    with urllib.request.urlopen(urllib.request.Request(HOST + p, data=json.dumps(b).encode() if b else None, headers={'Content-Type': 'application/json'}), timeout=60) as r: return json.load(r)
def up(f):
    d, name = b'----spy', os.path.basename(f); body = b'--' + d + f'\r\nContent-Disposition: form-data; name="image"; filename="{name}"\r\nContent-Type: image/png\r\n\r\n'.encode() + open(f, 'rb').read() + b'\r\n--' + d + b'\r\nContent-Disposition: form-data; name="overwrite"\r\n\r\ntrue\r\n--' + d + b'--\r\n'
    with urllib.request.urlopen(urllib.request.Request(HOST + '/upload/image', data=body, headers={'Content-Type': 'multipart/form-data; boundary=----spy'})) as r: return json.load(r)['name']
def graph(j):
    n = lambda c, **i: {'class_type': c, 'inputs': i}
    g = {'1': n('UNETLoader', unet_name=j.get('model', 'anima-turbo-v1.2.safetensors'), weight_dtype='default'), '2': n('CLIPLoader', clip_name='qwen_3_06b_base.safetensors', type='stable_diffusion', device='default'), '4': n('VAELoader', vae_name='qwen_image_vae.safetensors'),
         '6': n('CLIPTextEncode', text=j['prompt'], clip=['2', 0]), '7': n('CLIPTextEncode', text=j.get('neg', ''), clip=['2', 0]), '5': n('EmptyLatentImage', width=j['w'], height=j['h'], batch_size=1)}
    if j.get('from'): g['20'] = n('LoadImage', image=up(j['from'])); g['21'] = n('ImageScale', image=['20', 0], upscale_method='lanczos', width=j['w'], height=j['h'], crop='center'); g['5'] = n('VAEEncode', pixels=['21', 0], vae=['4', 0])
    g['3'] = n('KSampler', seed=j['seed'], steps=j.get('steps', 8), cfg=j.get('cfg', 1), sampler_name='euler_ancestral', scheduler='simple', denoise=j.get('denoise', 1), model=['1', 0], positive=['6', 0], negative=['7', 0], latent_image=['5', 0])
    g['9'] = n('VAEDecode', samples=['3', 0], vae=['4', 0]); g['10'] = n('SaveImage', images=['9', 0], filename_prefix='spy'); return g
for j in json.load(open(sys.argv[1])):
    t = time.time(); pid = api('/prompt', {'prompt': graph(j)})['prompt_id']
    while pid not in (h := api('/history/' + pid)): time.sleep(2)
    im = h[pid]['outputs'].get('10', {}).get('images')
    if not im: print(j['out'], 'FAILED', json.dumps(h[pid]['status'])[-600:], flush=True); continue
    with urllib.request.urlopen(f"{HOST}/view?filename={im[0]['filename']}&subfolder={im[0]['subfolder']}&type=output") as r, open(j['out'], 'wb') as f: shutil.copyfileobj(r, f)
    json.dump(j, open(j['out'] + '.json', 'w')); print(j['out'], round(time.time() - t), 's', flush=True)
