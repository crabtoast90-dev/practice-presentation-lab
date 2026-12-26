# Music and sound jobs of the one-movie studio.   python3 tools/movie/sounds.py music|sfx [name[+2] ...] > jobs.json
import json, sys
ARC = " Instrumental only, no voices, no words. Perfectly steady tempo from the first beat to the last. Structure: bars 1 to 16 a restrained build-up that grows all the way; then one beat of silence; then at bar 17 a huge full arrival (the drop) that stays at full energy for at least 16 bars; then one final hit and ring-out."
M = {
 'grim': "Film trailer music, grim and severe, exactly 80 BPM, 4/4, D minor. Build-up: one low cello drone, a slow metallic ticking pulse, distant bowed metal. Arrival: enormous slow drum hits, dark low brass and grinding strings." + ARC,
 'camp': "Film trailer music, gloriously camp and theatrical, exactly 120 BPM, 4/4, G minor to G major. Build-up: sneaky pizzicato strings, theatre organ, bongos, a wobbling theremin. Arrival: blazing 1960s big band brass, surf guitar, cymbal crashes, showgirl swagger." + ARC,
 'heartfelt': "Film trailer music, warm and heartfelt, exactly 90 BPM, 4/4, D major. Build-up: a simple hopeful felt piano figure, soft strings join. Arrival: full soaring string orchestra, big warm drums, bells, tearful joy." + ARC,
 'nasty': "Cheap 1970s drive-in monster movie music, garage band, recorded badly on tape, exactly 140 BPM, 4/4, E minor. Build-up: one muted fuzz guitar riff, cowbell, a cheap buzzing organ. Arrival: wild fuzz guitar riff, crashing garage drums, wild organ stabs." + ARC,
}
F = {  # logo stings: one voice per emblem, then the bed; card hits per tone; the premiere and the studio
 'e-moth': (2.0, "Big moth wings fluttering close to the microphone, soft and quick, then settling"), 'e-whale': (2.6, "One short beautiful whale song call with a splash of water, warm"),
 'e-cactus': (1.6, "Comic wooden slide-whistle growing upward ending in a small pop, desert rattle"), 'e-teapot': (2.2, "Kettle whistle rising quickly then tea pouring for a moment, cosy"),
 'e-key': (1.8, "Large old key turning in a heavy lock, solid satisfying clunk"), 'e-bell': (2.6, "One single clear bright brass hand bell strike, long ring"),
 'e-snail': (1.8, "Small cartoon rubber squeak followed by a soft bubble pop"), 'e-hand': (1.6, "Two finger snaps in a big room, crisp, stylish"),
 'sting': (4.0, "Classy short film studio opening fanfare chord, warm brass and timpani swelling then one bright final chord, one phrase only, orchestral"),
 'c-grim': (2.6, "Trailer title hit: huge low sub boom with long dark reverb, dry metallic impact"), 'c-camp': (1.8, "Theatrical cymbal crash with a brassy horn stab, vaudeville"),
 'c-heartfelt': (2.6, "Soft warm swell with gentle chime and reversed piano note, tender"), 'c-nasty': (1.4, "Cheap distorted explosion with tape crackle, blown out"),
 'whoosh': (1.0, "Fast dark cinematic whoosh passing by"), 'projector': (6.0, "Old 35mm film projector running steadily, close, even loop"),
 'curtain': (2.0, "Heavy velvet theatre curtain sliding open quickly on rails"), 'crowd': (4.0, "Cinema audience of two hundred people applauding warmly, indoors"), 'crowd-low': (4.0, "Small polite scattered applause in a cinema, one cough"),
 'splice': (0.5, "Film splicer snip and click, tiny, precise"), 'stamp': (0.6, "Rubber stamp thumped firmly on paper on a desk"), 'tick': (0.5, "One soft wooden click, small dial"), 'slate': (0.7, "Film clapperboard clap, one sharp wooden snap"), 'cash': (1.2, "Old mechanical cash register rings once and drawer opens"),
}
X = {  # one sound per shot, 4 s, made to the picture
 'ah1': "Gigantic ship hovering over a silent town: immense low pulsing hum, street lamps clicking off one after another", 'ah2': "Eerie wide field at night: car engines dying one by one, wind, far away many slow footsteps in step",
 'ah3': "Long limbs unfolding with dry bony creaks in an echoing empty corridor, one slow footstep", 'ah4': "Quiet kitchen, dripping tap, then a sudden soft electric surge of many lamps lighting at once, deep dread hum",
 'ah5': "Many wet hands slapping hard on glass faster and faster, then the glass cracks sharply", 'ah6': "Wooden ceiling ripped apart, furniture and plates flying upward, roaring suction wind, splintering boards",
 'ac1': "Huge metal hull scraping on a stone wall, roof tiles sliding and smashing, short reversing beeps, comic", 'ac2': "Calm seaside waves and gulls, then forty beach towels rustle at exactly the same moment, beach ball boing",
 'ac3': "Small grocery shop, ceramic garden gnome placed carefully on a wobbling pile, clinks, one cash till beep, awkward silence", 'ac4': "Enormous heavy animal galloping across a lawn, boots ploughing through soil, wooden fence clatter, comic",
 'ac5': "Toaster pops loudly, then sudden panic: chairs falling, pans crashing down off a wall", 'ac6': "Bouncy castle squeaks and boings, ropes snap one by one, big air whoosh as it lifts off",
 'ph1': "Huge rotten wooden ship creaking slowly out of the fog, water lapping, one far ship's bell", 'ph2': "Hundreds of slow wet footsteps marching on sand, old lanterns squeaking, cold wind",
 'ph3': "Flooded ship hold: wading through water, dripping, then many things rising slowly out of the water", 'ph4': "Old ship deck in fog, wooden wheel creaking as it turns by itself, twenty lanterns flaring up at once",
 'ph5': "Wooden planks burst apart violently, splinters, many hands clawing on wet wood, lantern smashes", 'ph6': "Heavy iron chest lid slams open and an enormous jet of water blasts out, roaring flood in a cave",
 'pc1': "Men grunting while pushing, big wooden ship creaks stubbornly, then several splashes at once, ducks quacking", 'pc2': "Many squeaky pedal boats paddling fast on the sea, plastic bumps, a sword swish, waves",
 'pc3': "Strong wind gust, giant paper sheet flapping like a sail and wrapping up, stumbling boots on wooden deck", 'pc4': "Giant parrot squawks loudly and ruffles big feathers, floorboards groan under a heavy weight",
 'pc5': "Fuse sizzling, then a huge close cannon blast, wood wall smashes, hat flutters down, small cough", 'pc6': "Food fight: many soft cakes landing with splats on wood and cloth, whooshes, canvas flapping",
}
F.update({'x-' + k: (4.0, v) for k, v in X.items()})
def job(kind, n):
    k, _, t = n.partition('+'); o = k + ('-' + t if t else '')
    if kind == 'music': return dict(ep='google/lyria-3.5', out=f'hero/movie/music/{o}', note=f'music {n}', max=.1, input=dict(prompt=M[k]))
    s, w = F[k]; return dict(ep='fal-ai/elevenlabs/sound-effects/v3', out=f'hero/movie/sfx/{o}', note=f'sound {n}', max=max(.003, .002 * s + .001), input=dict(text=w, duration_seconds=s, prompt_influence=.5, output_format='mp3_44100_192'))
if __name__ == '__main__': print(json.dumps([job(sys.argv[1], n) for n in sys.argv[2:] or (M if sys.argv[1] == 'music' else F)], indent=1))
