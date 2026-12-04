import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { carpetTexture, ceilingTexture, laminateTexture, canvas } from './textures';

/**
 * The tower cab: an octagonal room of outward-slanted glass sitting on top of the
 * tower shaft. Local frame: origin at the floor centre, the AIR KING's (Local
 * Control) position faces local -z. The group is placed/rotated into the world.
 */

export interface CabSpec {
  apothem: number; // centre to window face (m)
  sides: number;
}

export interface CabPost {
  name: string;
  /** standing spot in cab-local coordinates */
  x: number;
  z: number;
  /** facing (radians, local heading 0 = -z) */
  facing: number;
  face: number;
}

export const SILL = 1.02;
export const GLASS_TOP = 3.3;
export const CEILING = 3.5;
export const CONSOLE_H = 0.92;
export const CONSOLE_D = 0.82;
export const EYE = 1.68;
const SLANT = (15 * Math.PI) / 180;

export class TowerCab {
  readonly group = new THREE.Group();
  readonly spec: CabSpec;
  readonly screens: Record<'strips' | 'radar' | 'info', THREE.Mesh> = {} as never;
  readonly ambientScreens: THREE.Mesh[] = [];
  readonly posts: CabPost[] = [];
  readonly walkRadius: number;
  readonly playerSpot: THREE.Vector3;
  readonly sunLightTarget = new THREE.Object3D();
  readonly interiorLights: THREE.PointLight[] = [];
  private ceilingPanels: THREE.MeshStandardMaterial;
  private glassUniforms = {
    uTint: { value: new THREE.Color(0.012, 0.02, 0.018) },
    uReflect: { value: new THREE.Color(0.06, 0.065, 0.07) },
    /** rain on the glass, 0..1, and the light the drops pick up from outside */
    uRain: { value: 0 },
    uTime: { value: 0 },
    uDropLight: { value: new THREE.Color(0.6, 0.65, 0.7) },
  };
  private shadeMeshes: THREE.Mesh[] = [];
  /** per-pane sunshade state: face normal, distance from the AIR KING's eye to the glass, current drop */
  private shades: { mesh: THREE.Mesh; bar: THREE.Mesh; nx: number; nz: number; i: number; drop: number; want: number; idle: number }[] = [];
  readonly lightGun: THREE.Group;
  readonly binoculars: THREE.Group;
  readonly coffeeSpot: THREE.Vector3;
  readonly stairSpot: THREE.Vector3;
  readonly supervisorSpot: THREE.Vector3;

  constructor(spec: CabSpec) {
    this.spec = spec;
    const a = spec.apothem;
    const N = spec.sides;
    const Rc = a / Math.cos(Math.PI / N);
    this.walkRadius = a - CONSOLE_D - 0.75;
    this.playerSpot = new THREE.Vector3(0, 0, -(a - CONSOLE_D - 0.38));

    const matFrame = new THREE.MeshStandardMaterial({ color: 0x1f2328, roughness: 0.5, metalness: 0.6 });
    const matHem = new THREE.MeshStandardMaterial({ color: 0x2a2e33, roughness: 0.8 });
    const matFloor = new THREE.MeshStandardMaterial({ map: carpetTexture(), roughness: 0.95 });
    (matFloor.map as THREE.Texture).repeat.set(6, 6);
    const ceilTex = ceilingTexture();
    ceilTex.repeat.set(8, 8);
    const matCeil = new THREE.MeshStandardMaterial({ map: ceilTex, roughness: 0.95, side: THREE.DoubleSide });
    const matConsoleTop = new THREE.MeshStandardMaterial({ map: laminateTexture('#454b54'), roughness: 0.55, metalness: 0.1 });
    const matConsoleFront = new THREE.MeshStandardMaterial({ color: 0x2b3036, roughness: 0.7 });
    // Tower glass is tinted and anti-reflective: it should never throw a
    // specular hotspot from the cab's own lamps, so it gets its own unlit shader.
    const matGlass = new THREE.ShaderMaterial({
      uniforms: this.glassUniforms,
      vertexShader: /* glsl */ `
        varying vec3 vN;
        varying vec3 vW;
        varying vec3 vL;
        void main() {
          vec4 w = modelMatrix * vec4(position, 1.0);
          vW = w.xyz;
          vL = position;
          vN = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uTint;
        uniform vec3 uReflect;
        uniform float uRain;
        uniform float uTime;
        uniform vec3 uDropLight;
        varying vec3 vN;
        varying vec3 vW;
        varying vec3 vL;
        float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        // beads of water sitting on the pane: x = coverage, y = bright rim
        vec2 beads(vec2 uv, float dens, float amount) {
          vec2 id = floor(uv * dens);
          vec2 f = fract(uv * dens) - 0.5;
          if (h(id + 0.37) > amount) return vec2(0.0);
          vec2 o = (vec2(h(id + 3.1), h(id + 7.7)) - 0.5) * 0.55;
          float r = 0.1 + 0.22 * h(id + 1.3);
          float d = length((f - o) * vec2(1.0, 0.8));
          float m = smoothstep(r, r * 0.55, d);
          return vec2(m, smoothstep(r * 0.35, r, d) * m);
        }
        // drops running down the glass, each leaving a short wet trail
        vec2 runs(vec2 uv, float t, float amount) {
          float col = floor(uv.x * 9.0);
          if (h(vec2(col, 4.2)) > amount * 0.8) return vec2(0.0);
          float sp = 0.18 + 0.25 * h(vec2(col, 1.9));
          float head = 1.0 - fract(t * sp + h(vec2(col, 8.3)));
          float x = fract(uv.x * 9.0) - 0.5 + sin(uv.y * 9.0 + col) * 0.06;
          float y = uv.y / 2.4 - head;
          float drop = smoothstep(0.16, 0.08, length(vec2(x, y * 4.0)));
          float trail = smoothstep(0.05, 0.0, abs(x)) * smoothstep(0.0, 0.02, y) * smoothstep(0.35, 0.0, y) * 0.5;
          return vec2(max(drop, trail), drop * 0.8);
        }
        void main() {
          vec3 V = normalize(cameraPosition - vW);
          float c = abs(dot(normalize(vN), V));
          float fres = 0.03 + 0.97 * pow(1.0 - c, 5.0);
          // faint dust that only shows at grazing angles
          vec2 q = vW.xz * 7.0 + vW.y * 5.0;
          float dust = (h(floor(q)) * 0.5 + h(floor(q * 0.37)) * 0.5) * 0.05 * (1.0 - c);
          float a = 0.1 + fres * 0.45 + dust;
          vec3 col = mix(uTint, uReflect, clamp(fres * 1.6 + dust * 4.0, 0.0, 1.0));
          if (uRain > 0.01) {
            // pane coordinates: arc length round the cab, height up the glass
            vec2 uv = vec2(atan(vL.x, -vL.z) * 5.0, vL.y);
            vec2 w = beads(uv, 52.0, uRain * 0.28);
            vec2 w2 = beads(uv + 0.31, 90.0, uRain * 0.22);
            vec2 rr = runs(uv, uTime, uRain * 0.8);
            float m = clamp(w.x + w2.x * 0.7 + rr.x * 0.8, 0.0, 1.0);
            float rim = clamp(w.y + w2.y * 0.7 + rr.y, 0.0, 1.0);
            // a drop is a tiny lens: the world through it is darker and
            // upside down, with a glint of the sky on its rim
            col = mix(col, uDropLight * 0.3, m * 0.3) + uDropLight * rim * 0.22;
            a = mix(a, 0.42, m * 0.35);
          }
          gl_FragColor = vec4(col, a);
        }`,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.ceilingPanels = new THREE.MeshStandardMaterial({ color: 0x202226, emissive: 0xfff2dc, emissiveIntensity: 0.0, roughness: 0.6 });

    const corner = (i: number, r: number) => {
      const th = ((i + 0.5) * 2 * Math.PI) / N;
      return new THREE.Vector2(Math.sin(th) * r, -Math.cos(th) * r);
    };

    // ---------- floor (with stair opening at the back)
    const floorShape = new THREE.Shape();
    for (let i = 0; i < N; i++) {
      const c = corner(i, Rc + 0.05);
      if (i === 0) floorShape.moveTo(c.x, -c.y);
      else floorShape.lineTo(c.x, -c.y);
    }
    floorShape.closePath();
    const stairW = 1.3;
    const stairL = 2.4;
    const stairZ = a - CONSOLE_D - 1.7; // centre of opening (behind the room centre)
    const hole = new THREE.Path();
    hole.moveTo(-stairW / 2, -(stairZ - stairL / 2));
    hole.lineTo(stairW / 2, -(stairZ - stairL / 2));
    hole.lineTo(stairW / 2, -(stairZ + stairL / 2));
    hole.lineTo(-stairW / 2, -(stairZ + stairL / 2));
    hole.closePath();
    floorShape.holes.push(hole);
    const floorGeo = new THREE.ShapeGeometry(floorShape);
    floorGeo.rotateX(-Math.PI / 2);
    // planar UVs in metres / 2
    const fp = floorGeo.attributes.position as THREE.BufferAttribute;
    const fuv = new Float32Array(fp.count * 2);
    for (let k = 0; k < fp.count; k++) {
      fuv[k * 2] = fp.getX(k) / 2;
      fuv[k * 2 + 1] = fp.getZ(k) / 2;
    }
    floorGeo.setAttribute('uv', new THREE.BufferAttribute(fuv, 2));
    const floor = new THREE.Mesh(floorGeo, matFloor);
    floor.receiveShadow = true;
    this.group.add(floor);
    this.stairSpot = new THREE.Vector3(0, 0, stairZ - stairL / 2 - 0.4);

    // stairwell: steps descending + railing
    const stairs = new THREE.Group();
    const stepMat = new THREE.MeshStandardMaterial({ color: 0x31353b, roughness: 0.8 });
    for (let s = 0; s < 10; s++) {
      const step = new THREE.Mesh(new THREE.BoxGeometry(stairW - 0.05, 0.05, 0.26), stepMat);
      step.position.set(0, -0.18 * (s + 1), stairZ - stairL / 2 + 0.2 + s * 0.24);
      stairs.add(step);
    }
    const well = new THREE.Mesh(new THREE.BoxGeometry(stairW, 2.4, stairL), new THREE.MeshStandardMaterial({ color: 0x15171a, side: THREE.BackSide }));
    well.position.set(0, -1.2, stairZ);
    stairs.add(well);
    const railMat = new THREE.MeshStandardMaterial({ color: 0x9aa2ab, metalness: 0.8, roughness: 0.3 });
    const railPts: [number, number][] = [
      [-stairW / 2 - 0.05, stairZ - stairL / 2 + 0.9],
      [-stairW / 2 - 0.05, stairZ + stairL / 2 + 0.05],
      [stairW / 2 + 0.05, stairZ + stairL / 2 + 0.05],
      [stairW / 2 + 0.05, stairZ - stairL / 2 + 0.9],
    ];
    for (let k = 0; k < railPts.length - 1; k++) {
      const [x0, z0] = railPts[k];
      const [x1, z1] = railPts[k + 1];
      const len = Math.hypot(x1 - x0, z1 - z0);
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, len, 8), railMat);
      bar.rotation.z = Math.PI / 2;
      bar.rotation.y = -Math.atan2(z1 - z0, x1 - x0);
      bar.position.set((x0 + x1) / 2, 1.0, (z0 + z1) / 2);
      stairs.add(bar);
      for (const [px, pz] of [[x0, z0], [x1, z1]]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.0, 8), railMat);
        post.position.set(px, 0.5, pz);
        stairs.add(post);
      }
    }
    this.group.add(stairs);

    // ---------- ceiling
    const ceilShape = new THREE.Shape();
    const topR = Rc + Math.tan(SLANT) * (GLASS_TOP - SILL) / Math.cos(Math.PI / N) + 0.2;
    for (let i = 0; i < N; i++) {
      const c = corner(i, topR);
      if (i === 0) ceilShape.moveTo(c.x, -c.y);
      else ceilShape.lineTo(c.x, -c.y);
    }
    const ceilGeo = new THREE.ShapeGeometry(ceilShape);
    ceilGeo.rotateX(Math.PI / 2);
    const cp = ceilGeo.attributes.position as THREE.BufferAttribute;
    const cuv = new Float32Array(cp.count * 2);
    for (let k = 0; k < cp.count; k++) {
      cuv[k * 2] = cp.getX(k) / 2;
      cuv[k * 2 + 1] = cp.getZ(k) / 2;
    }
    ceilGeo.setAttribute('uv', new THREE.BufferAttribute(cuv, 2));
    const ceil = new THREE.Mesh(ceilGeo, matCeil);
    ceil.position.y = CEILING;
    this.group.add(ceil);
    // light panels
    for (let i = 0; i < N; i++) {
      const th = (i * 2 * Math.PI) / N;
      const r = a * 0.55;
      const panel = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.03, 0.6), this.ceilingPanels);
      panel.position.set(Math.sin(th) * r, CEILING - 0.02, -Math.cos(th) * r);
      this.group.add(panel);
    }
    const centrePanel = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.03, 1.2), this.ceilingPanels);
    centrePanel.position.set(0, CEILING - 0.02, 0);
    this.group.add(centrePanel);
    const pl = new THREE.PointLight(0xffd9a8, 0, 14, 1.6);
    pl.position.set(0, CEILING - 0.4, 0);
    this.group.add(pl);
    this.interiorLights.push(pl);

    // ---------- windows, mullions, frames, sunshades
    const frameGeos: THREE.BufferGeometry[] = [];
    const glassGeos: THREE.BufferGeometry[] = [];
    const out = Math.tan(SLANT) * (GLASS_TOP - SILL);
    for (let i = 0; i < N; i++) {
      const c0 = corner(i - 1, Rc);
      const c1 = corner(i, Rc);
      const th = (i * 2 * Math.PI) / N;
      const nx = Math.sin(th);
      const nz = -Math.cos(th);
      // glass quad: bottom at apothem, top pushed out by `out`
      const g = new THREE.BufferGeometry();
      const k = out / Math.cos(Math.PI / N);
      const c0t = corner(i - 1, Rc + k);
      const c1t = corner(i, Rc + k);
      const pos = new Float32Array([
        c0.x, SILL, c0.y, c1.x, SILL, c1.y, c1t.x, GLASS_TOP, c1t.y,
        c0.x, SILL, c0.y, c1t.x, GLASS_TOP, c1t.y, c0t.x, GLASS_TOP, c0t.y,
      ]);
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      g.computeVertexNormals();
      glassGeos.push(g);
      // mullion at corner i (slanted box)
      const mullLen = Math.hypot(GLASS_TOP - SILL, k);
      const mull = new THREE.BoxGeometry(0.075, mullLen, 0.12);
      const tilt = Math.atan2(k, GLASS_TOP - SILL);
      mull.rotateX(-tilt);
      const thc = ((i + 0.5) * 2 * Math.PI) / N;
      mull.rotateY(-thc);
      const mx = (c1.x + c1t.x) / 2;
      const mz = (c1.y + c1t.y) / 2;
      mull.translate(mx, (SILL + GLASS_TOP) / 2, mz);
      frameGeos.push(mull);
      // sill and head frames
      const faceLen = c0.distanceTo(c1);
      const sill = new THREE.BoxGeometry(faceLen, 0.08, 0.16);
      sill.rotateY(-th);
      sill.translate((c0.x + c1.x) / 2 + nx * 0.02, SILL - 0.02, (c0.y + c1.y) / 2 + nz * 0.02);
      frameGeos.push(sill);
      const headLen = c0t.distanceTo(c1t);
      const head = new THREE.BoxGeometry(headLen, 0.22, 0.14);
      head.rotateY(-th);
      head.translate((c0t.x + c1t.x) / 2, GLASS_TOP + 0.1, (c0t.y + c1t.y) / 2);
      frameGeos.push(head);
      // knee wall below the sill (outside face of the cab)
      const knee = new THREE.BoxGeometry(faceLen + 0.1, SILL, 0.12);
      knee.rotateY(-th);
      knee.translate((c0.x + c1.x) / 2 + nx * 0.06, SILL / 2, (c0.y + c1.y) / 2 + nz * 0.06);
      frameGeos.push(knee);
      // sunshade roller + partially lowered shade on some panes (not the front)
      const roller = new THREE.CylinderGeometry(0.05, 0.05, headLen * 0.96, 10);
      roller.rotateZ(Math.PI / 2);
      roller.rotateY(-th);
      roller.translate((c0t.x + c1t.x) / 2 - nx * 0.12, GLASS_TOP - 0.05, (c0t.y + c1t.y) / 2 - nz * 0.12);
      frameGeos.push(roller);
      // the shade itself: unit height, lowered by setSun()
      const shadeMat = new THREE.MeshStandardMaterial({
        color: 0x14181c,
        transparent: true,
        opacity: 0.66,
        roughness: 0.9,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const shade = new THREE.Mesh(new THREE.PlaneGeometry(headLen * 0.94, 1), shadeMat);
      shade.rotation.order = 'YXZ';
      shade.rotation.y = -th;
      shade.rotation.x = -SLANT;
      shade.renderOrder = 2;
      this.group.add(shade);
      this.shadeMeshes.push(shade);
      const idle = i === 0 ? 0.1 : [0.3, 0.45, 0.18, 0.08, 0.5, 0.22, 0.4, 0.28][i % 8];
      // hem bar along the bottom edge
      const bar = new THREE.Mesh(new THREE.BoxGeometry(headLen * 0.94, 0.014, 0.018), matHem);
      bar.rotation.copy(shade.rotation);
      this.group.add(bar);
      this.shades.push({ mesh: shade, bar, nx, nz, i, drop: idle, want: idle, idle });
      this.placeShade(this.shades[this.shades.length - 1]);
    }
    const frames = new THREE.Mesh(mergeGeometries(frameGeos)!, matFrame);
    frames.castShadow = true;
    frames.receiveShadow = true;
    this.group.add(frames);
    const glass = new THREE.Mesh(mergeGeometries(glassGeos)!, matGlass);
    glass.renderOrder = 3;
    this.group.add(glass);

    // ---------- exterior catwalk + railing (seen when looking down through the glass)
    const walkGeos: THREE.BufferGeometry[] = [];
    const railGeos: THREE.BufferGeometry[] = [];
    for (let i = 0; i < N; i++) {
      const th = (i * 2 * Math.PI) / N;
      const nx = Math.sin(th);
      const nz = -Math.cos(th);
      const c0 = corner(i - 1, Rc + 0.55);
      const c1 = corner(i, Rc + 0.55);
      const len = c0.distanceTo(c1) + 0.4;
      const deck = new THREE.BoxGeometry(len, 0.12, 1.1);
      deck.rotateY(-th);
      deck.translate((c0.x + c1.x) / 2, -0.06, (c0.y + c1.y) / 2);
      walkGeos.push(deck);
      const r0 = corner(i - 1, Rc + 1.05);
      const r1 = corner(i, Rc + 1.05);
      const rl = r0.distanceTo(r1);
      const top = new THREE.BoxGeometry(rl, 0.05, 0.05);
      top.rotateY(-th);
      top.translate((r0.x + r1.x) / 2, 1.05, (r0.y + r1.y) / 2);
      railGeos.push(top);
      const mid = new THREE.BoxGeometry(rl, 0.03, 0.03);
      mid.rotateY(-th);
      mid.translate((r0.x + r1.x) / 2, 0.55, (r0.y + r1.y) / 2);
      railGeos.push(mid);
      for (let p = 0; p <= 3; p++) {
        const t = p / 3;
        const px = r0.x + (r1.x - r0.x) * t;
        const pz = r0.y + (r1.y - r0.y) * t;
        const post = new THREE.BoxGeometry(0.05, 1.05, 0.05);
        post.translate(px, 0.52, pz);
        railGeos.push(post);
      }
      // underside fascia of the cab
      const fascia = new THREE.BoxGeometry(len, 1.2, 0.2);
      fascia.rotateY(-th);
      fascia.translate((c0.x + c1.x) / 2 + nx * 0.5, -0.7, (c0.y + c1.y) / 2 + nz * 0.5);
      walkGeos.push(fascia);
    }
    const walkMat = new THREE.MeshStandardMaterial({ color: 0x8e9399, roughness: 0.8, metalness: 0.2 });
    this.group.add(new THREE.Mesh(mergeGeometries(walkGeos)!, walkMat));
    this.group.add(new THREE.Mesh(mergeGeometries(railGeos)!, new THREE.MeshStandardMaterial({ color: 0xd8dde2, roughness: 0.5, metalness: 0.5 })));

    // ---------- consoles around the perimeter (skip the face with the stair landing)
    const consoleGeosTop: THREE.BufferGeometry[] = [];
    const consoleGeosFront: THREE.BufferGeometry[] = [];
    const backFace = N / 2;
    for (let i = 0; i < N; i++) {
      if (i === backFace) continue;
      const th = (i * 2 * Math.PI) / N;
      const outer0 = corner(i - 1, Rc - 0.02);
      const outer1 = corner(i, Rc - 0.02);
      const inRc = (a - CONSOLE_D) / Math.cos(Math.PI / N);
      const inner0 = corner(i - 1, inRc);
      const inner1 = corner(i, inRc);
      // top slab as a prism
      const shape = new THREE.Shape([
        new THREE.Vector2(outer0.x, -outer0.y),
        new THREE.Vector2(outer1.x, -outer1.y),
        new THREE.Vector2(inner1.x, -inner1.y),
        new THREE.Vector2(inner0.x, -inner0.y),
      ]);
      const top = new THREE.ExtrudeGeometry(shape, { depth: 0.05, bevelEnabled: false });
      top.rotateX(-Math.PI / 2);
      top.translate(0, CONSOLE_H - 0.05, 0);
      const tp = top.attributes.position as THREE.BufferAttribute;
      const tuv = new Float32Array(tp.count * 2);
      for (let k = 0; k < tp.count; k++) {
        tuv[k * 2] = tp.getX(k);
        tuv[k * 2 + 1] = tp.getZ(k);
      }
      top.setAttribute('uv', new THREE.BufferAttribute(tuv, 2));
      consoleGeosTop.push(top);
      // front panel (facing inward), recessed toe kick
      const flen = inner0.distanceTo(inner1);
      const front = new THREE.BoxGeometry(flen, CONSOLE_H - 0.15, 0.04);
      front.rotateY(-th);
      const fx = (inner0.x + inner1.x) / 2 + Math.sin(th) * 0.06;
      const fz = (inner0.y + inner1.y) / 2 - Math.cos(th) * 0.06;
      front.translate(fx, 0.15 + (CONSOLE_H - 0.15) / 2 - 0.05, fz);
      consoleGeosFront.push(front);
      // a sloped equipment riser along the window side
      const riser = new THREE.BoxGeometry(outer0.distanceTo(outer1) * 0.92, 0.18, 0.3);
      riser.rotateX(-0.5);
      riser.rotateY(-th);
      const rx = (outer0.x + outer1.x) / 2 - Math.sin(th) * 0.2;
      const rz = (outer0.y + outer1.y) / 2 + Math.cos(th) * 0.2;
      riser.translate(rx, CONSOLE_H + 0.06, rz);
      consoleGeosFront.push(riser);
    }
    const consoleTop = new THREE.Mesh(mergeGeometries(consoleGeosTop)!, matConsoleTop);
    consoleTop.receiveShadow = true;
    consoleTop.castShadow = true;
    this.group.add(consoleTop);
    const consoleFront = new THREE.Mesh(mergeGeometries(consoleGeosFront)!, matConsoleFront);
    consoleFront.receiveShadow = true;
    consoleFront.castShadow = true;
    this.group.add(consoleFront);

    // ---------- the AIR KING's terminal (three displays on the front console)
    const makeScreen = (w: number, h: number, name: string) => {
      const bezel = new THREE.Mesh(new THREE.BoxGeometry(w + 0.04, h + 0.04, 0.035), new THREE.MeshStandardMaterial({ color: 0x111316, roughness: 0.4, metalness: 0.3 }));
      const [c, g] = canvas(8, 8);
      g.fillStyle = '#000';
      g.fillRect(0, 0, 8, 8);
      const tex = new THREE.CanvasTexture(c);
      const screen = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
      screen.position.z = 0.019;
      screen.name = name;
      bezel.add(screen);
      bezel.castShadow = true;
      return { bezel, screen };
    };
    const zc = -(a - 0.42);
    const radar = makeScreen(0.66, 0.5, 'radar');
    radar.bezel.position.set(0, CONSOLE_H + 0.21, zc);
    radar.bezel.rotation.x = -0.62;
    this.group.add(radar.bezel);
    this.screens.radar = radar.screen;
    const strips = makeScreen(0.54, 0.38, 'strips');
    strips.bezel.position.set(-0.68, CONSOLE_H + 0.16, zc + 0.12);
    strips.bezel.rotation.set(-0.62, 0.38, 0, 'YXZ');
    this.group.add(strips.bezel);
    this.screens.strips = strips.screen;
    const info = makeScreen(0.54, 0.38, 'info');
    info.bezel.position.set(0.68, CONSOLE_H + 0.16, zc + 0.12);
    info.bezel.rotation.set(-0.62, -0.38, 0, 'YXZ');
    this.group.add(info.bezel);
    this.screens.info = info.screen;

    // keyboard + VCS touch panel
    const kb = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.02, 0.15), new THREE.MeshStandardMaterial({ color: 0x1a1c1f, roughness: 0.6 }));
    kb.position.set(0, CONSOLE_H + 0.01, -(a - CONSOLE_D + 0.2));
    this.group.add(kb);
    const vcs = this.vcsPanel();
    vcs.position.set(0.42, CONSOLE_H + 0.03, -(a - CONSOLE_D + 0.22));
    vcs.rotation.set(-1.1, -0.2, 0, 'YXZ');
    this.group.add(vcs);

    // ---------- other positions with displays (crew posts)
    const postNames = ['Ground', 'Clearance', 'Local 2', 'Cab Coordinator', 'Flight Data', 'Supervisor'];
    const faceOrder = [1, N - 1, 2, N - 2, 3, N - 3];
    faceOrder.forEach((face, k) => {
      if (face === backFace) return;
      const th = (face * 2 * Math.PI) / N;
      const nx = Math.sin(th);
      const nz = -Math.cos(th);
      for (const off of [-0.45, 0.45]) {
        const scr = makeScreen(0.48, 0.34, `amb${face}_${off}`);
        const r = a - 0.4;
        const tx = Math.cos(th);
        const tz = Math.sin(th);
        scr.bezel.position.set(nx * r + tx * off, CONSOLE_H + 0.16, nz * r + tz * off);
        scr.bezel.rotation.set(-0.62, -th + Math.PI, 0, 'YXZ');
        scr.bezel.rotation.y = -th;
        // face inward: bezel default faces +z; rotate so normal points to room centre
        scr.bezel.lookAt(scr.bezel.position.x - nx, scr.bezel.position.y + 0.55, scr.bezel.position.z - nz);
        this.group.add(scr.bezel);
        this.ambientScreens.push(scr.screen);
      }
      const r = a - CONSOLE_D - 0.42;
      this.posts.push({ name: postNames[k] ?? `Position ${k}`, x: nx * r, z: nz * r, facing: th, face });
    });

    // supervisor desk + coffee station at the back
    const backTh = (backFace * 2 * Math.PI) / N;
    const desk = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.76, 0.7), matConsoleFront);
    const dTh = backTh - 0.9;
    const dR = a - 1.6;
    desk.position.set(Math.sin(dTh) * dR, 0.38, -Math.cos(dTh) * dR);
    desk.rotation.y = -dTh;
    desk.castShadow = true;
    this.group.add(desk);
    this.supervisorSpot = new THREE.Vector3(Math.sin(dTh) * (dR - 0.75), 0, -Math.cos(dTh) * (dR - 0.75));
    const cTh = backTh + 0.95;
    const cR = a - 1.3;
    const coffee = this.coffeeStation();
    coffee.position.set(Math.sin(cTh) * cR, 0, -Math.cos(cTh) * cR);
    coffee.rotation.y = -cTh + Math.PI;
    this.group.add(coffee);
    this.coffeeSpot = new THREE.Vector3(Math.sin(cTh) * (cR - 0.8), 0, -Math.cos(cTh) * (cR - 0.8));

    // light gun hanging from the ceiling near Local Control
    this.lightGun = this.makeLightGun();
    this.lightGun.position.set(-1.05, CEILING, -(a - 1.35));
    this.group.add(this.lightGun);
    // binoculars on the console
    this.binoculars = this.makeBinoculars();
    // lying beside the keyboard, clear of the radar
    this.binoculars.position.set(-0.52, CONSOLE_H + 0.035, -(a - CONSOLE_D + 0.12));
    this.binoculars.rotation.y = 1.25;
    this.group.add(this.binoculars);
    // a coffee mug and a clipboard for the player
    const mug = this.makeMug(0x8b1e1e);
    mug.position.set(0.95, CONSOLE_H, -(a - CONSOLE_D + 0.25));
    this.group.add(mug);
    const clip = new THREE.Mesh(new THREE.BoxGeometry(0.23, 0.012, 0.31), new THREE.MeshStandardMaterial({ color: 0x8a6a42, roughness: 0.8 }));
    clip.position.set(-1.05, CONSOLE_H + 0.006, -(a - CONSOLE_D + 0.28));
    clip.rotation.y = 0.2;
    this.group.add(clip);
    const paper = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.27), new THREE.MeshStandardMaterial({ color: 0xf2f0e8, roughness: 0.9 }));
    paper.rotation.x = -Math.PI / 2;
    paper.position.set(0, 0.008, 0.01);
    clip.add(paper);

    // stools at posts
    for (const p of this.posts) {
      const stool = this.makeStool();
      stool.position.set(p.x * 0.92, 0, p.z * 0.92);
      this.group.add(stool);
    }

    this.group.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh && !m.castShadow && m.material && !(m.material as THREE.Material).transparent) m.receiveShadow = true;
    });
  }

  /** Brightness of interior lighting (0 = off/day, 1 = full night lighting). */
  private placeShade(sd: { mesh: THREE.Mesh; bar: THREE.Mesh; nx: number; nz: number; drop: number }) {
    const span = GLASS_TOP - SILL;
    const h = Math.max(0.02, span * sd.drop);
    const yC = GLASS_TOP - h / 2;
    const a = this.spec.apothem;
    const out = (y: number) => a + Math.tan(SLANT) * (y - SILL) - 0.13;
    sd.mesh.scale.y = h;
    sd.mesh.position.set(sd.nx * out(yC), yC, sd.nz * out(yC));
    const yB = GLASS_TOP - h;
    sd.bar.position.set(sd.nx * out(yB), yB, sd.nz * out(yB));
    sd.mesh.visible = sd.bar.visible = sd.drop > 0.03;
  }

  /**
   * Controllers pull the sunshades down on the panes facing a low sun, just
   * far enough to hide it from the console, and roll them up again at night.
   * `sunLocal` is the sun direction in cab-local coordinates.
   */
  setSun(sunLocal: THREE.Vector3, night: number, dt: number) {
    const el = Math.asin(THREE.MathUtils.clamp(sunLocal.y, -1, 1));
    const hz = Math.hypot(sunLocal.x, sunLocal.z) || 1;
    const sx = sunLocal.x / hz, sz = sunLocal.z / hz;
    const eye = this.playerSpot;
    const span = GLASS_TOP - SILL;
    for (const sd of this.shades) {
      let want = sd.idle * (1 - night) + 0.06 * night;
      const facing = sx * sd.nx + sz * sd.nz;
      if (night < 0.5 && el > 0.02 && el < 1.05 && facing > 0.2) {
        // where the line of sight to the sun crosses this pane
        const d = Math.max(0.6, this.spec.apothem - (eye.x * sd.nx + eye.z * sd.nz)) / Math.max(0.25, facing);
        const yHit = EYE + d * Math.tan(el);
        const need = (GLASS_TOP - (yHit - 0.3)) / span;
        if (need > 0) want = Math.max(want, Math.min(0.72, need));
      }
      sd.want = want;
      const step = dt <= 0 ? 1 : 1 - Math.exp(-dt / 3);
      const next = sd.drop + (sd.want - sd.drop) * step;
      if (Math.abs(next - sd.drop) > 1e-4) {
        sd.drop = next;
        this.placeShade(sd);
      }
    }
  }

  /** Rain on the glass: amount 0..1, the outside light the drops catch. */
  setRain(rain: number, dt: number, light: THREE.Color) {
    const u = this.glassUniforms;
    u.uRain.value += (rain - u.uRain.value) * Math.min(1, dt * 0.2);
    u.uTime.value += dt;
    u.uDropLight.value.copy(light);
  }

  setNight(night: number) {
    this.ceilingPanels.emissiveIntensity = 0.04 + night * 0.12;
    // by day the glass mirrors the bright sky-lit cab; at night only the dim
    // glow of the screens
    this.glassUniforms.uReflect.value.setRGB(0.06, 0.065, 0.07).lerp(new THREE.Color(0.004, 0.007, 0.01), night);
    for (const l of this.interiorLights) l.intensity = 0.6 + night * 2.2;
    for (const s of this.shadeMeshes) (s.material as THREE.MeshStandardMaterial).opacity = 0.66 * (1 - night * 0.5);
  }

  private vcsPanel() {
    const [c, g] = canvas(256, 160);
    g.fillStyle = '#0c0f12';
    g.fillRect(0, 0, 256, 160);
    const labels = ['TWR', 'GND', 'CD', 'DEP', 'APP', 'RAMP', 'ARFF', 'OPS', 'TMU', 'CIC', 'IC', 'LL'];
    labels.forEach((l, i) => {
      const x = 8 + (i % 4) * 62;
      const y = 8 + Math.floor(i / 4) * 50;
      g.fillStyle = i < 3 ? '#1f6f3a' : '#23303c';
      g.fillRect(x, y, 56, 42);
      g.fillStyle = '#d7e3ec';
      g.font = 'bold 16px sans-serif';
      g.textAlign = 'center';
      g.fillText(l, x + 28, y + 27);
    });
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.16), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, color: 0xbbbbbb }));
    const bez = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.18, 0.03), new THREE.MeshStandardMaterial({ color: 0x15171a }));
    m.position.z = 0.016;
    bez.add(m);
    return bez;
  }

  private coffeeStation() {
    const g = new THREE.Group();
    const cab = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.9, 0.55), new THREE.MeshStandardMaterial({ color: 0x5a4a3a, roughness: 0.7 }));
    cab.position.y = 0.45;
    g.add(cab);
    const machine = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.42, 0.34), new THREE.MeshStandardMaterial({ color: 0x1d1d1f, roughness: 0.4, metalness: 0.4 }));
    machine.position.set(-0.25, 1.11, 0);
    g.add(machine);
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.16, 16), new THREE.MeshPhysicalMaterial({ color: 0x3b2412, transparent: true, opacity: 0.85, roughness: 0.1 }));
    pot.position.set(-0.25, 0.98, 0.1);
    g.add(pot);
    for (let i = 0; i < 4; i++) {
      const mug = this.makeMug([0xffffff, 0x1f4e79, 0xd4a017, 0x333333][i]);
      mug.position.set(0.1 + i * 0.12, 0.9, 0.08);
      g.add(mug);
    }
    return g;
  }

  private makeMug(color: number) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.038, 0.1, 16), new THREE.MeshStandardMaterial({ color, roughness: 0.35 }));
    body.position.y = 0.05;
    g.add(body);
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.025, 0.007, 6, 12, Math.PI), new THREE.MeshStandardMaterial({ color, roughness: 0.35 }));
    handle.position.set(0.045, 0.05, 0);
    handle.rotation.z = -Math.PI / 2;
    g.add(handle);
    const coffee = new THREE.Mesh(new THREE.CircleGeometry(0.037, 16), new THREE.MeshStandardMaterial({ color: 0x2a160a, roughness: 0.2 }));
    coffee.rotation.x = -Math.PI / 2;
    coffee.position.y = 0.09;
    g.add(coffee);
    return g;
  }

  private makeLightGun() {
    const g = new THREE.Group();
    const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 1.2, 6), new THREE.MeshStandardMaterial({ color: 0x111111 }));
    cable.position.y = -0.6;
    g.add(cable);
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.11, 0.42, 20), new THREE.MeshStandardMaterial({ color: 0x2b2f33, metalness: 0.6, roughness: 0.4 }));
    body.rotation.x = Math.PI / 2;
    body.position.set(0, -1.28, 0);
    g.add(body);
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.1, 20), new THREE.MeshStandardMaterial({ color: 0x99aabb, metalness: 0.9, roughness: 0.1 }));
    lens.position.set(0, -1.28, -0.211);
    lens.rotation.y = Math.PI;
    g.add(lens);
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.14, 0.05), new THREE.MeshStandardMaterial({ color: 0x111111 }));
    grip.position.set(0, -1.39, 0.08);
    g.add(grip);
    return g;
  }

  private makeBinoculars() {
    const g = new THREE.Group();
    const m = new THREE.MeshStandardMaterial({ color: 0x1b1d20, roughness: 0.6 });
    for (const x of [-0.04, 0.04]) {
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.17, 14), m);
      tube.rotation.z = Math.PI / 2;
      tube.rotation.y = Math.PI / 2;
      tube.position.set(x, 0, 0);
      g.add(tube);
    }
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.02, 0.05), m);
    g.add(bridge);
    return g;
  }

  private makeStool() {
    const g = new THREE.Group();
    const m = new THREE.MeshStandardMaterial({ color: 0x222428, roughness: 0.6, metalness: 0.3 });
    const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.07, 18), new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.9 }));
    seat.position.y = 0.76;
    g.add(seat);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.7, 8), m);
    post.position.y = 0.38;
    g.add(post);
    for (let i = 0; i < 5; i++) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.03, 0.04), m);
      leg.position.set(Math.cos((i * 2 * Math.PI) / 5) * 0.15, 0.04, Math.sin((i * 2 * Math.PI) / 5) * 0.15);
      leg.rotation.y = (-i * 2 * Math.PI) / 5;
      g.add(leg);
    }
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.012, 6, 20), m);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.32;
    g.add(ring);
    g.traverse((o) => ((o as THREE.Mesh).castShadow = true));
    return g;
  }
}
