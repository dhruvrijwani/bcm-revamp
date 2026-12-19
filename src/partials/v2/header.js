// Site header: wordmark, main nav with the services panel, contact button, phone menu.
// Hooks (.header, .has-mega, .mega-toggle, #mega, .burger, #drawer) are driven by js/core/header.js.
import { esc, map, icon } from '../../lib/html.js';
import { wordmark, productMark } from './brand.js';
import { mark } from './tools.js';

export default function header(ctx, page) {
  const { nav, services, site, pages } = ctx;
  const current = (u) => (page.url === u ? ' aria-current="page"' : page.url.startsWith(u) && u !== '/' ? ' aria-current="true"' : '');
  const out = (l) => `<a class="mega__product mega__product--${l.theme}" href="${l.url}" target="_blank" rel="noopener">${productMark(l)}<span class="sr-only">${esc(l.name)} (${esc(pages.common.newTab)})</span>${icon('out')}</a>`;
  return `<a class="skip" href="#main">${esc(pages.common.skip)}</a>
<header class="header" data-module="header">
  <div class="header__bar wrap">
    <a href="/" class="header__logo" aria-label="${esc(site.name)}, ${esc(pages.common.home)}">${wordmark()}</a>
    <nav class="header__nav" aria-label="Main">
      <ul>${map(nav.primary, (i) => i.mega
        ? `<li class="has-mega"><a href="${i.url}"${current(i.url)}>${esc(i.label)}</a><button class="mega-toggle" type="button" aria-expanded="false" aria-controls="mega"><span class="sr-only">${esc(i.label)} ${esc(pages.common.menu)}</span>${icon('down')}</button></li>`
        : `<li><a href="${i.url}"${current(i.url)}>${esc(i.label)}</a></li>`)}</ul>
    </nav>
    <a class="pill header__cta" href="${nav.cta.url}">${esc(nav.cta.label)}</a>
    <button class="burger" type="button" aria-expanded="false" aria-controls="drawer"><span class="sr-only">${esc(pages.common.menu)}</span><i></i><i></i></button>
  </div>
  <div class="mega" id="mega" hidden><div class="mega__inner wrap">
    <ul class="swatches">${map(services, (s) => `<li style="--c:${s.color}"><a href="/services/${s.slug}/" class="swatch"${current(`/services/${s.slug}/`)}>
      <span class="swatch__more"><span class="swatch__desc">${esc(s.short)}</span><span class="swatch__tools" aria-hidden="true">${s.tools.slice(0, 4).map((t) => mark(t, 20)).join('')}</span></span>
      <span class="swatch__name">${esc(s.name)}</span>
    </a></li>`)}</ul>
    <div class="mega__foot"><a class="mega__all" href="/services/">${esc(nav.mega.all)}${icon('arrow')}</a><span class="mega__also">${esc(nav.mega.external)}</span>${map(site.linkOuts, out)}</div>
  </div></div>
  <div class="drawer" id="drawer" hidden>
    <nav aria-label="Mobile" class="drawer__inner wrap">
      <ul class="drawer__main">${map(nav.primary, (i) => `<li><a href="${i.url}"${current(i.url)}>${esc(i.label)}</a></li>`)}<li><a href="${nav.cta.url}"${current(nav.cta.url)}>${esc(nav.cta.label)}</a></li></ul>
      <ul class="drawer__services">${map(services, (s) => `<li><a href="/services/${s.slug}/" style="--c:${s.color}">${esc(s.name)}${icon('arrow')}</a></li>`)}</ul>
      <ul class="drawer__out">${map(site.linkOuts, (l) => `<li><a href="${l.url}" target="_blank" rel="noopener">${esc(l.name)} ${icon('out')}<span class="sr-only">(${esc(pages.common.newTab)})</span></a></li>`)}</ul>
      <p class="drawer__contact"><a href="mailto:${site.email}">${site.email}</a><br><a href="${site.phoneHref}">${site.phone}</a></p>
    </nav>
  </div>
</header>
<noscript><style>.mega-toggle,.burger,.marquee__pause,.quotes__nav{display:none}.header{position:relative}.header__nav,.header__cta{display:flex}main{padding-top:0}@media(max-width:61.99em){.header__bar{flex-wrap:wrap;height:auto;gap:.5rem 1rem;padding-block:.75rem}.header__nav{order:3;width:100%}.header__nav ul{flex-wrap:wrap;gap:0 1.25rem}.header__nav a{padding-inline:0}}</style></noscript>`;
}
