// One small picture per job, on a 24 by 24 grid. Used on the canvas and in the page.
export const ICONS = {
  beam: { stroke: 'M4 20 L20 4 M13 4 h7 v7 M4 13 l3 3 M8 9 l3 3' },
  grow: { fill: 'M3 15h4v6H3z M10 10h4v11h-4z M17 3h4v18h-4z' },
  cannon: { fill: 'M15 3a6 6 0 1 1 0 12a6 6 0 1 1 0-12z', stroke: 'M7 13 L3 17 M10 16 L5 21 M13 18 L10 21' },
  pulse: { fill: 'M12 10a2 2 0 1 1 0 4a2 2 0 1 1 0-4z', stroke: 'M7.5 7.5a6.4 6.4 0 0 0 0 9 M16.500 7.500a6.400 6.400 0 0 1 0 9 M4 4a11.300 11.300 0 0 0 0 16 M20 4a11.300 11.300 0 0 1 0 16' },
  shield: { fill: 'M12 2 L21 6 V12 C21 17 17 21 12 22.500 C7 21 3 17 3 12 V6 Z' },
  repair: { fill: 'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z' },
};
const paths = {};
export function drawIcon(g, job, x, y, size, color) {
  const p = paths[job] ??= { fill: ICONS[job].fill && new Path2D(ICONS[job].fill), stroke: ICONS[job].stroke && new Path2D(ICONS[job].stroke) };
  g.save(); g.translate(x - size / 2, y - size / 2); g.scale(size / 24, size / 24);
  if (p.fill) { g.fillStyle = color; g.fill(p.fill); }
  if (p.stroke) { g.strokeStyle = color; g.lineWidth = 2.8; g.lineCap = 'round'; g.stroke(p.stroke); }
  g.restore();
}
export const iconSvg = (job, color) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[job].fill ? `<path d="${ICONS[job].fill}" fill="${color}"/>` : ''}${ICONS[job].stroke ? `<path d="${ICONS[job].stroke}" fill="none" stroke="${color}" stroke-width="2.8" stroke-linecap="round"/>` : ''}</svg>`;
