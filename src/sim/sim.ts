// The tower simulation: traffic, pilots, the rules of JO 7110.65 that a tower
// controller works by, and the crew who staff the positions you are not working.
//
// Flow of a departure:  clearance (CD) -> pushback (GND) -> taxi (GND) ->
//   runway crossings (TWR/GND) -> line up and wait / take-off (TWR) -> hand-off to departure (TWR)
// Flow of an arrival:   check-in on final (TWR) -> landing clearance -> rollout/exit ->
//   crossing + "contact ground" (TWR) -> taxi to the gate (GND)

import { AIRCRAFT, wakeArrivalNm, wakeDepartureInterval, type AircraftType } from '../data/aircraft';
import { AIRLINES, type Airline } from '../data/airlines';
import { DEST_NAMES, type AirportConfig, type SidDef, type TrafficEntry } from '../data/airports';
import { DEG, FT, KT, NM, Rng, clamp, dist, hdgVec, pointSegment, segIntersect, vecHdg, wrapPi } from '../core/math';
import type { AirportModel, GNode, Runway, RunwayEnd, Stand, Route, RunwayExit } from './airport';
import { Path } from './path';
import { Flight, type Freq, type Pos, type Request, type Stage } from './flight';
import * as say from './say';
import type { Tx } from './say';
import { Weather, type Forecast } from './weather';
import { Wildlife } from './wildlife';
import { VipMovement, type VipBrief } from './vip';

export type { Flight, Pos, Freq, Stage };

export type TrafficLevel = 'light' | 'normal' | 'busy' | 'holiday';

/**
 * Demand on top of the airport's own rate. A holiday weekend runs heavy and
 * comes in waves, like a hub's arrival and departure banks.
 */
export const TRAFFIC: Record<TrafficLevel, { scale: number; extra: number; waves: boolean }> = {
  light: { scale: 0.65, extra: -1, waves: false },
  normal: { scale: 1, extra: 0, waves: false },
  busy: { scale: 1.35, extra: 1, waves: false },
  holiday: { scale: 1.7, extra: 2, waves: true },
};

export interface SimOptions {
  playerPositions: Pos[];
  shiftMinutes: number;
  assist: boolean;
  seed: number;
  /** probability of a readback error on a readback-worthy instruction */
  readbackErrors: number;
  traffic: TrafficLevel;
  forecast: Forecast;
  /** percent chance of a VIP arrival this shift, or 'random' */
  vipChance: number | 'random';
}

export type AlertLevel = 'info' | 'good' | 'warn' | 'bad';

export type SimEvent =
  | { type: 'radio'; who: 'atc' | 'pilot' | 'crew'; pos: Freq; station: string; flight: Flight | null; text: string; say: string; voice: number; player: boolean }
  | { type: 'alert'; level: AlertLevel; text: string; flight: Flight | null }
  | { type: 'score'; delta: number; reason: string; flight: Flight | null };

export interface Command {
  id: string;
  label: string;
  sub?: string;
  pos: Pos;
  primary?: boolean;
  danger?: boolean;
  /** assist: why this might be unsafe */
  warn?: string | null;
}

export interface Incident {
  t: number;
  kind: string;
  text: string;
  points: number;
}

export interface ScoreSheet {
  points: number;
  departures: number;
  arrivals: number;
  incidents: Incident[];
  goArounds: number;
  readbackCatches: number;
  readbackMisses: number;
  responses: number[];
}

const VOICES = 8;
/** lift-off speed as a multiple of Vr */
const LIFTOFF = 1.05;
const PARKED = new Set<Stage>(['static', 'parked', 'reqClearance', 'cleared', 'reqPush', 'arrived']);
const GRACE = { easy: 30, medium: 25, hard: 20 };

/** An arrival approach control has told the tower about, before it is on frequency. */
export interface ArrivalSlot {
  tSpawn: number;
  /** planned time over the threshold */
  tThr: number;
  end: RunwayEnd;
  entry: TrafficEntry;
  type: AircraftType;
  side: number;
  callsign?: { cs: string; tel: Tx; airline: Airline | null };
  origin?: string;
  /** parking already held for it (VIP remote ramp) */
  stand?: Stand;
  vip?: boolean;
  /** coming back with a problem: priority */
  emergency?: boolean;
}

export class Sim {
  readonly model: AirportModel;
  readonly cfg: AirportConfig;
  readonly opts: SimOptions;
  readonly rng: Rng;
  time = 0;
  flights: Flight[] = [];
  events: SimEvent[] = [];
  score: ScoreSheet = { points: 0, departures: 0, arrivals: 0, incidents: [], goArounds: 0, readbackCatches: 0, readbackMisses: 0, responses: [] };
  readonly shiftEnd: number;
  readonly arrEnds: RunwayEnd[];
  readonly depEnds: RunwayEnd[];
  readonly activeRunways: Set<Runway>;
  selected: Flight | null = null;
  readonly weather: Weather;
  /** current ATIS code letter; it moves on when the weather turns */
  atis: string;
  /** birds on the field, the patrol, runway sweeps */
  readonly wildlife: Wildlife;
  /** a head of state arriving this shift (null: none) */
  readonly vip: VipMovement | null;
  slots: ArrivalSlot[] = [];
  private radioQ: { at: number; ev: SimEvent & { type: 'radio' }; dur: number; then?: () => void }[] = [];
  private busy = new Map<string, number>();
  private lastDeparture = new Map<Runway, { wake: AircraftType['wake']; t: number; cs: string }>();
  private incidentKeys = new Set<string>();
  private usedCallsigns = new Set<string>();
  private finalTimeCache = new Map<string, number>();
  private wind: { dir: number; kt: number; gust?: number };
  private tmpA = { ax: 0, az: 0, bx: 0, bz: 0 };

  constructor(model: AirportModel, cfg: AirportConfig, opts: SimOptions) {
    this.model = model;
    this.cfg = cfg;
    this.opts = opts;
    this.rng = new Rng(opts.seed);
    this.shiftEnd = opts.shiftMinutes * 60;
    this.weather = new Weather(opts.forecast, this.shiftEnd, new Rng(opts.seed ^ 0x5eed));
    this.atis = cfg.atis;
    this.wind = { ...cfg.wind };
    this.arrEnds = cfg.arrRunways.map((id) => model.ends.get(id)).filter((e): e is RunwayEnd => !!e);
    this.depEnds = cfg.depRunways.map((id) => model.ends.get(id)).filter((e): e is RunwayEnd => !!e);
    this.activeRunways = new Set([...this.arrEnds, ...this.depEnds].map((e) => e.rwy));
    this.buildSchedule();
    this.seedScenario();
    this.wildlife = new Wildlife(this, new Rng(opts.seed ^ 0xb12d));
    this.vip = VipMovement.plan(this, opts.vipChance, new Rng(opts.seed ^ 0x71f));
  }

  vipBrief(): VipBrief | null {
    return this.vip?.brief() ?? null;
  }

  /** A remote ramp that can take a VIP aircraft, as far from the gates as possible. */
  vipStand(t: AircraftType): Stand | null {
    const ok = this.model.stands.filter((st) => this.fits(st, t));
    if (!ok.length) return null;
    const gates = this.model.stands.filter((st) => st.kind === 'gate');
    const gx = gates.reduce((a, st) => a + st.gx, 0) / Math.max(1, gates.length);
    const gz = gates.reduce((a, st) => a + st.gz, 0) / Math.max(1, gates.length);
    const ramps = ok.filter((st) => st.kind === 'ramp');
    const list = ramps.length ? ramps : ok;
    return list.reduce((b, st) => (dist(st.gx, st.gz, gx, gz) > dist(b.gx, b.gz, gx, gz) ? st : b));
  }

  /** A departure with a problem comes back to land, ahead of the stream. */
  scheduleReturn(f: Flight) {
    const entry: TrafficEntry = { w: 1, airline: f.airline?.code, types: [f.type.icao], dests: [this.cfg.icao] };
    const end = this.arrEnds.find((e) => !this.wildlife.closed(e.rwy)) ?? this.arrEnds[0];
    if (!end) return;
    const t = this.time + 60;
    const tThr = t + this.timeToThreshold(f.type);
    // everything due around then waits a little longer
    for (const sl of this.slots) if (sl.end === end && Math.abs(sl.tThr - tThr) < 100) sl.tThr = tThr + 100;
    this.slots.push({ tSpawn: t, tThr, end, entry, type: f.type, side: this.rng.chance(0.5) ? 1 : -1, callsign: { cs: f.cs, tel: f.tel, airline: f.airline }, origin: this.cfg.icao, emergency: true });
    this.sequence(new Map());
    this.alert('warn', `${f.cs} is declaring an emergency and returning to land runway ${end.id}.`, f);
  }

  // =============================================================== helpers

  isPlayer(pos: Pos) {
    return this.opts.playerPositions.includes(pos);
  }
  station(pos: Freq): string {
    const f = this.cfg.facility;
    switch (pos) {
      case 'CD': return this.cfg.freqs.cd === this.cfg.freqs.gnd ? `${f} Ground` : `${f} Clearance`;
      case 'GND': return `${f} Ground`;
      case 'TWR': return `${f} Tower`;
      case 'DEP': return this.cfg.depFacility;
      case 'APP': return this.cfg.appFacility;
      default: return '';
    }
  }
  freqOf(pos: Freq): string {
    const q = this.cfg.freqs;
    return pos === 'CD' ? q.cd : pos === 'GND' ? q.gnd : pos === 'TWR' ? q.twr : pos === 'DEP' ? q.dep : q.app;
  }
  private destName(icao: string) {
    return DEST_NAMES[icao] ?? icao;
  }
  private windTx(): Tx {
    const g = this.wind.gust;
    const gust = g && this.rng.chance(0.6) ? g : undefined;
    const kt = Math.max(1, Math.round(this.wind.kt + this.rng.range(-2, 2)));
    const dir = this.wind.dir + Math.round(this.rng.range(-1, 1)) * 10;
    return say.wind(dir, kt, gust);
  }
  /** magnetic -> true heading (rad) */
  private trueHdg(magDeg: number) {
    return ((magDeg + this.cfg.magVar) * DEG + Math.PI * 4) % (Math.PI * 2);
  }
  /** true heading (rad) -> magnetic degrees */
  magDeg(trueRad: number) {
    return (((trueRad / DEG - this.cfg.magVar) % 360) + 360) % 360;
  }
  rwyActive(r: Runway) {
    return this.activeRunways.has(r);
  }
  emit(ev: SimEvent) {
    this.events.push(ev);
  }
  alert(level: AlertLevel, text: string, flight: Flight | null = null) {
    this.emit({ type: 'alert', level, text, flight });
  }
  addScore(delta: number, reason: string, flight: Flight | null = null) {
    if (!delta) return;
    this.score.points += delta;
    this.emit({ type: 'score', delta, reason, flight });
  }
  incident(kind: string, text: string, points: number, key: string, flight: Flight | null) {
    if (this.incidentKeys.has(key)) return;
    this.incidentKeys.add(key);
    this.score.incidents.push({ t: this.time, kind, text, points });
    this.addScore(-points, kind, flight);
    this.alert('bad', text, flight);
    // the supervisor reacts on the floor
    this.crewSay(`Air King! ${text}`);
  }

  // ============================================================ radio

  private words(s: string) {
    return s.split(/\s+/).length;
  }

  /** Frequencies shared by positions (Kona clearance is on ground) are one channel. */
  private channel(pos: Freq) {
    return pos === 'OFF' ? 'cab' : this.freqOf(pos);
  }

  private queueRadio(ev: SimEvent & { type: 'radio' }, delay: number, then?: () => void, priority = false) {
    const dur = 0.45 + this.words(ev.say) * 0.3;
    const ch = this.channel(ev.pos);
    const busy = this.busy.get(ch) ?? 0;
    const at = priority ? this.time + delay : Math.max(this.time + delay, busy + 0.35);
    this.busy.set(ch, Math.max(busy, at + dur));
    const item = { at, ev, dur, then };
    this.radioQ.push(item);
    return item;
  }

  /** Is anyone transmitting on this position's frequency? */
  channelBusy(pos: Freq) {
    return (this.busy.get(this.channel(pos)) ?? 0) > this.time;
  }

  /** Controller transmission (player or crew), heard immediately. */
  atcSay(f: Flight | null, pos: Pos, tx: Tx, auto: boolean) {
    this.queueRadio(
      { type: 'radio', who: auto ? 'crew' : 'atc', pos, station: this.station(pos), flight: f, text: tx.text, say: tx.say, voice: auto ? 100 + ['CD', 'GND', 'TWR'].indexOf(pos) : -1, player: !auto },
      0,
      undefined,
      !auto,
    );
  }

  /** Pilot transmission after a reaction delay. */
  pilotSay(f: Flight, tx: Tx, delay = 1.2, then?: () => void) {
    const pos = f.freq === 'OFF' ? 'GND' : f.freq;
    return this.queueRadio({ type: 'radio', who: 'pilot', pos, station: this.station(pos), flight: f, text: tx.text, say: tx.say, voice: f.voice, player: false }, delay + this.rng.range(0, 0.8), then);
  }

  /** A pilot call that asks for something; the request exists once the call has been heard. */
  private call(f: Flight, kind: Request['kind'], pos: Pos, label: string, tx: Tx, delay = 1.2) {
    const r: Request = { kind, pos, t0: Infinity, label, nag: 0, lastNag: Infinity, heard: false };
    f.req = r;
    r.call = this.pilotSay(f, tx, delay, () => {
      if (f.req !== r) return;
      r.heard = true;
      r.t0 = this.time;
      r.lastNag = this.time;
    });
  }

  crewSay(text: string) {
    this.queueRadio({ type: 'radio', who: 'crew', pos: 'OFF', station: 'Cab', flight: null, text, say: text.replace(/Air King!/, 'Air King,'), voice: 99, player: false }, 0.3, undefined, true);
  }

  // ============================================================ traffic generation

  private pickEntry(list: TrafficEntry[]): TrafficEntry {
    return this.rng.weighted(list.map((e) => ({ w: e.w, v: e })));
  }

  private makeCallsign(entry: TrafficEntry): { cs: string; tel: Tx; airline: Airline | null } {
    for (let i = 0; i < 50; i++) {
      if (entry.airline) {
        const al = AIRLINES[entry.airline];
        const [a, b] = entry.flightRange ?? [100, 2999];
        const n = this.rng.int(a, b);
        const cs = `${al.code}${n}`;
        if (this.usedCallsigns.has(cs)) continue;
        this.usedCallsigns.add(cs);
        const heavy = '';
        return { cs, tel: { text: `${al.tel} ${n}${heavy}`, say: `${al.tel.toLowerCase()} ${say.flightNumber(n)}` }, airline: al };
      }
      const letters = 'ABCDEFGHJKLMNPRSTUVWXYZ';
      const num = this.rng.int(100, 989);
      const suffix = letters[this.rng.int(0, letters.length - 1)] + letters[this.rng.int(0, letters.length - 1)];
      const cs = `N${num}${suffix}`;
      if (this.usedCallsigns.has(cs)) continue;
      this.usedCallsigns.add(cs);
      return { cs, tel: { text: `November ${num}${suffix}`, say: `november ${say.digits(String(num))} ${say.digits(suffix)}` }, airline: null };
    }
    return { cs: 'N1AK', tel: { text: 'November 1AK', say: 'november one alpha kilo' }, airline: null };
  }

  private heavyTel(f: Flight) {
    if (f.type.wake === 'HEAVY' && !f.tel.text.endsWith('Heavy')) {
      f.tel = { text: f.tel.text + ' Heavy', say: f.tel.say + ' heavy' };
    } else if (f.type.wake === 'SUPER' && !f.tel.text.endsWith('Super')) {
      f.tel = { text: f.tel.text + ' Super', say: f.tel.say + ' super' };
    }
  }

  private squawk(): string {
    for (;;) {
      const s = [this.rng.int(1, 6), this.rng.int(0, 7), this.rng.int(0, 7), this.rng.int(0, 7)].join('');
      if (!['1200', '7500', '7600', '7700'].includes(s)) return s;
    }
  }

  private sidFor(dest: string, end: RunwayEnd | null): SidDef {
    const sids = this.cfg.sids;
    return sids.find((s) => s.dests.includes(dest) && (!end || s.runways.includes(end.id))) ?? sids.find((s) => s.dests.includes(dest)) ?? sids[0];
  }

  fits(st: Stand, t: AircraftType) {
    if (st.occupant) return false;
    if (t.span > st.maxSpan + 2) return false;
    if (st.kind === 'gate' && t.length > st.depth - 4) return false;
    if (st.kind === 'ramp' && t.length > st.depth + 20) return false;
    // wingtip and tail clearance against whatever is parked at the neighbouring stands,
    // and nobody parked across anybody's lead-in line
    const me = standFootprint(st, t.span, t.length);
    const myLead = this.leadIn(st);
    for (const o of this.model.stands) {
      if (o === st || !o.occupant || !o.occSpan) continue;
      if (Math.abs(o.gx - st.gx) > 220 || Math.abs(o.gz - st.gz) > 220) continue;
      const theirs = standFootprint(o, o.occSpan, o.occLen);
      if (footprintGap(me, theirs) < 4.5) return false;
      if (footprintGap([myLead], theirs) < t.span / 2 + 3) return false;
      if (footprintGap(me, [this.leadIn(o)]) < o.occSpan / 2 + 3) return false;
    }
    return true;
  }

  /** The line the nose gear follows from the taxilane onto the stand. */
  private leadIn(st: Stand): Seg {
    const J = this.model.nodes[st.junction], S = this.model.nodes[st.node];
    return { ax: J.x, az: J.z, bx: S.x, bz: S.z };
  }

  occupy(st: Stand, f: Flight) {
    st.occupant = f.cs;
    st.occSpan = f.type.span;
    st.occLen = f.type.length;
  }

  vacate(st: Stand | null) {
    if (!st) return;
    st.occupant = null;
    st.occSpan = 0;
    st.occLen = 0;
  }

  private freeStand(t: AircraftType, ga: boolean, cargo: boolean): Stand | null {
    const all = this.model.stands.filter((s) => this.fits(s, t));
    if (!all.length) return null;
    const pref = all.filter((s) => (ga || cargo ? s.kind === 'ramp' : s.kind === 'gate'));
    const list = pref.length ? pref : all;
    return list[this.rng.int(0, list.length - 1)];
  }

  private typeFrom(entry: TrafficEntry): AircraftType {
    return AIRCRAFT[this.rng.pick(entry.types)] ?? AIRCRAFT.A320;
  }

  /** Time from a 10 nm base-leg start to the threshold for a type (s). */
  timeToThreshold(t: AircraftType): number {
    const key = t.icao;
    const c = this.finalTimeCache.get(key);
    if (c !== undefined) return c;
    // base leg 8 nm at 210 kt + final 11 nm following the speed schedule
    let time = (8 * NM) / (210 * KT);
    for (let d = 11 * NM; d > 0; d -= 50) time += 50 / this.finalSpeed(t, d);
    this.finalTimeCache.set(key, time);
    return time;
  }

  /** Approach speed schedule (m/s) at distance d (m) from the threshold. */
  finalSpeed(t: AircraftType, d: number) {
    const vapp = t.vapp * KT;
    const nm = d / NM;
    if (nm > 9) return Math.max(vapp, 200 * KT);
    if (nm > 6) return Math.max(vapp, (170 + (nm - 6) * 10) * KT);
    if (nm > 4) return Math.max(vapp, (vapp / KT + 12 + (nm - 4) * ((170 - vapp / KT - 12) / 2)) * KT);
    if (nm > 3) return vapp + (nm - 3) * 12 * KT;
    return vapp;
  }

  private buildSchedule() {
    const cfg = this.cfg;
    const shift = this.shiftEnd;
    const lvl = TRAFFIC[this.opts.traffic];
    // a holiday rush comes in waves about a quarter of an hour apart
    const phase = this.rng.range(0, Math.PI * 2);
    const wave = (t: number) => (lvl.waves ? 1 + 0.5 * Math.sin((Math.PI * 2 * t) / 960 + phase) : 1);
    // --- departures: parked aircraft that will call for clearance during the shift
    const depRate = cfg.rate * (1 - cfg.arrivalShare) * lvl.scale;
    const depInt = 3600 / depRate;
    let t = 40 + this.rng.range(0, depInt * 0.5);
    const maxDeps = Math.floor(this.model.stands.length * 0.6);
    let n = 0;
    while (t < shift - 150 && n < maxDeps) {
      const entry = this.pickEntry(this.usable(cfg.departures));
      const type = this.typeFrom(entry);
      const stand = this.freeStand(type, !entry.airline, !!(entry.airline && AIRLINES[entry.airline]?.cargo));
      if (stand) {
        const f = this.makeDeparture(entry, type, stand);
        f.tReady = t;
        n++;
      }
      t += (depInt / wave(t)) * this.rng.range(0.6, 1.4);
    }
    // --- arrivals: threshold times per runway, then spaced for wake turbulence / 3 NM.
    // Callsigns and origins are known from the start, so the strips can be
    // posted well before each flight is handed over.
    const arrRate = cfg.rate * cfg.arrivalShare * lvl.scale;
    const arrInt = 3600 / arrRate;
    let tt = 160 + this.rng.range(0, arrInt * 0.4);
    let k = 0;
    while (tt < shift + 60) {
      const entry = this.pickEntry(this.usable(cfg.arrivals));
      const type = this.typeFrom(entry);
      const end = this.arrEnds[k++ % this.arrEnds.length];
      const callsign = this.makeCallsign(entry);
      const origin = this.rng.pick(entry.dests);
      this.slots.push({ tSpawn: 0, tThr: tt, end, entry, type, side: this.rng.chance(0.5) ? 1 : -1, callsign, origin });
      tt += (arrInt / wave(tt)) * this.rng.range(0.7, 1.3);
    }
    this.sequence(new Map());
    // --- scenery: parked aircraft at some of the remaining gates, leaving room for the arrivals
    const keepFree = this.slots.length + 4;
    const order = this.model.stands.filter((st) => st.kind === 'gate');
    for (let i = order.length - 1; i > 0; i--) {
      const j = this.rng.int(0, i);
      [order[i], order[j]] = [order[j], order[i]];
    }
    for (const st of order) {
      if (st.occupant || !this.rng.chance(0.5)) continue;
      if (this.model.stands.filter((x) => !x.occupant).length <= keepFree) break;
      const entry = this.pickEntry(cfg.departures.filter((e) => e.airline));
      const type = this.typeFrom(entry);
      if (!this.fits(st, type)) continue;
      const f = this.makeDeparture(entry, type, st);
      f.stage = 'static';
      f.tReady = Infinity;
    }
  }

  /** Enforce in-trail spacing at each runway threshold and work out spawn times. */
  sequence(last: Map<RunwayEnd, { t: number; type: AircraftType }>) {
    this.slots.sort((a, b) => a.tThr - b.tThr);
    for (const sl of this.slots) {
      const prev = last.get(sl.end);
      if (prev) {
        const nm = Math.max(3, wakeArrivalNm(prev.type.wake, sl.type.wake)) + 0.6;
        const minGap = (nm * NM) / (sl.type.vapp * KT) + 12;
        if (sl.tThr - prev.t < minGap) sl.tThr = prev.t + minGap;
      }
      last.set(sl.end, { t: sl.tThr, type: sl.type });
      sl.tSpawn = sl.tThr - this.timeToThreshold(sl.type);
    }
    this.slots.sort((a, b) => a.tSpawn - b.tSpawn);
  }

  /** Seconds to fly the final approach from distance d (m) to the threshold. */
  private finalTime(t: AircraftType, d: number) {
    let time = 0;
    for (let x = d; x > 0; x -= 50) time += Math.min(50, x) / this.finalSpeed(t, x);
    return time;
  }

  /** Distance on final from which the threshold is `secs` away. */
  private distForTime(t: AircraftType, secs: number) {
    let time = 0, d = 0;
    while (time < secs && d < 14 * NM) {
      d += 50;
      time += 50 / this.finalSpeed(t, d);
    }
    return d;
  }

  /** Traffic entries this airport can actually park (no GA without a GA ramp). */
  private usable(list: TrafficEntry[]) {
    const ramps = this.model.stands.some((s) => s.kind === 'ramp');
    const out = list.filter((e) => ramps || e.airline);
    return out.length ? out : list;
  }

  private makeDeparture(entry: TrafficEntry, type: AircraftType, stand: Stand): Flight {
    const { cs, tel, airline } = this.makeCallsign(entry);
    const dest = this.rng.pick(entry.dests);
    const f = new Flight(cs, tel, type, airline, true, dest, this.rng.int(0, VOICES - 1));
    f.jitter = this.rng.next();
    this.heavyTel(f);
    f.stand = stand;
    this.occupy(stand, f);
    f.squawk = this.squawk();
    if (stand.kind === 'ramp') {
      // ramp: parked facing out, ready to taxi straight off
      const back = Math.min(stand.depth - 6, type.length - type.noseGear + 3);
      f.placeNose(stand.gx + stand.nx * back, stand.gz + stand.nz * back, vecHdg(stand.nx, stand.nz));
    } else {
      // gate: nose gear a few metres off the facade, facing the terminal
      const noseGap = 3.5 + type.noseGear;
      f.placeNose(stand.gx + stand.nx * noseGap, stand.gz + stand.nz * noseGap, vecHdg(-stand.nx, -stand.nz));
    }
    f.stage = 'parked';
    f.freq = 'OFF';
    f.lights.nav = true;
    f.rwyEnd = this.chooseDepEnd(f);
    f.sid = this.sidFor(dest, f.rwyEnd);
    this.flights.push(f);
    return f;
  }

  private chooseDepEnd(f: Flight): RunwayEnd {
    if (this.depEnds.length === 1 || !f.stand) return this.depEnds[0];
    // nearest departure runway by straight-line distance from the gate
    let best = this.depEnds[0], bd = Infinity;
    for (const e of this.depEnds) {
      const d = dist(e.x, e.z, f.stand.gx, f.stand.gz) + dist(e.rwy.cx, e.rwy.cz, f.stand.gx, f.stand.gz) * 0.5;
      if (d < bd) {
        bd = d;
        best = e;
      }
    }
    return best;
  }

  /** Start-of-shift traffic so the position is live when you plug in. */
  private seedScenario() {
    const diff = this.cfg.difficulty;
    const extraLoad = TRAFFIC[this.opts.traffic].extra;
    // an arrival already established on final
    const last = new Map<RunwayEnd, { t: number; type: AircraftType }>();
    const first = this.slots.shift();
    if (first) {
      first.tThr = this.finalTime(first.type, 7.2 * NM);
      this.spawnArrival(first, 7.2 * NM);
      last.set(first.end, { t: first.tThr, type: first.type });
      // busier fields and busier days: more of the sequence is already close in
      const behind = clamp((diff === 'easy' ? 0 : 1) + extraLoad, 0, 3);
      this.slots.sort((a, b) => a.tThr - b.tThr);
      for (let i = 0; i < behind && i < this.slots.length; i++) this.slots[i].tThr = first.tThr + 20 * (i + 1);
      this.sequence(last);
    }
    // extra departures already in the flow (the shift's schedule stays intact)
    const extra = () => {
      const entry = this.pickEntry(this.usable(this.cfg.departures).filter((e) => e.airline));
      const type = this.typeFrom(entry);
      const st = this.freeStand(type, false, false);
      if (!st) return null;
      const f = this.makeDeparture(entry, type, st);
      f.tReady = Infinity;
      return f;
    };
    // one at the runway, one ready to taxi, one ready to push, then early callers
    const starts: ((f: Flight) => void)[] = [
      (f) => this.placeAtDepartureHold(f),
      (f) => this.placeAfterPush(f),
      (f) => {
        f.clr.ifr = true;
        f.stage = 'cleared';
        f.tTimer = 12;
        f.freq = 'CD';
      },
      (f) => (f.tReady = 25),
      (f) => (f.tReady = 55),
    ];
    const nDep = clamp((diff === 'easy' ? 1 : diff === 'medium' ? 2 : 3) + extraLoad, 1, starts.length);
    for (let i = 0; i < nDep; i++) {
      const f = extra();
      if (!f) break;
      starts[i](f);
    }
  }

  /** Arrivals approach control has told us about, soonest first (not yet on frequency). */
  upcoming(window = 900): ArrivalSlot[] {
    return this.slots.filter((s) => s.tThr - this.time <= window && s.tThr - 10 <= this.shiftEnd + 120).sort((a, b) => a.tThr - b.tThr);
  }

  /** Every arrival this shift: on frequency now, or still to come. */
  expectedArrivals() {
    const now = this.flights.filter((f) => !f.isDep && (f.stage === 'inbound' || f.stage === 'final' || f.stage === 'goAround')).length;
    return now + this.slots.filter((s) => s.tThr <= this.shiftEnd).length;
  }

  private placeAtDepartureHold(f: Flight) {
    const end = f.rwyEnd!;
    const entries = this.model.departureEntries(end);
    if (!entries.length || !f.stand) return;
    const hold = this.model.nodes[entries[0].hold];
    // approach edge from outside the zone
    let ox = hold.x, oz = hold.z;
    for (const eid of hold.edges) {
      const e = this.model.edges[eid];
      if (e.zones.includes(end.rwy)) continue;
      const o = this.model.nodes[this.model.edgeOther(e, hold.id)];
      ox = o.x;
      oz = o.z;
      break;
    }
    const L = Math.hypot(hold.x - ox, hold.z - oz) || 1;
    const dx = (hold.x - ox) / L, dz = (hold.z - oz) / L;
    this.vacate(f.stand);
    f.stand = null;
    f.placeNose(hold.x - dx * 3, hold.z - dz * 3, vecHdg(dx, dz));
    f.clr.ifr = f.clr.push = f.clr.taxi = true;
    f.engines = true;
    f.lights.beacon = true;
    f.freq = 'TWR';
    f.path = new Path([hold.x - dx * 3, hold.z - dz * 3, hold.x, hold.z]);
    f.ps = 0;
    f.stopS = f.path.length;
    f.route = { edges: [], nodes: [hold.id], len: 0, names: [], crossings: [] };
    this.setStage(f, 'reqDeparture');
    this.call(f, 'departure', 'TWR', `Ready ${end.id}`, say.tx(this.station('TWR'), f.tel, { text: `holding short runway ${end.id}, ready for departure`, say: `holding short runway ${say.runway(end.id)}, ready for departure` }), 2.5);
  }

  private placeAfterPush(f: Flight) {
    const st = f.stand;
    if (!st) return;
    const plan = this.planTaxiOut(f, this.model.nodes[st.junction].id, undefined);
    if (!plan) return;
    const J = this.model.nodes[st.junction];
    const first = this.model.nodes[plan.nodes[1] ?? plan.nodes[0]];
    const L = Math.hypot(first.x - J.x, first.z - J.z) || 1;
    const ux = (first.x - J.x) / L, uz = (first.z - J.z) / L;
    this.vacate(st);
    f.placeNose(J.x - ux * 4, J.z - uz * 4, vecHdg(ux, uz));
    f.clr.ifr = f.clr.push = true;
    f.engines = true;
    f.lights.beacon = true;
    f.freq = 'GND';
    this.setStage(f, 'reqTaxi');
    this.call(f, 'taxi', 'GND', 'Ready to taxi', say.tx(this.station('GND'), f.tel, 'ready to taxi'), 6);
  }

  private spawnArrival(slot: ArrivalSlot, startDist?: number) {
    const cs = slot.callsign ?? this.makeCallsign(slot.entry);
    const origin = slot.origin ?? this.rng.pick(slot.entry.dests);
    const f = new Flight(cs.cs, cs.tel, slot.type, cs.airline, false, origin, this.rng.int(0, VOICES - 1));
    f.jitter = this.rng.next();
    if (slot.vip) f.vip = true;
    else this.heavyTel(f);
    if (slot.emergency) f.emergency = true;
    const end = slot.end;
    f.rwyEnd = end;
    f.tThreshold = slot.tThr;
    f.squawk = this.squawk();
    f.engines = true;
    f.lights = { nav: true, beacon: true, strobe: true, landing: true, taxi: false, logo: true };
    f.onGround = false;
    f.gearDown = false;
    const [ux, uz] = [end.ux, end.uz];
    if (startDist !== undefined) {
      // established on final
      f.x = end.thrX - ux * startDist;
      f.z = end.thrZ - uz * startDist;
      f.hdg = end.hdg;
      f.alt = this.glideAlt(startDist);
      f.spd = this.finalSpeed(f.type, startDist);
      f.navMode = 'loc';
      f.gearDown = startDist < 6 * NM;
    } else {
      // start of a base leg: 8 nm abeam the 11 nm point
      const side = slot.side;
      const px = end.thrX - ux * 11 * NM, pz = end.thrZ - uz * 11 * NM;
      const nx = -uz * side, nz = ux * side;
      f.x = px + nx * 8 * NM;
      f.z = pz + nz * 8 * NM;
      f.hdg = vecHdg(-nx, -nz);
      f.alt = 3000 * FT;
      f.spd = 210 * KT;
      f.navMode = 'hdg';
    }
    f.tgtHdg = f.hdg;
    f.tgtAlt = f.alt;
    f.tgtSpd = f.spd;
    f.freq = 'APP';
    this.setStage(f, 'inbound');
    // gate for later (a VIP's ramp is already held)
    const ga = !slot.entry.airline;
    const cargo = !!(slot.entry.airline && AIRLINES[slot.entry.airline]?.cargo);
    const st = slot.stand ?? this.freeStand(f.type, ga, cargo);
    if (st) {
      f.stand = st;
      this.occupy(st, f);
    }
    this.flights.push(f);
    return f;
  }

  glideAlt(d: number) {
    return Math.max(0, (d + 300) * Math.tan(3 * DEG));
  }

  // ============================================================ requests

  private request(f: Flight, kind: Request['kind'], pos: Pos, label: string) {
    f.req = { kind, pos, t0: this.time, label, nag: 0, lastNag: this.time, heard: true };
  }

  /** Close the request; returns the response time. */
  private resolve(f: Flight, auto: boolean) {
    const r = f.req;
    if (!r) return;
    f.req = null;
    if (!r.heard) {
      // answered before the pilot even asked: the call never happens
      const i = this.radioQ.indexOf(r.call as (typeof this.radioQ)[number]);
      if (i >= 0) this.radioQ.splice(i, 1);
      return;
    }
    const wait = this.time - r.t0;
    if (!auto && this.isPlayer(r.pos)) {
      this.score.responses.push(wait);
      const grace = GRACE[this.cfg.difficulty];
      if (wait > grace) {
        const pen = Math.round((wait - grace) * 0.6);
        if (pen > 0) this.addScore(-pen, `Delay ${f.cs} ${Math.round(wait)}s`, f);
      }
    }
  }

  setStage(f: Flight, s: Stage) {
    f.stage = s;
    f.tStage = this.time;
  }

  /** Requests currently waiting on the player, oldest first. */
  requests(): Flight[] {
    return this.flights.filter((f) => f.req && f.req.heard && this.isPlayer(f.req.pos)).sort((a, b) => a.req!.t0 - b.req!.t0);
  }

  // ============================================================ update

  update(dt: number) {
    if (dt <= 0) return;
    // sub-step for stable kinematics
    const steps = Math.ceil(dt / 0.1);
    const h = dt / steps;
    for (let i = 0; i < steps; i++) this.step(h);
  }

  private step(dt: number) {
    this.time += dt;
    this.weather.update(this.time, dt);
    const turned = this.weather.changed();
    if (turned) {
      this.atis = String.fromCharCode(((this.atis.charCodeAt(0) - 65 + 1) % 26) + 65);
      this.emit({ type: 'alert', level: 'info', text: `Weather: ${this.weather.words()}. ATIS ${this.atis} is current.`, flight: null });
    }
    // spawns
    while (this.slots.length && this.slots[0].tSpawn <= this.time) {
      const s = this.slots.shift()!;
      if (s.tThr - 10 > this.shiftEnd + 120) continue;
      const left = s.tThr - this.time;
      // late (seeded or re-sequenced): join the approach established on final,
      // as far out as its slot needs so nobody is stacked on top of another
      if (left < this.timeToThreshold(s.type) - 20) this.spawnArrival(s, clamp(this.distForTime(s.type, left), 4 * NM, 14 * NM));
      else this.spawnArrival(s);
    }
    // radio
    for (let i = 0; i < this.radioQ.length; i++) {
      const q = this.radioQ[i];
      if (q.at <= this.time) {
        this.radioQ.splice(i--, 1);
        this.emit(q.ev);
        q.then?.();
      }
    }
    for (const f of this.flights) this.stepFlight(f, dt);
    this.wildlife.step(dt);
    this.vip?.step();
    this.checkRunways();
    this.checkAirborne();
    this.checkDeadlocks();
    this.automation();
    this.nags();
    this.flights = this.flights.filter((f) => {
      if (f.stage !== 'gone') return true;
      this.wildlife.onGone(f);
      if (this.selected === f) this.selected = null;
      this.routeCache.delete(f);
      return false;
    });
  }

  get over() {
    return this.time >= this.shiftEnd;
  }

  /** Braking on a wet runway: landings roll further and exit later. */
  grip() {
    return 1 - 0.24 * this.weather.state.wet;
  }

  // ============================================================ flight logic

  private stepFlight(f: Flight, dt: number) {
    switch (f.stage) {
      case 'static':
        return;
      case 'parked':
        if (this.time >= f.tReady && this.time < this.shiftEnd - 60) {
          f.freq = 'CD';
          this.setStage(f, 'reqClearance');
          const gate = f.stand?.kind === 'gate' ? { text: `gate ${f.stand.ref}`, say: `gate ${this.gateSay(f.stand.ref)}` } : { text: 'on the ramp', say: 'on the ramp' };
          this.call(f, 'clearance', 'CD', `IFR to ${f.other}`, say.tx(this.station('CD'), f.tel, { text: `IFR to ${this.destName(f.other)}, ${gate.text}, with information ${this.atis}`, say: `I F R to ${this.destName(f.other)}, ${gate.say}, with information ${say.phonetic(this.atis)}` }), 0.5);
        }
        return;
      case 'cleared':
        if (this.time >= f.tTimer) {
          f.freq = 'GND';
          const isGa = f.stand?.kind === 'ramp' || f.type.wake === 'SMALL';
          if (isGa) {
            f.engines = true;
            f.lights.beacon = true;
            this.setStage(f, 'reqTaxi');
            this.call(f, 'taxi', 'GND', 'Ready to taxi', say.tx(this.station('GND'), f.tel, f.stand ? `at the ramp, ready to taxi` : 'ready to taxi'));
          } else {
            this.setStage(f, 'reqPush');
            this.call(f, 'push', 'GND', `Push ${f.stand?.ref ?? ''}`, say.tx(this.station('GND'), f.tel, { text: `gate ${f.stand?.ref}, ready to push`, say: `gate ${this.gateSay(f.stand?.ref ?? '')}, ready to push` }));
          }
        }
        return;
      case 'pushing':
        this.pushStep(f, dt);
        return;
      case 'startup':
        if (this.time >= f.tTimer) {
          this.setStage(f, 'reqTaxi');
          this.call(f, 'taxi', 'GND', 'Ready to taxi', say.tx(this.station('GND'), f.tel, 'ready to taxi'));
        }
        return;
      case 'taxiOut':
      case 'taxiIn':
      case 'crossing':
        this.taxiStep(f, dt);
        return;
      case 'lineup':
        this.lineupStep(f, dt);
        return;
      case 'takeoff':
        this.takeoffStep(f, dt);
        return;
      case 'climb':
        this.climbStep(f, dt);
        return;
      case 'inbound':
      case 'final':
        this.approachStep(f, dt);
        return;
      case 'rollout':
        this.rolloutStep(f, dt);
        return;
      case 'goAround':
        this.goAroundStep(f, dt);
        return;
      case 'arrived':
        if (this.time - f.tStage > 25) {
          f.engines = false;
          f.lights.beacon = false;
          f.lights.taxi = false;
          f.lights.logo = false;
          // without a stand it is towed off to remote parking
          f.stage = f.stand ? 'static' : 'gone';
        }
        return;
      default:
        return;
    }
  }

  private gateSay(ref: string) {
    return ref.replace(/([A-Za-z]*)(\d+)([A-Za-z]*)/, (_m, a: string, b: string, c: string) => `${a ? say.digits(a) + ' ' : ''}${b}${c ? ' ' + say.digits(c) : ''}`);
  }

  // ---------------------------------------------------------------- ground

  private pushStep(f: Flight, dt: number) {
    if (!f.path) return;
    if (this.time < f.tTimer) return;
    const remain = f.path.length - f.ps;
    // tug: gentle ramp up/down, pause if something is behind us
    const tail = f.type.length - f.type.noseGear - f.type.wheelbase;
    const gap = this.trafficGap(f, f.path, f.ps, tail, f.type.span * 0.4 + 2);
    let v = Math.min(1.35, Math.sqrt(2 * 0.35 * Math.max(0, remain)), (this.time - f.tTimer) * 0.4);
    if (gap < 20) v = Math.min(v, Math.max(0, (gap - 6) * 0.2));
    f.spd = -v;
    f.followMainBackward(v * dt);
    if (remain < 0.05) {
      f.spd = 0;
      f.path = null;
      this.setStage(f, 'startup');
      f.tTimer = this.time + 14 + this.rng.range(0, 12);
      f.engines = true;
    }
  }

  /** Distance ahead (along path, from the nose) to the first aircraft body in our way. */
  private trafficGap(f: Flight, path: Path, ps: number, ahead: number, halfWidth: number): number {
    if (this.time < f.ghostUntil) return Infinity;
    const look = Math.min(path.length - ps, 25 + (f.spd * f.spd) / 2.4 + 30);
    if (look <= 0) return Infinity;
    let best = Infinity;
    let blocker: Flight | null = null;
    const b = this.tmpA;
    const p0 = path.at(ps);
    for (const g of this.flights) {
      if (g === f || !g.onGround || g.stage === 'gone') continue;
      if (this.time < g.ghostUntil && g.blockedBy === f) continue;
      const near = Math.hypot(g.x - p0.x, g.z - p0.z);
      if (near > look + ahead + g.type.length + 10) continue;
      g.body(b);
      for (let s = 3; s <= look; s += 4) {
        const q = path.at(ps + s);
        // the point of our aircraft that leads (nose tip or tail in a push)
        const lx = q.x + q.dx * ahead * (f.spd < 0 ? -1 : 1) * 0;
        const lz = q.z + q.dz * ahead * 0;
        const d = pointSegment(lx, lz, b.ax, b.az, b.bx, b.bz).d;
        if (d < halfWidth) {
          const gap = s - ahead;
          if (gap < best) {
            best = gap;
            blocker = g;
          }
          break;
        }
      }
    }
    if (blocker && best < 40) {
      if (f.blockedBy !== blocker) {
        f.blockedBy = blocker;
        f.blockedSince = this.time;
      }
    } else f.blockedBy = null;
    return best;
  }

  private taxiStep(f: Flight, dt: number) {
    if (!f.path) return;
    if (this.time < f.tTimer) return;
    const p = f.path;
    // next mandatory stop: un-cleared hold line, or end of path
    let stop = p.length;
    for (const h of f.holds) {
      if (!f.clr.cross.has(h.rwy) && h.s - 2 > f.ps - 1) {
        stop = Math.min(stop, h.s - 2.5);
        break;
      }
    }
    if (f.stage === 'crossing' && f.clearS > 0) stop = Math.min(stop, f.clearS);
    f.stopS = stop;
    const remain = stop - f.ps;
    let v = Math.min(f.vMax, p.vlimAt(f.ps));
    const turn = p.nextTurn(f.ps, 70, 0.4);
    if (turn) {
      const vt = turn.ang > 1.3 ? 4.2 : turn.ang > 0.8 ? 5.5 : 7.5;
      v = Math.min(v, Math.sqrt(vt * vt + 2 * 0.8 * Math.max(0, turn.d - 4)));
    }
    v = Math.min(v, Math.sqrt(2 * 0.9 * Math.max(0, remain - 0.2)));
    const gap = this.trafficGap(f, p, f.ps, f.type.noseGear, f.type.span * 0.38 + 2.5);
    if (gap < Infinity) v = Math.min(v, Math.sqrt(2 * 1.2 * Math.max(0, gap - 10)));
    if (f.atcHold) v = 0;
    const a = v > f.spd ? 0.65 : 2.2;
    f.spd += clamp(v - f.spd, -a * dt, a * dt);
    if (f.spd < 0.02 && v <= 0.01) f.spd = 0;
    f.followNose(Math.min(f.spd * dt, Math.max(0, stop - f.ps)));
    f.lights.taxi = f.spd > 0.5 || f.stage !== 'taxiIn';
    if (f.ps >= stop - 0.25 && f.spd < 0.3) this.reachedStop(f);
  }

  private reachedStop(f: Flight) {
    const p = f.path!;
    // hold line?
    const h = f.holds.find((hh) => !f.clr.cross.has(hh.rwy) && Math.abs(hh.s - 2.5 - f.ps) < 3);
    if (h && f.stage !== 'crossing') {
      if (f.stage === 'holdCross') return;
      const rwy = this.model.runways.find((r) => r.ref === h.rwy)!;
      const node = this.model.nodes[h.node];
      const twy = node.hold?.twy || '';
      const active = this.rwyActive(rwy);
      const pos: Pos = active ? 'TWR' : 'GND';
      f.holdingFor = h.rwy;
      const prevStage = f.stage;
      this.setStage(f, 'holdCross');
      f.tTimer = prevStage === 'taxiIn' ? 1 : 0; // remember direction
      (f as unknown as { resume: Stage }).resume = prevStage as Stage;
      const rid = this.nearEndId(rwy, f.nx, f.nz);
      // an active runway belongs to the tower: the pilot switches over at the hold line
      f.freq = pos;
      this.call(f, 'cross', pos, `Cross ${rid}`, say.tx(this.station(pos), f.tel, { text: `holding short runway ${rid}${twy ? ` at ${twy}` : ''}`, say: `holding short runway ${say.runway(rid)}${twy ? ` at ${say.taxiways([twy])}` : ''}` }));
      return;
    }
    if (f.ps < p.length - 0.6 && f.stage !== 'crossing') return;
    // end of path
    if (f.stage === 'taxiOut') {
      f.spd = 0;
      f.freq = 'TWR';
      this.setStage(f, 'reqDeparture');
      this.call(f, 'departure', 'TWR', `Ready ${f.rwyEnd!.id}`, say.tx(this.station('TWR'), f.tel, { text: `holding short runway ${f.rwyEnd!.id}, ready for departure`, say: `holding short runway ${say.runway(f.rwyEnd!.id)}, ready for departure` }));
    } else if (f.stage === 'taxiIn') {
      f.spd = 0;
      this.setStage(f, 'arrived');
      f.freq = 'OFF';
      f.lights.taxi = false;
      this.score.arrivals++;
      if (this.isPlayer('GND')) this.addScore(60, `${f.cs} on the gate`, f);
    } else if (f.stage === 'crossing') {
      f.spd = 0;
      f.holdingFor = null;
      f.freq = 'GND';
      this.setStage(f, 'reqTaxiIn');
      const where = this.whereTx(f);
      this.call(f, 'taxiIn', 'GND', `Taxi to ${f.stand?.ref ?? 'ramp'}`, say.tx(this.station('GND'), f.tel, { text: `clear of the runway, taxi to ${where.text}`, say: `clear of the runway, taxi to ${where.say}` }));
    }
  }

  /** Runway designator for the first hold-short on a route. */
  private crossId(r: Route) {
    const c = r.crossings[0];
    const h = this.model.nodes[c.hold];
    return this.nearEndId(c.rwy, h.x, h.z);
  }

  /** "gate C82" / "the ramp", for subtitles and speech. */
  private whereTx(f: Flight): Tx {
    if (f.stand?.kind === 'gate') return { text: `gate ${f.stand.ref}`, say: `gate ${this.gateSay(f.stand.ref)}` };
    return { text: 'the ramp', say: 'the ramp' };
  }

  /** Designator of the runway end nearest to a point (for "hold short of runway 29"). */
  private nearEndId(r: Runway, x: number, z: number) {
    // active ends first
    for (const e of [...this.arrEnds, ...this.depEnds]) if (e.rwy === r) return e.id;
    return dist(x, z, r.a.x, r.a.z) < dist(x, z, r.b.x, r.b.z) ? r.a.id : r.b.id;
  }

  /** Build a ground path along a route, with per-edge speed limits and hold marks. */
  routeToPath(r: Route, startX?: number, startZ?: number, vMaxKt = 18): { path: Path; holds: { s: number; rwy: string; node: number }[] } {
    const m = this.model;
    const path = new Path();
    if (startX !== undefined && startZ !== undefined) path.push(startX, startZ, 5 * KT);
    const holds: { s: number; rwy: string; node: number }[] = [];
    const crossAt = new Map(r.crossings.map((c) => [c.hold, c.rwy]));
    for (let i = 0; i < r.nodes.length; i++) {
      const n = m.nodes[r.nodes[i]];
      const e = i < r.edges.length ? m.edges[r.edges[i]] : null;
      const lim = !e ? 5 * KT : e.kind === 'stand' ? 5 * KT : e.kind === 'taxilane' ? 11 * KT : e.kind === 'runway' ? 30 * KT : vMaxKt * KT;
      path.push(n.x, n.z, lim);
      const rw = crossAt.get(n.id);
      if (rw) holds.push({ s: path.length, rwy: rw.ref, node: n.id });
    }
    return { path, holds };
  }

  /** Taxi route from a node to the departure runway's full-length entry. */
  private planTaxiOut(f: Flight, from: number, hdg: number | undefined): Route | null {
    const end = f.rwyEnd!;
    const entries = this.model.departureEntries(end);
    if (!entries.length) return null;
    const targets = new Set(entries.slice(0, 4).map((e) => e.hold));
    return this.model.route({ from, goal: (n) => targets.has(n.id), tx: end.x, tz: end.z, hdg, penalty: this.reservationPenalty(f) });
  }

  /** Discourage routes that meet other taxiing traffic head-on. */
  private reservationPenalty(self: Flight) {
    const rev = new Map<number, number>();
    for (const g of this.flights) {
      if (g === self || !g.route || !g.onGround) continue;
      if (!['taxiOut', 'taxiIn', 'crossing', 'holdCross', 'reqTaxi', 'reqTaxiIn'].includes(g.stage)) continue;
      const r = g.route;
      for (let i = 0; i < r.edges.length; i++) {
        const e = this.model.edges[r.edges[i]];
        const fwd = e.a === r.nodes[i];
        rev.set(r.edges[i] * 2 + (fwd ? 0 : 1), 1);
      }
    }
    return (edge: number, forward: boolean) => (rev.has(edge * 2 + (forward ? 1 : 0)) ? 350 : 0);
  }

  private lineupStep(f: Flight, dt: number) {
    if (!f.path || this.time < f.tTimer) return;
    const remain = f.path.length - f.ps;
    let v = Math.min((f.clr.takeoff ? 13 : 10) * KT, Math.sqrt(2 * 0.7 * Math.max(0, remain)) + (f.clr.takeoff ? 3 : 0));
    const turn = f.path.nextTurn(f.ps, 40, 0.4);
    if (turn) v = Math.min(v, Math.sqrt(4.5 * 4.5 + 1.2 * Math.max(0, turn.d - 3)));
    const gap = this.trafficGap(f, f.path, f.ps, f.type.noseGear, f.type.span * 0.38 + 2.5);
    if (gap < Infinity) v = Math.min(v, Math.sqrt(2 * 1.2 * Math.max(0, gap - 10)));
    f.spd += clamp(v - f.spd, -2 * dt, 0.7 * dt);
    f.followNose(f.spd * dt);
    f.lights.strobe = true;
    f.lights.landing = f.clr.takeoff;
    if (remain < 0.4) {
      f.spd = 0;
      if (f.clr.takeoff) this.beginTakeoff(f);
      else this.setStage(f, 'luaw');
    }
  }

  private beginTakeoff(f: Flight) {
    const end = f.rwyEnd!;
    const r = end.rwy;
    const p = new Path();
    p.push(f.nx, f.nz);
    const along = r.along(end, f.nx, f.nz);
    const far = r.length - along + 4000;
    p.push(f.nx + end.ux * 60, f.nz + end.uz * 60);
    p.push(end.x + end.ux * (along + far), end.z + end.uz * (along + far));
    f.path = p;
    f.ps = 0;
    f.lights.landing = true;
    f.lights.strobe = true;
    f.lights.taxi = false;
    this.setStage(f, 'takeoff');
    f.tTimer = this.time + 2.5; // spool up
    f.tTakeoff = this.time;
    this.lastDeparture.set(r, { wake: f.type.wake, t: this.time, cs: f.cs });
    f.holdingFor = null;
  }

  private takeoffStep(f: Flight, dt: number) {
    if (!f.path) return;
    const t = f.type;
    if (f.abort) {
      f.spd = Math.max(0, f.spd - 3.2 * dt);
      f.followNose(f.spd * dt);
      if (f.spd <= 0.1) {
        f.abort = false;
        this.afterAbort(f);
      }
      return;
    }
    if (this.time < f.tTimer) return;
    const accel = this.rollAccel(t, f.spd);
    f.spd += accel * dt;
    f.followNose(f.spd * dt);
    const vr = t.vr * KT;
    if (f.spd > vr) f.pitch = Math.min(0.16, f.pitch + 0.06 * dt);
    if (f.spd > vr * LIFTOFF) {
      f.onGround = false;
      f.navMode = 'hdg';
      f.tgtHdg = f.rwyEnd!.hdg;
      f.tgtSpd = Math.min(250, t.vr + 60) * KT;
      f.tgtAlt = (f.sid?.climbFt ?? 3000) * FT;
      f.vs = 2;
      this.setStage(f, 'climb');
    }
  }

  private afterAbort(f: Flight) {
    // vacate at the next exit ahead and taxi back for another go
    const end = f.rwyEnd!;
    const along = end.rwy.along(end, f.nx, f.nz);
    const ex = end.exits.find((e) => e.dist > along + 30) ?? end.exits[end.exits.length - 1];
    if (!ex) return;
    const n = this.model.nodes[ex.node];
    const route = this.model.route({ from: ex.node, firstEdge: ex.edge, goal: (nd) => !!nd.hold && nd.hold.rwy === end.rwy, tx: n.x, tz: n.z });
    const p = new Path();
    p.push(f.nx, f.nz, 15 * KT);
    p.push(n.x, n.z, 12 * KT);
    if (route) {
      const rp = this.routeToPath(route);
      p.append(rp.path);
    }
    f.path = p;
    f.ps = 0;
    f.holds = [];
    f.clr.takeoff = f.clr.luaw = f.clr.taxi = false;
    f.route = null;
    this.setStage(f, 'taxiOut');
    // when it stops it calls for taxi again
    f.rwyEnd = end;
    (f as unknown as { rtoReturn?: boolean }).rtoReturn = true;
  }

  private climbStep(f: Flight, dt: number) {
    const end = f.rwyEnd!;
    const sid = f.sid;
    const agl = f.alt / FT;
    if (sid && agl > sid.turnAltFt && Math.abs(wrapPi(f.tgtHdg - end.hdg)) < 0.01) f.tgtHdg = this.trueHdg(sid.turnHdg);
    if (agl > 400) f.gearDown = false;
    if (agl > 1000 && f.tgtSpd < 230 * KT) f.tgtSpd = 230 * KT;
    f.flyStep(dt);
    f.lights.landing = agl < 10000;
    const d = Math.hypot(f.x, f.z);
    if (!f.handedOff && agl > 350 && !f.req) {
      this.request(f, 'handoff', 'TWR', `Airborne → ${this.cfg.freqs.dep}`);
    }
    if (!f.handedOff && d > 4.5 * NM) {
      // departure control calls looking for their aircraft
      f.handedOff = true;
      f.req = null;
      f.freq = 'DEP';
      if (this.isPlayer('TWR')) {
        this.incident('Late hand-off', `${f.cs} wasn't switched to departure`, 120, `late-${f.id}`, f);
      }
    }
    if (f.handedOff && this.time - f.tStage > 30) f.tgtAlt = Math.max(f.tgtAlt, 7000 * FT);
    if (d > 22 * NM) f.stage = 'gone';
  }

  // ---------------------------------------------------------------- airborne arrivals

  private approachStep(f: Flight, dt: number) {
    const end = f.rwyEnd!;
    // along-course distance to the threshold and cross-track error
    const rx = f.x - end.thrX, rz = f.z - end.thrZ;
    const along = -(rx * end.ux + rz * end.uz); // positive before the threshold
    const xt = rx * -end.uz + rz * end.ux;
    f.distThr = along;
    if (f.navMode === 'hdg') {
      // base leg: turn final with a lead so we roll out on the centreline
      const lead = (f.spd * f.spd) / (9.81 * Math.tan(25 * DEG)) * 1.05;
      if (Math.abs(xt) < lead + 300) f.navMode = 'loc';
      f.tgtAlt = 3000 * FT;
      f.tgtSpd = 210 * KT;
    }
    if (f.navMode === 'loc') {
      const corr = clamp(-xt * 0.0022, -0.6, 0.6);
      f.tgtHdg = (end.hdg + corr + Math.PI * 2) % (Math.PI * 2);
      const gsAlt = this.glideAlt(Math.max(0, along));
      f.tgtAlt = Math.min(3000 * FT, gsAlt);
      f.tgtSpd = this.finalSpeed(f.type, Math.max(0, along));
      // keep spacing behind the preceding arrival
      const lead = this.precedingArrival(f);
      if (lead) {
        const need = Math.max(3, wakeArrivalNm(lead.type.wake, f.type.wake)) * NM;
        const gap = along - lead.distThr;
        if (gap < need + 0.4 * NM) f.tgtSpd = Math.min(f.tgtSpd, Math.max(f.type.vapp * KT, lead.spd - 8 * KT));
      }
    }
    if (along < 6 * NM) f.gearDown = true;
    f.flyStep(dt);
    // on the glidepath, lock altitude so the descent is stable
    if (f.navMode === 'loc' && along < 9 * NM && f.alt > this.glideAlt(along) - 40) {
      const g = this.glideAlt(Math.max(-400, along));
      f.alt += (g - f.alt) * Math.min(1, dt * 0.8);
      f.vs = -f.spd * Math.tan(3 * DEG);
      f.pitch = 0.04 + (f.spd < 80 ? 0.03 : 0);
    }
    if (f.stage === 'inbound' && along < (8 + f.jitter * 2.5) * NM && Math.abs(xt) < 0.6 * NM) {
      f.freq = 'TWR';
      this.setStage(f, 'final');
      const nm = Math.max(2, Math.round(along / NM));
      this.call(f, 'landing', 'TWR', `${end.id} final`, say.tx(this.station('TWR'), f.tel, { text: `${nm} mile final runway ${end.id}`, say: `${say.digits(nm)} mile final runway ${say.runway(end.id)}` }), 0.4);
    }
    if (f.stage !== 'final') return;
    // pilot reminders without a landing clearance
    if (!f.clr.land && along < 2.3 * NM && f.req && f.req.nag === 0) {
      f.req.nag = 1;
      this.pilotSay(f, say.tx(f.tel, { text: `short final ${end.id}, request landing clearance`, say: `short final ${say.runway(end.id)}, request landing clearance` }), 0.2);
    }
    // decision point
    if (along < 0.45 * NM && !(f as unknown as { decided?: boolean }).decided) {
      (f as unknown as { decided?: boolean }).decided = true;
      if (!f.clr.land) {
        this.goAround(f, 'no landing clearance', true);
        return;
      }
      const c = this.runwayConflict(f, along / Math.max(30, f.spd));
      if (c) {
        this.goAround(f, `${c.cs} on the runway`, true);
        return;
      }
    }
    // flare and touchdown
    if (along < 0) {
      f.pitch = 0.07;
      if (f.alt <= 0.4 || along < -650) this.touchdown(f);
    }
  }

  private precedingArrival(f: Flight): Flight | null {
    let best: Flight | null = null;
    for (const g of this.flights) {
      if (g === f || g.rwyEnd !== f.rwyEnd || (g.stage !== 'final' && g.stage !== 'inbound') || g.navMode !== 'loc') continue;
      if (g.distThr < f.distThr && (!best || g.distThr > best.distThr)) best = g;
    }
    return best;
  }

  private goAround(f: Flight, why: string, pilotInitiated: boolean) {
    this.setStage(f, 'goAround');
    f.navMode = 'hdg';
    f.tgtHdg = f.rwyEnd!.hdg;
    f.tgtAlt = 2000 * FT;
    f.tgtSpd = Math.max(f.type.vapp + 25, 160) * KT;
    f.vs = 3;
    f.clr.land = false;
    f.goArounds++;
    this.score.goArounds++;
    f.req = null;
    if (pilotInitiated) {
      this.pilotSay(f, say.tx(f.tel, 'going around'), 0.1);
      if (why === 'no landing clearance') {
        if (this.isPlayer('TWR')) this.incident('Go-around', `${f.cs} went around: no landing clearance`, 200, `ga-${f.id}-${f.goArounds}`, f);
      } else if (this.isPlayer('TWR')) {
        this.incident('Loss of separation', `${f.cs} went around: ${why}`, 400, `ga-${f.id}-${f.goArounds}`, f);
      } else this.alert('warn', `${f.cs} went around: ${why}`, f);
    }
    this.request(f, 'handoff', 'TWR', 'Go-around → departure');
    if (f.vip && this.vip) {
      this.vip.noteIncident();
      if (this.isPlayer('TWR')) this.incident('VIP go-around', `${f.cs} had to go around`, 300, `vipga-${f.goArounds}`, f);
    }
  }

  private goAroundStep(f: Flight, dt: number) {
    f.flyStep(dt);
    if (f.alt > 120) f.gearDown = false;
    if (f.handedOff && this.time - f.tStage > 50) {
      f.stage = 'gone';
      // approach re-sequences it for another try
      const slotType = f.type;
      const entry: TrafficEntry = { w: 1, airline: f.airline?.code, types: [slotType.icao], dests: [f.other] };
      const t = this.time + 300 + this.rng.range(0, 120);
      const keep = f.vip ? f.stand ?? undefined : undefined;
      this.slots.push({ tSpawn: t, tThr: t + this.timeToThreshold(slotType), end: f.rwyEnd!, entry, type: slotType, side: this.rng.chance(0.5) ? 1 : -1, callsign: { cs: f.cs, tel: f.tel, airline: f.airline }, origin: f.other, stand: keep, vip: f.vip, emergency: f.emergency });
      this.slots.sort((a, b) => a.tSpawn - b.tSpawn);
      if (!keep) this.vacate(f.stand);
    }
  }

  private touchdown(f: Flight) {
    const end = f.rwyEnd!;
    const r = end.rwy;
    f.onGround = true;
    f.alt = 0;
    f.vs = 0;
    f.pitch = 0;
    f.bank = 0;
    f.lights.landing = true;
    // place on the centreline
    const along = Math.max(r.along(end, f.x, f.z), end.dispM + 250);
    const mx = end.x + end.ux * along, mz = end.z + end.uz * along;
    f.x = mx;
    f.z = mz;
    f.placeNose(mx + end.ux * f.wb, mz + end.uz * f.wb, end.hdg);
    // choose an exit and route to the gate
    const plan = this.planExit(f, along + f.wb);
    const p = new Path();
    p.push(f.nx, f.nz, 300);
    let holds: { s: number; rwy: string; node: number }[] = [];
    if (plan) {
      const xn = this.model.nodes[plan.exit.node];
      p.push(xn.x, xn.z, 300);
      const rp = this.routeToPath(plan.route, undefined, undefined, 18);
      const base = p.length;
      for (let i = 1; i < rp.path.count; i++) p.push(rp.path.x[i], rp.path.z[i], rp.path.vl[i]);
      holds = rp.holds.map((h) => ({ ...h, s: h.s + base }));
      f.route = plan.route;
      f.exitNode = plan.exit.node;
      // clear of the landing runway: tail past the hold line
      const tail = f.type.length - f.type.noseGear + 6;
      let clearS = p.length;
      const rr = plan.route;
      let acc = base;
      for (let i = 0; i < rr.edges.length; i++) {
        const e = this.model.edges[rr.edges[i]];
        const nNext = this.model.nodes[rr.nodes[i + 1]];
        acc += e.len;
        if (!e.zones.includes(r) || (nNext.hold && nNext.hold.rwy === r)) {
          if (nNext.hold && nNext.hold.rwy === r) {
            clearS = acc + tail;
            break;
          }
        }
      }
      f.clearS = Math.min(clearS, p.length);
    } else {
      // no exit found: roll to the end
      p.push(end.other.x, end.other.z, 10);
      f.clearS = p.length;
    }
    f.path = p;
    f.ps = 0;
    f.holds = holds.filter((h) => h.rwy !== r.ref);
    f.spd = Math.max(f.spd, f.type.vapp * KT * 0.95);
    f.vMax = 1000;
    this.setStage(f, 'rollout');
    f.req = null;
  }

  private planExit(f: Flight, touchAlong: number): { exit: RunwayExit; route: Route } | null {
    const end = f.rwyEnd!;
    const t = f.type;
    const vapp = t.vapp * KT;
    const pen = this.reservationPenalty(f);
    const search = (strict: boolean, anyStand: boolean) => {
      let best: { exit: RunwayExit; route: Route; cost: number } | null = null;
      const target = !anyStand && f.stand ? this.model.nodes[f.stand.node] : null;
      for (const ex of end.exits) {
        if (ex.dist < touchAlong + 80) continue;
        const vExit = ex.angle < 0.8 ? 26 * KT : 13 * KT;
        const need = (vapp * vapp - vExit * vExit) / (2 * t.decel * 0.85 * this.grip()) + 150;
        if (strict && ex.dist < touchAlong + need) continue;
        const exitNode = this.model.nodes[ex.node];
        const goal = target ? (n: GNode) => n.id === target.id : (n: GNode) => !!n.stand && this.fits(n.stand, t);
        const route = this.model.route({ from: ex.node, firstEdge: ex.edge, goal, tx: target?.x ?? exitNode.x, tz: target?.z ?? exitNode.z, allowStand: target ? f.stand ?? undefined : undefined, penalty: pen });
        if (!route) continue;
        // not enough runway left for a comfortable exit: take the latest one we can
        const cost = strict ? (ex.dist - touchAlong) * 0.6 + route.len + route.crossings.length * 250 : -ex.dist;
        if (!best || cost < best.cost) best = { exit: ex, route, cost };
        if (strict && ex.dist - touchAlong > need + 1200) break;
      }
      return best;
    };
    let plan = search(true, false) ?? search(false, false);
    if (!plan && !f.stand) plan = search(true, true) ?? search(false, true);
    if (!plan && f.stand) {
      // the assigned stand can't be reached: ramp control gives us another one
      this.vacate(f.stand);
      f.stand = null;
      plan = search(true, true) ?? search(false, true);
      if (plan) {
        const st = this.model.nodes[plan.route.nodes[plan.route.nodes.length - 1]].stand ?? null;
        if (st) {
          f.stand = st;
          this.occupy(st, f);
        }
      }
    }
    if (!plan) {
      // nowhere to park: clear the runway and wait for a tow
      for (const ex of end.exits) {
        if (ex.dist < touchAlong + 80) continue;
        const route = this.model.route({ from: ex.node, firstEdge: ex.edge, goal: (n) => !n.rwy && !n.stand && this.model.zonesAt(n.x, n.z).length === 0 && n.edges.length >= 2, tx: f.x, tz: f.z, penalty: pen });
        if (route && (!plan || ex.dist > plan.exit.dist)) plan = { exit: ex, route, cost: 0 };
      }
    }
    return plan;
  }

  private rolloutStep(f: Flight, dt: number) {
    if (!f.path) return;
    const p = f.path;
    const exitS = this.exitArc(f);
    // speed: decelerate to exit speed at the exit node, then taxi
    let v = f.vMax;
    const turn = p.nextTurn(f.ps, 400, 0.3);
    if (turn) {
      const vt = turn.ang > 1.2 ? 12 * KT : turn.ang > 0.7 ? 18 * KT : 26 * KT;
      v = Math.min(v, Math.sqrt(vt * vt + 2 * f.type.decel * 0.8 * Math.max(0, turn.d - 10)));
    }
    if (f.ps > exitS) v = Math.min(v, Math.max(10 * KT, p.vlimAt(f.ps)));
    // stop: clear of the runway, or at the hold line of the next runway if that comes
    // first or shortly after (tower keeps the aircraft and crosses it)
    let stop = f.clearS;
    for (const h of f.holds) {
      if (h.s - 2.5 > f.ps - 1 && !f.clr.cross.has(h.rwy)) {
        const rw = this.model.runways.find((r) => r.ref === h.rwy);
        if (h.s - 2.5 < stop || (rw && this.rwyActive(rw) && h.s - 2.5 < stop + 600)) stop = h.s - 2.5;
        break;
      }
    }
    v = Math.min(v, Math.sqrt(2 * 1.2 * Math.max(0, stop - f.ps)));
    const gap = this.trafficGap(f, p, f.ps, f.type.noseGear, f.type.span * 0.38 + 2.5);
    if (gap < Infinity) v = Math.min(v, Math.sqrt(2 * 2.0 * Math.max(0, gap - 12)));
    const dec = f.spd > 30 * KT ? f.type.decel * this.grip() : 1.6;
    f.spd += clamp(v - f.spd, -dec * dt, 0.6 * dt);
    f.followNose(Math.min(f.spd * dt, Math.max(0, stop - f.ps)));
    if (f.spd < 40 * KT) f.lights.landing = false;
    if (f.spd < 25 * KT) {
      f.lights.taxi = true;
      f.lights.strobe = false;
    }
    if (f.ps >= stop - 0.4 && f.spd < 0.5) {
      f.spd = 0;
      const holdingFor = f.holds.find((h) => Math.abs(h.s - 2.5 - f.ps) < 3 && !f.clr.cross.has(h.rwy));
      this.setStage(f, 'vacated');
      f.tTimer = 0;
      const landed = f.rwyEnd!.id;
      if (holdingFor) {
        const rwy = this.model.runways.find((r) => r.ref === holdingFor.rwy)!;
        const rid = this.nearEndId(rwy, f.nx, f.nz);
        f.holdingFor = holdingFor.rwy;
        const twy = this.model.nodes[holdingFor.node].hold?.twy ?? '';
        this.call(f, 'vacated', 'TWR', `Hold short ${rid}`, say.tx(this.station('TWR'), f.tel, { text: `clear of ${landed}, holding short ${rid}${twy ? ` at ${twy}` : ''}`, say: `clear of ${say.runway(landed)}, holding short ${say.runway(rid)}${twy ? ` at ${say.taxiways([twy])}` : ''}` }));
      } else {
        this.request(f, 'vacated', 'TWR', `Clear of ${landed}`);
      }
    }
  }

  private exitArc(f: Flight) {
    if (f.exitNode < 0 || !f.path) return 0;
    const n = this.model.nodes[f.exitNode];
    return f.path.project(n.x, n.z, 0, 6000).s;
  }

  // ============================================================ rules

  /**
   * Would landing now conflict with something on the runway?
   * Anticipated separation: a departure that will be airborne and 6,000 ft down the
   * runway, or an arrival that will have vacated, by the time we cross the threshold is fine.
   */
  runwayConflict(f: Flight, tArrive: number): Flight | null {
    const r = f.rwyEnd!.rwy;
    for (const g of this.flights) {
      if (g === f || g.stage === 'static' || g.stage === 'gone') continue;
      if (!g.onGround) {
        // a departure still low over the runway ahead
        if (g.stage === 'climb' && g.rwyEnd?.rwy === r && g.alt < 60) {
          const ga = r.along(g.rwyEnd, g.x, g.z);
          if (ga > 0 && ga < 1830 && Math.abs(r.d(g.x, g.z)) < 250) return g;
        }
        continue;
      }
      if (!this.onRunwayBody(g, r)) continue;
      if (g.stage === 'takeoff' && g.rwyEnd === f.rwyEnd) {
        const a = g.type.accel;
        const v = g.spd + a * tArrive;
        const along = r.along(g.rwyEnd!, g.nx, g.nz) + g.spd * tArrive + 0.5 * a * tArrive * tArrive;
        const need = g.type.cat === 'I' && f.type.cat === 'I' ? 915 : g.type.cat !== 'III' && f.type.cat !== 'III' ? 1372 : 1830;
        if (v > g.type.vr * KT * 1.07 && along > need) continue;
        return g;
      }
      if (g.stage === 'rollout') {
        const left = (g.clearS - g.ps) / Math.max(4, g.spd * 0.6);
        if (left < tArrive - 4) continue;
        return g;
      }
      if (g.stage === 'crossing') {
        const left = (g.clearS - g.ps) / Math.max(3, g.spd);
        if (left < tArrive - 6) continue;
        return g;
      }
      return g;
    }
    return null;
  }

  /** Any part of the fuselage on the runway pavement (plus a small margin). */
  onRunwayBody(g: Flight, r: Runway) {
    const b = g.body(this.tmpA);
    const m = 6;
    return r.onRunway(b.ax, b.az, m) || r.onRunway(b.bx, b.bz, m) || r.onRunway(g.x, g.z, m) || r.onRunway(g.nx, g.nz, m);
  }

  /** Something entered the runway in front of a landing or departing aircraft. */
  private checkRunways() {
    for (const f of this.flights) {
      const landingShort = f.stage === 'final' && f.distThr < 0.45 * NM;
      const rolling = (f.stage === 'rollout' && f.spd > 30 * KT) || (f.stage === 'takeoff' && f.spd > 3);
      if (!landingShort && !rolling) continue;
      const end = f.rwyEnd!;
      const r = end.rwy;
      const myAlong = r.along(end, f.nx, f.nz);
      for (const g of this.flights) {
        if (g === f || !g.onGround || g.stage === 'static') continue;
        if (!this.onRunwayBody(g, r)) continue;
        const ga = r.along(end, g.nx, g.nz);
        if (rolling && ga < myAlong) continue; // behind us
        if (g.stage === 'takeoff' && g.rwyEnd === end && landingShort) continue; // handled by the decision point
        if (g.stage === 'rollout' && g.rwyEnd === end && landingShort) continue;
        if (g.stage === 'lineup' || g.stage === 'luaw' || g.stage === 'crossing' || g.stage === 'taxiOut' || g.stage === 'taxiIn') {
          const key = `inc-${f.id}-${g.id}`;
          if (this.incidentKeys.has(key)) continue;
          const playerFault = this.isPlayer('TWR') || this.isPlayer('GND');
          if (playerFault) this.incident('Runway incursion', `${g.cs} on runway ${end.id} with ${f.cs} ${f.stage === 'takeoff' ? 'rolling' : 'landing'}`, 600, key, g);
          else this.incidentKeys.add(key);
          if (f.stage === 'final') this.goAround(f, `${g.cs} on the runway`, true);
          else if (f.stage === 'takeoff' && f.spd < f.type.vr * KT * 0.9) {
            f.abort = true;
            this.pilotSay(f, say.tx(f.tel, 'rejecting takeoff'), 0.2);
          }
        }
      }
    }
  }

  private checkAirborne() {
    const air = this.flights.filter((f) => !f.onGround && f.stage !== 'gone' && Math.hypot(f.x, f.z) < 12 * NM);
    for (let i = 0; i < air.length; i++) {
      for (let j = i + 1; j < air.length; j++) {
        const a = air[i], b = air[j];
        const h = Math.hypot(a.x - b.x, a.z - b.z);
        const v = Math.abs(a.alt - b.alt);
        if (h < 0.5 * NM && v < 120) {
          const key = `nmac-${Math.min(a.id, b.id)}-${Math.max(a.id, b.id)}`;
          if (this.isPlayer('TWR')) this.incident('Loss of separation', `${a.cs} and ${b.cs}: ${(h / NM).toFixed(1)} NM, ${Math.round(v / FT)} ft`, 500, key, a);
          else this.incidentKeys.add(key);
        }
      }
    }
  }

  private checkDeadlocks() {
    for (const f of this.flights) {
      const g = f.blockedBy;
      // something parked in the way for a long time: the wing walkers guide us past
      if (g && f.spd < 0.3 && this.time - f.blockedSince > 35 && PARKED.has(g.stage) && this.time >= f.ghostUntil) {
        f.ghostUntil = this.time + 40;
        continue;
      }
      if (!g || g.blockedBy !== f) continue;
      if (f.spd > 0.3 || g.spd > 0.3) continue;
      if (this.time - f.blockedSince < 14 || this.time - g.blockedSince < 14) continue;
      // let the later one squeeze past (the crew sorts it out with a follow-me)
      const loser = f.id > g.id ? f : g;
      if (this.time < loser.ghostUntil) continue;
      loser.ghostUntil = this.time + 30;
      if (this.isPlayer('GND')) this.incident('Ground conflict', `${f.cs} and ${g.cs} nose to nose`, 150, `dl-${Math.min(f.id, g.id)}-${Math.max(f.id, g.id)}`, loser);
    }
  }

  // ============================================================ commands

  commands(f: Flight): Command[] {
    const out: Command[] = [];
    const assist = this.opts.assist;
    const end = f.rwyEnd;
    const add = (c: Command) => {
      if (!assist) c.warn = null;
      out.push(c);
    };
    switch (f.stage) {
      case 'reqClearance':
        add({ id: 'clearance', label: 'Issue clearance', sub: `${this.destName(f.other)} · ${f.sid?.name ?? ''}${f.sid?.transition ? ' ' + f.sid.transition : ''} · ${say.altitudeText(f.sid?.climbFt ?? 5000)} · ${f.squawk}`, pos: 'CD', primary: true });
        break;
      case 'reqPush': {
        const tail = this.pushTail(f);
        add({ id: 'push', label: 'Push approved', sub: `tail ${tail ? say.compass(vecHdg(tail[0], tail[1])) : ''}`, pos: 'GND', primary: true, warn: this.checkPush(f) });
        add({ id: 'hold', label: 'Hold position', sub: 'expect delay', pos: 'GND' });
        break;
      }
      case 'reqTaxi': {
        const r = this.cachedRoute(f, 'out');
        add({ id: 'taxi', label: `Taxi runway ${end?.id}`, sub: r ? `via ${r.names.join(' ')}${r.crossings.length ? ` · hold short ${this.crossId(r)}` : ''}` : 'no route', pos: 'GND', primary: true, warn: this.checkTaxi(f, r) });
        add({ id: 'hold', label: 'Hold position', sub: 'expect delay', pos: 'GND' });
        break;
      }
      case 'taxiOut':
      case 'taxiIn':
        if (f.atcHold) add({ id: 'resume', label: 'Continue taxi', pos: 'GND', primary: true });
        else add({ id: 'stop', label: 'Hold position', pos: 'GND' });
        break;
      case 'holdCross': {
        const rwy = this.model.runways.find((r) => r.ref === f.holdingFor);
        if (rwy) {
          const pos: Pos = this.rwyActive(rwy) ? 'TWR' : 'GND';
          add({ id: 'cross', label: `Cross runway ${this.nearEndId(rwy, f.nx, f.nz)}`, pos, primary: true, warn: this.checkCross(rwy) });
        }
        break;
      }
      case 'reqDeparture':
        add({ id: 'takeoff', label: 'Cleared for takeoff', sub: `runway ${end?.id}${f.sid ? ` · hdg ${say.headingText(f.sid.turnHdg)}` : ''}`, pos: 'TWR', primary: true, warn: this.checkTakeoff(f) });
        add({ id: 'luaw', label: 'Line up and wait', sub: `runway ${end?.id}`, pos: 'TWR', warn: this.checkLuaw(f) });
        break;
      case 'lineup':
      case 'luaw':
        if (!f.clr.takeoff) add({ id: 'takeoff', label: 'Cleared for takeoff', sub: `runway ${end?.id}`, pos: 'TWR', primary: true, warn: this.checkTakeoff(f) });
        break;
      case 'takeoff':
        if (f.spd < f.type.vr * KT * 0.6 && !f.abort) add({ id: 'abort', label: 'Cancel takeoff clearance', pos: 'TWR', danger: true });
        break;
      case 'climb':
        if (!f.handedOff) add({ id: 'handoff', label: 'Contact departure', sub: `${this.cfg.depFacility} ${this.cfg.freqs.dep}`, pos: 'TWR', primary: f.alt > 100 });
        break;
      case 'final':
        if (!f.clr.land) {
          add({ id: 'land', label: `Cleared to land`, sub: `runway ${end?.id}`, pos: 'TWR', primary: true, warn: this.checkLand(f) });
          if (!(f as unknown as { continued?: boolean }).continued) add({ id: 'continue', label: 'Continue', sub: 'expect late clearance', pos: 'TWR' });
        }
        add({ id: 'goaround', label: 'Go around', pos: 'TWR', danger: true });
        break;
      case 'vacated': {
        if (f.holdingFor) {
          const rwy = this.model.runways.find((r) => r.ref === f.holdingFor)!;
          add({ id: 'crossGround', label: `Cross ${this.nearEndId(rwy, f.nx, f.nz)}, contact ground`, sub: this.cfg.freqs.gnd, pos: 'TWR', primary: true, warn: this.checkCross(rwy) });
        } else add({ id: 'toGround', label: 'Contact ground', sub: this.cfg.freqs.gnd, pos: 'TWR', primary: true });
        break;
      }
      case 'reqTaxiIn': {
        const r = this.cachedRoute(f, 'in');
        add({ id: 'taxiIn', label: `Taxi to ${f.stand?.kind === 'gate' ? 'gate ' + f.stand.ref : 'ramp'}`, sub: r ? `via ${r.names.join(' ')}${r.crossings.length ? ` · hold short ${this.crossId(r)}` : ''}` : '', pos: 'GND', primary: true, warn: this.checkTaxi(f, r) });
        break;
      }
      case 'goAround':
        if (!f.handedOff) add({ id: 'handoff', label: 'Contact departure', sub: `${this.cfg.depFacility} ${this.cfg.freqs.dep}`, pos: 'TWR', primary: true });
        break;
      default:
        break;
    }
    const birds = this.wildlife.commandFor(f);
    if (birds) add(birds);
    if (f.readback && !f.readback.resolved && this.time - f.readback.t < 14) {
      out.push({ id: 'correct', label: 'Correct readback', sub: `“${f.readback.text.slice(0, 60)}${f.readback.text.length > 60 ? '…' : ''}”`, pos: f.readback.pos });
    }
    return out;
  }

  // ---------------------------------------------------------------- safety checks (assist + crew logic)

  checkPush(f: Flight): string | null {
    const st = f.stand;
    if (!st) return null;
    const J = this.model.nodes[st.junction];
    for (const g of this.flights) {
      if (g === f || !g.onGround || g.stage === 'static' || g.stage === 'parked') continue;
      if (g.spd < 0.5 && g.stage !== 'pushing') continue;
      if (dist(g.nx, g.nz, J.x, J.z) < 140) return `${g.cs} taxiing nearby`;
    }
    return null;
  }

  /** Opposite-direction traffic still ahead on a taxiway the new route uses. */
  checkTaxi(f: Flight, r: Route | null): string | null {
    if (!r) return null;
    const mine = new Map<number, boolean>();
    for (let i = 0; i < r.edges.length; i++) {
      const e = this.model.edges[r.edges[i]];
      if (e.rwy || e.stand) continue;
      mine.set(e.id, e.a === r.nodes[i]);
    }
    for (const g of this.flights) {
      if (g === f || !g.route || !g.onGround || g.atcHold) continue;
      if (g.stage !== 'taxiOut' && g.stage !== 'taxiIn') continue;
      const gr = g.route;
      // only the part of its route still ahead of it
      let k = 0, best = Infinity;
      for (let i = 0; i < gr.nodes.length; i++) {
        const n = this.model.nodes[gr.nodes[i]];
        const d = (n.x - g.nx) ** 2 + (n.z - g.nz) ** 2;
        if (d < best) (best = d), (k = i);
      }
      for (let i = Math.max(0, k - 1); i < gr.edges.length; i++) {
        const fwd = mine.get(gr.edges[i]);
        if (fwd === undefined) continue;
        const e = this.model.edges[gr.edges[i]];
        if (fwd !== (e.a === gr.nodes[i])) return `${g.cs} taxiing opposite way${e.ref ? ` on ${e.ref}` : ''}`;
      }
    }
    return null;
  }

  checkCross(r: Runway): string | null {
    for (const g of this.flights) {
      if (g.rwyEnd?.rwy !== r) continue;
      if (g.stage === 'takeoff') return `${g.cs} departing`;
      if ((g.stage === 'lineup' || g.stage === 'luaw') && g.clr.takeoff) return `${g.cs} cleared for takeoff`;
      if (g.stage === 'final' && g.distThr < 2.2 * NM) return `${g.cs} on ${(g.distThr / NM).toFixed(1)} mi final`;
      if (g.stage === 'rollout' && g.spd > 25 * KT) return `${g.cs} landing`;
    }
    return null;
  }

  checkTakeoff(f: Flight): string | null {
    const end = f.rwyEnd!;
    const r = end.rwy;
    const closed = this.wildlife.closedText(r);
    if (closed) return closed;
    if (this.vip?.groundStop() && !f.vip) return `Ground stop for ${this.vip.def.tel.text}`;
    for (const g of this.flights) {
      if (g === f || g.stage === 'static') continue;
      if (g.onGround && this.onRunwayBody(g, r)) {
        if (g.stage === 'takeoff' && g.rwyEnd === end) {
          if (!g.onGround) continue;
          return `${g.cs} still on the runway`;
        }
        if (g.stage === 'holdCross' || g.stage === 'reqDeparture') continue;
        return `${g.cs} on the runway`;
      }
      if (!g.onGround && g.stage === 'climb' && g.rwyEnd === end && g.alt < 300) {
        // airborne ahead: wait until it is 6,000 ft down the runway or has turned away
        const ga = r.along(end, g.x, g.z);
        if (ga > 0 && ga < 1830 && Math.abs(r.d(g.x, g.z)) < 250) return `${g.cs} not yet 6,000 ft down`;
      }
      if (g.stage === 'final' && g.rwyEnd?.rwy === r && g.distThr > -0.45 * NM) {
        // will we be airborne and well down the runway before the arrival needs it?
        const tArr = Math.max(0, g.distThr - 0.45 * NM) / Math.max(40, g.spd);
        if (tArr < this.departureTime(f) + 12) return `${g.cs} on ${(g.distThr / NM).toFixed(1)} mi final`;
      }
    }
    const last = this.lastDeparture.get(r);
    if (last) {
      const need = wakeDepartureInterval(last.wake, f.type.wake);
      const since = this.time - last.t;
      if (need && since < need) return `Wake: ${Math.ceil(need - since)} s behind ${last.cs}`;
    }
    return null;
  }

  checkLuaw(f: Flight): string | null {
    const r = f.rwyEnd!.rwy;
    const closed = this.wildlife.closedText(r);
    if (closed) return closed;
    for (const g of this.flights) {
      if (g.stage === 'final' && g.rwyEnd?.rwy === r && g.distThr < 2 * NM) return `${g.cs} on short final`;
      if (g === f) continue;
      if ((g.stage === 'luaw' || g.stage === 'lineup') && g.rwyEnd?.rwy === r) return `${g.cs} already on the runway`;
    }
    return null;
  }

  checkLand(f: Flight): string | null {
    const r = f.rwyEnd!.rwy;
    const c = this.wildlife.closed(r);
    if (c && c.exempt !== f.id) return `Runway ${r.ref} closed: ${c.why}`;
    for (const g of this.flights) {
      if (g === f) continue;
      if ((g.stage === 'luaw' || g.stage === 'lineup') && g.rwyEnd?.rwy === r && !g.clr.takeoff) return `${g.cs} in position on ${g.rwyEnd!.id}`;
      if (g.stage === 'crossing' && this.onRunwayBody(g, r)) return `${g.cs} crossing`;
    }
    return null;
  }

  // ---------------------------------------------------------------- issuing

  private taxiStartNode(f: Flight): number {
    if (f.stand) return f.stand.junction;
    const n = this.model.nearestNode(f.nx, f.nz, (nd) => !nd.stand);
    return n ? n.id : 0;
  }

  /** Take-off roll acceleration (m/s²) at ground speed v. */
  private rollAccel(t: AircraftType, v: number) {
    return t.accel * 1.25 * (1 - Math.min(0.3, v / (t.vr * KT * 3)));
  }

  /** Seconds until departure f would be airborne if cleared for take-off now. */
  departureTime(f: Flight): number {
    const t = f.type;
    let secs = 0;
    if (f.stage === 'reqDeparture' || f.stage === 'lineup') {
      const remain = f.stage === 'lineup' && f.path ? f.path.length - f.ps : this.lineupLength(f);
      secs += remain / (5.5) + 4;
    }
    if (f.stage !== 'takeoff') secs += 2.5;
    let v = f.stage === 'takeoff' ? f.spd : 0;
    const vlo = t.vr * KT * LIFTOFF;
    while (v < vlo && secs < 200) {
      v += this.rollAccel(t, v) * 0.5;
      secs += 0.5;
    }
    return secs;
  }

  private lineupLength(f: Flight) {
    const entries = this.model.departureEntries(f.rwyEnd!);
    const e = entries.find((x) => {
      const h = this.model.nodes[x.hold];
      return dist(h.x, h.z, f.nx, f.nz) < 25;
    }) ?? entries[0];
    return e ? e.lineup.length : 120;
  }

  /** Seconds until the next arrival to runway r reaches the go-around decision point. */
  arrivalTime(r: Runway): number {
    let best = Infinity;
    for (const g of this.flights) {
      if ((g.stage !== 'final' && g.stage !== 'inbound') || g.rwyEnd?.rwy !== r || g.navMode !== 'loc') continue;
      const d = g.distThr - 0.45 * NM;
      if (d < -0.45 * NM) continue;
      best = Math.min(best, Math.max(0, d) / Math.max(40, g.spd));
    }
    return best;
  }

  /** Unit vector the tail points to after pushback, chosen so the taxi route starts forward. */
  private pushTail(f: Flight): [number, number] | null {
    const st = f.stand;
    if (!st) return null;
    const cached = (f as unknown as { tail?: [number, number] }).tail;
    if (cached) return cached;
    const J = this.model.nodes[st.junction];
    const route = this.planTaxiOut(f, J.id, undefined);
    let ux = st.nx, uz = st.nz;
    if (route && route.nodes.length > 1) {
      const n1 = this.model.nodes[route.nodes[1]];
      const L = Math.hypot(n1.x - J.x, n1.z - J.z) || 1;
      ux = (n1.x - J.x) / L;
      uz = (n1.z - J.z) / L;
    }
    // prefer an existing taxilane direction opposite the route
    let tx = -ux, tz = -uz;
    for (const eid of J.edges) {
      const e = this.model.edges[eid];
      if (e.kind === 'stand') continue;
      const o = this.model.nodes[this.model.edgeOther(e, J.id)];
      const L = Math.hypot(o.x - J.x, o.z - J.z) || 1;
      const dx = (o.x - J.x) / L, dz = (o.z - J.z) / L;
      if (dx * ux + dz * uz < -0.6) {
        tx = dx;
        tz = dz;
        break;
      }
    }
    const t: [number, number] = [tx, tz];
    (f as unknown as { tail?: [number, number] }).tail = t;
    return t;
  }

  private routeCache = new Map<Flight, { kind: string; t: number; r: Route | null }>();

  /** Taxi routes shown on the command bar and issued are the same, and cheap to ask for every frame. */
  private cachedRoute(f: Flight, kind: 'out' | 'in'): Route | null {
    const c = this.routeCache.get(f);
    if (c && c.kind === kind && this.time - c.t < 4) return c.r;
    const r = kind === 'out' ? this.planTaxiOut(f, this.taxiStartNode(f), f.hdg) : this.planTaxiIn(f);
    this.routeCache.set(f, { kind, t: this.time, r });
    return r;
  }

  private planTaxiIn(f: Flight): Route | null {
    const st = f.stand;
    const from = this.model.nearestNode(f.nx + Math.sin(f.hdg) * 10, f.nz - Math.cos(f.hdg) * 10, (nd) => !nd.stand && !nd.rwy);
    if (!from) return null;
    if (!st) {
      return this.model.route({ from: from.id, goal: (n) => !!n.stand && !n.stand.occupant, tx: f.x, tz: f.z, hdg: f.hdg });
    }
    const target = this.model.nodes[st.node];
    return this.model.route({ from: from.id, goal: (n) => n.id === target.id, tx: target.x, tz: target.z, hdg: f.hdg, allowStand: st, penalty: this.reservationPenalty(f) });
  }

  /**
   * Execute a command. `auto` = issued by the crew.
   * Returns false if the command is not valid right now.
   */
  issue(f: Flight, id: string, auto = false): boolean {
    const cmds = this.commands(f);
    const c = cmds.find((x) => x.id === id);
    if (!c) return false;
    if (!auto && !this.isPlayer(c.pos)) return false;
    const pos = c.pos;
    const T = f.tel;
    const errP = auto ? 0 : this.opts.readbackErrors;
    switch (id) {
      case 'clearance': {
        this.resolve(f, auto);
        const sid = f.sid!;
        const dest = this.destName(f.other);
        const via = sid.name === 'radar vectors' ? { text: 'radar vectors', say: 'radar vectors' } : { text: `the ${cap(sid.name)} departure${sid.transition ? `, ${cap(sid.transition)} transition` : ''}`, say: `the ${sid.name.toLowerCase()} departure${sid.transition ? `, ${sid.transition.toLowerCase()} transition` : ''}` };
        const alt = sid.climbFt;
        const exp = sid.expectFl * 100;
        const depF = this.cfg.freqs.dep;
        const tx = say.tx(
          T,
          { text: `cleared to ${dest} airport via ${via.text}, then as filed`, say: `cleared to ${dest} airport via ${via.say}, then as filed` },
          { text: `maintain ${say.altitudeText(alt)}, expect ${say.altitudeText(exp)} 10 minutes after departure`, say: `maintain ${say.altitude(alt)}, expect ${say.altitude(exp)} one zero minutes after departure` },
          { text: `departure frequency ${depF}`, say: `departure frequency ${say.frequency(depF)}` },
          { text: `squawk ${f.squawk}`, say: `squawk ${say.digits(f.squawk)}` },
        );
        this.atcSay(f, pos, tx, auto);
        // readback (possibly wrong)
        const good = say.tx({ text: `cleared to ${dest} via ${via.text}, then as filed, maintain ${say.altitudeText(alt)}, departure ${depF}, squawk ${f.squawk}`, say: `cleared to ${dest} via ${via.say}, then as filed, maintain ${say.altitude(alt)}, departure ${say.frequency(depF)}, squawk ${say.digits(f.squawk)}` }, T);
        const wrongSq = f.squawk.slice(0, 2) + f.squawk[3] + f.squawk[2];
        const wrongAlt = alt + (this.rng.chance(0.5) ? 1000 : -500);
        const errs = [
          { err: `squawk ${wrongSq}`, tx: say.tx({ text: `cleared to ${dest} via ${via.text}, then as filed, maintain ${say.altitudeText(alt)}, departure ${depF}, squawk ${wrongSq}`, say: `cleared to ${dest} via ${via.say}, then as filed, maintain ${say.altitude(alt)}, departure ${say.frequency(depF)}, squawk ${say.digits(wrongSq)}` }, T), fix: say.tx(T, { text: `negative, squawk ${f.squawk}`, say: `negative, squawk ${say.digits(f.squawk)}` }) },
          { err: `maintain ${say.altitudeText(wrongAlt)}`, tx: say.tx({ text: `cleared to ${dest} via ${via.text}, then as filed, maintain ${say.altitudeText(wrongAlt)}, departure ${depF}, squawk ${f.squawk}`, say: `cleared to ${dest} via ${via.say}, then as filed, maintain ${say.altitude(wrongAlt)}, departure ${say.frequency(depF)}, squawk ${say.digits(f.squawk)}` }, T), fix: say.tx(T, { text: `negative, maintain ${say.altitudeText(alt)}`, say: `negative, maintain ${say.altitude(alt)}` }) },
        ];
        if (wrongSq === f.squawk) errs.shift();
        this.readback(f, pos, good, errs, errP);
        f.clr.ifr = true;
        this.setStage(f, 'cleared');
        f.tTimer = this.time + 20 + this.rng.range(0, 45);
        if (!auto) this.addScore(20, `${f.cs} cleared`, f);
        return true;
      }
      case 'push': {
        this.resolve(f, auto);
        const tail = this.pushTail(f)!;
        const dir = say.compass(vecHdg(tail[0], tail[1]));
        this.atcSay(f, pos, say.tx(T, `push back approved, tail ${dir}`), auto);
        this.readback(f, pos, say.tx(`push back approved, tail ${dir}`, T), [], 0);
        const st = f.stand!;
        f.path = this.model.pushbackPath(st, f.wb, f.nx, f.nz, tail[0], tail[1]);
        f.ps = 0;
        // the main gear starts where it is
        f.path.x[0] = f.x;
        f.path.z[0] = f.z;
        f.clr.push = true;
        f.lights.beacon = true;
        this.setStage(f, 'pushing');
        f.tTimer = this.time + 6;
        this.vacate(st);
        if (!auto) this.addScore(20, `${f.cs} push`, f);
        return true;
      }
      case 'taxi': {
        const r = this.cachedRoute(f, 'out');
        this.routeCache.delete(f);
        if (!r) return false;
        this.resolve(f, auto);
        const end = f.rwyEnd!;
        f.route = r;
        const { path, holds } = this.routeToPath(r, f.nx, f.nz, 18);
        f.path = path;
        f.ps = 0;
        f.holds = holds;
        f.vMax = Math.min(26, f.type.vTaxi * 1.45) * KT;
        f.clr.taxi = true;
        f.atcHold = false;
        f.stand = null;
        const hs = r.crossings.length ? this.crossId(r) : null;
        const twr = this.cfg.freqs.twr;
        const tx = say.tx(
          T,
          { text: `runway ${end.id}, taxi via ${r.names.join(', ')}`, say: `runway ${say.runway(end.id)}, taxi via ${say.taxiways(r.names)}` },
          hs ? { text: `hold short of runway ${hs}`, say: `hold short of runway ${say.runway(hs)}` } : null,
          this.cfg.freqs.gnd !== twr ? { text: `monitor tower ${twr} at the runway`, say: `monitor tower ${say.frequency(twr)} at the runway` } : null,
        );
        this.atcSay(f, pos, tx, auto);
        const rb = say.tx({ text: `runway ${end.id}, via ${r.names.join(', ')}${hs ? `, hold short ${hs}` : ''}`, say: `runway ${say.runway(end.id)}, via ${say.taxiways(r.names)}${hs ? `, hold short ${say.runway(hs)}` : ''}` }, T);
        const errs = [];
        const other = this.otherRunwayId(end.id);
        if (other) errs.push({ err: `runway ${other}`, tx: say.tx({ text: `runway ${other}, via ${r.names.join(', ')}${hs ? `, hold short ${hs}` : ''}`, say: `runway ${say.runway(other)}, via ${say.taxiways(r.names)}${hs ? `, hold short ${say.runway(hs)}` : ''}` }, T), fix: say.tx(T, { text: `negative, runway ${end.id}`, say: `negative, runway ${say.runway(end.id)}` }) });
        if (hs) errs.push({ err: 'no hold short', tx: say.tx({ text: `runway ${end.id}, via ${r.names.join(', ')}`, say: `runway ${say.runway(end.id)}, via ${say.taxiways(r.names)}` }, T), fix: say.tx(T, { text: `read back hold short of runway ${hs}`, say: `read back hold short of runway ${say.runway(hs)}` }) });
        this.readback(f, pos, rb, errs, errP);
        this.setStage(f, 'taxiOut');
        f.tTimer = this.time + 2.5;
        f.lights.taxi = true;
        if (!auto) this.addScore(20, `${f.cs} taxi`, f);
        return true;
      }
      case 'hold': {
        // stand by: the pilot will ask again
        if (f.req) {
          f.req.nag = 0;
          f.req.lastNag = this.time;
        }
        this.atcSay(f, pos, say.tx(T, 'hold position, expect a short delay'), auto);
        this.pilotSay(f, say.tx('holding', T));
        return true;
      }
      case 'stop': {
        f.atcHold = true;
        this.atcSay(f, pos, say.tx(T, 'hold position'), auto);
        this.pilotSay(f, say.tx('holding position', T));
        return true;
      }
      case 'resume': {
        f.atcHold = false;
        this.atcSay(f, pos, say.tx(T, 'continue taxi'), auto);
        this.pilotSay(f, say.tx('continue taxi', T));
        return true;
      }
      case 'cross': {
        const rwy = this.model.runways.find((r) => r.ref === f.holdingFor);
        if (!rwy) return false;
        this.resolve(f, auto);
        const rid = this.nearEndId(rwy, f.nx, f.nz);
        const node = f.holds.find((h) => h.rwy === rwy.ref);
        const twy = node ? this.model.nodes[node.node].hold?.twy ?? '' : '';
        // tower hands the aircraft back to ground once it is across
        const gnd = pos === 'TWR' ? { text: `contact ground ${this.cfg.freqs.gnd}`, say: `contact ground ${say.frequency(this.cfg.freqs.gnd)}` } : null;
        this.atcSay(f, pos, say.tx(T, { text: `cross runway ${rid}${twy ? ` at ${twy}` : ''}`, say: `cross runway ${say.runway(rid)}${twy ? ` at ${say.taxiways([twy])}` : ''}` }, gnd), auto);
        const other = this.otherRunwayId(rid);
        const rbGnd = gnd ? { text: `, ground ${this.cfg.freqs.gnd}`, say: `, ground ${say.frequency(this.cfg.freqs.gnd)}` } : { text: '', say: '' };
        this.readback(f, pos, say.tx({ text: `cross ${rid}${twy ? ` at ${twy}` : ''}${rbGnd.text}`, say: `cross ${say.runway(rid)}${twy ? ` at ${say.taxiways([twy])}` : ''}${rbGnd.say}` }, T), other ? [{ err: `cross ${other}`, tx: say.tx({ text: `cross ${other}${rbGnd.text}`, say: `cross ${say.runway(other)}${rbGnd.say}` }, T), fix: say.tx(T, { text: `negative, cross runway ${rid}`, say: `negative, cross runway ${say.runway(rid)}` }) }] : [], errP, () => {
          if (gnd && f.freq === 'TWR') f.freq = 'GND';
        });
        f.clr.cross.add(rwy.ref);
        f.holdingFor = null;
        const resume = (f as unknown as { resume?: Stage }).resume ?? (f.isDep ? 'taxiOut' : 'taxiIn');
        this.setStage(f, resume);
        f.tTimer = this.time + 2.5;
        if (!auto) {
          this.addScore(15, `${f.cs} crossing`, f);
          const warn = this.checkCross(rwy);
          if (warn) this.alert('warn', `Crossing ${rid} with ${warn}`, f);
        }
        return true;
      }
      case 'luaw':
      case 'takeoff': {
        const end = f.rwyEnd!;
        if (id === 'takeoff' && !auto) {
          const w = this.checkTakeoff(f);
          if (w && /on the runway|not yet/.test(w)) {
            // the pilot sees it and refuses
            this.resolve(f, auto);
            this.atcSay(f, pos, say.tx(T, { text: `runway ${end.id}, cleared for takeoff`, say: `runway ${say.runway(end.id)}, cleared for takeoff` }), auto);
            this.pilotSay(f, say.tx(T, 'unable, traffic on the runway'), 1.4);
            this.incident('Separation error', `Takeoff clearance with ${w}`, 300, `to-${f.id}-${Math.floor(this.time / 30)}`, f);
            if (f.stage === 'reqDeparture') this.request(f, 'departure', 'TWR', `Ready ${end.id}`);
            return true;
          }
          if (w && /Wake/.test(w)) this.incident('Wake turbulence', `${f.cs}: ${w}`, 250, `wake-${f.id}`, f);
          if (w && /closed/.test(w)) {
            // the crew has heard the runway is closed
            this.resolve(f, auto);
            this.atcSay(f, pos, say.tx(T, { text: `runway ${end.id}, cleared for takeoff`, say: `runway ${say.runway(end.id)}, cleared for takeoff` }), auto);
            this.pilotSay(f, say.tx(T, `unable, we show ${end.id} closed`), 1.4);
            this.incident('Closed runway', `Takeoff clearance on a closed runway (${f.cs})`, 250, `toc-${f.id}-${Math.floor(this.time / 30)}`, f);
            if (f.stage === 'reqDeparture') this.request(f, 'departure', 'TWR', `Ready ${end.id}`);
            return true;
          }
          if (w && /Ground stop/.test(w)) {
            this.vip?.noteIncident();
            this.incident('Ground stop', `${f.cs} released during the ground stop for ${this.vip?.def.tel.text ?? 'the VIP'}`, 250, `gs-${f.id}`, f);
          }
        }
        this.resolve(f, auto);
        if (id === 'luaw') {
          this.atcSay(f, pos, say.tx(T, { text: `runway ${end.id}, line up and wait`, say: `runway ${say.runway(end.id)}, line up and wait` }), auto);
          const other = this.otherRunwayId(end.id);
          this.readback(f, pos, say.tx({ text: `line up and wait ${end.id}`, say: `line up and wait ${say.runway(end.id)}` }, T), other ? [{ err: `runway ${other}`, tx: say.tx({ text: `line up and wait ${other}`, say: `line up and wait ${say.runway(other)}` }, T), fix: say.tx(T, { text: `negative, runway ${end.id}, line up and wait`, say: `negative, runway ${say.runway(end.id)}, line up and wait` }) }] : [], errP);
          f.clr.luaw = true;
        } else {
          const sid = f.sid;
          const w = this.windTx();
          const hdgTx = sid ? { text: `fly heading ${say.headingText(sid.turnHdg)}`, say: `fly heading ${say.heading(sid.turnHdg)}` } : null;
          this.atcSay(f, pos, say.tx(T, { text: `runway ${end.id}`, say: `runway ${say.runway(end.id)}` }, hdgTx, w, 'cleared for takeoff'), auto);
          const other = this.otherRunwayId(end.id);
          this.readback(f, pos, say.tx({ text: `cleared for takeoff ${end.id}${hdgTx ? `, ${hdgTx.text}` : ''}`, say: `cleared for takeoff ${say.runway(end.id)}${hdgTx ? `, ${hdgTx.say}` : ''}` }, T), other ? [{ err: `runway ${other}`, tx: say.tx({ text: `cleared for takeoff ${other}`, say: `cleared for takeoff ${say.runway(other)}` }, T), fix: say.tx(T, { text: `negative, runway ${end.id}, cleared for takeoff`, say: `negative, runway ${say.runway(end.id)}, cleared for takeoff` }) }] : [], errP);
          f.clr.takeoff = true;
          if (!auto) this.addScore(30, `${f.cs} takeoff`, f);
        }
        if (f.stage === 'reqDeparture') {
          const entry = this.model.departureEntries(end).find((e) => {
            const h = this.model.nodes[e.hold];
            return dist(h.x, h.z, f.nx, f.nz) < 25;
          }) ?? this.model.departureEntries(end)[0];
          if (entry) {
            const p = new Path();
            p.push(f.nx, f.nz);
            p.append(entry.lineup);
            f.path = p;
            f.ps = 0;
          }
          this.setStage(f, 'lineup');
          f.tTimer = this.time + 2.5;
        } else if (f.stage === 'luaw' && id === 'takeoff') {
          f.tTimer = this.time + 2;
          this.beginTakeoff(f);
        }
        return true;
      }
      case 'abort': {
        f.abort = true;
        f.clr.takeoff = false;
        this.atcSay(f, pos, say.tx(T, 'cancel takeoff clearance, I say again, cancel takeoff clearance'), auto);
        this.pilotSay(f, say.tx('aborting', T), 1);
        return true;
      }
      case 'handoff': {
        this.resolve(f, auto);
        const depF = this.cfg.freqs.dep;
        const fac = this.cfg.depFacility;
        if (f.stage === 'goAround' && !f.handedOff) {
          // the controller also gives the missed approach instructions
          this.atcSay(f, pos, say.tx(T, 'fly runway heading, climb and maintain two thousand', { text: `contact ${fac} ${depF}`, say: `contact ${fac.toLowerCase()} ${say.frequency(depF)}` }), auto);
        } else {
          this.atcSay(f, pos, say.tx(T, { text: `contact ${fac} ${depF}`, say: `contact ${fac.toLowerCase()} ${say.frequency(depF)}` }), auto);
        }
        const wrongF = depF.slice(0, -1) + String((Number(depF.slice(-1)) + 2) % 10);
        this.readback(f, pos, say.tx({ text: `${fac.split(' ').pop()} ${depF}, good day`, say: `${fac.toLowerCase()} ${say.frequency(depF)}, good day` }, T), [{ err: wrongF, tx: say.tx({ text: `${depF === wrongF ? '' : ''}${fac.split(' ').pop()} ${wrongF}`, say: `${fac.toLowerCase()} ${say.frequency(wrongF)}` }, T), fix: say.tx(T, { text: `negative, ${depF}`, say: `negative, ${say.frequency(depF)}` }) }], errP * 0.5);
        f.handedOff = true;
        f.freq = 'DEP';
        if (f.stage === 'climb') {
          this.score.departures++;
          if (!auto) this.addScore(60, `${f.cs} handed off`, f);
        }
        return true;
      }
      case 'land': {
        this.resolve(f, auto);
        const end = f.rwyEnd!;
        const w = this.windTx();
        this.atcSay(f, pos, say.tx(T, w, { text: `runway ${end.id}, cleared to land`, say: `runway ${say.runway(end.id)}, cleared to land` }), auto);
        const other = this.otherRunwayId(end.id);
        this.readback(f, pos, say.tx({ text: `cleared to land ${end.id}`, say: `cleared to land ${say.runway(end.id)}` }, T), other ? [{ err: `runway ${other}`, tx: say.tx({ text: `cleared to land ${other}`, say: `cleared to land ${say.runway(other)}` }, T), fix: say.tx(T, { text: `negative, runway ${end.id}, cleared to land`, say: `negative, runway ${say.runway(end.id)}, cleared to land` }) }] : [], errP);
        f.clr.land = true;
        if (!auto) this.addScore(30, `${f.cs} landing clearance`, f);
        return true;
      }
      case 'birds':
        return this.wildlife.advise(f, auto);
      case 'continue': {
        (f as unknown as { continued?: boolean }).continued = true;
        if (f.req) f.req.nag = 0;
        this.atcSay(f, pos, say.tx(T, `${this.station('TWR')}, continue`), auto);
        this.pilotSay(f, say.tx('continue', T));
        return true;
      }
      case 'goaround': {
        this.atcSay(f, pos, say.tx(T, 'go around, fly runway heading, climb and maintain two thousand'), auto);
        this.pilotSay(f, say.tx('going around, runway heading, two thousand', T), 1.2);
        this.goAround(f, 'instructed', false);
        return true;
      }
      case 'toGround':
      case 'crossGround': {
        this.resolve(f, auto);
        const gndF = this.cfg.freqs.gnd;
        if (id === 'crossGround') {
          const rwy = this.model.runways.find((r) => r.ref === f.holdingFor)!;
          const rid = this.nearEndId(rwy, f.nx, f.nz);
          this.atcSay(f, pos, say.tx(T, { text: `cross runway ${rid}`, say: `cross runway ${say.runway(rid)}` }, { text: `contact ground ${gndF}`, say: `contact ground ${say.frequency(gndF)}` }), auto);
          this.readback(f, pos, say.tx({ text: `cross ${rid}, ground ${gndF}`, say: `cross ${say.runway(rid)}, ground ${say.frequency(gndF)}` }, T), [], 0);
          f.clr.cross.add(rwy.ref);
          f.holdingFor = null;
          // continue along the planned route until clear of the crossed runway
          const h = f.holds.find((hh) => hh.rwy === rwy.ref);
          const tail = f.type.length - f.type.noseGear + 6;
          let clearS = f.path ? f.path.length : 0;
          if (f.path && h && f.route) {
            // walk forward from the hold until outside rwy's zone
            for (let s = h.s + 5; s < f.path.length; s += 4) {
              const q = f.path.at(s);
              if (!rwy.inZone(q.x, q.z, -1)) {
                clearS = Math.min(f.path.length, s + tail);
                break;
              }
            }
          }
          f.clearS = clearS;
          this.setStage(f, 'crossing');
          f.tTimer = this.time + 2.5;
          if (!auto) {
            const warn = this.checkCross(rwy);
            if (warn) this.alert('warn', `Crossing ${rid} with ${warn}`, f);
          }
        } else {
          this.atcSay(f, pos, say.tx(T, { text: `contact ground ${gndF}`, say: `contact ground ${say.frequency(gndF)}` }), auto);
          this.readback(f, pos, say.tx({ text: `ground ${gndF}`, say: `ground ${say.frequency(gndF)}` }, T), [], 0);
          f.freq = 'GND';
          this.setStage(f, 'reqTaxiIn');
          const where = f.stand ? (f.stand.kind === 'gate' ? `gate ${f.stand.ref}` : 'the ramp') : 'the ramp';
          const landed = f.rwyEnd!.id;
          // the pilot calls ground a few seconds later
          f.req = null;
          this.pilotSay(f, say.tx(this.station('GND'), f.tel, { text: `clear of ${landed}, taxi to ${where}`, say: `clear of ${say.runway(landed)}, taxi to ${where.replace(f.stand?.ref ?? '#', this.gateSay(f.stand?.ref ?? ''))}` }), 4, () => {
            if (f.stage === 'reqTaxiIn' && !f.req) this.request(f, 'taxiIn', 'GND', `Taxi to ${f.stand?.ref ?? 'ramp'}`);
          });
        }
        if (!auto) this.addScore(20, `${f.cs} to ground`, f);
        return true;
      }
      case 'taxiIn': {
        const r = this.cachedRoute(f, 'in');
        this.routeCache.delete(f);
        if (!r) return false;
        this.resolve(f, auto);
        if (!f.stand) {
          const last = this.model.nodes[r.nodes[r.nodes.length - 1]];
          f.stand = last.stand ?? null;
          if (f.stand) this.occupy(f.stand, f);
        }
        f.route = r;
        const { path, holds } = this.routeToPath(r, f.nx, f.nz, 18);
        // stop a little short so the nose gear is on the stand mark
        f.path = path;
        f.ps = 0;
        f.holds = holds;
        f.vMax = Math.min(26, f.type.vTaxi * 1.45) * KT;
        f.atcHold = false;
        const hs = r.crossings.length ? this.crossId(r) : null;
        const where = f.stand?.kind === 'gate' ? `gate ${f.stand.ref}` : 'the ramp';
        this.atcSay(f, pos, say.tx(T, { text: `taxi to ${where} via ${r.names.join(', ')}`, say: `taxi to ${where.replace(f.stand?.ref ?? '#', this.gateSay(f.stand?.ref ?? ''))} via ${say.taxiways(r.names)}` }, hs ? { text: `hold short of runway ${hs}`, say: `hold short of runway ${say.runway(hs)}` } : null), auto);
        this.readback(f, pos, say.tx({ text: `${where} via ${r.names.join(', ')}${hs ? `, hold short ${hs}` : ''}`, say: `${where.replace(f.stand?.ref ?? '#', this.gateSay(f.stand?.ref ?? ''))} via ${say.taxiways(r.names)}${hs ? `, hold short ${say.runway(hs)}` : ''}` }, T), [], 0);
        this.setStage(f, 'taxiIn');
        f.tTimer = this.time + 2.5;
        f.lights.taxi = true;
        if (!auto) this.addScore(20, `${f.cs} taxi in`, f);
        return true;
      }
      case 'correct': {
        const rb = f.readback;
        if (!rb || rb.resolved) return false;
        rb.resolved = true;
        if (rb.error && rb.fix) {
          this.atcSay(f, rb.pos, rb.fix, auto);
          this.pilotSay(f, say.tx(rb.fix.text.replace(/^.*?negative, /i, '').replace(/\.$/, ''), T), 1.3);
          this.score.readbackCatches++;
          this.addScore(60, `Caught readback error (${rb.error})`, f);
          this.alert('good', `Good catch: ${rb.error}`, f);
        } else {
          this.atcSay(f, rb.pos, say.tx(T, 'verify readback'), auto);
          this.pilotSay(f, say.tx('we read back correctly', T), 1.3);
          this.addScore(-20, 'Unnecessary correction', f);
        }
        return true;
      }
    }
    return false;
  }

  private otherRunwayId(id: string): string | null {
    const m = id.match(/^(\d+)([LCR])$/);
    if (!m) return null;
    const o = m[2] === 'L' ? 'R' : m[2] === 'R' ? 'L' : null;
    if (!o) return null;
    const other = m[1] + o;
    return this.model.ends.has(other) ? other : null;
  }

  private readback(f: Flight, pos: Pos, good: Tx, errs: { err: string; tx: Tx; fix: Tx }[], p: number, then?: () => void) {
    const useErr = errs.length > 0 && this.isPlayer(pos) && this.rng.chance(p);
    const pick = useErr ? errs[this.rng.int(0, errs.length - 1)] : null;
    const tx = pick ? pick.tx : good;
    // the readback is on the frequency the instruction was given on
    const was = f.freq;
    f.freq = pos;
    this.pilotSay(f, tx, 1.0 + this.rng.range(0, 1.2), () => {
      then?.();
      if (!this.isPlayer(pos)) return;
      f.readback = { t: this.time, text: tx.text, error: pick ? pick.err : null, fix: pick ? pick.fix : null, pos, resolved: false };
    });
    if (was !== pos && was !== 'OFF') f.freq = was;
  }

  // ============================================================ crew automation & nags

  private automation() {
    for (const f of this.flights) {
      // missed readback errors
      const rb = f.readback;
      if (rb && !rb.resolved && this.time - rb.t > 14) {
        rb.resolved = true;
        if (rb.error) {
          this.score.readbackMisses++;
          this.incident('Missed readback', `${f.cs} read back “${rb.error}” – not corrected`, 150, `rb-${f.id}-${Math.floor(rb.t)}`, f);
        }
      }
      const r = f.req;
      if (!r || !r.heard || this.isPlayer(r.pos)) continue;
      const react = 3.5 + f.jitter * 4;
      if (this.time - r.t0 < react || this.time < f.autoAt) continue;
      f.autoAt = this.time + 1.5;
      this.autoDecide(f, r);
    }
  }

  private autoDecide(f: Flight, r: Request) {
    switch (r.kind) {
      case 'clearance':
        this.issue(f, 'clearance', true);
        return;
      case 'push':
        if (!this.checkPush(f)) this.issue(f, 'push', true);
        return;
      case 'taxi':
        this.issue(f, 'taxi', true);
        return;
      case 'cross': {
        const rwy = this.model.runways.find((x) => x.ref === f.holdingFor);
        if (rwy && !this.checkCross(rwy) && !this.arrivalWithin(rwy, 3.2 * NM)) this.issue(f, 'cross', true);
        return;
      }
      case 'departure': {
        const rwy = f.rwyEnd!.rwy;
        // let aircraft waiting to cross go first once they've waited a little
        if (this.crossersWaiting(rwy, 12)) return;
        if (!this.checkTakeoff(f) && this.arrivalTime(rwy) > this.departureTime(f) + 20 && !this.crossingPending(rwy)) this.issue(f, 'takeoff', true);
        return;
      }
      case 'landing':
        this.issue(f, 'land', true);
        return;
      case 'vacated':
        if (f.holdingFor) {
          const rwy = this.model.runways.find((x) => x.ref === f.holdingFor);
          if (rwy && !this.checkCross(rwy) && !this.arrivalWithin(rwy, 3 * NM)) this.issue(f, 'crossGround', true);
        } else this.issue(f, 'toGround', true);
        return;
      case 'taxiIn':
        this.issue(f, 'taxiIn', true);
        return;
      case 'handoff':
        if (f.alt > 220 || f.stage === 'goAround') this.issue(f, 'handoff', true);
        return;
    }
  }

  arrivalWithin(r: Runway, d: number) {
    return this.flights.some((g) => (g.stage === 'final' || g.stage === 'inbound') && g.rwyEnd?.rwy === r && g.navMode === 'loc' && g.distThr < d && g.distThr > -500);
  }

  /** Aircraft holding short to cross r that have been waiting at least `secs`. */
  private crossersWaiting(r: Runway, secs: number) {
    return this.flights.some((g) => (g.stage === 'vacated' || g.stage === 'holdCross') && g.holdingFor === r.ref && g.req?.heard && this.time - g.req.t0 > secs);
  }

  private crossingPending(r: Runway) {
    return this.flights.some((g) => (g.stage === 'crossing' || g.stage === 'vacated') && this.onRunwayBody(g, r));
  }

  private nags() {
    for (const f of this.flights) {
      const r = f.req;
      if (!r || !r.heard || !this.isPlayer(r.pos)) continue;
      if (r.kind === 'landing' || r.kind === 'handoff' || r.kind === 'vacated') continue;
      if (this.time - r.lastNag > 70) {
        r.lastNag = this.time;
        r.nag++;
        const what: Record<string, string> = {
          clearance: 'still waiting on our clearance',
          push: 'still ready to push',
          taxi: 'still ready to taxi',
          cross: `still holding short`,
          departure: 'still holding short, ready to go',
          taxiIn: 'still waiting for taxi',
        };
        this.pilotSay(f, say.tx(this.station(r.pos), f.tel, what[r.kind] ?? 'standing by'), 0.5);
      }
    }
    // LUAW too long
    for (const f of this.flights) {
      if (f.stage === 'luaw' && this.time - f.tStage > 90 && !(f as unknown as { luawNag?: boolean }).luawNag) {
        (f as unknown as { luawNag?: boolean }).luawNag = true;
        this.pilotSay(f, say.tx(this.station('TWR'), f.tel, { text: `still holding in position ${f.rwyEnd!.id}`, say: `still holding in position ${say.runway(f.rwyEnd!.id)}` }), 0.4);
      }
    }
  }
}

interface Seg {
  ax: number;
  az: number;
  bx: number;
  bz: number;
}

/** Fuselage, wing and tailplane lines of an aircraft parked nose-in at a stand. */
function standFootprint(st: Stand, span: number, len: number): Seg[] {
  const nx = st.nx, nz = st.nz; // out of the gate, towards the tail
  const px = -nz, pz = nx;
  const ox = st.gx + nx * 3.5, oz = st.gz + nz * 3.5; // nose tip
  const wc = len * 0.46, tc = len * 0.92;
  const hs = span * 0.17;
  return [
    { ax: ox, az: oz, bx: ox + nx * len, bz: oz + nz * len },
    { ax: ox + nx * wc - px * span / 2, az: oz + nz * wc - pz * span / 2, bx: ox + nx * wc + px * span / 2, bz: oz + nz * wc + pz * span / 2 },
    { ax: ox + nx * tc - px * hs, az: oz + nz * tc - pz * hs, bx: ox + nx * tc + px * hs, bz: oz + nz * tc + pz * hs },
  ];
}

function segGap(a: Seg, b: Seg): number {
  if (segIntersect(a.ax, a.az, a.bx, a.bz, b.ax, b.az, b.bx, b.bz)) return 0;
  return Math.min(
    pointSegment(a.ax, a.az, b.ax, b.az, b.bx, b.bz).d,
    pointSegment(a.bx, a.bz, b.ax, b.az, b.bx, b.bz).d,
    pointSegment(b.ax, b.az, a.ax, a.az, a.bx, a.bz).d,
    pointSegment(b.bx, b.bz, a.ax, a.az, a.bx, a.bz).d,
  );
}

function footprintGap(a: Seg[], b: Seg[]): number {
  let g = Infinity;
  for (const p of a) for (const q of b) g = Math.min(g, segGap(p, q));
  return g;
}

function cap(s: string) {
  return s
    .toLowerCase()
    .split(' ')
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : w))
    .join(' ');
}

export { NM, KT, FT, hdgVec };
