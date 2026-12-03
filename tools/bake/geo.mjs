// Geodesy helpers for the bake pipeline.
//
// The game world is a local tangent plane centred on the airport reference point:
//   x = metres east, z = metres SOUTH (three.js convention: -z is north), y = up.
// We use an azimuthal-equidistant projection on the unit sphere, scaled by the
// ellipsoid's meridional (M) and prime-vertical (N) radii at the origin, so local
// distances are ellipsoid-accurate and far mountains keep correct bearings.

const A = 6378137.0;
const F = 1 / 298.257223563;
const E2 = F * (2 - F);
const D2R = Math.PI / 180;

export function makeProjection(lat0, lon0) {
  const p0 = lat0 * D2R;
  const l0 = lon0 * D2R;
  const s = Math.sin(p0);
  const w = Math.sqrt(1 - E2 * s * s);
  const N = A / w;
  const M = (A * (1 - E2)) / (w * w * w);
  const sinP0 = Math.sin(p0);
  const cosP0 = Math.cos(p0);

  function toXZ(lat, lon) {
    const p = lat * D2R;
    const dl = lon * D2R - l0;
    const sinP = Math.sin(p);
    const cosP = Math.cos(p);
    const cosC = sinP0 * sinP + cosP0 * cosP * Math.cos(dl);
    const c = Math.acos(Math.max(-1, Math.min(1, cosC)));
    const k = c < 1e-12 ? 1 : c / Math.sin(c);
    const xu = k * cosP * Math.sin(dl);
    const yu = k * (cosP0 * sinP - sinP0 * cosP * Math.cos(dl));
    return [xu * N, -yu * M];
  }

  function toLatLon(x, z) {
    const xu = x / N;
    const yu = -z / M;
    const rho = Math.hypot(xu, yu);
    if (rho < 1e-15) return [lat0, lon0];
    const c = rho;
    const sinC = Math.sin(c);
    const cosC = Math.cos(c);
    const p = Math.asin(cosC * sinP0 + (yu * sinC * cosP0) / rho);
    const l = l0 + Math.atan2(xu * sinC, rho * cosP0 * cosC - yu * sinP0 * sinC);
    return [p / D2R, l / D2R];
  }

  return { toXZ, toLatLon, N, M };
}

// Web-mercator pixel coordinates (256 px tiles)
export function lonToPx(lon, z) {
  return ((lon + 180) / 360) * 256 * 2 ** z;
}
export function latToPx(lat, z) {
  const r = lat * D2R;
  return ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * 256 * 2 ** z;
}

export function round1(v) {
  return Math.round(v * 10) / 10;
}
