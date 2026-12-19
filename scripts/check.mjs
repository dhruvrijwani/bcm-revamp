// Static checks over dist/: internal links, anchors, one H1, heading order, alt and size on images.
import fs from 'node:fs';
import path from 'node:path';
import * as cheerio from 'cheerio';

const DIST = 'dist';
const files = fs.readdirSync(DIST, { recursive: true }).filter((f) => f.endsWith('.html')).map((f) => f.replace(/\\/g, '/'));
const cache = new Map();
const load = (f) => cache.get(f) || cache.set(f, cheerio.load(fs.readFileSync(path.join(DIST, f), 'utf8'))).get(f);
const problems = [];
const external = new Set();
let links = 0;

for (const file of files) {
  const $ = load(file);
  const url = '/' + file.replace(/index\.html$/, '');
  const add = (m) => problems.push(`${url}: ${m}`);
  const h1 = $('h1').length;
  if (h1 !== 1) add(`${h1} h1 elements`);
  let prev = 0;
  $('main h1, main h2, main h3, main h4').each((_, el) => {
    const l = Number(el.tagName[1]);
    if (prev && l > prev + 1) add(`heading jumps h${prev} to h${l}: "${$(el).text().trim().slice(0, 50)}"`);
    prev = l;
  });
  $('img').each((_, el) => {
    if (el.attribs.alt === undefined) add('img without alt ' + el.attribs.src);
    if (!el.attribs.width || !el.attribs.height) add('img without dimensions ' + el.attribs.src);
  });
  const ids = new Set();
  $('[id]').each((_, el) => { if (ids.has(el.attribs.id) && !el.attribs.id.startsWith('g')) add('duplicate id ' + el.attribs.id); ids.add(el.attribs.id); });
  if (!$('title').text() || !$('meta[name=description]').attr('content') || !$('link[rel=canonical]').length) add('missing title, description or canonical');
  $('a[href], img[src], source[src], script[src], link[href]').each((_, el) => {
    const ref = el.attribs.href || el.attribs.src;
    if (!ref || el.attribs.rel === 'canonical' || /^(mailto:|tel:|data:)/.test(ref)) return;
    if (/^https?:/.test(ref)) { if (el.tagName === 'a') external.add(ref); return; }
    links++;
    const [p, hash] = ref.split('#');
    const clean = decodeURIComponent((p || url).split('?')[0]);
    const target = clean.endsWith('/') ? clean + 'index.html' : clean;
    if (!fs.existsSync(path.join(DIST, target))) return add('broken link ' + ref);
    if (hash && target.endsWith('.html') && !load(target.replace(/^\//, ''))(`[id="${hash}"]`).length) add('missing anchor ' + ref);
  });
  $('a[target=_blank]').each((_, el) => { if (!/noopener/.test(el.attribs.rel || '')) add('target=_blank without noopener ' + el.attribs.href); });
}
console.log(`${files.length} pages, ${links} internal references, ${external.size} external links, ${problems.length} problems`);
console.log([...new Set(problems)].slice(0, 60).join('\n'));
fs.writeFileSync('.cache/external.json', JSON.stringify([...external], null, 1));
