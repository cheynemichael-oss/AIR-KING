// Aircraft type performance + geometry used by both the simulation and the
// procedural 3D models. Dimensions are real-world (metres), speeds in knots.

export type WakeCat = 'SUPER' | 'HEAVY' | 'B757' | 'LARGE' | 'SMALL';
/** FAA JO 7110.65 same-runway separation categories. */
export type RwyCat = 'I' | 'II' | 'III';

export interface AircraftType {
  icao: string;
  name: string;
  /** used in traffic advisories, e.g. "Boeing 737" */
  spoken: string;
  wake: WakeCat;
  cat: RwyCat;
  length: number;
  span: number;
  height: number;
  fuse: number; // fuselage diameter
  wheelbase: number; // nose gear to main gear
  noseGear: number; // nose gear aft of the nose tip
  engines: { n: number; mount: 'wing' | 'tail' | 'prop' | 'nose'; dia: number; len: number; y: number[] };
  wing: { root: number; tip: number; sweep: number; dihedral: number; pos: number; high?: boolean; winglet?: 'blended' | 'sharklet' | 'raked' | 'none' };
  tail: { t?: boolean; fin: number; finChord: number; hspan: number };
  /** taxi, rotate, approach (Vref+5) speeds */
  vTaxi: number;
  vr: number;
  vapp: number;
  climbFpm: number;
  accel: number; // takeoff roll acceleration m/s^2
  decel: number; // landing rollout deceleration m/s^2
  props?: number; // propeller diameter if turboprop / piston
}

const T = (t: AircraftType) => t;

export const AIRCRAFT: Record<string, AircraftType> = {
  C172: T({
    icao: 'C172', name: 'Cessna 172 Skyhawk', spoken: 'Cessna', wake: 'SMALL', cat: 'I',
    length: 8.3, span: 11.0, height: 2.7, fuse: 1.1, wheelbase: 1.7, noseGear: 1.0,
    engines: { n: 1, mount: 'nose', dia: 0.9, len: 1.3, y: [0] },
    wing: { root: 1.6, tip: 1.1, sweep: 0, dihedral: 1.7, pos: 0.32, high: true, winglet: 'none' },
    tail: { fin: 1.6, finChord: 1.3, hspan: 3.4 },
    vTaxi: 10, vr: 55, vapp: 65, climbFpm: 700, accel: 1.6, decel: 1.6, props: 1.9,
  }),
  BE20: T({
    icao: 'BE20', name: 'King Air 200', spoken: 'King Air', wake: 'SMALL', cat: 'II',
    length: 13.4, span: 16.6, height: 4.5, fuse: 1.5, wheelbase: 4.6, noseGear: 1.6,
    engines: { n: 2, mount: 'prop', dia: 0.8, len: 2.6, y: [2.6] },
    wing: { root: 2.2, tip: 1.0, sweep: 2, dihedral: 6, pos: 0.4, winglet: 'none' },
    tail: { t: true, fin: 2.4, finChord: 2.0, hspan: 5.6 },
    vTaxi: 14, vr: 95, vapp: 105, climbFpm: 2000, accel: 2.2, decel: 1.8, props: 2.5,
  }),
  DH8D: T({
    icao: 'DH8D', name: 'Dash 8 Q400', spoken: 'Dash Eight', wake: 'LARGE', cat: 'III',
    length: 32.8, span: 28.4, height: 8.3, fuse: 2.7, wheelbase: 13.9, noseGear: 2.6,
    engines: { n: 2, mount: 'prop', dia: 1.3, len: 6.0, y: [4.1] },
    wing: { root: 3.2, tip: 1.6, sweep: 3, dihedral: 2.5, pos: 0.44, high: true, winglet: 'none' },
    tail: { t: true, fin: 5.2, finChord: 4.0, hspan: 8.6 },
    vTaxi: 16, vr: 115, vapp: 125, climbFpm: 2400, accel: 2.0, decel: 2.0, props: 4.1,
  }),
  E175: T({
    icao: 'E175', name: 'Embraer 175', spoken: 'Embraer', wake: 'LARGE', cat: 'III',
    length: 31.7, span: 26.0, height: 9.7, fuse: 3.0, wheelbase: 14.0, noseGear: 3.0,
    engines: { n: 2, mount: 'wing', dia: 1.6, len: 3.2, y: [5.1] },
    wing: { root: 5.0, tip: 1.6, sweep: 23, dihedral: 5, pos: 0.42, winglet: 'blended' },
    tail: { t: true, fin: 4.8, finChord: 4.2, hspan: 10 },
    vTaxi: 18, vr: 135, vapp: 130, climbFpm: 2500, accel: 1.9, decel: 2.1,
  }),
  B712: T({
    icao: 'B712', name: 'Boeing 717-200', spoken: 'Boeing 717', wake: 'LARGE', cat: 'III',
    length: 37.8, span: 28.5, height: 8.9, fuse: 3.4, wheelbase: 17.6, noseGear: 2.8,
    engines: { n: 2, mount: 'tail', dia: 1.6, len: 4.5, y: [2.6] },
    wing: { root: 6.0, tip: 1.5, sweep: 24, dihedral: 4, pos: 0.47, winglet: 'none' },
    tail: { t: true, fin: 4.7, finChord: 5.0, hspan: 12.2 },
    vTaxi: 18, vr: 135, vapp: 135, climbFpm: 2800, accel: 2.0, decel: 2.1,
  }),
  A320: T({
    icao: 'A320', name: 'Airbus A320', spoken: 'Airbus', wake: 'LARGE', cat: 'III',
    length: 37.6, span: 35.8, height: 11.8, fuse: 3.95, wheelbase: 12.6, noseGear: 5.0,
    engines: { n: 2, mount: 'wing', dia: 2.1, len: 4.4, y: [5.75] },
    wing: { root: 6.1, tip: 1.6, sweep: 25, dihedral: 5, pos: 0.38, winglet: 'sharklet' },
    tail: { fin: 5.9, finChord: 5.3, hspan: 12.45 },
    vTaxi: 18, vr: 145, vapp: 138, climbFpm: 2500, accel: 1.9, decel: 2.0,
  }),
  A21N: T({
    icao: 'A21N', name: 'Airbus A321neo', spoken: 'Airbus', wake: 'LARGE', cat: 'III',
    length: 44.5, span: 35.8, height: 11.8, fuse: 3.95, wheelbase: 16.9, noseGear: 5.0,
    engines: { n: 2, mount: 'wing', dia: 2.4, len: 4.8, y: [5.75] },
    wing: { root: 6.3, tip: 1.6, sweep: 25, dihedral: 5, pos: 0.4, winglet: 'sharklet' },
    tail: { fin: 5.9, finChord: 5.3, hspan: 12.45 },
    vTaxi: 18, vr: 150, vapp: 142, climbFpm: 2300, accel: 1.8, decel: 2.0,
  }),
  B738: T({
    icao: 'B738', name: 'Boeing 737-800', spoken: 'Boeing 737', wake: 'LARGE', cat: 'III',
    length: 39.5, span: 35.8, height: 12.5, fuse: 3.76, wheelbase: 15.6, noseGear: 3.6,
    engines: { n: 2, mount: 'wing', dia: 2.0, len: 4.2, y: [4.9] },
    wing: { root: 7.0, tip: 1.3, sweep: 25, dihedral: 6, pos: 0.4, winglet: 'blended' },
    tail: { fin: 6.3, finChord: 5.6, hspan: 14.3 },
    vTaxi: 18, vr: 150, vapp: 145, climbFpm: 2400, accel: 1.9, decel: 2.0,
  }),
  B39M: T({
    icao: 'B39M', name: 'Boeing 737 MAX 9', spoken: 'Boeing 737', wake: 'LARGE', cat: 'III',
    length: 42.2, span: 35.9, height: 12.3, fuse: 3.76, wheelbase: 17.2, noseGear: 3.6,
    engines: { n: 2, mount: 'wing', dia: 2.2, len: 4.5, y: [4.9] },
    wing: { root: 7.0, tip: 1.3, sweep: 25, dihedral: 6, pos: 0.41, winglet: 'raked' },
    tail: { fin: 6.3, finChord: 5.6, hspan: 14.3 },
    vTaxi: 18, vr: 152, vapp: 146, climbFpm: 2400, accel: 1.85, decel: 2.0,
  }),
  B752: T({
    icao: 'B752', name: 'Boeing 757-200', spoken: 'Boeing 757', wake: 'B757', cat: 'III',
    length: 47.3, span: 38.0, height: 13.6, fuse: 3.76, wheelbase: 18.3, noseGear: 4.2,
    engines: { n: 2, mount: 'wing', dia: 2.5, len: 5.0, y: [6.6] },
    wing: { root: 8.2, tip: 1.7, sweep: 25, dihedral: 5, pos: 0.4, winglet: 'blended' },
    tail: { fin: 7.0, finChord: 6.5, hspan: 15.2 },
    vTaxi: 18, vr: 145, vapp: 135, climbFpm: 3000, accel: 2.3, decel: 2.0,
  }),
  B763: T({
    icao: 'B763', name: 'Boeing 767-300', spoken: 'Boeing 767', wake: 'HEAVY', cat: 'III',
    length: 54.9, span: 47.6, height: 15.9, fuse: 5.03, wheelbase: 22.8, noseGear: 4.6,
    engines: { n: 2, mount: 'wing', dia: 2.9, len: 5.6, y: [7.8] },
    wing: { root: 10.0, tip: 2.2, sweep: 31, dihedral: 6, pos: 0.4, winglet: 'blended' },
    tail: { fin: 8.6, finChord: 8.0, hspan: 18.6 },
    vTaxi: 18, vr: 150, vapp: 140, climbFpm: 2200, accel: 1.8, decel: 1.9,
  }),
  B77W: T({
    icao: 'B77W', name: 'Boeing 777-300ER', spoken: 'Triple Seven', wake: 'HEAVY', cat: 'III',
    length: 73.9, span: 64.8, height: 18.5, fuse: 6.2, wheelbase: 31.2, noseGear: 5.8,
    engines: { n: 2, mount: 'wing', dia: 3.9, len: 7.3, y: [9.7] },
    wing: { root: 13.0, tip: 2.7, sweep: 31.6, dihedral: 6, pos: 0.4, winglet: 'raked' },
    tail: { fin: 9.2, finChord: 10.0, hspan: 21.5 },
    vTaxi: 17, vr: 165, vapp: 150, climbFpm: 2000, accel: 1.6, decel: 1.8,
  }),
  B789: T({
    icao: 'B789', name: 'Boeing 787-9', spoken: 'Dreamliner', wake: 'HEAVY', cat: 'III',
    length: 62.8, span: 60.1, height: 17.0, fuse: 5.77, wheelbase: 25.6, noseGear: 5.5,
    engines: { n: 2, mount: 'wing', dia: 3.3, len: 6.8, y: [9.3] },
    wing: { root: 11.0, tip: 2.0, sweep: 32, dihedral: 7, pos: 0.4, winglet: 'raked' },
    tail: { fin: 9.0, finChord: 9.0, hspan: 19.8 },
    vTaxi: 17, vr: 160, vapp: 145, climbFpm: 2200, accel: 1.7, decel: 1.85,
  }),
  A359: T({
    icao: 'A359', name: 'Airbus A350-900', spoken: 'Airbus', wake: 'HEAVY', cat: 'III',
    length: 66.8, span: 64.75, height: 17.05, fuse: 5.96, wheelbase: 28.6, noseGear: 6.0,
    engines: { n: 2, mount: 'wing', dia: 3.6, len: 7.0, y: [9.6] },
    wing: { root: 12.5, tip: 2.2, sweep: 31.9, dihedral: 6, pos: 0.4, winglet: 'blended' },
    tail: { fin: 9.4, finChord: 9.6, hspan: 19.0 },
    vTaxi: 17, vr: 160, vapp: 145, climbFpm: 2200, accel: 1.7, decel: 1.85,
  }),
  B744: T({
    icao: 'B744', name: 'Boeing 747-400F', spoken: 'Boeing 747', wake: 'HEAVY', cat: 'III',
    length: 70.7, span: 64.4, height: 19.4, fuse: 6.5, wheelbase: 25.6, noseGear: 6.2,
    engines: { n: 4, mount: 'wing', dia: 2.7, len: 5.5, y: [12.0, 21.0] },
    wing: { root: 14.0, tip: 3.0, sweep: 37.5, dihedral: 7, pos: 0.38, winglet: 'blended' },
    tail: { fin: 10.0, finChord: 11.0, hspan: 22.2 },
    vTaxi: 16, vr: 170, vapp: 155, climbFpm: 1800, accel: 1.5, decel: 1.8,
  }),
  A388: T({
    icao: 'A388', name: 'Airbus A380-800', spoken: 'Airbus Super', wake: 'SUPER', cat: 'III',
    length: 72.7, span: 79.75, height: 24.1, fuse: 7.1, wheelbase: 31.9, noseGear: 6.9,
    engines: { n: 4, mount: 'wing', dia: 3.0, len: 6.2, y: [15.4, 25.6] },
    wing: { root: 17.0, tip: 4.0, sweep: 33.5, dihedral: 6, pos: 0.37, winglet: 'blended' },
    tail: { fin: 11.0, finChord: 13.0, hspan: 30.4 },
    vTaxi: 15, vr: 155, vapp: 140, climbFpm: 1800, accel: 1.5, decel: 1.8,
  }),
};

/** FAA wake departure interval behind a departing aircraft (seconds), 7110.65 3-9-6 / 3-9-7. */
export function wakeDepartureInterval(lead: WakeCat, follow: WakeCat): number {
  if (lead === 'SUPER' && follow !== 'SUPER') return 180;
  if (lead === 'HEAVY' && (follow === 'LARGE' || follow === 'SMALL' || follow === 'B757')) return 120;
  if (lead === 'B757' && follow === 'SMALL') return 120;
  return 0;
}

/** Wake-based in-trail minimum on final in NM (FAA legacy categories). */
export function wakeArrivalNm(lead: WakeCat, follow: WakeCat): number {
  if (lead === 'SUPER') return follow === 'SUPER' ? 4 : follow === 'HEAVY' ? 6 : follow === 'SMALL' ? 8 : 7;
  if (lead === 'HEAVY') return follow === 'HEAVY' ? 4 : follow === 'SMALL' ? 6 : 5;
  if (lead === 'B757') return follow === 'SMALL' ? 5 : 4;
  return 3;
}
