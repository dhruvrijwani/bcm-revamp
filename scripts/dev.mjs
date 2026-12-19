// Dev server: renders the pages, serves them with Vite, re-renders when data or templates change.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { createServer } from 'vite';

const render = () => spawnSync(process.execPath, ['scripts/build.mjs'], { stdio: 'inherit' }).status === 0;
if (!render()) process.exit(1);

const server = await createServer();
await server.listen();
server.printUrls();

let timer;
for (const dir of ['data', 'src/partials', 'src/pages', 'src/lib']) {
  fs.watch(dir, { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(() => { if (render()) server.ws.send({ type: 'full-reload' }); }, 150);
  });
}
