# How sprite units are made today (checked December 23, 2026)

Question: what makes small, moving 2D units, what does it cost, can it be called without a subscription, and does the character stay the same from frame to frame? "Vendor" means the claim is the seller's own and was not tested here.

## Dedicated sprite tools

| Tool | Open? | Price | Call it without a subscription? | Holds one character? |
|---|---|---|---|---|
| **Retro Diffusion** (best fit) | Yes | $0.05 to $0.26 a picture, animations $0.14 to $0.25, from a prepaid balance of at least $5 that never expires ([price list](https://retrodiffusion.ai/app/guide/api)) | No subscription, but it needs a sign-up and its own key ([same page](https://retrodiffusion.ai/app/guide/api)). Also listed on [Replicate](https://replicate.com/retro-diffusion/rd-animation), again with an account | Takes up to 9 reference pictures; walking, idle, attack and jump are ready-made, hurt and death are not ([vendor](https://retrodiffusion.ai/ai-sprite-sheet-generator)) |
| PixelLab | Yes, with a free trial | Its page shows about $0.08 for a 12-frame animation ([vendor](https://www.pixellab.ai/)); its price page did not load; third parties list about $12, $24 and $50 a month ([one](https://rexranks.ai/tools/pixellab/), [two](https://respawnstack.com/tools/pixellab)) | Needs an account | Not tested |
| Ludo | Yes | $15, $35 or $300 a month ([prices](https://ludo.ai/pricing)) | No; calls start on the Pro plan ([developer page](https://ludo.ai/developers/api)) | Works from one 3D model with 641 ready motions ([vendor](https://ludo.ai/features/sprite-generator)), the same idea as our route 3 |
| Scenario | Yes | $15, $45 or $75 a month, 50 free credits a day ([prices](https://www.scenario.com/pricing)) | No | No sprite animation listed on that page |
| God Mode AI | Yes | $32 for 30 animations, $100 for 125, or $29 a month ([prices](https://www.godmodeai.co/plans)) | Credit packs, with an account | Not tested |
| AutoSprite | Yes | Free daily credits, then $12 or $29 a month ([prices](https://www.autosprite.io/pricing)) | No; calls need the Pro plan | Not tested |

None of these is on fal: searching its model list for "sprite", "sprite sheet" and "retro diffusion" gave nothing. **So route 2 was skipped**: every one needs a sign-up. If Brian ever wants to test one, it is Retro Diffusion: $5 once, about $0.14 to $0.25 per animation, so roughly $1 for a five-animation unit with no retries *(my estimate)*.

## General image models

- Nano Banana 3 can draw a whole sheet in one picture, but frames drift: "frame two is four pixels wider"; a 6-frame animation costs about 20 cents ([December 2026 write-up](https://ilikekillnerds.com/2026/12/09/nano-banana-3-game-sprites-guide/)). Here a sheet of 4 to 16 frames cost $0.05 to $0.14.

## 3D turned into sprites

- Dead Cells poses simple 3D models, renders them about 50 pixels tall with no smoothing, and shades them with a basic toon shader. Key poses come first; in-between frames are added before or after the key poses, "never in-between", so hits stay sharp ([the studio's artist, 2018](https://www.gamedeveloper.com/production/art-design-deep-dive-using-a-3d-pipeline-for-2d-animation-in-i-dead-cells-i-)).

## What this changed *(my calls)*

- Route 1 asks for one whole animation per picture, so its frames are drawn together.
- Route 3 follows Dead Cells: strong key poses, no blending into the hit, limited shading, an outline.
- A route the brief did not list: render the 3D frames free, then have the image model repaint them. The 3D fixes the motion, the repaint gives the drawn look.

Result: the drawn route won. Scores, tries and costs are in `RESULTS.md`.
