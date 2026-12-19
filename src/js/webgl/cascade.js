// Beans spill over the left edge like a waterfall, hit the floor and run off to the right.
// Played a little slower than real time, with small beans and a darker roast mix.
import { beanScene } from './beans-sim.js';
import { DARK_ROASTS } from './bean.js';

export default ({ env, phone }) => beanScene({
  env, phone,
  count: phone ? 110 : 280,
  gravity: 7,
  bounce: 0.4,
  friction: 0.9975,
  speed: 0.7,
  roasts: DARK_ROASTS,
  rim: 0xffe2c4,
  spawn(b, { hw, hh, ppu = 70 }, first, R) {
    const top = phone ? -hh * 0.2 : hh * 0.45;
    b.p.set(first ? -hw + R() * hw * 2 : -hw - 0.6 - R() * 1.5, first ? -hh + R() * (top + hh) : top + R() * hh * 0.35, (R() - 0.5) * 5);
    b.v.set(1.4 + R() * 2.2, R() * 0.8, 0);
    // Sized in screen pixels (half a bean's length), so a taller band does not mean bigger beans.
    b.s = (phone ? 14 + R() * 7 : 19 + R() * 10) / ppu;
  },
  floorKick(b, _box, R) { b.v.x = Math.max(b.v.x, 2.4 + R() * 3); },
  exitX: (b, { hw }) => b.p.x > hw + 1.5,
});
