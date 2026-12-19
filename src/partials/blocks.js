// Shared content blocks. Each export = one template-part in the theme.
import { esc, map, icon, picture, value, chip, art } from '../lib/html.js';

export const sectionHead = ({ eyebrow, title, text, id, level = 2, action }) => `<div class="section-head">
  <div>${eyebrow ? `<p class="eyebrow" data-reveal>${esc(eyebrow)}</p>` : ''}<h${level} class="h2"${id ? ` id="${id}"` : ''} data-split>${esc(title)}</h${level}></div>
  ${text || action ? `<div class="section-head__side" data-reveal>${text ? `<p>${esc(text)}</p>` : ''}${action ? `<a class="link" href="${action.url}">${esc(action.label)} ${icon('arrow')}</a>` : ''}</div>` : ''}
</div>`;

export const button = ({ label, url }, variant = 'solid') => `<a class="btn btn--${variant}" href="${url}" data-magnetic><span>${esc(label)}</span>${icon('arrow')}</a>`;

export const breadcrumbs = (ctx, trail) => `<nav class="crumbs wrap" aria-label="Breadcrumb"><ol>${map(trail, (t, i) => i === trail.length - 1 ? `<li aria-current="page">${esc(t.label)}</li>` : `<li><a href="${t.url}">${esc(t.label)}</a></li>`)}</ol></nav>`;

export const marquee = (ctx) => {
  const logos = ctx.clients.map((c) => {
    const m = ctx.images[c.logo];
    return m ? `<li><img src="${m.webp[0][0]}" width="${m.w}" height="${m.h}" alt="${esc(c.name || 'Client logo')}" loading="lazy" decoding="async"></li>` : '';
  });
  const half = Math.ceil(logos.length / 2);
  const row = (items, dir) => `<div class="marquee" data-dir="${dir}"><ul>${items.join('')}</ul><ul aria-hidden="true">${items.join('').replace(/alt="[^"]*"/g, 'alt=""')}</ul></div>`;
  return `<div class="logos" data-module="marquee">${row(logos.slice(0, half), 1)}${row(logos.slice(half), -1)}<button type="button" class="logos__pause" aria-pressed="false">Pause</button></div>`;
};

export const stats = (items) => `<dl class="stats" data-module="counters">${map(items, (s) => `<div class="stat" data-reveal><dt>${esc(s.label)}</dt><dd><span>${esc(s.prefix || '')}</span><span data-count="${s.value}">${s.value}</span><span>${esc(s.suffix || '')}</span></dd></div>`)}</dl>`;

export const results = (ctx, r) => `<section class="section results" aria-labelledby="results-title"><div class="wrap">
  <h2 class="eyebrow" id="results-title">${esc(r.title)}</h2>
  <ul class="results__list" data-module="counters">${map(r.items, (i) => {
    const post = i.case && ctx.posts.find((p) => p.slug === i.case);
    const client = i.case && ctx.work.find((w) => w.slug === i.case)?.client;
    return `<li data-reveal><p class="results__value">${i.placeholder ? chip(i.placeholder) : `<span data-count="${i.value}">${i.value}</span>${esc(i.suffix)}`}</p><p class="results__label">${esc(i.label)}</p>${post ? `<a href="${post.url}" class="results__src">${esc(client)} ${icon('arrow')}<span class="sr-only">${esc(ctx.pages.common.readCase)}</span></a>` : ''}</li>`;
  })}</ul></div></section>`;

export const workCard = (ctx, w, { wide = false, level = 3 } = {}) => {
  const post = ctx.posts.find((p) => p.slug === w.slug);
  const names = w.services.map((s) => ctx.services.find((x) => x.slug === s)?.name).filter(Boolean);
  return `<article class="work-card${wide ? ' work-card--wide' : ''}" data-services="${w.services.join(' ')}" data-flip-id="${w.slug}" data-reveal>
    <a href="${post.url}" data-cursor="Read">
      <div class="work-card__media">${post.image ? picture(ctx, post.image, { alt: '', sizes: '(min-width: 60em) 45vw, 92vw' }) : art(`Case image: ${w.client}`, { ratio: '16/10' })}</div>
      <p class="work-card__metric"><strong>${value(w.value)}</strong> <span>${esc(w.label)}</span></p>
      <h${level} class="work-card__title"><span class="work-card__client">${esc(w.client)}</span> ${esc(w.headline)}</h${level}>
      <p class="work-card__tags">${esc([w.sector, ...names].join(' · '))}</p>
    </a>
  </article>`;
};

export const postCard = (ctx, p, { level = 3 } = {}) => `<article class="post-card" data-cats="${p.categories.join(' ')}" data-flip-id="${p.slug}">
  <a href="${p.url}" data-cursor="Read">
    <div class="post-card__media">${p.image ? picture(ctx, p.image, { alt: '', sizes: '(min-width: 60em) 30vw, (min-width: 40em) 45vw, 92vw' }) : art(`Article image: ${p.slug}`, { ratio: '16/10' })}</div>
    <p class="post-card__meta"><time datetime="${p.date}">${new Date(p.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</time> · ${p.readingMinutes} ${esc(ctx.pages.blog.minutes)}</p>
    <h${level} class="post-card__title">${esc(p.title)}</h${level}>
  </a>
</article>`;

export const teamCard = (ctx, m, { level = 3, bio = false } = {}) => `<li class="team-card" data-reveal>
  <div class="team-card__photo">${picture(ctx, m.photo, { alt: m.alt, sizes: bio ? '(min-width: 60em) 28vw, 80vw' : '(min-width: 60em) 20vw, 45vw' })}</div>
  <h${level} class="team-card__name">${esc(m.name)}</h${level}><p class="team-card__role">${esc(m.role)}</p>
  ${bio && m.bio ? `<p class="team-card__bio">${esc(m.bio)}</p>` : ''}
  ${m.linkedin ? `<a class="link" href="${m.linkedin}" target="_blank" rel="noopener">LinkedIn ${icon('out')}<span class="sr-only">${esc(m.name)} (${esc(ctx.pages.common.newTab)})</span></a>` : ''}
</li>`;

export const faq = (ctx, items) => `<section class="section faq" aria-labelledby="faq-title"><div class="wrap faq__grid">
  <h2 class="h2" id="faq-title" data-split>${esc(ctx.pages.common.faqTitle)}</h2>
  <div class="faq__list" data-module="accordion">${map(items, (f) => `<details class="faq__item" name="faq"><summary><h3>${esc(f.q)}</h3>${icon('plus')}</summary><div class="faq__answer"><p>${esc(f.a)}</p></div></details>`)}</div>
</div></section>`;

export const testimonials = (ctx) => `<div class="voices" data-module="voices">
  <ul class="voices__track" tabindex="0" aria-label="${esc(ctx.pages.home.voices.title)}">${map(ctx.testimonials, (t) => `<li class="voice"><figure><blockquote><p>${esc(t.quote)}</p></blockquote><figcaption><strong>${esc(t.name)}</strong><span>${esc(t.role)}, ${esc(t.company)}</span></figcaption></figure></li>`)}</ul>
  <div class="voices__nav"><button type="button" data-prev>${icon('arrow')}<span class="sr-only">${esc(ctx.pages.common.previous)}</span></button><button type="button" data-next>${icon('arrow')}<span class="sr-only">${esc(ctx.pages.common.next)}</span></button></div>
</div>`;

export const cta = (ctx, { title, text, button: b }) => `<section class="cta" aria-labelledby="cta-title"><div class="cta__glow" aria-hidden="true"></div><div class="wrap">
  <h2 class="cta__title" id="cta-title" data-split>${esc(title)}</h2>
  <p class="cta__text" data-reveal>${esc(text)}</p>
  <div data-reveal>${button(b || { label: ctx.pages.home.cta.button.label, url: '/contact/' })}</div>
  <p class="cta__alt" data-reveal><a href="mailto:${ctx.site.email}">${ctx.site.email}</a> · <a href="${ctx.site.phoneHref}">${ctx.site.phone}</a></p>
</div></section>`;

/** Inner-page hero. The H1 is split at build time so it animates with CSS only. */
export const words = (text, start = 0) => text.split(' ').map((w, i) => `<span class="w"><span style="--i:${start + i}">${esc(w)}</span></span>`).join(' ');

export const pageHero = ({ eyebrow, h1, intro, extra = '' }) => `<header class="page-hero wrap">
  <p class="eyebrow">${esc(eyebrow)}</p>
  <h1 class="display rise">${words(h1)}</h1>
  ${intro ? `<p class="lead fade">${esc(intro)}</p>` : ''}${extra}
</header>`;
