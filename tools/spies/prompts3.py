# Round two, the three spies drawn free by ComfyUI (Anima Turbo v1.2): tags and plain sentences, no avoid-list (it does nothing at this model's settings). python3 tools/spies/prompts3.py <first seed> <seeds each> [pose ...] > jobs.json
import json, sys
STYLE = "safe, newest, masterpiece, best quality, highres, anime key visual, game splash art, crisp cel shading with painterly rendering, clean confident lineart, dramatic hard lighting, deep shadows, muted dark palette, simple background, cinematic composition, strong perspective, dynamic angle, "
WHO = "1girl, solo, mature female, adult woman, 28 years old, very beautiful, attractive, long eyelashes, slender athletic body, medium breasts, narrow waist, long legs, tall, sharp cold stare, half-lidded eyes, closed mouth, deadly assassin, simple sleek fitted black clothing. "
PEOPLE = {
'r': "short messy ash-grey hair, pale grey eyes, black fitted sleeveless turtleneck, bare toned shoulders, black fingerless gloves, dark grey fitted trousers, black boots, thin black belt, holding a short plain steel dagger in reverse grip in her right hand. ",
'n': "shoulder-length wavy dark brown hair parted to one side, grey-green eyes, fitted black sleeveless wrap top closed at the chest, bare shoulders, black fingerless arm guards, slim black trousers, flat black boots, one plain katana with a black hilt and black scabbard. ",
'k': "dark brown skin, black hair in a low tight bun with loose strands, amber-brown eyes, fitted charcoal hooded sleeveless bodysuit with the hood down, dark bandaged forearms, black boots, holding one single plain small combat knife in her right hand, her left hand empty. ",
}
POSES = {
'r1': "She crouches on the edge of a rooftop at night in light rain, perfectly balanced, one hand touching the ground, looking down at her target. Full body, from the side, dark city far below, cold moonlight.",
'r2': "Cowboy shot from the front, she walks out of deep shadow toward the viewer, dagger low at her side, half her face in darkness, dim concrete corridor behind her.",
'r3': "Full body, she drops from above onto the viewer, knees bent, dagger ready, short hair lifted, view from below, dark ceiling beams behind her.",
'n1': "Low crouching iaido stance, one knee nearly on the floor, left hand holding the scabbard at her hip, right hand on the hilt, the blade drawn a few centimetres, looking up at the viewer, dark wooden hall at night, one hard shaft of moonlight. Full body.",
'n2': "Upper body, close, she holds the bare katana upright and still in front of her with both hands on the hilt, the steel reflects light across her eyes, black background, light rain.",
'n3': "Cowboy shot from slightly below, back turned, looking over her bare shoulder at the viewer, the bare katana held low in one hand, dark paper-screen corridor, cold light from one side.",
'k1': "Full body, crouched on a steel girder high up, one hand on the beam, knife low, looking straight down at the viewer, view from below, dark warehouse, cold skylight behind her.",
'k2': "Cowboy shot, back against a wall beside a doorway, head turned toward the light, listening, knife held ready close to her chest, hard light from the doorway, dark room.",
'k3': "Dynamic low lunge toward the viewer, the knife drawn back behind her in a reverse grip, the empty hand reaching forward, eyes locked on the target, strong foreshortening, dark rooftop at night, motion blur in the background.",
}
def prompt(p): return STYLE + WHO + PEOPLE[p[0]] + POSES[p]
if __name__ == '__main__':
    a, n = int(sys.argv[1]), int(sys.argv[2]); print(json.dumps([dict(prompt=prompt(p), seed=a + i, w=1344, h=768, out=f'hero/spies/c-{p}-{a + i}.png') for i in range(n) for p in (sys.argv[3:] or POSES)]))
