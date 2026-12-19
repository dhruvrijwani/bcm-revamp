import { esc, map, art, chip } from '../lib/html.js';
import * as B from '../partials/blocks.js';
import linkCard from '../partials/link-card.js';
import glyph from '../partials/glyph.js';
import * as S from '../lib/schema.js';
import { phead, fmtDate } from '../partials/v2/blocks.js';

// Legal pages and 404 use design v2; the styleguide documents the old components.
export function legal(ctx, doc) {
  const trail = [{ label: ctx.pages.common.home, url: '/' }, { label: doc.title, url: doc.url }];
  const body = `${phead({ title: doc.title, extra: `<p class="phead__intro">${esc(ctx.pages.blog.updated)} <time datetime="${doc.modified}">${fmtDate(doc.modified, 'long')}</time></p>` })}
<div class="wrap"><div class="prose prose--legal">${doc.body}</div></div>`;
  return {
    url: doc.url, title: `${doc.title} | ${ctx.site.name}`, description: `${doc.title} of ${ctx.site.name}.`, body, cls: 'legal', v2: true, css: ['blog'],
    schema: [S.breadcrumb(ctx, trail)],
  };
}

export function notFound(ctx) {
  const p = ctx.pages.notFound;
  const body = phead({ title: p.h1, intro: p.text, extra: `<a class="pill pill--lg" href="${p.button.url}">${esc(p.button.label)}</a>`, cls: 'phead--404' });
  return { url: '/404.html', title: p.seo.title, description: p.seo.description, body, cls: 'notfound', v2: true, css: ['inner'], noindex: true };
}

export function styleguide(ctx) {
  const swatches = ['bg', 'surface', 'raised', 'ink', 'muted', 'accent', 'paper', 'paper-ink'];
  const block = (title, html) => `<section class="section section--tight"><div class="wrap"><h2 class="eyebrow">${title}</h2>${html}</div></section>`;
  const body = `<header class="page-hero wrap"><p class="eyebrow">Internal</p><h1 class="display">Styleguide</h1></header>
${block('Colour', `<ul class="swatches">${map(swatches, (s) => `<li style="--sw:var(--c-${s})"><span></span>--c-${s}</li>`)}</ul>`)}
${block('Type', '<p class="display">Display <em>accent</em></p><p class="h2">Heading two</p><p class="h3">Heading three</p><p class="lead">Lead paragraph sets up the page in two or three lines.</p><p>Body copy in Hanken Grotesk.</p><p class="eyebrow">Eyebrow label</p>')}
${block('Buttons and links', `<p class="sg-row">${B.button({ label: 'Solid button', url: '#main' })} ${B.button({ label: 'Ghost button', url: '#main' }, 'ghost')} <a class="link" href="#main">Text link</a> ${chip('example')}</p>`)}
${block('Glyphs', `<p class="sg-row">${map(ctx.services, (s) => glyph(s.slug))}</p>`)}
${block('Link-out cards', `<div class="link-grid">${map(ctx.site.linkOuts, (l) => linkCard(ctx, l))}</div>`)}
${block('Stats', B.stats(ctx.pages.home.stats))}
${block('Work card', `<div class="work-grid">${B.workCard(ctx, ctx.work[0])}${B.workCard(ctx, ctx.work[10])}</div>`)}
${block('Post card', `<div class="post-grid">${B.postCard(ctx, ctx.posts[0])}</div>`)}
${block('Placeholder artwork', `<div class="sg-art">${art('Sample artwork', { ratio: '4/5' })}${art('Second sample', { ratio: '1/1' })}</div>`)}
${B.faq(ctx, ctx.faqs['performance-marketing'].slice(0, 2))}
${B.testimonials(ctx)}
${B.cta(ctx, ctx.pages.home.cta)}`;
  return { url: '/styleguide/', title: `Styleguide | ${ctx.site.name}`, description: 'Component reference.', body, cls: 'styleguide', css: ['pages/home', 'pages/service', 'pages/inner'], noindex: true };
}
