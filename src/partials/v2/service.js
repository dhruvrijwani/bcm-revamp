// Pieces shared by the v2 service pages. Each page composes its own layout from these
// plus sections of its own, so no two services read as the same template.
import { esc, map, icon, picture } from '../../lib/html.js';
import { mark, toolInfo } from './tools.js';
import { closer } from './footer.js';
import { contactForm } from './forms.js';
import { postCard } from './blocks.js';
import * as S from '../../lib/schema.js';

export const host = (u) => new URL(u).hostname.replace(/^www\./, '');
export const project = (ctx, slug) => ctx.projects.find((x) => x.slug === slug);

/** A browser window around a full-page capture. Hover or focus scrolls the page inside it. */
export const frame = (x, { lazy = true } = {}) => `<span class="frame" style="--h:${(x.shot.h / x.shot.w).toFixed(3)}">
  <span class="frame__bar" aria-hidden="true"><i></i><i></i><i></i><span>${esc(host(x.url))}</span></span>
  <span class="frame__view"><img src="${x.shot.src}" width="${x.shot.w}" height="${x.shot.h}" alt="${esc(x.name)} website" ${lazy ? 'loading="lazy" decoding="async"' : 'fetchpriority="high"'}></span>
</span>`;

export const stack = (x) => (x.stack.length ? `<span class="work-item__stack">${x.stack.map((t) => mark(t, 20)).join('')}</span>` : '');

/** A visible label for something still to come. The token in the attribute is what scripts/placeholders.mjs counts. */
export const tag = (label) => `<span class="ph" data-placeholder="[[PLACEHOLDER: ${esc(label)}]]">${esc(label)}</span>`;

/** A labelled, hatched space waiting for real work. Counted by scripts/placeholders.mjs. */
export const slot = (label, { ar = '4/5', cls = '' } = {}) => `<figure class="slot${cls ? ` ${cls}` : ''}" style="--ar:${ar}"><figcaption>${tag(label)}</figcaption></figure>`;

/** Logo chips with names. */
export const toolRow = (slugs, cls = 'toolrow') => `<ul class="${cls}">${map(slugs, (t) => { const i = toolInfo(t); return i ? `<li>${mark(t, 26)}<span>${esc(i.title)}</span></li>` : ''; })}</ul>`;

/** Every client logo, from the same list the home page loops. */
export function logoWall(ctx, { title, text, id = 'wall-title' }) {
  const named = ctx.clients.filter((c) => c.name && ctx.images[c.logo]);
  return `<section class="wall" aria-labelledby="${id}"><div class="wrap">
  <div class="wall__head"><h2 class="h-l" id="${id}">${esc(title)}</h2>${text ? `<p>${esc(text)}</p>` : ''}</div>
  <ul class="wall__grid">${map(named, (c) => { const m = ctx.images[c.logo]; return `<li><img src="${m.webp[0][0]}" width="${m.w}" height="${m.h}" alt="${esc(c.name)}" loading="lazy" decoding="async"></li>`; })}</ul>
</div></section>`;
}

/** Capabilities as columns, each with its list. */
export const capabilities = (ctx, s, { cls = '' } = {}) => `<section class="caps${cls ? ` ${cls}` : ''}" aria-labelledby="caps-title"><div class="wrap">
  <h2 class="h-l" id="caps-title">${esc(ctx.pages.common.capabilitiesTitle)}</h2>
  <ul class="caps__list">${map(s.capabilities, (c) => `<li><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p><ul>${map(c.items, (x) => `<li>${esc(x)}</li>`)}</ul></li>`)}</ul>
</div></section>`;

export const process = (s) => `<section class="process2" aria-labelledby="process-title"><div class="wrap">
  <h2 class="h-l" id="process-title">${esc(s.process.title)}</h2>
  <ol class="process2__steps">${map(s.process.steps, (x, i) => `<li><span class="process2__n" aria-hidden="true">${i + 1}</span><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></li>`)}</ol>
</div></section>`;

export const faq = (ctx, s) => `<section class="faq2" aria-labelledby="faq-title"><div class="wrap faq2__grid">
  <h2 class="h-l" id="faq-title">${esc(ctx.pages.common.faqTitle)}</h2>
  <div class="faq2__list">${map(ctx.faqs[s.slug], (f) => `<details name="faq"><summary><span>${esc(f.q)}</span>${icon('plus')}</summary><p>${esc(f.a)}</p></details>`)}</div>
</div></section>`;

export const related = (ctx, s) => `<section class="related2" aria-labelledby="related-title"><div class="wrap">
  <h2 class="related2__title" id="related-title">${esc(ctx.pages.common.relatedTitle)}</h2>
  <ul class="related2__list">${map(s.related, (slug) => { const r = ctx.services.find((x) => x.slug === slug); return `<li style="--c:${r.color}"><a href="/services/${r.slug}/"><span class="related2__name">${esc(r.name)}</span><span>${esc(r.short)}</span></a></li>`; })}</ul>
</div></section>`;

/** Case studies tied to the service, as blog cards. */
export function cases(ctx, s) {
  const list = (s.cases || []).map((slug) => ctx.posts.find((p) => p.slug === slug)).filter(Boolean);
  if (!list.length) return '';
  return `<section class="cases2" aria-labelledby="cases-title"><div class="wrap">
  <h2 class="h-l" id="cases-title">${esc(ctx.pages.common.casesTitle)}</h2>
  <ul class="cards">${map(list, (x) => postCard(ctx, x))}</ul>
</div></section>`;
}

/** Published results link to their case study; anything still missing shows as a labelled slot. */
export const resultItems = (ctx, items) => map(items, (r) => (r.placeholder
  ? `<li class="result result--pending">${tag(r.placeholder)}<span class="result__label">${esc(r.label)}</span></li>`
  : `<li class="result"><a href="/${r.case}/"><span class="result__value">${esc(r.value)}${esc(r.suffix)}</span><span class="result__label">${esc(r.label)}</span><span class="result__more">${esc(ctx.pages.common.readCase)}${icon('arrow')}</span></a></li>`));

export const img = (ctx, ref, alt, sizes, eager = false) => picture(ctx, ref, { alt, sizes, eager });

/** The page object: closing form, structured data, the shared stylesheet first. */
export function finish(ctx, s, { css, body, website = false }) {
  const url = `/services/${s.slug}/`;
  const c = ctx.pages.common;
  const trail = [{ label: c.home, url: '/' }, { label: ctx.nav.mega.title, url: '/services/' }, { label: s.name, url }];
  return {
    url, title: s.seo.title, description: s.seo.description, v2: true, css: ['service', css], cls: `service service--${s.slug}`,
    body: body + closer(ctx, s.cta, { id: 'talk', form: contactForm(ctx, { labelledby: 'closer-title', website }) }),
    schema: [S.service(ctx, s), S.faqPage(ctx.faqs[s.slug]), S.breadcrumb(ctx, trail), S.organization(ctx)],
  };
}
