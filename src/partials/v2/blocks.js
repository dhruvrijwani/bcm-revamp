// Shared pieces for v2 inner pages.
import { esc, map, icon, picture } from '../../lib/html.js';

export const fmtDate = (d, month = 'short') => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month, year: 'numeric' });

/** Page opening: a large title, then the intro and any actions on one line beneath it. */
export const phead = ({ title, intro = '', extra = '', cls = '' }) => `<header class="phead${cls ? ` ${cls}` : ''}"><div class="wrap">
  <h1 class="phead__title">${esc(title)}</h1>
  ${intro || extra ? `<div class="phead__foot">${intro ? `<p class="phead__intro">${esc(intro)}</p>` : ''}${extra}</div>` : ''}
</div></header>`;

/** Client logos on a slow loop (sections/marquee.js). The loop holds still on hover. */
export function clients(ctx, title) {
  const p = ctx.pages.home.clients;
  const named = ctx.clients.filter((c) => c.name && ctx.images[c.logo]);
  const logo = (c) => { const m = ctx.images[c.logo]; return `<li><img src="${m.webp[0][0]}" width="${m.w}" height="${m.h}" alt="${esc(c.name)}" loading="lazy" decoding="async"></li>`; };
  return `<section class="clients" aria-labelledby="clients-title" data-module="marquee">
  <div class="wrap clients__head"><h2 class="clients__title" id="clients-title">${esc(title || p.title)}</h2></div>
  <div class="marquee"><ul>${map(named, logo)}</ul><ul aria-hidden="true">${map(named, logo)}</ul></div>
</section>`;
}

// Each person stands on the colour of their discipline, the same colours the services use.
const GROUPS = [
  ['seo', /SEO|AEO/i, 'seo-aeo-geo'],
  ['media', /Media|Ad Ops/i, 'performance-marketing'],
  ['content', /Content|Social/i, 'social-media-management'],
  ['design', /Design|Graphic/i, 'content-creative'],
  ['web', /Web|developer/i, 'website-development-maintenance'],
  ['people', /./, 'affiliate-marketing'],
];
export function group(ctx, m) {
  const [key, , svc] = GROUPS.find(([, re]) => re.test(m.role));
  return { key, color: ctx.services.find((s) => s.slug === svc).color };
}
export const groupKeys = GROUPS.map(([k]) => k);

export function person(ctx, m, { bio = false, level = 3 } = {}) {
  const g = group(ctx, m), c = m.cutout;
  return `<li class="person${bio ? ' person--lead' : ''}" data-cats="${g.key}" style="--c:${g.color}">
  <div class="person__photo"><img src="${c.src}" width="${c.w}" height="${c.h}" alt="${esc(m.alt)}" loading="lazy" decoding="async"></div>
  <h${level} class="person__name">${esc(m.name)}</h${level}>
  <p class="person__role">${esc(m.role)}</p>
  ${bio && m.bio ? `<p class="person__bio">${esc(m.bio)}</p>` : ''}
  ${m.linkedin ? `<a class="textlink person__in" href="${m.linkedin}" target="_blank" rel="noopener">LinkedIn<span class="sr-only"> profile of ${esc(m.name)} (${esc(ctx.pages.common.newTab)})</span></a>` : ''}
</li>`;
}

export function postCard(ctx, x, { level = 3, big = false } = {}) {
  const p = ctx.pages.blog;
  const cat = ctx.categories.find((c) => x.categories.includes(c.slug));
  return `<li class="card${big ? ' card--big' : ''}" data-cats="${x.categories.join(' ')}">
  <a href="${x.url}">
    <span class="card__media">${x.image ? picture(ctx, x.image, { alt: '', sizes: big ? '(min-width: 62em) 55vw, 92vw' : '(min-width: 62em) 30vw, (min-width: 40em) 45vw, 92vw' }) : ''}</span>
    <span class="card__meta"><time datetime="${x.date.slice(0, 10)}">${fmtDate(x.date)}</time><span>${x.readingMinutes} ${esc(p.minutes)}</span>${cat && cat.slug !== 'blog' ? `<span>${esc(cat.name)}</span>` : ''}</span>
    <h${level} class="card__title">${esc(x.title)}</h${level}>
    ${big && x.excerpt ? `<span class="card__excerpt">${esc(x.excerpt)}</span>` : ''}
  </a>
</li>`;
}

/** A titled list of points: title on the left, the points on the right. */
export const points = ({ id, title, items, cls = '' }) => `<section class="points${cls ? ` ${cls}` : ''}" aria-labelledby="${id}"><div class="wrap points__grid">
  <h2 class="points__title" id="${id}">${esc(title)}</h2>
  <ul class="points__list">${map(items, (x) => `<li><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></li>`)}</ul>
</div></section>`;

export const out = (ctx) => `${icon('out')}<span class="sr-only"> (${esc(ctx.pages.common.newTab)})</span>`;
