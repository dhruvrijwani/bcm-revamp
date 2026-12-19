// One-off importer: turns the reference snapshot into /data/*.json.
// Run again only if reference/ is refreshed.
import fs from 'node:fs';
import * as cheerio from 'cheerio';

const read = (f) => fs.readFileSync(f, 'utf8').replace(/\r/g, '');
const json = (f) => JSON.parse(read(f));
const write = (f, v) => fs.writeFileSync(f, JSON.stringify(v, null, 2) + '\n');
const UA = { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; site-migration-snapshot)' } };
const api = async (p) => (await fetch('https://blackcoffee.media/wp-json/wp/v2/' + p, UA)).json();
fs.mkdirSync('data', { recursive: true });

const UPLOADS = 'reference/media/uploads/';
const missing = new Set();
/** Map a live upload URL to a path relative to reference/media/uploads. */
export function mediaRef(url = '') {
  const m = url.match(/wp-content\/uploads\/([^?#"]+)/);
  if (!m) return null;
  let rel = decodeURIComponent(m[1]);
  const tries = [rel, rel.replace(/-\d+x\d+(?=\.\w+$)/, ''), rel.replace(/\.(png|jpe?g)\.(avif|webp)$/i, '.$1')];
  const hit = tries.find((t) => fs.existsSync(UPLOADS + t));
  if (!hit) missing.add(rel);
  return hit || null;
}

// Old in-content links that already fail on the live site (see docs/redirect-map.md).
const MOVED = { '/about': '/about-us/', '/about/': '/about-us/', '/blog/': '/blogs/' };

const KEEP = new Set(['p', 'h2', 'h3', 'h4', 'ul', 'ol', 'li', 'a', 'img', 'figure', 'figcaption', 'table', 'thead', 'tbody', 'tr', 'th', 'td', 'blockquote', 'strong', 'em', 'b', 'i', 'br', 'hr']);

function clean(html, title = '') {
  const $ = cheerio.load(html, null, false);
  $('script,style,noscript,form,svg,button,input,select,textarea,link,meta,.elementor-screen-only,#ez-toc-container,.ez-toc-container').remove();
  $('h1').each((_, el) => { el.tagName = 'h2'; });
  // Unwrap every non-semantic element, deepest first.
  $($('*').get().reverse()).each((_, el) => {
    if (!KEEP.has(el.tagName)) $(el).replaceWith($(el).contents());
  });
  $('*').each((_, el) => {
    const a = el.attribs || {};
    const next = {};
    if (el.tagName === 'a' && a.href) {
      let href = a.href.trim().replace(/^https?:\/\/(www\.)?blackcoffee\.media(?=\/|$)/i, '');
      if (!href) href = '/';
      href = MOVED[href] || href;
      next.href = href;
      if (/^https?:/.test(href)) next.rel = 'noopener';
    }
    if (el.tagName === 'img') {
      const ref = mediaRef(a['data-src'] || a['data-lazy-src'] || a.src || '');
      if (!ref) { $(el).remove(); return; }
      next['data-media'] = ref;
      next.alt = a.alt || title;
    }
    if (a.colspan) next.colspan = a.colspan;
    el.attribs = next;
  });
  // Heading levels: start at h2 and never skip.
  let prev = 1;
  const levels = $('h2,h3,h4').get().map((el) => Number(el.tagName[1]));
  const shift = levels.length ? Math.min(...levels) - 2 : 0;
  $('h2,h3,h4').each((_, el) => {
    const lvl = Math.min(Math.max(Number(el.tagName[1]) - shift, 2), prev + 1, 4);
    el.tagName = 'h' + lvl; prev = lvl;
  });
  $('p,h2,h3,h4,li,strong,em,b,a,figure').each((_, el) => {
    const $el = $(el);
    if (!$el.text().replace(/\u00a0/g, ' ').trim() && !$el.find('img,br').length) $el.remove();
  });
  return $.html().replace(/\u00a0/g, ' ').replace(/[ \t]+\n/g, '\n').replace(/\n{2,}/g, '\n').trim();
}

const decode = (s) => cheerio.load(`<i>${s}</i>`)('i').text().trim();
const textOf = (h) => cheerio.load(h)('body').text().replace(/\s+/g, ' ').trim();
const clip = (s, n) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n - 1)).replace(/[,;:.\-–—]$/, '') + '…');

/* ---------- posts ---------- */
const posts = json('reference/live/posts.json');
const cats = json('reference/live/categories.json');
const ids = posts.map((p) => p.featured_media).filter(Boolean);
const media = await api(`media?per_page=100&include=${ids.join(',')}&_fields=id,source_url,alt_text`);
const mediaById = Object.fromEntries((Array.isArray(media) ? media : []).map((m) => [m.id, m]));

write('data/posts.json', posts.map((p) => {
  const title = decode(p.title.rendered);
  const body = clean(p.content.rendered, title);
  const words = textOf(body).split(' ').length;
  const excerpt = clip(textOf(body), 158);
  const m = mediaById[p.featured_media];
  return {
    slug: p.slug,
    url: `/${p.slug}/`,
    title,
    date: p.date.slice(0, 10),
    modified: p.modified.slice(0, 10),
    categories: p.categories.map((id) => cats.find((c) => c.id === id)?.slug).filter(Boolean),
    image: m ? mediaRef(m.source_url) : null,
    imageAlt: (m && m.alt_text) || title,
    readingMinutes: Math.max(1, Math.round(words / 220)),
    seo: { title: clip(title, 60), description: excerpt, canonical: `/${p.slug}/` },
    excerpt,
    body,
  };
}).sort((a, b) => b.date.localeCompare(a.date)));

write('data/categories.json', cats.filter((c) => c.slug !== 'uncategorized').map((c) => ({ slug: c.slug, name: decode(c.name), url: `/category/${c.slug}/` })));

/* ---------- files linked from posts keep their exact URL ---------- */
for (const post of posts) {
  for (const [, file] of post.content.rendered.matchAll(/href="https:\/\/blackcoffee\.media(\/wp-content\/uploads\/[^"]+\.pdf)"/g)) {
    const dest = 'public' + decodeURIComponent(file);
    if (fs.existsSync(dest)) continue;
    const res = await fetch('https://blackcoffee.media' + file, UA);
    if (!res.ok) { console.log('could not fetch', file, res.status); continue; }
    fs.mkdirSync(dest.slice(0, dest.lastIndexOf('/')), { recursive: true });
    fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
  }
}

/* ---------- legal ---------- */
const legal = [];
for (const slug of ['privacy-policy', 'terms-and-conditions']) {
  const [pg] = await api(`pages?slug=${slug}&_fields=title,content,modified`);
  let body = clean(pg.content.rendered);
  body = body.replace(/^\s*<h2>[^<]*(Privacy Policy|Terms)[^<]*<\/h2>/i, '');
  body = clean(body); // re-level headings now the duplicate title is gone
  legal.push({ slug, url: `/${slug}/`, title: decode(pg.title.rendered), modified: pg.modified.slice(0, 10), body });
}
write('data/legal.json', legal);

/* ---------- team ---------- */
const team$ = cheerio.load(read('reference/live/our-team.html'));
const lines = read('reference/live/our-team.txt').split('\n');
const imgs = [];
let lastImg = null;
team$('img,h3').each((_, el) => {
  if (el.tagName === 'img') lastImg = team$(el).attr('data-src') || team$(el).attr('src');
  else if (lastImg) imgs.push([team$(el).text().trim(), lastImg]);
});
const founders = {
  'Siddarth Padmanabhan': { linkedin: 'https://www.linkedin.com/in/sidp88', role: 'Co-Founder & Managing Partner' },
  'Kirtan Mankad': { linkedin: 'https://www.linkedin.com/in/kirtanmankad', role: 'Co-Founder & CEO' },
};
const about = read('reference/live/about-us.txt').split('\n');
const members = [];
for (let i = 0; i < lines.length; i++) {
  const m = lines[i].match(/^### (.+)$/);
  if (!m || /NowBrewing|Quick Links|Contact/.test(m[1])) continue;
  const name = m[1];
  const src = imgs.find(([n]) => n === name)?.[1];
  const f = founders[name];
  const ai = about.findIndex((l) => l === `#### ${name}`);
  members.push({
    name,
    role: f?.role || lines[i + 1],
    photo: src ? mediaRef(src) : null,
    alt: `${name}, ${f?.role || lines[i + 1]} at Blackcoffee Media`,
    leadership: Boolean(f),
    ...(f ? { linkedin: f.linkedin, bio: about[ai + 2] } : {}),
  });
}
write('data/team.json', members);

/* ---------- client logos ---------- */
const clients = [];
const seen = new Set();
for (const f of ['home', 'services']) {
  const $ = cheerio.load(read(`reference/live/${f}.html`));
  $('img').each((_, el) => {
    const src = $(el).attr('data-src') || $(el).attr('src') || '';
    const alt = ($(el).attr('alt') || '').replace(/ logo$/i, '').trim();
    if (!alt || seen.has(src)) return;
    seen.add(src);
    const ref = mediaRef(src);
    if (!ref) return;
    const name = alt === 'Client' ? '' : alt;
    if (name && clients.some((c) => c.name === name)) return;
    clients.push({ name, logo: ref });
  });
}
write('data/clients.json', clients);

console.log('posts', posts.length, 'team', members.length, 'clients', clients.length, 'legal', legal.map((l) => l.body.length));
console.log('missing media', missing.size, [...missing].slice(0, 25));
console.log('team without photo', members.filter((m) => !m.photo).map((m) => m.name));
