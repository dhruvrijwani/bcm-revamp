// Sources orbit a single answer; signals travel inward.
import { GOLD, CREAM, rgba, rand } from './stage.js';

export default (ctx, w, h) => {
  const r = Math.min(w, h);
  const nodes = Array.from({ length: 22 }, (_, i) => ({ a: rand(i) * 6.283, d: 0.2 + rand(i + 4) * 0.26, v: (rand(i + 8) - 0.5) * 0.14 }));
  return (t, p) => {
    const cx = w * (0.5 + (p.x - 0.5) * 0.06), cy = h * (0.5 + (p.y - 0.5) * 0.06);
    ctx.lineWidth = 1;
    for (let i = 0; i < 4; i++) {
      const k = (t * 0.12 + i / 4) % 1;
      ctx.strokeStyle = rgba(GOLD, (1 - k) * 0.3);
      ctx.beginPath(); ctx.arc(cx, cy, k * r * 0.55, 0, 7); ctx.stroke();
    }
    nodes.forEach((n, i) => {
      const a = n.a + t * n.v;
      const x = cx + Math.cos(a) * n.d * r, y = cy + Math.sin(a) * n.d * r;
      ctx.strokeStyle = rgba(GOLD, 0.22);
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(cx, cy); ctx.stroke();
      const k = (t * 0.25 + rand(i + 12)) % 1;
      ctx.fillStyle = rgba(GOLD, 1 - k * 0.3);
      ctx.beginPath(); ctx.arc(x + (cx - x) * k, y + (cy - y) * k, 2.2, 0, 7); ctx.fill();
      ctx.fillStyle = rgba(CREAM, 0.8);
      ctx.beginPath(); ctx.arc(x, y, 2 + rand(i + 2) * 3, 0, 7); ctx.fill();
    });
    ctx.fillStyle = rgba(GOLD, 1);
    ctx.beginPath(); ctx.roundRect(cx - r * 0.14, cy - r * 0.075, r * 0.28, r * 0.15, 12); ctx.fill();
    ctx.fillStyle = 'rgba(23,18,11,.85)';
    [0.7, 0.9, 0.55].forEach((len, i) => ctx.fillRect(cx - r * 0.11, cy - r * 0.042 + i * r * 0.038, r * 0.22 * len, 3));
  };
};
