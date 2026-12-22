// Every number for world.html. Lengths in metres; `scale` turns Atlas units into metres (the courtyard's camera stood 0.82 units up: a 1.65 m eye height).
// One entry per scene; ?scene=city picks one. A scene without `splat` yet is listed but greyed out.
// concept: the picture the scene was made from (C on the page shows it beside the scene).
export const WORLD = { fov: 65, maxPixelRatio: 1, eye: 1.65, walk: 2.6, run: 5.5, look: 0.0022 };
export const SCENES = {
  courtyard: {
    name: 'Courtyard', splat: 'courtyard.spz', light: 'courtyard-light.spz', mesh: 'courtyard-mesh.glb', walkMap: 'walk.json', concept: 'courtyard-concept.webp',
    scale: 2.02, sky: '#e9d3a6', hemi: ['#ffe9c9', '#7a5a40'],
    start: [0, -4.4], startYaw: 0, figure: [0.9, -10.6], figureYaw: 0,
    views: { start: [0, 1.7, -4.4, 0, 0], gateway: [0, 1.7, -10.3, Math.PI, 0] },
  },
  city: {
    name: 'Neon city', splat: 'city.spz', light: 'city-light.spz', walkMap: 'city-walk.json', concept: 'city-concept.webp',
    scale: 0.77, sky: '#0d1030', hemi: ['#8a7cff', '#1a1020'],
    start: [0, -3], startYaw: 0, figure: [0.7, -9.2], figureYaw: 0,
    views: { start: [0, 1.8, -3, 0, 0], signs: [-1.5, 1.8, -6, -1.1, 0.15], side: [3.2, 1.8, -12, 1.2, 0], back: [0, 1.8, -12, Math.PI, 0], pagoda: [0, 1.8, -15, 0, 0.3], stall: [-3, 1.5, -8.6, Math.PI / 2, -0.25] },
  },
  valley: {
    name: 'Lakeside valley', splat: 'valley.spz', light: 'valley-light.spz', walkMap: 'valley-walk.json', concept: 'valley-concept.webp',
    scale: 0.64, sky: '#f3d9a8', hemi: ['#fff0d0', '#5a7a40'],
    start: [0, -3], startYaw: 0, figure: [-0.6, -9.6], figureYaw: 0,
    views: { start: [0, 2.1, -3, 0, 0], lake: [-2.5, 2.1, -8, Math.PI / 2, -0.05], bridge: [-3.2, 2.2, -12, 1.4, -0.08], shrine: [-0.6, 2.2, -13.5, 0, 0.05], back: [-0.6, 2.1, -12, Math.PI, 0], flowers: [3, 1.3, -6, -Math.PI / 2, -0.35], mountains: [2, 2.1, -16, 0.3, 0.15] },
  },
};
