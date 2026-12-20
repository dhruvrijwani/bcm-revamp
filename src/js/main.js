// Core: tiny and dependency-free. Everything heavier is loaded on demand.
import { root, reduced, finePointer, idle, nearViewport } from './core/env.js';
import header from './core/header.js';
import reveal from './core/reveal.js';
import palette from './core/palette.js';

const modules = import.meta.glob('./sections/*.js');

header();
reveal();
if (document.querySelector('meta[name="bcm-palettes"]')) palette();

for (const el of document.querySelectorAll('[data-module]')) {
  const load = modules[`./sections/${el.dataset.module}.js`];
  if (load) nearViewport(el, () => load().then((m) => m.default(el)));
}

root.classList.add('ready');

idle(() => {
  if (document.querySelector('[data-split]')) import('./core/split.js').then((m) => m.default());
  if (!reduced && finePointer) {
    import('./core/smooth.js').then((m) => m.default());
    import('./core/pointer.js').then((m) => m.default());
  }
  if (!reduced && !('onpagereveal' in window)) import('./core/transitions.js').then((m) => m.default());
});
