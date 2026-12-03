// A polyline in the ground plane with arc-length parameterisation. Used for taxi
// routes, pushbacks, runway rolls and the 2D projection of flight paths.

export interface PathMark {
  /** arc length where the mark sits */
  s: number;
  kind: 'hold' | 'stop' | 'enterRwy' | 'exitRwy' | 'name';
  data?: unknown;
}

export class Path {
  readonly x: number[] = [];
  readonly z: number[] = [];
  readonly cum: number[] = [];
  /** speed limit (m/s) for the segment starting at each vertex */
  readonly vl: number[] = [];
  marks: PathMark[] = [];

  constructor(pts?: ArrayLike<number>) {
    if (pts) for (let i = 0; i + 1 < pts.length; i += 2) this.push(pts[i], pts[i + 1]);
  }

  get length() {
    return this.cum.length ? this.cum[this.cum.length - 1] : 0;
  }
  get count() {
    return this.x.length;
  }

  push(x: number, z: number, vlim = Infinity) {
    const n = this.x.length;
    if (n) {
      const d = Math.hypot(x - this.x[n - 1], z - this.z[n - 1]);
      if (d < 0.05) {
        this.vl[n - 1] = Math.min(this.vl[n - 1], vlim);
        return;
      }
      this.cum.push(this.cum[n - 1] + d);
    } else this.cum.push(0);
    this.x.push(x);
    this.z.push(z);
    this.vl.push(vlim);
  }

  vlimAt(s: number): number {
    if (this.x.length < 2) return Infinity;
    return this.vl[this.seg(s)] ?? Infinity;
  }

  /** Index of the segment containing arc length s. */
  seg(s: number): number {
    const c = this.cum;
    if (s <= 0) return 0;
    if (s >= c[c.length - 1]) return Math.max(0, c.length - 2);
    let lo = 0, hi = c.length - 1;
    while (hi - lo > 1) {
      const m = (lo + hi) >> 1;
      if (c[m] <= s) lo = m;
      else hi = m;
    }
    return lo;
  }

  at(s: number, out: { x: number; z: number; dx: number; dz: number } = { x: 0, z: 0, dx: 0, dz: -1 }) {
    const n = this.x.length;
    if (n === 0) return out;
    if (n === 1) {
      out.x = this.x[0];
      out.z = this.z[0];
      return out;
    }
    const i = this.seg(s);
    const L = this.cum[i + 1] - this.cum[i] || 1;
    const t = Math.min(1, Math.max(0, (s - this.cum[i]) / L));
    const dx = (this.x[i + 1] - this.x[i]) / L;
    const dz = (this.z[i + 1] - this.z[i]) / L;
    out.x = this.x[i] + (this.x[i + 1] - this.x[i]) * t;
    out.z = this.z[i] + (this.z[i + 1] - this.z[i]) * t;
    out.dx = dx;
    out.dz = dz;
    return out;
  }

  /** Largest turn angle (radians) between s and s+ahead. */
  turnAhead(s: number, ahead: number): number {
    const i0 = this.seg(s);
    let worst = 0;
    for (let i = i0 + 1; i < this.x.length - 1 && this.cum[i] < s + ahead; i++) {
      const ax = this.x[i] - this.x[i - 1], az = this.z[i] - this.z[i - 1];
      const bx = this.x[i + 1] - this.x[i], bz = this.z[i + 1] - this.z[i];
      const la = Math.hypot(ax, az), lb = Math.hypot(bx, bz);
      if (la < 1e-6 || lb < 1e-6) continue;
      const c = (ax * bx + az * bz) / (la * lb);
      const ang = Math.acos(Math.max(-1, Math.min(1, c)));
      // short segments are part of a smooth curve; weight by the distance to the vertex
      worst = Math.max(worst, ang);
    }
    return worst;
  }

  /** Distance along the path to the vertex with the sharpest turn ahead, plus its angle. */
  nextTurn(s: number, ahead: number, minAng = 0.35): { d: number; ang: number } | null {
    const i0 = this.seg(s);
    // accumulate heading change over a sliding 25 m window so curves made of many
    // short segments count as one turn
    for (let i = i0 + 1; i < this.x.length - 1 && this.cum[i] < s + ahead; i++) {
      let j = i;
      let total = 0;
      while (j < this.x.length - 1 && this.cum[j] - this.cum[i] < 25) {
        const ax = this.x[j] - this.x[j - 1], az = this.z[j] - this.z[j - 1];
        const bx = this.x[j + 1] - this.x[j], bz = this.z[j + 1] - this.z[j];
        total += Math.abs(Math.atan2(ax * bz - az * bx, ax * bx + az * bz));
        j++;
      }
      if (total >= minAng) return { d: this.cum[i] - s, ang: total };
    }
    return null;
  }

  /** Project a point; returns arc length of the closest point (searching from s0 forward if given). */
  project(px: number, pz: number, s0 = 0, window = Infinity): { s: number; d: number } {
    let best = Infinity, bestS = 0;
    const i0 = this.seg(s0);
    for (let i = i0; i < this.x.length - 1; i++) {
      if (this.cum[i] - s0 > window) break;
      const ax = this.x[i], az = this.z[i];
      const vx = this.x[i + 1] - ax, vz = this.z[i + 1] - az;
      const L2 = vx * vx + vz * vz || 1;
      let t = ((px - ax) * vx + (pz - az) * vz) / L2;
      t = Math.max(0, Math.min(1, t));
      const cx = ax + vx * t, cz = az + vz * t;
      const d = Math.hypot(px - cx, pz - cz);
      if (d < best) {
        best = d;
        bestS = this.cum[i] + Math.sqrt(L2) * t;
      }
    }
    return { s: bestS, d: best };
  }

  /** Copy of the sub-path [s0, s1]. */
  slice(s0: number, s1: number): Path {
    const p = new Path();
    const a = this.at(s0);
    p.push(a.x, a.z);
    for (let i = 0; i < this.x.length; i++) if (this.cum[i] > s0 && this.cum[i] < s1) p.push(this.x[i], this.z[i]);
    const b = this.at(s1);
    p.push(b.x, b.z);
    return p;
  }

  append(other: Path) {
    for (let i = 0; i < other.x.length; i++) this.push(other.x[i], other.z[i], other.vl[i]);
  }

  /** Flat [x0,z0,x1,z1,...] */
  flat(): number[] {
    const out: number[] = [];
    for (let i = 0; i < this.x.length; i++) out.push(this.x[i], this.z[i]);
    return out;
  }
}

/** Quadratic Bezier corner fillet from A through control C to B, appended to path. */
export function bezier(path: Path, ax: number, az: number, cx: number, cz: number, bx: number, bz: number, steps = 10) {
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const u = 1 - t;
    path.push(u * u * ax + 2 * u * t * cx + t * t * bx, u * u * az + 2 * u * t * cz + t * t * bz);
  }
}
