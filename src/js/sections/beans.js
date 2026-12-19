// Starts the bean cascade once the page has loaded. Reduced motion gets one composed, unmoving frame.
import { reduced, idle } from '../core/env.js';

const scenes = { cascade: () => import('../webgl/cascade.js') };

const webgl = () => { try { return Boolean(document.createElement('canvas').getContext('webgl2')); } catch { return false; } };

export default function beans(el) {
  const scene = scenes[el.dataset.scene];
  if (!scene) return;
  idle(async () => {
    if (!webgl()) return;
    const [{ mount }, { default: make }] = await Promise.all([import('../webgl/stage.js'), scene()]);
    mount(el, make, { still: reduced });
  });
}
