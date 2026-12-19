// Renders the hero posters from the real shader, the share image and the showreel poster.
// Needs `npm run preview` on :4180.
import fs from 'node:fs';
import { chromium } from 'playwright';
import sharp from 'sharp';

const BASE = 'http://localhost:4180';
const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-gpu', '--ignore-gpu-blocklist'] });

async function canvasShot(width, height) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.goto(BASE + '/?poster', { waitUntil: 'load' });
  await page.addStyleTag({ content: '.header,.hero__content,.preloader,.cursor,body::after,.hero__stage::after{display:none!important}.hero{min-height:100vh;padding:0}.hero__stage canvas{opacity:1!important;transition:none!important}' });
  await page.waitForSelector('.hero__stage canvas.is-live', { timeout: 20000 });
  await page.waitForTimeout(3500);
  const png = await page.locator('.hero__stage canvas').screenshot();
  await page.close();
  return png;
}

const wide = await canvasShot(1440, 900);
await sharp(wide).avif({ quality: 50 }).toFile('public/media/poster.avif');
await sharp(wide).webp({ quality: 70 }).toFile('public/media/poster.webp');
const tall = await canvasShot(600, 1100);
await sharp(tall).resize(540).avif({ quality: 48 }).toFile('public/media/poster-mobile.avif');

const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' });
await page.goto(BASE + '/?poster', { waitUntil: 'load' });
await page.addStyleTag({ content: '.header__nav,.header__cta,.burger,.hero__foot{display:none!important}.hero{min-height:630px}' });
await page.waitForTimeout(800);
await sharp(await page.screenshot()).jpeg({ quality: 82 }).toFile('public/media/og.jpg');

await page.goto(BASE + '/404.html');
const frame = await page.evaluate(async () => {
  const v = document.createElement('video');
  v.muted = true;
  v.src = '/video/reel.mp4';
  await new Promise((r) => { v.onloadeddata = r; });
  v.currentTime = Math.min(3, v.duration / 3);
  await new Promise((r) => { v.onseeked = r; });
  const c = document.createElement('canvas');
  c.width = v.videoWidth; c.height = v.videoHeight;
  c.getContext('2d').drawImage(v, 0, 0);
  return { url: c.toDataURL('image/png'), w: v.videoWidth, h: v.videoHeight, d: v.duration };
});
await sharp(Buffer.from(frame.url.split(',')[1], 'base64')).resize(1280).webp({ quality: 70 }).toFile('public/media/reel-poster.webp');
console.log('video', frame.w, frame.h, frame.d.toFixed(1) + 's');
await browser.close();
for (const f of ['poster.avif', 'poster.webp', 'poster-mobile.avif', 'og.jpg', 'reel-poster.webp']) console.log(f, Math.round(fs.statSync('public/media/' + f).size / 1024) + 'KB');
