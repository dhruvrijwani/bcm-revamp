// Captures the client sites listed in data/projects.json: a tall desktop capture for the
// scroll-through frame, and the stack the page is built on.  node scripts/work-shots.mjs
import fs from 'node:fs';
import { chromium } from 'playwright';
import sharp from 'sharp';

const projects = JSON.parse(fs.readFileSync('data/projects.json', 'utf8'));
const only = process.argv.slice(2);
fs.mkdirSync('public/media/work', { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const sniff = (html) => [
  /cdn\.shopify\.com|Shopify\.theme/.test(html) && 'shopify',
  /wp-content|wp-includes/.test(html) && 'wordpress',
  /woocommerce/i.test(html) && 'woocommerce',
  /elementor/i.test(html) && 'elementor',
  /__NEXT_DATA__|\/_next\//.test(html) && 'nextdotjs',
  /data-reactroot|react-dom|__vite|type="module" crossorigin src="\/assets/.test(html) && 'react',
  /webflow/i.test(html) && 'webflow',
].filter(Boolean);

async function shoot(p) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, locale: 'en-IN' });
  const page = await ctx.newPage();
  try {
    await page.goto(p.url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(p.slug === 'safari-stitch' || p.slug === 'checkinternetplans' ? 15000 : p.slug === 'insitu' ? 8000 : 5000);
    // Close the usual newsletter and cookie pop-ups so the site itself shows.
    await page.keyboard.press('Escape').catch(() => {});
    await page.evaluate(() => {
      for (const el of document.querySelectorAll('[class*="popup" i],[id*="popup" i],[class*="modal" i][aria-modal],[class*="klaviyo" i],[id*="cookie" i],[class*="cookie" i],[class*="newsletter-popup" i]')) {
        const s = getComputedStyle(el);
        if (s.position === 'fixed' || el.getAttribute('aria-modal')) el.remove();
      }
      document.documentElement.style.overflow = 'auto'; document.body.style.overflow = 'auto';
    });
    // Walk down once so lazy images load, then return to the top.
    for (let y = 0; y < 3000; y += 450) { await page.evaluate((v) => scrollTo(0, v), y); await page.waitForTimeout(250); }
    await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(1200);
    const html = await page.content();
    const h = Math.min(3200, await page.evaluate(() => document.documentElement.scrollHeight));
    await page.setViewportSize({ width: 1440, height: h });
    await page.waitForTimeout(1500);
    const buf = await page.screenshot({ clip: { x: 0, y: 0, width: 1440, height: h } });
    await sharp(buf).resize({ width: 760 }).webp({ quality: 72 }).toFile(`public/media/work/${p.slug}.webp`);
    await sharp(buf).extract({ left: 0, top: 0, width: 1440, height: 900 }).resize({ width: 760 }).webp({ quality: 74 }).toFile(`public/media/work/${p.slug}-top.webp`);
    const meta = await sharp(`public/media/work/${p.slug}.webp`).metadata();
    console.log(JSON.stringify({ slug: p.slug, stack: sniff(html), w: meta.width, h: meta.height }));
  } catch (e) { console.log(JSON.stringify({ slug: p.slug, error: e.message.slice(0, 100) })); }
  await ctx.close();
}
const list = projects.filter((p) => !only.length || only.includes(p.slug));
const queue = [...list];
await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) await shoot(queue.shift()); }));
await browser.close();
