// Renders every page from /data + /src/partials into .pages/ (the Vite root).
import fs from 'node:fs';
import path from 'node:path';
import head from '../src/partials/head.js';
import header from '../src/partials/header.js';
import footer from '../src/partials/footer.js';
import header2 from '../src/partials/v2/header.js';
import footer2 from '../src/partials/v2/footer.js';
import home from '../src/pages/home.js';
import websitePage from '../src/pages/website.js';
import performancePage from '../src/pages/performance.js';
import socialPage from '../src/pages/social.js';
import seoPage from '../src/pages/seo.js';
import contentPage from '../src/pages/content.js';
import retentionPage from '../src/pages/retention.js';
import affiliatePage from '../src/pages/affiliate.js';
import services from '../src/pages/services.js';
import about from '../src/pages/about.js';
import team from '../src/pages/team.js';
import { blogIndex, archive, post } from '../src/pages/blog.js';
import { contact, careers, jobs } from '../src/pages/forms.js';
import { legal, notFound, styleguide } from '../src/pages/misc.js';

const json = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const data = (n) => json(`data/${n}.json`);
const ctx = Object.fromEntries(['site', 'nav', 'services', 'faqs', 'work', 'testimonials', 'jobs', 'pages', 'posts', 'categories', 'legal', 'team', 'clients', 'projects'].map((n) => [n, data(n)]));
ctx.images = json('data/images.json');
// Service colours are written as tokens, so a palette (src/css/v2/palettes.css) can restate them. The hex stays as the fallback.
for (const s of ctx.services) { s.hex = s.color; s.color = `var(--svc-${s.slug}, ${s.hex})`; }

// Each service has its own layout.
const SERVICE_PAGES = {
  'performance-marketing': performancePage,
  'social-media-management': socialPage,
  'seo-aeo-geo': seoPage,
  'website-development-maintenance': websitePage,
  'content-creative': contentPage,
  'retention-lifecycle': retentionPage,
  'affiliate-marketing': affiliatePage,
};

const authors = [['kirtanblackcoffee-media', 'Posts by Kirtan Mankad'], ['black_coffee', 'Posts by Blackcoffee Media']];
const pages = [
  home(ctx), services(ctx), ...ctx.services.map((s) => SERVICE_PAGES[s.slug](ctx, s)), about(ctx), team(ctx),
  blogIndex(ctx), ...ctx.posts.map((p) => post(ctx, p)),
  ...ctx.categories.map((c) => archive(ctx, { url: c.url, title: c.name, posts: ctx.posts.filter((p) => p.categories.includes(c.slug)) })),
  ...authors.map(([slug, title]) => archive(ctx, { url: `/author/${slug}/`, title, posts: ctx.posts })),
  contact(ctx), careers(ctx), jobs(ctx), ...ctx.legal.map((d) => legal(ctx, d)), notFound(ctx), styleguide(ctx),
];

// Start clean, so a page that no longer exists is not left behind in the build.
fs.rmSync('.pages', { recursive: true, force: true });
fs.mkdirSync('.pages', { recursive: true });
for (const page of pages) {
  const file = path.join('.pages', page.url.endsWith('.html') ? page.url : page.url + 'index.html');
  const html = `${head(ctx, page)}
<body class="page-${page.cls.replace(/ /g, ' page-')}">
${(page.v2 ? header2 : header)(ctx, page)}
<main id="main" tabindex="-1">${page.body}</main>
${(page.v2 ? footer2 : footer)(ctx)}
<script type="module" src="/src/js/main.js"></script>
</body>
</html>`;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}

const indexable = pages.filter((p) => !p.noindex && !p.url.startsWith('/author/'));
fs.mkdirSync('public', { recursive: true });
fs.writeFileSync('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexable.map((p) => `<url><loc>${ctx.site.origin}${p.url}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${ctx.site.origin}/sitemap.xml\n`);
fs.mkdirSync('.cache', { recursive: true });
fs.writeFileSync('.cache/urls.json', JSON.stringify(pages.map((p) => p.url)));
console.log('rendered', pages.length, 'pages');
