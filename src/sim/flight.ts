// One aircraft: identity, flight plan, ATC state and kinematics.
//
// Ground model: the nose gear follows the cleared path and the main gear trails
// behind it at the wheelbase (a tractrix), so aircraft cut corners the way real
// ones do. In a pushback the tug drives the main gear along the push path and
// the nose follows. Airborne: point mass with standard-rate turns.

import type { AircraftType } from '../data/aircraft';
import type { Airline } from '../data/airlines';
import type { SidDef } from '../data/airports';
import type { RunwayEnd, Stand, Route } from './airport';
import type { Path } from './path';
import type { Tx } from './say';
import { FPM, KT, clamp, hdgVec, vecHdg, wrapPi } from '../core/math';

export type Pos = 'CD' | 'GND' | 'TWR';
export type Freq = Pos | 'APP' | 'DEP' | 'OFF';

export type Stage =
  | 'static' // parked scenery
  | 'parked' // scheduled departure, not yet calling
  | 'reqClearance'
  | 'cleared'
  | 'reqPush'
  | 'pushing'
  | 'startup'
  | 'reqTaxi'
  | 'taxiOut'
  | 'holdCross'
  | 'reqDeparture'
  | 'lineup'
  | 'luaw'
  | 'takeoff'
  | 'climb'
  | 'inbound'
  | 'final'
  | 'rollout'
  | 'vacated'
  | 'crossing'
  | 'reqTaxiIn'
  | 'taxiIn'
  | 'arrived'
  | 'goAround'
  | 'gone';

export interface Request {
  kind: 'clearance' | 'push' | 'taxi' | 'cross' | 'departure' | 'landing' | 'vacated' | 'taxiIn' | 'handoff';
  pos: Pos;
  t0: number;
  /** short text for the request chip */
  label: string;
  /** reminder count */
  nag: number;
  lastNag: number;
  /** the pilot's call has been heard (requests only show up once they have been made) */
  heard: boolean;
  /** queued radio call that makes the request */
  call?: unknown;
}

export interface Readback {
  t: number;
  text: string;
  error: string | null;
  /** what to say to correct it */
  fix: Tx | null;
  pos: Pos;
  resolved: boolean;
}

export interface Lights {
  nav: boolean;
  beacon: boolean;
  strobe: boolean;
  landing: boolean;
  taxi: boolean;
  logo: boolean;
}

let nextId = 1;

export class Flight {
  readonly id = nextId++;
  /** display callsign, e.g. MRX1423 / N734AB */
  cs: string;
  /** radiotelephony callsign */
  tel: Tx;
  type: AircraftType;
  airline: Airline | null;
  isDep: boolean;
  /** destination (departures) or origin (arrivals) */
  other: string;
  stage: Stage = 'static';
  freq: Freq = 'OFF';
  voice: number;

  // --- flight plan / ATC
  squawk = '';
  sid: SidDef | null = null;
  rwyEnd: RunwayEnd | null = null;
  stand: Stand | null = null;
  route: Route | null = null;
  req: Request | null = null;
  readback: Readback | null = null;
  clr = { ifr: false, push: false, taxi: false, luaw: false, takeoff: false, land: false, handoff: false, cross: new Set<string>() };
  /** hold-short the aircraft is stopped at (runway ref) */
  holdingFor: string | null = null;
  /** stopped by ATC "hold position" */
  atcHold = false;
  tReady = 0; // departures: when the pilot calls for clearance
  tTimer = 0; // generic stage timer
  tTakeoff = -1e9; // when the take-off roll began
  tStage = 0; // when the current stage began
  /** scheduled threshold time (arrivals) */
  tThreshold = 0;
  exitNode = -1;
  exitEdge = -1;
  /** arc length on path where the aircraft is clear of the landing runway */
  clearS = 0;
  /** aircraft we may pass through (deadlock resolution) */
  ghostUntil = 0;
  blockedBy: Flight | null = null;
  blockedSince = 0;
  goArounds = 0;
  done = false;
  /** crew automation: earliest time to look at this request again */
  autoAt = 0;
  /** score bookkeeping */
  handedOff = false;
  /** a head of state or similar: sterile runway, ground stop, remote ramp */
  vip = false;
  /** declared an emergency (e.g. coming back after a bird strike) */
  emergency = false;
  /** hit birds this flight */
  birdStrike = false;
  /** rejected takeoff in progress */
  abort = false;

  // --- kinematics (ground: x,z = main gear; nx,nz = nose gear)
  x = 0;
  z = 0;
  nx = 0;
  nz = 0;
  alt = 0; // metres above field elevation (main gear)
  hdg = 0;
  spd = 0; // m/s along track (negative when pushing back)
  vs = 0; // m/s
  pitch = 0;
  bank = 0;
  onGround = true;
  gearDown = true;
  path: Path | null = null;
  ps = 0;
  stopS = Infinity;
  /** arc lengths of hold lines on the current path that need a clearance */
  holds: { s: number; rwy: string; node: number }[] = [];
  vMax = 8;
  // airborne nav
  tgtHdg = 0;
  tgtAlt = 0;
  tgtSpd = 0;
  navMode: 'hdg' | 'loc' = 'hdg';
  /** approach: distance to threshold (m) */
  distThr = 0;
  engines = false;
  lights: Lights = { nav: true, beacon: false, strobe: false, landing: false, taxi: false, logo: false };
  /** small random per-aircraft variation */
  jitter = 0.5;

  constructor(cs: string, tel: Tx, type: AircraftType, airline: Airline | null, isDep: boolean, other: string, voice: number) {
    this.cs = cs;
    this.tel = tel;
    this.type = type;
    this.airline = airline;
    this.isDep = isDep;
    this.other = other;
    this.voice = voice;
  }

  get wb() {
    return this.type.wheelbase;
  }
  get gs() {
    return Math.abs(this.spd);
  }
  get airborne() {
    return !this.onGround;
  }

  /** Place on the ground with the nose gear at (nx, nz). */
  placeNose(nx: number, nz: number, hdg: number) {
    const [dx, dz] = hdgVec(hdg);
    this.nx = nx;
    this.nz = nz;
    this.x = nx - dx * this.wb;
    this.z = nz - dz * this.wb;
    this.hdg = hdg;
    this.alt = 0;
    this.onGround = true;
  }

  /** Nose-gear path following with a trailing main gear. */
  followNose(ds: number) {
    if (!this.path) return;
    this.ps = Math.min(this.ps + ds, this.path.length);
    const p = this.path.at(this.ps);
    this.nx = p.x;
    this.nz = p.z;
    const dx = this.nx - this.x, dz = this.nz - this.z;
    const L = Math.hypot(dx, dz) || 1;
    this.x = this.nx - (dx / L) * this.wb;
    this.z = this.nz - (dz / L) * this.wb;
    this.hdg = vecHdg(dx, dz);
  }

  /** Main-gear path following, moving backwards (pushback). */
  followMainBackward(ds: number) {
    if (!this.path) return;
    this.ps = Math.min(this.ps + ds, this.path.length);
    const p = this.path.at(this.ps);
    this.x = p.x;
    this.z = p.z;
    // moving backwards along the path: the nose points against the direction of travel
    this.hdg = vecHdg(-p.dx, -p.dz);
    const [hx, hz] = hdgVec(this.hdg);
    this.nx = this.x + hx * this.wb;
    this.nz = this.z + hz * this.wb;
  }

  /** Points of the fuselage: nose tip and tail. */
  body(out: { ax: number; az: number; bx: number; bz: number }) {
    const t = this.type;
    const [hx, hz] = hdgVec(this.hdg);
    // nose tip is noseGear ahead of the nose gear; the main gear sits wheelbase behind
    const noseTip = t.noseGear;
    const tail = t.length - t.noseGear - t.wheelbase;
    out.ax = this.nx + hx * noseTip;
    out.az = this.nz + hz * noseTip;
    out.bx = this.x - hx * tail;
    out.bz = this.z - hz * tail;
    return out;
  }

  /** Airborne integration: standard-rate turns, speed and vertical speed limits. */
  flyStep(dt: number) {
    // heading
    const err = wrapPi(this.tgtHdg - this.hdg);
    const rate = 3 * (Math.PI / 180) * (this.gs > 160 * KT ? 1 : 1.2);
    const turn = clamp(err, -rate * dt, rate * dt);
    this.hdg = (this.hdg + turn + Math.PI * 2) % (Math.PI * 2);
    const targetBank = clamp(err * 2.2, -0.44, 0.44);
    this.bank += (targetBank - this.bank) * Math.min(1, dt * 1.6);
    // speed
    const acc = this.tgtSpd > this.spd ? 1.1 : 0.9;
    this.spd += clamp(this.tgtSpd - this.spd, -acc * dt, acc * dt);
    // vertical
    const climb = this.type.climbFpm * FPM * 1.15;
    const desc = 1600 * FPM;
    const wantVs = clamp((this.tgtAlt - this.alt) * 0.12, -desc, climb);
    this.vs += clamp(wantVs - this.vs, -2.5 * dt, 2.5 * dt);
    this.alt = Math.max(0, this.alt + this.vs * dt);
    const [dx, dz] = hdgVec(this.hdg);
    this.x += dx * this.spd * dt;
    this.z += dz * this.spd * dt;
    this.nx = this.x + dx * this.wb;
    this.nz = this.z + dz * this.wb;
    const gamma = Math.atan2(this.vs, Math.max(30, this.spd));
    this.pitch += (gamma + 0.05 - this.pitch) * Math.min(1, dt * 1.5);
  }
}
