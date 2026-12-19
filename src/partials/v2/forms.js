// Form fields for v2. One contact form, used by the Contact page and by the closing band on
// other pages, plus the job application. Ids take a prefix so two forms can share a page.
import { esc, map } from '../../lib/html.js';

const field = (id, label, type = 'text', attrs = '', wide = false) =>
  `<p class="field${wide ? ' field--wide' : ''}"><label for="${id}">${esc(label)}</label><input id="${id}" name="${id.replace(/^\w+-/, '')}" type="${type}" ${attrs}></p>`;
const select = (id, label, choose, options, attrs = '') =>
  `<p class="field"><label for="${id}">${esc(label)}</label><select id="${id}" name="${id.replace(/^\w+-/, '')}" ${attrs}><option value="">${esc(choose)}</option>${map(options, (o) => `<option>${esc(o)}</option>`)}</select></p>`;
const area = (id, label, attrs = '') =>
  `<p class="field field--wide"><label for="${id}">${esc(label)}</label><textarea id="${id}" name="${id.replace(/^\w+-/, '')}" rows="4" ${attrs}></textarea></p>`;
const consent = (ctx, id) => {
  const f = ctx.pages.contact.form;
  return `<p class="check field--wide"><input id="${id}" name="consent" type="checkbox" required><label for="${id}">${esc(f.consent)} <a href="/terms-and-conditions/">${esc(f.terms)}</a> ${esc(f.and)} <a href="/privacy-policy/">${esc(f.privacy)}</a></label></p>`;
};
const notice = (ctx, text) => `<p class="form__notice" role="status" hidden>${esc(text)} <a href="mailto:${ctx.site.email}">${ctx.site.email}</a></p>`;

export function contactForm(ctx, { prefix = 'cf', labelledby = '', website = false } = {}) {
  const f = ctx.pages.contact.form, x = (n) => `${prefix}-${n}`;
  return `<form class="form" data-module="forms" action="mailto:${ctx.site.email}" method="post" enctype="text/plain"${labelledby ? ` aria-labelledby="${labelledby}"` : ''}>
  <div class="form__grid">
    ${field(x('name'), f.name, 'text', 'required autocomplete="name"')}${field(x('email'), f.email, 'email', 'required autocomplete="email"')}
    ${field(x('company'), f.company, 'text', 'autocomplete="organization"')}${field(x('phone'), f.phone, 'tel', 'required autocomplete="tel"')}
    ${select(x('help'), f.help, f.choose, f.helpOptions, 'required')}${select(x('status'), f.status, f.choose, f.statusOptions)}
    ${website ? field(x('website'), f.website, 'url', 'autocomplete="url" placeholder="https://"', true) : ''}
    ${area(x('notes'), f.notes)}
    ${consent(ctx, x('consent'))}
  </div>
  <button class="pill pill--lg" type="submit">${esc(f.submit)}</button>
  ${notice(ctx, ctx.pages.contact.notice)}
</form>`;
}

export function applyForm(ctx, roles) {
  const p = ctx.pages.jobs, f = p.form, x = (n) => `ap-${n}`;
  return `<form class="form" data-module="forms" action="mailto:${ctx.site.email}" method="post" enctype="text/plain" aria-labelledby="closer-title">
  <div class="form__grid">
    ${field(x('name'), f.name, 'text', 'required autocomplete="name"')}${field(x('email'), f.email, 'email', 'required autocomplete="email"')}
    ${field(x('phone'), f.phone, 'tel', 'required autocomplete="tel"')}${field(x('location'), f.location, 'text', 'required autocomplete="address-level2"')}
    ${field(x('linkedin'), f.linkedin, 'url')}${select(x('role'), f.role, f.choose, roles, 'required data-role-select')}
    ${select(x('experience'), f.experience, f.choose, f.experienceOptions, 'required')}${field(x('portfolio'), f.portfolio, 'url')}
    ${area(x('about'), f.about, 'required')}
    ${field(x('resume'), f.resume, 'file', 'accept=".pdf,.doc,.docx" required', true)}
    ${consent(ctx, x('consent'))}
  </div>
  <button class="pill pill--lg" type="submit">${esc(f.submit)}</button>
  ${notice(ctx, p.notice)}
</form>`;
}
