# Writes the paid jobs for the planet sounds and music.   python3 tools/planets/sound-jobs.py sfx|music > jobs.json
import json, sys
A = {  # ambiences, looping
 'temperate': "Ambience from high above a living blue planet: soft wind, very distant surf, warm airy hum, calm and hopeful, no birds, no music",
 'fire': "Ambience of a volcanic planet: deep rumbling lava, low roar of far eruptions, crackling cooling rock, hot wind, menacing, no music",
 'desert': "Ambience of a vast alien desert: dry wind moving over endless dunes, singing sand drone, sparse and ancient, no music",
 'gas': "Ambience inside the upper clouds of a gas giant: immense low pressure drone, slow rolling winds, far dull thunder, no music",
 'ice': "Ambience of a frozen storm planet: howling polar wind, ice creaking and groaning, fine blowing snow, cold and huge, no music",
 'barren': "Ambience of an airless moon heard through a probe: near silence, faint radio static, slow deep sub hum, lonely, no music",
 'legend': "Ambience of a glowing alien ocean at night: slow deep swells, shimmering glassy resonance under the water, distant low choir-like hum, wonder, no melody",
 'haze': "Ambience of a planet with thick orange fog: muffled heavy air, slow oily rain far away, dull low wind, claustrophobic, no music",
 'wind': "Ambience of a planet split between day and night: one constant strong wind that never changes, low whistling, far waves, no music",
 'crystal': "Ambience of bright crystal salt flats: light wind, tiny glassy chimes and ringing resonance, clean and delicate, no music",
 'sulphur': "Ambience of a sulphur planet: bubbling acid pools, hissing vents, gurgling, low uneasy rumble, no music",
 'gasice': "Ambience of a calm blue ice giant: smooth deep airy drone, slow gentle winds, faint shimmering ice particles, serene, no music",
}
C = {  # what each probe clip sounds like
 'cinder-1': "Low flight past a chain of erupting volcanoes, powerful roaring lava fountains, heavy rock falling, deep rumble, cinematic documentary",
 'cinder-2': "Huge volcanic lightning, sharp cracks of thunder close by over a deep ash column roar, lava crackling, cinematic",
 'boreas-1': "Flying toward a gigantic blizzard wall over a glacier, wind rising to a howling roar, ice cracking, cinematic",
 'boreas-2': "Silent frozen canyon at night, soft shimmering electric hum of the northern lights, faint ice creaks, drops of water, awe",
 'vesper-1': "Low flight over a dark alien ocean at night, waves breaking on rocks, glowing shimmering tones inside the water, mysterious",
 'vesper-2': "Enormous endless waterfalls pouring on both sides, thunderous water roar with deep low end, mist, cinematic",
 'vesper-3': "Colossal ancient metal structure groaning in the sea, one deep resonant hum slowly waking, low waves, awe and dread, cinematic",
}
E = {  # one-off sounds, three takes each
 'signal': (1.6, "Soft deep space sensor ping with a long echo, clean sci-fi interface, single ping"),
 'survey': (2.2, "Probe launch: short low thump then a smooth rising whoosh flying away into space, sci-fi"),
 'arrive': (4.5, "Slow deep approach whoosh, massive object coming closer in space, sub bass swelling, restrained, no hit at the end"),
 'stamp': (1.3, "Heavy precise metallic stamp with a low thud and short dark reverb, cinematic title hit"),
 'tick': (0.8, "Soft weighty interface click with a low warm thump, premium sci-fi menu"),
 'breath': (1.6, "Sound sucked away into silence: fast reverse swell that cuts off abruptly, tension, cinematic"),
 'sting': (5.0, "Awe-inspiring cinematic reveal hit: huge deep orchestral boom with bright shimmering bells and a long glowing tail, wonder, discovery"),
 'name': (2.4, "Gentle warm confirmation chime, two soft bell notes with airy shimmer, hopeful sci-fi"),
}
M = {
 'leg': "Epic cinematic space discovery score for the reveal of a legendary planet in a strategy game. Instrumental only, no vocals. 80 BPM, D minor turning to D major at the climax. Exactly 60 seconds. Structure: [0:00-0:12] one low held string note, soft pulsing synth, distant piano notes, mystery and patience [0:12-0:24] strings and arpeggio rise steadily, deep drums enter, brass swells, growing wonder, each bar bigger [0:24-0:26] everything stops: two seconds of near silence, only a breath of air [0:26-0:46] THE DROP: one gigantic hit, full orchestra, wide analog synths, wordless choir pad, soaring noble melody on horns, thundering drums, pure awe [0:46-1:00] the melody settles into warm glowing strings and fades out. High-end film score mix, wide and deep.",
 'rare': "Cinematic space discovery score, short reveal cue for a rare planet in a strategy game. Instrumental only, no vocals. 90 BPM, A minor. Exactly 40 seconds. Structure: [0:00-0:05] soft pulsing synth and a low string note [0:05-0:15] quick steady rise: ticking percussion, strings climbing, brass swell, tension [0:15-0:16] a full stop, one second of silence [0:16-0:30] THE DROP: one big hit, bold brass and strings theme with wide synth bass and deep drums, triumphant [0:30-0:40] warm fading tail. High-end film score mix.",
 'map': "Quiet ambient background music for a star map in a space strategy game. Instrumental only, no vocals, no drums. Slow, spacious, warm analog synth pads, soft distant piano notes, gentle low drone, curious and lonely. No build, no drop, steady level throughout, loops cleanly. 90 seconds.",
}
S = 'fal-ai/elevenlabs/sound-effects/v3'; J = []
def sfx(n, s, text, k, loop): J.extend(dict(ep=S, out=f'hero/planets/sound/{n}_{i + 1}', note=f'sound {n} take {i + 1}', max=round(s * .002, 4), input=dict(text=text, duration_seconds=s, loop=loop, prompt_influence=.45)) for i in range(k))
if sys.argv[1] == 'sfx':
    for n, t in A.items(): sfx('amb-' + n, 14, t, 2, True)
    for n, t in C.items(): sfx('clip-' + n, 6.5, t, 2, False)
    for n, (s, t) in E.items(): sfx(n, s, t, 3, False)
else:
    for n, k in (('leg', 4), ('rare', 3), ('map', 1)): J.extend(dict(ep='google/lyria-3.5', out=f'hero/planets/music/{n}_{i + 1}', note=f'music {n} try {i + 1}', max=.1, input=dict(prompt=M[n])) for i in range(k))
print(json.dumps(J, indent=1))
