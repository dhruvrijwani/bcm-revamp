// One WebGL renderer for the whole page. Each scene registers a host element; the canvas
// moves into whichever host is on screen, and the loop stops when none is.
import { WebGLRenderer, ACESFilmicToneMapping, PMREMGenerator } from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const phone = !matchMedia('(min-width: 62em)').matches;
const hosts = new Map();
let renderer, env, active = null, last = 0, smooth = 1 / 60;
// Pixel density starts at a cap and steps down if the device cannot hold a steady frame rate,
// because uneven frame times read as jitter far more than a slightly softer image does.
let dpr = Math.min(devicePixelRatio, phone ? 1.25 : 1.35), slow = 0, checked = 0;

function init() {
  renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.domElement.setAttribute('aria-hidden', 'true');
  const pm = new PMREMGenerator(renderer);
  env = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  pm.dispose();

  addEventListener('pointermove', (e) => {
    for (const [host, s] of hosts) {
      if (!s.visible) continue;
      const r = host.getBoundingClientRect();
      s.view.pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1));
      s.view.pointer.active = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    }
  }, { passive: true });

  addEventListener('pagehide', (e) => {
    if (e.persisted) return;
    renderer.setAnimationLoop(null);
    for (const s of hosts.values()) s.view.dispose();
    env.dispose();
    renderer.dispose();
  });
}

function size() {
  const s = hosts.get(active);
  const w = active.clientWidth, h = active.clientHeight;
  if (!w || !h) return;
  renderer.setPixelRatio(dpr);
  renderer.setSize(w, h, false);
  s.view.resize(w, h);
  // The first frame starts from the same settled state as the poster, so the swap is seamless.
  if (s.still || !s.warm) { s.warm = true; s.view.settle(); renderer.render(s.view.scene, s.view.camera); }
}

function frame(ms) {
  const t = ms / 1000;
  const raw = Math.min(0.05, t - last || 1 / 60);
  last = t;
  // An eased time step: single late frames no longer make the beans lurch forward.
  smooth += (Math.min(raw, 0.033) - smooth) * 0.15;
  const s = hosts.get(active);
  // Over 2 s, count frames slower than 50 fps; if most are, drop the pixel density a step.
  if (raw > 0.02) slow++;
  if (++checked === 120) {
    if (slow > 60 && dpr > 1) { dpr = Math.max(1, dpr - 0.2); size(); }
    checked = slow = 0;
  }
  const dt = smooth;
  s.view.update(t, dt);
  renderer.render(s.view.scene, s.view.camera);
}

function choose() {
  const next = [...hosts].find(([, s]) => s.visible)?.[0] || null;
  if (next === active) return;
  active = next;
  renderer.setAnimationLoop(null);
  if (!next) return;
  const s = hosts.get(next);
  next.prepend(renderer.domElement);
  size();
  if (!s.still) renderer.setAnimationLoop(frame);
  requestAnimationFrame(() => renderer.domElement.classList.add('is-live'));
}

/** Reduced motion passes still: true and gets one composed frame per resize, no loop.
 *  make({ env, phone }) returns { scene, camera, pointer, resize, update, settle, dispose }. */
export function mount(host, make, { still = false } = {}) {
  if (!renderer) init();
  const view = make({ env, phone });
  const s = { view, visible: false, still };
  hosts.set(host, s);
  new ResizeObserver(() => { if (active === host) size(); }).observe(host);
  new IntersectionObserver(([e]) => { s.visible = e.isIntersecting; choose(); }, { rootMargin: '80px' }).observe(host);
}
