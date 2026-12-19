// Three columns of posts scrolling at their own pace, with reactions rising.
import { GOLD, CREAM, rgba, rand } from './stage.js';

export default (ctx, w, h) => {
  const cw = w * 0.25, gap = w * 0.04, x0 = (w - cw * 3 - gap * 2) / 2;
  const heart = (x, y, s, a) => {
    ctx.fillStyle = rgba(GOLD, a);
    ctx.beginPath();
    ctx.moveTo(x, y + s * 0.9);
    ctx.bezierCurveTo(x - s * 1.6, y - s * 0.2, x - s * 0.6, y - s * 1.2, x, y - s * 0.35);
    ctx.bezierCurveTo(x + s * 0.6, y - s * 1.2, x + s * 1.6, y - s * 0.2, x, y + s * 0.9);
    ctx.fill();
  };
  return (t, p) => {
    for (let c = 0; c < 3; c++) {
      const th = cw * (c === 1 ? 1.45 : 1.15), step = th + gap, total = step * 6;
      for (let i = 0; i < 6; i++) {
        const y = ((i * step + t * (14 + c * 9) * (c === 1 ? -1 : 1) + p.y * 24) % total + total) % total - step;
        const x = x0 + c * (cw + gap);
        const g = ctx.createLinearGradient(x, y, x + cw, y + th);
        const k = rand(c * 11 + i);
        g.addColorStop(0, `hsl(${28 + k * 16} 45% ${24 + k * 30}%)`);
        g.addColorStop(1, `hsl(${22 + k * 10} 40% 9%)`);
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.roundRect(x, y, cw, th, 12); ctx.fill();
        ctx.fillStyle = rgba(CREAM, 0.75);
        ctx.beginPath(); ctx.arc(x + 14, y + th - 14, 4, 0, 7); ctx.fill();
        ctx.fillStyle = rgba(CREAM, 0.3);
        ctx.fillRect(x + 24, y + th - 16, cw * 0.4, 3);
      }
    }
    for (let i = 0; i < 9; i++) {
      const k = (t * (0.08 + rand(i) * 0.08) + rand(i + 2)) % 1;
      heart(w * (0.12 + rand(i + 7) * 0.76) + Math.sin(t + i) * 10, h * (1.05 - k * 1.1), 6 + rand(i + 4) * 7, Math.sin(k * Math.PI) * 0.9);
    }
  };
};
