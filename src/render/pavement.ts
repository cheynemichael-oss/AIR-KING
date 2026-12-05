import * as THREE from 'three';
import type { AirportOsm, TerrainPatchData } from '../data/types';
import type { AirportModel, GNode } from '../sim/airport';
import type { Environment } from './environment';
import type { WorldFrame } from './frame';
import { canvas } from './textures';
import { FILTER_GLSL, LIGHT_GLSL, NOISE_GLSL, PAVEMENT_VERT } from './shaderlib';

/** Pavement sits this far above the (sunk) terrain surface. */
export const PAVE_LIFT = 0.05;
/** Terrain under pavement is lowered by this much so it can never poke through. */
export const PAVE_SINK = 0.7;

// ---------------------------------------------------------------- raster mask

/** Raster of the paved area (4 m cells) over the inner terrain patch. */
export class GridMask {
  readonly n: number;
  readonly data: Uint8Array;
  constructor(
    readonly half = 4000,
    readonly cell = 4,
  ) {
    this.n = Math.ceil((2 * half) / cell);
    this.data = new Uint8Array(this.n * this.n);
  }

  private ci(v: number) {
    return Math.floor((v + this.half) / this.cell);
  }

  get(x: number, z: number) {
    return this.val(x, z) !== 0;
  }

  /** The value stored for the cell under (x,z): 0 outside. */
  val(x: number, z: number) {
    const i = this.ci(x), j = this.ci(z);
    if (i < 0 || j < 0 || i >= this.n || j >= this.n) return 0;
    return this.data[j * this.n + i];
  }

  fillCapsule(ax: number, az: number, bx: number, bz: number, r: number) {
    const n = this.n, c = this.cell, h = this.half;
    const i0 = Math.max(0, this.ci(Math.min(ax, bx) - r)), i1 = Math.min(n - 1, this.ci(Math.max(ax, bx) + r));
    const j0 = Math.max(0, this.ci(Math.min(az, bz) - r)), j1 = Math.min(n - 1, this.ci(Math.max(az, bz) + r));
    const vx = bx - ax, vz = bz - az;
    const L2 = vx * vx + vz * vz || 1e-9;
    const r2 = r * r;
    for (let j = j0; j <= j1; j++) {
      const pz = -h + (j + 0.5) * c;
      for (let i = i0; i <= i1; i++) {
        const px = -h + (i + 0.5) * c;
        let t = ((px - ax) * vx + (pz - az) * vz) / L2;
        t = t < 0 ? 0 : t > 1 ? 1 : t;
        const dx = px - ax - vx * t, dz = pz - az - vz * t;
        if (dx * dx + dz * dz <= r2) this.data[j * n + i] = 1;
      }
    }
  }

  /** Even-odd scanline fill of one or more rings (flat x,z arrays). */
  fillPolygon(rings: ArrayLike<number>[], v = 1) {
    const n = this.n, c = this.cell, h = this.half;
    let zmin = Infinity, zmax = -Infinity;
    for (const r of rings) for (let k = 1; k < r.length; k += 2) (zmin = Math.min(zmin, r[k])), (zmax = Math.max(zmax, r[k]));
    const j0 = Math.max(0, this.ci(zmin)), j1 = Math.min(n - 1, this.ci(zmax));
    const xs: number[] = [];
    for (let j = j0; j <= j1; j++) {
      const z = -h + (j + 0.5) * c;
      xs.length = 0;
      for (const r of rings) {
        const m = r.length;
        for (let a = 0, b = m - 2; a < m; b = a, a += 2) {
          const za = r[a + 1], zb = r[b + 1];
          if (za > z !== zb > z) xs.push(r[a] + ((z - za) / (zb - za)) * (r[b] - r[a]));
        }
      }
      xs.sort((p, q) => p - q);
      for (let k = 0; k + 1 < xs.length; k += 2) {
        const i0 = Math.max(0, Math.ceil((xs[k] + h) / c - 0.5)), i1 = Math.min(n - 1, Math.floor((xs[k + 1] + h) / c - 0.5));
        for (let i = i0; i <= i1; i++) this.data[j * n + i] = v;
      }
    }
  }

  /** Square dilation by `k` cells (separable running window). */
  dilate(k: number): GridMask {
    const n = this.n;
    const tmp = new Uint8Array(n * n);
    const out = new GridMask(this.half, this.cell);
    for (let j = 0; j < n; j++) {
      const row = j * n;
      let cnt = 0;
      for (let i = 0; i < Math.min(n, k); i++) cnt += this.data[row + i];
      for (let i = 0; i < n; i++) {
        if (i + k < n) cnt += this.data[row + i + k];
        if (i - k - 1 >= 0) cnt -= this.data[row + i - k - 1];
        tmp[row + i] = cnt > 0 ? 1 : 0;
      }
    }
    for (let i = 0; i < n; i++) {
      let cnt = 0;
      for (let j = 0; j < Math.min(n, k); j++) cnt += tmp[j * n + i];
      for (let j = 0; j < n; j++) {
        if (j + k < n) cnt += tmp[(j + k) * n + i];
        if (j - k - 1 >= 0) cnt -= tmp[(j - k - 1) * n + i];
        out.data[j * n + i] = cnt > 0 ? 1 : 0;
      }
    }
    return out;
  }
}

// ---------------------------------------------------------- imagery sampling

const SRGB_LUT = new Float32Array(256).map((_, i) => {
  const c = i / 255;
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
});

/**
 * Reads the aerial photo under the airfield so our crisp pavement takes on the
 * real colours (concrete vs asphalt, weathering, patches) of that airport.
 */
export class OrthoSampler {
  private data: Uint8ClampedArray | null = null;
  private size = 1024;
  private half = 4000;

  constructor(patch: TerrainPatchData | undefined) {
    if (!patch?.ortho) return;
    try {
      const S = this.size;
      const [, g] = canvas(S, S);
      g.drawImage(patch.ortho as CanvasImageSource, 0, 0, S, S);
      this.data = g.getImageData(0, 0, S, S).data;
      this.half = patch.half;
    } catch {
      this.data = null;
    }
  }

  private px(x: number, z: number, out: number[]) {
    const d = this.data!;
    const S = this.size;
    const i = Math.min(S - 1, Math.max(0, Math.floor(((x + this.half) / (2 * this.half)) * S)));
    const j = Math.min(S - 1, Math.max(0, Math.floor(((z + this.half) / (2 * this.half)) * S)));
    const k = (j * S + i) * 4;
    out[0] = SRGB_LUT[d[k]];
    out[1] = SRGB_LUT[d[k + 1]];
    out[2] = SRGB_LUT[d[k + 2]];
    return out;
  }

  /**
   * Linear RGB at (x, z): the median (by luminance) of five taps `spread` apart,
   * which rejects aircraft and vehicles that happen to be in the photo.
   */
  sample(x: number, z: number, spread: number, fallback: [number, number, number], out: [number, number, number]) {
    if (!this.data) {
      out[0] = fallback[0];
      out[1] = fallback[1];
      out[2] = fallback[2];
      return out;
    }
    const taps: number[][] = [];
    const o = [
      [0, 0],
      [spread, 0],
      [-spread, 0],
      [0, spread],
      [0, -spread],
    ];
    for (const [dx, dz] of o) taps.push(this.px(x + dx, z + dz, [0, 0, 0]));
    taps.sort((a, b) => a[0] * 0.3 + a[1] * 0.59 + a[2] * 0.11 - (b[0] * 0.3 + b[1] * 0.59 + b[2] * 0.11));
    const m = taps[2];
    // keep the photo's tone but hold it to plausible pavement brightness and
    // mute the colour, so grass or shadow under slightly misaligned map data
    // can't turn a taxiway green or black
    const lum = m[0] * 0.3 + m[1] * 0.59 + m[2] * 0.11;
    const L = Math.min(0.4, Math.max(0.045, lum));
    for (let c = 0; c < 3; c++) {
      const tinted = lum > 1e-4 ? (m[c] / lum) * L : L;
      out[c] = L + (tinted - L) * 0.3;
    }
    return out;
  }
}

// ------------------------------------------------------------- layout

export interface PaveSeg {
  ax: number;
  az: number;
  bx: number;
  bz: number;
  w: number;
  kind: 'taxiway' | 'taxilane' | 'stopway';
  ref: string;
  way: number;
}

interface Branch {
  dx: number;
  dz: number;
  w: number;
  ang: number;
  len: number;
  paved: boolean;
}

export interface Fillet {
  /** corner where the two pavement edges meet */
  cx: number;
  cz: number;
  /** the junction node */
  nx: number;
  nz: number;
  /** outline: P1, bezier..., P2 (the fan is C + these) */
  pts: number[];
}

export const TAXIWAY_W = 23;
export const TAXILANE_W = 18;

/** Width of an OSM way's pavement. */
export function wayWidth(k: string, w: number, rwyW = 45) {
  if (w > 0) return w;
  return k === 'taxiway' ? TAXIWAY_W : k === 'stopway' ? rwyW : TAXILANE_W;
}

/**
 * Where the pavement is: taxiway strips with filleted junctions, apron
 * polygons and runway rectangles (with shoulders). Shared by the terrain (to
 * sink the ground under it), the meshes and the lights.
 */
export class PavementLayout {
  readonly mask = new GridMask();
  readonly segs: PaveSeg[] = [];
  readonly fillets: Fillet[] = [];
  /**
   * Apron polygons. `airside` marks a map polygon that outlines the whole
   * paved airside, runway and taxiways included, with the grass cut out.
   */
  readonly aprons: { rings: number[][]; airside?: boolean }[] = [];
  readonly apronPoles: { x: number; z: number }[] = [];
  readonly nodeW = new Map<number, number>();

  constructor(
    readonly osm: AirportOsm,
    readonly model: AirportModel,
  ) {
    const nodes = osm.nodes;
    const branches = new Map<number, Branch[]>();
    const addBranch = (n: number, m: number, w: number, paved: boolean) => {
      const dx = nodes[2 * m] - nodes[2 * n], dz = nodes[2 * m + 1] - nodes[2 * n + 1];
      const L = Math.hypot(dx, dz);
      if (L < 0.5) return;
      let arr = branches.get(n);
      if (!arr) branches.set(n, (arr = []));
      arr.push({ dx: dx / L, dz: dz / L, w, ang: Math.atan2(dz, dx), len: L, paved });
    };
    osm.ways.forEach((w, wi) => {
      if (w.k === 'parking_position') return;
      let rw = 45;
      if (w.k === 'runway' || w.k === 'stopway') {
        const f = w.n[0];
        const r = model.runways.find((r) => Math.abs(r.d(nodes[2 * f], nodes[2 * f + 1])) < 30);
        rw = r ? r.width : 45;
      }
      const width = w.k === 'runway' ? rw : wayWidth(w.k, w.w, rw);
      for (let i = 0; i + 1 < w.n.length; i++) {
        const a = w.n[i], b = w.n[i + 1];
        if (w.k !== 'runway') {
          this.segs.push({
            ax: nodes[2 * a], az: nodes[2 * a + 1], bx: nodes[2 * b], bz: nodes[2 * b + 1],
            w: width, kind: w.k as PaveSeg['kind'], ref: w.ref, way: wi,
          });
        }
        addBranch(a, b, width, w.k !== 'runway');
        addBranch(b, a, width, w.k !== 'runway');
        if (w.k !== 'runway') {
          this.nodeW.set(a, Math.max(this.nodeW.get(a) ?? 0, width));
          this.nodeW.set(b, Math.max(this.nodeW.get(b) ?? 0, width));
        }
      }
    });

    // fillets between neighbouring branches at every junction / bend
    for (const [n, arr] of branches) {
      if (arr.length < 2 || !arr.some((b) => b.paved)) continue;
      arr.sort((p, q) => p.ang - q.ang);
      const nx = nodes[2 * n], nz = nodes[2 * n + 1];
      for (let k = 0; k < arr.length; k++) {
        const b1 = arr[k], b2 = arr[(k + 1) % arr.length];
        if (!b1.paved && !b2.paved) continue;
        let alpha = b2.ang - b1.ang;
        if (k === arr.length - 1) alpha += Math.PI * 2;
        if (alpha < 0.2 || alpha > 2.55) continue;
        const f = this.fillet(nx, nz, b1, b2, alpha);
        if (f) this.fillets.push(f);
      }
    }

    // Some map polygons tagged as apron actually outline the whole airside
    // paved area, runway included. A real apron never contains a runway, but
    // with the grass between cut out as holes such an outline is still the
    // best map of the pavement (Kona's main ramp exists only in one), so it
    // stays as pavement under the runway and taxiways, just not as a ramp.
    const inRing = (r: number[], x: number, z: number) => {
      let inside = false;
      for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) {
        if (r[i + 1] > z !== r[j + 1] > z && x < ((r[j] - r[i]) * (z - r[i + 1])) / (r[j + 1] - r[i + 1]) + r[i]) inside = !inside;
      }
      return inside;
    };
    const coversRunway = (rings: number[][]) =>
      model.runways.some((rw) => {
        const n = Math.max(4, Math.round(rw.length / 50));
        let hit = 0;
        for (let i = 0; i <= n; i++) {
          const x = rw.a.x + ((rw.b.x - rw.a.x) * i) / n, z = rw.a.z + ((rw.b.z - rw.a.z) * i) / n;
          if (inRing(rings[0], x, z) && !rings.slice(1).some((h) => inRing(h, x, z))) hit++;
        }
        return hit / (n + 1) > 0.2;
      });
    const ringArea = (r: number[]) => {
      let A = 0;
      for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) A += r[j] * r[i + 1] - r[i] * r[j + 1];
      return Math.abs(A) / 2;
    };
    for (const a of osm.aprons) {
      const rings = [a.o, ...a.h];
      if (!coversRunway(rings)) {
        this.aprons.push({ rings });
        continue;
      }
      // an outline with no grass cut out of it would pave the whole field
      const grass = a.h.reduce((t, h) => t + ringArea(h), 0);
      if (grass > ringArea(a.o) * 0.25) this.aprons.push({ rings, airside: true });
    }
    this.placeApronPoles();

    // ---- raster (airside outlines first, as 2s, so `core()` can tell them apart)
    const m = this.mask;
    for (const a of this.aprons) if (a.airside) m.fillPolygon(a.rings, 2);
    for (const r of model.runways) {
      const sh = r.width >= 40 ? 7.5 : 3;
      const hw = r.width / 2 + sh;
      const px = -r.uz * hw, pz = r.ux * hw;
      const a = r.a, b = r.b;
      m.fillPolygon([[a.x + px, a.z + pz, b.x + px, b.z + pz, b.x - px, b.z - pz, a.x - px, a.z - pz]]);
    }
    for (const s of this.segs) m.fillCapsule(s.ax, s.az, s.bx, s.bz, s.w / 2);
    for (const f of this.fillets) {
      const ring = [f.cx, f.cz, ...f.pts];
      m.fillPolygon([ring]);
    }
    for (const a of this.aprons) if (!a.airside) m.fillPolygon(a.rings);
  }

  private fillet(nx: number, nz: number, b1: Branch, b2: Branch, alpha: number): Fillet | null {
    // pavement edges facing the gap: b1 offset towards b2 (+90 deg), b2 towards b1 (-90 deg)
    const n1x = -b1.dz, n1z = b1.dx;
    const n2x = b2.dz, n2z = -b2.dx;
    const h1 = b1.w / 2, h2 = b2.w / 2;
    // solve N + n1*h1 + d1*t1 = N + n2*h2 + d2*t2
    const rx = n2x * h2 - n1x * h1, rz = n2z * h2 - n1z * h1;
    const den = b1.dx * -b2.dz - b1.dz * -b2.dx;
    if (Math.abs(den) < 1e-4) return null;
    const t1 = (rx * -b2.dz - rz * -b2.dx) / den;
    const t2 = (b1.dx * rz - b1.dz * rx) / den;
    if (t1 < -2 || t2 < -2 || t1 > 80 || t2 > 80) return null;
    const cx = nx + n1x * h1 + b1.dx * t1, cz = nz + n1z * h1 + b1.dz * t1;
    const wAvg = Math.min(b1.w, b2.w, 30);
    let R = wAvg * 1.9 * Math.sqrt(Math.max(0, 1 - alpha / 2.6));
    // don't run the fillet past the end of a short branch
    R = Math.min(R, Math.max(3, b1.len - t1), Math.max(3, b2.len - t2));
    if (R < 2) return null;
    const p1x = cx + b1.dx * R, p1z = cz + b1.dz * R;
    const p2x = cx + b2.dx * R, p2z = cz + b2.dz * R;
    const pts: number[] = [];
    const N = 8;
    for (let i = 0; i <= N; i++) {
      const t = i / N, u = 1 - t;
      pts.push(u * u * p1x + 2 * u * t * cx + t * t * p2x, u * u * p1z + 2 * u * t * cz + t * t * p2z);
    }
    return { cx, cz, nx, nz, pts };
  }

  private placeApronPoles() {
    // high-mast floodlights around the apron edges, every ~140 m, inset 8 m
    // (none right in front of the tower cab glass)
    const tw = this.osm.tower;
    for (const a of this.aprons) {
      if (a.airside) continue;
      const r = a.rings[0];
      let area = 0;
      for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) area += r[j] * r[i + 1] - r[i] * r[j + 1];
      if (Math.abs(area) / 2 < 6000) continue;
      const sgn = area > 0 ? 1 : -1;
      let carry = 70;
      for (let i = 0; i < r.length; i += 2) {
        const j = (i + 2) % r.length;
        const ex = r[j] - r[i], ez = r[j + 1] - r[i + 1];
        const L = Math.hypot(ex, ez);
        if (L < 1) continue;
        // inward normal
        const inx = (-ez / L) * sgn * -1, inz = (ex / L) * sgn * -1;
        let s = carry;
        while (s < L) {
          const x = r[i] + (ex / L) * s + inx * 8, z = r[i + 1] + (ez / L) * s + inz * 8;
          if (!tw || Math.hypot(x - tw.x, z - tw.z) > 170) this.apronPoles.push({ x, z });
          s += 140;
        }
        carry = s - L;
      }
    }
  }

  /** Terrain sink function (only the inner patch uses it). */
  sinkFn(): (x: number, z: number) => number {
    // a terrain vertex must be lowered if any triangle touching it overlaps pavement
    const grown = this.mask.dilate(12);
    return (x, z) => (grown.get(x, z) ? PAVE_SINK : 0);
  }

  /** Is (x,z) on pavement (taxiway, apron, runway)? */
  paved(x: number, z: number) {
    return this.mask.get(x, z);
  }

  /** On a runway, taxiway or ramp proper (not just inside an airside outline)? */
  core(x: number, z: number) {
    return this.mask.val(x, z) === 1;
  }
}

// ------------------------------------------------------------ pavement mesh

const PAVEMENT_FRAG = /* glsl */ `
  #include <common>
  #include <fog_pars_fragment>
  #include <logdepthbuf_pars_fragment>
  ${NOISE_GLSL}
  ${FILTER_GLSL}
  ${LIGHT_GLSL}
  uniform float uJoints;
  uniform vec3 uFlood;
  varying vec3 vColor;
  varying vec2 vUv;
  varying float vLit;
  varying vec3 vWorld;
  void main() {
    #include <logdepthbuf_fragment>
    vec3 V = normalize(cameraPosition - vWorld);
    float dist = length(cameraPosition - vWorld);
    vec3 alb = vColor;
    // fine wear and patching
    float n = fbm3(vWorld.xz * 0.09);
    float n2 = vnoise(vWorld.xz * 0.9);
    float near = 1.0 - smoothstep(300.0, 1800.0, dist);
    alb *= 0.9 + 0.2 * n + (n2 - 0.5) * 0.12 * near;
    // concrete slab joints (box filtered so they fade out with distance)
    if (uJoints > 0.5) {
      vec2 fw = max(fwidth(vUv), vec2(1e-3));
      float jx = dashes(vUv.x + 0.06, 0.12, 7.6, fw.x);
      float jz = dashes(vUv.y + 0.06, 0.12, 7.6, fw.y);
      alb *= 1.0 - 0.35 * max(jx, jz);
      // slab-to-slab tone variation
      vec2 cell = floor(vUv / 7.6);
      alb *= 0.94 + 0.12 * hash12(cell);
    }
    vec3 col = lightFlat(alb, V, 0.035);
    // night floodlighting on aprons, faint glow elsewhere
    col += alb * uFlood * (vLit * 2.2 + 0.03) * uNight;
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;

function pavementMaterial(env: Environment, joints: boolean, offset: number) {
  return new THREE.ShaderMaterial({
    uniforms: {
      ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog),
      uSunDir: env.uniforms.uSunDir,
      uSunColor: env.uniforms.uSunColor,
      uAmbient: env.uniforms.uAmbient,
      uNight: env.uniforms.uNight,
      uWet: env.uniforms.uWet,
      uSkyRefl: env.uniforms.uHorizonColor,
      uJoints: { value: joints ? 1 : 0 },
      uFlood: { value: new THREE.Color(1.0, 0.82, 0.62) },
    },
    vertexShader: PAVEMENT_VERT,
    fragmentShader: PAVEMENT_FRAG,
    fog: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -offset,
    polygonOffsetUnits: -offset * 2,
  });
}

/** Growable vertex buffer for the pavement meshes. */
class MeshBuf {
  pos: number[] = [];
  col: number[] = [];
  uv: number[] = [];
  lit: number[] = [];
  idx: number[] = [];
  get count() {
    return this.pos.length / 3;
  }
  vert(x: number, y: number, z: number, c: ArrayLike<number>, u: number, v: number, lit = 0) {
    this.pos.push(x, y, z);
    this.col.push(c[0], c[1], c[2]);
    this.uv.push(u, v);
    this.lit.push(lit);
    return this.count - 1;
  }
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    g.setAttribute('aUv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute('aLit', new THREE.Float32BufferAttribute(this.lit, 1));
    g.setIndex(this.idx);
    g.computeBoundingSphere();
    return g;
  }
}

const ASPHALT: [number, number, number] = [0.085, 0.086, 0.09];
const CONCRETE: [number, number, number] = [0.3, 0.295, 0.28];

export interface PavementMeshes {
  group: THREE.Group;
  aprons: THREE.Mesh;
  taxiways: THREE.Mesh;
}

export function buildPavementMeshes(layout: PavementLayout, frame: WorldFrame, env: Environment, ortho: OrthoSampler): PavementMeshes {
  const group = new THREE.Group();
  group.name = 'pavement';
  const tmp: [number, number, number] = [0, 0, 0];
  const Y = (x: number, z: number) => frame.y(x, z, PAVE_LIFT);

  // ---- taxiways: strips + round joins + fillets
  const tb = new MeshBuf();
  const nodes = layout.osm.nodes;
  for (const s of layout.segs) {
    const dx = s.bx - s.ax, dz = s.bz - s.az;
    const L = Math.hypot(dx, dz);
    if (L < 0.3) continue;
    const ux = dx / L, uz = dz / L;
    const px = -uz * (s.w / 2), pz = ux * (s.w / 2);
    const n = Math.max(1, Math.ceil(L / 16));
    const base = tb.count;
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const cx = s.ax + dx * t, cz = s.az + dz * t;
      const c = ortho.sample(cx, cz, 9, s.kind === 'stopway' ? ASPHALT : ASPHALT, tmp);
      tb.vert(cx + px, Y(cx + px, cz + pz), cz + pz, c, t * L, s.w / 2);
      tb.vert(cx - px, Y(cx - px, cz - pz), cz - pz, c, t * L, -s.w / 2);
    }
    for (let i = 0; i < n; i++) {
      const a = base + i * 2;
      tb.idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
  }
  // round joins at every vertex of the centreline network
  for (const [n, w] of layout.nodeW) {
    const x = nodes[2 * n], z = nodes[2 * n + 1];
    const c = ortho.sample(x, z, 9, ASPHALT, tmp);
    const r = w / 2;
    const center = tb.vert(x, Y(x, z), z, c, 0, 0);
    const K = 14;
    for (let k = 0; k <= K; k++) {
      const a = (k / K) * Math.PI * 2;
      const vx = x + Math.cos(a) * r, vz = z + Math.sin(a) * r;
      tb.vert(vx, Y(vx, vz), vz, c, 0, 0);
    }
    for (let k = 0; k < K; k++) tb.idx.push(center, center + 1 + k, center + 2 + k);
  }
  for (const f of layout.fillets) {
    const mx = (f.nx + f.cx) / 2, mz = (f.nz + f.cz) / 2;
    const c = ortho.sample(mx, mz, 9, ASPHALT, tmp);
    const center = tb.vert(f.cx, Y(f.cx, f.cz), f.cz, c, 0, 0);
    const P = f.pts;
    for (let i = 0; i < P.length; i += 2) tb.vert(P[i], Y(P[i], P[i + 1]), P[i + 1], c, 0, 0);
    const n = P.length / 2;
    for (let i = 0; i < n - 1; i++) tb.idx.push(center, center + 1 + i, center + 2 + i);
  }
  const taxiways = new THREE.Mesh(tb.geometry(), pavementMaterial(env, false, 1));
  taxiways.renderOrder = 5;
  taxiways.frustumCulled = false;
  taxiways.name = 'taxiways';
  group.add(taxiways);

  // ---- aprons: triangulated polygons, refined so they follow the ground
  const ab = new MeshBuf();
  const poles = layout.apronPoles;
  const litAt = (x: number, z: number) => {
    let s = 0;
    for (const p of poles) {
      const d2 = (p.x - x) ** 2 + (p.z - z) ** 2;
      if (d2 < 200 * 200) s += Math.exp(-d2 / (2 * 75 * 75));
    }
    return Math.min(1.2, s);
  };
  for (const a of layout.aprons) {
    const outer = a.rings[0];
    if (outer.length < 6) continue;
    // dominant direction for the joint grid
    let best = 0, ang = 0;
    for (let i = 0; i < outer.length; i += 2) {
      const j = (i + 2) % outer.length;
      const L = Math.hypot(outer[j] - outer[i], outer[j + 1] - outer[i + 1]);
      if (L > best) {
        best = L;
        ang = Math.atan2(outer[j + 1] - outer[i + 1], outer[j] - outer[i]);
      }
    }
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const toV2 = (r: number[]) => {
      const out: THREE.Vector2[] = [];
      for (let i = 0; i < r.length; i += 2) out.push(new THREE.Vector2(r[i], r[i + 1]));
      // drop a duplicated closing vertex
      if (out.length > 1 && out[0].distanceTo(out[out.length - 1]) < 0.01) out.pop();
      return out;
    };
    const contour = toV2(outer);
    const holes = a.rings.slice(1).map(toV2);
    let tris: number[][];
    try {
      tris = THREE.ShapeUtils.triangulateShape(contour, holes);
    } catch {
      continue;
    }
    const pts = [...contour, ...holes.flat()];
    const vcache = new Map<string, number>();
    const vid = (x: number, z: number) => {
      const key = `${Math.round(x * 10)},${Math.round(z * 10)}`;
      let id = vcache.get(key);
      if (id === undefined) {
        const c = ortho.sample(x, z, 22, CONCRETE, tmp);
        id = ab.vert(x, Y(x, z), z, c, x * ca + z * sa, -x * sa + z * ca, litAt(x, z));
        vcache.set(key, id);
      }
      return id;
    };
    const emit = (ax: number, az: number, bx: number, bz: number, cx: number, cz: number, depth: number) => {
      const lab = Math.hypot(bx - ax, bz - az), lbc = Math.hypot(cx - bx, cz - bz), lca = Math.hypot(ax - cx, az - cz);
      const m = Math.max(lab, lbc, lca);
      if (m > 24 && depth < 14) {
        if (m === lab) {
          const mx = (ax + bx) / 2, mz = (az + bz) / 2;
          emit(ax, az, mx, mz, cx, cz, depth + 1);
          emit(mx, mz, bx, bz, cx, cz, depth + 1);
        } else if (m === lbc) {
          const mx = (bx + cx) / 2, mz = (bz + cz) / 2;
          emit(ax, az, bx, bz, mx, mz, depth + 1);
          emit(ax, az, mx, mz, cx, cz, depth + 1);
        } else {
          const mx = (cx + ax) / 2, mz = (cz + az) / 2;
          emit(ax, az, bx, bz, mx, mz, depth + 1);
          emit(mx, mz, bx, bz, cx, cz, depth + 1);
        }
        return;
      }
      ab.idx.push(vid(ax, az), vid(bx, bz), vid(cx, cz));
    };
    for (const t of tris) {
      const p = pts[t[0]], q = pts[t[1]], r = pts[t[2]];
      emit(p.x, p.y, q.x, q.y, r.x, r.y, 0);
    }
  }
  const aprons = new THREE.Mesh(ab.geometry(), pavementMaterial(env, true, 0.5));
  aprons.renderOrder = 4;
  aprons.frustumCulled = false;
  aprons.name = 'aprons';
  group.add(aprons);
  return { group, aprons, taxiways };
}

// ---------------------------------------------------------------- paint

const PAINT_VERT = /* glsl */ `
  #include <common>
  #include <fog_pars_vertex>
  #include <logdepthbuf_pars_vertex>
  attribute vec2 aUv;      // along (m), side (-1 / +1)
  attribute vec4 aLine;    // hw width, dash on, dash period, colour index
  attribute vec2 aPerp;    // unit normal across the ribbon (mitred)
  uniform float uPxAngle;  // radians per screen pixel
  varying vec2 vUv;
  varying vec4 vLine;
  varying vec3 vWorld;
  varying float vHalf;
  void main() {
    vLine = aLine;
    // keep lines at least ~1.4 px wide however far away they are: the band is
    // widened and faded instead of thinning to nothing
    float d = distance(cameraPosition, (modelMatrix * vec4(position, 1.0)).xyz);
    float px = d * uPxAngle;
    float hw = max(aLine.x, px * 0.7);
    float gh = hw + max(0.5, px * 1.2);
    vHalf = hw;
    vec3 p = position + vec3(aPerp.x, 0.0, aPerp.y) * aUv.y * gh;
    vUv = vec2(aUv.x, aUv.y * gh);
    vec4 wp = modelMatrix * vec4(p, 1.0);
    vWorld = wp.xyz;
    vec4 mvPosition = viewMatrix * wp;
    gl_Position = projectionMatrix * mvPosition;
    #include <logdepthbuf_vertex>
    #include <fog_vertex>
  }
`;

const PAINT_FRAG = /* glsl */ `
  #include <common>
  #include <fog_pars_fragment>
  #include <logdepthbuf_pars_fragment>
  ${FILTER_GLSL}
  ${LIGHT_GLSL}
  varying vec2 vUv;
  varying vec4 vLine;
  varying vec3 vWorld;
  varying float vHalf;
  void main() {
    #include <logdepthbuf_fragment>
    vec2 fw = max(fwidth(vUv), vec2(1e-3));
    float hw = max(vHalf, fw.y * 0.7);
    float cov = band(vUv.y, -hw, hw, fw.y);
    // a widened line is a fainter one, but not by the full ratio: real lines
    // read from the tower because of their contrast
    cov *= pow(clamp(vLine.x / hw, 0.0, 1.0), 0.55);
    if (vLine.y > 0.0) cov *= mix(dashes(vUv.x, vLine.y, vLine.z, fw.x), vLine.y / vLine.z, smoothstep(0.6, 1.4, fw.x / vLine.z));
    if (cov < 0.004) discard;
    vec3 alb = vec3(0.6, 0.6, 0.58);
    float ci = vLine.w;
    if (ci < 0.5) alb = vec3(0.8, 0.56, 0.05);          // taxiway yellow
    else if (ci < 1.5) alb = vec3(0.8, 0.8, 0.77);      // white
    else if (ci < 2.5) alb = vec3(0.42, 0.02, 0.016);   // red
    else alb = vec3(0.012);                              // black
    vec3 V = normalize(cameraPosition - vWorld);
    vec3 col = lightFlat(alb, V, 0.02);
    // retroreflective beads catch the lights at night
    col += alb * 0.07 * uNight;
    gl_FragColor = vec4(col, cov * 0.95);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;

export const PaintColor = { yellow: 0, white: 1, red: 2, black: 3 } as const;

/** Ribbons of paint (centrelines, hold lines, lead-ins), one draw call. */
export class PaintBuilder {
  private pos: number[] = [];
  private uv: number[] = [];
  private line: number[] = [];
  private perp: number[] = [];
  private idx: number[] = [];
  /** radians per screen pixel, shared by every paint mesh */
  static readonly pxAngle = { value: 0.0009 };
  constructor(private frame: WorldFrame) {}

  /** Polyline ribbon; `half` is the painted half-width (the shader widens the geometry for filtering). */
  ribbon(pts: number[], half: number, color: number, dashOn = 0, dashPeriod = 0) {
    const n = pts.length / 2;
    if (n < 2) return;
    // resample long segments so the ribbon follows the ground
    const P: number[] = [];
    for (let i = 0; i < n - 1; i++) {
      const ax = pts[2 * i], az = pts[2 * i + 1], bx = pts[2 * i + 2], bz = pts[2 * i + 3];
      const L = Math.hypot(bx - ax, bz - az);
      const k = Math.max(1, Math.ceil(L / 12));
      for (let j = 0; j < k; j++) P.push(ax + ((bx - ax) * j) / k, az + ((bz - az) * j) / k);
    }
    P.push(pts[2 * n - 2], pts[2 * n - 1]);
    const m = P.length / 2;
    let s = 0;
    const base = this.pos.length / 3;
    for (let i = 0; i < m; i++) {
      const x = P[2 * i], z = P[2 * i + 1];
      // averaged tangent (miter, clamped)
      const i0 = Math.max(0, i - 1), i1 = Math.min(m - 1, i + 1);
      let tx = P[2 * i1] - P[2 * i0], tz = P[2 * i1 + 1] - P[2 * i0 + 1];
      const tl = Math.hypot(tx, tz) || 1;
      tx /= tl;
      tz /= tl;
      let scale = 1;
      if (i > 0 && i < m - 1) {
        const ax = x - P[2 * i - 2], az = z - P[2 * i - 1];
        const al = Math.hypot(ax, az) || 1;
        const cosHalf = (ax / al) * tx + (az / al) * tz;
        scale = 1 / Math.max(0.5, cosHalf);
      }
      if (i > 0) s += Math.hypot(x - P[2 * i - 2], z - P[2 * i - 1]);
      const y = this.frame.y(x, z, PAVE_LIFT + 0.01);
      this.pos.push(x, y, z, x, y, z);
      this.uv.push(s, 1, s, -1);
      this.perp.push(-tz * scale, tx * scale, -tz * scale, tx * scale);
      this.line.push(half, dashOn, dashPeriod, color, half, dashOn, dashPeriod, color);
    }
    for (let i = 0; i < m - 1; i++) {
      const a = base + i * 2;
      this.idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
  }

  /** Straight bar from (ax,az) to (bx,bz). */
  bar(ax: number, az: number, bx: number, bz: number, half: number, color: number, dashOn = 0, dashPeriod = 0) {
    this.ribbon([ax, az, bx, bz], half, color, dashOn, dashPeriod);
  }

  build(env: Environment): THREE.Mesh {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('aUv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute('aLine', new THREE.Float32BufferAttribute(this.line, 4));
    g.setAttribute('aPerp', new THREE.Float32BufferAttribute(this.perp, 2));
    g.setIndex(this.idx);
    g.computeBoundingSphere();
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog),
        uSunDir: env.uniforms.uSunDir,
        uSunColor: env.uniforms.uSunColor,
        uAmbient: env.uniforms.uAmbient,
        uNight: env.uniforms.uNight,
        uWet: env.uniforms.uWet,
        uSkyRefl: env.uniforms.uHorizonColor,
        uPxAngle: PaintBuilder.pxAngle,
      },
      vertexShader: PAINT_VERT,
      fragmentShader: PAINT_FRAG,
      fog: true,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -4,
      polygonOffsetUnits: -8,
    });
    const mesh = new THREE.Mesh(g, mat);
    mesh.renderOrder = 7;
    mesh.frustumCulled = false;
    mesh.name = 'paint';
    return mesh;
  }
}

/** Round the corners of a polyline with quadratic fillets (radius up to r). */
export function smoothPolyline(pts: number[], r: number): number[] {
  const n = pts.length / 2;
  if (n < 3) return pts.slice();
  const out = [pts[0], pts[1]];
  for (let i = 1; i < n - 1; i++) {
    const px = pts[2 * i - 2], pz = pts[2 * i - 1], x = pts[2 * i], z = pts[2 * i + 1], nx = pts[2 * i + 2], nz = pts[2 * i + 3];
    const la = Math.hypot(x - px, z - pz), lb = Math.hypot(nx - x, nz - z);
    if (la < 0.1 || lb < 0.1) continue;
    const cos = ((x - px) * (nx - x) + (z - pz) * (nz - z)) / (la * lb);
    if (cos > 0.985) {
      out.push(x, z);
      continue;
    }
    const rr = Math.min(r, la / 2, lb / 2);
    const ax = x - ((x - px) / la) * rr, az = z - ((z - pz) / la) * rr;
    const bx = x + ((nx - x) / lb) * rr, bz = z + ((nz - z) / lb) * rr;
    const K = 6;
    for (let k = 0; k <= K; k++) {
      const t = k / K, u = 1 - t;
      out.push(u * u * ax + 2 * u * t * x + t * t * bx, u * u * az + 2 * u * t * z + t * t * bz);
    }
  }
  out.push(pts[2 * n - 2], pts[2 * n - 1]);
  return out;
}

/** Split a polyline into the runs that stay outside `inside(x,z)`. */
export function splitOutside(pts: number[], inside: (x: number, z: number) => boolean, step = 3): number[][] {
  const runs: number[][] = [];
  let cur: number[] = [];
  const n = pts.length / 2;
  for (let i = 0; i < n - 1; i++) {
    const ax = pts[2 * i], az = pts[2 * i + 1], bx = pts[2 * i + 2], bz = pts[2 * i + 3];
    const L = Math.hypot(bx - ax, bz - az);
    const k = Math.max(1, Math.ceil(L / step));
    for (let j = i === 0 ? 0 : 1; j <= k; j++) {
      const x = ax + ((bx - ax) * j) / k, z = az + ((bz - az) * j) / k;
      if (inside(x, z)) {
        if (cur.length >= 4) runs.push(cur);
        cur = [];
      } else cur.push(x, z);
    }
  }
  if (cur.length >= 4) runs.push(cur);
  return runs;
}

/** Direction of travel through a hold node towards its runway. */
export function holdDirection(model: AirportModel, n: GNode): [number, number] | null {
  const h = n.hold;
  if (!h) return null;
  for (const eid of n.edges) {
    const e = model.edges[eid];
    if (e.kind === 'runway' || e.kind === 'stand') continue;
    const o = model.nodes[model.edgeOther(e, n.id)];
    let dx = o.x - n.x, dz = o.z - n.z;
    const L = Math.hypot(dx, dz);
    if (L < 0.5) continue;
    dx /= L;
    dz /= L;
    // towards the runway: the lateral offset (or the distance past an end) shrinks
    const r = h.rwy;
    const d0 = Math.abs(r.d(n.x, n.z)), d1 = Math.abs(r.d(n.x + dx * 2, n.z + dz * 2));
    const s0 = r.s(n.x, n.z), s1 = r.s(n.x + dx * 2, n.z + dz * 2);
    const out0 = Math.max(0, -s0, s0 - r.length), out1 = Math.max(0, -s1, s1 - r.length);
    const closer = d1 + out1 < d0 + out0;
    return closer ? [dx, dz] : [-dx, -dz];
  }
  return null;
}
