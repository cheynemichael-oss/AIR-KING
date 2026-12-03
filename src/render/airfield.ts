import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { AirportConfig } from '../data/airports';
import type { AirportModel } from '../sim/airport';
import type { Environment } from './environment';
import type { WorldFrame } from './frame';
import { LightField } from './lights';
import {
  buildPavementMeshes,
  holdDirection,
  OrthoSampler,
  PaintBuilder,
  PaintColor,
  type PavementLayout,
  smoothPolyline,
  splitOutside,
} from './pavement';
import { buildRunways } from './runway';
import { buildAirfieldLights, updatePapi, type AirfieldLightInfo } from './airfieldLights';
import type { TerrainPatchData } from '../data/types';

/**
 * Everything on the airfield surface: runways, taxiways, aprons, paint, the
 * lighting system, jet bridges, windsocks and apron light masts.
 */
export class Airfield {
  readonly group = new THREE.Group();
  readonly lights = new LightField();
  private papi: AirfieldLightInfo;
  private socks: { pivot: THREE.Object3D; cone: THREE.Mesh }[] = [];
  private wind: { dir: number; kt: number; gust: number };

  constructor(
    readonly model: AirportModel,
    readonly cfg: AirportConfig,
    readonly frame: WorldFrame,
    readonly layout: PavementLayout,
    env: Environment,
    innerPatch: TerrainPatchData | undefined,
  ) {
    this.group.name = 'airfield';
    this.wind = { dir: cfg.wind.dir, kt: cfg.wind.kt, gust: cfg.wind.gust ?? 0 };
    const ortho = new OrthoSampler(innerPatch);
    const pave = buildPavementMeshes(layout, frame, env, ortho);
    this.group.add(pave.group);
    this.group.add(buildRunways(model, frame, env, { busyEnds: [...cfg.arrRunways] }));
    this.group.add(this.buildPaint(env));
    this.papi = buildAirfieldLights(model, cfg, frame, layout, this.lights);
    this.group.add(this.buildJetBridges());
    this.group.add(this.buildMasts());
    this.buildWindsocks();
    this.lights.build();
    this.group.add(this.lights.points);
  }

  // ------------------------------------------------------------------ paint

  private buildPaint(env: Environment): THREE.Mesh {
    const pb = new PaintBuilder(this.frame);
    const { model, layout } = this;
    const osm = model.osm;
    const N = osm.nodes;
    const onRwy = (x: number, z: number) => model.runways.some((r) => r.onRunway(x, z, 1.5));

    // taxiway centrelines (6 in nominal; drawn a touch wider so they read from the cab)
    for (const w of osm.ways) {
      if (w.k !== 'taxiway' && w.k !== 'taxilane') continue;
      const pts: number[] = [];
      for (const n of w.n) pts.push(N[2 * n], N[2 * n + 1]);
      const smooth = smoothPolyline(pts, 14);
      for (const run of splitOutside(smooth, onRwy)) pb.ribbon(run, 0.15, PaintColor.yellow);
    }
    // curved lead-on/lead-off lines through junctions
    const branches = new Map<number, { dx: number; dz: number }[]>();
    const addB = (a: number, b: number) => {
      const dx = N[2 * b] - N[2 * a], dz = N[2 * b + 1] - N[2 * a + 1];
      const L = Math.hypot(dx, dz);
      if (L < 1) return;
      let arr = branches.get(a);
      if (!arr) branches.set(a, (arr = []));
      arr.push({ dx: dx / L, dz: dz / L });
    };
    for (const w of osm.ways) {
      if (w.k !== 'taxiway' && w.k !== 'taxilane') continue;
      for (let i = 0; i + 1 < w.n.length; i++) {
        addB(w.n[i], w.n[i + 1]);
        addB(w.n[i + 1], w.n[i]);
      }
    }
    for (const [n, arr] of branches) {
      if (arr.length < 3) continue;
      const x = N[2 * n], z = N[2 * n + 1];
      if (onRwy(x, z)) continue;
      for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
          const a = arr[i], b = arr[j];
          const cos = a.dx * b.dx + a.dz * b.dz;
          // the turn from branch a into branch b is (pi - angle between them)
          if (cos < -0.8 || cos > 0.55) continue;
          const R = 16;
          const ax = x + a.dx * R, az = z + a.dz * R, bx = x + b.dx * R, bz = z + b.dz * R;
          const pts: number[] = [];
          for (let k = 0; k <= 8; k++) {
            const t = k / 8, u = 1 - t;
            pts.push(u * u * ax + 2 * u * t * x + t * t * bx, u * u * az + 2 * u * t * z + t * t * bz);
          }
          for (const run of splitOutside(pts, onRwy)) pb.ribbon(run, 0.15, PaintColor.yellow);
        }
      }
    }
    // runway holding position markings: two solid + two dashed lines, dashes on the runway side
    for (const n of model.nodes) {
      if (!n.hold) continue;
      const dir = holdDirection(model, n);
      if (!dir) continue;
      const [dx, dz] = dir;
      const px = -dz, pz = dx;
      const hw = (layout.nodeW.get(n.id) ?? 23) / 2 + 0.5;
      for (const [off, dashed] of [
        [-0.9, false],
        [-0.3, false],
        [0.3, true],
        [0.9, true],
      ] as [number, boolean][]) {
        const cx = n.x + dx * off, cz = n.z + dz * off;
        pb.bar(cx - px * hw, cz - pz * hw, cx + px * hw, cz + pz * hw, 0.15, PaintColor.yellow, dashed ? 0.9 : 0, dashed ? 1.8 : 0);
      }
      // enhanced centreline: a dashed line either side of the centreline for 45 m before the hold
      for (const side of [-1, 1]) {
        const ox = px * side * 0.4, oz = pz * side * 0.4;
        pb.bar(n.x - dx * 46 + ox, n.z - dz * 46 + oz, n.x - dx * 1.5 + ox, n.z - dz * 1.5 + oz, 0.08, PaintColor.yellow, 2.74, 3.66);
      }
    }
    // stand lead-in lines and stop bars
    for (const st of model.stands) {
      if (st.kind !== 'gate') continue;
      const J = model.nodes[st.junction];
      const stopD = 3.5 + 6;
      const sx = st.gx + st.nx * 3, sz = st.gz + st.nz * 3;
      pb.bar(J.x, J.z, sx, sz, 0.1, PaintColor.yellow);
      const bx = st.gx + st.nx * stopD, bz = st.gz + st.nz * stopD;
      pb.bar(bx - st.nz * 2.2, bz + st.nx * 2.2, bx + st.nz * 2.2, bz - st.nx * 2.2, 0.15, PaintColor.yellow);
      // curved turn-ins from the taxilane in both directions
      let tdx = 0, tdz = 0;
      for (const eid of J.edges) {
        const e = model.edges[eid];
        if (e.kind === 'stand' || e.kind === 'runway') continue;
        const o = model.nodes[model.edgeOther(e, J.id)];
        const L = Math.hypot(o.x - J.x, o.z - J.z);
        if (L > 1) {
          tdx = (o.x - J.x) / L;
          tdz = (o.z - J.z) / L;
          break;
        }
      }
      if (tdx || tdz) {
        const R = Math.min(22, st.depth * 0.45);
        for (const sgn of [-1, 1]) {
          const ax = J.x + tdx * R * sgn, az = J.z + tdz * R * sgn;
          const ex = J.x - st.nx * R, ez = J.z - st.nz * R;
          const pts: number[] = [];
          for (let k = 0; k <= 8; k++) {
            const t = k / 8, u = 1 - t;
            pts.push(u * u * ax + 2 * u * t * J.x + t * t * ex, u * u * az + 2 * u * t * J.z + t * t * ez);
          }
          pb.ribbon(pts, 0.1, PaintColor.yellow);
        }
      }
    }
    return pb.build(env);
  }

  // -------------------------------------------------------- jet bridges, masts

  private buildJetBridges(): THREE.Object3D {
    const bridges = (this.model.osm as unknown as { jetBridges?: number[][] }).jetBridges ?? [];
    const parts: THREE.BufferGeometry[] = [];
    const legs: THREE.BufferGeometry[] = [];
    const tmp = new THREE.Object3D();
    for (const b of bridges) {
      const n = b.length / 2;
      if (n < 2) continue;
      let total = 0;
      for (let i = 0; i < n - 1; i++) total += Math.hypot(b[2 * i + 2] - b[2 * i], b[2 * i + 3] - b[2 * i + 1]);
      if (total < 6 || total > 90) continue;
      let acc = 0;
      for (let i = 0; i < n - 1; i++) {
        const ax = b[2 * i], az = b[2 * i + 1], bx = b[2 * i + 2], bz = b[2 * i + 3];
        const L = Math.hypot(bx - ax, bz - az);
        if (L < 0.8) continue;
        // floor slopes from the terminal (5 m) down to the aircraft door (~3.6 m)
        const h0 = 5 - (1.4 * acc) / total, h1 = 5 - (1.4 * (acc + L)) / total;
        acc += L;
        const y0 = this.frame.y(ax, az, h0), y1 = this.frame.y(bx, bz, h1);
        const g = new THREE.BoxGeometry(L + 0.6, 2.9, 2.6);
        g.translate(0, 1.45, 0);
        tmp.position.set((ax + bx) / 2, (y0 + y1) / 2, (az + bz) / 2);
        tmp.rotation.set(0, -Math.atan2(bz - az, bx - ax), Math.atan2(y1 - y0, L), 'YZX');
        tmp.updateMatrix();
        g.applyMatrix4(tmp.matrix);
        parts.push(g);
      }
      // rotunda at the terminal end, drive column near the aircraft end
      const rx = b[0], rz = b[1];
      const rot = new THREE.CylinderGeometry(2.2, 2.2, 3.2, 12);
      rot.translate(rx, this.frame.y(rx, rz, 5 + 1.6), rz);
      parts.push(rot);
      const ex = b[2 * n - 2], ez = b[2 * n - 1];
      const px = b[2 * n - 4], pz = b[2 * n - 3];
      const L = Math.hypot(ex - px, ez - pz) || 1;
      const cx = ex - ((ex - px) / L) * 6, cz = ez - ((ez - pz) / L) * 6;
      const gy = this.frame.y(cx, cz, 0);
      const leg = new THREE.BoxGeometry(0.7, 3.4, 0.7);
      leg.translate(cx, gy + 1.7, cz);
      legs.push(leg);
      const bogie = new THREE.BoxGeometry(2.6, 0.7, 1.2);
      bogie.rotateY(-Math.atan2(ez - pz, ex - px));
      bogie.translate(cx, gy + 0.35, cz);
      legs.push(bogie);
    }
    const group = new THREE.Group();
    group.name = 'jetbridges';
    if (parts.length) {
      const geo = mergeGeometries(parts.map((g) => g.toNonIndexed()));
      const mat = new THREE.MeshStandardMaterial({ color: 0xb9bcbf, roughness: 0.55, metalness: 0.35 });
      group.add(new THREE.Mesh(geo, mat));
    }
    if (legs.length) {
      const geo = mergeGeometries(legs.map((g) => g.toNonIndexed()));
      group.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x55585c, roughness: 0.8 })));
    }
    for (const g of [...parts, ...legs]) g.dispose();
    return group;
  }

  private buildMasts(): THREE.Object3D {
    const geos: THREE.BufferGeometry[] = [];
    for (const p of this.layout.apronPoles) {
      const y = this.frame.y(p.x, p.z, 0);
      const pole = new THREE.CylinderGeometry(0.22, 0.38, 26, 6);
      pole.translate(p.x, y + 13, p.z);
      geos.push(pole.toNonIndexed());
      const head = new THREE.BoxGeometry(3.6, 0.6, 0.8);
      head.translate(p.x, y + 26.1, p.z);
      geos.push(head.toNonIndexed());
    }
    const group = new THREE.Group();
    if (geos.length) {
      const m = new THREE.Mesh(mergeGeometries(geos), new THREE.MeshStandardMaterial({ color: 0x8a8d90, roughness: 0.6, metalness: 0.5 }));
      m.name = 'apronMasts';
      group.add(m);
    }
    return group;
  }

  // ---------------------------------------------------------------- windsocks

  private buildWindsocks() {
    const model = this.model;
    const sites: [number, number][] = [...model.osm.windsocks];
    if (!sites.length) {
      // one near each landing threshold, off the runway on the left side
      const ends = new Set([...this.cfg.arrRunways, ...this.cfg.depRunways]);
      for (const r of model.runways) {
        for (const e of [r.a, r.b]) {
          if (!ends.has(e.id) && model.runways.length > 1) continue;
          for (const lat of [-(r.width / 2 + 95), r.width / 2 + 95, -(r.width / 2 + 140)]) {
            const u = e.dispM + 280;
            const x = e.x + e.ux * u - e.uz * lat, z = e.z + e.uz * u + e.ux * lat;
            if (this.layout.paved(x, z) || model.runways.some((o) => o.inZone(x, z, -10))) continue;
            sites.push([x, z]);
            break;
          }
        }
      }
    }
    const stripes = document.createElement('canvas');
    stripes.width = 256;
    stripes.height = 8;
    const g = stripes.getContext('2d')!;
    for (let i = 0; i < 5; i++) {
      g.fillStyle = i % 2 === 0 ? '#ff5a12' : '#f2f2ee';
      g.fillRect((i * 256) / 5, 0, 256 / 5 + 1, 8);
    }
    const tex = new THREE.CanvasTexture(stripes);
    tex.colorSpace = THREE.SRGBColorSpace;
    // narrow end (top) streams downwind, the mouth sits at the pole
    const coneGeo = new THREE.CylinderGeometry(0.25, 0.45, 3.6, 14, 1, true);
    // map the stripe texture along the sock: cylinder v runs along its height
    const uv = coneGeo.attributes.uv as THREE.BufferAttribute;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getY(i), uv.getX(i));
    coneGeo.rotateZ(-Math.PI / 2); // axis along +x
    coneGeo.translate(1.8, 0, 0);
    const coneMat = new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.9 });
    const poleMat = new THREE.MeshStandardMaterial({ color: 0xe8e8e4, roughness: 0.7 });
    for (const [x, z] of sites) {
      const y = this.frame.y(x, z, 0);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 6.2, 6), poleMat);
      pole.position.set(x, y + 3.1, z);
      this.group.add(pole);
      const pivot = new THREE.Object3D();
      pivot.position.set(x, y + 6.1, z);
      const cone = new THREE.Mesh(coneGeo, coneMat);
      pivot.add(cone);
      this.group.add(pivot);
      this.socks.push({ pivot, cone });
      // lit at night
      this.lights.add(x, y + 6.6, z, [2.2, 2.0, 1.7], 0.9, 0, 0, 0);
    }
  }

  setWind(dir: number, kt: number, gust = 0) {
    this.wind = { dir, kt, gust };
  }

  update(time: number, night: number, camera: THREE.PerspectiveCamera, viewportH: number) {
    this.lights.update(time, night, camera, viewportH);
    // windsocks stream downwind; a 15 kt wind fills the sock
    const w = this.wind;
    const gust = w.gust > w.kt ? (w.gust - w.kt) * (0.5 + 0.5 * Math.sin(time * 0.7) * Math.sin(time * 0.23 + 1)) : 0;
    const kt = w.kt + gust;
    const lift = Math.min(1, kt / 15);
    const toward = ((w.dir + 180) * Math.PI) / 180; // true heading the sock points to
    for (const s of this.socks) {
      const flutter = Math.sin(time * 3.1 + s.pivot.position.x) * 0.06 * lift;
      s.pivot.rotation.set(0, 0, 0);
      // +x of the cone points along heading `toward` (heading: 0 = -z, clockwise)
      s.pivot.rotation.y = Math.PI / 2 - toward + flutter;
      s.cone.rotation.z = -(1 - lift) * 1.25 + Math.sin(time * 2.3) * 0.03;
      s.cone.scale.set(0.75 + 0.25 * lift, 1, 1);
    }
  }

  /** Called once the eye position is known. */
  setEye(eye: THREE.Vector3) {
    updatePapi(this.papi, this.lights, eye);
    this.lights.commit();
  }
}
