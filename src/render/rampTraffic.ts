import * as THREE from 'three';
import type { BuildingData } from '../data/types';
import type { Flight, Stage } from '../sim/flight';
import type { Sim } from '../sim/sim';

// Ramp traffic with no job in the game. Baggage tractors pulling carts, fuel
// and catering trucks, belt loaders, pushback tractors, lavatory trucks and
// crew vans come out of a terminal's baggage rooms or a hangar door, drive
// across the apron to some other door and go back inside. Each trip draws
// its vehicle and both ends at random. Drivers keep right, keep their
// distance from the vehicle ahead, hold short of aircraft crossing their way,
// pull over for aircraft taxiing along their lane and stay out of the way of
// pushbacks and jet blast.

export type RampKind = 'tug' | 'fuel' | 'cater' | 'belt' | 'push' | 'van' | 'lav';

export interface RampPose {
  x: number;
  z: number;
  h: number; // heading (rad, clockwise from north)
}

export interface RampVehicle {
  kind: RampKind;
  tint: THREE.Color;
  pose: RampPose;
  /** half the vehicle's length (m) */
  half: number;
  /** baggage carts towed behind (tractors only) */
  carts: RampPose[];
}

const LANE = 4.5; // keep-right offset from the taxi centreline (m)
const DOOR = 1.8; // and through a door
const STEP = 2; // route sampling (m)
const CELL = 4; // drivable-area grid (m)
/** grid flags: drawn pavement, inside an apron, inside a building, near a runway, under a canopy */
const PAVED = 1, APRON = 2, BLDG = 4, RWY = 8, ROOF = 16;
/** sideways positions tried when the lane is blocked (+ right of the lane) */
const ASIDE = [6, 10, 14, 18, 23, 28, 34, 40, -8, -13, -18, -24, -30];
const PARKED: ReadonlySet<Stage> = new Set<Stage>(['static', 'parked', 'reqClearance', 'cleared', 'reqPush', 'arrived']);
const AIRBORNE: ReadonlySet<Stage> = new Set<Stage>(['takeoff', 'climb', 'inbound', 'final', 'goAround', 'gone']);

const HANDLER = [0xffffff, 0xf3d33a, 0xe9eef3, 0x8fb4d9, 0xff9a3c];

const TYPES: { kind: RampKind; w: number; cruise: number; half: number; tints: number[] }[] = [
  { kind: 'tug', w: 0.32, cruise: 5.8, half: 1.4, tints: HANDLER },
  { kind: 'fuel', w: 0.17, cruise: 7.0, half: 3.4, tints: [0xffffff, 0xf2efe6] },
  { kind: 'cater', w: 0.16, cruise: 6.5, half: 3.5, tints: [0xffffff, 0xf4f4f0] },
  { kind: 'van', w: 0.11, cruise: 8.0, half: 2.7, tints: [0xffffff, 0xe6e9ec, 0xf3d33a] },
  { kind: 'belt', w: 0.08, cruise: 5.0, half: 3.0, tints: HANDLER },
  { kind: 'push', w: 0.09, cruise: 6.2, half: 3.0, tints: [0xf3d33a, 0x9aa9b8, 0xffffff, 0xff9a3c] },
  { kind: 'lav', w: 0.07, cruise: 6.5, half: 2.7, tints: [0xffffff] },
];

interface Portal {
  /** inside the building, where a vehicle appears or disappears */
  ix: number;
  iz: number;
  /** just outside the door */
  ox: number;
  oz: number;
  node: number;
  comp: number;
}

interface Route {
  x: Float32Array;
  z: Float32Array;
  /** unit direction of travel */
  tx: Float32Array;
  tz: Float32Array;
  /** speed limit for the curve (m/s) */
  vl: Float32Array;
  n: number;
  len: number;
}

interface Zone {
  ax: number;
  az: number;
  bx: number;
  bz: number;
  r: number;
  /** a parked aircraft's fuselage: vehicles drive under wings, never through a fuselage */
  parked: boolean;
  /** where a moving aircraft will be in more than a few seconds: keep out of it, but
   *  crossing it on the way to the side of the taxiway is fine */
  soft: boolean;
  /** an aircraft standing still (parked, or waiting with engines running): plan round it */
  still: boolean;
}

interface Car extends RampVehicle {
  id: number;
  route: Route;
  s: number;
  v: number;
  cruise: number;
  /** sideways displacement from the lane (m, + right) */
  lat: number;
  latTo: number;
  steer: number;
  /** hold short here (route distance) */
  stopS: number;
  planIn: number;
  /** stuck behind an aircraft or another vehicle: seconds so far */
  stuckPlane: number;
  stuckCar: number;
  stuckAll: number;
  /** squeeze past other vehicles for a while (a jam at a junction) */
  ghostCar: number;
  comp: number;
  /** this leg ends at a door (and the vehicle goes inside), else at a spot by the road */
  toDoor: boolean;
  /** the network node the leg ends at */
  node: number;
  /** seconds left parked at the spot (0 while driving) */
  park: number;
  gone: boolean;
}

/** Where a vehicle sets off from when it is already out on the apron. */
interface Here {
  x: number;
  z: number;
  h: number;
  node: number;
  /** how it pulls away (flat x,z points), else straight ahead */
  lead?: number[];
}

function rnd(a: number, b: number) {
  return a + Math.random() * (b - a);
}

/** Distance between segments ab and cd (0 where they cross). */
function segSeg(ax: number, az: number, bx: number, bz: number, cx: number, cz: number, dx: number, dz: number) {
  const o = (px: number, pz: number, qx: number, qz: number, rx: number, rz: number) => (qx - px) * (rz - pz) - (qz - pz) * (rx - px);
  if (o(ax, az, bx, bz, cx, cz) * o(ax, az, bx, bz, dx, dz) < 0 && o(cx, cz, dx, dz, ax, az) * o(cx, cz, dx, dz, bx, bz) < 0) return 0;
  return Math.min(segDist(ax, az, cx, cz, dx, dz), segDist(bx, bz, cx, cz, dx, dz), segDist(cx, cz, ax, az, bx, bz), segDist(dx, dz, ax, az, bx, bz));
}

function segDist(px: number, pz: number, ax: number, az: number, bx: number, bz: number) {
  const dx = bx - ax, dz = bz - az;
  const L2 = dx * dx + dz * dz;
  let t = L2 > 1e-9 ? ((px - ax) * dx + (pz - az) * dz) / L2 : 0;
  t = t < 0 ? 0 : t > 1 ? 1 : t;
  const qx = ax + dx * t - px, qz = az + dz * t - pz;
  return Math.sqrt(qx * qx + qz * qz);
}

export class RampTraffic {
  private grid: Uint8Array = new Uint8Array(0);
  private gx0 = 0;
  private gz0 = 0;
  private gw = 0;
  private gh = 0;
  /** network: node positions (the sim's taxi nodes first, then service-road points) */
  private px: number[] = [];
  private pz: number[] = [];
  /** per node, the drivable edges [neighbour, length] */
  private adj = new Map<number, number[]>();
  private comp = new Map<number, number>();
  private portals: Portal[] = [];
  private byComp = new Map<number, Portal[]>();
  /** nodes of each connected piece, for parking spots */
  private compNodes = new Map<number, number[]>();
  private cars: Car[] = [];
  private zones: Zone[] = [];
  /** network edges with an aircraft standing on them (rebuilt with the zones) */
  private blocked = new Map<number, boolean>();
  private zoneIn = 0;
  private spawnIn = 0;
  private nextId = 1;
  private time = 0;
  private seeded = false;
  readonly target: number;
  readonly max: number;
  private b = { ax: 0, az: 0, bx: 0, bz: 0 };

  constructor(private sim: Sim, opts: { scale: number; aprons: readonly { rings: number[][] }[]; paved: (x: number, z: number) => boolean }) {
    const osm = sim.model.osm;
    this.buildNetwork(opts.aprons, osm.buildings, opts.paved);
    this.buildPortals(osm.buildings);
    // how busy: by the size of the apron network the doors reach
    let len = 0;
    const comps = new Set(this.portals.map((p) => p.comp));
    for (const [a, list] of this.adj) {
      if (!comps.has(this.comp.get(a)!)) continue;
      for (let i = 1; i < list.length; i += 2) len += list[i] / 2;
    }
    const usable = this.portals.length > 0;
    this.max = usable ? Math.round(Math.min(26, Math.max(8, len / 520)) * Math.max(0.3, opts.scale)) : 0;
    this.target = this.max;
  }

  get vehicles(): readonly RampVehicle[] {
    return this.cars;
  }

  /** For tests: what the network looks like. */
  stats() {
    let len = 0;
    for (const list of this.adj.values()) for (let i = 1; i < list.length; i += 2) len += list[i] / 2;
    return { nodes: this.adj.size, len: Math.round(len), portals: this.portals.length, comps: this.byComp.size, target: this.target, cars: this.cars.length };
  }

  // ---------------------------------------------------------------- set-up

  private cell(x: number, z: number): number {
    const i = Math.floor((x - this.gx0) / CELL), j = Math.floor((z - this.gz0) / CELL);
    if (i < 0 || j < 0 || i >= this.gw || j >= this.gh) return 0;
    return this.grid[j * this.gw + i];
  }

  /** On drawn pavement, off the runways and outside every building? */
  private drivable(x: number, z: number): boolean {
    return (this.cell(x, z) & (PAVED | BLDG | RWY)) === PAVED;
  }

  /** Scanline-fill rings (even-odd, so holes stay open) with a flag. */
  private fill(rings: number[][], flag: number) {
    let z0 = Infinity, z1 = -Infinity;
    for (const r of rings) for (let k = 1; k < r.length; k += 2) (z0 = Math.min(z0, r[k])), (z1 = Math.max(z1, r[k]));
    const j0 = Math.max(0, Math.floor((z0 - this.gz0) / CELL)), j1 = Math.min(this.gh - 1, Math.floor((z1 - this.gz0) / CELL));
    const xs: number[] = [];
    for (let j = j0; j <= j1; j++) {
      const z = this.gz0 + (j + 0.5) * CELL;
      xs.length = 0;
      for (const r of rings) {
        const n = r.length / 2;
        for (let a = 0, b = n - 1; a < n; b = a++) {
          const za = r[a * 2 + 1], zb = r[b * 2 + 1];
          if (za > z === zb > z) continue;
          xs.push(r[a * 2] + ((z - za) / (zb - za)) * (r[b * 2] - r[a * 2]));
        }
      }
      xs.sort((p, q) => p - q);
      for (let k = 0; k + 1 < xs.length; k += 2) {
        const i0 = Math.max(0, Math.ceil((xs[k] - this.gx0) / CELL - 0.5)), i1 = Math.min(this.gw - 1, Math.floor((xs[k + 1] - this.gx0) / CELL - 0.5));
        for (let i = i0; i <= i1; i++) {
          this.grid[j * this.gw + i] |= flag;
        }
      }
    }
  }

  private buildNetwork(aprons: readonly { rings: number[][] }[], buildings: BuildingData[], paved: (x: number, z: number) => boolean) {
    const m = this.sim.model;
    // the grid covers the aprons
    let x0 = Infinity, z0 = Infinity, x1 = -Infinity, z1 = -Infinity;
    for (const a of aprons)
      for (let k = 0; k < a.rings[0].length; k += 2) {
        x0 = Math.min(x0, a.rings[0][k]);
        x1 = Math.max(x1, a.rings[0][k]);
        z0 = Math.min(z0, a.rings[0][k + 1]);
        z1 = Math.max(z1, a.rings[0][k + 1]);
      }
    if (!isFinite(x0)) return;
    this.gx0 = x0 - 120;
    this.gz0 = z0 - 120;
    this.gw = Math.ceil((x1 - x0 + 240) / CELL);
    this.gh = Math.ceil((z1 - z0 + 240) / CELL);
    if (this.gw * this.gh > 4e6) return;
    this.grid = new Uint8Array(this.gw * this.gh);
    // what is drawn as pavement, which of it is apron, and where nobody drives
    for (let j = 0; j < this.gh; j++)
      for (let i = 0; i < this.gw; i++) if (paved(this.gx0 + (i + 0.5) * CELL, this.gz0 + (j + 0.5) * CELL)) this.grid[j * this.gw + i] = PAVED;
    for (const a of aprons) this.fill(a.rings, APRON);
    for (const r of m.runways) {
      const hw = r.width / 2 + 45, px = -r.uz * hw, pz = r.ux * hw;
      const ax = r.a.x - r.ux * 60, az = r.a.z - r.uz * 60, bx = r.b.x + r.ux * 60, bz = r.b.z + r.uz * 60;
      this.fill([[ax + px, az + pz, bx + px, bz + pz, bx - px, bz - pz, ax - px, az - pz]], RWY);
    }
    // buildings are solid; canopies can be driven under
    for (const b of buildings) {
      if (b.k === 'residential') continue;
      this.fill([b.p, ...(b.hl ?? [])], b.k === 'roof' ? ROOF : BLDG);
    }
    // the taxi edges the vehicles share: on the apron, clear of every runway
    const use: number[] = [];
    for (const e of m.edges) {
      if ((e.kind !== 'taxiway' && e.kind !== 'taxilane') || e.zones.length || e.rwy) continue;
      const A = m.nodes[e.a], B = m.nodes[e.b];
      if (A.rwy || B.rwy || A.hold || B.hold) continue;
      const mx = (A.x + B.x) / 2, mz = (A.z + B.z) / 2;
      if (!(this.cell(mx, mz) & APRON) || !this.drivable(mx, mz)) continue;
      use.push(e.id);
    }
    for (const nd of m.nodes) {
      this.px.push(nd.x);
      this.pz.push(nd.z);
    }
    for (const id of use) this.link(m.edges[id].a, m.edges[id].b);
    this.buildServiceRoads();
    this.joinPieces();
    // connected pieces
    let c = 0;
    for (const start of this.adj.keys()) {
      if (this.comp.has(start)) continue;
      const stack = [start];
      this.comp.set(start, c);
      while (stack.length) {
        const a = stack.pop()!;
        const l = this.adj.get(a)!;
        for (let i = 0; i < l.length; i += 2)
          if (!this.comp.has(l[i])) {
            this.comp.set(l[i], c);
            stack.push(l[i]);
          }
      }
      c++;
    }
  }

  private addNode(x: number, z: number): number {
    this.px.push(x);
    this.pz.push(z);
    return this.px.length - 1;
  }

  private link(a: number, b: number) {
    const L = Math.hypot(this.px[b] - this.px[a], this.pz[b] - this.pz[a]);
    if (a === b || L < 0.01) return;
    for (const [p, q] of [[a, b], [b, a]]) {
      let l = this.adj.get(p);
      if (!l) this.adj.set(p, (l = []));
      l.push(q, L);
    }
  }

  /** Is the straight line from a to b on open apron? */
  private clearLine(ax: number, az: number, bx: number, bz: number): boolean {
    const L = Math.hypot(bx - ax, bz - az);
    const n = Math.max(1, Math.ceil(L / (CELL * 0.75)));
    for (let k = 0; k <= n; k++) if (!this.drivable(ax + ((bx - ax) * k) / n, az + ((bz - az) * k) / n)) return false;
    return true;
  }

  /**
   * The service road behind the parked aircraft's tails, along each row of
   * gates: where the ramp's vehicles really drive, and the only way along an
   * apron whose map has no taxilane on it.
   */
  private buildServiceRoads() {
    const gates = this.sim.model.stands.filter((s) => s.kind === 'gate');
    // rows of gates along one wall: neighbours facing the same way, side by side
    const row = new Map<number, number>();
    const find = (i: number): number => {
      let r = i;
      while (row.get(r) !== undefined && row.get(r) !== r) r = row.get(r)!;
      return r;
    };
    gates.forEach((_, i) => row.set(i, i));
    for (let i = 0; i < gates.length; i++)
      for (let j = i + 1; j < gates.length; j++) {
        const a = gates[i], b = gates[j];
        if (a.nx * b.nx + a.nz * b.nz < 0.8) continue;
        const dx = b.gx - a.gx, dz = b.gz - a.gz;
        const along = Math.abs(dx * -a.nz + dz * a.nx), across = Math.abs(dx * a.nx + dz * a.nz);
        if (along > 95 || across > 25) continue;
        row.set(find(j), find(i));
      }
    const rows = new Map<number, typeof gates>();
    gates.forEach((g, i) => {
      const r = find(i);
      if (!rows.has(r)) rows.set(r, []);
      rows.get(r)!.push(g);
    });
    const base = this.px.length;
    for (const list of rows.values()) {
      if (list.length < 2) continue;
      // along the wall
      let tx = 0, tz = 0, nx = 0, nz = 0;
      for (const g of list) {
        nx += g.nx;
        nz += g.nz;
      }
      const N = Math.hypot(nx, nz) || 1;
      nx /= N;
      nz /= N;
      tx = -nz;
      tz = nx;
      list.sort((p, q) => p.gx * tx + p.gz * tz - (q.gx * tx + q.gz * tz));
      const depths = list.map((g) => g.depth).sort((p, q) => p - q);
      // behind the tails and short of the taxilane, but still on the pavement
      const room = list
        .map((g) => {
          let d = 30;
          while (d < 110 && this.drivable(g.gx + g.nx * (d + 2), g.gz + g.nz * (d + 2))) d += 2;
          return d;
        })
        .sort((p, q) => p - q);
      const D = Math.min(Math.max(40, Math.min(74, depths[depths.length >> 1] - 22)), room[room.length >> 1] - 9);
      if (D < 36) continue;
      const pts: number[] = [];
      const first = list[0], last = list[list.length - 1];
      pts.push(first.gx + first.nx * D - tx * 28, first.gz + first.nz * D - tz * 28);
      for (const g of list) pts.push(g.gx + g.nx * D, g.gz + g.nz * D);
      pts.push(last.gx + last.nx * D + tx * 28, last.gz + last.nz * D + tz * 28);
      // nodes every ~15 m; the road stops where a building or the apron's edge does
      let prev = -1;
      for (let k = 0; k + 2 < pts.length; k += 2) {
        const ax = pts[k], az = pts[k + 1], bx = pts[k + 2], bz = pts[k + 3];
        const L = Math.hypot(bx - ax, bz - az);
        const n = Math.max(1, Math.round(L / 15));
        for (let i = k === 0 ? 0 : 1; i <= n; i++) {
          const x = ax + ((bx - ax) * i) / n, z = az + ((bz - az) * i) / n;
          const id = this.drivable(x, z) ? this.addNode(x, z) : -1;
          if (id >= 0 && prev >= 0 && this.clearLine(this.px[prev], this.pz[prev], x, z)) this.link(prev, id);
          prev = id;
        }
      }
    }
    // join the roads to the taxi lines they meet or end near
    const roadEnd = (id: number) => (this.adj.get(id)?.length ?? 0) <= 2;
    const taxi = [...this.adj.keys()].filter((id) => id < base);
    for (let id = base; id < this.px.length; id++) {
      const x = this.px[id], z = this.pz[id];
      const reach = roadEnd(id) ? 90 : 14;
      let best = -1, bd = reach;
      for (const t of taxi) {
        const d = Math.hypot(this.px[t] - x, this.pz[t] - z);
        if (d < bd && this.clearLine(x, z, this.px[t], this.pz[t])) {
          bd = d;
          best = t;
        }
      }
      if (best >= 0) this.link(id, best);
    }
    // and to each other where two rows' roads meet (a pier's corner), or
    // carry on along the same apron past a gap in the gates
    const endDir = (a: number): [number, number] | null => {
      const l = this.adj.get(a);
      if (!l || l.length !== 2) return null;
      const dx = this.px[a] - this.px[l[0]], dz = this.pz[a] - this.pz[l[0]];
      const L = Math.hypot(dx, dz) || 1;
      return [dx / L, dz / L];
    };
    for (let a = base; a < this.px.length; a++) {
      if (!roadEnd(a)) continue;
      const da = endDir(a);
      let best = -1, bd = Infinity;
      for (let b = base; b < this.px.length; b++) {
        if (b === a || (this.adj.get(a) ?? []).includes(b)) continue;
        const dx = this.px[b] - this.px[a], dz = this.pz[b] - this.pz[a];
        const d = Math.hypot(dx, dz);
        if (d >= bd || d > 140) continue;
        if (d > 45) {
          // a long link only straight on from one road end into another
          const db = endDir(b);
          if (!da || !db || (da[0] * dx + da[1] * dz) / d < 0.85 || -(db[0] * dx + db[1] * dz) / d < 0.85) continue;
        }
        if (this.clearLine(this.px[a], this.pz[a], this.px[b], this.pz[b])) {
          bd = d;
          best = b;
        }
      }
      if (best >= 0) this.link(a, best);
    }
  }

  /**
   * Pieces of road that open apron separates (no taxi line mapped across it)
   * get a straight link between their nearest points.
   */
  private joinPieces() {
    const ids = [...this.adj.keys()];
    const root = new Map<number, number>();
    const find = (a: number): number => {
      let r = a;
      while (root.get(r) !== r) r = root.get(r)!;
      return r;
    };
    for (const id of ids) root.set(id, id);
    for (const [a, l] of this.adj) for (let i = 0; i < l.length; i += 2) root.set(find(a), find(l[i]));
    for (let pass = 0; pass < 6; pass++) {
      // the shortest clear link from each piece to any other
      const best = new Map<number, [number, number, number]>();
      for (let i = 0; i < ids.length; i++) {
        const a = ids[i], ra = find(a);
        const ax = this.px[a], az = this.pz[a];
        for (let j = i + 1; j < ids.length; j++) {
          const b = ids[j];
          const dx = this.px[b] - ax, dz = this.pz[b] - az;
          if (dx > 140 || dx < -140 || dz > 140 || dz < -140) continue;
          const rb = find(b);
          if (ra === rb) continue;
          const d = Math.hypot(dx, dz);
          if (d > 140) continue;
          const key = Math.min(ra, rb) * 1e6 + Math.max(ra, rb);
          const cur = best.get(key);
          if (cur && cur[2] <= d) continue;
          if (!this.clearLine(ax, az, this.px[b], this.pz[b])) continue;
          best.set(key, [a, b, d]);
        }
      }
      let joined = 0;
      for (const [a, b] of [...best.values()].sort((p, q) => p[2] - q[2])) {
        if (find(a) === find(b)) continue;
        this.link(a, b);
        root.set(find(a), find(b));
        joined++;
      }
      if (!joined) break;
    }
  }

  /** Doors: the walls of terminals, hangars and sheds that face the apron. */
  private buildPortals(buildings: BuildingData[]) {
    const m = this.sim.model;
    if (!this.grid.length) return;
    const nodes = [...this.adj.keys()];
    const gates = m.stands.filter((s) => s.kind === 'gate');
    const found: Portal[] = [];
    for (const b of buildings) {
      if (b.k === 'residential' || b.k === 'parking' || b.k === 'tower') continue;
      const p = b.p;
      const n = p.length / 2;
      if (n < 3) continue;
      // winding, so the outward normal is known
      let area = 0;
      for (let a = 0, c = n - 1; a < n; c = a++) area += p[c * 2] * p[a * 2 + 1] - p[a * 2] * p[c * 2 + 1];
      if (Math.abs(area) / 2 < 200) continue;
      const sgn = area > 0 ? 1 : -1;
      for (let a = 0; a < n; a++) {
        const c = (a + 1) % n;
        const ax = p[a * 2], az = p[a * 2 + 1], cx = p[c * 2], cz = p[c * 2 + 1];
        const L = Math.hypot(cx - ax, cz - az);
        if (L < 14) continue;
        const ux = (cx - ax) / L, uz = (cz - az) / L;
        // outward normal for this winding
        const nx = uz * sgn, nz = -ux * sgn;
        for (let t = 7; t <= L - 7; t += 26) {
          const x = ax + ux * t, z = az + uz * t;
          if (!(this.cell(x - nx * 4, z - nz * 4) & (BLDG | ROOF))) continue;
          // the pavement may stop short of the wall
          let out = 3;
          while (out <= 14 && !this.drivable(x + nx * out, z + nz * out)) out += 1.5;
          if (out > 14 || !this.drivable(x + nx * (out + 8), z + nz * (out + 8))) continue;
          // the taxi line straight out from the door
          let best = -1, bs = Infinity;
          for (const nd of nodes) {
            const dx = this.px[nd] - x, dz = this.pz[nd] - z;
            const along = dx * nx + dz * nz;
            if (along < 14 || along > 240) continue;
            const perp = Math.abs(dx * nz - dz * nx);
            if (perp > 22) continue;
            const s = perp * 1.5 + along * 0.1;
            if (s < bs) {
              bs = s;
              best = nd;
            }
          }
          if (best < 0) continue;
          const Jx = this.px[best], Jz = this.pz[best];
          const ox = x + nx * (out + 1), oz = z + nz * (out + 1);
          // the drive out must stay on the apron and pass between parked aircraft, not through one
          let ok = this.clearLine(ox, oz, Jx, Jz);
          for (const st of gates) {
            if (!ok) break;
            if (Math.abs(st.gx - x) > 320 || Math.abs(st.gz - z) > 320) continue;
            const L = Math.min(st.depth, 50);
            const ex = st.gx + st.nx * L, ez = st.gz + st.nz * L;
            const d = Math.min(segDist(ox, oz, st.gx, st.gz, ex, ez), segDist(st.gx + st.nx * 25, st.gz + st.nz * 25, ox, oz, Jx, Jz), segDist(ex, ez, ox, oz, Jx, Jz));
            if (d < 4.5) ok = false;
          }
          if (!ok) continue;
          found.push({ ix: x - nx * 6, iz: z - nz * 6, ox, oz, node: best, comp: this.comp.get(best)! });
        }
      }
    }
    // spread out: no two doors closer than 50 m
    for (const q of found.sort(() => Math.random() - 0.5)) {
      if (this.portals.some((o) => Math.hypot(o.ox - q.ox, o.oz - q.oz) < 50)) continue;
      this.portals.push(q);
    }
    for (const q of this.portals) {
      let l = this.byComp.get(q.comp);
      if (!l) this.byComp.set(q.comp, (l = []));
      l.push(q);
    }
    for (const [id, c] of this.comp) {
      if (!this.byComp.has(c)) continue;
      let l = this.compNodes.get(c);
      if (!l) this.compNodes.set(c, (l = []));
      l.push(id);
    }
  }

  // ---------------------------------------------------------------- trips

  /** Does an aircraft standing still sit across this network edge (either lane)? */
  private edgeBlocked(a: number, b: number): boolean {
    const key = a < b ? a * 1e6 + b : b * 1e6 + a;
    let v = this.blocked.get(key);
    if (v === undefined) {
      v = false;
      const ax = this.px[a], az = this.pz[a], bx = this.px[b], bz = this.pz[b];
      for (const q of this.zones) {
        if (!q.still) continue;
        const m = q.r + LANE + 2.5;
        if (Math.min(ax, bx) - m > Math.max(q.ax, q.bx) || Math.max(ax, bx) + m < Math.min(q.ax, q.bx)) continue;
        if (Math.min(az, bz) - m > Math.max(q.az, q.bz) || Math.max(az, bz) + m < Math.min(q.az, q.bz)) continue;
        if (segSeg(ax, az, bx, bz, q.ax, q.az, q.bx, q.bz) < m) {
          v = true;
          break;
        }
      }
      this.blocked.set(key, v);
    }
    return v;
  }

  /** Does the straight drive from (ax,az) to (bx,bz) pass through an aircraft's space? */
  private lineHitsZone(ax: number, az: number, bx: number, bz: number, pad: number): boolean {
    for (const q of this.zones) if (!q.soft && segSeg(ax, az, bx, bz, q.ax, q.az, q.bx, q.bz) < q.r + pad) return true;
    return false;
  }

  /** Shortest drive over the shared taxi lines (node ids) that no standing aircraft blocks, or null. */
  private path(from: number, to: number): number[] | null {
    const dist = new Map<number, number>([[from, 0]]);
    const prev = new Map<number, number>();
    // small binary heap of [d, node]
    const heap: number[] = [0, from];
    const pop = () => {
      const d = heap[0], n = heap[1];
      const ld = heap[heap.length - 2], ln = heap[heap.length - 1];
      heap.length -= 2;
      if (heap.length) {
        heap[0] = ld;
        heap[1] = ln;
        let i = 0;
        const N = heap.length / 2;
        for (;;) {
          const l = i * 2 + 1, r = l + 1;
          let s = i;
          if (l < N && heap[l * 2] < heap[s * 2]) s = l;
          if (r < N && heap[r * 2] < heap[s * 2]) s = r;
          if (s === i) break;
          [heap[i * 2], heap[s * 2]] = [heap[s * 2], heap[i * 2]];
          [heap[i * 2 + 1], heap[s * 2 + 1]] = [heap[s * 2 + 1], heap[i * 2 + 1]];
          i = s;
        }
      }
      return [d, n];
    };
    const push = (d: number, n: number) => {
      heap.push(d, n);
      let i = heap.length / 2 - 1;
      while (i > 0) {
        const p = (i - 1) >> 1;
        if (heap[p * 2] <= heap[i * 2]) break;
        [heap[i * 2], heap[p * 2]] = [heap[p * 2], heap[i * 2]];
        [heap[i * 2 + 1], heap[p * 2 + 1]] = [heap[p * 2 + 1], heap[i * 2 + 1]];
        i = p;
      }
    };
    while (heap.length) {
      const [d, a] = pop();
      if (a === to) break;
      if (d > (dist.get(a) ?? Infinity)) continue;
      const l = this.adj.get(a)!;
      for (let i = 0; i < l.length; i += 2) {
        const b = l[i], nd = d + l[i + 1];
        if (nd < (dist.get(b) ?? Infinity) && !this.edgeBlocked(a, b)) {
          dist.set(b, nd);
          prev.set(b, a);
          push(nd, b);
        }
      }
    }
    if (!dist.has(to)) return null;
    const out = [to];
    while (out[out.length - 1] !== from) out.push(prev.get(out[out.length - 1])!);
    return out.reverse();
  }

  /**
   * Out of a door (or away from where the vehicle is parked), along the taxi
   * lines and service roads keeping right, and into a door (or onto a spot
   * beside the road).
   */
  private makeRoute(A: Portal | Here, B: Portal | number): Route | null {
    const from = A.node, to = typeof B === 'number' ? B : B.node;
    if (from === to) return null;
    const ids = this.path(from, to);
    if (!ids || ids.length < 2) return null;
    const px: number[] = [], pz: number[] = [], off: number[] = [];
    if ('ix' in A) {
      px.push(A.ix, A.ox);
      pz.push(A.iz, A.oz);
      off.push(DOOR, DOOR);
    } else if (A.lead) {
      px.push(A.x);
      pz.push(A.z);
      off.push(0);
      for (let k = 0; k < A.lead.length; k += 2) {
        px.push(A.lead[k]);
        pz.push(A.lead[k + 1]);
        off.push(0);
      }
    } else {
      // pull away the way the vehicle is facing, turning round if it has to
      px.push(A.x, A.x + Math.sin(A.h) * 7);
      pz.push(A.z, A.z - Math.cos(A.h) * 7);
      off.push(0, 0);
    }
    for (const id of ids) {
      px.push(this.px[id]);
      pz.push(this.pz[id]);
      off.push(LANE);
    }
    if (typeof B === 'number') {
      // park beside the road
      off[off.length - 1] = LANE + 4;
    } else {
      px.push(B.ox, B.ix);
      pz.push(B.oz, B.iz);
      off.push(DOOR, DOOR);
    }
    let x: number[] = [], z: number[] = [];
    const n = px.length;
    for (let i = 0; i < n; i++) {
      let tx = 0, tz = 0;
      if (i > 0) {
        const L = Math.hypot(px[i] - px[i - 1], pz[i] - pz[i - 1]) || 1;
        tx += (px[i] - px[i - 1]) / L;
        tz += (pz[i] - pz[i - 1]) / L;
      }
      if (i < n - 1) {
        const L = Math.hypot(px[i + 1] - px[i], pz[i + 1] - pz[i]) || 1;
        tx += (px[i + 1] - px[i]) / L;
        tz += (pz[i + 1] - pz[i]) / L;
      }
      const T = Math.hypot(tx, tz);
      // keep right: offset along the averaged right-hand normal, mitred but bounded
      let k = off[i];
      if (T > 1e-3) {
        tx /= T;
        tz /= T;
        if (i > 0 && i < n - 1) {
          const L = Math.hypot(px[i + 1] - px[i], pz[i + 1] - pz[i]) || 1;
          const c = Math.abs((-(pz[i + 1] - pz[i]) / L) * -tz + ((px[i + 1] - px[i]) / L) * tx);
          k /= Math.max(0.6, c);
        }
      } else k = 0;
      x.push(px[i] - tz * k);
      z.push(pz[i] + tx * k);
    }
    // round the corners (Chaikin), keeping both ends
    for (let it = 0; it < 3; it++) {
      const nx: number[] = [x[0]], nz: number[] = [z[0]];
      for (let i = 0; i + 1 < x.length; i++) {
        const L = Math.hypot(x[i + 1] - x[i], z[i + 1] - z[i]);
        if (L < 0.5) continue;
        const q = L > 24 ? 6 / L : 0.25;
        if (i > 0) {
          nx.push(x[i] + (x[i + 1] - x[i]) * q);
          nz.push(z[i] + (z[i + 1] - z[i]) * q);
        }
        if (i + 2 < x.length) {
          nx.push(x[i + 1] - (x[i + 1] - x[i]) * q);
          nz.push(z[i + 1] - (z[i + 1] - z[i]) * q);
        }
      }
      nx.push(x[x.length - 1]);
      nz.push(z[z.length - 1]);
      x = nx;
      z = nz;
    }
    // resample evenly
    const cum = [0];
    for (let i = 1; i < x.length; i++) cum.push(cum[i - 1] + Math.hypot(x[i] - x[i - 1], z[i] - z[i - 1]));
    const len = cum[cum.length - 1];
    if (len < 70 || len > 4200) return null;
    const N = Math.floor(len / STEP) + 1;
    const r: Route = { x: new Float32Array(N), z: new Float32Array(N), tx: new Float32Array(N), tz: new Float32Array(N), vl: new Float32Array(N), n: N, len: (N - 1) * STEP };
    let j = 0;
    for (let i = 0; i < N; i++) {
      const s = i * STEP;
      while (j < cum.length - 2 && cum[j + 1] < s) j++;
      const k = (s - cum[j]) / Math.max(1e-6, cum[j + 1] - cum[j]);
      r.x[i] = x[j] + (x[j + 1] - x[j]) * k;
      r.z[i] = z[j] + (z[j + 1] - z[j]) * k;
    }
    for (let i = 0; i < N; i++) {
      const a = Math.max(0, i - 1), b = Math.min(N - 1, i + 1);
      const dx = r.x[b] - r.x[a], dz = r.z[b] - r.z[a];
      const L = Math.hypot(dx, dz) || 1;
      r.tx[i] = dx / L;
      r.tz[i] = dz / L;
    }
    // corner speeds from the heading change over ~10 m
    for (let i = 0; i < N; i++) {
      const a = Math.max(0, i - 3), b = Math.min(N - 1, i + 3);
      const c = r.tx[a] * r.tx[b] + r.tz[a] * r.tz[b];
      const ang = Math.acos(Math.max(-1, Math.min(1, c)));
      const kappa = ang / Math.max(STEP, (b - a) * STEP);
      r.vl[i] = Math.max(2.2, Math.min(12, Math.sqrt(1.7 / Math.max(kappa, 1e-4))));
    }
    return r;
  }

  /** Is the way in or out of this door blocked by an aircraft right now? */
  private doorBlocked(p: Portal): boolean {
    const jx = this.px[p.node], jz = this.pz[p.node];
    const L = Math.hypot(jx - p.ox, jz - p.oz);
    for (let k = 0; k <= L; k += 3) {
      const x = p.ox + ((jx - p.ox) * k) / L, z = p.oz + ((jz - p.oz) * k) / L;
      for (const q of this.zones) if (segDist(x, z, q.ax, q.az, q.bx, q.bz) < q.r + 2) return true;
    }
    return false;
  }

  /** Somewhere to go next: another door, or a spot by the road a fair way off. */
  private destination(comp: number, x: number, z: number, notDoor: Portal | null): Portal | number | null {
    const doors = (this.byComp.get(comp) ?? []).filter((d) => d !== notDoor && !this.doorBlocked(d));
    if (doors.length && Math.random() < 0.55) return doors[Math.floor(Math.random() * doors.length)];
    const nodes = this.compNodes.get(comp) ?? [];
    const base = this.sim.model.nodes.length;
    for (let k = 0; k < 12; k++) {
      const id = nodes[Math.floor(Math.random() * nodes.length)];
      // service roads make the likelier parking spots
      if (id < base && k < 6 && Math.random() < 0.6) continue;
      if (Math.hypot(this.px[id] - x, this.pz[id] - z) > 110) return id;
    }
    return doors.length ? doors[Math.floor(Math.random() * doors.length)] : null;
  }

  /** Done parking: off to the next place. */
  private nextLeg(c: Car) {
    if (!this.newLeg(c, c.node, c.pose.h, 0)) c.park = 8;
  }

  /** A fresh trip from where the vehicle is, joining the network at `node`. */
  private newLeg(c: Car, node: number, h: number, v: number, lead?: number[]): boolean {
    for (let attempt = 0; attempt < 6; attempt++) {
      const B = this.destination(c.comp, c.pose.x, c.pose.z, null);
      if (B === null) break;
      const route = this.makeRoute({ x: c.pose.x, z: c.pose.z, h, node, lead }, B);
      if (!route) continue;
      c.route = route;
      c.s = 0;
      c.v = v;
      c.lat = c.latTo = c.steer = 0;
      c.stopS = Infinity;
      c.planIn = 0;
      c.toDoor = typeof B !== 'number';
      c.node = typeof B === 'number' ? B : B.node;
      return true;
    }
    return false;
  }

  /**
   * Held up for a while by an aircraft that is going nowhere soon (parked across
   * the road, or waiting for its taxi clearance): turn round and go another way.
   */
  private reroute(c: Car): boolean {
    const fx = Math.sin(c.pose.h), fz = -Math.cos(c.pose.h);
    const R = 4.5;
    // a U-turn, to the right if there's room, else the left
    for (const side of [1, -1]) {
      const rx = -fz * side, rz = fx * side;
      const lead: number[] = [];
      let x0 = c.pose.x, z0 = c.pose.z, ok = true;
      for (let k = 1; k <= 6; k++) {
        const th = (k / 6) * Math.PI;
        const x = c.pose.x + rx * R * (1 - Math.cos(th)) + fx * R * Math.sin(th), z = c.pose.z + rz * R * (1 - Math.cos(th)) + fz * R * Math.sin(th);
        if (!this.drivable(x, z) || this.lineHitsZone(x0, z0, x, z, 1.5)) {
          ok = false;
          break;
        }
        lead.push(x, z);
        x0 = x;
        z0 = z;
      }
      if (!ok) continue;
      // then the nearest node back the way it came that it can drive straight to
      let best = -1, bd = Infinity;
      for (const id of this.compNodes.get(c.comp) ?? []) {
        const dx = this.px[id] - x0, dz = this.pz[id] - z0;
        const d = Math.hypot(dx, dz);
        if (d < 6 || d > 90 || dx * fx + dz * fz > 0) continue;
        if (d >= bd || !this.clearLine(x0, z0, this.px[id], this.pz[id]) || this.lineHitsZone(x0, z0, this.px[id], this.pz[id], 2)) continue;
        best = id;
        bd = d;
      }
      if (best >= 0 && this.newLeg(c, best, c.pose.h, 0, lead)) return true;
    }
    return false;
  }

  private spawn(anywhere: boolean): boolean {
    if (!this.portals.length) return false;
    for (let attempt = 0; attempt < 10; attempt++) {
      const A = this.portals[Math.floor(Math.random() * this.portals.length)];
      if (this.doorBlocked(A)) continue;
      const B = this.destination(A.comp, A.ox, A.oz, A);
      if (B === null) continue;
      const route = this.makeRoute(A, B);
      if (!route) continue;
      let s = 0;
      if (anywhere) s = route.len * rnd(0.05, 0.85);
      const i = Math.floor(s / STEP);
      const x = route.x[i], z = route.z[i];
      // not on top of somebody, nor out of a door into an aircraft
      if (this.cars.some((c) => Math.hypot(c.pose.x - x, c.pose.z - z) < 16)) continue;
      if (this.zones.some((q) => segDist(x, z, q.ax, q.az, q.bx, q.bz) < q.r + 3)) continue;
      // the vehicle, drawn at random
      let w = Math.random();
      let ty = TYPES[0];
      for (const t of TYPES) {
        w -= t.w;
        if (w <= 0) {
          ty = t;
          break;
        }
      }
      const tint = new THREE.Color(ty.tints[Math.floor(Math.random() * ty.tints.length)]);
      const h = Math.atan2(route.tx[i], -route.tz[i]);
      const car: Car = {
        id: this.nextId++, kind: ty.kind, tint, pose: { x, z, h }, carts: [], route, s, v: anywhere ? ty.cruise * 0.7 : 1.5,
        cruise: ty.cruise * rnd(0.88, 1.12), half: ty.half, lat: 0, latTo: 0, steer: 0, stopS: Infinity, planIn: Math.random() * 0.3,
        stuckPlane: 0, stuckCar: 0, stuckAll: 0, ghostCar: 0,
        comp: A.comp, toDoor: typeof B !== 'number', node: typeof B === 'number' ? B : B.node, park: 0, gone: false,
      };
      if (ty.kind === 'tug') {
        const nc = 1 + Math.floor(Math.random() * 4);
        for (let k = 0; k < nc; k++) {
          const back = 3.4 * (k + 1);
          const si = Math.max(0, Math.floor((s - back) / STEP));
          car.carts.push({ x: route.x[si], z: route.z[si], h });
        }
        car.cruise *= nc > 2 ? 0.92 : 1;
      }
      this.cars.push(car);
      return true;
    }
    return false;
  }

  // ---------------------------------------------------------------- per frame

  update(dt: number) {
    if (!this.max || dt <= 0) return;
    dt = Math.min(dt, 0.25);
    this.time += dt;
    this.zoneIn -= dt;
    if (this.zoneIn <= 0) {
      this.zoneIn = 0.25;
      this.buildZones();
    }
    if (!this.seeded) {
      // the ramp is already busy when the shift starts
      this.seeded = true;
      for (let k = 0; k < this.target; k++) this.spawn(true);
    }
    this.spawnIn -= dt;
    if (this.spawnIn <= 0 && this.cars.length < this.target) {
      this.spawn(false);
      this.spawnIn = rnd(2, 9);
    }
    for (const c of this.cars) {
      if (c.park > 0) {
        c.park -= dt;
        if (c.park <= 0) this.nextLeg(c);
        continue;
      }
      this.step(c, dt);
      if (c.s >= c.route.len - 0.3) {
        // inside, or parked for a while by the road
        if (c.toDoor) c.gone = true;
        else {
          c.park = rnd(12, 50);
          c.v = 0;
          c.stopS = Infinity;
        }
      }
    }
    // gone indoors (or, very rarely, hopelessly boxed in for minutes)
    this.cars = this.cars.filter((c) => !c.gone && c.stuckAll < 150);
  }

  /** Where aircraft are and will be over the next few seconds. */
  private buildZones() {
    const z = this.zones;
    z.length = 0;
    this.blocked.clear();
    const b = this.b;
    for (const f of this.sim.flights) {
      if (!f.onGround || AIRBORNE.has(f.stage)) continue;
      f.body(b);
      const t = f.type;
      if (PARKED.has(f.stage) && Math.abs(f.spd) < 0.05) {
        z.push({ ax: b.ax, az: b.az, bx: b.bx, bz: b.bz, r: t.fuse / 2 + 1.8, parked: true, soft: false, still: true });
        // the tailplane
        const ux = (b.ax - b.bx) / t.length, uz = (b.az - b.bz) / t.length;
        const cx = b.bx + ux * t.length * 0.08, cz = b.bz + uz * t.length * 0.08;
        const hs = t.span * 0.17;
        z.push({ ax: cx - uz * hs, az: cz + ux * hs, bx: cx + uz * hs, bz: cz - ux * hs, r: 1.6, parked: true, soft: false, still: true });
        continue;
      }
      const r = t.span / 2 + 4;
      const still = Math.abs(f.spd) < 0.05;
      z.push({ ax: b.ax, az: b.az, bx: b.bx, bz: b.bz, r, parked: false, soft: false, still });
      this.ahead(f, r);
      if (f.engines) {
        // jet blast behind
        const ux = (b.bx - b.ax) / t.length, uz = (b.bz - b.az) / t.length;
        z.push({ ax: b.bx, az: b.bz, bx: b.bx + ux * 35, bz: b.bz + uz * 35, r: t.fuse / 2 + 7, parked: false, soft: false, still });
      }
    }
  }

  /** The aircraft's next few seconds along its taxi or pushback path. */
  private ahead(f: Flight, r: number) {
    const p = f.path;
    if (!p) return;
    const back = f.stage === 'pushing' || f.spd < -0.05;
    const look = Math.min(p.length - f.ps, Math.max(25, Math.abs(f.spd) * 12 + 25));
    if (look <= 0) return;
    let x = back ? f.x : f.nx, z = back ? f.z : f.nz;
    let dx = 0, dz = 0;
    const v = Math.max(2, Math.abs(f.spd));
    for (let d = 12; ; d += 12) {
      const dd = Math.min(d, look);
      const q = p.at(f.ps + dd);
      this.zones.push({ ax: x, az: z, bx: q.x, bz: q.z, r, parked: false, soft: (d - 12) / v > 5, still: false });
      dx = q.x - x;
      dz = q.z - z;
      x = q.x;
      z = q.z;
      if (dd >= look) break;
    }
    if (back) {
      // the tail leads in a push
      const L = Math.hypot(dx, dz);
      if (L > 0.01) {
        const tail = f.type.length - f.type.noseGear - f.type.wheelbase;
        this.zones.push({ ax: x, az: z, bx: x + (dx / L) * tail, bz: z + (dz / L) * tail, r, parked: false, soft: look / v > 5, still: false });
      }
    }
  }

  private at(r: Route, s: number, lat: number, out: { x: number; z: number; tx: number; tz: number }) {
    const f = Math.max(0, Math.min(r.n - 1.0001, s / STEP));
    const i = Math.floor(f), k = f - i;
    const tx = r.tx[i] + (r.tx[i + 1] - r.tx[i]) * k, tz = r.tz[i] + (r.tz[i + 1] - r.tz[i]) * k;
    const L = Math.hypot(tx, tz) || 1;
    out.tx = tx / L;
    out.tz = tz / L;
    out.x = r.x[i] + (r.x[i + 1] - r.x[i]) * k - out.tz * lat;
    out.z = r.z[i] + (r.z[i + 1] - r.z[i]) * k + out.tx * lat;
    return out;
  }

  private tmp = { x: 0, z: 0, tx: 0, tz: 0 };

  /**
   * First distance ahead (m) where the vehicle, steering towards `to` from where
   * it is now, would come within reach of an aircraft. Infinity when clear.
   * With `quick`, the swerve itself only has to miss where aircraft are in the
   * next few seconds; where it ends up must be clear of everything.
   */
  private firstConflict(c: Car, to: number, H: number, zones: Zone[], checkGround: boolean, quick = false): number {
    const r = c.route;
    const sideways = Math.abs(to - c.lat);
    const ramp = Math.max(6, sideways / 0.42);
    const q = this.tmp;
    for (let d = 0; d <= H; d += 3) {
      const s = c.s + d;
      if (s > r.len) break;
      const k = Math.min(1, d / ramp);
      const lat = c.lat + (to - c.lat) * (k * k * (3 - 2 * k));
      this.at(r, s, lat, q);
      // nose of the vehicle
      const px = q.x + q.tx * c.half, pz = q.z + q.tz * c.half;
      if (checkGround && d > 0 && !this.drivable(px, pz)) return d;
      for (const zn of zones) {
        if (quick && zn.soft && k < 1) continue;
        if (segDist(px, pz, zn.ax, zn.az, zn.bx, zn.bz) < zn.r + 1.3) return d;
      }
    }
    return Infinity;
  }

  private plan(c: Car) {
    const H = Math.max(34, c.v * 4.5 + 24);
    const near: Zone[] = [];
    const reach = H + c.half + 60;
    for (const zn of this.zones) {
      const mx = Math.min(Math.abs(zn.ax - c.pose.x), Math.abs(zn.bx - c.pose.x));
      const mz = Math.min(Math.abs(zn.az - c.pose.z), Math.abs(zn.bz - c.pose.z));
      if (mx > reach + zn.r + 40 && mz > reach + zn.r + 40) continue;
      if (segDist(c.pose.x, c.pose.z, zn.ax, zn.az, zn.bx, zn.bz) > reach + zn.r) continue;
      near.push(zn);
    }
    // nothing about: back into the lane
    const home = this.firstConflict(c, 0, H, near, false);
    if (home === Infinity) {
      c.latTo = 0;
      c.stopS = Infinity;
      c.stuckPlane = 0;
      return;
    }
    // pull aside if there is room (prefer the right, prefer staying close)
    if (c.s > 10 && c.s < c.route.len - 30) {
      let best = NaN, bc = Infinity;
      for (const L of [c.lat, ...ASIDE]) {
        const cost = Math.abs(L) + (L < 0 ? 9 : 0) + Math.abs(L - c.lat) * 0.4;
        if (cost >= bc) continue;
        if (this.firstConflict(c, L, H, near, true, true) === Infinity) {
          best = L;
          bc = cost;
        }
      }
      if (!isNaN(best)) {
        c.latTo = best;
        c.stopS = Infinity;
        c.stuckPlane = 0;
        return;
      }
    }
    // nowhere to go: hold short of it where we are
    const d = this.firstConflict(c, c.lat, H, near, false);
    c.latTo = c.lat;
    c.stopS = d === Infinity ? Infinity : c.s + Math.max(0, d - 5);
  }

  private step(c: Car, dt: number) {
    c.planIn -= dt;
    c.ghostCar = Math.max(0, c.ghostCar - dt);
    if (c.planIn <= 0) {
      c.planIn = 0.3;
      this.plan(c);
    }
    const r = c.route;
    // speed: cruise, corners ahead, hold-short point, the vehicle in front
    let vt = c.cruise;
    if (Math.abs(c.lat) > 3) vt = Math.min(vt, 5);
    const i0 = Math.floor(c.s / STEP);
    for (let i = i0; i < r.n && (i - i0) * STEP < 45; i++) {
      const d = Math.max(0, i * STEP - c.s);
      vt = Math.min(vt, Math.sqrt(r.vl[i] * r.vl[i] + 2 * 1.4 * d));
    }
    // ease into the building at the end of the trip
    vt = Math.min(vt, Math.sqrt(2.5 * 2.5 + 2 * 1.0 * Math.max(0, r.len - c.s)));
    if (c.stopS < Infinity) vt = Math.min(vt, Math.sqrt(2 * 2.2 * Math.max(0, c.stopS - c.s)));
    const lead = c.ghostCar > 0 ? Infinity : this.gapAhead(c);
    if (lead < Infinity) vt = Math.min(vt, Math.sqrt(2 * 2.4 * Math.max(0, lead - 5)), Math.max(0, (lead - 4) * 0.8));
    // waiting: let it go after a while (a parked fuselage won't move; a queue may be jammed)
    const waiting = vt < 0.3 && c.v < 0.3;
    c.stuckPlane = waiting && c.stopS < Infinity ? c.stuckPlane + dt : 0;
    c.stuckCar = waiting && lead < Infinity ? c.stuckCar + dt : 0;
    c.stuckAll = waiting ? c.stuckAll + dt : 0;
    if (c.stuckPlane > 12) {
      // not worth waiting any longer: another way round, else try again in a bit
      c.stuckPlane = 0;
      if (this.reroute(c)) return;
    }
    if (c.stuckCar > 7 + (c.id % 5)) {
      c.ghostCar = 4;
      c.stuckCar = 0;
    }
    let a = vt > c.v ? 1.1 : 2.6;
    if (c.stopS < Infinity && vt < c.v) a = Math.min(6, Math.max(a, (c.v * c.v) / (2 * Math.max(0.5, c.stopS - c.s))));
    c.v += Math.max(-a * dt, Math.min(a * dt, vt - c.v));
    if (c.v < 0.02 && vt <= 0.02) c.v = 0;
    const ds = c.v * dt;
    c.s = Math.min(r.len, c.s + ds);
    // sideways only while rolling, like steering
    const dl = Math.max(-0.42 * ds, Math.min(0.42 * ds, c.latTo - c.lat));
    c.lat += dl;
    const want = ds > 1e-4 ? Math.atan2(dl, ds) : c.steer * 0.9;
    c.steer += (want - c.steer) * Math.min(1, dt * 4);
    const q = this.at(r, c.s, c.lat, this.tmp);
    c.pose.x = q.x;
    c.pose.z = q.z;
    c.pose.h = Math.atan2(q.tx, -q.tz) + c.steer;
    // carts trail the tractor at a coupling distance
    let lx = c.pose.x, lz = c.pose.z, lh = c.pose.h, L = c.half + 1.2;
    for (const p of c.carts) {
      const hx = lx - Math.sin(lh) * L, hz = lz + Math.cos(lh) * L; // hitch behind the leader
      const dx = hx - p.x, dz = hz - p.z;
      if (dx * dx + dz * dz > 1e-6) p.h = Math.atan2(dx, -dz);
      p.x = hx - Math.sin(p.h) * 1.4;
      p.z = hz + Math.cos(p.h) * 1.4;
      lx = p.x;
      lz = p.z;
      lh = p.h;
      L = 1.9;
    }
  }

  /** Distance (bumper to bumper) to the nearest vehicle or cart in our way. */
  private gapAhead(c: Car): number {
    const fx = Math.sin(c.pose.h), fz = -Math.cos(c.pose.h);
    let best = Infinity;
    const test = (x: number, z: number, half: number) => {
      const dx = x - c.pose.x, dz = z - c.pose.z;
      const fwd = dx * fx + dz * fz;
      if (fwd <= 0 || fwd > 40) return;
      const side = Math.abs(dx * -fz + dz * fx);
      if (side > 2.8) return;
      const g = fwd - c.half - half;
      if (g < best) best = g;
    };
    for (const o of this.cars) {
      if (o === c) continue;
      if (Math.abs(o.pose.x - c.pose.x) > 60 || Math.abs(o.pose.z - c.pose.z) > 60) continue;
      test(o.pose.x, o.pose.z, o.half);
      for (const p of o.carts) test(p.x, p.z, 1.4);
    }
    return best;
  }
}
