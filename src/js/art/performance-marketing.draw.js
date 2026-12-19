// Spend narrows through a funnel and comes out as revenue.
import { GOLD, CREAM, rgba, rand } from './stage.js';

export default (ctx, w, h) => {
  const dots = Array.from({ length: 150 }, (_, i) => ({ o: rand(i), lane: rand(i + 9) * 2 - 1, s: 0.05 + rand(i + 3) * 0.07, buy: rand(i + 5) > 0.68 }));
  const half = (x) => { const k = Math.min(1, Math.max(0, (x - 0.08) / 0.6)); return h * (0.34 - 0.29 * k * k * (3 - 2 * k)); };
  return (t, p) => {
    const cy = h * (0.46 + (p.y - 0.5) * 0.04);
    ctx.lineWidth = 1;
    ctx.strokeStyle = rgba(GOLD, 0.45);
    for (const side of [-1, 1]) {
      ctx.beginPath();
      for (let x = 0; x <= 1.001; x += 0.02) ctx.lineTo(x * w, cy + side * half(x));
      ctx.stroke();
    }
    for (const d of dots) {
      const x = (d.o + t * d.s) % 1;
      if (!d.buy && x > 0.62) continue;
      const y = cy + d.lane * half(x) * 0.9;
      const won = d.buy && x > 0.62;
      ctx.fillStyle = won ? rgba(GOLD, 1) : rgba(CREAM, d.buy ? 0.7 : 0.35 * (1 - x));
      ctx.beginPath();
      ctx.arc(x * w, y, won ? 3.6 : 1.7, 0, 7);
      ctx.fill();
    }
    const n = 9, bw = w * 0.055;
    for (let i = 0; i < n; i++) {
      const bh = h * (0.03 + 0.2 * Math.pow((i + 1) / n, 1.7)) * (0.92 + 0.08 * Math.sin(t * 1.4 + i));
      ctx.fillStyle = rgba(GOLD, 0.18 + 0.6 * (i / n));
      ctx.fillRect(w * 0.12 + i * (bw + w * 0.031), h - bh, bw, bh);
    }
  };
};
