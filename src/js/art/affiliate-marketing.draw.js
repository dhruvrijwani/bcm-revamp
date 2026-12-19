// Partners around a hub: orders travel in, commission travels back.
import { GOLD, CREAM, rgba, rand } from './stage.js';

export default (ctx, w, h) => {
  const r = Math.min(w, h) * 0.38;
  return (t, p) => {
    const cx = w / 2 + (p.x - 0.5) * 16, cy = h / 2 + (p.y - 0.5) * 16;
    const pts = Array.from({ length: 8 }, (_, i) => {
      const a = (i / 8) * 6.283 + t * 0.05;
      const d = r * (i % 2 ? 1 : 0.76);
      return [cx + Math.cos(a) * d, cy + Math.sin(a) * d];
    });
    ctx.lineWidth = 1;
    pts.forEach(([x, y], i) => {
      const [nx, ny] = pts[(i + 1) % pts.length];
      ctx.strokeStyle = rgba(CREAM, 0.08);
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(nx, ny); ctx.stroke();
      const mx = (x + cx) / 2 + (y - cy) * 0.28, my = (y + cy) / 2 - (x - cx) * 0.28;
      ctx.strokeStyle = rgba(GOLD, 0.4);
      ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(mx, my, cx, cy); ctx.stroke();
      for (let n = 0; n < 2; n++) {
        const k = (t * 0.22 + rand(i + n * 9)) % 1;
        const at = n ? 1 - k : k;
        const bx = (1 - at) ** 2 * x + 2 * (1 - at) * at * mx + at * at * cx;
        const by = (1 - at) ** 2 * y + 2 * (1 - at) * at * my + at * at * cy;
        ctx.fillStyle = n ? rgba(GOLD, 1) : rgba(CREAM, 0.9);
        ctx.beginPath(); ctx.arc(bx, by, n ? 4 : 2, 0, 7); ctx.fill();
      }
      ctx.fillStyle = '#1e1915'; ctx.strokeStyle = rgba(GOLD, 0.7);
      ctx.beginPath(); ctx.arc(x, y, 13, 0, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = rgba(CREAM, 0.7);
      ctx.beginPath(); ctx.arc(x, y - 3, 3.2, 0, 7); ctx.arc(x, y + 8, 6, Math.PI, 0); ctx.fill();
    });
    ctx.fillStyle = rgba(GOLD, 1);
    ctx.beginPath(); ctx.arc(cx, cy, 34 + Math.sin(t * 2) * 2, 0, 7); ctx.fill();
    ctx.fillStyle = '#17120b'; ctx.font = '700 26px "Hanken Grotesk", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('%', cx, cy + 1);
  };
};
