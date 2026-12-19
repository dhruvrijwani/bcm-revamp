// Platform and tech-stack logos, in their own brand colours.
// Marks come from simple-icons; the few it does not carry are drawn here.
// In WordPress these become SVG files in the theme's /assets/logos/ folder.
import * as icons from 'simple-icons';
import { esc } from '../../lib/html.js';

const bySlug = Object.fromEntries(Object.values(icons).filter((i) => i && i.slug).map((i) => [i.slug, i]));

// Marks missing from simple-icons, drawn as their app-icon form.
const CUSTOM = {
  linkedin: { title: 'LinkedIn', svg: '<rect width="24" height="24" rx="4" fill="#0A66C2"/><path fill="#fff" d="M6.9 9.4h2.4V18H6.9zM8.1 5.5a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8zM10.8 9.4h2.3v1.2c.4-.7 1.3-1.4 2.6-1.4 2.5 0 3 1.6 3 3.8V18h-2.4v-4.4c0-1 0-2.4-1.5-2.4s-1.7 1.1-1.7 2.3V18h-2.3z"/>' },
  chatgpt: { title: 'ChatGPT', svg: '<rect width="24" height="24" rx="6" fill="#000"/><g fill="none" stroke="#fff" stroke-width="1.5"><ellipse cx="12" cy="12" rx="6.2" ry="2.6"/><ellipse cx="12" cy="12" rx="6.2" ry="2.6" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="6.2" ry="2.6" transform="rotate(120 12 12)"/></g>' },
  midjourney: { title: 'Midjourney', svg: '<rect width="24" height="24" rx="6" fill="#0B0D12"/><path fill="#fff" d="M12.6 4.5c2.3 3 3.3 7.2 3 11.4l-3-.4zm-1.3 2.4-5.2 8.7 5.2.4zM4.5 17.3h15l-1.4 2.2H5.6z"/>' },
  photoshop: { title: 'Photoshop', svg: tile('#001E36', '#31A8FF', 'Ps') },
  illustrator: { title: 'Illustrator', svg: tile('#330000', '#FF9A00', 'Ai') },
  premiere: { title: 'Premiere Pro', svg: tile('#00005B', '#9999FF', 'Pr') },
  aftereffects: { title: 'After Effects', svg: tile('#00005B', '#9999FF', 'Ae') },
  firefly: { title: 'Adobe Firefly', svg: tile('#2E0B0B', '#FF6D5A', 'Ff') },
  // Stand-in app tiles until the official marks are supplied (see docs/placeholders.md).
  muse: { title: 'Muse', svg: tile('#14121F', '#F4F0FF', 'Mu') },
  runway: { title: 'Runway', svg: tile('#000', '#fff', 'R') },
  kling: { title: 'Kling AI', svg: tile('#0A0A0A', '#2BE38A', 'K') },
  higgsfield: { title: 'Higgsfield', svg: tile('#0B0B0B', '#D2FF1F', 'H') },
  capcut: { title: 'CapCut', svg: tile('#000', '#fff', 'CC', 8.5) },
  klaviyo: { title: 'Klaviyo', svg: tile('#232426', '#fff', 'K') },
  moengage: { title: 'MoEngage', svg: tile('#1A5CFF', '#fff', 'Mo', 9.5) },
  canva: { title: 'Canva', svg: '<defs><linearGradient id="cv" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#00C4CC"/><stop offset="1" stop-color="#7D2AE8"/></linearGradient></defs><circle cx="12" cy="12" r="12" fill="url(#cv)"/><text x="12" y="16.6" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-weight="700" font-size="13" fill="#fff">C</text>' },
};
function tile(bg, fg, text, size = 10.5) {
  return `<rect width="24" height="24" rx="5" fill="${bg}"/><text x="12" y="${(12 + size * 0.36).toFixed(1)}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="${size}" fill="${fg}">${text}</text>`;
}

export function toolInfo(slug) {
  if (CUSTOM[slug]) return { title: CUSTOM[slug].title, svg: CUSTOM[slug].svg };
  const i = bySlug[slug];
  if (!i) return null;
  // Black marks stay black; everything else keeps its brand colour.
  return { title: i.title, svg: `<path fill="#${i.hex}" d="${i.path}"/>` };
}

/** One logo as inline SVG. */
export function mark(slug, size = 28) {
  const t = toolInfo(slug);
  if (!t) return '';
  return `<svg class="mark" viewBox="0 0 24 24" width="${size}" height="${size}" role="img" aria-label="${esc(t.title)}"><title>${esc(t.title)}</title>${t.svg}</svg>`;
}

/** Logo chips with names, for "Runs on" rows. */
export function toolList(slugs, cls = 'tools') {
  return `<ul class="${cls}">${slugs.map((s) => {
    const t = toolInfo(s);
    return t ? `<li>${mark(s)}<span>${esc(t.title)}</span></li>` : '';
  }).join('')}</ul>`;
}
