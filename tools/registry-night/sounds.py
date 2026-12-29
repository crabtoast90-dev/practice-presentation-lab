# The clash's own sounds.   python3 -I tools/registry-night/sounds.py > jobs.json, gen.py jobs.json, then python3 -I tools/registry-night/sounds.py build
import glob, json, os, subprocess, sys
F = {'blade': (.7, 'A single fast sword slash cutting through cloth, sharp steel whoosh with a short metallic ring, close, dry, no music'),
 'blow': (.9, 'One very heavy body blow, deep dull impact with cracking wooden planks, close, dry, no voice, no music'),
 'clean': (1.2, 'Cinematic accent for a perfect strike: low deep thump with a bright thin glassy shimmer after it, no music'),
 'coin': (.8, 'A single small coin dropped on wet concrete, bounces twice and spins to rest, night, no music'),
 'gift': (1.0, 'Short magical inhale: soft reversed air swell ending in a quiet deep pulse, dark and elegant, no music'),
 'hollis': (1.6, 'Heavy ominous arrival: slow deep boom with a creaking wooden pier and distant fog, menacing, no music, no voice'),
 'carhorn': (2.0, 'A parked car alarm suddenly going off in a foggy parking lot at night, a little distant, no music')}
if len(sys.argv) < 2: print(json.dumps([dict(ep='fal-ai/elevenlabs/sound-effects/v3', out=f'hero/registry-night/sfx/{n}', note=f'sound {n}', max=max(.003, .002 * s + .001), input=dict(text=t, duration_seconds=s, prompt_influence=.5, output_format='mp3_44100_192')) for n, (s, t) in F.items()]))
else:
    for f in sorted(glob.glob('hero/registry-night/sfx/*.mp3')):
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f, '-af', 'silenceremove=start_periods=1:start_threshold=-46dB,loudnorm=I=-18:TP=-1.5:LRA=11,afade=t=in:d=0.004', '-ac', '1', '-ar', '44100', '-b:a', '96k', f"public/registry-night/sound/{os.path.basename(f)}"], check=True)
