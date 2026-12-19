import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('.pages');
const inputs = Object.fromEntries(
  fs.readdirSync(root, { recursive: true }).filter((f) => f.endsWith('.html')).map((f) => [f.replace(/\\/g, '/').replace(/\.html$/, ''), path.join(root, f)])
);

// Inlines each page's CSS so first paint needs no render-blocking request.
const inlineCss = () => ({
  name: 'inline-css',
  enforce: 'post',
  generateBundle(_, bundle) {
    const css = {};
    for (const [name, asset] of Object.entries(bundle)) if (name.endsWith('.css')) css['/' + name] = String(asset.source);
    for (const [name, asset] of Object.entries(bundle)) {
      if (!name.endsWith('.html')) continue;
      asset.source = String(asset.source).replace(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/g, (m, href) => (css[href] ? `<style>${css[href]}</style>` : m));
    }
  },
});

export default defineConfig({
  root,
  publicDir: path.resolve('public'),
  appType: 'mpa',
  resolve: { alias: [{ find: /^\/src\//, replacement: path.resolve('src').replace(/\\/g, '/') + '/' }] },
  server: { fs: { allow: [path.resolve('.')] } },
  plugins: [inlineCss()],
  build: {
    outDir: path.resolve('dist'),
    emptyOutDir: true,
    assetsInlineLimit: 0,
    modulePreload: { polyfill: false },
    rollupOptions: { input: inputs },
  },
});
