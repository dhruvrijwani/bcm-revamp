// Contact, careers and open roles (design v2). Same content as the live pages.
import { esc, map } from '../lib/html.js';
import { phead, points, out } from '../partials/v2/blocks.js';
import { closer } from '../partials/v2/footer.js';
import { contactForm, applyForm } from '../partials/v2/forms.js';
import * as S from '../lib/schema.js';

const trailFor = (ctx, label, url) => [{ label: ctx.pages.common.home, url: '/' }, { label, url }];

export function contact(ctx) {
  const p = ctx.pages.contact, s = ctx.site;
  const trail = trailFor(ctx, p.eyebrow, '/contact/');
  // The orange band with the bean waterfall is the page itself here: title, intro, form.
  const top = closer(ctx, { title: p.h1 }, {
    level: 1,
    lead: `<p class="closer__text">${esc(p.intro)}</p>`,
    form: contactForm(ctx, { prefix: 'ct', labelledby: 'closer-title' }),
  }).replace('class="closer"', 'class="closer closer--page"');
  const offices = `<section class="offices" aria-labelledby="offices-title"><div class="wrap offices__grid">
  <h2 class="h-l" id="offices-title">${esc(p.officesTitle)}</h2>
  <p class="offices__reach"><a href="mailto:${s.email}">${s.email}</a><a href="${s.phoneHref}">${s.phone}</a></p>
  <ul class="offices__list">${map(s.offices, (o) => `<li><address><strong>${esc(o.label)}</strong><span>${esc(s.legalName)}</span><span>${esc(o.street)}</span><span>${esc(o.city)}, ${esc(o.region)} ${esc(o.postalCode)}</span></address>
    <a class="textlink" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(`${s.name} ${o.street} ${o.city}`)}" target="_blank" rel="noopener">${esc(p.map)}${out(ctx)}</a></li>`)}</ul>
</div></section>`;
  return {
    url: '/contact/', title: p.seo.title, description: p.seo.description, v2: true, css: ['inner'], cls: 'contact',
    body: top + offices,
    schema: [S.breadcrumb(ctx, trail), S.organization(ctx)],
  };
}

export function careers(ctx) {
  const p = ctx.pages.careers;
  const trail = trailFor(ctx, p.eyebrow, '/careers/');
  const [operate, inside, thrive, misfit, get] = p.sections;
  const list = (s) => `<ul>${map(s.items, (x) => `<li><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></li>`)}</ul>`;
  const body = phead({ title: p.h1, extra: `<a class="pill pill--lg" href="${p.button.url}">${esc(p.button.label)}</a>`, cls: 'phead--careers' })
    + `<section class="operate" aria-labelledby="op-title"><div class="wrap">
  <h2 class="h-l" id="op-title">${esc(operate.title)}</h2>
  <div class="operate__list">${list(operate)}</div>
</div></section>`
    + points({ id: 'inside-title', title: inside.title, items: inside.items })
    + `<section class="fit" aria-label="${esc(thrive.title)}, ${esc(misfit.title)}"><div class="wrap fit__grid">
  <div class="fit__col fit__col--yes"><h2 class="fit__title">${esc(thrive.title)}</h2>${list(thrive)}</div>
  <div class="fit__col fit__col--no"><h2 class="fit__title">${esc(misfit.title)}</h2>${list(misfit)}</div>
</div></section>`
    + `<section class="gets" aria-labelledby="get-title"><div class="wrap">
  <h2 class="h-l" id="get-title">${esc(get.title)}</h2>
  <ul class="gets__list">${map(get.items, (x) => `<li><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></li>`)}</ul>
</div></section>`
    + closer(ctx, p.cta, { form: false });
  return {
    url: '/careers/', title: p.seo.title, description: p.seo.description, v2: true, css: ['inner'], cls: 'careers', body,
    schema: [S.breadcrumb(ctx, trail), S.organization(ctx)],
  };
}

export function jobs(ctx) {
  const p = ctx.pages.jobs;
  const open = ctx.jobs.filter((j) => j.active);
  const trail = trailFor(ctx, p.eyebrow, '/brew-with-us/');
  const roles = `<section class="roles" aria-label="${esc(p.eyebrow)}"><div class="wrap"><ul class="roles__list">${map(open, (j) => `<li class="role">
  <div class="role__main"><h2 class="role__title">${esc(j.title)}</h2><p class="role__tags">${[j.type, j.location, j.level].map((x) => `<span>${esc(x)}</span>`).join('')}</p></div>
  <div class="role__need"><h3>${esc(p.bring)}</h3><ul>${map(j.requirements, (r) => `<li>${esc(r)}</li>`)}</ul><p class="role__ctc">${esc(j.ctc)}</p></div>
  <a class="pill pill--lg" href="#apply" data-role="${esc(j.title)}">${esc(p.apply)}<span class="sr-only">: ${esc(j.title)}</span></a>
</li>`)}</ul></div></section>`;
  const apply = closer(ctx, { title: p.formTitle, text: p.intro }, { form: applyForm(ctx, open.map((j) => j.title)), id: 'apply' });
  return {
    url: '/brew-with-us/', title: p.seo.title, description: p.seo.description, v2: true, css: ['inner'], cls: 'jobs',
    body: phead({ title: p.h1, intro: p.intro }) + roles + apply,
    schema: [S.breadcrumb(ctx, trail), S.organization(ctx)],
  };
}
