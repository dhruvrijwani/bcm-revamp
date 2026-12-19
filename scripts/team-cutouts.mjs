// Cuts the white studio background out of each team photo so people can stand on a colour.
// Flood-fills near-white from the edges (so white inside the frame, like teeth or a collar,
// stays), softens the edge, and writes a transparent WebP plus its size into data/team.json.
// Usage: node scripts/team-cutouts.mjs
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const team = JSON.parse(fs.readFileSync('data/team.json', 'utf8'));
const images = JSON.parse(fs.readFileSync('data/images.json', 'utf8'));
const out = 'public/media/team';
fs.mkdirSync(out, { recursive: true });
const slug = (s) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

for (const m of team) {
  const original = path.join('reference/media/uploads', m.photo);
  const src = fs.existsSync(original) ? original : path.join('public', images[m.photo].webp.at(-1)[0]);
  const { data, info } = await sharp(src).flatten({ background: '#ffffff' }).resize({ width: 560, withoutEnlargement: true }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const N = w * h;
  // How "background-like" each pixel is: bright and close to neutral.
  const white = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2];
    const lo = Math.min(r, g, b), hi = Math.max(r, g, b);
    white[i] = lo > 226 && hi - lo < 26 ? 1 : 0;
  }
  const bg = new Uint8Array(N);
  const stack = [];
  const seed = (i) => { if (white[i] && !bg[i]) { bg[i] = 1; stack.push(i); } };
  for (let x = 0; x < w; x++) { seed(x); seed((h - 1) * w + x); }
  for (let y = 0; y < h; y++) { seed(y * w); seed(y * w + w - 1); }
  while (stack.length) {
    const i = stack.pop(), x = i % w, y = (i / w) | 0;
    if (x > 0) seed(i - 1); if (x < w - 1) seed(i + 1); if (y > 0) seed(i - w); if (y < h - 1) seed(i + w);
  }
  // Alpha: background gone; pixels touching it fade by how white they are (anti-aliased edges, hair).
  const alpha = Buffer.alloc(N);
  for (let i = 0; i < N; i++) {
    if (bg[i]) { alpha[i] = 0; continue; }
    const x = i % w, y = (i / w) | 0;
    let near = false;
    for (let dy = -2; dy <= 2 && !near; dy++) for (let dx = -2; dx <= 2; dx++) {
      const xx = x + dx, yy = y + dy;
      if (xx >= 0 && xx < w && yy >= 0 && yy < h && bg[yy * w + xx]) { near = true; break; }
    }
    if (!near) { alpha[i] = 255; continue; }
    const lo = Math.min(data[i * 3], data[i * 3 + 1], data[i * 3 + 2]);
    alpha[i] = Math.round(255 * Math.min(1, Math.max(0, (250 - lo) / 70)));
  }
  const soft = await sharp(alpha, { raw: { width: w, height: h, channels: 1 } }).blur(0.6).extractChannel(0).raw().toBuffer();
  const rgba = Buffer.alloc(N * 4);
  for (let i = 0; i < N; i++) { rgba[i * 4] = data[i * 3]; rgba[i * 4 + 1] = data[i * 3 + 1]; rgba[i * 4 + 2] = data[i * 3 + 2]; rgba[i * 4 + 3] = soft[i]; }
  const file = `${out}/${slug(m.name)}.webp`;
  await sharp(rgba, { raw: { width: w, height: h, channels: 4 } }).trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 1 }).webp({ quality: 82, alphaQuality: 90 }).toFile(file);
  const meta = await sharp(file).metadata();
  m.cutout = { src: '/' + file.replace(/^public\//, ''), w: meta.width, h: meta.height };
  console.log(m.name.padEnd(24), src.startsWith('reference') ? 'original' : 'web copy', `${meta.width}x${meta.height}`);
}
fs.writeFileSync('data/team.json', JSON.stringify(team, null, 2) + '\n');
