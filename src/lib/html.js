// Template helpers. Each maps to a small PHP helper in the future theme.
import { createHash } from 'node:crypto';

export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const map = (list, fn) => (list || []).map(fn).join('');
export const isPlaceholder = (s) => typeof s === 'string' && s.startsWith('[[PLACEHOLDER');
export const chip = (label) => `<span class="ph" data-placeholder>[[PLACEHOLDER: ${esc(label)}]]</span>`;
export const value = (v) => (isPlaceholder(v) ? `<span class="ph" data-placeholder>${esc(v)}</span>` : esc(v));
export const seed = (s) => parseInt(createHash('md5').update(String(s)).digest('hex').slice(0, 6), 16);

/** Responsive <picture> from the image manifest, always with dimensions. */
export function picture(ctx, ref, { alt = '', sizes = '100vw', cls = '', eager = false } = {}) {
  const m = ctx.images[ref];
  if (!m) return '';
  const set = (list) => list.map(([u, w]) => `${u} ${w}w`).join(', ');
  const fallback = m.webp[m.webp.length - 1][0];
  const load = eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"';
  return `<picture${cls ? ` class="${cls}"` : ''}>${m.avif ? `<source type="image/avif" srcset="${set(m.avif)}" sizes="${sizes}">` : ''}<img src="${fallback}" srcset="${set(m.webp)}" sizes="${sizes}" width="${m.w}" height="${m.h}" alt="${esc(alt)}" ${load}></picture>`;
}

const ICONS = {
  arrow: '<path d="M4 12h15M13 6l6 6-6 6"/>',
  out: '<path d="M7 17 17 7M8 7h9v9"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
};
export const icon = (name) => `<svg class="icon icon--${name}" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;

/** Placeholder artwork: deterministic generated SVG, clearly labelled. */
export function art(label, { ratio = '4/5', n } = {}) {
  const s = n ?? seed(label);
  const r = (i, max) => (seed(`${s}:${i}`) % max);
  const id = 'g' + seed(label + s);
  const hue = 28 + r(1, 16);
  const shapes = [0, 1, 2].map((i) => `<circle cx="${60 + r(i + 2, 280)}" cy="${80 + r(i + 5, 340)}" r="${70 + r(i + 8, 110)}" fill="url(#${id})" opacity="${0.28 + i * 0.18}"/>`).join('');
  const rings = [0, 1, 2, 3, 4].map((i) => `<circle cx="${120 + r(11, 160)}" cy="${170 + r(12, 160)}" r="${30 + i * 26}" fill="none" stroke="hsl(${hue} 40% 70%)" stroke-opacity="${0.22 - i * 0.035}"/>`).join('');
  return `<figure class="art" style="aspect-ratio:${ratio}"><svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="${id}" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="hsl(${hue} 48% ${52 + r(3, 18)}%)"/><stop offset="1" stop-color="hsl(${hue - 10} 45% 9%)"/></radialGradient></defs><rect width="400" height="500" fill="hsl(${hue - 8} 22% ${7 + r(4, 6)}%)"/>${shapes}${rings}</svg><figcaption class="art__label">${chip(label)}</figcaption></figure>`;
}
