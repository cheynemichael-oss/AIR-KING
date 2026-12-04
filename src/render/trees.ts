import * as THREE from 'three';
import type { AirportOsm, TerrainPatchData } from '../data/types';
import type { Environment } from './environment';
import type { WorldFrame } from './frame';
import { GridMask, type PavementLayout } from './pavement';
import { canvas } from './textures';

// Woods: instanced trees planted where the aerial photo shows forest, so the
// tree lines around the field stand up off the ground instead of lying flat
// in the imagery. They are kept off runway strips and approaches, pavement,
// roads and buildings, and are never tall enough to hide any pavement from
// the controller's eye. Far out each tree stands for a clump, so a few
// thousand instances cover the photo's woods out to ~3 km.

export interface TreeOptions {
  /** the controller's eye in world space */
  eye: { x: number; y: number; z: number };
  /** more and farther trees (high/ultra quality) */
  dense: boolean;
}

interface TreeInst {
  x: number;
  y: number;
  z: number;
  h: number;
  r: number;
  yaw: number;
  col: [number, number, number];
  d: number;
}

const SRGB = new Float32Array(256).map((_, i) => {
  const c = i / 255;
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
});

/** Stable 0..1 hash of integer coordinates (same forest every load). */
function hash(i: number, j: number, k: number) {
  let h = (Math.imul(i, 0x27d4eb2d) ^ Math.imul(j, 0x165667b1) ^ Math.imul(k + 1, 0x9e3779b1)) | 0;
  h = Math.imul(h ^ (h >>> 15), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function pixels(img: TerrainPatchData['ortho'], size: number): Uint8ClampedArray | null {
  if (!img) return null;
  try {
    const [, g] = canvas(size, size);
    g.drawImage(img as CanvasImageSource, 0, 0, size, size);
    return g.getImageData(0, 0, size, size).data;
  } catch {
    return null;
  }
}

// ------------------------------------------------------------ geometry

interface Parts {
  pos: number[];
  nrm: number[];
  part: number[];
  ao: number[];
  idx: number[];
}

/** A four-sided trunk from the ground to `top` (unit-tree space). */
function addTrunk(g: Parts, top: number, r: number) {
  const base = g.pos.length / 3;
  for (let k = 0; k < 4; k++) {
    const a = (k / 4) * Math.PI * 2 + Math.PI / 4;
    const cx = Math.cos(a), cz = Math.sin(a);
    for (const y of [0, top]) {
      g.pos.push(cx * r, y, cz * r);
      g.nrm.push(cx, 0, cz);
      g.part.push(1);
      g.ao.push(y > 0 ? 0.55 : 0.4);
    }
  }
  for (let k = 0; k < 4; k++) {
    const a0 = base + k * 2, a1 = a0 + 1, b0 = base + ((k + 1) % 4) * 2, b1 = b0 + 1;
    g.idx.push(a0, b1, b0, a0, a1, b1);
  }
}

/** Broadleaf: a lumpy squashed icosahedron on a short trunk. */
function broadleafGeometry() {
  const g: Parts = { pos: [], nrm: [], part: [], ao: [], idx: [] };
  addTrunk(g, 0.34, 0.07);
  const t = (1 + Math.sqrt(5)) / 2;
  const V = [-1, t, 0, 1, t, 0, -1, -t, 0, 1, -t, 0, 0, -1, t, 0, 1, t, 0, -1, -t, 0, 1, -t, t, 0, -1, t, 0, 1, -t, 0, -1, -t, 0, 1];
  const F = [0, 11, 5, 0, 5, 1, 0, 1, 7, 0, 7, 10, 0, 10, 11, 1, 5, 9, 5, 11, 4, 11, 10, 2, 10, 7, 6, 7, 1, 8, 3, 9, 4, 3, 4, 2, 3, 2, 6, 3, 6, 8, 3, 8, 9, 4, 9, 5, 2, 4, 11, 6, 2, 10, 8, 6, 7, 9, 8, 1];
  const base = g.pos.length / 3;
  const yc = 0.62, b = 0.38;
  for (let i = 0; i < 12; i++) {
    const L = Math.hypot(V[i * 3], V[i * 3 + 1], V[i * 3 + 2]);
    const sx = V[i * 3] / L, sy = V[i * 3 + 1] / L, sz = V[i * 3 + 2] / L;
    const j = 0.86 + hash(i, 7, 3) * 0.24;
    const fy = sy < -0.4 ? sy * 0.75 : sy; // flatter underside
    g.pos.push(sx * j, yc + fy * b * j, sz * j);
    const n = new THREE.Vector3(sx, sy / b, sz).normalize();
    g.nrm.push(n.x, n.y, n.z);
    g.part.push(0);
    g.ao.push(0.5 + 0.5 * (sy + 1) * 0.5);
  }
  for (const f of F) g.idx.push(base + f);
  return finish(g);
}

/** Conifer: two stacked six-sided cones on a trunk. */
function coniferGeometry() {
  const g: Parts = { pos: [], nrm: [], part: [], ao: [], idx: [] };
  addTrunk(g, 0.2, 0.06);
  const tier = (y0: number, y1: number, r: number, ao0: number) => {
    const base = g.pos.length / 3;
    const H = y1 - y0;
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2 + y0 * 9;
      const rr = r * (0.9 + hash(k, Math.round(y0 * 100), 5) * 0.2);
      g.pos.push(Math.cos(a) * rr, y0, Math.sin(a) * rr);
      const n = new THREE.Vector3(Math.cos(a) * H, rr, Math.sin(a) * H).normalize();
      g.nrm.push(n.x, n.y, n.z);
      g.part.push(0);
      g.ao.push(ao0);
    }
    g.pos.push(0, y1, 0);
    g.nrm.push(0, 1, 0);
    g.part.push(0);
    g.ao.push(1);
    for (let k = 0; k < 6; k++) g.idx.push(base + k, base + 6, base + ((k + 1) % 6));
  };
  tier(0.14, 0.8, 1, 0.5);
  tier(0.46, 1.0, 0.7, 0.72);
  return finish(g);
}

function finish(g: Parts) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(g.pos, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(g.nrm, 3));
  geo.setAttribute('aPart', new THREE.Float32BufferAttribute(g.part, 1));
  geo.setAttribute('aAO', new THREE.Float32BufferAttribute(g.ao, 1));
  geo.setIndex(g.idx);
  return geo;
}

// ------------------------------------------------------------ shading

const vert = /* glsl */ `
  attribute float aPart;
  attribute float aAO;
  attribute vec3 aCol;
  varying vec3 vCol;
  varying vec3 vN;
  varying vec3 vWorld;
  #include <common>
  #include <fog_pars_vertex>
  #include <logdepthbuf_pars_vertex>
  void main() {
    // normals through the inverse transpose of a yaw + scale instance matrix
    mat3 im = mat3(instanceMatrix);
    vec3 s2 = vec3(dot(im[0], im[0]), dot(im[1], im[1]), dot(im[2], im[2]));
    vN = normalize(im * (normal / s2));
    vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
    vWorld = wp.xyz;
    vCol = mix(aCol, vec3(0.05, 0.038, 0.028), aPart) * aAO;
    vec4 mvPosition = viewMatrix * wp;
    gl_Position = projectionMatrix * mvPosition;
    #include <logdepthbuf_vertex>
    #include <fog_vertex>
  }
`;

const frag = /* glsl */ `
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uAmbient;
  uniform vec3 uHorizonColor;
  uniform float uNight;
  uniform float uWet;
  varying vec3 vCol;
  varying vec3 vN;
  varying vec3 vWorld;
  #include <common>
  #include <fog_pars_fragment>
  #include <logdepthbuf_pars_fragment>
  float h12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
  float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(h12(i), h12(i + vec2(1, 0)), f.x), mix(h12(i + vec2(0, 1)), h12(i + vec2(1, 1)), f.x), f.y); }
  void main() {
    #include <logdepthbuf_fragment>
    vec3 N = normalize(vN);
    float dist = length(cameraPosition - vWorld);
    // lit like the terrain: the photo colour is canopy seen at midday, so a
    // flat top keeps unit gain and the sides go brighter or darker
    float dayK = clamp(uSunDir.y * 4.0 + 0.2, 0.0, 1.0);
    float flatL = max(uSunDir.y, 0.0) + 0.3;
    float shade = clamp((max(dot(N, uSunDir), 0.0) + 0.3) / flatL, 0.3, 1.8);
    float sky = 0.55 + 0.45 * N.y;
    // leafy break-up close in
    float leaf = mix(1.0, 0.76 + 0.48 * vn(vWorld.xz * 0.8 + vWorld.y * 0.9), 1.0 - smoothstep(500.0, 2000.0, dist));
    vec3 col = vCol * leaf * (shade * uSunColor * 0.92 * dayK + uAmbient * 0.3 * sky);
    col *= 1.0 - 0.15 * uWet;
    float lowSun = 1.0 - clamp(uSunDir.y * 6.0, 0.0, 1.0);
    float aer = smoothstep(1500.0, 28000.0, dist) * (0.3 + 0.2 * lowSun) * (1.0 - uNight * 0.85);
    col = mix(col, uHorizonColor * 0.85, aer);
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;

// ------------------------------------------------------------ planting

export class Trees {
  readonly group = new THREE.Group();
  readonly count: number;
  private material: THREE.ShaderMaterial;

  constructor(patch: TerrainPatchData | undefined, osm: AirportOsm, layout: PavementLayout, frame: WorldFrame, env: Environment, opts: TreeOptions) {
    this.group.name = 'trees';
    this.material = new THREE.ShaderMaterial({
      uniforms: {
        ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog),
        uSunDir: env.uniforms.uSunDir,
        uSunColor: env.uniforms.uSunColor,
        uAmbient: env.uniforms.uAmbient,
        uHorizonColor: env.uniforms.uHorizonColor,
        uNight: env.uniforms.uNight,
        uWet: env.uniforms.uWet,
      },
      vertexShader: vert,
      fragmentShader: frag,
      fog: true,
    });
    const { broad, conifer } = patch ? this.plant(patch, osm, layout, frame, opts) : { broad: [], conifer: [] };
    this.count = broad.length + conifer.length;
    if (broad.length) this.group.add(this.mesh(broadleafGeometry(), broad, 'trees_broadleaf'));
    if (conifer.length) this.group.add(this.mesh(coniferGeometry(), conifer, 'trees_conifer'));
  }

  private plant(patch: TerrainPatchData, osm: AirportOsm, layout: PavementLayout, frame: WorldFrame, opts: TreeOptions) {
    const broad: TreeInst[] = [];
    const conifer: TreeInst[] = [];
    const S = 1024;
    const img = pixels(patch.ortho, S);
    if (!img) return { broad, conifer };
    const water = pixels(patch.waterMask, S);
    const half = patch.half;
    const { eye, dense } = opts;

    // ---- where trees may not grow
    const block = new GridMask(half, 4);
    for (const r of osm.runways) {
      const [a, b] = r.ends;
      const L = Math.hypot(b.x - a.x, b.z - a.z) || 1;
      const ux = (b.x - a.x) / L, uz = (b.z - a.z) / L;
      block.fillCapsule(a.x, a.z, b.x, b.z, 150);
      // approach and departure surfaces off both ends
      for (const [e, s] of [[b, 1], [a, -1]] as const) {
        block.fillCapsule(e.x, e.z, e.x + ux * s * 600, e.z + uz * s * 600, 190);
        block.fillCapsule(e.x + ux * s * 600, e.z + uz * s * 600, e.x + ux * s * 1500, e.z + uz * s * 1500, 280);
      }
    }
    for (const rd of osm.roads ?? []) {
      const w = [0, 15, 12, 10, 8, 7][rd.c] ?? 7;
      for (let k = 0; k + 3 < rd.p.length; k += 2) block.fillCapsule(rd.p[k], rd.p[k + 1], rd.p[k + 2], rd.p[k + 3], w);
    }
    for (const b of osm.buildings) block.fillPolygon(b.hl ? [b.p, ...b.hl] : [b.p]);
    block.fillCapsule(eye.x, eye.z, eye.x, eye.z, 90);
    const blocked = block.dilate(2);
    const nearPave = layout.mask.dilate(15);
    const sightPave = layout.mask.dilate(2);

    // farthest pavement from the eye per bearing, so most trees need no sight-line march
    const BINS = 2048;
    const farPave = new Float32Array(BINS);
    {
      const m = layout.mask, n = m.n, c = m.cell;
      for (let j = 0; j < n; j++) {
        const z = -m.half + (j + 0.5) * c - eye.z;
        for (let i = 0; i < n; i++) {
          if (!m.data[j * n + i]) continue;
          const x = -m.half + (i + 0.5) * c - eye.x;
          const d = Math.hypot(x, z) + 6;
          const bin = Math.floor(((Math.atan2(x, -z) / (Math.PI * 2) + 1) % 1) * BINS);
          if (d > farPave[bin]) farPave[bin] = d;
        }
      }
    }
    const binOf = (ang: number) => (((Math.floor((ang / (Math.PI * 2)) * BINS) % BINS) + BINS) % BINS);

    // ---- the photo: is this forest canopy?
    const forest = (i: number, j: number) => {
      const k = (j * S + i) * 4;
      const r = img[k] / 255, g = img[k + 1] / 255, b = img[k + 2] / 255;
      const l = 0.299 * r + 0.587 * g + 0.114 * b;
      return l > 0.15 && l < 0.47 && g - r > 0.045 && g - b > 0.035;
    };

    const smin = dense ? 17 : 21;
    const grow = dense ? 0.009 : 0.013;
    const R = dense ? 3600 : 2700;
    const edge0 = half - 700;
    const lim = half - 30;
    const cells = Math.floor((2 * lim) / smin);
    const col: [number, number, number] = [0, 0, 0];
    for (let j = 0; j < cells; j++) {
      for (let i = 0; i < cells; i++) {
        const x = -lim + (i + 0.1 + hash(i, j, 1) * 0.8) * smin;
        const z = -lim + (j + 0.1 + hash(i, j, 2) * 0.8) * smin;
        const dx = x - eye.x, dz = z - eye.z;
        const d = Math.hypot(dx, dz);
        if (d > R || d < 120) continue;
        const s = smin + Math.max(0, d - 400) * grow;
        const keep = (smin / s) ** 2 * (1 - smooth(R * 0.78, R, d)) * (1 - smooth(edge0, lim, Math.max(Math.abs(x), Math.abs(z))));
        if (hash(i, j, 3) > keep) continue;
        if (blocked.get(x, z) || nearPave.get(x, z)) continue;
        const pi = Math.floor(((x + half) / (2 * half)) * S), pj = Math.floor(((z + half) / (2 * half)) * S);
        if (pi < 1 || pj < 1 || pi >= S - 1 || pj >= S - 1) continue;
        if (water && water[(pj * S + pi) * 4] > 100) continue;
        if (!forest(pi, pj)) continue;
        let cnt = 0;
        col[0] = col[1] = col[2] = 0;
        for (let v = -1; v <= 1; v++) {
          for (let u = -1; u <= 1; u++) {
            if (!forest(pi + u, pj + v)) continue;
            const k = ((pj + v) * S + pi + u) * 4;
            col[0] += SRGB[img[k]];
            col[1] += SRGB[img[k + 1]];
            col[2] += SRGB[img[k + 2]];
            cnt++;
          }
        }
        if (cnt < 5) continue;

        const coniferP = 0.42 * (1 - smooth(1400, 2600, d));
        const isCon = hash(i, j, 4) < coniferP;
        let h = isCon ? 14 + hash(i, j, 5) * 12 : 11 + hash(i, j, 5) * 12;
        let r = isCon ? h * (0.17 + hash(i, j, 6) * 0.07) : h * (0.27 + hash(i, j, 6) * 0.12);
        // far out one instance stands for a clump of crowns
        r = Math.max(r, s * (isCon ? 0.36 : 0.56) * (0.85 + hash(i, j, 7) * 0.3));
        const gy = frame.y(x, z, 0);

        // never above the sight line from the eye to pavement behind the tree
        const ang = Math.atan2(dx, -dz);
        const spread = (r + 8) / d;
        let far = 0;
        for (let b = binOf(ang - spread), e = binOf(ang + spread), c = 0; c < BINS; b = (b + 1) % BINS, c++) {
          far = Math.max(far, farPave[b]);
          if (b === e) break;
        }
        if (far > d) {
          let top = gy + h;
          const ux = dx / d, uz = dz / d;
          for (const off of [0, -0.8, 0.8]) {
            // rays through the trunk and both sides of the crown
            const ox = -uz * r * off, oz = ux * r * off;
            for (let k = d + 8; k < far; k += 10) {
              const f = k / d;
              const px = eye.x + (dx + ox) * f, pz = eye.z + (dz + oz) * f;
              if (Math.abs(px) > lim || Math.abs(pz) > lim) break;
              if (!sightPave.get(px, pz)) continue;
              const py = frame.y(px, pz, 1);
              top = Math.min(top, eye.y + (py - eye.y) * (d / k) - 1);
              break;
            }
          }
          h = top - gy;
          if (h < 7) continue;
          r = Math.min(r, h * (isCon ? 0.3 : 0.5));
        }

        const tint = 1.12 + (hash(i, j, 8) - 0.5) * 0.36;
        const warm = (hash(i, j, 9) - 0.5) * 0.25;
        const k3 = 1 / cnt;
        const tree: TreeInst = {
          x,
          y: gy - 0.4,
          z,
          h,
          r,
          yaw: hash(i, j, 10) * Math.PI * 2,
          col: isCon
            ? [col[0] * k3 * tint * 0.8, col[1] * k3 * tint * 0.86, col[2] * k3 * tint * 0.9]
            : [col[0] * k3 * tint * (1 + warm), col[1] * k3 * tint, col[2] * k3 * tint * (1 - warm * 0.5)],
          d,
        };
        (isCon ? conifer : broad).push(tree);
      }
    }
    // nearest first: the camera sits at the eye, so this draws front to back
    const cap = dense ? 36000 : 14000;
    const all = broad.length + conifer.length;
    const byDist = (a: TreeInst, b: TreeInst) => a.d - b.d;
    broad.sort(byDist);
    conifer.sort(byDist);
    if (all > cap) {
      broad.length = Math.round((broad.length * cap) / all);
      conifer.length = Math.round((conifer.length * cap) / all);
    }
    return { broad, conifer };
  }

  private mesh(geo: THREE.BufferGeometry, list: TreeInst[], name: string) {
    const n = list.length;
    const mesh = new THREE.InstancedMesh(geo, this.material, n);
    const col = new Float32Array(n * 3);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3();
    const up = new THREE.Vector3(0, 1, 0);
    list.forEach((t, i) => {
      q.setFromAxisAngle(up, t.yaw);
      m.compose(p.set(t.x, t.y, t.z), q, s.set(t.r, t.h, t.r));
      mesh.setMatrixAt(i, m);
      col[i * 3] = t.col[0];
      col[i * 3 + 1] = t.col[1];
      col[i * 3 + 2] = t.col[2];
    });
    geo.setAttribute('aCol', new THREE.InstancedBufferAttribute(col, 3));
    mesh.instanceMatrix.needsUpdate = true;
    mesh.frustumCulled = false;
    mesh.matrixAutoUpdate = false;
    mesh.name = name;
    return mesh;
  }

  dispose() {
    for (const c of this.group.children) (c as THREE.InstancedMesh).geometry.dispose();
    this.material.dispose();
  }
}
