// A mosaic that keeps regenerating, with a scan line doing the work.
import { GOLD, rgba, rand } from './stage.js';

export default (ctx, w, h) => {
  const cols = 9, cw = w / cols, rows = Math.ceil(h / cw);
  return (t, p) => {
    const scan = (t * 0.16) % 1.3;
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const i = y * cols + x;
      const gen = Math.floor(t * 0.16 / 1.3 + (y / rows > scan ? 0 : 1));
      const wave = Math.sin(x * 0.7 + gen * 2.1) + Math.cos(y * 0.6 - gen) + Math.sin((x + y) * 0.4 + t * 0.5);
      const near = Math.max(0, 1 - Math.hypot(x / cols - p.x, y / rows - p.y) * 3);
      const l = 8 + Math.max(0, wave + 1) * 13 + near * 22;
      const size = cw * (0.55 + 0.4 * rand(i + gen));
      ctx.fillStyle = `hsl(${26 + wave * 7 + rand(i) * 8} 48% ${l}%)`;
      ctx.beginPath();
      ctx.roundRect(x * cw + (cw - size) / 2, y * cw + (cw - size) / 2, size, size, rand(i + gen + 3) > 0.6 ? size / 2 : 5);
      ctx.fill();
    }
    const sy = scan * h;
    const g = ctx.createLinearGradient(0, sy - 60, 0, sy);
    g.addColorStop(0, rgba(GOLD, 0)); g.addColorStop(1, rgba(GOLD, 0.35));
    ctx.fillStyle = g; ctx.fillRect(0, sy - 60, w, 60);
    ctx.fillStyle = rgba(GOLD, 0.95); ctx.fillRect(0, sy, w, 1.5);
  };
};
