// Scrolls each page like a visitor and writes a contact sheet of viewport slices,
// reporting console messages, failed requests and horizontal overflow.
//   node scripts/qa.mjs <outDir> [url ...]      (needs `npm run preview` on :4180)
import fs from 'node:fs';
import { chromium } from 'playwright';
import sharp from 'sharp';

const BASE = 'http://localhost:4180';
const [out, ...args] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const urls = args.length ? args.map((a) => (a.startsWith('/') ? a : '/' + a)) : JSON.parse(fs.readFileSync('.cache/urls.json', 'utf8'));
const SIZES = {
  desktop: { viewport: { width: 1440, height: 900 }, thumb: 480, cols: 4 },
  mobile: { viewport: { width: 390, height: 844 }, thumb: 260, cols: 7, isMobile: true, hasTouch: true, deviceScaleFactor: 1 },
};
const sizes = (process.env.SIZES || 'desktop,mobile').split(',');
const shots = process.env.SHOTS !== '0';
const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-gpu', '--ignore-gpu-blocklist'] });
const jobs = urls.flatMap((url) => sizes.map((size) => ({ url, size })));
const report = [];

async function run({ url, size }) {
  const { thumb, cols, ...opts } = SIZES[size];
  const context = await browser.newContext({ ...opts, reducedMotion: process.env.REDUCED ? 'reduce' : 'no-preference', javaScriptEnabled: !process.env.NOJS });
  const page = await context.newPage();
  const issues = [];
  page.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !/GPU stall|GroupMarkerNotSet/.test(m.text())) issues.push(`${m.type()}: ${m.text().slice(0, 200)}`); });
  page.on('pageerror', (e) => issues.push('pageerror: ' + e.message));
  page.on('response', (r) => { if (r.status() >= 400) issues.push(`${r.status()} ${r.url()}`); });
  try {
    await page.goto(BASE + url, { waitUntil: 'load' });
    await page.waitForTimeout(shots ? 1800 : 700);
    const { width, height } = opts.viewport;
    const slices = [];
    let y = 0;
    for (let i = 0; i < 24; i++) {
      await page.evaluate((v) => window.scrollTo({ top: v, behavior: 'instant' }), y);
      await page.waitForTimeout(shots ? 750 : 60);
      if (shots) slices.push(await page.screenshot());
      const total = await page.evaluate(() => document.documentElement.scrollHeight);
      if (y + height >= total - 2) break;
      y += Math.round(height * 0.92);
    }
    const wide = await page.evaluate(() => {
      const clipped = (el) => { for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) if (getComputedStyle(p).overflowX !== 'visible') return true; return false; };
      return [...document.querySelectorAll('main *, footer *, header *')]
        .filter((el) => { const r = el.getBoundingClientRect(); return r.width && r.right > innerWidth + 1 && !el.closest('[aria-hidden="true"]') && !clipped(el); })
        .slice(0, 4).map((el) => `${el.tagName.toLowerCase()}.${el.className} +${Math.round(el.getBoundingClientRect().right - innerWidth)}px`);
    });
    if (wide.length) issues.push('overflow: ' + wide.join(' | '));
    if (shots) {
      const th = Math.round((thumb * height) / width);
      const tiles = await Promise.all(slices.map(async (s, i) => ({ input: await sharp(s).resize(thumb, th).toBuffer(), left: (i % cols) * (thumb + 8), top: Math.floor(i / cols) * (th + 8) })));
      const name = (url.replace(/^\/|\/$/g, '').replace(/[\/.]/g, '_') || 'home').slice(0, 60);
      const used = Math.min(cols, slices.length);
      await sharp({ create: { width: used * (thumb + 8), height: Math.ceil(slices.length / cols) * (th + 8), channels: 3, background: '#e0007a' } })
        .composite(tiles).jpeg({ quality: 72 }).toFile(`${out}/${name}-${size}.jpg`);
    }
  } catch (e) {
    issues.push('FAILED: ' + e.message.slice(0, 200));
  }
  await context.close();
  if (issues.length) report.push(`${size} ${url}\n   ${[...new Set(issues)].slice(0, 8).join('\n   ')}`);
}

await Promise.all(Array.from({ length: shots ? 3 : 6 }, async () => { while (jobs.length) await run(jobs.shift()); }));
await browser.close();
console.log(report.length ? report.join('\n') : 'no console, request or overflow issues');
