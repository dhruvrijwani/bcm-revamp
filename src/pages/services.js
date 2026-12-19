// Services index (design v2): the seven services as one colour index, the two products,
// the accountability pledge, every client logo, then the contact form.
import { esc, map, icon } from '../lib/html.js';
import { mark } from '../partials/v2/tools.js';
import { productMark } from '../partials/v2/brand.js';
import { phead, clients } from '../partials/v2/blocks.js';
import { closer } from '../partials/v2/footer.js';
import * as S from '../lib/schema.js';

export default function services(ctx) {
  const p = ctx.pages.services, c = ctx.pages.common;
  const trail = [{ label: c.home, url: '/' }, { label: ctx.nav.mega.title, url: '/services/' }];

  const row = (s) => `<li class="index__row" style="--c:${s.color}">
    <a href="/services/${s.slug}/">
      <span class="index__name">${esc(s.name)}</span>
      <span class="index__short">${esc(s.short)}</span>
      <span class="index__caps">${map(s.capabilities, (x) => `<span>${esc(x.title)}</span>`)}</span>
      <span class="index__tools" aria-hidden="true">${s.tools.slice(0, 4).map((t) => mark(t, 22)).join('')}</span>
      <span class="index__go" aria-hidden="true">${icon('arrow')}</span>
    </a>
  </li>`;
  const index = `<section class="index" aria-label="${esc(ctx.nav.mega.title)}"><div class="wrap">
  <ul class="index__list">${map(ctx.services, row)}</ul>
</div></section>`;

  const product = (l) => `<li class="hubprod hubprod--${l.theme}"><a href="${l.url}" target="_blank" rel="noopener">
    ${productMark(l)}<span>${esc(l.short)}</span><span class="hubprod__go">${esc(l.cta)}${icon('out')}<span class="sr-only">(${esc(c.newTab)})</span></span>
  </a></li>`;
  const products = `<section class="hubprods" aria-labelledby="also-title"><div class="wrap">
  <h2 class="h-l" id="also-title">${esc(ctx.nav.mega.external)}</h2>
  <ul class="hubprods__grid">${map([...ctx.site.linkOuts].reverse(), product)}</ul>
</div></section>`;

  const pl = p.pledge;
  const pledge = `<section class="pledge" aria-labelledby="pledge-title"><div class="wrap pledge__grid">
  <div><h2 class="h-l" id="pledge-title">${esc(pl.title)}</h2><p>${esc(pl.text)}</p></div>
  <ul class="pledge__stats">${map(pl.stats, (x) => `<li><b>${esc(x.value)}</b><span>${esc(x.label)}</span></li>`)}</ul>
</div></section>`;

  return {
    url: '/services/', title: p.seo.title, description: p.seo.description, v2: true, css: ['service', 'hub'], cls: 'hub',
    body: phead({ title: p.h1, intro: p.intro }) + index + products + pledge + clients(ctx) + closer(ctx, p.cta),
    schema: [S.breadcrumb(ctx, trail), S.organization(ctx)],
  };
}
