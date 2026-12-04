// Birds on and around the field.
//
// Most of them are scenery: gulls working the shoreline, a few circling far
// off. Now and then a flock settles beside a runway or circles low under the
// approach, and the tower deals with it the way a real cab does: warn the
// pilots using that runway, and ask airport operations to send the wildlife
// patrol out to move the birds on. An aircraft that rolls or flies through a
// flock can hit it: a rejected takeoff, a departure that wants to come back,
// and a runway closed while operations sweeps it for remains.

import type { Runway, RunwayEnd } from './airport';
import type { Flight } from './flight';
import { Path } from './path';
import * as say from './say';
import type { Command, Sim } from './sim';
import { KT, NM, clamp, dist, type Rng } from '../core/math';

export type BirdKind = 'gulls' | 'geese' | 'plovers' | 'egrets' | 'vultures' | 'starlings';

export const BIRD: Record<BirdKind, { word: string; n: [number, number]; strike: number; size: number; color: number }> = {
  gulls: { word: 'gulls', n: [24, 40], strike: 0.3, size: 1.1, color: 0xe8ecef },
  geese: { word: 'Canada geese', n: [12, 22], strike: 0.45, size: 1.6, color: 0x4a443c },
  plovers: { word: 'plovers', n: [16, 28], strike: 0.22, size: 0.7, color: 0x9a8a6a },
  egrets: { word: 'cattle egrets', n: [10, 20], strike: 0.3, size: 1.1, color: 0xf4f2ea },
  vultures: { word: 'vultures', n: [5, 10], strike: 0.4, size: 1.9, color: 0x2a2624 },
  starlings: { word: 'starlings', n: [50, 90], strike: 0.25, size: 0.45, color: 0x2c2a2e },
};

/** What lives around each field, and how often a flock becomes a problem (s). */
const LOCAL: Record<string, { kinds: BirdKind[]; every: number; ambient: BirdKind[] }> = {
  PHKO: { kinds: ['egrets', 'plovers'], every: 26 * 60, ambient: ['egrets', 'plovers'] },
  KRDU: { kinds: ['geese', 'vultures', 'starlings'], every: 17 * 60, ambient: ['vultures', 'starlings'] },
  KEWR: { kinds: ['gulls', 'geese', 'gulls'], every: 11 * 60, ambient: ['gulls', 'gulls', 'geese'] },
};

export interface Flock {
  id: number;
  kind: BirdKind;
  /** centre, world metres */
  x: number;
  z: number;
  /** height of the flock above the field (0: on the ground) */
  alt: number;
  /** how far the birds spread */
  r: number;
  n: number;
  /** ground: loafing on the grass; air: circling; scatter: flushed and leaving */
  state: 'ground' | 'air' | 'scatter' | 'gone';
  /** the runway it threatens (null: scenery) */
  rwy: Runway | null;
  /** for the radio, e.g. "off the approach end of runway 4R" */
  where: string;
  /** short form for chips and scopes */
  short: string;
  t0: number;
  /** leaves by itself at this time if nobody moves it on */
  tLeave: number;
  /** flushed birds settle again at this time */
  tSettle: number;
  tScatter: number;
  /** drift / escape velocity, m/s */
  vx: number;
  vz: number;
  reported: boolean;
  advised: Set<number>;
  /** flights already checked against it */
  checked: Set<number>;
  struck: boolean;
  dispatched: boolean;
  /** the tower asked for the patrol (not the crew) */
  byPlayer: boolean;
  /** scenery: circles about this point */
  cx: number;
  cz: number;
  phase: number;
}

/** An airport operations pickup: the wildlife patrol or a runway sweep. */
export interface OpsVehicle {
  id: number;
  kind: 'patrol' | 'sweep';
  path: Path;
  s: number;
  x: number;
  z: number;
  hdg: number;
  spd: number;
  holds: { s: number; rwy: string }[];
  state: 'driving' | 'hazing' | 'returning' | 'done';
  t: number;
  flock: Flock | null;
  rwy: Runway | null;
}

interface Closure {
  until: number;
  why: string;
  /** the flight that hit the birds may still land */
  exempt: number;
  sweep: OpsVehicle | null;
  tSweep: number;
}

let nextId = 1;

export class Wildlife {
  readonly flocks: Flock[] = [];
  readonly vehicles: OpsVehicle[] = [];
  readonly closures = new Map<Runway, Closure>();
  private next: number;
  private every: number;
  private kinds: BirdKind[];
  private base: { node: number; x: number; z: number } | null = null;

  constructor(private sim: Sim, private rng: Rng) {
    const loc = LOCAL[sim.cfg.icao] ?? { kinds: ['gulls'] as BirdKind[], every: 18 * 60, ambient: ['gulls'] as BirdKind[] };
    this.kinds = loc.kinds;
    this.every = loc.every;
    this.next = Math.max(150, rng.range(0.35, 1) * loc.every);
    for (const k of loc.ambient) this.ambient(k);
  }

  // ------------------------------------------------------------------ queries

  /** Flocks the tower knows about that threaten a runway. */
  hazards(): Flock[] {
    return this.flocks.filter((f) => f.rwy && f.reported && f.state !== 'gone');
  }

  closed(r: Runway): Closure | null {
    const c = this.closures.get(r);
    return c && this.sim.time < c.until ? c : null;
  }

  closedText(r: Runway): string | null {
    const c = this.closed(r);
    return c ? `Runway ${r.ref} closed: ${c.why}` : null;
  }

  /** Line for the ATIS / scope headers. */
  atisNote(): string {
    return this.hazards().length ? 'BIRD ACTIVITY VICINITY OF ARPT' : '';
  }

  // ------------------------------------------------------------------ flocks

  private ambient(kind: BirdKind) {
    const sim = this.sim;
    // somewhere off to the side of the field, well clear of the runways in use
    let x = 0, z = 0;
    for (let i = 0; i < 12; i++) {
      const a = this.rng.range(0, Math.PI * 2);
      const d = this.rng.range(1300, 3200);
      x = Math.cos(a) * d;
      z = Math.sin(a) * d;
      if ([...sim.activeRunways].every((r) => Math.abs(r.d(x, z)) > 650 || Math.abs(r.along(r.a, x, z) - r.length / 2) > r.length / 2 + 900)) break;
    }
    const info = BIRD[kind];
    this.flocks.push({
      id: nextId++, kind, x, z, alt: this.rng.range(40, 160), r: this.rng.range(35, 70), n: this.rng.int(info.n[0], info.n[1]),
      state: 'air', rwy: null, where: '', short: '', t0: 0, tLeave: Infinity, tSettle: 0, tScatter: 0, vx: 0, vz: 0,
      reported: false, advised: new Set(), checked: new Set(), struck: false, dispatched: false, byPlayer: false,
      cx: x, cz: z, phase: this.rng.range(0, Math.PI * 2),
    });
  }

  private spawnHazard() {
    const sim = this.sim;
    const ends = sim.arrEnds.length ? sim.arrEnds : sim.depEnds;
    if (!ends.length) return;
    const kind = this.rng.pick(this.kinds);
    const info = BIRD[kind];
    let x: number, z: number, alt: number, where: string, short: string;
    let end: RunwayEnd;
    if (this.rng.chance(0.45)) {
      // circling low over the approach to an arrival runway
      end = this.rng.pick(sim.arrEnds.length ? sim.arrEnds : ends);
      const out = this.rng.range(0.35, 0.9) * NM;
      x = end.thrX - end.ux * out;
      z = end.thrZ - end.uz * out;
      alt = sim.glideAlt(out) + this.rng.range(-15, 10);
      where = `on short final for runway ${end.id}, about ${out < 0.6 * NM ? 'a half' : 'one'} mile out`;
      short = `${end.id} short final`;
    } else {
      // loafing on the grass beside a runway
      end = this.rng.pick(this.rng.chance(0.5) && sim.depEnds.length ? sim.depEnds : ends);
      const r = end.rwy;
      const along = this.rng.range(0.12, 0.55) * r.length;
      const side = this.rng.chance(0.5) ? 1 : -1;
      const off = r.width / 2 + this.rng.range(38, 75);
      x = end.x + end.ux * along - end.uz * off * side;
      z = end.z + end.uz * along + end.ux * off * side;
      alt = 0;
      const third = along < r.length * 0.33 ? `near the approach end of runway ${end.id}` : `along runway ${end.id}, midfield`;
      where = `on the grass ${third}`;
      short = `${end.id} ${along < r.length * 0.33 ? 'approach end' : 'midfield'}`;
    }
    const fl: Flock = {
      id: nextId++, kind, x, z, alt, r: this.rng.range(40, 65), n: this.rng.int(info.n[0], info.n[1]),
      state: alt > 0 ? 'air' : 'ground', rwy: end.rwy, where, short, t0: sim.time, tLeave: sim.time + this.rng.range(360, 540), tSettle: 0, tScatter: 0,
      vx: 0, vz: 0, reported: true, advised: new Set(), checked: new Set(), struck: false, dispatched: false, byPlayer: false,
      cx: x, cz: z, phase: this.rng.range(0, Math.PI * 2),
    };
    this.flocks.push(fl);
    // a pilot nearby, or airport operations on the landline
    const reporter = sim.flights.find((f) => !f.isDep && f.stage === 'final' && f.rwyEnd?.rwy === end.rwy) ?? sim.flights.find((f) => f.stage === 'reqDeparture' && f.rwyEnd?.rwy === end.rwy);
    const what = `a flock of ${info.word} ${where}`;
    if (reporter && reporter.freq === 'TWR') {
      sim.pilotSay(reporter, say.tx(sim.station('TWR'), reporter.tel, `heads up, there's ${what}`), 0.6);
    } else sim.crewSay(`Ops is reporting ${what}.`);
    sim.alert('warn', `Birds: ${info.word} ${where}. Warn traffic and send the wildlife patrol.`);
  }

  /** Flush a flock away from the field (patrol pyrotechnics, or a strike). */
  private scatter(fl: Flock) {
    if (fl.state === 'scatter' || fl.state === 'gone') return;
    fl.state = 'scatter';
    fl.tScatter = this.sim.time;
    // away from the runway, climbing
    let ax = 0, az = 0;
    if (fl.rwy) {
      const d = fl.rwy.d(fl.x, fl.z);
      const s = d >= 0 ? 1 : -1;
      // the runway's left normal is (-uz, ux) in the world frame used by d()
      ax = -fl.rwy.uz * s;
      az = fl.rwy.ux * s;
    } else {
      ax = Math.cos(fl.phase);
      az = Math.sin(fl.phase);
    }
    fl.vx = ax * 13;
    fl.vz = az * 13;
  }

  // ------------------------------------------------------------------ operations

  /** Send the wildlife patrol to a flock. */
  dispatch(fl: Flock, byPlayer: boolean): boolean {
    const sim = this.sim;
    if (fl.dispatched || fl.state === 'scatter' || fl.state === 'gone') return false;
    const base = this.opsBase();
    if (!base) return false;
    const m = sim.model;
    // the taxiway node nearest the birds, outside the runways' protected areas
    // (the truck works from the side, it does not park on a runway)
    const clear = (n: { stand?: unknown; rwy?: unknown; hold?: unknown; edges: number[] }) =>
      !n.stand && !n.rwy && !n.edges.some((e) => m.edges[e].zones.length || m.edges[e].rwy);
    const goalNode = m.nearestNode(fl.x, fl.z, clear) ?? m.nearestNode(fl.x, fl.z, (n) => !n.stand);
    if (!goalNode) return false;
    const route = m.route({ from: base.node, goal: (n) => n.id === goalNode.id, tx: goalNode.x, tz: goalNode.z });
    const path = new Path();
    let holds: { s: number; rwy: string }[] = [];
    path.push(base.x, base.z);
    if (route) {
      const rp = sim.routeToPath(route, base.x, base.z, 30);
      const off = path.length;
      for (let i = 0; i < rp.path.count; i++) path.push(rp.path.x[i], rp.path.z[i]);
      holds = rp.holds.map((h) => ({ s: h.s + off, rwy: h.rwy }));
    } else path.push(goalNode.x, goalNode.z);
    // the last stretch off the pavement towards the birds, if they are on
    // the field; birds out under the approach get the pyrotechnics from the fence
    const dx = fl.x - goalNode.x, dz = fl.z - goalNode.z;
    const L = Math.hypot(dx, dz);
    if (L > 55 && L < 260 && fl.alt === 0) path.push(fl.x - (dx / L) * 45, fl.z - (dz / L) * 45);
    fl.dispatched = true;
    fl.byPlayer = byPlayer;
    this.vehicles.push({ id: nextId++, kind: 'patrol', path, s: 0, x: base.x, z: base.z, hdg: 0, spd: 0, holds, state: 'driving', t: sim.time, flock: fl, rwy: fl.rwy });
    if (byPlayer) {
      sim.alert('info', `Wildlife patrol on the way to the ${BIRD[fl.kind].word} (${fl.short}).`);
      sim.crewSay('Ops copies, the wildlife truck is rolling.');
    } else sim.crewSay(`I've asked ops to move the ${BIRD[fl.kind].word} on.`);
    return true;
  }

  /** Airport operations is based by the tower. */
  private opsBase() {
    if (this.base) return this.base;
    const m = this.sim.model;
    const t = m.osm.tower ?? { x: 0, z: 0 };
    const n = m.nearestNode(t.x, t.z, (nd) => !nd.stand);
    if (!n) return null;
    this.base = { node: n.id, x: n.x, z: n.z };
    return this.base;
  }

  /** Close a runway for a sweep after a strike. */
  private close(r: Runway, why: string, exempt: number) {
    const sim = this.sim;
    const prev = this.closed(r);
    if (prev) return;
    const sweepTime = r.length / 22 + 35;
    this.closures.set(r, { until: sim.time + sweepTime + 25, why, exempt, sweep: null, tSweep: sim.time + 25 });
    sim.alert('warn', `Runway ${r.ref} closed for a sweep: ${why}. About ${Math.ceil((sweepTime + 25) / 60)} minutes.`);
    sim.crewSay(`Ops is closing ${r.ref} to sweep it.`);
    // approach holds the arrivals for it back
    let moved = false;
    for (const sl of sim.slots) {
      if (sl.end.rwy === r && sl.tThr < sim.time + sweepTime + 90) {
        sl.tThr = sim.time + sweepTime + 90;
        moved = true;
      }
    }
    if (moved) sim.sequence(new Map());
  }

  // ------------------------------------------------------------------ the tower's side

  /** Bird advisory for a flight about to use a runway with birds near it. */
  commandFor(f: Flight): Command | null {
    const r = f.rwyEnd?.rwy;
    if (!r) return null;
    const dep = f.isDep && (f.stage === 'reqDeparture' || f.stage === 'lineup' || f.stage === 'luaw');
    const arr = !f.isDep && (f.stage === 'final' || (f.stage === 'inbound' && f.navMode === 'loc'));
    if (!dep && !arr) return null;
    const fl = this.hazards().find((h) => h.rwy === r && !h.advised.has(f.id) && h.state !== 'scatter');
    if (!fl) return null;
    return { id: 'birds', label: 'Bird advisory', sub: `${BIRD[fl.kind].word} · ${fl.short}`, pos: 'TWR' };
  }

  advise(f: Flight, auto: boolean): boolean {
    const sim = this.sim;
    const r = f.rwyEnd?.rwy;
    const fl = this.hazards().find((h) => h.rwy === r && !h.advised.has(f.id));
    if (!fl) return false;
    fl.advised.add(f.id);
    sim.atcSay(f, 'TWR', say.tx(f.tel, `caution, bird activity, flock of ${BIRD[fl.kind].word} reported ${fl.where}`), auto);
    sim.pilotSay(f, say.tx(this.rng.chance(0.5) ? "we'll keep an eye out" : 'looking out for them', f.tel), 1.3);
    if (!auto) sim.addScore(10, `${f.cs} bird advisory`, f);
    return true;
  }

  // ------------------------------------------------------------------ per step

  step(dt: number) {
    const sim = this.sim;
    if (sim.time >= this.next && sim.time < sim.shiftEnd - 120) {
      this.spawnHazard();
      this.next = sim.time + this.every * this.rng.range(0.75, 1.3);
    }
    const crewTwr = !sim.isPlayer('TWR');
    for (const fl of this.flocks) {
      if (fl.state === 'gone') continue;
      fl.phase += dt * (fl.rwy ? 0.25 : 0.06);
      if (!fl.rwy) {
        // scenery: lazy circles around home
        fl.x = fl.cx + Math.cos(fl.phase) * 260;
        fl.z = fl.cz + Math.sin(fl.phase * 0.8) * 180;
        continue;
      }
      if (fl.state === 'scatter') {
        fl.x += fl.vx * dt;
        fl.z += fl.vz * dt;
        fl.alt += 3.2 * dt;
        fl.r += 4 * dt;
        if (sim.time - fl.tScatter > 30) fl.state = 'gone';
        continue;
      }
      if (fl.state === 'air' && fl.tSettle && sim.time > fl.tSettle) {
        // settle back down on the grass
        fl.alt = Math.max(0, fl.alt - 4 * dt);
        if (fl.alt <= 0) {
          fl.state = 'ground';
          fl.tSettle = 0;
        }
      }
      if (sim.time > fl.tLeave) {
        this.scatter(fl);
        sim.alert('info', `The ${BIRD[fl.kind].word} by ${fl.short} have moved off.`);
        continue;
      }
      // the crew looks after it when nobody is working local
      if (crewTwr && !fl.dispatched && sim.time - fl.t0 > 30) this.dispatch(fl, false);
      // the aircraft that reported them, and anything already on top of
      // them, are through: the tower gets a fair chance to warn the next one
      if (sim.time - fl.t0 < 40) {
        for (const f of sim.flights) if (dist(f.x, f.z, fl.x, fl.z) < fl.r + 900) fl.checked.add(f.id);
        continue;
      }
      this.checkStrikes(fl);
    }
    // forget scattered flocks after a while (keep the scenery ones)
    for (let i = this.flocks.length - 1; i >= 0; i--) if (this.flocks[i].state === 'gone' && sim.time - this.flocks[i].tScatter > 5) this.flocks.splice(i, 1);
    // crew bird advisories
    if (crewTwr) {
      for (const f of sim.flights) {
        if (f.freq !== 'TWR' || f.autoAt > sim.time) continue;
        if (this.commandFor(f)) {
          f.autoAt = sim.time + 2;
          this.advise(f, true);
        }
      }
    }
    this.stepVehicles(dt);
    this.stepClosures();
  }

  private checkStrikes(fl: Flock) {
    const sim = this.sim;
    for (const f of sim.flights) {
      if (fl.checked.has(f.id)) continue;
      const moving = (f.stage === 'takeoff' && f.spd > 18) || (f.stage === 'rollout' && f.spd > 20) || f.stage === 'final' || f.stage === 'climb' || f.stage === 'goAround';
      if (!moving) continue;
      const d = dist(f.x, f.z, fl.x, fl.z);
      if (d > fl.r + 40 + f.type.span / 2) continue;
      const h = f.onGround ? 0 : f.alt;
      if (Math.abs(h - fl.alt) > (fl.alt > 0 ? 45 : 30)) continue;
      fl.checked.add(f.id);
      const p = BIRD[fl.kind].strike * (fl.advised.has(f.id) ? 0.55 : 1) * (fl.state === 'air' ? 1.15 : 1);
      if (this.rng.chance(p)) {
        this.strike(f, fl);
        return;
      }
      // the birds flush ahead of it
      if (fl.state === 'ground') {
        fl.state = 'air';
        fl.alt = 22;
        fl.tSettle = sim.time + this.rng.range(60, 100);
      }
    }
  }

  private strike(f: Flight, fl: Flock) {
    const sim = this.sim;
    const info = BIRD[fl.kind];
    const r = fl.rwy!;
    f.birdStrike = true;
    fl.struck = true;
    this.scatter(fl);
    const advised = fl.advised.has(f.id);
    const T = sim.station('TWR');
    if (f.stage === 'takeoff' && f.onGround && f.spd < f.type.vr * KT * 0.85) {
      f.abort = true;
      f.clr.takeoff = false;
      sim.pilotSay(f, say.tx(T, f.tel, 'rejecting, bird strike'), 0.4);
      this.close(r, `${f.cs} rejected its takeoff after a bird strike`, f.id);
    } else if (f.isDep) {
      f.emergency = true;
      sim.pilotSay(f, say.tx(T, f.tel, `we hit some ${info.word} on the way up, engine's running rough, we'll want to come back`), 0.8);
      this.close(r, `${f.cs} hit birds on departure`, f.id);
    } else {
      sim.pilotSay(f, say.tx(T, f.tel, `we just took a bird strike, continuing to land`), 0.6);
      this.close(r, `${f.cs} hit birds on landing`, f.id);
    }
    if (sim.isPlayer('TWR')) {
      sim.incident('Bird strike', `${f.cs} hit ${info.word}${advised ? '' : ' with no bird advisory'}`, advised ? 80 : 220, `bird-${f.id}-${fl.id}`, f);
    } else sim.alert('warn', `${f.cs} hit ${info.word}`, f);
  }

  /** A departure that hit birds comes back as a priority arrival. */
  onGone(f: Flight) {
    if (f.isDep && f.birdStrike && f.stage === 'gone') this.sim.scheduleReturn(f);
  }

  private stepVehicles(dt: number) {
    const sim = this.sim;
    for (const v of this.vehicles) {
      if (v.state === 'done') continue;
      if (v.state === 'hazing') {
        v.spd = 0;
        if (sim.time - v.t > 7) {
          const fl = v.flock!;
          if (fl.state !== 'scatter' && fl.state !== 'gone') {
            this.scatter(fl);
            if (fl.byPlayer && !fl.struck) sim.addScore(50, `Birds dispersed (${fl.short})`);
            sim.alert('good', `Wildlife patrol has the ${BIRD[fl.kind].word} moving off ${fl.short}.`);
          }
          // drive home the way it came
          const back = new Path();
          for (let i = v.path.count - 1; i >= 0; i--) back.push(v.path.x[i], v.path.z[i]);
          const L = v.path.length;
          v.holds = v.holds.map((h) => ({ s: L - h.s, rwy: h.rwy })).sort((a, b) => a.s - b.s);
          v.path = back;
          v.s = 0;
          v.state = 'returning';
        }
        continue;
      }
      // stop short of a hold line while its runway is busy
      let limit = v.path.length;
      for (const h of v.holds) {
        if (h.s < v.s - 1) continue;
        const r = sim.model.runways.find((x) => x.ref === h.rwy);
        if (r && this.runwayBusy(r) && h.s - v.s < 60) {
          limit = Math.min(limit, h.s - 8);
          break;
        }
      }
      const vmax = v.kind === 'sweep' ? 22 : 19;
      const toGo = limit - v.s;
      const want = toGo < 1 ? 0 : Math.min(vmax, Math.sqrt(2 * 2.2 * Math.max(0, toGo - 0.5)));
      v.spd += clamp(want - v.spd, -4 * dt, 2.2 * dt);
      v.s = Math.min(limit, v.s + Math.max(0, v.spd) * dt);
      const p = v.path.at(v.s);
      v.x = p.x;
      v.z = p.z;
      if (Math.hypot(p.dx, p.dz) > 0.1) v.hdg = Math.atan2(p.dx, -p.dz);
      // (it brakes to a stop about a metre short of the end)
      if (v.s >= v.path.length - 1.5) {
        if (v.kind === 'patrol' && v.state === 'driving') {
          v.state = 'hazing';
          v.t = sim.time;
        } else v.state = 'done';
      }
    }
    for (let i = this.vehicles.length - 1; i >= 0; i--) if (this.vehicles[i].state === 'done') this.vehicles.splice(i, 1);
  }

  private runwayBusy(r: Runway) {
    const sim = this.sim;
    if (sim.arrivalWithin(r, 2.5 * NM)) return true;
    return sim.flights.some((g) => (g.stage === 'takeoff' || g.stage === 'rollout' || g.stage === 'lineup' || g.stage === 'luaw') && g.rwyEnd?.rwy === r);
  }

  private stepClosures() {
    const sim = this.sim;
    for (const [r, c] of this.closures) {
      if (sim.time >= c.until) {
        this.closures.delete(r);
        sim.alert('good', `Runway ${r.ref} is open again: sweep complete.`);
        sim.crewSay(`${r.ref} is back open.`);
        continue;
      }
      // the sweep truck drives the length of the runway once the aircraft is off
      if (!c.sweep && sim.time >= c.tSweep && !sim.flights.some((g) => g.onGround && sim.onRunwayBody(g, r) && g.stage !== 'holdCross' && g.stage !== 'reqDeparture')) {
        const p = new Path();
        p.push(r.a.x + r.ux * 30, r.a.z + r.uz * 30);
        p.push(r.b.x - r.ux * 30, r.b.z - r.uz * 30);
        c.sweep = { id: nextId++, kind: 'sweep', path: p, s: 0, x: p.x[0], z: p.z[0], hdg: 0, spd: 0, holds: [], state: 'driving', t: sim.time, flock: null, rwy: r };
        this.vehicles.push(c.sweep);
        c.until = Math.max(c.until, sim.time + p.length / 20 + 12);
      }
      // anybody but the struck aircraft landing on it
      for (const f of sim.flights) {
        if (f.id === c.exempt || f.isDep) continue;
        if (f.stage === 'rollout' && f.rwyEnd?.rwy === r && sim.time - f.tStage < 0.2) {
          if (sim.isPlayer('TWR')) sim.incident('Closed runway', `${f.cs} landed on closed runway ${r.ref}`, 300, `closed-${f.id}`, f);
        }
        // the crew sends arrivals around if nobody else does
        if (!sim.isPlayer('TWR') && f.stage === 'final' && f.rwyEnd?.rwy === r && f.distThr < 2.5 * NM) sim.issue(f, 'goaround', true);
      }
    }
  }
}
