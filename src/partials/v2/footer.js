// Closing band with the coffee-bean waterfall and a form, then the footer proper.
import { esc, map, icon } from '../../lib/html.js';
import { contactForm } from './forms.js';

/**
 * The orange closing band with the bean waterfall. By default it carries the contact form;
 * pass form: false for a single button (careers pages), or form: '<html>' for another form.
 * The contact page uses it as its hero (level 1).
 */
export function closer(ctx, cta, { form, level = 2, lead, id } = {}) {
  const { site } = ctx;
  const body = form === false
    ? `<div class="closer__actions"><a class="pill pill--lg" href="${cta.button.url}">${esc(cta.button.label)}</a></div>`
    : form || contactForm(ctx, { labelledby: 'closer-title' });
  return `<section class="closer${form === false ? ' closer--short' : ''}"${id ? ` id="${id}"` : ''} aria-labelledby="closer-title">
  <div class="closer__beans" data-module="beans" data-scene="cascade" aria-hidden="true"></div>
  <div class="wrap closer__copy">
    <h${level} class="closer__title" id="closer-title">${esc(cta.title)}</h${level}>
    ${lead || `<p class="closer__text">${esc(cta.text)}</p>`}
    ${body}
    <p class="closer__direct"><a href="mailto:${site.email}">${site.email}</a><a href="${site.phoneHref}">${site.phone}</a></p>
  </div>
</section>`;
}

export default function footer(ctx) {
  const { site, nav, services, pages } = ctx;
  return `<footer class="footer">
  <div class="wrap footer__grid">
    <div class="footer__news">
      <p class="footer__lead">${esc(site.newsletter.title)}</p>
      <form class="newsletter" data-module="forms" data-form="newsletter" action="mailto:${site.email}" method="post" enctype="text/plain">
        <label class="sr-only" for="nl-email">${esc(site.newsletter.label)}</label>
        <input id="nl-email" name="email" type="email" required autocomplete="email" placeholder="${esc(site.newsletter.label)}">
        <button class="pill pill--roast" type="submit">${esc(site.newsletter.button)}</button>
        <p class="form__notice" role="status" hidden>${esc(pages.contact.notice)} <a href="mailto:${site.email}">${site.email}</a></p>
      </form>
    </div>
    <nav class="footer__cols" aria-label="Footer">
      <div><h2 class="footer__h">${esc(nav.mega.title)}</h2><ul>${map(services, (s) => `<li><a href="/services/${s.slug}/" style="--c:${s.color}">${esc(s.name)}</a></li>`)}${map(site.linkOuts, (l) => `<li><a href="${l.url}" target="_blank" rel="noopener">${esc(l.name)} ${icon('out')}<span class="sr-only">(${esc(pages.common.newTab)})</span></a></li>`)}</ul></div>
      ${map(nav.footer, (c) => `<div><h2 class="footer__h">${esc(c.title)}</h2><ul>${map(c.links, (l) => `<li><a href="${l.url}">${esc(l.label)}</a></li>`)}</ul></div>`)}
    </nav>
  </div>
  <div class="wrap footer__offices">${map(site.offices, (o) => `<address><strong>${esc(o.label)}</strong>${esc(site.legalName)}, ${esc(o.street)}, ${esc(o.city)}, ${esc(o.region)} ${esc(o.postalCode)}<span>GST ${esc(o.gst)}</span></address>`)}
    <p class="footer__reach"><a href="mailto:${site.email}">${site.email}</a><a href="${site.phoneHref}">${site.phone}</a></p></div>
  <p class="footer__word" aria-hidden="true" translate="no">black<b>coffee</b></p>
  <div class="wrap footer__base">
    <p>© ${new Date().getFullYear()} ${esc(site.name)}. ${esc(pages.common.rights)}</p>
    <ul>${map(nav.legal, (l) => `<li><a href="${l.url}">${esc(l.label)}</a></li>`)}${map(site.social, (s) => `<li><a href="${s.url}" target="_blank" rel="noopener">${esc(s.name)}</a></li>`)}</ul>
  </div>
</footer>`;
}
