// A roasted coffee bean, built from a sphere: elongated, one face flattened,
// with the S-shaped crease pressed deep into the flat side. Mostly matte and dry, like a raw roast.
import { SphereGeometry, Vector3, MeshPhysicalMaterial, Color, DirectionalLight } from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

export function beanGeometry(fine = true) {
  // Beans show at 40 to 60 px, so 84 x 52 segments is as smooth as the eye can tell and draws
  // well under half the vertices of a finer sphere (280 instances add up).
  let g = new SphereGeometry(1, fine ? 84 : 64, fine ? 52 : 40);
  g.deleteAttribute('normal');
  g.deleteAttribute('uv');
  g = mergeVertices(g);
  const p = g.attributes.position;
  const v = new Vector3();
  const groove = fine ? 0.0062 : 0.009; // wider crease when there are fewer vertices to draw it
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    // Real beans are never quite symmetrical: one end a little fuller, the outline gently lumpy.
    const lump = 1 + 0.035 * Math.sin(v.x * 3.1 + 1.3) * Math.sin(v.y * 2.3 + 0.4) + 0.02 * Math.sin(v.z * 4.7 + v.y * 1.9);
    let x = v.x * 0.74 * (1 + 0.07 * v.y) * lump, y = v.y * lump, z = v.z * 0.6 * lump;
    if (z > 0) {
      z *= 0.56;
      const d = x - 0.09 * Math.sin(y * 2.4);
      z -= 0.27 * Math.exp(-(d * d) / groove) * Math.max(0, 1 - y * y * 0.85);
    }
    p.setXYZ(i, x, y, z);
  }
  g.computeVertexNormals();
  return g;
}

// Surface detail, computed in the shader from the bean's own coordinates so it needs no texture:
// fine pitted grain (bump), roast that varies across the bean, a mostly matte skin with an oily
// sheen in patches, and pale silverskin caught in the crease.
const NOISE = /* glsl */ `
varying vec3 vBean;
float bHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float bNoise(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(bHash(i), bHash(i + vec3(1, 0, 0)), f.x), mix(bHash(i + vec3(0, 1, 0)), bHash(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(bHash(i + vec3(0, 0, 1)), bHash(i + vec3(1, 0, 1)), f.x), mix(bHash(i + vec3(0, 1, 1)), bHash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
// Octave count per layer: broad layers need few, only the fine grain needs three.
float bFbm2(vec3 p) { return 0.5 * bNoise(p) + 0.25 * bNoise(p * 2.03 + 11.7) + 0.125; }
float bFbm3(vec3 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 3; i++) { s += a * bNoise(p); p = p * 2.03 + 11.7; a *= 0.5; } return s + 0.0625; }
vec3 bBump(vec3 pos, vec3 n, float h) {
  vec3 sx = dFdx(pos), sy = dFdy(pos);
  vec3 r1 = cross(sy, n), r2 = cross(n, sx);
  float det = dot(sx, r1);
  vec3 grad = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);
  return normalize(abs(det) * n - grad);
}
`;

export function beanMaterial() {
  const m = new MeshPhysicalMaterial({
    color: 0xffffff, roughness: 0.64, metalness: 0, envMapIntensity: 0.38,
    // A faint dusty sheen at grazing angles, the dry bloom on a bean that has not been oiled up.
    sheen: 0.35, sheenRoughness: 0.85, sheenColor: new Color(0x7a4a2c),
  });
  m.onBeforeCompile = (sh) => {
    sh.vertexShader = 'varying vec3 vBean;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n  vBean = position;');
    sh.fragmentShader = NOISE + sh.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>
  float bMott = bFbm2(vBean * 3.2);                      // broad roast variation
  float bGrain = bFbm3(vBean * 13.0);                    // the bean's fine, uneven grain
  float bWrinkle = bFbm2(vBean * vec3(5.0, 7.5, 5.0));   // the shallow folds of the roasted skin
  // Fade the grain where it would be smaller than a pixel, so small beans never glitter.
  float bAA = clamp(1.4 - length(fwidth(vBean * 13.0)) * 1.6, 0.0, 1.0);
  float bD = vBean.x - 0.09 * sin(vBean.y * 2.4);
  float bCrease = vBean.z > 0.0 ? exp(-(bD * bD) / 0.006) * max(0.0, 1.0 - vBean.y * vBean.y * 0.85) : 0.0;
  diffuseColor.rgb *= mix(0.72, 1.26, bMott) * mix(0.9, 1.08, bWrinkle) * mix(1.0, mix(0.86, 1.08, bGrain), bAA);
  // silverskin only exists in the crease, so the noise for it is only paid for there
  float bChaff = bCrease > 0.02 ? smoothstep(0.45, 0.75, bFbm2(vBean * vec3(9.0, 28.0, 9.0))) * bCrease : 0.0;
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.44, 0.27), bChaff * 0.75);
  diffuseColor.rgb *= 1.0 - 0.7 * exp(-(bD * bD) / 0.0016) * step(0.0, vBean.z);`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
  roughnessFactor = clamp(roughnessFactor + (0.5 - bMott) * 0.34 + (bGrain - 0.5) * 0.2 * bAA + bChaff * 0.3, 0.38, 0.92);`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
  normal = bBump(-vViewPosition, normal, (bGrain * 0.01 * bAA + bWrinkle * 0.03 + bMott * 0.016) * faceDirection);`);
  };
  m.customProgramCacheKey = () => 'bean-raw-4';
  return m;
}

/** Five roast levels, picked per bean. */
export const ROASTS = ['#2c1409', '#371a0c', '#231008', '#42200f', '#30170a'].map((c) => new Color(c));
/** A darker spread: dark roast and a few near-black French-roast beans among them. */
export const DARK_ROASTS = ['#3a1b0b', '#2c1409', '#1a0a04', '#42200f', '#30170a', '#140803', '#24110a'].map((c) => new Color(c));

export function addLights(scene, rim = 0xffb07a) {
  // A strong key from the top left and a warm rim behind: deep shadow sides give the beans their volume.
  const key = new DirectionalLight(0xfff1df, 3.1);
  key.position.set(-6, 8, 7);
  const back = new DirectionalLight(rim, 1.5);
  back.position.set(6, -3, -6);
  scene.add(key, back);
}

/** Half width and height of the view at z = 0. */
export function extents(camera) {
  const hh = Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
  return { hh, hw: hh * camera.aspect };
}
