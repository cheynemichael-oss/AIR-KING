// A high-profile arrival: Air Force One, or another head of state's aircraft.
//
// The movement is known in advance, and the field works around it: approach
// clears the arrival stream either side of it, departures go on a ground stop
// from a few minutes before it lands until it is clear of the runway, and it
// parks on a remote ramp where the motorcade waits. A clean movement earns a
// bonus; a departure released into the ground stop, or a VIP sent around,
// costs.

import type { Airline } from '../data/airlines';
import { AIRCRAFT } from '../data/aircraft';
import type { RunwayEnd, Stand } from './airport';
import type { Flight } from './flight';
import type { Tx } from './say';
import type { ArrivalSlot, Sim } from './sim';
import type { Rng } from '../core/math';

interface VipDef {
  cs: string;
  tel: Tx;
  type: string;
  /** what the strip and briefing call the aircraft */
  typeName: string;
  who: string;
  airline: Airline;
  w: number;
}

const DEFS: VipDef[] = [
  {
    cs: 'AF1', tel: { text: 'Air Force One', say: 'Air Force One' }, type: 'B744', typeName: 'VC-25A (Boeing 747)', who: 'the President', w: 0.45,
    airline: { code: 'AF1', name: 'Air Force One', tel: 'Air Force', body: '#f3f5f7', belly: '#7fb3d8', tail: '#f3f5f7', accent: '#1b3b6f', style: 'belly' },
  },
  {
    cs: 'AF2', tel: { text: 'Air Force Two', say: 'Air Force Two' }, type: 'B752', typeName: 'C-32A (Boeing 757)', who: 'the Vice President', w: 0.25,
    airline: { code: 'AF2', name: 'Air Force Two', tel: 'Air Force', body: '#f3f5f7', belly: '#7fb3d8', tail: '#f3f5f7', accent: '#1b3b6f', style: 'belly' },
  },
  {
    cs: 'GAF001', tel: { text: 'German Air Force 001', say: 'German Air Force zero zero one' }, type: 'A359', typeName: 'Airbus A350', who: 'the German Chancellor', w: 0.15,
    airline: { code: 'GAF', name: 'German Air Force', tel: 'German Air Force', body: '#f4f5f6', belly: '#c9ced3', tail: '#f4f5f6', accent: '#d22f27', style: 'stripe' },
  },
  {
    cs: 'JAF001', tel: { text: 'Japanese Air Force 001', say: 'Japanese Air Force zero zero one' }, type: 'B77W', typeName: 'Boeing 777', who: 'the Prime Minister of Japan', w: 0.15,
    airline: { code: 'JAF', name: 'Japanese Air Force', tel: 'Japanese Air Force', body: '#f6f6f6', belly: '#f6f6f6', tail: '#f6f6f6', accent: '#c8102e', style: 'stripe' },
  },
];

/** Departures stop this long before the VIP lands (s). */
const STOP_BEFORE = 300;
/** No other arrivals this close either side of it (s). */
const CLEAR_BEFORE = 150;
const CLEAR_AFTER = 140;

export interface VipBrief {
  cs: string;
  tel: string;
  typeName: string;
  who: string;
  /** sim seconds */
  tLand: number;
  tStop: number;
  runway: string;
  stand: string;
}

export class VipMovement {
  readonly def: VipDef;
  readonly end: RunwayEnd;
  readonly stand: Stand;
  tLand: number;
  /** scheduled → warned (crew heads-up) → stopped (ground stop) → lifted → parked */
  stage: 'scheduled' | 'warned' | 'stopped' | 'lifted' | 'parked' = 'scheduled';
  private incidents = 0;

  /** Roll the dice for a VIP on this shift; null if none (or nowhere to park). */
  static plan(sim: Sim, chance: number | 'random', rng: Rng): VipMovement | null {
    const p = chance === 'random' ? rng.next() : chance / 100;
    if (!(p > 0) || !rng.chance(p) || !sim.arrEnds.length) return null;
    const shift = sim.shiftEnd;
    if (shift < 420) return null;
    // pick who, falling back to smaller aircraft if nothing can park the big ones
    let roll = rng.next();
    const pick = DEFS.find((d) => (roll -= d.w) < 0) ?? DEFS[0];
    const tries = [pick, ...DEFS.filter((d) => d !== pick).sort((a, b) => AIRCRAFT[a.type].span - AIRCRAFT[b.type].span)];
    for (const def of tries) {
      const type = AIRCRAFT[def.type];
      const stand = sim.vipStand(type);
      if (!stand) continue;
      const end = sim.arrEnds[0];
      const tLand = Math.min(shift - 200, Math.max(360, shift * rng.range(0.35, 0.62)));
      return new VipMovement(sim, def, end, stand, tLand);
    }
    return null;
  }

  private constructor(private sim: Sim, def: VipDef, end: RunwayEnd, stand: Stand, tLand: number) {
    this.def = def;
    this.end = end;
    this.stand = stand;
    this.tLand = tLand;
    const type = AIRCRAFT[def.type];
    // hold the remote ramp for it
    sim.occupy(stand, { cs: def.cs, type } as Flight);
    // approach clears the stream either side of it, on every arrival runway
    let push = tLand + CLEAR_AFTER;
    for (const sl of [...sim.slots].sort((a, b) => a.tThr - b.tThr)) {
      if (sl.tThr > tLand - CLEAR_BEFORE && sl.tThr < tLand + CLEAR_AFTER) {
        sl.tThr = push;
        push += 45;
      }
    }
    const slot: ArrivalSlot = {
      tSpawn: 0, tThr: tLand, end, entry: { w: 1, airline: undefined, types: [def.type], dests: ['KADW'] }, type, side: 1,
      callsign: { cs: def.cs, tel: def.tel, airline: def.airline }, origin: def.cs.startsWith('AF') ? 'KADW' : def.cs === 'GAF001' ? 'EDDB' : 'RJTT', stand, vip: true,
    };
    sim.slots.push(slot);
    sim.sequence(new Map());
    this.tLand = slot.tThr;
  }

  brief(): VipBrief {
    return { cs: this.def.cs, tel: this.def.tel.text, typeName: this.def.typeName, who: this.def.who, tLand: this.tLand, tStop: this.tLand - STOP_BEFORE, runway: this.end.id, stand: this.stand.ref };
  }

  /** The VIP flight, once approach has handed it over. */
  flight(): Flight | null {
    return this.sim.flights.find((f) => f.vip) ?? null;
  }

  /** Departures may not roll. */
  groundStop(): boolean {
    return this.stage === 'stopped';
  }

  noteIncident() {
    this.incidents++;
  }

  step() {
    const sim = this.sim;
    const t = sim.time;
    const f = this.flight();
    if (f) this.tLand = f.tThreshold;
    const tel = this.def.tel.text;
    switch (this.stage) {
      case 'scheduled':
        if (t >= this.tLand - STOP_BEFORE - 120) {
          this.stage = 'warned';
          sim.crewSay(`Heads up: ${tel} is about seven minutes out. Ground stop for departures in two minutes.`);
          sim.alert('info', `${tel} (${this.def.who}) lands runway ${this.end.id} in about 7 minutes. Departure ground stop in 2 minutes.`);
        }
        break;
      case 'warned':
        if (t >= this.tLand - STOP_BEFORE) {
          this.stage = 'stopped';
          sim.crewSay(`Ground stop is in effect. Nothing rolls until ${tel} is clear of the runway.`);
          sim.alert('warn', `Ground stop: no departures until ${tel} is clear of runway ${this.end.id}.`);
        }
        break;
      case 'stopped':
        if (f && (f.stage === 'vacated' || f.stage === 'reqTaxiIn' || f.stage === 'taxiIn' || f.stage === 'arrived')) {
          this.stage = 'lifted';
          sim.alert('good', `${tel} is clear of the runway. Ground stop lifted.`);
          sim.crewSay(`Ground stop's lifted, let's get them moving.`);
        }
        break;
      case 'lifted':
        if (f && f.stage === 'arrived') {
          this.stage = 'parked';
          if (!this.incidents) sim.addScore(300, `Clean VIP movement: ${tel}`, f);
          sim.alert('good', `${tel} is on the ramp with the motorcade.`, f);
        }
        break;
    }
  }
}
