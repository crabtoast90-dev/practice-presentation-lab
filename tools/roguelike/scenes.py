# One small picture for every event and stop.   python3 tools/roguelike/scenes.py words | cut     (words writes jobs-scenes.json for draw.py)
import json, os, sys
from PIL import Image
S = dict(
 master="an old grey swordsman sitting on a low stone wall by a road, a sheathed sword across his knees, evening light", shrine="a small dark stone shrine niche in a forest with a bronze bowl and something golden shining inside, red candles", trader="a worried trader beside an empty wooden cart on a road, one locked chest left on it",
 drill="an empty training yard with straw dummies, wooden posts and a rack of swords, morning mist", cursed="a beautiful sword stuck upright in a mossy stone, humming with violet light, a dark path", players="a travelling theatre wagon with an open stage, colourful cloths, drums and paper lanterns at dusk",
 bell="an old fairground after closing with a tall strength-tester tower with a bell on top and a big mallet, string lights", bet="a man in a wide hat sitting at a small table by the road, one playing card in his hand, a stack of gold coins", well="a deep old stone well seen from the edge, coins glittering far below in blue light",
 smith="a strong woman blacksmith beside an anvil on a sledge, a glowing hammer, sparks, open hills", spring="a steaming turquoise hot spring between tall rocks, lanterns, nobody there", field="an old battlefield with rusty swords, broken shields and torn banners in tall grass, crows on a spear",
 healer="a field healer's tent with bandages, bottles and a small lamp, an old healer grinding herbs", rivals="three other adventurers standing on a road facing the viewer, arms folded, friendly but wary, sunset behind", smokeev="a farm on a hill with black smoke rising, small figures of bandits carrying sacks",
 statues="two tall stone statues on either side of a path, one holding out an empty open hand, the other holding a glowing golden orb", pouch="a red fox sitting on a forest path with a golden ring in its mouth", toll="a rope bridge of old planks over a gorge with a very large bearded toll collector standing in front of it",
 ring="a ring of glowing blue and red mushrooms on a dark forest floor", chapel="a drowned chapel, water on the floor reflecting coloured windows, a bell rope hanging in the middle", witch="a crooked witch's hut on stilts in a swamp with a washing line of hoods, bones and socks, one shining belt",
 glassev="a tall ornate mirror in a dark burnt hall, a red shadow of a warrior standing inside the glass", library="a burnt library, one single intact shelf of golden books among black ruins", deserter="a tired guard in black armour without a helmet eating bread alone on castle steps, his helmet beside him",
 fountain="a stone fountain in a castle court pouring glowing embers instead of water", ball="a ruined ballroom with ghostly grey dancers and an orchestra made of ash, one partner holding out a hand", shop="a merchant's covered stall by the road full of potions, trinkets and weapons, warm lantern light",
 camp="a campfire at night under big stars with bedrolls and a cooking pot, tall trees", chest="an old iron-bound treasure chest half open in a ruin, golden light spilling out", win="sunrise over a black castle, the dark sky breaking open, gold light on the towers, birds")
K = list(S); P = [K[i:i + 6] for i in range(0, 30, 6)]
def job(n, ks):
    f = ' '.join(f"{i + 1}: {S[k]}." for i, k in enumerate(ks))
    return dict(out=f'hero/roguelike/scenes-{n}', note=f'six event pictures, sheet {n + 1}', input=dict(prompt=f"Use the image only as the ART STYLE reference: the same painted pixel-art look and soft storybook light. Make one sheet of exactly six separate small scenes on an even grid of 3 columns and 2 rows, read left to right, top to bottom, each cell the same size, filled edge to edge, separated by thin straight pure black lines. Each scene is a wide establishing picture with its subject in the middle and calm edges. {f} No text, no letters, no numbers, no frames inside the scenes.", image_urls=['file:public/backdrops/1b-ground.webp'], output_format='png', image_size=dict(width=2304, height=1024)))
if sys.argv[1] == 'words': json.dump([job(n, k) for n, k in enumerate(P) if not os.path.exists(f'hero/roguelike/scenes-{n}.webp')], open('hero/roguelike/jobs-scenes.json', 'w'), indent=1)
else:
    os.makedirs('public/roguelike/scenes', exist_ok=True)
    for n, ks in enumerate(P):
        im = Image.open(f'hero/roguelike/scenes-{n}.webp').convert('RGB'); w, h = im.width / 3, im.height / 2
        for i, k in enumerate(ks):
            x, y, m = i % 3 * w, i // 3 * h, w * 0.018; c = im.crop((round(x + m), round(y + m), round(x + w - m), round(y + h - m))); c = c.resize((720, round(720 * c.height / c.width)), Image.LANCZOS); c.save(f'public/roguelike/scenes/{k}.webp', quality=78, method=6)
    print(sum(os.path.getsize(f'public/roguelike/scenes/{k}.webp') for k in K) // 1024, 'KB for', len(K))
