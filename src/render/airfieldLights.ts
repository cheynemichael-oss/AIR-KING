import type { AirportConfig } from '../data/airports';
import type { AirportModel, Runway, RunwayEnd } from '../sim/airport';
import type { WorldFrame } from './frame';
import { LightField, LightKind } from './lights';
import { holdDirection, PAVE_LIFT, type PavementLayout } from './pavement';

// Airfield lighting to FAA AC 150/5340-30 layouts: runway edge, threshold/end,
// centreline and touchdown zone lights, approach lighting (ALSF-2 / MALSR with
// sequenced flashers), PAPI, taxiway centreline/edge lights and runway guard
// lights at every hold line.

type RGB = [number, number, number];
export const LIGHT = {
  white: [2.7, 2.45, 2.0] as RGB,
  whiteBlue: [2.4, 2.5, 2.8] as RGB,
  yellow: [2.7, 1.75, 0.35] as RGB,
  green: [0.35, 2.7, 1.0] as RGB,
  taxiGreen: [0.25, 2.3, 0.75] as RGB,
  red: [2.9, 0.22, 0.12] as RGB,
  blue: [0.3, 0.55, 2.9] as RGB,
  amber: [2.7, 1.3, 0.15] as RGB,
  flood: [2.5, 2.05, 1.45] as RGB,
};

export interface AirfieldLightInfo {
  /** light indices of the PAPI units, for per-frame colour updates */
  papi: { idx: number; x: number; y: number; z: number; angle: number }[];
}

export function buildAirfieldLights(model: AirportModel, cfg: AirportConfig, frame: WorldFrame, layout: PavementLayout, lf: LightField): AirfieldLightInfo {
  const info: AirfieldLightInfo = { papi: [] };
  const big = cfg.difficulty !== 'easy';
  const arrEnds = cfg.arrRunways.map((id) => model.ends.get(id)).filter(Boolean) as RunwayEnd[];
  const depEnds = cfg.depRunways.map((id) => model.ends.get(id)).filter(Boolean) as RunwayEnd[];
  const flowEnd = (r: Runway): RunwayEnd => {
    const a = arrEnds.find((e) => e.rwy === r);
    if (a) return a;
    const d = depEnds.find((e) => e.rwy === r);
    if (d) return d;
    // inactive runway: light it for the direction closest to the flow
    const ref = arrEnds[0] ?? depEnds[0];
    if (!ref) return r.a;
    return r.a.ux * ref.ux + r.a.uz * ref.uz >= 0 ? r.a : r.b;
  };
  const pt = (e: RunwayEnd, u: number, v: number): [number, number] => {
    // u along the landing direction from the physical end, v to the pilot's right
    return [e.x + e.ux * u - e.uz * v, e.z + e.uz * u + e.ux * v];
  };
  const add = (x: number, z: number, h: number, c: RGB, size: number, kind = 0, phase = 0, day = 0.08) =>
    lf.add(x, frame.y(x, z, h), z, c, size, kind, phase, day);

  for (const r of model.runways) {
    const E = flowEnd(r);
    const active = arrEnds.some((e) => e.rwy === r) || depEnds.some((e) => e.rwy === r);
    const dim = active ? 1 : 0.55;
    const sc = (c: RGB): RGB => [c[0] * dim, c[1] * dim, c[2] * dim];
    const L = r.length;
    const hw = r.width / 2;
    const isArr = arrEnds.includes(E);

    // edge lights every 60 m, yellow over the last 600 m, red before a displaced threshold
    const n = Math.max(2, Math.round(L / 60));
    for (let i = 0; i <= n; i++) {
      const u = (L * i) / n;
      let c = LIGHT.white;
      if (L - u < 600 && r.width >= 30) c = LIGHT.yellow;
      if (u < E.dispM - 1) c = LIGHT.red;
      for (const side of [-1, 1]) {
        const [x, z] = pt(E, u, side * (hw + 0.9));
        add(x, z, 0.4, sc(c), 0.9);
      }
    }
    // threshold (green) and runway end (red) bars, 3 m spacing
    const bar = (u: number, c: RGB, e: RunwayEnd) => {
      for (let v = -hw + 1; v <= hw - 1 + 1e-3; v += 3) {
        const [x, z] = pt(e, u, v);
        add(x, z, 0.25, sc(c), 1.0);
      }
    };
    bar(E.dispM, LIGHT.green, E);
    bar(0, LIGHT.red, E.other);
    if (E.other.dispM > 1) bar(E.other.dispM, LIGHT.green, E.other);

    // centreline lights (15 m) on precision runways at the big airports
    if (big && r.width >= 40 && L > 2000) {
      for (let u = 7.5; u < L; u += 15) {
        const rem = L - u;
        let c = LIGHT.whiteBlue;
        if (rem < 300) c = LIGHT.red;
        else if (rem < 900) c = Math.round((u - 7.5) / 15) % 2 === 0 ? LIGHT.red : LIGHT.whiteBlue;
        const [x, z] = pt(E, u, 0.6);
        add(x, z, PAVE_LIFT + 0.08, sc(c), 0.5, 0, 0, 0.05);
      }
    }
    // touchdown zone lights on the landing runway
    if (big && isArr && r.width >= 40) {
      for (let t = 30; t <= 900 && E.dispM + t < L / 2; t += 30) {
        for (const side of [-1, 1]) {
          for (let k = 0; k < 3; k++) {
            const [x, z] = pt(E, E.dispM + t, side * (11 + k * 1.5));
            add(x, z, PAVE_LIFT + 0.08, LIGHT.whiteBlue, 0.45, 0, 0, 0.05);
          }
        }
      }
    }
  }

  // approach lights and PAPI for the landing runway(s)
  arrEnds.forEach((E, i) => {
    const thr = E.dispM;
    const alsf2 = big && i === 0;
    const pole = (u: number, v: number, c: RGB, size: number, kind = 0, phase = 0, day = 0.1) => {
      const [x, z] = pt(E, u, v);
      // approach lights stand on frangible masts that keep them roughly level with the threshold
      const g = frame.ground(x, z);
      const h = Math.max(0.6, -g + 0.6);
      add(x, z, h, c, size, kind, phase, day);
    };
    const bar = (dist: number, halfW: number, step: number, c: RGB) => {
      for (let v = -halfW; v <= halfW + 1e-3; v += step) pole(thr - dist, v, c, 1.0);
    };
    if (alsf2) {
      for (let k = 1; k <= 24; k++) {
        const dist = k * 30.48;
        bar(dist, 2.1, 1.05, LIGHT.white);
        if (k <= 9) {
          // red side-row bars in the inner 1000 ft
          for (const side of [-1, 1]) for (let j = 0; j < 3; j++) pole(thr - dist, side * (11 + j * 1.5), LIGHT.red, 0.9);
        }
      }
      // 500 ft and 1000 ft crossbars
      for (const side of [-1, 1]) {
        for (let j = 0; j < 4; j++) pole(thr - 152.4, side * (3.2 + j * 1.5), LIGHT.white, 1.0);
        for (let j = 0; j < 8; j++) pole(thr - 304.8, side * (3.2 + j * 1.5), LIGHT.white, 1.0);
      }
      // sequenced flashers from 1000 ft to 2400 ft
      for (let k = 0; k < 15; k++) {
        const dist = 731.5 - k * 30.48;
        pole(thr - dist, 0, LIGHT.whiteBlue, 1.6, LightKind.rabbit, (k / 15) * 0.9, 0.55);
      }
    } else {
      // MALSR: steady bars to 1400 ft, crossbar at 1000 ft, RAIL beyond
      for (let k = 1; k <= 7; k++) bar(k * 60.96, 2.1, 1.05, LIGHT.white);
      for (const side of [-1, 1]) for (let j = 0; j < 4; j++) pole(thr - 304.8, side * (3.2 + j * 1.5), LIGHT.white, 1.0);
      for (let k = 0; k < 5; k++) {
        const dist = 731.5 - k * 60.96;
        pole(thr - dist, 0, LIGHT.whiteBlue, 1.6, LightKind.rabbit, (k / 5) * 0.9, 0.55);
      }
    }
    // PAPI: four boxes on the left, abeam the aiming point
    const hw = E.rwy.width / 2;
    const angles = [3.5, 3.17, 2.83, 2.5];
    for (let k = 0; k < 4; k++) {
      const [x, z] = pt(E, thr + 305, -(hw + 15 + k * 9));
      const y = frame.y(x, z, 0.9);
      const idx = lf.add(x, y, z, LIGHT.red, 0.8, 0, 0, 0.25);
      info.papi.push({ idx, x, y, z, angle: angles[k] });
    }
  });

  // ---- taxiway lights
  const onRunway = (x: number, z: number, m: number) => model.runways.some((r) => r.onRunway(x, z, m));
  for (const s of layout.segs) {
    if (s.kind === 'stopway') continue;
    const dx = s.bx - s.ax, dz = s.bz - s.az;
    const L = Math.hypot(dx, dz);
    if (L < 1) continue;
    const ux = dx / L, uz = dz / L;
    // centreline (inset, green) on the big airports
    if (big && s.kind === 'taxiway') {
      const step = 30;
      for (let t = (L % step) / 2; t <= L; t += step) {
        const x = s.ax + ux * t, z = s.az + uz * t;
        if (onRunway(x, z, 2)) continue;
        // lead-off lights alternate green/yellow inside the runway safety area
        const zone = model.runways.some((r) => r.inZone(x, z, 4));
        const c = zone && Math.round(t / step) % 2 === 0 ? LIGHT.yellow : LIGHT.taxiGreen;
        add(x, z, PAVE_LIFT + 0.06, c, 0.42, 0, 0, 0.03);
      }
    }
    // blue edge lights, skipped where the edge opens onto other pavement
    const step = s.kind === 'taxiway' ? 55 : 45;
    for (let t = step / 2; t <= L; t += step) {
      for (const side of [-1, 1]) {
        const ex = s.ax + ux * t - uz * side * (s.w / 2 + 1), ez = s.az + uz * t + ux * side * (s.w / 2 + 1);
        const ox = s.ax + ux * t - uz * side * (s.w / 2 + 4), oz = s.az + uz * t + ux * side * (s.w / 2 + 4);
        if (layout.paved(ox, oz) || onRunway(ex, ez, 8)) continue;
        add(ex, ez, 0.35, LIGHT.blue, 0.6, 0, 0, 0.04);
      }
    }
  }

  // runway guard lights (wig-wags) at every hold line
  for (const n of model.nodes) {
    if (!n.hold) continue;
    const dir = holdDirection(model, n);
    if (!dir) continue;
    const [dx, dz] = dir;
    const w = (layout.nodeW.get(n.id) ?? 23) / 2 + 3;
    const px = -dz, pz = dx;
    add(n.x + px * w, n.z + pz * w, 0.9, LIGHT.amber, 0.7, LightKind.wigwag, 0, 0.6);
    add(n.x - px * w, n.z - pz * w, 0.9, LIGHT.amber, 0.7, LightKind.wigwag, 0.5, 0.6);
  }

  // high-mast apron floodlights
  for (const p of layout.apronPoles) {
    for (const o of [-1.2, 1.2]) add(p.x + o, p.z, 26, LIGHT.flood, 2.2, 0, 0, 0);
  }
  return info;
}

/** PAPI colours as seen from the eye position (white above each unit's angle, red below). */
export function updatePapi(info: AirfieldLightInfo, lf: LightField, eye: { x: number; y: number; z: number }) {
  for (const p of info.papi) {
    const d = Math.hypot(eye.x - p.x, eye.z - p.z);
    const el = (Math.atan2(eye.y - p.y, d) * 180) / Math.PI;
    const c = el > p.angle ? LIGHT.white : LIGHT.red;
    lf.setColor(p.idx, c[0], c[1], c[2]);
  }
}
