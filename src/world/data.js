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
    name: 'Neon city', walkMap: 'city-walk.json', concept: 'city-concept.webp',
    scale: 2, sky: '#0d0b1a', hemi: ['#8a7cff', '#1a1020'],
    start: [0, -4], startYaw: 0, figure: [0.9, -8], figureYaw: 0, views: {},
  },
  valley: {
    name: 'Lakeside valley', walkMap: 'valley-walk.json', concept: 'valley-concept.webp',
    scale: 2, sky: '#f3d9a8', hemi: ['#fff0d0', '#5a7a40'],
    start: [0, -4], startYaw: 0, figure: [0.9, -8], figureYaw: 0, views: {},
  },
};
