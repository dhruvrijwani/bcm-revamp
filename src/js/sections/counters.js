import { reduced, onVisible } from '../core/env.js';

export default function counters(el) {
  if (reduced) return;
  for (const n of el.querySelectorAll('[data-count]')) {
    const to = Number(n.dataset.count);
    const dp = (n.dataset.count.split('.')[1] || '').length;
    const io = onVisible(n, (v) => {
      if (!v) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / 1400);
        n.textContent = (to * (1 - Math.pow(1 - p, 4))).toFixed(dp);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 1 });
  }
}
