// Shared 2D-canvas stage: one animation loop for every artwork on the page.
import { reduced, finePointer, onVisible } from '../core/env.js';

const live = new Set();
let raf = 0;

let odd = false;
function loop(t) {
  odd = !odd;
  // Touch devices draw at half rate to leave the main thread free.
  if (finePointer || odd) for (const s of live) s.frame(t / 1000);
  raf = live.size ? requestAnimationFrame(loop) : 0;
}

export function mount(el, factory) {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  el.append(canvas);
  el.classList.add('has-art');
  const pointer = { x: 0.5, y: 0.5 };
  let draw, w = 0, h = 0;

  const stage = { frame: (t) => { if (!draw) return; ctx.clearRect(0, 0, w, h); draw(t, pointer); } };
  const resize = () => {
    w = el.clientWidth; h = el.clientHeight;
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw = factory(ctx, w, h);
    stage.frame(4);
  };
  new ResizeObserver(resize).observe(el); // also fires once on observe
  if (reduced) return;

  if (finePointer) el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect();
    pointer.x = (e.clientX - r.left) / r.width;
    pointer.y = (e.clientY - r.top) / r.height;
  }, { passive: true });

  onVisible(el, (v) => {
    if (v) live.add(stage); else live.delete(stage);
    if (!raf && live.size) raf = requestAnimationFrame(loop);
  });
}

export const GOLD = '196,163,112';
export const CREAM = '243,237,227';
export const rgba = (c, a) => `rgba(${c},${a})`;
export const rand = (i) => { const x = Math.sin(i * 127.1) * 43758.5453; return x - Math.floor(x); };
