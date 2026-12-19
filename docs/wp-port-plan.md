# WordPress port plan: custom hybrid theme `bcm`

No Blenco, no Elementor. Showpiece pages are PHP templates, blog and legal text stay in Gutenberg, everything repeatable is a custom post type. Field groups are listed in `data-model.md`.

## Theme layout
```
bcm/
  style.css, theme.json, functions.php
  inc/        cpt.php, fields.php (ACF JSON), enqueue.php, schema.php, redirects.php
  templates   front-page.php, page-services.php, single-bcm_service.php, page-work.php,
              page-about.php, page-team.php, page-contact.php, page-careers.php,
              page-jobs.php, home.php, category.php, author.php, single.php, page.php, 404.php
  template-parts/
  assets/     built by Vite (manifest.json), fonts, posters
```

## Partials to template parts
| Prototype | Theme file | Data source |
|---|---|---|
| `partials/head.js` | `header.php` (head) | titles and canonicals from the SEO plugin |
| `partials/header.js` | `template-parts/header.php` | nav menu, `bcm_service`, options |
| `partials/footer.js` | `footer.php` | menus, options |
| `partials/logo.js` | `template-parts/logo.php` | site option |
| `partials/glyph.js` | `template-parts/glyph.php` | service slug |
| `partials/link-card.js` | `template-parts/link-card.php` | options `linkOuts` |
| `partials/blocks.js` | one file each in `template-parts/blocks/`: stats, logo marquee, work card, post card, testimonials, FAQ, CTA, breadcrumbs, placeholder | CPTs and fields |
| `partials/showcase/performance.js` | `template-parts/showcase/performance.php` | service `showcase` |
| `…/social.js`, `seo.js`, `website.js`, `ai.js`, `affiliate.js` | `template-parts/showcase/<type>.php` | service `showcase` |
| `pages/home.js` | `front-page.php` | page fields, services, cases, testimonials, clients, posts |
| `pages/service.js` | `single-bcm_service.php` | the service |
| `pages/services.js` | `page-services.php` | services, link-outs |
| `pages/work.js` | `page-work.php` | `bcm_case` |
| `pages/about.js` | `page-about.php` | page fields, leadership, clients |
| `pages/team.js` | `page-team.php` | `bcm_person` |
| `pages/blog.js` | `home.php`, `category.php`, `author.php`, `single.php` | core posts |
| `pages/forms.js` | `page-contact.php`, `page-careers.php`, `page-jobs.php` | page fields, `bcm_job` |
| `pages/misc.js` | `page.php`, `404.php` | core pages (styleguide not ported) |

`src/lib/html.js` helpers become `esc_html()`, `esc_url()` and `get_template_part()`. `src/lib/schema.js` becomes `inc/schema.php`.

## Post types and URLs
| CPT | Rewrite | Archive | Note |
|---|---|---|---|
| `bcm_service` | `services/%slug%` | no | `/services/` stays a page |
| `bcm_case` | none, not public | no | cards link to the case-study post |
| `bcm_client`, `bcm_person`, `bcm_testimonial`, `bcm_job` | not public | no | edited in admin only |

Keep post permalinks as `/%postname%/` and the blog page at `/blogs/`.

## Assets per template
`main.css` and `main.js` load everywhere. Section scripts load themselves when their `data-module` element is near, so PHP only has to print the attribute. CSS is enqueued per template.

| Template | Extra CSS | Modules on the page |
|---|---|---|
| `front-page` | `pages/home` | header, crema, marquee, scrub, counters, index, reel, voices, forms |
| `page-services` | `pages/service`, `pages/inner` | header, art, forms |
| service: performance | `pages/service`, `sections/performance` | header, art, steps, counters, sequence, wall, accordion, forms |
| service: social | `pages/service`, `sections/social` | header, art, steps, counters, reels, accordion, forms |
| service: SEO | `pages/service`, `sections/seo` | header, art, steps, counters, query, accordion, forms |
| service: website | `pages/service`, `sections/website` | header, art, steps, counters, browsers, accordion, forms |
| service: AI creatives | `pages/service`, `sections/ai` | header, art, steps, counters, compare, accordion, forms |
| service: affiliate | `pages/service`, `sections/affiliate` | header, art, steps, counters, accordion, forms |
| `page-work`, blog index | `pages/inner` | header, filter, forms |
| `page-about` | `pages/inner` | header, counters, marquee, forms |
| team, contact, careers, jobs, single, archives, page, 404 | `pages/inner` | header, forms |

`accordion` has no script: FAQs are native `<details>`.

## Order of work
1. Scaffold the theme, enqueue from the Vite manifest, inline the per-template CSS.
2. Register post types and ACF field groups; commit the field JSON.
3. Write a one-off importer from `data/*.json` for services, cases, clients, people, testimonials and jobs.
4. Port header, footer and blocks, then templates in this order: single post, service, home, the rest.
5. Forms: pick a handler (with spam protection, file upload for CVs, consent text, CRM or email delivery) and track submissions.
6. Newsletter: connect the signup to the list tool.
7. SEO plugin for titles, canonicals and sitemap; check the JSON-LD is not duplicated.
8. Staging crawl against `redirect-map.md`, then compare Search Console coverage before and after launch.

## Before launch
- Remove `/styleguide/`.
- Add analytics and ad pixels with consent, and measure lead submissions from day one.
- Serve with caching and compression; re-run Lighthouse on the real host.
