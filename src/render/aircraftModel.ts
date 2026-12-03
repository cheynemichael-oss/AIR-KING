import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { AircraftType } from '../data/aircraft';
import type { Airline } from '../data/airlines';
import { canvas } from './textures';

// Procedural airliners built from each type's real dimensions. Local frame:
// origin on the ground under the main gear, -z forward, +x right (starboard),
// +y up. Everything for one aircraft shares a single livery atlas:
//   rows   0-255  port side of the fuselage   (nose at the left)
//   rows 256-511  starboard side              (nose at the right, text unmirrored)
//   rows 512-767  fin
//   rows 768-1023 colour swatches (wings, engines, gear, ...)

const SW = { wing: 0, engine: 1, inlet: 2, gear: 3, tire: 4, dark: 5, stab: 6, metal: 7 } as const;
const swatchUv = (k: number): [number, number] => [(k + 0.5) / 8, 0.875];

export interface LightSpot {
  kind: 'navL' | 'navR' | 'tail' | 'beaconTop' | 'beaconBottom' | 'strobeL' | 'strobeR' | 'strobeTail' | 'landL' | 'landR' | 'taxi';
  p: THREE.Vector3;
}

export interface AircraftGeometry {
  body: THREE.BufferGeometry;
  gear: THREE.BufferGeometry;
  props: { p: THREE.Vector3; r: number }[];
  lights: LightSpot[];
  /** belly height above ground (gear down) */
  belly: number;
  /** cabin centreline height */
  hc: number;
  R: number;
  /** distance from the main gear to the nose tip / tail end */
  noseZ: number;
  tailZ: number;
}

class Builder {
  pos: number[] = [];
  uv: number[] = [];
  idx: number[] = [];
  parts: THREE.BufferGeometry[] = [];
  v(x: number, y: number, z: number, u: number, w: number) {
    this.pos.push(x, y, z);
    this.uv.push(u, w);
    return this.pos.length / 3 - 1;
  }
  tri(a: number, b: number, c: number) {
    this.idx.push(a, b, c);
  }
  /** close the current part (normals are computed per part so seams stay crisp) */
  flush() {
    if (!this.idx.length) return;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setIndex(this.idx);
    g.computeVertexNormals();
    this.parts.push(g);
    this.pos = [];
    this.uv = [];
    this.idx = [];
  }
  merge(): THREE.BufferGeometry {
    this.flush();
    const g = mergeGeometries(this.parts)!;
    for (const p of this.parts) p.dispose();
    this.parts = [];
    g.computeBoundingSphere();
    return g;
  }
}

/** Swept, tapered lifting surface with a simple cambered section. */
function surface(
  B: Builder,
  root: { x: number; y: number; z: number; c: number },
  tip: { x: number; y: number; z: number; c: number },
  thick: number,
  uvAt: (x: number, y: number, z: number) => [number, number],
  vertical = false,
) {
  // section outline (chord fraction, thickness fraction)
  const sec: [number, number][] = [
    [0, 0],
    [0.04, 0.55],
    [0.25, 1],
    [0.6, 0.75],
    [1, 0.04],
    [1, -0.04],
    [0.6, -0.3],
    [0.25, -0.5],
    [0.04, -0.3],
  ];
  const ring = (s: typeof root) => {
    const ids: number[] = [];
    for (const [cf, tf] of sec) {
      const t = tf * thick * s.c;
      const x = vertical ? s.x + t : s.x;
      const y = vertical ? s.y : s.y + t;
      const z = s.z + cf * s.c;
      const [u, w] = uvAt(x, y, z);
      ids.push(B.v(x, y, z, u, w));
    }
    return ids;
  };
  const a = ring(root), b = ring(tip);
  const n = sec.length;
  // orientation: keep faces outward whichever way the surface extends (a
  // vertical surface swaps two axes, which flips the handedness)
  const dir = vertical ? Math.sign(tip.y - root.y) : Math.sign(tip.x - root.x);
  const p1 = dir > 0 !== vertical;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    if (p1) {
      B.tri(a[i], a[j], b[i]);
      B.tri(a[j], b[j], b[i]);
    } else {
      B.tri(a[i], b[i], a[j]);
      B.tri(a[j], b[i], b[j]);
    }
  }
  // tip cap
  for (let i = 1; i < n - 1; i++) {
    if (p1) B.tri(b[0], b[i], b[i + 1]);
    else B.tri(b[0], b[i + 1], b[i]);
  }
}

/** Body of revolution along z (nacelles). profile: [z, r] */
function lathe(B: Builder, cx: number, cy: number, z0: number, profile: [number, number][], uv: [number, number], seg = 14) {
  const rings: number[][] = [];
  for (const [z, r] of profile) {
    const ids: number[] = [];
    for (let k = 0; k <= seg; k++) {
      const a = (k / seg) * Math.PI * 2;
      ids.push(B.v(cx + Math.cos(a) * r, cy + Math.sin(a) * r, z0 + z, uv[0], uv[1]));
    }
    rings.push(ids);
  }
  for (let i = 0; i < rings.length - 1; i++) {
    for (let k = 0; k < seg; k++) {
      const a = rings[i][k], b = rings[i][k + 1], c = rings[i + 1][k], d = rings[i + 1][k + 1];
      B.tri(a, b, c);
      B.tri(b, d, c);
    }
  }
}

function disc(B: Builder, cx: number, cy: number, z: number, r: number, uv: [number, number], facing: -1 | 1, seg = 14) {
  const c = B.v(cx, cy, z, uv[0], uv[1]);
  const ids: number[] = [];
  for (let k = 0; k <= seg; k++) {
    const a = (k / seg) * Math.PI * 2;
    ids.push(B.v(cx + Math.cos(a) * r, cy + Math.sin(a) * r, z, uv[0], uv[1]));
  }
  for (let k = 0; k < seg; k++) {
    if (facing < 0) B.tri(c, ids[k + 1], ids[k]);
    else B.tri(c, ids[k], ids[k + 1]);
  }
}

function box(B: Builder, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, uv: [number, number]) {
  const p = [
    [x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0],
    [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1],
  ].map(([x, y, z]) => B.v(x, y, z, uv[0], uv[1]));
  const f = [
    [0, 2, 1], [0, 3, 2], // -z
    [4, 5, 6], [4, 6, 7], // +z
    [0, 1, 5], [0, 5, 4], // -y
    [3, 6, 2], [3, 7, 6], // +y
    [0, 4, 7], [0, 7, 3], // -x
    [1, 2, 6], [1, 6, 5], // +x
  ];
  for (const [a, b, c] of f) B.tri(p[a], p[b], p[c]);
}

/** Cylinder between two points (gear struts), radius r. */
function strut(B: Builder, a: THREE.Vector3, b: THREE.Vector3, r: number, uv: [number, number], seg = 8) {
  const axis = new THREE.Vector3().subVectors(b, a);
  const L = axis.length();
  axis.normalize();
  const up = Math.abs(axis.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
  const u = new THREE.Vector3().crossVectors(axis, up).normalize();
  const w = new THREE.Vector3().crossVectors(axis, u);
  const ra: number[] = [], rb: number[] = [];
  for (let k = 0; k <= seg; k++) {
    const t = (k / seg) * Math.PI * 2;
    const o = u.clone().multiplyScalar(Math.cos(t) * r).addScaledVector(w, Math.sin(t) * r);
    ra.push(B.v(a.x + o.x, a.y + o.y, a.z + o.z, uv[0], uv[1]));
    rb.push(B.v(a.x + o.x + axis.x * L, a.y + o.y + axis.y * L, a.z + o.z + axis.z * L, uv[0], uv[1]));
  }
  for (let k = 0; k < seg; k++) {
    B.tri(ra[k], ra[k + 1], rb[k]);
    B.tri(ra[k + 1], rb[k + 1], rb[k]);
  }
}

/** Wheel: short cylinder along x. */
function wheel(B: Builder, x: number, y: number, z: number, r: number, w: number) {
  const seg = 12;
  const tire = swatchUv(SW.tire);
  const ids: number[][] = [[], []];
  for (const s of [0, 1]) {
    const xx = x + (s - 0.5) * w;
    for (let k = 0; k <= seg; k++) {
      const a = (k / seg) * Math.PI * 2;
      ids[s].push(B.v(xx, y + Math.sin(a) * r, z + Math.cos(a) * r, tire[0], tire[1]));
    }
  }
  for (let k = 0; k < seg; k++) {
    B.tri(ids[0][k], ids[1][k], ids[0][k + 1]);
    B.tri(ids[0][k + 1], ids[1][k], ids[1][k + 1]);
  }
  const hub = swatchUv(SW.gear);
  for (const s of [0, 1]) {
    const xx = x + (s - 0.5) * w;
    const c = B.v(xx, y, z, hub[0], hub[1]);
    for (let k = 0; k < seg; k++) {
      if (s === 0) B.tri(c, ids[0][k], ids[0][k + 1]);
      else B.tri(c, ids[1][k + 1], ids[1][k]);
    }
  }
}

const cache = new Map<string, AircraftGeometry>();

export function aircraftGeometry(t: AircraftType): AircraftGeometry {
  const hit = cache.get(t.icao);
  if (hit) return hit;
  const L = t.length;
  const R = t.fuse / 2;
  const ga = t.engines.mount === 'nose' || t.wake === 'SMALL';
  const belly = Math.max(0.35, t.height * 0.115);
  const hc = belly + R;
  const zN = -(t.wheelbase + t.noseGear);
  const zT = L + zN;
  const ln = Math.min(0.22, ((ga ? 1.4 : 1.75) * t.fuse) / L);
  const lt = Math.min(0.34, ((ga ? 3.2 : 2.9) * t.fuse) / L);
  const radius = (f: number) => {
    if (f < ln) {
      const k = 1 - f / ln;
      return R * Math.sqrt(Math.max(0, 1 - k * k));
    }
    if (f > 1 - lt) {
      const k = (f - (1 - lt)) / lt;
      return R * (1 - 0.9 * Math.pow(k, 1.35));
    }
    return R;
  };
  const centerY = (f: number) => {
    if (f < ln) {
      const k = 1 - f / ln;
      return hc - R * 0.28 * k * k;
    }
    if (f > 1 - lt) return hc + (R - radius(f)) * 0.82;
    return hc;
  };
  const B = new Builder();

  // ---- fuselage: two half shells with their own UVs
  const fs: number[] = [];
  for (let i = 0; i <= 12; i++) fs.push(ln * Math.pow(i / 12, 1.7));
  for (let i = 1; i <= 5; i++) fs.push(ln + ((1 - lt - ln) * i) / 5);
  for (let i = 1; i <= 10; i++) fs.push(1 - lt + (lt * i) / 10);
  const M = 12;
  for (const side of [-1, 1]) {
    const rows: number[][] = [];
    for (const f of fs) {
      const r = Math.max(radius(f), 0.002);
      const cy = centerY(f);
      const z = zN + f * L;
      const ids: number[] = [];
      for (let j = 0; j <= M; j++) {
        const a = -Math.PI / 2 + (Math.PI * j) / M;
        const x = side * r * Math.cos(a);
        const y = cy + r * 1.03 * Math.sin(a);
        const yn = Math.min(1, Math.max(0, (y - (hc - R)) / (2 * R)));
        const u = side < 0 ? f : 1 - f;
        const v = side < 0 ? 0.25 * (1 - yn) : 0.25 + 0.25 * (1 - yn);
        ids.push(B.v(x, y, z, u * 0.998 + 0.001, v));
      }
      rows.push(ids);
    }
    for (let k = 0; k < rows.length - 1; k++) {
      for (let j = 0; j < M; j++) {
        const a = rows[k][j], b = rows[k][j + 1], c = rows[k + 1][j], d = rows[k + 1][j + 1];
        if (side > 0) {
          B.tri(a, b, c);
          B.tri(b, d, c);
        } else {
          B.tri(a, c, b);
          B.tri(b, c, d);
        }
      }
    }
    B.flush();
  }

  // ---- wings
  const w = t.wing;
  const high = !!w.high;
  const rootX = R * 0.55;
  const rootY = high ? hc + R * 0.82 : hc - R * 0.52;
  const rootZ = zN + w.pos * L;
  const half = t.span / 2;
  const sweep = Math.tan((w.sweep * 1.08 * Math.PI) / 180);
  const dih = Math.tan((w.dihedral * Math.PI) / 180);
  const tipY = rootY + (half - rootX) * dih;
  const tipZ = rootZ + (half - rootX) * sweep + (w.root - w.tip) * 0.25;
  const wingUv = (): [number, number] => swatchUv(SW.wing);
  for (const side of [-1, 1]) {
    surface(B, { x: side * rootX, y: rootY, z: rootZ, c: w.root }, { x: side * half, y: tipY, z: tipZ, c: w.tip }, 0.075, wingUv);
    // wingtip devices
    if (w.winglet === 'blended' || w.winglet === 'sharklet') {
      const hgt = Math.max(1.2, t.span * 0.06);
      surface(
        B,
        { x: side * half, y: tipY, z: tipZ + w.tip * 0.05, c: w.tip * 0.85 },
        { x: side * (half + hgt * 0.18), y: tipY + hgt, z: tipZ + w.tip * 0.75, c: w.tip * 0.3 },
        0.06,
        wingUv,
        true,
      );
    }
  }
  B.flush();
  // wing-to-body fairing
  if (!ga) {
    lathe(
      B,
      0,
      hc - R * 0.62,
      rootZ - w.root * 0.15,
      [
        [0, 0.05],
        [w.root * 0.25, R * 0.62],
        [w.root * 0.9, R * 0.66],
        [w.root * 1.35, 0.05],
      ],
      swatchUv(SW.stab),
      12,
    );
    B.flush();
  }

  // ---- tail
  const tl = t.tail;
  const finRootC = tl.finChord;
  const finRootZ = zT - finRootC - Math.max(0.4, L * 0.012);
  const fRoot = (finRootZ + finRootC * 0.35 - zN) / L;
  const finRootY = centerY(Math.min(1, fRoot)) + radius(Math.min(1, fRoot)) * 0.92;
  const finTipY = finRootY + tl.fin;
  const finSweep = Math.tan(((ga ? 30 : 40) * Math.PI) / 180);
  const finTipZ = finRootZ + tl.fin * finSweep;
  const finTipC = finRootC * (tl.t ? 0.62 : 0.42);
  const finUv = (_x: number, y: number, z: number): [number, number] => {
    const u = Math.min(0.999, Math.max(0.001, (z - finRootZ) / (finTipZ + finTipC - finRootZ)));
    const yn = Math.min(1, Math.max(0, (y - finRootY) / tl.fin));
    return [u, 0.5 + 0.25 * (1 - yn) * 0.995 + 0.001];
  };
  surface(B, { x: 0, y: finRootY - 0.3, z: finRootZ, c: finRootC }, { x: 0, y: finTipY, z: finTipZ, c: finTipC }, 0.06, finUv, true);
  B.flush();
  const hsHalf = tl.hspan / 2;
  const hsRootC = Math.max(1.0, finRootC * (ga ? 0.75 : 0.72));
  const hsTipC = hsRootC * 0.42;
  let hsRootZ: number, hsY: number;
  if (tl.t) {
    hsRootZ = finTipZ + finTipC * 0.05;
    hsY = finTipY - 0.05;
  } else {
    hsRootZ = zT - hsRootC - Math.max(0.3, L * 0.03);
    const f = (hsRootZ + hsRootC * 0.4 - zN) / L;
    hsY = centerY(Math.min(1, f)) + R * 0.05;
  }
  const hsSweep = Math.tan(((ga ? 5 : 32) * Math.PI) / 180);
  const stabUv = (): [number, number] => swatchUv(SW.stab);
  for (const side of [-1, 1]) {
    surface(
      B,
      { x: side * (tl.t ? 0.1 : radius(0.96) * 0.5), y: hsY, z: hsRootZ, c: hsRootC },
      { x: side * hsHalf, y: hsY + hsHalf * (tl.t ? 0 : 0.08), z: hsRootZ + hsHalf * hsSweep, c: hsTipC },
      0.06,
      stabUv,
    );
  }
  B.flush();

  // ---- engines
  const e = t.engines;
  const props: { p: THREE.Vector3; r: number }[] = [];
  const nac = swatchUv(SW.engine);
  const inlet = swatchUv(SW.inlet);
  const wingYAt = (x: number) => rootY + (Math.abs(x) - rootX) * dih;
  const wingLeAt = (x: number) => rootZ + (Math.abs(x) - rootX) * sweep;
  if (e.mount === 'wing') {
    const d = e.dia, len = e.len;
    for (const y of e.y) {
      for (const side of [-1, 1]) {
        const x = side * y;
        const le = wingLeAt(x);
        const z0 = le - len * 0.62;
        const cy = wingYAt(x) - d * 0.55 - 0.1;
        lathe(
          B,
          x,
          cy,
          z0,
          [
            [0, d * 0.44],
            [0.06 * len, d * 0.5],
            [0.45 * len, d * 0.5],
            [0.82 * len, d * 0.4],
            [len, d * 0.3],
            [len * 1.02, d * 0.22],
            [len * 1.18, d * 0.04],
          ],
          nac,
        );
        disc(B, x, cy, z0 + 0.15, d * 0.44, inlet, -1);
        // pylon
        box(B, x - 0.12, cy + d * 0.35, z0 + len * 0.3, x + 0.12, wingYAt(x) + 0.05, le + 1.2, nac);
      }
    }
    B.flush();
  } else if (e.mount === 'tail') {
    const d = e.dia, len = e.len;
    for (const side of [-1, 1]) {
      const z0 = finRootZ - len * 0.55;
      const f = (z0 + len * 0.5 - zN) / L;
      const x = side * (radius(Math.min(1, f)) + d * 0.6);
      const cy = centerY(Math.min(1, f)) + R * 0.32;
      lathe(
        B,
        x,
        cy,
        z0,
        [
          [0, d * 0.45],
          [0.08 * len, d * 0.5],
          [0.7 * len, d * 0.48],
          [len, d * 0.34],
          [len * 1.1, d * 0.06],
        ],
        nac,
      );
      disc(B, x, cy, z0 + 0.12, d * 0.44, inlet, -1);
      box(B, Math.min(x, side * R * 0.5), cy - 0.2, z0 + len * 0.3, Math.max(x, side * R * 0.5), cy + 0.2, z0 + len * 0.75, nac);
    }
    B.flush();
  } else if (e.mount === 'prop') {
    const d = e.dia, len = e.len;
    for (const y of e.y) {
      for (const side of [-1, 1]) {
        const x = side * y;
        const le = wingLeAt(x);
        const z0 = le - len * 0.35;
        const cy = high ? wingYAt(x) - d * 0.2 : wingYAt(x) + d * 0.15;
        lathe(
          B,
          x,
          cy,
          z0,
          [
            [0, 0.05],
            [0.04 * len, d * 0.3],
            [0.12 * len, d * 0.5],
            [0.6 * len, d * 0.5],
            [len, d * 0.2],
            [len * 1.05, 0.03],
          ],
          nac,
        );
        props.push({ p: new THREE.Vector3(x, cy, z0 - 0.05), r: (t.props ?? d * 2) / 2 });
      }
    }
    B.flush();
  } else if (e.mount === 'nose') {
    props.push({ p: new THREE.Vector3(0, centerY(0.001), zN - 0.08), r: (t.props ?? 1.9) / 2 });
  }
  // GA struts for high-wing singles
  if (high && ga && e.mount === 'nose') {
    for (const side of [-1, 1]) {
      strut(B, new THREE.Vector3(side * R * 0.9, hc - R * 0.4, rootZ + w.root * 0.3), new THREE.Vector3(side * half * 0.5, rootY - 0.05, rootZ + w.root * 0.3), 0.05, swatchUv(SW.wing), 6);
    }
    B.flush();
  }
  const body = B.merge();

  // ---- landing gear (separate so it can retract)
  const G = new Builder();
  const gearUv = swatchUv(SW.gear);
  const wr = ga ? 0.22 : 0.2 + 0.0075 * L;
  const ww = ga ? 0.14 : wr * 0.62;
  const track = ga ? Math.max(2.3, t.span * 0.22) : Math.max(2.6, t.span * 0.205);
  const heavy = t.wake === 'HEAVY' || t.wake === 'SUPER';
  for (const side of [-1, 1]) {
    const gx = side * track / 2;
    const top = high ? hc - R * 0.6 : rootY + 0.1;
    strut(G, new THREE.Vector3(gx, wr, 0), new THREE.Vector3(gx, top, 0.15), ga ? 0.05 : Math.max(0.09, wr * 0.22), gearUv);
    if (ga) wheel(G, gx, wr, 0, wr, ww);
    else if (heavy) {
      box(G, gx - 0.12, wr - 0.12, -1.0, gx + 0.12, wr + 0.12, 1.0, gearUv);
      for (const dz of [-0.85, 0.85]) for (const dx of [-0.42, 0.42]) wheel(G, gx + dx * (wr * 1.4), wr, dz, wr, ww);
    } else for (const dx of [-0.38, 0.38]) wheel(G, gx + dx * (wr * 1.3), wr, 0, wr, ww);
  }
  const nwr = wr * (ga ? 0.85 : 0.72);
  const zNg = -t.wheelbase;
  strut(G, new THREE.Vector3(0, nwr, zNg), new THREE.Vector3(0, centerY(Math.max(0, (zNg - zN) / L)) - R * 0.7, zNg - 0.2), ga ? 0.04 : Math.max(0.07, nwr * 0.22), gearUv);
  if (ga) wheel(G, 0, nwr, zNg, nwr, ww * 0.9);
  else for (const dx of [-0.3, 0.3]) wheel(G, dx * nwr * 1.5, nwr, zNg, nwr, ww * 0.9);
  const gear = G.merge();

  // ---- light positions
  const tipZl = tipZ + w.tip * 0.15;
  const lights: LightSpot[] = [
    { kind: 'navL', p: new THREE.Vector3(-half - 0.05, tipY + 0.05, tipZl) },
    { kind: 'navR', p: new THREE.Vector3(half + 0.05, tipY + 0.05, tipZl) },
    { kind: 'strobeL', p: new THREE.Vector3(-half - 0.05, tipY + 0.1, tipZl + 0.3) },
    { kind: 'strobeR', p: new THREE.Vector3(half + 0.05, tipY + 0.1, tipZl + 0.3) },
    { kind: 'tail', p: new THREE.Vector3(0, centerY(1) + 0.1, zT + 0.05) },
    { kind: 'strobeTail', p: new THREE.Vector3(0, centerY(1) + 0.25, zT) },
    { kind: 'beaconTop', p: new THREE.Vector3(0, hc + R * 1.04 + 0.12, zN + L * 0.45) },
    { kind: 'beaconBottom', p: new THREE.Vector3(0, hc - R * 1.03 - 0.1, zN + L * 0.55) },
    { kind: 'landL', p: new THREE.Vector3(-(rootX + R * 0.8), rootY, rootZ - 0.2) },
    { kind: 'landR', p: new THREE.Vector3(rootX + R * 0.8, rootY, rootZ - 0.2) },
    { kind: 'taxi', p: new THREE.Vector3(0, nwr * 2.2, zNg - 0.3) },
  ];
  const out: AircraftGeometry = { body, gear, props, lights, belly, hc, R, noseZ: zN, tailZ: zT };
  cache.set(t.icao, out);
  return out;
}

// ------------------------------------------------------------------ liveries

const liveryCache = new Map<string, THREE.CanvasTexture>();

const GA_SCHEMES = [
  { body: '#f4f4f2', belly: '#f4f4f2', tail: '#9b1d20', accent: '#1d3557' },
  { body: '#fbfbf8', belly: '#fbfbf8', tail: '#1d4e89', accent: '#c9a227' },
  { body: '#f2f2ee', belly: '#f2f2ee', tail: '#2a6f4e', accent: '#d4a017' },
];

/** Paint a livery atlas for an airline on a type (window pitch etc. depend on the type). */
export function liveryTexture(t: AircraftType, al: Airline | null, variant = 0): THREE.CanvasTexture {
  const key = `${t.icao}/${al?.code ?? 'GA' + (variant % GA_SCHEMES.length)}`;
  const hit = liveryCache.get(key);
  if (hit) return hit;
  const W = 1024, H = 1024;
  const [c, g] = canvas(W, H);
  const scheme = al ?? { ...GA_SCHEMES[variant % GA_SCHEMES.length], name: '', style: 'stripe' as const, cargo: false, code: '', tel: '' };
  const L = t.length;
  const geo = aircraftGeometry(t);
  const R = geo.R;
  const pxPerM = W / L;
  const ga = t.wake === 'SMALL';
  const cargo = !!(al as Airline | null)?.cargo;
  // canvas y for a height fraction yn (0 belly .. 1 crown) inside a 256-row band
  const Y = (band: number, yn: number) => band * 256 + (1 - yn) * 256;

  const side = (band: number, mirror: boolean) => {
    const X = (u: number) => (mirror ? (1 - u) * W : u * W);
    const rect = (u0: number, u1: number, y0: number, y1: number, col: string) => {
      g.fillStyle = col;
      const a = X(u0), b = X(u1);
      g.fillRect(Math.min(a, b), Y(band, y1), Math.abs(b - a), Y(band, y0) - Y(band, y1));
    };
    g.fillStyle = scheme.body;
    g.fillRect(0, band * 256, W, 256);
    const finStart = 1 - (t.tail.finChord + L * 0.02) / L;
    switch (scheme.style) {
      case 'belly':
        rect(0, 1, 0, 0.4, scheme.belly);
        rect(0.02, 0.99, 0.4, 0.43, scheme.accent);
        break;
      case 'stripe':
        rect(0.03, 1, 0.44, 0.5, scheme.tail);
        rect(0.03, 1, 0.38, 0.42, scheme.accent);
        if (scheme.belly !== scheme.body) rect(0, 1, 0, 0.25, scheme.belly);
        break;
      case 'swoosh': {
        rect(0, 1, 0, 0.22, scheme.belly);
        g.fillStyle = scheme.tail;
        g.beginPath();
        const steps = 24;
        for (let i = 0; i <= steps; i++) {
          const u = 0.45 + (0.55 * i) / steps;
          const yn = 0.15 + Math.pow(i / steps, 1.8) * 0.85;
          const x = X(u), y = Y(band, yn);
          if (i === 0) g.moveTo(x, y);
          else g.lineTo(x, y);
        }
        g.lineTo(X(1), Y(band, 0));
        g.lineTo(X(0.45), Y(band, 0));
        g.closePath();
        g.fill();
        g.strokeStyle = scheme.accent;
        g.lineWidth = 10;
        g.beginPath();
        for (let i = 0; i <= steps; i++) {
          const u = 0.4 + (0.6 * i) / steps;
          const yn = 0.2 + Math.pow(i / steps, 1.8) * 0.82;
          const x = X(u), y = Y(band, yn);
          if (i === 0) g.moveTo(x, y);
          else g.lineTo(x, y);
        }
        g.stroke();
        break;
      }
      case 'nose':
        rect(0, 0.12, 0, 1, scheme.tail);
        rect(0, 1, 0, 0.3, scheme.belly);
        break;
      case 'tailonly':
        rect(finStart - 0.02, 1, 0.45, 1, scheme.tail);
        break;
    }
    // cabin windows
    if (!cargo) {
      const first = (ga ? 1.6 : 4.2 + t.noseGear * 0.5) / L;
      const last = 1 - (ga ? 2.8 : t.fuse * 2.4) / L;
      const pitch = ga ? 0.9 : 0.53;
      const ww = Math.max(2, (ga ? 0.55 : 0.24) * pxPerM);
      const wh = (ga ? 0.32 : 0.34) / (2 * R);
      const yc = ga ? 0.62 : 0.6;
      g.fillStyle = '#101722';
      const overwing = t.wing.pos + (t.wing.root * 0.4) / L;
      for (let u = first; u < last; u += pitch / L) {
        if (!ga && Math.abs(u - overwing) < 0.012) continue;
        const x = X(u);
        g.beginPath();
        g.roundRect(x - ww / 2, Y(band, yc + wh / 2), ww, (wh * 256) | 0 || 2, ww * 0.35);
        g.fill();
      }
      // doors
      g.strokeStyle = 'rgba(40,40,40,0.55)';
      g.lineWidth = 2;
      const door = (u: number, wM: number) => {
        const x = X(u);
        const dw = wM * pxPerM;
        g.strokeRect(x - dw / 2, Y(band, 0.85), dw, Y(band, 0.2) - Y(band, 0.85));
      };
      if (!ga) {
        door(first - 1.6 / L, 0.85);
        door(last + 0.9 / L, 0.8);
        if (L > 45) door(0.42, 0.95);
      }
    }
    // cockpit windscreen
    g.fillStyle = '#0b0f16';
    const cs = (ga ? 1.4 : 1.9) / L, ce = (ga ? 2.4 : 3.6) / L;
    g.beginPath();
    g.moveTo(X(cs), Y(band, 0.63));
    g.lineTo(X(ce), Y(band, 0.66));
    g.lineTo(X(ce), Y(band, 0.78));
    g.lineTo(X(cs + 0.25 / L), Y(band, 0.74));
    g.closePath();
    g.fill();
    // titles
    if (al && !ga) {
      g.save();
      g.fillStyle = scheme.style === 'tailonly' || scheme.body === scheme.tail ? scheme.tail : scheme.tail;
      const fontPx = Math.min(64, Math.max(18, 1.0 * pxPerM * 1.4));
      g.font = `bold ${fontPx}px "Helvetica Neue", Arial, sans-serif`;
      g.textBaseline = 'middle';
      const txt = al.name.toUpperCase();
      const u0 = 0.16, u1 = 0.5;
      const tw = Math.min(g.measureText(txt).width, (u1 - u0) * W);
      const xc = (X(u0) + X(u1)) / 2;
      g.fillText(txt, xc - tw / 2, Y(band, 0.78), (u1 - u0) * W);
      g.restore();
    }
  };
  side(0, false);
  side(1, true);

  // fin (rows 512-767)
  g.fillStyle = scheme.tail;
  g.fillRect(0, 512, W, 256);
  g.fillStyle = scheme.accent;
  const cx = W * 0.58, cy = 512 + 128;
  g.save();
  g.translate(cx, cy);
  switch ((al?.code ?? 'GA').charCodeAt(0) % 4) {
    case 0:
      g.beginPath();
      g.arc(0, 0, 70, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = scheme.tail;
      g.beginPath();
      g.arc(18, -10, 52, 0, Math.PI * 2);
      g.fill();
      break;
    case 1:
      for (let i = 0; i < 3; i++) {
        g.beginPath();
        g.moveTo(-120 + i * 70, 90);
        g.lineTo(-40 + i * 70, -90);
        g.lineTo(-10 + i * 70, -90);
        g.lineTo(-90 + i * 70, 90);
        g.closePath();
        g.fill();
      }
      break;
    case 2: {
      g.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
        const r = i % 2 === 0 ? 80 : 34;
        g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      g.closePath();
      g.fill();
      break;
    }
    default:
      g.fillRect(-200, -18, 400, 36);
      g.fillRect(-200, 34, 400, 14);
  }
  g.restore();

  // swatches (rows 768-1023)
  const sw = ['#c3c7cc', al ? (al.style === 'tailonly' || al.style === 'stripe' ? '#d9dde2' : scheme.tail) : '#d0d0d0', '#1b1d20', '#9ea3a8', '#151515', '#0b0f16', '#c3c7cc', '#8c939a'];
  if (al?.code === 'TSX') sw[0] = sw[6] = '#3a3a3c';
  sw.forEach((col, k) => {
    g.fillStyle = col;
    g.fillRect((k * W) / 8, 768, W / 8, 256);
  });

  const tex = new THREE.CanvasTexture(c);
  tex.flipY = false;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  liveryCache.set(key, tex);
  return tex;
}

/** Soft top-down silhouette used as a contact shadow under every aircraft. */
let shadowTex: THREE.CanvasTexture | null = null;
export function shadowTexture(): THREE.CanvasTexture {
  if (shadowTex) return shadowTex;
  const S = 256;
  const [c, g] = canvas(S, S);
  g.fillStyle = '#fff';
  g.fillRect(0, 0, S, S);
  g.filter = 'blur(5px)';
  g.fillStyle = '#000';
  // fuselage (nose at top)
  g.beginPath();
  g.roundRect(S * 0.46, S * 0.04, S * 0.08, S * 0.92, S * 0.04);
  g.fill();
  // wings
  g.beginPath();
  g.moveTo(S * 0.5, S * 0.36);
  g.lineTo(S * 0.02, S * 0.6);
  g.lineTo(S * 0.02, S * 0.64);
  g.lineTo(S * 0.5, S * 0.56);
  g.lineTo(S * 0.98, S * 0.64);
  g.lineTo(S * 0.98, S * 0.6);
  g.closePath();
  g.fill();
  // stabiliser
  g.beginPath();
  g.moveTo(S * 0.5, S * 0.84);
  g.lineTo(S * 0.33, S * 0.94);
  g.lineTo(S * 0.67, S * 0.94);
  g.closePath();
  g.fill();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  shadowTex = t;
  return t;
}
