// A page assembling itself in layers: structure, content, conversion.
import { GOLD, CREAM, rgba } from './stage.js';

export default (ctx, w, h) => {
  const s = Math.min(w, h) * 0.56;
  return (t, p) => {
    for (let layer = 0; layer < 3; layer++) {
      const lift = (layer - 1) * s * (0.3 + 0.07 * Math.sin(t * 0.9));
      ctx.save();
      ctx.translate(w / 2 + (p.x - 0.5) * 18 * (layer + 1), h / 2 - lift + Math.sin(t + layer) * 4);
      ctx.scale(1, 0.56);
      ctx.rotate(-Math.PI / 5 + (p.x - 0.5) * 0.12);
      ctx.fillStyle = `rgba(30,25,21,${0.82 + layer * 0.05})`;
      ctx.strokeStyle = rgba(GOLD, 0.5 + layer * 0.2);
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.roundRect(-s / 2, -s / 2, s, s, 16); ctx.fill(); ctx.stroke();
      const box = (x, y, bw, bh, c) => { ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(-s / 2 + x * s, -s / 2 + y * s, bw * s, bh * s, 6); ctx.fill(); };
      if (layer === 0) for (let i = 0; i < 6; i++) box(0.08 + i * 0.15, 0.08, 0.09, 0.84, rgba(GOLD, 0.09));
      if (layer === 1) { box(0.08, 0.08, 0.84, 0.3, rgba(CREAM, 0.14)); for (let i = 0; i < 3; i++) box(0.08 + i * 0.29, 0.45, 0.26, 0.34, rgba(CREAM, 0.1)); }
      if (layer === 2) {
        box(0.08, 0.14, 0.52, 0.07, rgba(CREAM, 0.9)); box(0.08, 0.26, 0.36, 0.05, rgba(CREAM, 0.45));
        const k = 1 + 0.06 * Math.max(0, Math.sin(t * 2.2));
        box(0.08, 0.66, 0.34 * k, 0.11 * k, rgba(GOLD, 1));
      }
      ctx.restore();
    }
  };
};
