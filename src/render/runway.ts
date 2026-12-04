import * as THREE from 'three';
import type { AirportModel, Runway, RunwayEnd } from '../sim/airport';
import type { Environment } from './environment';
import type { WorldFrame } from './frame';
import { canvas } from './textures';
import { FILTER_GLSL, LIGHT_GLSL, NOISE_GLSL } from './shaderlib';
import { PAVE_LIFT } from './pavement';

// Runways with FAA AC 150/5340-1 markings, drawn procedurally in the fragment
// shader from runway coordinates (s along, d across). Every stripe is box
// filtered against the pixel footprint, so the markings stay crisp and free
// of shimmer from a tower kilometres away, with no decal z-fighting.

const GLYPHS = '0123456789LCR';
const GW = 128;
const GH = 384;

let glyphTex: THREE.CanvasTexture | null = null;

/** Runway designator glyphs (60 x 20 ft proportions, uniform stroke). */
function glyphAtlas(): THREE.CanvasTexture {
  if (glyphTex) return glyphTex;
  const [c, g] = canvas(GW * GLYPHS.length, GH);
  g.fillStyle = '#000';
  g.fillRect(0, 0, c.width, c.height);
  g.strokeStyle = '#fff';
  g.lineCap = 'butt';
  g.lineJoin = 'miter';
  const PI = Math.PI;
  const draw: Record<string, (c: CanvasRenderingContext2D) => void> = {
    '0': (c) => {
      c.moveTo(2.6, 12);
      c.arc(10, 12, 7.4, PI, 2 * PI);
      c.lineTo(17.4, 48);
      c.arc(10, 48, 7.4, 0, PI);
      c.closePath();
    },
    '1': (c) => {
      c.moveTo(4.5, 9.5);
      c.lineTo(11.5, 2.6);
      c.lineTo(11.5, 57.5);
    },
    '2': (c) => {
      c.moveTo(2.6, 12.5);
      c.arc(10, 12, 7.4, PI, 0.42);
      c.lineTo(2.6, 57.4);
      c.lineTo(17.6, 57.4);
    },
    '3': (c) => {
      c.ellipse(10, 15, 7.4, 12.4, 0, PI + 0.55, PI / 2);
      c.lineTo(6, 27.6);
      c.moveTo(10, 28.4);
      c.ellipse(10, 43, 7.4, 14.4, 0, -PI / 2, PI - 0.5);
    },
    '4': (c) => {
      c.moveTo(13.6, 57.5);
      c.lineTo(13.6, 2.6);
      c.lineTo(2.6, 41);
      c.lineTo(17.6, 41);
    },
    '5': (c) => {
      c.moveTo(17.4, 2.6);
      c.lineTo(3.8, 2.6);
      c.lineTo(3.2, 27.5);
      c.lineTo(10, 26.4);
      c.ellipse(10, 42, 7.4, 15.4, 0, -PI / 2, PI - 0.45);
    },
    '6': (c) => {
      c.moveTo(16.4, 6.5);
      c.ellipse(10, 15, 7.4, 12.4, 0, -0.7, PI, true);
      c.lineTo(2.6, 42);
      c.ellipse(10, 42, 7.4, 15.4, 0, PI, 3 * PI);
    },
    '7': (c) => {
      c.moveTo(2.4, 2.6);
      c.lineTo(17.4, 2.6);
      c.lineTo(7, 57.5);
    },
    '8': (c) => {
      c.ellipse(10, 15, 6.6, 12.4, 0, 0, 2 * PI);
      c.moveTo(17.4, 43);
      c.ellipse(10, 43, 7.4, 14.4, 0, 0, 2 * PI);
    },
    '9': (c) => {
      c.translate(20, 60);
      c.rotate(PI);
      draw['6'](c);
    },
    L: (c) => {
      c.moveTo(3.6, 2.4);
      c.lineTo(3.6, 57.4);
      c.lineTo(17.6, 57.4);
    },
    C: (c) => {
      c.ellipse(10, 30, 7.4, 27.4, 0, -0.5, 0.5, true);
    },
    R: (c) => {
      c.moveTo(3.6, 57.6);
      c.lineTo(3.6, 2.6);
      c.lineTo(10, 2.6);
      c.ellipse(10, 15.3, 7.4, 12.7, 0, -PI / 2, PI / 2);
      c.lineTo(3.6, 28);
      c.moveTo(9.5, 28);
      c.lineTo(17.6, 57.6);
    },
  };
  for (let i = 0; i < GLYPHS.length; i++) {
    g.save();
    g.translate(i * GW, 0);
    g.scale(GW / 20, GH / 60);
    g.lineWidth = 5.2;
    g.beginPath();
    draw[GLYPHS[i]](g);
    g.stroke();
    g.restore();
  }
  const t = new THREE.CanvasTexture(c);
  t.flipY = false;
  t.colorSpace = THREE.NoColorSpace;
  t.anisotropy = 8;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  glyphTex = t;
  return t;
}

const VERT = /* glsl */ `
  #include <common>
  #include <fog_pars_vertex>
  #include <logdepthbuf_pars_vertex>
  attribute vec2 aRw;
  varying vec2 vRw;
  varying vec3 vWorld;
  void main() {
    vRw = aRw;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorld = wp.xyz;
    vec4 mvPosition = viewMatrix * wp;
    gl_Position = projectionMatrix * mvPosition;
    #include <logdepthbuf_vertex>
    #include <fog_vertex>
  }
`;

const FRAG = /* glsl */ `
  #include <common>
  #include <fog_pars_fragment>
  #include <logdepthbuf_pars_fragment>
  ${NOISE_GLSL}
  ${FILTER_GLSL}
  ${LIGHT_GLSL}
  uniform sampler2D uGlyphs;
  uniform float uLen;
  uniform float uWid;
  uniform float uShoulder;
  uniform float uStripes;   // threshold stripes per side
  uniform float uConcrete;
  uniform float uSeed;
  // per end: x displaced threshold (m), y marking (0 visual, 1 non-precision, 2 precision),
  // z rubber (0..1), w centreline start (m from this end)
  uniform vec4 uEndA;
  uniform vec4 uEndB;
  // designator glyphs: tens (-1 none), ones, letter (-1 none)
  uniform vec3 uDesA;
  uniform vec3 uDesB;
  varying vec2 vRw;
  varying vec3 vWorld;

  float glyph(float idx, vec2 g, vec2 gdx, vec2 gdy) {
    if (idx < -0.5 || g.x < 0.0 || g.x > 1.0 || g.y < 0.0 || g.y > 1.0) return 0.0;
    vec2 uv = vec2((idx + g.x) / 13.0, g.y);
    return textureGrad(uGlyphs, uv, gdx * vec2(1.0 / 13.0, 1.0), gdy * vec2(1.0 / 13.0, 1.0)).r;
  }

  // Markings belonging to one end. u: metres from this end's pavement end,
  // v: metres right of the centreline as seen by a pilot landing on this end.
  float endMarks(float u, float v, vec4 E, vec3 D, vec2 fw, vec2 gdx, vec2 gdy) {
    float m = 0.0;
    float disp = E.x;
    float mk = E.y;
    float hw = uWid * 0.5;
    float t = u - disp;
    if (u > uLen * 0.5 + 1.0) return 0.0;
    // displaced threshold: bar, arrowheads and centreline arrows
    if (disp > 1.0) {
      m = max(m, band(u, disp - 3.05, disp, fw.x) * band(v, -hw, hw, fw.y));
      if (u < disp - 3.0) {
        // centreline arrows every 61 m: shaft 0.9 m, head 9 m long
        float a = mod(u - 6.0, 61.0);
        float shaft = band(a, 0.0, 27.0, fw.x) * band(v, -0.45, 0.45, fw.y);
        float hl = clamp((a - 27.0) / 9.0, 0.0, 1.0);
        float head = band(a, 27.0, 36.0, fw.x) * band(abs(v), -1.0, (1.0 - hl) * 1.6, fw.y);
        m = max(m, max(shaft, head) * step(6.0, u));
        // arrowheads across the runway just before the bar
        float k = floor(abs(v) / 3.5);
        float cx = 2.625 + 3.5 * k;
        float ah = clamp((u - (disp - 21.0)) / 13.7, 0.0, 1.0);
        float arrow = band(u, disp - 21.0, disp - 7.3, fw.x) * band(abs(abs(v) - cx), -1.0, (1.0 - ah) * 1.5, fw.y);
        m = max(m, arrow * step(k, uStripes - 1.0));
      }
    }
    if (mk > 0.5) {
      // threshold stripes 45.7 m long, 1.75 m wide, 1.75 m apart, 3.5 m gap on the centreline
      float bu = band(u, disp + 6.0, disp + 51.7, fw.x);
      if (bu > 0.0) {
        float av = abs(v);
        float cov = dashes(av - 1.75, 1.75, 3.5, fw.y) * band(av, 1.75, 3.5 * uStripes, fw.y);
        m = max(m, bu * cov);
      }
    }
    // designator: letter (if any) then the number, 18.3 m tall, read from the approach
    float l0 = disp + 64.0;
    float n0 = D.z > -0.5 ? disp + 94.5 : l0;
    if (D.z > -0.5) m = max(m, glyph(D.z, vec2((v + 3.05) / 6.1, (l0 + 18.3 - u) / 18.3), gdx, gdy));
    float gy = (n0 + 18.3 - u) / 18.3;
    if (D.x > -0.5) {
      m = max(m, glyph(D.x, vec2((v + 7.6) / 6.1, gy), gdx, gdy));
      m = max(m, glyph(D.y, vec2((v - 1.5) / 6.1, gy), gdx, gdy));
    } else {
      m = max(m, glyph(D.y, vec2((v + 3.05) / 6.1, gy), gdx, gdy));
    }
    // aiming point 45.7 x 9.1 m at 311 m (inner edges 22 m apart)
    if (mk > 0.5 && uLen > 1280.0) {
      m = max(m, band(t, 311.0, 356.7, fw.x) * band(abs(v), 11.0, 20.1, fw.y));
    }
    // touchdown zone bars (precision)
    if (mk > 1.5 && t < uLen * 0.5 - 30.0) {
      float av = abs(v);
      float b3 = band(av, 11.0, 12.8, fw.y) + band(av, 14.3, 16.1, fw.y) + band(av, 17.6, 19.4, fw.y);
      float b2 = band(av, 11.0, 12.8, fw.y) + band(av, 14.3, 16.1, fw.y);
      float b1 = band(av, 11.0, 12.8, fw.y);
      m = max(m, band(t, 152.4, 175.3, fw.x) * b3);
      m = max(m, band(t, 457.2, 480.1, fw.x) * b2);
      m = max(m, band(t, 609.6, 632.5, fw.x) * b2);
      m = max(m, band(t, 762.0, 784.9, fw.x) * b1);
      m = max(m, band(t, 914.4, 937.3, fw.x) * b1);
    }
    return m;
  }

  void main() {
    #include <logdepthbuf_fragment>
    vec2 fw = max(fwidth(vRw), vec2(1e-3));
    float s = vRw.x;
    float d = vRw.y;
    float hw = uWid * 0.5;
    vec3 V = normalize(cameraPosition - vWorld);
    float dist = length(cameraPosition - vWorld);
    float near = 1.0 - smoothstep(250.0, 2000.0, dist);

    // ---- pavement
    vec3 alb = uConcrete > 0.5 ? vec3(0.27, 0.265, 0.25) : vec3(0.078, 0.079, 0.083);
    float n = fbm3(vec2(s * 0.03, d * 0.11) + uSeed);
    alb *= 0.88 + 0.24 * n;
    // resurfacing patches / lanes
    float lane = hash12(vec2(floor(s / 180.0), floor((d + hw) / (uWid / 3.0))) + uSeed);
    alb *= 0.94 + 0.1 * lane;
    if (uConcrete > 0.5) {
      float jx = dashes(s + 0.05, 0.1, 6.1, fw.x);
      float jz = dashes(d + hw + 0.05, 0.1, 7.6, fw.y);
      alb *= 1.0 - 0.3 * max(jx, jz);
    }
    alb *= 1.0 + (vnoise(vWorld.xz * 1.3) - 0.5) * 0.12 * near;
    // shoulders: darker, rougher
    float shoulder = 1.0 - band(d, -hw, hw, fw.y);
    alb = mix(alb, vec3(0.07, 0.072, 0.07) * (0.85 + 0.3 * n), shoulder);

    // rubber deposits in both touchdown zones, with tyre streaks
    float ua = s, ub = uLen - s;
    float rzA = smoothstep(uEndA.x + 120.0, uEndA.x + 260.0, ua) * (1.0 - smoothstep(uEndA.x + 650.0, uEndA.x + 1000.0, ua)) * uEndA.z;
    float rzB = smoothstep(uEndB.x + 120.0, uEndB.x + 260.0, ub) * (1.0 - smoothstep(uEndB.x + 650.0, uEndB.x + 1000.0, ub)) * uEndB.z;
    float lat = 1.0 - smoothstep(4.0, 11.0, abs(d));
    float streak = vnoise(vec2(s * 0.012, d * 1.6) + uSeed * 3.0);
    float rubber = clamp((rzA + rzB) * lat * (0.45 + 0.75 * streak), 0.0, 0.85);
    alb = mix(alb, vec3(0.022, 0.022, 0.024), rubber);

    // ---- paint
    vec2 gdx = vec2(dFdx(d) / 6.1, -dFdx(s) / 18.3);
    vec2 gdy = vec2(dFdy(d) / 6.1, -dFdy(s) / 18.3);
    float paint = 0.0;
    if (s < uLen * 0.5 + 1.0) paint = endMarks(s, d, uEndA, uDesA, fw, gdx, gdy);
    else paint = endMarks(uLen - s, -d, uEndB, uDesB, fw, -gdx, -gdy);
    // centreline: 36.6 m stripes, 24.4 m gaps
    float clw = uEndA.y > 1.5 ? 0.45 : (uEndA.y > 0.5 ? 0.23 : 0.15);
    float c0 = uEndA.w, c1 = uLen - uEndB.w;
    paint = max(paint, dashes(s - c0, 36.6, 61.0, fw.x) * band(s, c0, c1, fw.x) * band(d, -clw, clw, fw.y));
    // side stripes (precision runways)
    if (uEndA.y > 1.5 || uEndB.y > 1.5) {
      paint = max(paint, band(abs(d), hw - 0.95, hw - 0.05, fw.y) * band(s, 0.0, uLen, fw.x));
    }
    // worn, rubber-stained paint
    paint *= (1.0 - rubber * 0.75) * (0.86 + 0.14 * n);
    vec3 white = vec3(0.6, 0.6, 0.58);
    alb = mix(alb, white, paint);

    vec3 col = lightFlat(alb, V, 0.05 + paint * 0.05);
    col += alb * 0.04 * uNight;
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;

interface EndMarking {
  disp: number;
  mark: 0 | 1 | 2;
  des: [number, number, number];
  /** where the numbers end (from this end) */
  desEnd: number;
}

function designator(id: string): [number, number, number] {
  const m = /^(\d{1,2})([LCR]?)$/.exec(id.trim());
  if (!m) return [-1, 0, -1];
  const num = parseInt(m[1], 10);
  const tens = num >= 10 ? Math.floor(num / 10) : -1;
  const letter = m[2] ? GLYPHS.indexOf(m[2]) : -1;
  return [tens, num % 10, letter];
}

function endMarking(r: Runway, e: RunwayEnd): EndMarking {
  const mark: 0 | 1 | 2 = r.width >= 40 && r.length >= 1800 ? 2 : r.length >= 900 ? 1 : 0;
  const des = designator(e.id);
  const desEnd = e.dispM + (des[2] >= 0 ? 112.8 : 82.3);
  return { disp: e.dispM, mark, des, desEnd };
}

export interface RunwayOptions {
  /** runway end ids that see the most landings (heavier rubber) */
  busyEnds: string[];
}

export function buildRunways(model: AirportModel, frame: WorldFrame, env: Environment, opts: RunwayOptions): THREE.Group {
  const group = new THREE.Group();
  group.name = 'runways';
  const tex = glyphAtlas();
  model.runways.forEach((r, ri) => {
    const A = endMarking(r, r.a), B = endMarking(r, r.b);
    const sh = r.width >= 40 ? 7.5 : 3;
    const hw = r.width / 2;
    const cols = [-hw - sh, -hw, -hw * 0.5, 0, hw * 0.5, hw, hw + sh];
    const pos: number[] = [];
    const rw: number[] = [];
    const idx: number[] = [];
    const L = r.length;
    const rows = Math.max(2, Math.ceil(L / 20));
    for (let i = 0; i <= rows; i++) {
      const s = (L * i) / rows;
      for (const d of cols) {
        const x = r.a.x + r.ux * s - r.uz * d;
        const z = r.a.z + r.uz * s + r.ux * d;
        pos.push(x, frame.y(x, z, PAVE_LIFT + 0.01), z);
        rw.push(s, d);
      }
    }
    const C = cols.length;
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < C - 1; j++) {
        const a = i * C + j, b = a + 1, c = a + C, d = c + 1;
        idx.push(a, c, b, b, c, d);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('aRw', new THREE.Float32BufferAttribute(rw, 2));
    geo.setIndex(idx);
    geo.computeBoundingSphere();
    const stripes = r.width >= 58 ? 8 : r.width >= 40 ? 6 : r.width >= 28 ? 4 : r.width >= 22 ? 3 : 2;
    const busyA = opts.busyEnds.includes(r.a.id) ? 1 : 0.45;
    const busyB = opts.busyEnds.includes(r.b.id) ? 1 : 0.45;
    const concrete = /CON|PEM|concrete/i.test(model.osm.runways[ri]?.surface ?? '');
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog),
        uSunDir: env.uniforms.uSunDir,
        uSunColor: env.uniforms.uSunColor,
        uAmbient: env.uniforms.uAmbient,
        uNight: env.uniforms.uNight,
        uWet: env.uniforms.uWet,
        uSkyRefl: env.uniforms.uHorizonColor,
        uGlyphs: { value: tex },
        uLen: { value: L },
        uWid: { value: r.width },
        uShoulder: { value: sh },
        uStripes: { value: stripes },
        uConcrete: { value: concrete ? 1 : 0 },
        uSeed: { value: ri * 17.3 + 3.1 },
        uEndA: { value: new THREE.Vector4(A.disp, A.mark, busyA * (r.length > 1500 ? 1 : 0.4), A.desEnd + 12.2) },
        uEndB: { value: new THREE.Vector4(B.disp, B.mark, busyB * (r.length > 1500 ? 1 : 0.4), B.desEnd + 12.2) },
        uDesA: { value: new THREE.Vector3(...A.des) },
        uDesB: { value: new THREE.Vector3(...B.des) },
      },
      vertexShader: VERT,
      fragmentShader: FRAG,
      fog: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -4,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.renderOrder = 6;
    mesh.frustumCulled = false;
    mesh.name = `runway_${r.ref}`;
    group.add(mesh);
  });
  return group;
}
