// Shared wording and colours for the strips, the scopes and the HUD.
import type { Flight, Sim } from '../sim/sim';
import { NM } from '../core/math';

export const POS_COLOR: Record<string, string> = {
  CD: '#b98cff',
  GND: '#3ddc84',
  TWR: '#5ad1ff',
  DEP: '#8fa3b8',
  APP: '#8fa3b8',
  OFF: '#5d6b79',
};

export const POS_NAME: Record<string, string> = {
  CD: 'Clearance',
  GND: 'Ground',
  TWR: 'Local',
};

/** Short strip status, as a controller would mark it. */
export function statusOf(f: Flight): string {
  const rwy = f.rwyEnd?.id ?? '';
  switch (f.stage) {
    case 'parked':
      return 'PROPOSED';
    case 'reqClearance':
      return 'IFR REQ';
    case 'cleared':
      return 'CLEARED';
    case 'reqPush':
      return 'PUSH REQ';
    case 'pushing':
      return 'PUSHING';
    case 'startup':
      return 'START';
    case 'reqTaxi':
      return 'TAXI REQ';
    case 'taxiOut':
      return f.atcHold ? 'HOLDING' : `TAXI ${rwy}`;
    case 'holdCross':
      return `HOLD SHORT ${f.holdingFor ?? ''}`;
    case 'reqDeparture':
      return `READY ${rwy}`;
    case 'lineup':
      return 'LINE UP';
    case 'luaw':
      return `LUAW ${rwy}`;
    case 'takeoff':
      return 'ROLLING';
    case 'climb':
      return f.handedOff ? 'DEPARTED' : 'AIRBORNE';
    case 'inbound':
      return `${(f.distThr / NM).toFixed(0)} NM`;
    case 'final':
      return f.clr.land ? `CLRD ${rwy}` : `FINAL ${(f.distThr / NM).toFixed(1)}`;
    case 'rollout':
      return 'ROLLOUT';
    case 'vacated':
      return f.holdingFor ? `HOLD SHORT ${f.holdingFor}` : 'CLEAR';
    case 'crossing':
      return 'CROSSING';
    case 'reqTaxiIn':
      return 'TAXI REQ';
    case 'taxiIn':
      return f.atcHold ? 'HOLDING' : f.stand?.kind === 'gate' ? `TO ${f.stand.ref}` : 'TO RAMP';
    case 'arrived':
      return 'IN';
    case 'goAround':
      return 'GO AROUND';
    default:
      return '';
  }
}

/** Is the flight waiting for something from the player right now? */
export function awaiting(sim: Sim, f: Flight): boolean {
  return !!(f.req && f.req.heard && sim.isPlayer(f.req.pos));
}

export function waitColor(sec: number): string {
  if (sec < 20) return '#3ddc84';
  if (sec < 45) return '#ffb020';
  return '#ff5a5f';
}

/** "B738/M" style type and wake. */
export function typeWake(f: { type: Flight['type'] }): string {
  const w = f.type.wake === 'SUPER' ? 'J' : f.type.wake === 'HEAVY' ? 'H' : f.type.wake === 'SMALL' ? 'S' : f.type.wake === 'B757' ? 'B' : 'M';
  return `${f.type.icao}/${w}`;
}

export function clockText(utcMs: number, utcOffset: number) {
  const d = new Date(utcMs + utcOffset * 3600e3);
  const hh = String(d.getUTCHours()).padStart(2, '0');
  const mm = String(d.getUTCMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

export function zuluText(utcMs: number) {
  const d = new Date(utcMs);
  return `${String(d.getUTCHours()).padStart(2, '0')}${String(d.getUTCMinutes()).padStart(2, '0')}Z`;
}

export function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}
