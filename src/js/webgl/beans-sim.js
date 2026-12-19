// Shared bean physics for both scenes: gravity, a floor, bounce, roll, and a push away
// from the pointer. Each scene only decides where beans enter and which way they travel.
import { Scene, PerspectiveCamera, InstancedMesh, Object3D, Vector2, Vector3, Quaternion, Euler } from 'three';
import { beanGeometry, beanMaterial, ROASTS, addLights, extents } from './bean.js';

export function beanScene({ env, phone, count, spawn, gravity = 7, bounce = 0.32, friction = 0.992, floorKick, exitX, rim, roasts = ROASTS, speed = 1 }) {
  const scene = new Scene();
  scene.environment = env;
  const camera = new PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 0, 24);
  addLights(scene, rim);

  const geo = beanGeometry(!phone);
  const mat = beanMaterial();
  const mesh = new InstancedMesh(geo, mat, count);
  mesh.frustumCulled = false;
  scene.add(mesh);

  const pointer = new Vector2();
  pointer.active = false;
  const box = { hw: 8, hh: 6 };
  const dummy = new Object3D();
  const dq = new Quaternion();
  const e = new Euler();
  const R = Math.random;

  const beans = Array.from({ length: count }, (_, i) => {
    mesh.setColorAt(i, roasts[i % roasts.length]);
    return { p: new Vector3(), v: new Vector3(), q: new Quaternion(), w: new Vector3(), spin: 0, s: 1, k: 1, life: 0, landed: false };
  });
  mesh.instanceColor.needsUpdate = true;

  const reset = (b, first) => {
    spawn(b, box, first, R);
    b.q.setFromEuler(e.set(R() * 6.3, R() * 6.3, R() * 6.3));
    b.w.set(R() - 0.5, R() - 0.5, R() - 0.5).normalize();
    b.spin = 1.5 + R() * 4;
    b.k = 1; b.life = 0; b.landed = false;
  };

  function step(dt) {
    const { hw, hh } = box;
    const px = pointer.x * hw, py = pointer.y * hh;
    for (const b of beans) {
      b.life += dt;
      b.v.y -= gravity * dt;
      if (!b.landed) b.v.x *= 1 - 0.25 * dt;
      if (pointer.active) {
        const dx = b.p.x - px, dy = b.p.y - py, d2 = dx * dx + dy * dy;
        if (d2 < 3.2) { const d = Math.sqrt(d2) || 0.01, f = (1 - d / 1.8) * 22 * dt; b.v.x += (dx / d) * f; b.v.y += (dy / d) * f; b.spin += f * 2; }
      }
      b.p.addScaledVector(b.v, dt);
      const floor = -hh + b.s * 0.5;
      if (b.p.y < floor) {
        b.p.y = floor;
        if (!b.landed) { b.landed = true; floorKick(b, box, R); }
        b.v.y = b.v.y < -1 ? -b.v.y * bounce : 0;
        b.v.x *= friction;
        b.spin *= 0.985;
      }
      // Beans that have come to rest shrink away so the floor never clogs.
      if ((b.landed && Math.abs(b.v.x) < 0.35) || b.life > 14) b.k -= dt * 1.6;
      if (b.k <= 0 || exitX(b, box)) reset(b, false);
      dq.setFromAxisAngle(b.w, b.spin * dt);
      b.q.premultiply(dq);
    }
  }

  function write() {
    beans.forEach((b, i) => {
      dummy.position.copy(b.p);
      dummy.quaternion.copy(b.q);
      dummy.scale.setScalar(b.s * Math.max(0, b.k));
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }

  return {
    scene, camera, pointer,
    resize(w, h) {
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      Object.assign(box, extents(camera));
      box.ppu = h / (2 * box.hh); // pixels per world unit, so scenes can size beans in pixels
      if (!beans[0].life) beans.forEach((b) => reset(b, true));
      write();
    },
    // speed below 1 plays the whole simulation in slow motion, spin included.
    update(t, dt) { step(dt * speed); write(); },
    settle() { Object.assign(box, extents(camera)); beans.forEach((b) => reset(b, true)); for (let i = 0; i < 160; i++) step(1 / 60); write(); },
    dispose() { geo.dispose(); mat.dispose(); mesh.dispose(); },
  };
}
