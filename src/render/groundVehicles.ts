import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Stand } from '../sim/airport';
import type { Flight } from '../sim/flight';
import type { Sim } from '../sim/sim';
import type { WorldFrame } from './frame';
import { LightField, LightKind } from './lights';
import { PAVE_LIFT } from './pavement';
import { RampTraffic } from './rampTraffic';

// The ramp's own traffic. Every gate keeps a set of ground equipment parked
// by the terminal: a baggage tractor and its carts, belt loaders, a fuel
// dispenser, a catering truck and a power cart. When an aircraft is on the
// stand they drive out to it, work the turnaround and drive back. Besides
// them, ramp traffic (rampTraffic.ts) drives between the buildings' doors.
// Airport operations' trucks, the VIP motorcade and the fire trucks come
// from the sim.

type Kind = 'tug' | 'cart' | 'belt' | 'fuel' | 'cater' | 'gpu' | 'ops' | 'suv' | 'limo' | 'arff' | 'push' | 'van' | 'lav';

// ------------------------------------------------------------------ models (x across, y up, -z forward)

function box(w: number, h: number, l: number, x: number, y: number, z: number, hex: number) {
  const g = new THREE.BoxGeometry(w, h, l);
  g.translate(x, y + h / 2, z);
  const c = new THREE.Color(hex);
  const n = g.attributes.position.count;
  const col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) col.set([c.r, c.g, c.b], i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}

const DARK = 0x26292d, GLASS = 0x1a2633, TYRE = 0x151515, WHITE = 0xeeeeea;

const MODELS: Record<Kind, () => THREE.BufferGeometry> = {
  tug: () => mergeGeometries([box(1.5, 0.75, 2.6, 0, 0.3, 0, WHITE), box(1.3, 0.9, 1.0, 0, 1.05, 0.45, GLASS), box(1.4, 0.06, 1.1, 0, 1.95, 0.45, WHITE), box(1.6, 0.5, 2.0, 0, 0, 0, TYRE)])!,
  cart: () => mergeGeometries([box(1.4, 0.25, 2.6, 0, 0.35, 0, DARK), box(1.4, 1.2, 2.5, 0, 0.6, 0, WHITE), box(1.45, 0.06, 2.6, 0, 1.8, 0, 0x8c939a), box(1.5, 0.35, 2.0, 0, 0, 0, TYRE)])!,
  belt: () => mergeGeometries([box(1.7, 0.7, 4.0, 0, 0.3, 0.6, WHITE), box(1.1, 0.9, 1.0, -0.5, 1.0, 1.9, GLASS), box(1.8, 0.45, 3.4, 0, 0, 0.6, TYRE)])!,
  fuel: () => mergeGeometries([box(2.3, 1.0, 2.2, 0, 0.5, -2.6, WHITE), box(2.2, 0.9, 1.2, 0, 1.5, -2.9, GLASS), box(2.4, 1.6, 5.0, 0, 0.6, 1.0, WHITE), box(2.42, 0.18, 5.0, 0, 1.1, 1.0, 0xd0342c), box(2.5, 0.6, 6.6, 0, 0, -0.4, TYRE)])!,
  cater: () => mergeGeometries([box(2.3, 1.0, 2.2, 0, 0.5, -2.8, WHITE), box(2.2, 0.9, 1.1, 0, 1.5, -3.1, GLASS), box(2.4, 0.4, 5.6, 0, 0.6, 0.4, DARK), box(2.5, 0.55, 6.8, 0, 0, -0.4, TYRE)])!,
  gpu: () => mergeGeometries([box(1.2, 1.1, 2.0, 0, 0.35, 0, 0x9aa1a8), box(1.25, 0.35, 1.6, 0, 0, 0, TYRE)])!,
  ops: () => mergeGeometries([box(1.95, 0.9, 5.2, 0, 0.45, 0, 0xf2f2ee), box(1.9, 0.8, 2.2, 0, 1.35, -0.6, GLASS), box(1.9, 0.12, 2.3, 0, 2.15, -0.6, 0xf2f2ee), box(1.5, 0.12, 0.3, 0, 2.27, -0.6, 0xffa000), box(1.97, 0.2, 5.2, 0, 0.85, 0, 0xf2b800), box(2.0, 0.5, 4.0, 0, 0, 0, TYRE)])!,
  suv: () => mergeGeometries([box(2.0, 1.0, 5.3, 0, 0.45, 0, 0x0b0c0e), box(1.95, 0.75, 3.4, 0, 1.45, 0.3, 0x14181e), box(2.05, 0.5, 4.0, 0, 0, 0, TYRE)])!,
  limo: () => mergeGeometries([box(2.15, 1.05, 5.9, 0, 0.45, 0, 0x0a0b0d), box(2.05, 0.7, 3.0, 0, 1.5, 0.4, 0x14181e), box(2.2, 0.5, 4.6, 0, 0, 0, TYRE)])!,
  arff: () => mergeGeometries([box(3.0, 2.2, 10.5, 0, 0.6, 0, 0xc8d62a), box(2.9, 1.2, 2.6, 0, 2.8, -3.4, GLASS), box(0.6, 0.5, 2.0, 0, 2.8, 1.0, 0xd0d0d0), box(3.1, 0.7, 8.4, 0, 0, 0, TYRE)])!,
  // pushback tractor: long, low and heavy, with the cab off to one side
  push: () => mergeGeometries([box(2.6, 0.9, 5.4, 0, 0.3, 0, WHITE), box(1.2, 0.95, 1.4, -0.55, 1.2, 0.5, GLASS), box(1.3, 0.08, 1.5, -0.55, 2.15, 0.5, WHITE), box(2.2, 0.3, 0.35, 0, 0.45, -2.85, DARK), box(2.7, 0.7, 3.8, 0, 0, 0, TYRE)])!,
  // crew van
  van: () => mergeGeometries([box(2.0, 1.2, 5.2, 0, 0.4, 0, WHITE), box(1.96, 0.85, 4.1, 0, 1.6, 0.45, WHITE), box(1.98, 0.48, 3.7, 0, 1.78, 0.6, GLASS), box(1.9, 0.55, 0.12, 0, 1.62, -1.62, GLASS), box(2.05, 0.5, 3.6, 0, 0, 0, TYRE)])!,
  // lavatory / potable water truck
  lav: () => mergeGeometries([box(2.2, 1.0, 1.9, 0, 0.5, -2.0, WHITE), box(2.1, 0.85, 1.0, 0, 1.5, -2.3, GLASS), box(2.1, 1.3, 3.0, 0, 0.7, 0.9, 0xc9d1d8), box(2.12, 0.16, 3.0, 0, 1.45, 0.9, 0x2f6db3), box(2.3, 0.55, 5.0, 0, 0, -0.3, TYRE)])!,
};

/** Beacon height on the ramp traffic's roofs. */
const BEACON_Y: Partial<Record<Kind, number>> = { tug: 2.1, fuel: 2.55, cater: 3.75, van: 2.55, belt: 2.0, push: 2.3, lav: 2.45 };

/** The belt loader's conveyor and the catering truck's body ride separately (they lift). */
function conveyorGeo() {
  return box(0.9, 0.18, 7.6, 0, 0, -3.8, 0x33373c);
}
function caterBoxGeo() {
  return mergeGeometries([box(2.45, 2.6, 5.0, 0, 0, 0, WHITE), box(2.47, 0.3, 5.02, 0, 1.6, 0, 0x2f6db3)])!;
}

// ------------------------------------------------------------------ vehicles

interface Pose {
  x: number;
  z: number;
  h: number; // heading (rad, clockwise from north)
}

interface Veh {
  kind: Kind;
  tint: THREE.Color;
  pose: Pose;
  home: Pose;
  /** service position (or null for scenery that never moves) */
  work: Pose | null;
  /** current drive: sampled curve and progress */
  route: { x: number[]; z: number[]; s: number[] } | null;
  rs: number;
  state: 'home' | 'out' | 'work' | 'back';
  tNext: number;
  /** 0 lowered .. 1 raised (belt loader conveyor / catering body) */
  lift: number;
  liftTo: number;
  liftH: number;
  /** carts trail their tractor */
  follow: Veh | null;
  light: number;
}

interface StandCrew {
  st: Stand;
  vehicles: Veh[];
  /** the flight being turned (by id), -1: none */
  serving: number;
  idleUntil: number;
}

const HANDLER_TINTS = [0xffffff, 0xf3d33a, 0xe9eef3, 0x8fb4d9, 0xff9a3c];

function hv(h: number): [number, number] {
  return [Math.sin(h), -Math.cos(h)];
}

export class GroundVehicles {
  readonly group = new THREE.Group();
  readonly lights = new LightField(true);
  private meshes = new Map<Kind | 'conveyor' | 'caterBox', THREE.InstancedMesh>();
  private crews: StandCrew[] = [];
  private extra: Veh[] = [];
  private lightFree: number[] = [];
  private m = new THREE.Matrix4();
  private q = new THREE.Quaternion();
  private e = new THREE.Euler(0, 0, 0, 'YXZ');
  private p = new THREE.Vector3();
  private one = new THREE.Vector3(1, 1, 1);
  private time = 0;
  private motorcade: Veh[] = [];
  private arff: Veh[] = [];
  readonly ramp: RampTraffic;
  private headFree: number[] = [];
  private cartTint = new THREE.Color(0xdfe4ea);

  constructor(
    private sim: Sim,
    private frame: WorldFrame,
    opts: { gse: boolean; ramp: number; aprons: readonly { rings: number[][] }[]; paved: (x: number, z: number) => boolean },
  ) {
    this.group.name = 'groundVehicles';
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62, metalness: 0.15 });
    const caps: Record<string, number> = { tug: 0, cart: 0, belt: 0, fuel: 0, cater: 0, gpu: 0, ops: 8, suv: 10, limo: 3, arff: 4, push: 0, van: 0, lav: 0 };
    this.ramp = new RampTraffic(sim, { scale: opts.ramp, aprons: opts.aprons, paved: opts.paved });
    const rn = this.ramp.max;
    for (const k of ['tug', 'fuel', 'cater', 'belt', 'push', 'van', 'lav']) caps[k] += rn;
    caps.cart += rn * 4;
    if (opts.gse) {
      for (const st of sim.model.stands) {
        if (st.kind !== 'gate') continue;
        const c = this.makeCrew(st);
        this.crews.push(c);
        for (const v of c.vehicles) caps[v.kind]++;
      }
    }
    const add = (k: string, geo: THREE.BufferGeometry, n: number) => {
      const im = new THREE.InstancedMesh(geo, mat, Math.max(1, n));
      im.count = 0;
      im.frustumCulled = false;
      im.castShadow = false;
      im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      this.meshes.set(k as Kind, im);
      this.group.add(im);
    };
    for (const k of Object.keys(MODELS) as Kind[]) add(k, MODELS[k](), caps[k]);
    add('conveyor', conveyorGeo(), caps.belt);
    add('caterBox', caterBoxGeo(), caps.cater);
    for (let i = 0; i < 160 + rn; i++) {
      this.lights.add(0, -1e5, 0, [0, 0, 0], 0, LightKind.wigwag, Math.random(), 0);
      this.lightFree.push(i);
    }
    // headlights for the ramp traffic after dark
    for (let i = 0; i < rn; i++) this.headFree.push(this.lights.add(0, -1e5, 0, [0, 0, 0], 0, LightKind.steady, 0, 0));
    this.lights.build();
    this.group.add(this.lights.points);
    this.planMotorcade();
  }

  // ---------------------------------------------------------------- set-up

  /** Stand frame: a outward from the facade, b to the parked aircraft's right. */
  private at(st: Stand, a: number, b: number, h: number): Pose {
    const nx = st.nx, nz = st.nz, rx = nz, rz = -nx;
    return { x: st.gx + nx * a + rx * b, z: st.gz + nz * a + rz * b, h };
  }

  private veh(kind: Kind, home: Pose, work: Pose | null, tint: number): Veh {
    return { kind, tint: new THREE.Color(tint), pose: { ...home }, home, work, route: null, rs: 0, state: 'home', tNext: 0, lift: 0, liftTo: 0, liftH: 0, follow: null, light: -1 };
  }

  private makeCrew(st: Stand): StandCrew {
    const out = Math.atan2(st.nx, -st.nz); // heading pointing away from the terminal
    const inward = out + Math.PI;
    const toR = Math.atan2(st.nz, st.nx); // heading towards the aircraft's right
    const toAc = toR + Math.PI; // heading from the right side towards the fuselage
    const tint = HANDLER_TINTS[(st.id * 7) % HANDLER_TINTS.length];
    const span = Math.min(st.maxSpan, 65);
    const fuse = span > 50 ? 6 : 4;
    const len = span > 50 ? 64 : span > 30 ? 38 : 30;
    // parked by the terminal on the aircraft's right: the baggage train along
    // the building, everything else in a row just outside it
    const slot = (k: number): Pose => this.at(st, 11, fuse / 2 + 6 + k * 3.4, out);
    const vs: Veh[] = [];
    const tug = this.veh('tug', this.at(st, 4, fuse / 2 + 17, toR), this.at(st, 3.5 + len * 0.22, fuse / 2 + 9, inward), tint);
    vs.push(tug);
    for (let k = 0; k < 3; k++) {
      const c = this.veh('cart', this.at(st, 4, fuse / 2 + 17 - 3.4 * (k + 1), toR), null, 0xdfe4ea);
      c.follow = k === 0 ? tug : vs[vs.length - 1];
      vs.push(c);
    }
    const belt = this.veh('belt', slot(0), this.at(st, 3.5 + len * 0.22, fuse / 2 + 4.8, toAc), tint);
    belt.liftH = fuse * 0.55 + 0.6;
    vs.push(belt);
    if (len > 35) {
      const belt2 = this.veh('belt', slot(1), this.at(st, 3.5 + len * 0.68, fuse / 2 + 4.8, toAc), tint);
      belt2.liftH = fuse * 0.55 + 0.6;
      vs.push(belt2);
    }
    vs.push(this.veh('fuel', slot(2), this.at(st, 3.5 + len * 0.47, fuse / 2 + span * 0.2, inward), 0xffffff));
    const cat = this.veh('cater', slot(3), this.at(st, 3.5 + len * 0.86, fuse / 2 + 3.4, toAc), 0xffffff);
    cat.liftH = fuse * 0.62 + 1.4;
    vs.push(cat);
    vs.push(this.veh('gpu', this.at(st, 1.8, fuse / 2 + 2.2, out), this.at(st, 4.2, 3.0, inward), 0xffffff));
    return { st, vehicles: vs, serving: -1, idleUntil: 0 };
  }

  /** The motorcade waits on the VIP's remote ramp. */
  private planMotorcade() {
    const vip = this.sim.vip;
    if (!vip) return;
    const st = vip.stand;
    const span = Math.max(40, Math.min(st.maxSpan, 70));
    const along = Math.atan2(st.nx, -st.nz);
    const order: Kind[] = ['ops', 'suv', 'suv', 'limo', 'limo', 'suv', 'suv', 'suv', 'arff'];
    order.forEach((k, i) => {
      const pose = this.at(st, 8 + i * 7.5, span / 2 + 9, along);
      const v = this.veh(k, pose, null, 0xffffff);
      this.motorcade.push(v);
    });
  }

  // ---------------------------------------------------------------- per frame

  update(dt: number, simDt: number, night: number, camera: THREE.PerspectiveCamera, viewportH: number) {
    this.time += simDt;
    const t = this.time;
    // the stands
    const byStand = new Map<Stand, Flight>();
    for (const f of this.sim.flights) if (f.stand && f.onGround) byStand.set(f.stand, f);
    for (const c of this.crews) this.stepCrew(c, byStand.get(c.st) ?? null, t, simDt);
    // what the sim drives
    this.extra.length = 0;
    for (const ov of this.sim.wildlife.vehicles) {
      const v = this.opsVeh(ov.id);
      v.pose.x = ov.x;
      v.pose.z = ov.z;
      v.pose.h = ov.hdg;
      this.extra.push(v);
    }
    this.stepArff(t);
    this.ramp.update(simDt);
    this.draw(night, camera, viewportH);
  }

  private opsCache = new Map<number, Veh>();
  private opsVeh(id: number): Veh {
    let v = this.opsCache.get(id);
    if (!v) {
      v = this.veh('ops', { x: 0, z: 0, h: 0 }, null, 0xffffff);
      this.opsCache.set(id, v);
      if (this.opsCache.size > 30) this.opsCache.delete(this.opsCache.keys().next().value!);
    }
    return v;
  }

  /** Fire trucks stand by along the runway while an emergency is on the way in. */
  private stepArff(t: number) {
    const em = this.sim.flights.find((f) => f.emergency && !f.isDep && (f.stage === 'inbound' || f.stage === 'final' || f.stage === 'rollout' || f.stage === 'vacated'));
    if (!em || !em.rwyEnd) {
      this.arff.length = 0;
      return;
    }
    if (this.arff.length) return;
    const e = em.rwyEnd;
    const r = e.rwy;
    const side = 1;
    for (let k = 0; k < 3; k++) {
      const along = 600 + k * 260;
      const off = r.width / 2 + 95 + (k % 2) * 12;
      const x = e.thrX + e.ux * along - e.uz * off * side, z = e.thrZ + e.uz * along + e.ux * off * side;
      this.arff.push(this.veh('arff', { x, z, h: e.hdg + (k % 2 ? 0.3 : -0.2) }, null, 0xffffff));
    }
    void t;
  }

  private stepCrew(c: StandCrew, f: Flight | null, t: number, dt: number) {
    const st = c.st;
    // an aircraft parked on the stand (close to its parking spot, not moving)
    const parked =
      f &&
      (f.stage === 'static' || f.stage === 'parked' || f.stage === 'reqClearance' || f.stage === 'cleared' || f.stage === 'arrived') &&
      Math.hypot(f.nx - st.gx, f.nz - st.gz) < 25;
    const leaving = f && (f.stage === 'reqPush' || f.stage === 'pushing' || f.stage === 'startup');
    if (parked && c.serving !== f!.id && t >= c.idleUntil) {
      c.serving = f!.id;
      // scenery aircraft are caught somewhere in their turnaround
      const head = f!.stage === 'static' || f!.stage === 'parked' ? -Math.random() * 200 : 0;
      for (const v of c.vehicles) {
        if (!v.work) continue;
        const delay = 5 + Math.random() * 70 + head;
        v.tNext = t + delay;
        if (delay < 0) {
          // already out working
          v.state = 'work';
          Object.assign(v.pose, v.work);
          v.liftTo = 1;
          v.lift = 1;
          v.tNext = t + 60 + Math.random() * 240 + delay * 0.5;
        }
      }
    }
    if ((!f || leaving || !parked) && c.serving !== -1) {
      // the aircraft is going (or gone): everybody back to the terminal
      for (const v of c.vehicles) if (v.state === 'work' || v.state === 'out') this.drive(v, v.home, 'back');
      if (!f || leaving) c.serving = -1;
      c.idleUntil = t + 30;
    }
    for (const v of c.vehicles) {
      if (v.follow) continue;
      if (c.serving !== -1 && v.work) {
        if (v.state === 'home' && t >= v.tNext && v.tNext > 0) {
          this.drive(v, v.work, 'out');
          v.tNext = 0;
        } else if (v.state === 'work' && t >= v.tNext) {
          v.liftTo = 0;
          if (v.lift < 0.05) this.drive(v, v.home, 'back');
        }
      }
      this.move(v, dt, t);
    }
    // carts trail the tractor at a coupling distance
    for (const v of c.vehicles) {
      if (!v.follow) continue;
      const L = v.follow.kind === 'tug' ? 3.4 : 3.2;
      const [hx, hz] = hv(v.follow.pose.h);
      const tx = v.follow.pose.x - hx * L, tz = v.follow.pose.z - hz * L;
      const dx = tx - v.pose.x, dz = tz - v.pose.z;
      const d = Math.hypot(dx, dz);
      if (d > 0.01) {
        v.pose.h = Math.atan2(v.follow.pose.x - v.pose.x, -(v.follow.pose.z - v.pose.z));
        const [ux, uz] = hv(v.pose.h);
        v.pose.x = v.follow.pose.x - ux * L;
        v.pose.z = v.follow.pose.z - uz * L;
      }
    }
    // with every vehicle home again, a scenery aircraft gets another turn later
    if (c.serving !== -1 && f && f.stage === 'static' && c.vehicles.every((v) => v.state === 'home' && v.tNext === 0)) {
      c.serving = -1;
      c.idleUntil = t + 120 + Math.random() * 300;
    }
  }

  /** Plan a smooth drive from where the vehicle is to a pose. */
  private drive(v: Veh, to: Pose, state: 'out' | 'back') {
    const a = v.pose;
    const d = Math.hypot(to.x - a.x, to.z - a.z);
    const c = Math.min(18, Math.max(3, d * 0.4));
    const [ax, az] = hv(a.h), [bx, bz] = hv(to.h);
    const P0x = a.x, P0z = a.z, P1x = a.x + ax * c, P1z = a.z + az * c, P2x = to.x - bx * c, P2z = to.z - bz * c, P3x = to.x, P3z = to.z;
    const X: number[] = [], Z: number[] = [], S: number[] = [];
    const N = 24;
    for (let i = 0; i <= N; i++) {
      const t = i / N, u = 1 - t;
      const x = u * u * u * P0x + 3 * u * u * t * P1x + 3 * u * t * t * P2x + t * t * t * P3x;
      const z = u * u * u * P0z + 3 * u * u * t * P1z + 3 * u * t * t * P2z + t * t * t * P3z;
      S.push(i ? S[i - 1] + Math.hypot(x - X[i - 1], z - Z[i - 1]) : 0);
      X.push(x);
      Z.push(z);
    }
    v.route = { x: X, z: Z, s: S };
    v.rs = 0;
    v.state = state;
    v.liftTo = 0;
  }

  private move(v: Veh, dt: number, t: number) {
    v.lift += Math.sign(v.liftTo - v.lift) * Math.min(Math.abs(v.liftTo - v.lift), dt * 0.25);
    const r = v.route;
    if (!r) return;
    if (v.lift > 0.02 && v.state === 'back') return; // lower first
    const L = r.s[r.s.length - 1];
    // ease in and out at walking-to-jogging pace
    const left = L - v.rs;
    const spd = Math.min(5.5, 1 + v.rs * 0.8, 0.6 + left * 0.7);
    v.rs = Math.min(L, v.rs + spd * dt);
    let i = 1;
    while (i < r.s.length - 1 && r.s[i] < v.rs) i++;
    const k = (v.rs - r.s[i - 1]) / Math.max(1e-6, r.s[i] - r.s[i - 1]);
    v.pose.x = r.x[i - 1] + (r.x[i] - r.x[i - 1]) * k;
    v.pose.z = r.z[i - 1] + (r.z[i] - r.z[i - 1]) * k;
    const dx = r.x[i] - r.x[i - 1], dz = r.z[i] - r.z[i - 1];
    if (dx * dx + dz * dz > 1e-6) v.pose.h = Math.atan2(dx, -dz);
    if (v.rs >= L - 0.01) {
      v.route = null;
      if (v.state === 'out') {
        v.state = 'work';
        v.liftTo = v.liftH > 0 ? 1 : 0;
        v.tNext = t + 90 + Math.random() * 220;
        if (v.work) v.pose.h = v.work.h;
      } else {
        v.state = 'home';
        v.tNext = 0;
        v.pose.h = v.home.h;
      }
    }
  }

  // ---------------------------------------------------------------- drawing

  private draw(night: number, camera: THREE.PerspectiveCamera, viewportH: number) {
    const counts = new Map<string, number>();
    const put = (k: string, x: number, y: number, z: number, h: number, pitch: number, tint: THREE.Color | null) => {
      const im = this.meshes.get(k as Kind)!;
      const i = counts.get(k) ?? 0;
      if (i >= im.instanceMatrix.count) return;
      this.e.set(pitch, -h, 0);
      this.q.setFromEuler(this.e);
      this.m.compose(this.p.set(x, y, z), this.q, this.one);
      im.setMatrixAt(i, this.m);
      if (tint) im.setColorAt(i, tint);
      counts.set(k, i + 1);
    };
    const usedLights: number[] = [];
    const light = (x: number, y: number, z: number, col: [number, number, number], kind: number, phase: number, size = 0.5, day = kind === LightKind.wigwag ? 0.5 : 0.05) => {
      const i = this.lightFree[usedLights.length];
      if (i === undefined) return;
      usedLights.push(i);
      this.lights.setPos(i, x, y, z);
      this.lights.setColor(i, col[0], col[1], col[2]);
      this.lights.setSize(i, size);
      this.lights.setDay(i, day);
      void phase;
    };
    const all = (vs: Veh[], movingOnly: boolean) => {
      for (const v of vs) {
        const { x, z, h } = v.pose;
        const y = this.frame.y(x, z, PAVE_LIFT);
        put(v.kind, x, y, z, h, 0, v.tint);
        const [hx, hz] = hv(h);
        if (v.kind === 'belt') {
          // the conveyor tilts up towards the hold door
          const ang = Math.atan2(v.lift * v.liftH, 7.6);
          put('conveyor', x - hx * 3.0, y + 1.15, z - hz * 3.0, h, ang, null);
        } else if (v.kind === 'cater') {
          put('caterBox', x + hx * 0.6, y + 1.0 + v.lift * v.liftH, z + hz * 0.6, h, 0, null);
        }
        // amber beacons on anything moving; lights on the special vehicles
        const moving = !!v.route;
        if (v.kind === 'ops') light(x, y + 2.4, z, [2.2, 1.2, 0.1], LightKind.wigwag, 0);
        else if (v.kind === 'suv' || v.kind === 'limo') {
          if (v === this.motorcade[1] || v === this.motorcade[6]) light(x, y + 1.6, z, [0.4, 0.6, 2.4], LightKind.wigwag, 0.5);
        } else if (v.kind === 'arff') light(x, y + 3.6, z, [2.4, 0.2, 0.1], LightKind.wigwag, 0.25);
        else if (moving && (night > 0.3 || !movingOnly)) light(x, y + 2.1, z, [1.8, 0.9, 0.1], LightKind.wigwag, 0);
      }
    };
    for (const c of this.crews) all(c.vehicles, true);
    all(this.extra, false);
    all(this.motorcade, false);
    all(this.arff, false);
    // ramp traffic: beacons always turning, headlights after dark
    let heads = 0;
    for (const v of this.ramp.vehicles) {
      const { x, z, h } = v.pose;
      const y = this.frame.y(x, z, PAVE_LIFT);
      put(v.kind, x, y, z, h, 0, v.tint);
      const [hx, hz] = hv(h);
      if (v.kind === 'belt') put('conveyor', x - hx * 3.0, y + 1.15, z - hz * 3.0, h, 0.08, null);
      else if (v.kind === 'cater') put('caterBox', x + hx * 0.6, y + 1.0, z + hz * 0.6, h, 0, null);
      for (const p of v.carts) put('cart', p.x, this.frame.y(p.x, p.z, PAVE_LIFT), p.z, p.h, 0, this.cartTint);
      // a flashing amber dot is how the tower spots them in daylight
      light(x, y + (BEACON_Y[v.kind] ?? 2.2), z, [1.9, 0.95, 0.1], LightKind.wigwag, 0, 0.65, 0.8);
      if (night > 0.25 && heads < this.headFree.length) {
        const i = this.headFree[heads++];
        this.lights.setPos(i, x + hx * (v.half + 0.3), y + 0.9, z + hz * (v.half + 0.3));
        this.lights.setColor(i, 1.5, 1.35, 1.1);
        this.lights.setSize(i, 0.4);
        this.lights.setDay(i, 0);
      }
    }
    for (let j = heads; j < this.headFree.length; j++) this.lights.setSize(this.headFree[j], 0);
    for (const [k, im] of this.meshes) {
      im.count = counts.get(k) ?? 0;
      im.instanceMatrix.needsUpdate = true;
      if (im.instanceColor) im.instanceColor.needsUpdate = true;
    }
    // park the lights we did not use
    for (let j = usedLights.length; j < this.lightFree.length; j++) {
      const i = this.lightFree[j];
      this.lights.setSize(i, 0);
    }
    this.lights.commit();
    this.lights.update(this.time, night, camera, viewportH);
  }
}
