// The airport as the simulation sees it: runways, the taxi network built from
// OpenStreetMap taxiway centrelines, runway hold-short positions, gates with
// their pushback geometry, and a taxi router that produces clearances the way a
// ground controller words them ("runway 22R, taxi via Papa, Zulu").

import type { AirportOsm, RunwayData } from '../data/types';
import type { AirportConfig } from '../data/airports';
import { clamp, pointSegment, vecHdg, wrapPi } from '../core/math';
import { Path, bezier } from './path';

export type EdgeKind = 'taxiway' | 'taxilane' | 'runway' | 'stand' | 'stopway';

export interface Hold {
  rwy: Runway;
  /** side of the runway (sign of lateral offset) */
  side: number;
  /** along-runway coordinate of the hold (from end a) */
  s: number;
  twy: string;
}

export interface GNode {
  id: number;
  x: number;
  z: number;
  edges: number[];
  hold?: Hold;
  stand?: Stand;
  /** node lies on this runway's centreline */
  rwy?: Runway;
}

export interface GEdge {
  id: number;
  a: number;
  b: number;
  len: number;
  kind: EdgeKind;
  ref: string;
  /** runway centreline edge */
  rwy?: Runway;
  /** runways whose protected area (between hold lines) contains this edge */
  zones: Runway[];
  stand?: Stand;
}

export interface RunwayEnd {
  id: string;
  rwy: Runway;
  /** physical end of the pavement */
  x: number;
  z: number;
  /** take-off / landing direction from this end (true heading, rad) */
  hdg: number;
  ux: number;
  uz: number;
  dispM: number;
  /** landing threshold */
  thrX: number;
  thrZ: number;
  elevFt: number;
  other: RunwayEnd;
  /** usable exits when landing from this end, sorted by distance */
  exits: RunwayExit[];
}

export interface RunwayExit {
  node: number;
  edge: number;
  /** distance from this end's physical end along the landing direction */
  dist: number;
  /** angle between landing direction and exit (rad) */
  angle: number;
  side: number;
  twy: string;
}

export class Runway {
  readonly ref: string;
  readonly a: RunwayEnd;
  readonly b: RunwayEnd;
  readonly width: number;
  readonly length: number;
  readonly ux: number;
  readonly uz: number;
  readonly cx: number;
  readonly cz: number;
  readonly holdDist: number;
  nodes: number[] = [];

  constructor(d: RunwayData, holdDist: number) {
    this.ref = d.ref;
    this.width = d.width;
    const [ea, eb] = d.ends;
    const L = Math.hypot(eb.x - ea.x, eb.z - ea.z);
    this.length = L;
    this.ux = (eb.x - ea.x) / L;
    this.uz = (eb.z - ea.z) / L;
    this.cx = (ea.x + eb.x) / 2;
    this.cz = (ea.z + eb.z) / 2;
    this.holdDist = holdDist;
    const mk = (e: typeof ea, ux: number, uz: number): RunwayEnd => {
      const disp = (e.displacedFt || 0) * 0.3048;
      return {
        id: e.id,
        rwy: this,
        x: e.x,
        z: e.z,
        hdg: vecHdg(ux, uz),
        ux,
        uz,
        dispM: disp,
        thrX: e.x + ux * disp,
        thrZ: e.z + uz * disp,
        elevFt: e.elevFt,
        other: null as unknown as RunwayEnd,
        exits: [],
      };
    };
    this.a = mk(ea, this.ux, this.uz);
    this.b = mk(eb, -this.ux, -this.uz);
    this.a.other = this.b;
    this.b.other = this.a;
  }

  /** along-runway coordinate measured from end a */
  s(x: number, z: number) {
    return (x - this.a.x) * this.ux + (z - this.a.z) * this.uz;
  }
  /** signed lateral offset, positive to the right of a->b */
  d(x: number, z: number) {
    return (x - this.a.x) * -this.uz + (z - this.a.z) * this.ux;
  }
  /** distance from end e's physical end along its direction */
  along(e: RunwayEnd, x: number, z: number) {
    return (x - e.x) * e.ux + (z - e.z) * e.uz;
  }
  /** inside the runway pavement (with margin) */
  onRunway(x: number, z: number, margin = 0) {
    const s = this.s(x, z);
    const d = this.d(x, z);
    return s >= -margin && s <= this.length + margin && Math.abs(d) <= this.width / 2 + margin;
  }
  /** inside the protected area between the hold lines */
  inZone(x: number, z: number, shrink = 0) {
    const s = this.s(x, z);
    const d = this.d(x, z);
    const H = this.holdDist - shrink;
    return s >= -H && s <= this.length + H && Math.abs(d) < H;
  }
  end(id: string): RunwayEnd | null {
    return this.a.id === id ? this.a : this.b.id === id ? this.b : null;
  }
}

/** Gate numbers are often tagged "12;12A" or "Gate 12" in the map data: keep the first, bare. */
export function standRef(ref: string): string {
  const first = ref.split(/[;,/]/)[0].trim().replace(/^(gate|stand|parking)\s+/i, '');
  return first.length > 6 ? first.slice(0, 6) : first || ref;
}

export interface Stand {
  id: number;
  ref: string;
  /** gate point on the terminal facade */
  gx: number;
  gz: number;
  /** outward unit normal (towards the taxilane) */
  nx: number;
  nz: number;
  /** graph node at the stand and the junction on the taxilane */
  node: number;
  junction: number;
  depth: number;
  maxSpan: number;
  kind: 'gate' | 'ramp';
  occupant: string | null;
  /** size of the occupant (or reserving arrival), for wingtip checks at neighbouring stands */
  occSpan: number;
  occLen: number;
}

export interface Route {
  edges: number[];
  /** node sequence, starting with the origin */
  nodes: number[];
  len: number;
  /** taxiway names in order */
  names: string[];
  /** runways crossed, in order, with the node where the aircraft must hold short */
  crossings: { rwy: Runway; hold: number }[];
}

export interface RouteOpts {
  from: number;
  goal: (n: GNode) => boolean;
  /** heuristic target */
  tx: number;
  tz: number;
  /** current heading of the aircraft (rad); the first edge must not point backwards */
  hdg?: number;
  allowRunway?: Runway;
  allowStand?: Stand;
  /** extra cost for an edge in a direction (reservations by other traffic) */
  penalty?: (edge: number, forward: boolean) => number;
  avoidCrossing?: boolean;
  /** first edge to use */
  firstEdge?: number;
}

const KIND_COST: Record<EdgeKind, number> = { taxiway: 1, taxilane: 1.25, runway: 60, stand: 400, stopway: 200 };

export class AirportModel {
  readonly nodes: GNode[] = [];
  readonly edges: GEdge[] = [];
  readonly runways: Runway[] = [];
  readonly ends = new Map<string, RunwayEnd>();
  readonly stands: Stand[] = [];
  readonly cfg: AirportConfig;
  readonly osm: AirportOsm;

  constructor(osm: AirportOsm, cfg: AirportConfig) {
    this.osm = osm;
    this.cfg = cfg;
    const heavy = cfg.difficulty === 'hard';
    for (const r of osm.runways) {
      const rw = new Runway(r, r.width >= 44 ? (heavy ? 85 : 76) : 61);
      this.runways.push(rw);
      this.ends.set(rw.a.id, rw.a);
      this.ends.set(rw.b.id, rw.b);
    }
    this.buildGraph();
    this.insertHolds();
    this.markZones();
    this.buildStands();
    this.buildExits();
  }

  // ------------------------------------------------------------ graph build

  private addNode(x: number, z: number): GNode {
    const n: GNode = { id: this.nodes.length, x, z, edges: [] };
    this.nodes.push(n);
    return n;
  }

  private addEdge(a: number, b: number, kind: EdgeKind, ref: string, rwy?: Runway): GEdge | null {
    if (a === b) return null;
    const na = this.nodes[a], nb = this.nodes[b];
    const len = Math.hypot(nb.x - na.x, nb.z - na.z);
    if (len < 0.01) return null;
    const e: GEdge = { id: this.edges.length, a, b, len, kind, ref, rwy, zones: [] };
    this.edges.push(e);
    na.edges.push(e.id);
    nb.edges.push(e.id);
    return e;
  }

  private buildGraph() {
    const osm = this.osm;
    for (let i = 0; i < osm.nodes.length; i += 2) this.addNode(osm.nodes[i], osm.nodes[i + 1]);
    for (const w of osm.ways) {
      if (w.k !== 'taxiway' && w.k !== 'taxilane' && w.k !== 'runway' && w.k !== 'stopway') continue;
      let rwy: Runway | undefined;
      if (w.k === 'runway' || w.k === 'stopway') {
        // match by geometry: both ends close to a runway centreline
        const f = this.nodes[w.n[0]], l = this.nodes[w.n[w.n.length - 1]];
        rwy = this.runways.find((r) => Math.abs(r.d(f.x, f.z)) < 25 && Math.abs(r.d(l.x, l.z)) < 25 && r.s(f.x, f.z) > -400 && r.s(f.x, f.z) < r.length + 400);
        if (!rwy) continue;
      }
      for (let i = 0; i + 1 < w.n.length; i++) this.addEdge(w.n[i], w.n[i + 1], w.k, w.k === 'runway' ? rwy!.ref : w.ref, w.k === 'runway' ? rwy : undefined);
    }
    // runway centreline nodes
    for (const e of this.edges) {
      if (e.kind !== 'runway' || !e.rwy) continue;
      this.nodes[e.a].rwy = e.rwy;
      this.nodes[e.b].rwy = e.rwy;
    }
    // if OSM has no centreline for a runway, synthesise one and connect taxiways that touch it
    for (const r of this.runways) {
      if (this.edges.some((e) => e.rwy === r)) continue;
      const a = this.addNode(r.a.x, r.a.z), b = this.addNode(r.b.x, r.b.z);
      a.rwy = b.rwy = r;
      this.addEdge(a.id, b.id, 'runway', r.ref, r);
    }
    for (const r of this.runways) {
      r.nodes = this.nodes.filter((n) => n.rwy === r && n.edges.length).sort((p, q) => r.s(p.x, p.z) - r.s(q.x, q.z)).map((n) => n.id);
    }
  }

  /** Split edge at point (x,z) (assumed on the edge). Returns the new node. */
  private splitEdge(eid: number, x: number, z: number): GNode {
    const e = this.edges[eid];
    const na = this.nodes[e.a], nb = this.nodes[e.b];
    // reuse an endpoint if very close
    if (Math.hypot(na.x - x, na.z - z) < 1.0) return na;
    if (Math.hypot(nb.x - x, nb.z - z) < 1.0) return nb;
    const n = this.addNode(x, z);
    const oldB = e.b;
    // shorten e to a->n
    nb.edges.splice(nb.edges.indexOf(e.id), 1);
    e.b = n.id;
    e.len = Math.hypot(n.x - na.x, n.z - na.z);
    n.edges.push(e.id);
    const e2 = this.addEdge(n.id, oldB, e.kind, e.ref, e.rwy)!;
    e2.zones = [...e.zones];
    return n;
  }

  private insertHolds() {
    for (const r of this.runways) {
      const H = r.holdDist;
      const snapshot = this.edges.length;
      for (let ei = 0; ei < snapshot; ei++) {
        const e = this.edges[ei];
        if (e.kind === 'runway' || e.kind === 'stopway') continue;
        // collect crossings of |d| = H (within the runway length) and s = -H / L+H (within |d|<H)
        const pts: { t: number; side: number }[] = [];
        const A = this.nodes[e.a], B = this.nodes[e.b];
        const da = r.d(A.x, A.z), db = r.d(B.x, B.z);
        const sa = r.s(A.x, A.z), sb = r.s(B.x, B.z);
        for (const v of [H, -H]) {
          if ((da - v) * (db - v) < 0) {
            const t = (v - da) / (db - da);
            const s = sa + (sb - sa) * t;
            if (s > -H * 0.6 && s < r.length + H * 0.6) pts.push({ t, side: Math.sign(v) });
          }
        }
        for (const v of [-H, r.length + H]) {
          if ((sa - v) * (sb - v) < 0) {
            const t = (v - sa) / (sb - sa);
            const d = da + (db - da) * t;
            if (Math.abs(d) < H) pts.push({ t, side: Math.sign(d) || 1 });
          }
        }
        if (!pts.length) continue;
        pts.sort((p, q) => p.t - q.t);
        // split one point at a time, always on whichever piece of the original edge contains it
        const chain = [e.id];
        for (const p of pts) {
          const x = A.x + (B.x - A.x) * p.t, z = A.z + (B.z - A.z) * p.t;
          let target = -1;
          for (const cid of chain) {
            const ce = this.edges[cid];
            const ca = this.nodes[ce.a], cb = this.nodes[ce.b];
            if (pointSegment(x, z, ca.x, ca.z, cb.x, cb.z).d < 0.5) {
              target = cid;
              break;
            }
          }
          if (target < 0) continue;
          const before = this.edges.length;
          const n = this.splitEdge(target, x, z);
          if (this.edges.length > before) chain.push(this.edges.length - 1);
          if (!n.hold) n.hold = { rwy: r, side: p.side, s: r.s(x, z), twy: e.ref };
        }
      }
    }
  }

  private markZones() {
    for (const e of this.edges) {
      const A = this.nodes[e.a], B = this.nodes[e.b];
      const mx = (A.x + B.x) / 2, mz = (A.z + B.z) / 2;
      e.zones = this.runways.filter((r) => r.inZone(mx, mz, 0.5));
    }
  }

  // ------------------------------------------------------------------ stands

  private nearestEdgePoint(x: number, z: number, filter: (e: GEdge) => boolean, maxD = Infinity) {
    let best: { e: GEdge; x: number; z: number; d: number } | null = null;
    for (const e of this.edges) {
      if (!filter(e)) continue;
      const A = this.nodes[e.a], B = this.nodes[e.b];
      const r = pointSegment(x, z, A.x, A.z, B.x, B.z);
      if (r.d < maxD && (!best || r.d < best.d)) best = { e, x: r.cx, z: r.cz, d: r.d };
    }
    return best;
  }

  private rayHitEdge(x: number, z: number, nx: number, nz: number, maxD: number, filter: (e: GEdge) => boolean) {
    let best: { e: GEdge; x: number; z: number; d: number } | null = null;
    const ex = x + nx * maxD, ez = z + nz * maxD;
    for (const e of this.edges) {
      if (!filter(e)) continue;
      const A = this.nodes[e.a], B = this.nodes[e.b];
      // segment intersection
      const rx = ex - x, rz = ez - z, sx = B.x - A.x, sz = B.z - A.z;
      const den = rx * sz - rz * sx;
      if (Math.abs(den) < 1e-9) continue;
      const t = ((A.x - x) * sz - (A.z - z) * sx) / den;
      const u = ((A.x - x) * rz - (A.z - z) * rx) / den;
      if (t < 0 || t > 1 || u < 0 || u > 1) continue;
      const d = t * maxD;
      if (d > 8 && (!best || d < best.d)) best = { e, x: x + rx * t, z: z + rz * t, d };
    }
    return best;
  }

  private buildStands() {
    const osm = this.osm;
    const taxiFilter = (e: GEdge) => (e.kind === 'taxiway' || e.kind === 'taxilane') && e.zones.length === 0;
    // facade normals from the nearest building edge
    const bld = osm.buildings.filter((b) => b.k !== 'residential' && b.k !== 'roof');
    const facadeNormal = (gx: number, gz: number): [number, number] | null => {
      let best = 14, nx = 0, nz = 0, found = false;
      for (const b of bld) {
        const p = b.p;
        // quick reject on first vertex distance
        if (Math.abs(p[0] - gx) > 900 || Math.abs(p[1] - gz) > 900) continue;
        for (let i = 0; i < p.length; i += 2) {
          const j = (i + 2) % p.length;
          const r = pointSegment(gx, gz, p[i], p[i + 1], p[j], p[j + 1]);
          if (r.d < best) {
            const ex = p[j] - p[i], ez = p[j + 1] - p[i + 1];
            const L = Math.hypot(ex, ez) || 1;
            let cx = -ez / L, cz = ex / L;
            // orient away from the building interior
            if (insideRing(r.cx + cx * 1.5, r.cz + cz * 1.5, p)) {
              cx = -cx;
              cz = -cz;
            }
            best = r.d;
            nx = cx;
            nz = cz;
            found = true;
          }
        }
      }
      return found ? [nx, nz] : null;
    };
    const gates = osm.gates.filter((g) => g.ref);
    const inApron = (x: number, z: number) => osm.aprons.some((a) => insideRing(x, z, a.o) && !a.h.some((h) => insideRing(x, z, h)));
    for (const g of gates) {
      let n = facadeNormal(g.x, g.z);
      // a stand opens onto the apron: if the wall found faces the other way
      // (a kiosk out on the ramp, say), the gate is on its far side
      if (n && osm.aprons.length && !inApron(g.x + n[0] * 35, g.z + n[1] * 35) && inApron(g.x - n[0] * 35, g.z - n[1] * 35)) n = [-n[0], -n[1]];
      const near = this.nearestEdgePoint(g.x, g.z, taxiFilter, 400);
      if (!near) continue;
      if (!n) {
        const L = Math.hypot(near.x - g.x, near.z - g.z) || 1;
        n = [(near.x - g.x) / L, (near.z - g.z) / L];
      }
      let hit = this.rayHitEdge(g.x, g.z, n[0], n[1], 260, taxiFilter);
      if (!hit) {
        const p = this.nearestEdgePoint(g.x + n[0] * 70, g.z + n[1] * 70, taxiFilter, 300);
        if (!p) continue;
        hit = p;
      }
      const depth = Math.hypot(hit.x - g.x, hit.z - g.z);
      if (depth < 18) continue;
      const j = this.splitEdge(hit.e.id, hit.x, hit.z);
      const sx = g.x + n[0] * 4, sz = g.z + n[1] * 4;
      const sn = this.addNode(sx, sz);
      const st: Stand = {
        id: this.stands.length, ref: standRef(g.ref), gx: g.x, gz: g.z, nx: n[0], nz: n[1], node: sn.id, junction: j.id,
        depth, maxSpan: 80, kind: 'gate', occupant: null, occSpan: 0, occLen: 0,
      };
      sn.stand = st;
      const e = this.addEdge(j.id, sn.id, 'stand', g.ref)!;
      e.stand = st;
      this.stands.push(st);
    }
    // general aviation / cargo ramps: dead-end taxilanes
    for (const nd of this.nodes) {
      if (nd.edges.length !== 1 || nd.stand || nd.hold || nd.rwy) continue;
      const e = this.edges[nd.edges[0]];
      if (e.kind !== 'taxilane' || e.zones.length) continue;
      if (this.runways.some((r) => Math.abs(r.d(nd.x, nd.z)) < 150 && r.s(nd.x, nd.z) > -300 && r.s(nd.x, nd.z) < r.length + 300)) continue;
      const other = this.nodes[e.a === nd.id ? e.b : e.a];
      const L = Math.hypot(nd.x - other.x, nd.z - other.z);
      if (L < 30) continue;
      // nose points into the dead end; the "facade" is the dead end itself
      const nx = (other.x - nd.x) / L, nz = (other.z - nd.z) / L;
      const st: Stand = {
        id: this.stands.length, ref: `R${this.stands.length + 1}`, gx: nd.x, gz: nd.z, nx, nz, node: nd.id, junction: other.id,
        depth: L, maxSpan: 40, kind: 'ramp', occupant: null, occSpan: 0, occLen: 0,
      };
      nd.stand = st;
      this.stands.push(st);
    }
  }

  private buildExits() {
    for (const r of this.runways) {
      for (const end of [r.a, r.b]) {
        const exits: RunwayExit[] = [];
        for (const nid of r.nodes) {
          const n = this.nodes[nid];
          for (const eid of n.edges) {
            const e = this.edges[eid];
            if (e.kind === 'runway' || e.kind === 'stopway' || e.kind === 'stand') continue;
            // where does this taxiway leave the runway? (pads and bypasses never do)
            const off = this.walkOff(r, nid, eid, 300);
            if (!off) continue;
            const dx = off.x - n.x, dz = off.z - n.z;
            const L = Math.hypot(dx, dz) || 1;
            const angle = Math.acos(clamp((dx * end.ux + dz * end.uz) / L, -1, 1));
            const distAlong = r.along(end, n.x, n.z);
            // backward-pointing exits are only usable at the very end
            if (angle > 1.75 && distAlong < r.length - 120) continue;
            exits.push({ node: nid, edge: eid, dist: distAlong, angle, side: Math.sign(r.d(off.x, off.z)) || 1, twy: e.ref || off.twy });
          }
        }
        exits.sort((p, q) => p.dist - q.dist);
        end.exits = exits;
      }
    }
  }

  /** Follow a taxiway away from a runway node; the first point clear of the runway strip, or null. */
  private walkOff(r: Runway, nid: number, eid: number, maxLen: number): { x: number; z: number; twy: string } | null {
    let cur = nid;
    let e = this.edges[eid];
    let len = 0;
    let twy = e.ref;
    for (let k = 0; k < 60; k++) {
      const nxt = this.edgeOther(e, cur);
      const nn = this.nodes[nxt];
      len += e.len;
      if (!twy && e.ref) twy = e.ref;
      const s = r.s(nn.x, nn.z), d = Math.abs(r.d(nn.x, nn.z));
      if (d > r.width / 2 + 15 || s < -30 || s > r.length + 30) return { x: nn.x, z: nn.z, twy };
      if (len > maxLen || nn.rwy === r) return null;
      const c = this.nodes[cur];
      const inH = vecHdg(nn.x - c.x, nn.z - c.z);
      let best = -1, bt = 1.3;
      for (const e2 of nn.edges) {
        if (e2 === e.id) continue;
        const E2 = this.edges[e2];
        if (E2.kind === 'runway' || E2.kind === 'stand') continue;
        const o = this.nodes[this.edgeOther(E2, nxt)];
        const t = Math.abs(wrapPi(vecHdg(o.x - nn.x, o.z - nn.z) - inH));
        if (t < bt) {
          bt = t;
          best = e2;
        }
      }
      if (best < 0) return null;
      cur = nxt;
      e = this.edges[best];
    }
    return null;
  }

  // ----------------------------------------------------------------- routing

  edgeOther(e: GEdge, n: number) {
    return e.a === n ? e.b : e.a;
  }

  /**
   * Edge-based A*: states are directed edges, which lets us forbid U-turns on
   * taxiways (aircraft can't spin on the spot) and price taxiway-name changes.
   */
  route(o: RouteOpts): Route | null {
    const N = this.edges.length;
    const g = new Float64Array(2 * N).fill(Infinity);
    const prev = new Int32Array(2 * N).fill(-1);
    const closed = new Uint8Array(2 * N);
    // heap of [f, state]
    const heap: number[] = [];
    const fval: number[] = [];
    const push = (state: number, f: number) => {
      heap.push(state);
      fval.push(f);
      let i = heap.length - 1;
      while (i > 0) {
        const p = (i - 1) >> 1;
        if (fval[p] <= fval[i]) break;
        [heap[p], heap[i]] = [heap[i], heap[p]];
        [fval[p], fval[i]] = [fval[i], fval[p]];
        i = p;
      }
    };
    const pop = () => {
      const top = heap[0];
      const lastS = heap.pop()!;
      const lastF = fval.pop()!;
      if (heap.length) {
        heap[0] = lastS;
        fval[0] = lastF;
        let i = 0;
        for (;;) {
          const l = 2 * i + 1, r = l + 1;
          let m = i;
          if (l < heap.length && fval[l] < fval[m]) m = l;
          if (r < heap.length && fval[r] < fval[m]) m = r;
          if (m === i) break;
          [heap[m], heap[i]] = [heap[i], heap[m]];
          [fval[m], fval[i]] = [fval[i], fval[m]];
          i = m;
        }
      }
      return top;
    };
    const h = (n: GNode) => Math.hypot(n.x - o.tx, n.z - o.tz);
    const edgeCost = (e: GEdge, fwd: boolean) => {
      let c = e.len * KIND_COST[e.kind];
      if (e.kind === 'runway' && o.allowRunway && e.rwy === o.allowRunway) c = e.len * 1.05;
      if (e.kind === 'stand' && o.allowStand && e.stand === o.allowStand) c = e.len;
      if (e.kind === 'stand' && e.stand && o.from === e.stand.node) c = e.len;
      if (e.zones.length) c *= 1.3;
      if (o.penalty) c += o.penalty(e.id, fwd);
      return c;
    };
    // state = 2*edge + (forward ? 0 : 1); forward means a->b
    const start = this.nodes[o.from];
    if (!start) return null;
    for (const eid of start.edges) {
      if (o.firstEdge !== undefined && eid !== o.firstEdge) continue;
      const e = this.edges[eid];
      const fwd = e.a === o.from;
      const to = this.nodes[fwd ? e.b : e.a];
      if (o.hdg !== undefined) {
        const dh = Math.abs(wrapPi(vecHdg(to.x - start.x, to.z - start.z) - o.hdg));
        if (dh > 1.75) continue;
      }
      const st = 2 * eid + (fwd ? 0 : 1);
      const c = edgeCost(e, fwd);
      if (c < g[st]) {
        g[st] = c;
        push(st, c + h(to));
      }
    }
    let goalState = -1;
    while (heap.length) {
      const st = pop();
      if (closed[st]) continue;
      closed[st] = 1;
      const eid = st >> 1;
      const fwd = (st & 1) === 0;
      const e = this.edges[eid];
      const nid = fwd ? e.b : e.a;
      const n = this.nodes[nid];
      if (o.goal(n)) {
        goalState = st;
        break;
      }
      let from = this.nodes[fwd ? e.a : e.b];
      // short edges (split points, connectors) have unreliable directions:
      // measure the incoming heading over the previous edge as well
      if (e.len < 6 && prev[st] >= 0) {
        const ps = prev[st];
        const pe = this.edges[ps >> 1];
        from = this.nodes[(ps & 1) === 0 ? pe.a : pe.b];
      }
      const inH = vecHdg(n.x - from.x, n.z - from.z);
      for (const nid2 of n.edges) {
        if (nid2 === eid) continue;
        const e2 = this.edges[nid2];
        const fwd2 = e2.a === nid;
        const to = this.nodes[fwd2 ? e2.b : e2.a];
        const outH = vecHdg(to.x - n.x, to.z - n.z);
        const turn = Math.abs(wrapPi(outH - inH));
        // no hairpins (stand lead-ins and tiny connectors are judged leniently)
        if (turn > (e2.kind === 'stand' || e2.len < 6 ? 2.6 : 2.0)) continue;
        let c = edgeCost(e2, fwd2);
        if (e2.kind !== 'runway' && e2.kind !== 'stand' && e.kind !== 'stand' && e2.ref !== e.ref && e2.ref && e.ref) c += 35;
        if (turn > 1.2) c += 25;
        if (o.avoidCrossing && e2.zones.length && !e.zones.length && !(o.allowRunway && e2.zones.includes(o.allowRunway))) c += 600;
        const st2 = 2 * nid2 + (fwd2 ? 0 : 1);
        const ng = g[st] + c;
        if (ng < g[st2]) {
          g[st2] = ng;
          prev[st2] = st;
          push(st2, ng + h(to));
        }
      }
    }
    if (goalState < 0) return null;
    const states: number[] = [];
    for (let s = goalState; s >= 0; s = prev[s]) states.push(s);
    states.reverse();
    const edges = states.map((s) => s >> 1);
    const nodes = [o.from];
    for (const s of states) {
      const e = this.edges[s >> 1];
      nodes.push((s & 1) === 0 ? e.b : e.a);
    }
    let len = 0;
    for (const eid of edges) len += this.edges[eid].len;
    return { edges, nodes, len, names: this.routeNames(edges), crossings: this.routeCrossings(nodes, edges) };
  }

  /** Taxiway names along the route, collapsing repeats and dropping unnamed connectors. */
  routeNames(edges: number[]): string[] {
    const out: string[] = [];
    let run = '';
    let runLen = 0;
    const flush = () => {
      if (run && (runLen > 25 || !out.length) && out[out.length - 1] !== run) out.push(run);
    };
    for (const eid of edges) {
      const e = this.edges[eid];
      if (e.kind === 'stand' || e.kind === 'runway') continue;
      const ref = e.ref;
      if (ref !== run) {
        flush();
        run = ref;
        runLen = 0;
      }
      runLen += e.len;
    }
    flush();
    return out.filter(Boolean);
  }

  /** Runways the route enters (crossing or lining up), with the hold node before each. */
  routeCrossings(nodes: number[], edges: number[]): { rwy: Runway; hold: number }[] {
    const out: { rwy: Runway; hold: number }[] = [];
    for (let i = 0; i < edges.length; i++) {
      const e = this.edges[edges[i]];
      const n = this.nodes[nodes[i]];
      for (const r of e.zones) {
        // entering r's zone at a hold node
        if (n.hold && n.hold.rwy === r) {
          const prevE = i > 0 ? this.edges[edges[i - 1]] : null;
          if (!prevE || !prevE.zones.includes(r)) out.push({ rwy: r, hold: n.id });
        }
      }
    }
    return out;
  }

  /** Polyline for a route (node positions). */
  routePath(r: Route, startX?: number, startZ?: number): Path {
    const p = new Path();
    if (startX !== undefined && startZ !== undefined) p.push(startX, startZ);
    for (const nid of r.nodes) p.push(this.nodes[nid].x, this.nodes[nid].z);
    return p;
  }

  // ---------------------------------------------------------- runway helpers

  /**
   * Hold-short entry for a full-length departure from runway end `end`:
   * returns the hold node and the line-up path from the hold to the take-off point.
   */
  departureEntries(end: RunwayEnd): { hold: number; lineup: Path; startDist: number }[] {
    const r = end.rwy;
    const out: { hold: number; lineup: Path; startDist: number }[] = [];
    for (const n of this.nodes) {
      if (!n.hold || n.hold.rwy !== r) continue;
      const along = r.along(end, n.x, n.z);
      if (along > Math.min(500, r.length * 0.2)) continue;
      // follow zone edges inward to the centreline
      const lp = this.lineupFrom(n.id, end);
      if (lp) out.push({ hold: n.id, lineup: lp.path, startDist: lp.startDist });
    }
    out.sort((a, b) => a.startDist - b.startDist);
    return out;
  }

  private lineupFrom(holdId: number, end: RunwayEnd): { path: Path; startDist: number } | null {
    const r = end.rwy;
    // BFS through edges inside the zone until a centreline node
    const prev = new Map<number, number>();
    const q = [holdId];
    prev.set(holdId, -1);
    let found = -1;
    while (q.length) {
      const nid = q.shift()!;
      const n = this.nodes[nid];
      if (n.rwy === r) {
        found = nid;
        break;
      }
      for (const eid of n.edges) {
        const e = this.edges[eid];
        if (!e.zones.includes(r) || e.kind === 'runway') continue;
        const o = this.edgeOther(e, nid);
        if (prev.has(o)) continue;
        prev.set(o, nid);
        q.push(o);
      }
    }
    if (found < 0) return null;
    const chain: number[] = [];
    for (let c = found; c >= 0; c = prev.get(c)!) chain.push(c);
    chain.reverse();
    const path = new Path();
    for (const nid of chain) path.push(this.nodes[nid].x, this.nodes[nid].z);
    const c = this.nodes[found];
    // take-off point: on the centreline, a little past the junction, pointing down the runway
    const startDist = Math.max(0, r.along(end, c.x, c.z));
    const sx = end.x + end.ux * (startDist + 1), sz = end.z + end.uz * (startDist + 1);
    // smooth turn onto the centreline
    const last = path.count - 1;
    const px = path.x[last - 1] ?? path.x[last], pz = path.z[last - 1] ?? path.z[last];
    const inL = Math.hypot(c.x - px, c.z - pz) || 1;
    const rad = Math.min(28, inL * 0.8);
    const ax = c.x - ((c.x - px) / inL) * rad, az = c.z - ((c.z - pz) / inL) * rad;
    const p2 = new Path();
    for (let i = 0; i < last; i++) p2.push(path.x[i], path.z[i]);
    p2.push(ax, az);
    bezier(p2, ax, az, sx, sz, sx + end.ux * rad, sz + end.uz * rad, 8);
    p2.push(sx + end.ux * (rad + 25), sz + end.uz * (rad + 25));
    return { path: p2, startDist: startDist + rad + 25 };
  }

  /** Runway a point is on (pavement), if any. */
  runwayAt(x: number, z: number, margin = 0): Runway | null {
    for (const r of this.runways) if (r.onRunway(x, z, margin)) return r;
    return null;
  }

  zonesAt(x: number, z: number, shrink = 0): Runway[] {
    return this.runways.filter((r) => r.inZone(x, z, shrink));
  }

  nearestNode(x: number, z: number, filter?: (n: GNode) => boolean): GNode | null {
    let best: GNode | null = null, bd = Infinity;
    for (const n of this.nodes) {
      if (!n.edges.length || (filter && !filter(n))) continue;
      const d = (n.x - x) ** 2 + (n.z - z) ** 2;
      if (d < bd) {
        bd = d;
        best = n;
      }
    }
    return best;
  }

  /**
   * Pushback path for the main gear: straight back from the stand to the
   * taxilane, then a curve so the tail ends up pointing `tail` (unit vector).
   */
  pushbackPath(st: Stand, wheelbase: number, noseX: number, noseZ: number, tailX: number, tailZ: number): Path {
    const J = this.nodes[st.junction];
    const mx = noseX + st.nx * wheelbase, mz = noseZ + st.nz * wheelbase;
    const back = Math.hypot(J.x - mx, J.z - mz);
    const rad = clamp(Math.min(back * 0.9, 18 + wheelbase), 8, 45);
    const p = new Path();
    p.push(mx, mz);
    const ax = J.x - st.nx * rad, az = J.z - st.nz * rad;
    if (back > rad) p.push(ax, az);
    const bx = J.x + tailX * rad, bz = J.z + tailZ * rad;
    bezier(p, back > rad ? ax : mx, back > rad ? az : mz, J.x, J.z, bx, bz, 12);
    const extra = Math.max(0, wheelbase - rad) + 4;
    p.push(J.x + tailX * (rad + extra), J.z + tailZ * (rad + extra));
    return p;
  }
}

function insideRing(x: number, z: number, ring: number[]) {
  let inside = false;
  for (let i = 0, j = ring.length - 2; i < ring.length; j = i, i += 2) {
    const xi = ring[i], zi = ring[i + 1], xj = ring[j], zj = ring[j + 1];
    if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
}
