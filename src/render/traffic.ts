import * as THREE from 'three';
import type { Flight } from '../sim/flight';
import type { WorldFrame } from './frame';
import { aircraftGeometry, liveryTexture, shadowTexture, type LightSpot } from './aircraftModel';
import { LightField, LightKind } from './lights';
import { PAVE_LIFT } from './pavement';

// Draws the simulation's aircraft: procedural models with liveries, landing
// gear, spinning props, navigation/beacon/strobe/landing lights, soft contact
// shadows and pushback tugs. Positions come straight from the sim, so the view
// out of the window is the same traffic as the radar.

const SPOTS = 11;
type RGB = [number, number, number];
const C = {
  red: [2.6, 0.12, 0.08] as RGB,
  green: [0.15, 2.6, 0.55] as RGB,
  white: [2.4, 2.4, 2.25] as RGB,
  beacon: [3.2, 0.18, 0.08] as RGB,
  strobe: [4.5, 4.5, 4.8] as RGB,
  landing: [5.0, 4.8, 4.3] as RGB,
  taxi: [3.6, 3.4, 3.0] as RGB,
};

const SHADOW_VERT = /* glsl */ `
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    #include <logdepthbuf_vertex>
  }
`;
const SHADOW_FRAG = /* glsl */ `
  #include <common>
  #include <logdepthbuf_pars_fragment>
  uniform sampler2D uMap;
  uniform float uStrength;
  varying vec2 vUv;
  void main() {
    #include <logdepthbuf_fragment>
    float s = texture2D(uMap, vUv).r;
    gl_FragColor = vec4(vec3(mix(1.0, s, uStrength)), 1.0);
  }
`;

interface View {
  f: Flight;
  root: THREE.Group;
  body: THREE.Mesh;
  gear: THREE.Mesh;
  props: { group: THREE.Group; disc: THREE.Mesh; blades: THREE.Mesh }[];
  shadow: THREE.Mesh;
  shadowMat: THREE.ShaderMaterial;
  slot: number;
  spots: LightSpot[];
  phase: number;
  gRef: number;
  tug: THREE.Group | null;
}

export class TrafficRenderer {
  readonly group = new THREE.Group();
  readonly lights = new LightField(true);
  private views = new Map<number, View>();
  private freeSlots: number[] = [];
  private mats = new Map<string, THREE.MeshStandardMaterial>();
  private discMat = new THREE.MeshBasicMaterial({ color: 0x202020, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide });
  private bladeMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.6 });
  private tugGeo: THREE.BufferGeometry[];
  private tugMat = new THREE.MeshStandardMaterial({ color: 0xe8b100, roughness: 0.7 });
  private tugDark = new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.8 });
  private tugPool: THREE.Group[] = [];
  private tmpV = new THREE.Vector3();
  private camDir = new THREE.Vector3();

  constructor(
    private frame: WorldFrame,
    maxAircraft = 240,
  ) {
    this.group.name = 'traffic';
    for (let i = 0; i < maxAircraft * SPOTS; i++) this.lights.add(0, -1e5, 0, [0, 0, 0], 0, 0, 0, 0);
    this.lights.build();
    for (let s = maxAircraft - 1; s >= 0; s--) this.freeSlots.push(s * SPOTS);
    this.group.add(this.lights.points);
    const tugBody = new THREE.BoxGeometry(2.6, 1.25, 5.6);
    tugBody.translate(0, 0.95, 0);
    const tugCab = new THREE.BoxGeometry(1.5, 1.0, 1.6);
    tugCab.translate(0.4, 2.05, 1.6);
    const bar = new THREE.BoxGeometry(0.18, 0.18, 4.4);
    bar.translate(0, 0.55, -4.9);
    this.tugGeo = [tugBody, tugCab, bar];
  }

  private material(f: Flight, variant: number) {
    const key = `${f.type.icao}/${f.airline?.code ?? 'GA' + (variant % 3)}`;
    let m = this.mats.get(key);
    if (!m) {
      m = new THREE.MeshStandardMaterial({ map: liveryTexture(f.type, f.airline, variant), roughness: 0.38, metalness: 0.12 });
      this.mats.set(key, m);
    }
    return m;
  }

  private create(f: Flight): View | null {
    const slot = this.freeSlots.pop();
    if (slot === undefined) return null;
    const geo = aircraftGeometry(f.type);
    const root = new THREE.Group();
    root.rotation.order = 'YXZ';
    const body = new THREE.Mesh(geo.body, this.material(f, f.id));
    const gear = new THREE.Mesh(geo.gear, this.material(f, f.id));
    root.add(body, gear);
    const props: View['props'] = [];
    for (const p of geo.props) {
      const group = new THREE.Group();
      group.position.copy(p.p);
      const disc = new THREE.Mesh(new THREE.CircleGeometry(p.r, 20), this.discMat);
      const blades = new THREE.Mesh(new THREE.BoxGeometry(0.12, p.r * 2, 0.05), this.bladeMat);
      group.add(disc, blades);
      root.add(group);
      props.push({ group, disc, blades });
    }
    const shadowMat = new THREE.ShaderMaterial({
      uniforms: { uMap: { value: shadowTexture() }, uStrength: { value: 0 } },
      vertexShader: SHADOW_VERT,
      fragmentShader: SHADOW_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.MultiplyBlending,
      premultipliedAlpha: true,
      polygonOffset: true,
      polygonOffsetFactor: -6,
      polygonOffsetUnits: -12,
    });
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), shadowMat);
    shadow.renderOrder = 8;
    shadow.frustumCulled = false;
    this.group.add(root, shadow);
    const v: View = { f, root, body, gear, props, shadow, shadowMat, slot, spots: geo.lights, phase: (f.id * 0.618) % 1, gRef: 0, tug: null };
    const end = f.rwyEnd;
    if (end) v.gRef = Math.max(-5, this.frame.ground(end.thrX, end.thrZ));
    return v;
  }

  private destroy(v: View) {
    this.group.remove(v.root, v.shadow);
    v.shadowMat.dispose();
    (v.shadow.geometry as THREE.BufferGeometry).dispose();
    for (const p of v.props) {
      p.disc.geometry.dispose();
      p.blades.geometry.dispose();
    }
    for (let k = 0; k < SPOTS; k++) {
      this.lights.setPos(v.slot + k, 0, -1e5, 0);
      this.lights.setDay(v.slot + k, 0);
      this.lights.setSize(v.slot + k, 0);
    }
    this.freeSlots.push(v.slot);
    if (v.tug) this.releaseTug(v);
  }

  private takeTug(): THREE.Group {
    const t = this.tugPool.pop();
    if (t) {
      t.visible = true;
      return t;
    }
    const g = new THREE.Group();
    g.add(new THREE.Mesh(this.tugGeo[0], this.tugMat), new THREE.Mesh(this.tugGeo[1], this.tugDark), new THREE.Mesh(this.tugGeo[2], this.tugDark));
    this.group.add(g);
    return g;
  }

  private releaseTug(v: View) {
    if (!v.tug) return;
    v.tug.visible = false;
    this.tugPool.push(v.tug);
    v.tug = null;
  }

  /** Bring the scene in line with the simulation. */
  sync(flights: readonly Flight[], time: number, night: number, camera: THREE.PerspectiveCamera, viewportH: number, sunDir: THREE.Vector3) {
    const seen = new Set<number>();
    camera.getWorldDirection(this.camDir);
    const camPos = camera.position;
    const dayK = Math.max(0, Math.min(1, sunDir.y * 5));
    for (const f of flights) {
      if (f.done || f.stage === 'gone') continue;
      const dist = Math.hypot(f.x - camPos.x, f.z - camPos.z);
      if (dist > 60000) continue;
      let v = this.views.get(f.id);
      if (!v) {
        const nv = this.create(f);
        if (!nv) continue;
        v = nv;
        this.views.set(f.id, v);
      }
      seen.add(f.id);
      this.place(v, time, night, dist, camPos, dayK, sunDir);
    }
    for (const [id, v] of this.views) {
      if (!seen.has(id)) {
        this.destroy(v);
        this.views.delete(id);
      }
    }
    this.lights.commit();
    this.lights.update(time, night, camera, viewportH);
  }

  private place(v: View, time: number, night: number, dist: number, camPos: THREE.Vector3, dayK: number, sunDir: THREE.Vector3) {
    const f = v.f;
    const fr = this.frame;
    let y: number;
    if (f.onGround) y = fr.y(f.x, f.z, PAVE_LIFT);
    else {
      // altitude is above field elevation; blend to the local surface right at touchdown/lift-off
      const w = 1 - Math.min(1, f.alt / 25);
      const local = fr.ground(f.x, f.z);
      const base = v.gRef + (local - v.gRef) * w;
      y = base - fr.drop(f.x, f.z) + PAVE_LIFT + f.alt;
    }
    const r = v.root;
    r.position.set(f.x, y, f.z);
    r.rotation.set(f.pitch, -f.hdg, -f.bank);
    const near = dist < 14000;
    r.visible = near;
    v.gear.visible = f.gearDown || f.onGround;
    // propellers
    for (const p of v.props) {
      if (f.engines) {
        p.disc.visible = true;
        p.blades.visible = dist < 400;
        p.group.rotation.z = time * 40;
      } else {
        p.disc.visible = false;
        p.blades.visible = true;
        p.group.rotation.z = f.id * 0.7;
      }
    }
    // tug during pushback
    if (f.stage === 'pushing') {
      if (!v.tug) v.tug = this.takeTug();
      const hx = Math.sin(f.hdg), hz = -Math.cos(f.hdg);
      const tx = f.nx + hx * 7.4, tz = f.nz + hz * 7.4;
      v.tug.position.set(tx, fr.y(tx, tz, PAVE_LIFT), tz);
      v.tug.rotation.set(0, -f.hdg + Math.PI, 0);
    } else if (v.tug) this.releaseTug(v);

    // contact shadow
    const t = f.type;
    const agl = f.onGround ? 0 : f.alt;
    const strength = 0.55 * dayK * (1 - Math.min(1, agl / 90)) * (near ? 1 : 0);
    v.shadowMat.uniforms.uStrength.value = strength;
    v.shadow.visible = strength > 0.01;
    if (v.shadow.visible) {
      const geo = aircraftGeometry(t);
      const h = geo.hc + agl;
      const sy = Math.max(0.25, sunDir.y);
      const ox = Math.max(-3, Math.min(3, -sunDir.x / sy)) * h, oz = Math.max(-3, Math.min(3, -sunDir.z / sy)) * h;
      // centre of the airframe (between nose and tail), offset by the sun
      const mid = (geo.noseZ + geo.tailZ) / 2;
      const hx = Math.sin(f.hdg), hz = -Math.cos(f.hdg);
      const cx = f.x - hx * mid + ox, cz = f.z - hz * mid + oz;
      v.shadow.position.set(cx, fr.y(cx, cz, PAVE_LIFT + 0.02), cz);
      // lie flat (+y of the plane forward), then yaw to the heading
      v.shadow.rotation.set(-Math.PI / 2, -f.hdg, 0, 'YXZ');
      v.shadow.scale.set(t.span * 1.04, t.length * 1.04, 1);
    }

    // lights
    r.updateMatrixWorld(true);
    const M = r.matrixWorld;
    const L = f.lights;
    const fwdX = Math.sin(f.hdg) * Math.cos(f.pitch), fwdY = Math.sin(f.pitch), fwdZ = -Math.cos(f.hdg) * Math.cos(f.pitch);
    for (let k = 0; k < SPOTS; k++) {
      const s = v.spots[k];
      const i = v.slot + k;
      let on = false, col: RGB = C.white, size = 0.5, kind: number = LightKind.steady, day = 0.2;
      switch (s.kind) {
        case 'navL':
          on = L.nav;
          col = C.red;
          break;
        case 'navR':
          on = L.nav;
          col = C.green;
          break;
        case 'tail':
          on = L.nav;
          size = 0.4;
          break;
        case 'beaconTop':
        case 'beaconBottom':
          on = L.beacon;
          col = C.beacon;
          size = 0.75;
          kind = LightKind.beacon;
          day = 0.7;
          break;
        case 'strobeL':
        case 'strobeR':
        case 'strobeTail':
          on = L.strobe;
          col = C.strobe;
          size = 0.9;
          kind = LightKind.strobe;
          day = 0.95;
          break;
        case 'landL':
        case 'landR':
        case 'taxi': {
          on = s.kind === 'taxi' ? L.taxi || L.landing : L.landing;
          this.tmpV.copy(s.p).applyMatrix4(M);
          const dx = camPos.x - this.tmpV.x, dy = camPos.y - this.tmpV.y, dz = camPos.z - this.tmpV.z;
          const dl = Math.hypot(dx, dy, dz) || 1;
          const facing = Math.max(0, (dx * fwdX + dy * fwdY + dz * fwdZ) / dl);
          const beam = Math.pow(facing, 6) * 3 + Math.pow(facing, 2) * 0.5 + 0.08;
          col = s.kind === 'taxi' ? C.taxi : C.landing;
          size = (s.kind === 'taxi' ? 0.5 : 0.7) * beam;
          day = s.kind === 'taxi' ? 0.25 : 0.55;
          break;
        }
      }
      if (!on) {
        this.lights.setSize(i, 0);
        this.lights.setDay(i, 0);
        continue;
      }
      this.tmpV.copy(s.p).applyMatrix4(M);
      this.lights.setPos(i, this.tmpV.x, this.tmpV.y, this.tmpV.z);
      this.lights.setColor(i, col[0], col[1], col[2]);
      this.lights.setSize(i, size);
      this.lights.setDay(i, day);
      this.setKind(i, kind, v.phase + (s.kind === 'beaconBottom' ? 0.5 : 0) + (s.kind === 'strobeTail' ? 0.06 : 0));
    }
    void night;
  }

  private setKind(i: number, kind: number, phase: number) {
    const g = this.lights.points.geometry;
    (g.attributes.aKind as THREE.BufferAttribute).setX(i, kind);
    (g.attributes.aPhase as THREE.BufferAttribute).setX(i, phase);
    (g.attributes.aKind as THREE.BufferAttribute).needsUpdate = true;
    (g.attributes.aPhase as THREE.BufferAttribute).needsUpdate = true;
  }

  /** Screen-space pick: the flight whose body is nearest the ray, within a few pixels. */
  /** World position just above an aircraft (for its label); false if it is not drawn. */
  anchor(f: Flight, out: THREE.Vector3): boolean {
    const v = this.views.get(f.id);
    if (!v || !v.root.visible) return false;
    out.copy(v.root.position);
    out.y += Math.max(4, f.type.height * 1.15);
    return true;
  }

  pick(ray: THREE.Ray, pxPerRad: number): Flight | null {
    let best: Flight | null = null;
    let bestScore = Infinity;
    for (const v of this.views.values()) {
      const f = v.f;
      const geo = aircraftGeometry(f.type);
      const p = this.tmpV.copy(v.root.position);
      p.y += geo.hc;
      const toP = p.clone().sub(ray.origin);
      const along = toP.dot(ray.direction);
      if (along < 5) continue;
      const perp = toP.addScaledVector(ray.direction, -along).length();
      const ang = perp / along;
      const radius = Math.max(f.type.length, f.type.span) * 0.5 / along;
      const slack = 18 / pxPerRad;
      if (ang < radius + slack) {
        const score = ang - radius + along * 1e-7;
        if (score < bestScore) {
          bestScore = score;
          best = f;
        }
      }
    }
    return best;
  }
}
