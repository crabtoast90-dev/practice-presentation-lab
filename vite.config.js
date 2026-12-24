import { defineConfig } from 'vite';

// Two pages: the lab (index.html) the 2D fight slice (fight.html) the battlefield test (battle.html) and the combined battle screen (arena.html) the timed-press test (strike.html) and the rhythm fight (rhythm.html).
// Relative base so the build works at https://<user>.github.io/<repo>/
export default defineConfig({ base: './', assetsInclude: ['**/*.vrm'], build: { chunkSizeWarningLimit: 1500, rollupOptions: { input: { main: 'index.html', orbit: 'orbit.html', fight: 'fight.html', battle: 'battle.html', arena: 'arena.html', world: 'world.html', sprites: 'sprites.html', spritebattle: 'spritebattle.html', strike: 'strike.html', party: 'party.html', act: 'act.html', rhythm: 'rhythm.html', listen: 'listen.html', animals: 'animals.html', animalbattle: 'animalbattle.html', zoo: 'zoo.html', planetBakeoff: 'planet-bakeoff.html', planets: 'planets.html', planets2: 'planets-2.html', space: 'space.html', system: 'system.html', galaxy: 'galaxy.html' } } } });
