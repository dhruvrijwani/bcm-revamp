// Mounts the right canvas artwork for a service and runs it only while visible.
import { mount } from '../art/stage.js';
import { idle } from '../core/env.js';

const art = import.meta.glob('../art/*.draw.js');

export default function artSection(el) {
  const load = art[`../art/${el.dataset.art}.draw.js`];
  if (load) idle(() => load().then((m) => mount(el, m.default)));
}
