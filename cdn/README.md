# Clips, published by Cloudflare Pages

The planet clips of the galaxy games, so that the main site stays under GitHub Pages' 1 GB. Cloudflare publishes this folder (`cdn`) by itself after each push to `main`; no build. `_headers` lets the game's page load from here. Until the pages point here, the same clips are also in `public/planets/clips`.

## Setting it up (once, by Brian)

Steps 2 to 6 happen on Cloudflare's website.

1. Make a free account at https://dash.cloudflare.com/sign-up. If it asks for a card, stop and tell Claude.
2. Open **Workers & Pages**, press **Create application**, then the link at the bottom that continues to **Pages**.
3. Choose **Import an existing Git repository**, then **GitHub**. When GitHub asks, pick **Only select repositories** and `practice-presentation-lab`.
4. Select that repository, press **Begin setup** and fill in:
   - Project name: `lab-clips` (or anything)
   - Production branch: `main`
   - Build command: leave empty
   - Build output directory: `cdn`
5. Press **Save and Deploy**. The first run may take several minutes.
6. Optional, and only after step 5 has finished: on Cloudflare's website open **Workers & Pages**, click your new project, then **Settings > Build > Build watch paths**, and set the include path to `cdn/*`. It only saves needless runs; skip it if you can't find it.
7. Send Claude the address it gives you, ending in `.pages.dev`. Claude then tests that clips play from there and switches the game over. The game's link stays the same.
