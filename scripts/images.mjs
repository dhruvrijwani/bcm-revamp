// Builds optimised media from reference/ into public/ and records dimensions.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const SRC = 'reference/media/uploads/';
const OUT = 'public/media/';
const json = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync('.cache', { recursive: true });
sharp.concurrency(2);

export const slugRef = (ref) => ref.replace(/\.\w+$/, '').replace(/[^a-z0-9]+/gi, '-').toLowerCase() + '-' + ref.split('.').pop().toLowerCase();

const jobs = new Map(); // ref -> kind
const add = (ref, kind) => { if (ref && !jobs.has(ref)) jobs.set(ref, kind); };
json('data/clients.json').forEach((c) => add(c.logo, 'logo'));
json('data/team.json').forEach((m) => add(m.photo, 'portrait'));
const posts = json('data/posts.json');
posts.forEach((p) => add(p.image, 'card'));
posts.forEach((p) => [...p.body.matchAll(/data-media="([^"]+)"/g)].forEach((m) => add(m[1].replace(/&amp;/g, '&'), 'body')));
const walk = (v) => {
  if (typeof v === 'string') { if (/^\d{4}\/\d{2}\/.+\.(png|jpe?g|webp|avif)$/i.test(v)) add(v, 'art'); }
  else if (v && typeof v === 'object') { if (v.crop) add(`${v.media}#${v.crop}`, 'crop'); Object.values(v).forEach(walk); }
};
['data/services.json', 'data/pages.json'].forEach((f) => walk(json(f)));

/** Single-tone light version of a client logo, so every logo reads on dark. */
async function logo(ref, base) {
  const { data, info } = await sharp(SRC + ref).resize({ width: 480, height: 240, fit: 'inside', withoutEnlargement: true }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  const lum = (i) => (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255;
  let clear = 0, sum = 0, n = 0;
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 40) clear++;
    else { sum += lum(i); n++; }
  }
  const opaque = clear / (width * height) < 0.04;
  const bg = lum(0);
  const dark = n ? sum / n < 0.55 : false;
  for (let i = 0; i < data.length; i += 4) {
    let l = lum(i), a = data[i + 3];
    if (opaque) { a = Math.round(Math.min(1, Math.abs(l - bg) * 2) * 255); l = 1; }
    else if (dark) l = 1 - l;
    const v = Math.round((0.62 + 0.38 * l) * 255);
    data[i] = v; data[i + 1] = v; data[i + 2] = Math.round(v * 0.96); data[i + 3] = a;
  }
  const out = await sharp(data, { raw: { width, height, channels: 4 } }).trim({ threshold: 8 }).resize({ height: 96, width: 320, fit: 'inside', withoutEnlargement: true }).webp({ quality: 82, alphaQuality: 90 }).toFile(`${OUT}${base}.webp`);
  return { w: out.width, h: out.height, webp: [[`/media/${base}.webp`, out.width]] };
}

const WIDTHS = { portrait: [320, 640], card: [480, 960], body: [640, 1200], art: [480, 900, 1400] };

async function raster(ref, kind, base) {
  const meta = await sharp(SRC + ref).metadata();
  const widths = [...new Set(WIDTHS[kind].map((w) => Math.min(w, meta.width)))];
  const formats = kind === 'body' ? ['webp'] : ['avif', 'webp'];
  const entry = { w: 0, h: 0 };
  for (const fmt of formats) {
    entry[fmt] = [];
    for (const w of widths) {
      const file = `${base}-${w}.${fmt}`;
      if (!fs.existsSync(OUT + file)) {
        const img = sharp(SRC + ref).resize({ width: w });
        await (fmt === 'avif' ? img.avif({ quality: 52, effort: 3 }) : img.webp({ quality: 74 })).toFile(OUT + file);
      }
      entry[fmt].push([`/media/${file}`, w]);
    }
  }
  entry.w = widths.at(-1);
  entry.h = Math.round((meta.height * entry.w) / meta.width);
  return entry;
}

/** A region of a composite creative, given as "x,y,width,height" in source pixels. */
async function crop(key, base) {
  const [ref, box] = key.split('#');
  const [left, top, width, height] = box.split(',').map(Number);
  const out = await sharp(SRC + ref).extract({ left, top, width, height }).webp({ quality: 82 }).toFile(`${OUT}${base}.webp`);
  return { w: out.width, h: out.height, webp: [[`/media/${base}.webp`, out.width]] };
}

const manifest = {};
const queue = [...jobs];
const failed = [];
await Promise.all(Array.from({ length: 6 }, async () => {
  while (queue.length) {
    const [ref, kind] = queue.shift();
    try { manifest[ref] = kind === 'logo' ? await logo(ref, 'logo-' + slugRef(ref)) : kind === 'crop' ? await crop(ref, 'crop-' + ref.split('#')[1].replace(/,/g, '-')) : await raster(ref, kind, slugRef(ref)); }
    catch (e) { failed.push(`${ref}: ${e.message}`); }
  }
}));
fs.writeFileSync('data/images.json', JSON.stringify(manifest));

/* favicon + social share image */
const site = json('data/site.json');
await sharp(SRC + site.icon).resize(96, 96).png({ palette: true }).toFile('public/favicon.png');

/* showreel */
fs.mkdirSync('public/video', { recursive: true });
fs.copyFileSync(SRC + site.showreel, 'public/video/reel.mp4');

/* fonts: latin + latin-ext (rupee sign) subsets only */
fs.mkdirSync('public/fonts', { recursive: true });
const fonts = [
  ['@fontsource-variable/hanken-grotesk', 'hanken-grotesk-latin-wght-normal.woff2'],
  ['@fontsource-variable/hanken-grotesk', 'hanken-grotesk-latin-ext-wght-normal.woff2'],
  ['@fontsource/cormorant-garamond', 'cormorant-garamond-latin-500-italic.woff2'],
];
for (const [pkg, file] of fonts) fs.copyFileSync(path.join('node_modules', pkg, 'files', file), 'public/fonts/' + file);

console.log('images', Object.keys(manifest).length, 'failed', failed.length, failed.slice(0, 8));
