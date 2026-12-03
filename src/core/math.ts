// Small math helpers shared by the sim and renderer.
//
// World frame: x = east (m), z = south (m), y = up (m, relative to field elevation).
// Headings are aviation style: radians, 0 = north, clockwise positive.

export const DEG = Math.PI / 180;
export const NM = 1852; // metres per nautical mile
export const FT = 0.3048;
export const KT = 0.514444; // m/s per knot
export const FPM = FT / 60; // m/s per ft/min
export const G = 9.80665;

export const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smoothstep = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/** Wrap angle to (-PI, PI]. */
export function wrapPi(a: number): number {
  a = (a + Math.PI) % (2 * Math.PI);
  if (a < 0) a += 2 * Math.PI;
  return a - Math.PI;
}
/** Wrap angle to [0, 2PI). */
export function wrap2Pi(a: number): number {
  a %= 2 * Math.PI;
  return a < 0 ? a + 2 * Math.PI : a;
}
export function wrap360(d: number): number {
  d %= 360;
  return d < 0 ? d + 360 : d;
}

/** Unit direction (dx, dz) for an aviation heading. */
export function hdgVec(h: number): [number, number] {
  return [Math.sin(h), -Math.cos(h)];
}
/** Aviation heading of a direction vector. */
export function vecHdg(dx: number, dz: number): number {
  return wrap2Pi(Math.atan2(dx, -dz));
}

export interface V2 {
  x: number;
  z: number;
}

export function dist2(ax: number, az: number, bx: number, bz: number) {
  const dx = ax - bx;
  const dz = az - bz;
  return dx * dx + dz * dz;
}
export function dist(ax: number, az: number, bx: number, bz: number) {
  return Math.sqrt(dist2(ax, az, bx, bz));
}

/** Distance from point P to segment AB, plus the parameter t of the closest point. */
export function pointSegment(px: number, pz: number, ax: number, az: number, bx: number, bz: number) {
  const vx = bx - ax;
  const vz = bz - az;
  const L2 = vx * vx + vz * vz;
  let t = L2 > 1e-9 ? ((px - ax) * vx + (pz - az) * vz) / L2 : 0;
  t = clamp(t, 0, 1);
  const cx = ax + vx * t;
  const cz = az + vz * t;
  return { d: Math.hypot(px - cx, pz - cz), t, cx, cz };
}

/** Segment-segment intersection; returns params (t,u) or null. */
export function segIntersect(
  ax: number, az: number, bx: number, bz: number,
  cx: number, cz: number, dx: number, dz: number,
): { t: number; u: number; x: number; z: number } | null {
  const rx = bx - ax, rz = bz - az, sx = dx - cx, sz = dz - cz;
  const den = rx * sz - rz * sx;
  if (Math.abs(den) < 1e-9) return null;
  const t = ((cx - ax) * sz - (cz - az) * sx) / den;
  const u = ((cx - ax) * rz - (cz - az) * rx) / den;
  if (t < 0 || t > 1 || u < 0 || u > 1) return null;
  return { t, u, x: ax + rx * t, z: az + rz * t };
}

export function pointInPoly(x: number, z: number, ring: ArrayLike<number>): boolean {
  let inside = false;
  const n = ring.length;
  for (let i = 0, j = n - 2; i < n; j = i, i += 2) {
    const xi = ring[i], zi = ring[i + 1], xj = ring[j], zj = ring[j + 1];
    if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
}

/** Seeded PRNG (mulberry32). */
export class Rng {
  private s: number;
  constructor(seed = 1) {
    this.s = seed >>> 0 || 1;
  }
  next(): number {
    let t = (this.s += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  range(a: number, b: number) {
    return a + (b - a) * this.next();
  }
  int(a: number, b: number) {
    return Math.floor(this.range(a, b + 1));
  }
  pick<T>(arr: readonly T[]): T {
    return arr[Math.floor(this.next() * arr.length)];
  }
  chance(p: number) {
    return this.next() < p;
  }
  weighted<T>(items: readonly { w: number; v: T }[]): T {
    let tot = 0;
    for (const it of items) tot += it.w;
    let r = this.next() * tot;
    for (const it of items) {
      r -= it.w;
      if (r <= 0) return it.v;
    }
    return items[items.length - 1].v;
  }
}

export function hash2(x: number, y: number): number {
  let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

export function fmtTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  return `${m}:${String(s % 60).padStart(2, '0')}`;
}
