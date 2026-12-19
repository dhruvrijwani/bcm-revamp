export const root = document.documentElement;
export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
export const desktop = matchMedia('(min-width: 62em)').matches;

export const idle = (fn) => {
  const run = () => ('requestIdleCallback' in window ? requestIdleCallback(fn, { timeout: 1500 }) : setTimeout(fn, 200));
  if (document.readyState === 'complete') run();
  else addEventListener('load', run, { once: true });
};

/** Run once when the element comes within reach of the viewport. */
export function nearViewport(el, fn, margin = '500px') {
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); fn(); } }, { rootMargin: margin });
  io.observe(el);
}

/** Call with true/false as the element enters and leaves the screen. */
export function onVisible(el, fn, options) {
  const io = new IntersectionObserver((es) => fn(es[es.length - 1].isIntersecting), options);
  io.observe(el);
  return io;
}
