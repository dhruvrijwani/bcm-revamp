import { esc, map, icon } from '../lib/html.js';
import logo from './logo.js';
import linkCard from './link-card.js';
import glyph from './glyph.js';

export default function header(ctx, page) {
  const { nav, services, site, pages } = ctx;
  const current = (u) => (page.url === u ? ' aria-current="page"' : page.url.startsWith(u) && u !== '/' ? ' aria-current="true"' : '');
  const mega = `<div class="mega" id="mega" hidden><div class="mega__inner wrap">
    <ul class="mega__services">${map(services, (s) => `<li><a href="/services/${s.slug}/" class="mega__item"${current(`/services/${s.slug}/`)}>${glyph(s.slug)}<span><span class="mega__name">${esc(s.name)}</span><span class="mega__desc">${esc(s.short)}</span></span></a></li>`)}
      <li class="mega__all"><a href="/services/" class="link">${esc(nav.mega.all)} ${icon('arrow')}</a></li></ul>
    <div class="mega__external"><p class="eyebrow">${esc(nav.mega.external)}</p>${map(site.linkOuts, (l) => linkCard(ctx, l, 'compact'))}</div>
  </div></div>`;
  return `<a class="skip" href="#main">${esc(pages.common.skip)}</a>
<header class="header" data-module="header">
  <div class="header__bar wrap">
    <a href="/" class="header__logo" aria-label="${esc(site.name)}, ${esc(pages.common.home)}">${logo()}</a>
    <nav class="header__nav" aria-label="Main">
      <ul>${map(nav.primary, (i) => i.mega
        ? `<li class="has-mega"><a href="${i.url}"${current(i.url)}>${esc(i.label)}</a><button class="mega-toggle" type="button" aria-expanded="false" aria-controls="mega"><span class="sr-only">${esc(i.label)} ${esc(pages.common.menu)}</span>${icon('down')}</button></li>`
        : `<li><a href="${i.url}"${current(i.url)}>${esc(i.label)}</a></li>`)}</ul>
    </nav>
    <a class="btn btn--solid header__cta" href="${nav.cta.url}" data-magnetic><span>${esc(nav.cta.label)}</span>${icon('arrow')}</a>
    <button class="burger" type="button" aria-expanded="false" aria-controls="drawer"><span class="sr-only">${esc(pages.common.menu)}</span><i></i><i></i></button>
  </div>
  ${mega}
  <div class="drawer" id="drawer" hidden>
    <nav aria-label="Mobile" class="drawer__inner">
      <ul class="drawer__main">${map(nav.primary, (i) => `<li><a href="${i.url}"${current(i.url)}>${esc(i.label)}</a></li>`)}<li><a href="${nav.cta.url}"${current(nav.cta.url)}>${esc(nav.cta.label)}</a></li></ul>
      <p class="eyebrow">${esc(nav.mega.title)}</p>
      <ul class="drawer__services">${map(services, (s) => `<li><a href="/services/${s.slug}/">${esc(s.name)}</a></li>`)}${map(site.linkOuts, (l) => `<li><a href="${l.url}" target="_blank" rel="noopener">${esc(l.name)} ${icon('out')}<span class="sr-only">(${esc(pages.common.newTab)})</span></a></li>`)}</ul>
      <p class="drawer__contact"><a href="mailto:${site.email}">${site.email}</a><br><a href="${site.phoneHref}">${site.phone}</a></p>
    </nav>
  </div>
</header>
<noscript><style>.has-mega .mega-toggle,.burger,.logos__pause,.reel__sound,[data-prev],[data-next],.filters{display:none}.header{position:relative}.header::before{opacity:1}.header__nav{display:block}.header__cta{display:inline-flex}main{padding-top:0}@media(max-width:61.99em){.header__bar{flex-wrap:wrap;height:auto;gap:.5rem 1rem;padding-block:.75rem}.header__nav{order:3;width:100%;margin:0}.header__nav ul{flex-wrap:wrap;gap:0}.header__nav a{padding-inline:0;margin-right:1.25rem}}</style></noscript>`;
}
