import * as THREE from 'three';
import type { AirportOsm, BuildingData } from '../data/types';
import type { WorldFrame } from './frame';
import { facadeTextures } from './textures';
import { LightField, LightKind } from './lights';
import { hash2, pointInPoly } from '../core/math';

// Extruded OpenStreetMap buildings, merged into one mesh per facade style so
// the whole city (Manhattan included, from Newark) costs a handful of draw calls.

type Style = 'office' | 'glass' | 'residential' | 'industrial' | 'hangar' | 'parking';
const STYLES: Style[] = ['office', 'glass', 'residential', 'industrial', 'hangar', 'parking'];
/** texture tile size in metres (width, height) */
const TILE: Record<Style, [number, number]> = {
  office: [36, 28],
  glass: [32, 28],
  residential: [26, 22],
  industrial: [56, 28],
  hangar: [48, 48],
  parking: [64, 24],
};

export interface BuildingOptions {
  tower: { x: number; z: number };
  /** draw distant buildings (city skylines) */
  far: boolean;
  /** pixels per radian at the default field of view (for size culling) */
  pixelScale: number;
}

interface Buf {
  pos: number[];
  nor: number[];
  uv: number[];
  col: number[];
}
const newBuf = (): Buf => ({ pos: [], nor: [], uv: [], col: [] });

function area(p: ArrayLike<number>) {
  let a = 0;
  for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) a += p[j] * p[i + 1] - p[i] * p[j + 1];
  return a / 2;
}

function hexColor(s: string | undefined): THREE.Color | null {
  if (!s) return null;
  try {
    const c = new THREE.Color();
    c.setStyle(s.trim().toLowerCase(), THREE.SRGBColorSpace);
    return c;
  } catch {
    return null;
  }
}

function styleOf(b: BuildingData, a: number): Style | null {
  switch (b.k) {
    case 'terminal':
      return 'glass';
    case 'hangar':
      return 'hangar';
    case 'parking':
      return 'parking';
    case 'industrial':
      return 'industrial';
    case 'residential':
      return 'residential';
    case 'tower':
      return 'office';
    case 'roof':
      return null;
    default:
      if (b.h >= 40) return 'glass';
      if (a > 2500 && b.h < 22) return 'industrial';
      if (b.h < 11 && a < 400) return 'residential';
      return 'office';
  }
}

export class Buildings {
  readonly group = new THREE.Group();
  readonly lights = new LightField();
  private facadeMats: THREE.MeshStandardMaterial[] = [];
  count = 0;

  constructor(osm: AirportOsm, frame: WorldFrame, opts: BuildingOptions) {
    this.group.name = 'buildings';
    const walls = new Map<Style, Buf>();
    for (const s of STYLES) walls.set(s, newBuf());
    const roofs = newBuf();
    const tw = opts.tower;
    const tmpC = new THREE.Color();

    for (let bi = 0; bi < osm.buildings.length; bi++) {
      const b = osm.buildings[bi];
      const p = b.p;
      if (p.length < 6) continue;
      // centroid / extent
      let cx = 0, cz = 0;
      const n = p.length / 2;
      for (let i = 0; i < p.length; i += 2) (cx += p[i]), (cz += p[i + 1]);
      cx /= n;
      cz /= n;
      let rad = 0;
      for (let i = 0; i < p.length; i += 2) rad = Math.max(rad, Math.hypot(p[i] - cx, p[i + 1] - cz));
      const dist = Math.hypot(cx - tw.x, cz - tw.z);
      // the tower we stand in is drawn separately
      if (dist < 40 && (pointInPoly(tw.x, tw.z, p) || dist < 15)) continue;
      const h = Math.max(2.5, b.h);
      // size culling: skip what would be a pixel or two even through binoculars
      const px = (Math.max(h, rad * 0.6) * opts.pixelScale) / Math.max(1, dist);
      if (dist > 2500 && px < 2.6) continue;
      if (!opts.far && dist > 6000 && h < 120) continue;
      const a = Math.abs(area(p));
      const style = styleOf(b, a);
      // ground: lowest point under the footprint so nothing floats
      let g = Infinity;
      for (let i = 0; i < p.length; i += 2) g = Math.min(g, frame.ground(p[i], p[i + 1]));
      g = Math.min(g, frame.ground(cx, cz));
      const drop = frame.drop(cx, cz);
      const base = g - drop;
      const yBot = b.mh > 0 ? base + b.mh : base - 2;
      const yTop = base + h;
      // colour: OSM facade colour or a gentle per-building variation
      const v = hash2(bi, 7);
      const fc = hexColor((b as { fc?: string }).fc);
      const tint: [number, number, number] = fc
        ? (() => {
            const L = fc.r * 0.3 + fc.g * 0.59 + fc.b * 0.11 || 1;
            const k = 0.75 / L;
            return [0.45 + 0.55 * Math.min(1.6, fc.r * k), 0.45 + 0.55 * Math.min(1.6, fc.g * k), 0.45 + 0.55 * Math.min(1.6, fc.b * k)];
          })()
        : [0.82 + v * 0.3, 0.82 + v * 0.28, 0.8 + v * 0.26];
      const rings = [p, ...(b.hl ?? [])];
      if (style) {
        const buf = walls.get(style)!;
        const [tW, tH] = TILE[style];
        const uOff = Math.floor(hash2(bi, 3) * 16) / 16;
        const vOff = Math.floor(hash2(bi, 5) * 8) * 0.125;
        for (let r = 0; r < rings.length; r++) {
          const ring = rings[r];
          const ccw = area(ring) > 0;
          // outer ring normals point out, hole normals point into the hole
          const outSign = (ccw ? 1 : -1) * (r === 0 ? 1 : -1);
          let u = 0;
          const m = ring.length / 2;
          for (let i = 0; i < m; i++) {
            const j = (i + 1) % m;
            const ax = ring[2 * i], az = ring[2 * i + 1], bx = ring[2 * j], bz = ring[2 * j + 1];
            const L = Math.hypot(bx - ax, bz - az);
            if (L < 0.05) continue;
            // in x/z with z south, a ccw ring (positive shoelace area) has its outside on the left of travel
            const nx = (-(bz - az) / L) * -outSign, nz = ((bx - ax) / L) * -outSign;
            const u0 = u / tW + uOff, u1 = (u + L) / tW + uOff;
            const v0 = (yBot - base) / tH + vOff, v1 = (yTop - base) / tH + vOff;
            const quad = [
              [ax, yBot, az, u0, v0],
              [bx, yBot, bz, u1, v0],
              [bx, yTop, bz, u1, v1],
              [ax, yBot, az, u0, v0],
              [bx, yTop, bz, u1, v1],
              [ax, yTop, az, u0, v1],
            ];
            // default winding faces (-tz, tx); flip when the outside is the other way
            const flip = outSign > 0;
            const order = flip ? [0, 2, 1, 3, 5, 4] : [0, 1, 2, 3, 4, 5];
            for (const k of order) {
              const q = quad[k];
              buf.pos.push(q[0], q[1], q[2]);
              buf.nor.push(nx, 0, nz);
              buf.uv.push(q[3], q[4]);
              buf.col.push(tint[0], tint[1], tint[2]);
            }
            u += L;
          }
        }
      }
      // roof
      const rc = hexColor((b as { rc?: string }).rc);
      const rv = hash2(bi, 11);
      if (rc) tmpC.copy(rc).multiplyScalar(0.8);
      else if (style === 'residential') tmpC.setRGB(0.14 + rv * 0.12, 0.12 + rv * 0.08, 0.11 + rv * 0.06);
      else if (style === 'glass' || style === 'hangar' || b.k === 'roof') tmpC.setRGB(0.42 + rv * 0.2, 0.43 + rv * 0.2, 0.44 + rv * 0.2);
      else tmpC.setRGB(0.24 + rv * 0.22, 0.24 + rv * 0.21, 0.24 + rv * 0.2);
      const contour: THREE.Vector2[] = [];
      for (let i = 0; i < p.length; i += 2) contour.push(new THREE.Vector2(p[i], p[i + 1]));
      const holes = (b.hl ?? []).map((hr) => {
        const o: THREE.Vector2[] = [];
        for (let i = 0; i < hr.length; i += 2) o.push(new THREE.Vector2(hr[i], hr[i + 1]));
        return o;
      });
      let tris: number[][] = [];
      try {
        tris = THREE.ShapeUtils.triangulateShape(contour, holes);
      } catch {
        tris = [];
      }
      const all = [...contour, ...holes.flat()];
      for (const t of tris) {
        // three's triangulation follows the contour winding; we want +y facing
        const A = all[t[0]], B = all[t[1]], C = all[t[2]];
        const cross = (B.x - A.x) * (C.y - A.y) - (B.y - A.y) * (C.x - A.x);
        const tri = cross < 0 ? [A, B, C] : [A, C, B];
        for (const q of tri) {
          roofs.pos.push(q.x, yTop, q.y);
          roofs.nor.push(0, 1, 0);
          roofs.uv.push(0, 0);
          roofs.col.push(tmpC.r, tmpC.g, tmpC.b);
        }
      }
      if (b.k === 'roof' && style === null) {
        // canopy: thin slab edge
        const m = p.length / 2;
        for (let i = 0; i < m; i++) {
          const j = (i + 1) % m;
          const ax = p[2 * i], az = p[2 * i + 1], bx = p[2 * j], bz = p[2 * j + 1];
          for (const [x, y, z] of [
            [ax, yTop - 0.8, az],
            [bx, yTop - 0.8, bz],
            [bx, yTop, bz],
            [ax, yTop - 0.8, az],
            [bx, yTop, bz],
            [ax, yTop, az],
          ]) {
            roofs.pos.push(x, y, z);
            roofs.nor.push(0, 0, 0);
            roofs.uv.push(0, 0);
            roofs.col.push(tmpC.r * 0.8, tmpC.g * 0.8, tmpC.b * 0.8);
          }
        }
      }
      // obstruction lights on tall structures
      if (h >= 45 && dist < 30000) {
        const blink = h >= 100;
        const kind = blink ? LightKind.obstruction : LightKind.steady;
        const phase = hash2(bi, 19);
        if (rad > 25) {
          for (let i = 0; i < Math.min(p.length, 8); i += 2) {
            this.lights.add(p[i], yTop + 1.5, p[i + 1], [2.2, 0.1, 0.05], 1.6, kind, phase, 0);
          }
        } else this.lights.add(cx, yTop + 2, cz, [2.2, 0.1, 0.05], 1.8, kind, phase, 0);
      }
      this.count++;
    }

    // ---- meshes
    const mk = (buf: Buf) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(buf.pos, 3));
      g.setAttribute('normal', new THREE.Float32BufferAttribute(buf.nor, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(buf.uv, 2));
      g.setAttribute('color', new THREE.Float32BufferAttribute(buf.col, 3));
      g.computeBoundingSphere();
      return g;
    };
    STYLES.forEach((s, si) => {
      const buf = walls.get(s)!;
      if (!buf.pos.length) return;
      const tex = facadeTextures(s, si + 1);
      const mat = new THREE.MeshStandardMaterial({
        map: tex.map,
        emissiveMap: tex.emissive,
        emissive: new THREE.Color(1, 0.9, 0.75),
        emissiveIntensity: 0,
        vertexColors: true,
        roughness: s === 'glass' ? 0.25 : 0.85,
        metalness: s === 'glass' ? 0.55 : s === 'hangar' ? 0.35 : 0.05,
      });
      tex.map.anisotropy = 8;
      tex.emissive.anisotropy = 8;
      this.facadeMats.push(mat);
      const mesh = new THREE.Mesh(mk(buf), mat);
      mesh.name = `buildings_${s}`;
      mesh.frustumCulled = false;
      this.group.add(mesh);
    });
    if (roofs.pos.length) {
      // canopy edges have zero normals: give them horizontal ones from the geometry
      const g = mk(roofs);
      const nor = g.attributes.normal as THREE.BufferAttribute;
      const pos = g.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < nor.count; i += 3) {
        if (nor.getY(i) !== 0) continue;
        const ax = pos.getX(i), az = pos.getZ(i), bx = pos.getX(i + 1), bz = pos.getZ(i + 1);
        const L = Math.hypot(bx - ax, bz - az) || 1;
        for (let k = 0; k < 3; k++) nor.setXYZ(i + k, (bz - az) / L, 0, -(bx - ax) / L);
      }
      const mesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, metalness: 0.05, side: THREE.DoubleSide }));
      mesh.name = 'roofs';
      mesh.frustumCulled = false;
      this.group.add(mesh);
    }
    this.lights.build();
    this.group.add(this.lights.points);
  }

  update(time: number, night: number, camera: THREE.PerspectiveCamera, viewportH: number) {
    this.lights.update(time, night, camera, viewportH);
    const k = Math.max(0, night - 0.05) * 0.38;
    for (const m of this.facadeMats) m.emissiveIntensity = k;
  }
}

/** The tower's own shaft (seen when looking down through the glass) and its base building. */
export function towerShaft(x: number, z: number, groundY: number, floorY: number, radius: number): THREE.Group {
  const g = new THREE.Group();
  g.name = 'towerShaft';
  const H = floorY - groundY;
  const concrete = new THREE.MeshStandardMaterial({ color: 0xbdb8ae, roughness: 0.85 });
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.62, radius * 0.8, H - 0.6, 12), concrete);
  shaft.position.set(x, groundY + (H - 0.6) / 2, z);
  g.add(shaft);
  // junction level under the cab (equipment floor)
  const junction = new THREE.Mesh(new THREE.CylinderGeometry(radius * 1.02, radius * 0.7, 4.5, 8), concrete);
  junction.position.set(x, floorY - 2.9, z);
  g.add(junction);
  // base building
  const base = new THREE.Mesh(new THREE.BoxGeometry(radius * 7, 9, radius * 5), new THREE.MeshStandardMaterial({ color: 0xa9a49b, roughness: 0.9 }));
  base.position.set(x + radius * 2.2, groundY + 4.5, z + radius * 1.2);
  g.add(base);
  return g;
}
