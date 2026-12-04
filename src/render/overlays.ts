import * as THREE from 'three';
import { standRef, type AirportModel } from '../sim/airport';
import type { Flight } from '../sim/flight';
import type { Path } from '../sim/path';
import type { WorldFrame } from './frame';
import { PAVE_LIFT } from './pavement';

// Aids drawn over the airfield: gate numbers floating over the stands, and
// each taxiing aircraft's cleared route painted on the pavement.


const LABEL_VERT = /* glsl */ `
  attribute vec2 aCorner;
  attribute vec2 aUv;
  attribute float aAspect;
  attribute float aVis;
  uniform float uPxScale;
  varying vec2 vUv;
  varying float vA;
  #include <common>
  #include <logdepthbuf_pars_vertex>
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float dist = max(1.0, -mv.z);
    float hPx = clamp(uPxScale * LABEL_M / dist, LABEL_MIN, LABEL_MAX);
    float hW = hPx * dist / uPxScale;
    mv.xy += aCorner * vec2(aAspect, 1.0) * hW * 0.5;
    mv.y += hW * 0.5;
    gl_Position = projectionMatrix * mv;
    #include <logdepthbuf_vertex>
    vUv = aUv;
    vA = aVis;
  }
`;

const LABEL_FRAG = /* glsl */ `
  uniform sampler2D uAtlas;
  uniform float uOpacity;
  varying vec2 vUv;
  varying float vA;
  #include <common>
  #include <logdepthbuf_pars_fragment>
  void main() {
    #include <logdepthbuf_fragment>
    if (vA < 0.01) discard;
    vec4 t = texture2D(uAtlas, vUv);
    float a = t.a * vA * uOpacity;
    if (a < 0.01) discard;
    gl_FragColor = vec4(t.rgb, a);
  }
`;

/** Label size: about this many metres tall, kept between these pixel heights. */
const LABEL_M = 3;
const LABEL_MIN = 12;
const LABEL_MAX = 24;

/**
 * Gate numbers floating over the stands, like the signs on the terminal. From
 * the tower a whole concourse of them would pile up into one smear, so only
 * the nearest of any that would overlap on screen is shown; zoom in with the
 * binoculars and the rest appear.
 */
export class GateLabels {
  readonly mesh: THREE.Mesh;
  private u = {
    uAtlas: { value: null as THREE.Texture | null },
    uPxScale: { value: 800 },
    uOpacity: { value: 0.78 },
  };
  private pts: { x: number; y: number; z: number; asp: number }[] = [];
  private vis: Float32Array;
  private want: Float32Array;
  private visAttr: THREE.BufferAttribute;
  private lastT = 0;
  private nextSort = 0;
  private v = new THREE.Vector3();

  constructor(model: AirportModel, frame: WorldFrame) {
    const items = model.stands.map((st) => ({ st, text: standRef(st.ref) })).filter((it) => it.text);
    const CW = 128, CH = 48, COLS = 16;
    const rows = Math.max(1, Math.ceil(items.length / COLS));
    const H = 1 << Math.ceil(Math.log2(rows * CH));
    const c = document.createElement('canvas');
    c.width = CW * COLS;
    c.height = H;
    const g = c.getContext('2d')!;
    g.font = `bold 30px "Roboto Condensed", "Arial Narrow", Arial, sans-serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    const pos: number[] = [], corner: number[] = [], uv: number[] = [], aspect: number[] = [], idx: number[] = [];
    items.forEach((it, i) => {
      const cx = (i % COLS) * CW, cy = Math.floor(i / COLS) * CH;
      const tw = Math.min(CW - 10, g.measureText(it.text).width + 22);
      const x0 = cx + (CW - tw) / 2;
      // airport stand signage: yellow on black
      g.fillStyle = 'rgba(10,14,20,0.82)';
      g.beginPath();
      g.roundRect(x0, cy + 5, tw, CH - 10, 7);
      g.fill();
      g.strokeStyle = 'rgba(255,205,60,0.85)';
      g.lineWidth = 2;
      g.stroke();
      g.fillStyle = '#ffd24a';
      g.fillText(it.text, cx + CW / 2, cy + CH / 2 + 1);
      const st = it.st;
      // over the stand, out from the facade (gates) or above the parking spot (ramps)
      const out = st.kind === 'gate' ? 9 : st.depth * 0.5;
      const x = st.gx + st.nx * out, z = st.gz + st.nz * out;
      const y = frame.y(x, z, st.kind === 'gate' ? 8.5 : 4);
      const asp = tw / (CH - 10);
      this.pts.push({ x, y, z, asp });
      const u0 = x0 / c.width, u1 = (x0 + tw) / c.width;
      const v0 = 1 - (cy + 5) / c.height, v1 = 1 - (cy + CH - 5) / c.height;
      const b = pos.length / 3;
      for (const [cxn, cyn, uu, vv] of [[-1, -1, u0, v1], [1, -1, u1, v1], [1, 1, u1, v0], [-1, 1, u0, v0]]) {
        pos.push(x, y, z);
        corner.push(cxn, cyn);
        uv.push(uu, vv);
        aspect.push(asp);
      }
      idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
    });
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    this.u.uAtlas.value = tex;
    const n = this.pts.length;
    this.vis = new Float32Array(n);
    this.want = new Float32Array(n);
    this.visAttr = new THREE.BufferAttribute(new Float32Array(n * 4), 1);
    this.visAttr.setUsage(THREE.DynamicDrawUsage);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('aCorner', new THREE.Float32BufferAttribute(corner, 2));
    geo.setAttribute('aUv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setAttribute('aAspect', new THREE.Float32BufferAttribute(aspect, 1));
    geo.setAttribute('aVis', this.visAttr);
    geo.setIndex(idx);
    const mat = new THREE.ShaderMaterial({
      uniforms: this.u,
      vertexShader: LABEL_VERT,
      fragmentShader: LABEL_FRAG,
      defines: { LABEL_M: LABEL_M.toFixed(1), LABEL_MIN: LABEL_MIN.toFixed(1), LABEL_MAX: LABEL_MAX.toFixed(1) },
      transparent: true,
      depthWrite: false,
    });
    this.mesh = new THREE.Mesh(geo, mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 12;
    this.mesh.name = 'gateLabels';
  }

  update(on: boolean, camera: THREE.PerspectiveCamera, viewportH: number, night: number) {
    this.mesh.visible = on;
    const pxScale = viewportH / (2 * Math.tan((camera.fov * Math.PI) / 360));
    this.u.uPxScale.value = pxScale;
    this.u.uOpacity.value = 0.8 - night * 0.15;
    if (!on) return;
    const now = performance.now();
    const dt = Math.min(0.1, (now - this.lastT) / 1000);
    this.lastT = now;
    // which labels fit: a few times a second, nearest first
    if (now >= this.nextSort) {
      this.nextSort = now + 180;
      this.declutter(camera, viewportH, pxScale);
    }
    const k = Math.min(1, dt * 7);
    const a = this.visAttr.array as Float32Array;
    let changed = false;
    for (let i = 0; i < this.vis.length; i++) {
      const v = this.vis[i] + (this.want[i] - this.vis[i]) * k;
      const nv = Math.abs(v - this.want[i]) < 0.01 ? this.want[i] : v;
      if (nv === this.vis[i]) continue;
      this.vis[i] = nv;
      a[i * 4] = a[i * 4 + 1] = a[i * 4 + 2] = a[i * 4 + 3] = nv;
      changed = true;
    }
    if (changed) this.visAttr.needsUpdate = true;
  }

  private declutter(camera: THREE.PerspectiveCamera, H: number, pxScale: number) {
    const W = H * camera.aspect;
    const v = this.v;
    const cand: { i: number; d: number; x0: number; x1: number; y0: number; y1: number }[] = [];
    for (let i = 0; i < this.pts.length; i++) {
      const p = this.pts[i];
      this.want[i] = 0;
      v.set(p.x, p.y, p.z).applyMatrix4(camera.matrixWorldInverse);
      const d = -v.z;
      if (d < 25 || d > 6000) continue;
      v.applyMatrix4(camera.projectionMatrix);
      if (v.x < -1.1 || v.x > 1.1 || v.y < -1.1 || v.y > 1.1) continue;
      const sx = ((v.x + 1) / 2) * W, sy = ((1 - v.y) / 2) * H;
      const h = Math.min(LABEL_MAX, Math.max(LABEL_MIN, (pxScale * LABEL_M) / d));
      const w = h * p.asp;
      cand.push({ i, d, x0: sx - w / 2 - 3, x1: sx + w / 2 + 3, y0: sy - h - 2, y1: sy + 2 });
    }
    cand.sort((a, b) => a.d - b.d);
    const taken: typeof cand = [];
    for (const c of cand) {
      if (taken.some((t) => c.x0 < t.x1 && c.x1 > t.x0 && c.y0 < t.y1 && c.y1 > t.y0)) continue;
      taken.push(c);
      // fade out the far ones
      this.want[c.i] = 1 - Math.min(1, Math.max(0, (c.d - 3200) / 1800));
      if (taken.length >= 60) break;
    }
  }
}

// ------------------------------------------------------------------ taxi routes

const ROUTE_VERT = /* glsl */ `
  attribute vec2 aPerp;
  attribute float aS;
  attribute float aSide;
  uniform float uPxAngle;
  uniform float uHalf;
  varying float vS;
  varying float vSide;
  #include <common>
  #include <logdepthbuf_pars_vertex>
  void main() {
    vec3 wc = (modelMatrix * vec4(position, 1.0)).xyz;
    float d = distance(cameraPosition, wc);
    // stays a few pixels wide from the far side of the field
    float hw = max(uHalf, d * uPxAngle * 2.3);
    vec3 p = position + vec3(aPerp.x, 0.0, aPerp.y) * aSide * hw;
    vS = aS;
    vSide = aSide;
    gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(p, 1.0);
    #include <logdepthbuf_vertex>
  }
`;

const ROUTE_FRAG = /* glsl */ `
  uniform vec3 uColor;
  uniform float uStart;
  uniform float uHold;
  uniform float uEnd;
  uniform float uTime;
  uniform float uOpacity;
  varying float vS;
  varying float vSide;
  #include <common>
  #include <logdepthbuf_pars_fragment>
  void main() {
    #include <logdepthbuf_fragment>
    if (vS < uStart) discard;
    float edge = 1.0 - smoothstep(0.55, 1.0, abs(vSide));
    // pulses running along the route in the direction of travel
    float ph = fract((vS - uTime * 10.0) / 16.0);
    float pulse = smoothstep(0.0, 0.12, ph) * (1.0 - smoothstep(0.4, 0.55, ph));
    float a = (0.5 + 0.38 * pulse) * edge;
    // beyond a hold line it still needs a clearance: fainter
    if (vS > uHold) a *= 0.35;
    a *= smoothstep(uStart, uStart + 12.0, vS) * (1.0 - smoothstep(uEnd - 20.0, uEnd, vS));
    if (a < 0.01) discard;
    gl_FragColor = vec4(uColor, a * uOpacity);
  }
`;

interface RouteView {
  mesh: THREE.Mesh;
  path: Path;
  u: Record<string, THREE.IUniform>;
  seen: boolean;
}

const DEP_COLOR = new THREE.Color(0.22, 0.84, 1.0);
const ARR_COLOR = new THREE.Color(1.0, 0.42, 0.84);

/** Stages where an aircraft is on the ground following a cleared path we can show. */
const SHOW = new Set(['taxiOut', 'holdCross', 'rollout', 'vacated', 'crossing', 'reqTaxiIn', 'taxiIn']);

export class TaxiRoutes {
  readonly group = new THREE.Group();
  private views = new Map<Flight, RouteView>();
  static readonly pxAngle = { value: 0.0009 };

  constructor(private frame: WorldFrame) {
    this.group.name = 'taxiRoutes';
  }

  update(flights: readonly Flight[], mode: 'off' | 'selected' | 'all', selected: Flight | null, time: number) {
    for (const v of this.views.values()) v.seen = false;
    if (mode !== 'off') {
      for (const f of flights) {
        if (!f.onGround || !f.path || !SHOW.has(f.stage)) continue;
        if (mode === 'selected' && f !== selected) continue;
        if (f.path.length - f.ps < 15) continue;
        let v = this.views.get(f);
        if (v && v.path !== f.path) {
          this.drop(f, v);
          v = undefined;
        }
        if (!v) {
          v = this.make(f, f.path);
          this.views.set(f, v);
        }
        v.seen = true;
        const u = v.u;
        u.uStart.value = f.ps;
        const hold = f.holds.find((h) => h.s > f.ps - 1);
        u.uHold.value = hold ? hold.s : 1e9;
        u.uEnd.value = f.path.length;
        u.uTime.value = time;
        u.uOpacity.value = f === selected ? 1 : mode === 'all' && selected ? 0.55 : 0.85;
        u.uHalf.value = f === selected ? 1.6 : 1.1;
      }
    }
    for (const [f, v] of this.views) if (!v.seen) this.drop(f, v);
  }

  private make(f: Flight, path: Path): RouteView {
    const pos: number[] = [], perp: number[] = [], s: number[] = [], side: number[] = [], idx: number[] = [];
    // resample so the ribbon follows the ground
    const P: number[] = [], S: number[] = [];
    for (let i = 0; i < path.count - 1; i++) {
      const ax = path.x[i], az = path.z[i], bx = path.x[i + 1], bz = path.z[i + 1];
      const L = path.cum[i + 1] - path.cum[i];
      const k = Math.max(1, Math.ceil(L / 10));
      for (let j = 0; j < k; j++) {
        P.push(ax + ((bx - ax) * j) / k, az + ((bz - az) * j) / k);
        S.push(path.cum[i] + (L * j) / k);
      }
    }
    P.push(path.x[path.count - 1], path.z[path.count - 1]);
    S.push(path.length);
    const m = P.length / 2;
    for (let i = 0; i < m; i++) {
      const x = P[2 * i], z = P[2 * i + 1];
      const i0 = Math.max(0, i - 1), i1 = Math.min(m - 1, i + 1);
      let tx = P[2 * i1] - P[2 * i0], tz = P[2 * i1 + 1] - P[2 * i0 + 1];
      const tl = Math.hypot(tx, tz) || 1;
      tx /= tl;
      tz /= tl;
      const y = this.frame.y(x, z, PAVE_LIFT + 0.25);
      for (const sd of [1, -1]) {
        pos.push(x, y, z);
        perp.push(-tz, tx);
        s.push(S[i]);
        side.push(sd);
      }
    }
    for (let i = 0; i < m - 1; i++) {
      const a = i * 2;
      idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('aPerp', new THREE.Float32BufferAttribute(perp, 2));
    g.setAttribute('aS', new THREE.Float32BufferAttribute(s, 1));
    g.setAttribute('aSide', new THREE.Float32BufferAttribute(side, 1));
    g.setIndex(idx);
    const u: Record<string, THREE.IUniform> = {
      uColor: { value: (f.isDep ? DEP_COLOR : ARR_COLOR).clone() },
      uStart: { value: 0 },
      uHold: { value: 1e9 },
      uEnd: { value: path.length },
      uTime: { value: 0 },
      uOpacity: { value: 1 },
      uHalf: { value: 1.1 },
      uPxAngle: TaxiRoutes.pxAngle,
    };
    const mat = new THREE.ShaderMaterial({
      uniforms: u,
      vertexShader: ROUTE_VERT,
      fragmentShader: ROUTE_FRAG,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -6,
      polygonOffsetUnits: -12,
    });
    const mesh = new THREE.Mesh(g, mat);
    mesh.frustumCulled = false;
    mesh.renderOrder = 8;
    this.group.add(mesh);
    return { mesh, path, u, seen: true };
  }

  private drop(f: Flight, v: RouteView) {
    this.group.remove(v.mesh);
    v.mesh.geometry.dispose();
    (v.mesh.material as THREE.Material).dispose();
    this.views.delete(f);
  }
}
