import { esc, map, icon } from '../lib/html.js';

export default function footer(ctx) {
  const { site, nav, services, pages } = ctx;
  return `<footer class="footer">
  <div class="wrap footer__top">
    <div class="footer__news">
      <p class="h3">${esc(site.newsletter.title)}</p>
      <form class="newsletter" data-module="forms" data-form="newsletter" action="mailto:${site.email}" method="post" enctype="text/plain">
        <label class="sr-only" for="nl-email">${esc(site.newsletter.label)}</label>
        <input id="nl-email" name="email" type="email" required autocomplete="email" placeholder="${esc(site.newsletter.label)}">
        <button class="btn btn--solid" type="submit"><span>${esc(site.newsletter.button)}</span></button>
        <p class="form__notice" role="status" hidden>${esc(pages.contact.notice)} <a href="mailto:${site.email}">${site.email}</a></p>
      </form>
    </div>
    <nav class="footer__cols" aria-label="Footer">
      <div><p class="eyebrow">${esc(nav.mega.title)}</p><ul>${map(services, (s) => `<li><a href="/services/${s.slug}/">${esc(s.name)}</a></li>`)}${map(site.linkOuts, (l) => `<li><a href="${l.url}" target="_blank" rel="noopener">${esc(l.name)} ${icon('out')}<span class="sr-only">(${esc(pages.common.newTab)})</span></a></li>`)}</ul></div>
      ${map(nav.footer, (c) => `<div><p class="eyebrow">${esc(c.title)}</p><ul>${map(c.links, (l) => `<li><a href="${l.url}">${esc(l.label)}</a></li>`)}</ul></div>`)}
    </nav>
  </div>
  <div class="wrap footer__offices">${map(site.offices, (o) => `<address><strong>${esc(o.label)}</strong><br>${esc(site.legalName)}, ${esc(o.street)}, ${esc(o.city)}, ${esc(o.region)} ${esc(o.postalCode)}<br><span>GST: ${esc(o.gst)}</span></address>`)}
    <p><a class="footer__big" href="mailto:${site.email}">${site.email}</a><br><a href="${site.phoneHref}">${site.phone}</a></p></div>
  <p class="footer__word" aria-hidden="true">black<span>coffee</span></p>
  <div class="wrap footer__base">
    <p>© ${new Date().getFullYear()} ${esc(site.name)}. ${esc(pages.common.rights)}</p>
    <ul>${map(nav.legal, (l) => `<li><a href="${l.url}">${esc(l.label)}</a></li>`)}${map(site.social, (s) => `<li><a href="${s.url}" target="_blank" rel="noopener">${esc(s.name)}</a></li>`)}</ul>
  </div>
</footer>`;
}
