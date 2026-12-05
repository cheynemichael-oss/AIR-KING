import * as THREE from 'three';
import type { PolyData, TerrainPatchData } from '../data/types';
import type { Environment } from './environment';

const EARTH_R = 6371000;
const REFRACTION_K = 0.13;

/** Apparent drop of a point at horizontal distance d due to earth curvature (with standard refraction). */
export function curvatureDrop(d: number) {
  return ((d * d) / (2 * EARTH_R)) * (1 - REFRACTION_K);
}

/** Height sampler over nested terrain patches (finest first). */
export class HeightField {
  constructor(private patches: TerrainPatchData[]) {}

  /** Terrain height (m MSL) at local x/z, bilinear from the finest patch covering it. */
  heightAt(x: number, z: number): number {
    for (const p of this.patches) {
      if (Math.abs(x) > p.half || Math.abs(z) > p.half) continue;
      const G = p.grid;
      const step = (2 * p.half) / (G - 1);
      const fx = (x + p.half) / step;
      const fz = (z + p.half) / step;
      const i = Math.min(G - 2, Math.max(0, Math.floor(fx)));
      const j = Math.min(G - 2, Math.max(0, Math.floor(fz)));
      const ax = fx - i;
      const az = fz - j;
      const h = p.heights;
      const a = h[j * G + i] * (1 - ax) + h[j * G + i + 1] * ax;
      const b = h[(j + 1) * G + i] * (1 - ax) + h[(j + 1) * G + i + 1] * ax;
      return a * (1 - az) + b * az;
    }
    return 0;
  }
}

const terrainVert = /* glsl */ `
  #include <common>
  #include <fog_pars_vertex>
  #include <logdepthbuf_pars_vertex>
  attribute vec3 aNormalT;
  varying vec2 vUv;
  varying vec3 vWorld;
  varying vec3 vN;
  void main() {
    vUv = uv;
    vN = aNormalT;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorld = worldPos.xyz;
    vec4 mvPosition = viewMatrix * worldPos;
    gl_Position = projectionMatrix * mvPosition;
    #include <logdepthbuf_vertex>
    #include <fog_vertex>
  }
`;

const terrainFrag = /* glsl */ `
  #include <common>
  #include <fog_pars_fragment>
  #include <logdepthbuf_pars_fragment>
  uniform sampler2D uOrtho;
  uniform sampler2D uWaterMask;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uSkyColor;
  uniform vec3 uHorizonColor;
  uniform vec3 uAmbient;
  uniform float uTime;
  uniform float uNight;
  uniform float uWet;
  uniform float uDetail;
  uniform sampler2D uField;
  uniform vec2 uMowDir;
  varying vec2 vUv;
  varying vec3 vWorld;
  varying vec3 vN;

  float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
  float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
    return mix(mix(hash12(i),hash12(i+vec2(1,0)),f.x), mix(hash12(i+vec2(0,1)),hash12(i+vec2(1,1)),f.x), f.y); }

  vec3 waterNormal(vec2 p, float dist) {
    float t = uTime;
    vec2 g = vec2(0.0);
    // sum of directional sine waves (analytic gradient)
    const int N = 5;
    vec2 dirs[5]; dirs[0]=vec2(0.8,0.6); dirs[1]=vec2(-0.4,0.92); dirs[2]=vec2(0.95,-0.3); dirs[3]=vec2(-0.7,-0.71); dirs[4]=vec2(0.2,-0.98);
    float ks[5]; ks[0]=0.045; ks[1]=0.09; ks[2]=0.17; ks[3]=0.31; ks[4]=0.6;
    for (int i=0;i<N;i++){
      float k = ks[i];
      float a = 0.35 / (1.0 + float(i)*1.6);
      float ph = dot(dirs[i], p) * k + t * sqrt(9.81*k) * 0.8;
      g += dirs[i] * a * k * cos(ph);
    }
    g += (vec2(vnoise(p*0.7+t*0.4), vnoise(p*0.7-t*0.37)) - 0.5) * 0.05;
    float fade = 1.0 - smoothstep(300.0, 6000.0, dist);
    g *= fade * 1.4;
    return normalize(vec3(-g.x, 1.0, -g.y));
  }

  // one octave of ground texture with period L metres, faded to its mean
  // once a pixel covers much of it so it never shimmers
  float layer(vec2 p, float L, float mpp, float seed) {
    float k = 1.0 - smoothstep(0.3 * L, 0.85 * L, mpp);
    return (vnoise(p / L + seed) - 0.5) * k;
  }

  // The photo is 2 m a pixel, so up close its patches of lush and dry grass
  // are soft smears that read as out of focus. Close in, keep the photo's
  // colour but tone its smears down, and let crisp texture carry the look:
  // patches with sharp edges, grain and tufts, and mowing stripes on the
  // airfield. Farther out, where a pixel covers metres, the photo returns.
  vec3 groundDetail(vec3 photo, vec3 mid, vec3 broad, float field, float wm, float dist) {
    vec2 p = vWorld.xz;
    // ground footprint of a pixel: the geometric mean keeps texture at
    // grazing angles, where the long side alone would wash it out
    float mpp = max(sqrt(length(dFdx(p)) * length(dFdy(p))) * 1.4, 1e-3);
    // stripes fade by their own phase rate, so they stay crisp along the view
    float ph = dot(p, uMowDir) * 0.4189;
    float phw = fwidth(ph);
    float nearK = 1.0 - smoothstep(400.0, 2600.0, dist);
    if (nearK <= 0.0 || wm > 0.5) return photo;
    // grass and soil have green above blue; concrete and asphalt are grey,
    // lava near black
    vec3 s = sqrt(max(photo, 0.0));
    float luma = dot(s, vec3(0.299, 0.587, 0.114));
    // (inside the airport fence, anything short of grey pavement is grass)
    float green = mix(smoothstep(0.012, 0.05, s.g - s.b), smoothstep(-0.012, 0.02, s.g - s.b), field);
    float grass = green * smoothstep(0.05, 0.14, luma) * (1.0 - wm);
    float closeK = grass * nearK * (1.0 - smoothstep(1.5, 6.0, mpp));
    // the photo's patches, toned down
    float lb = max(dot(broad, vec3(0.3, 0.59, 0.11)), 1e-4);
    float rel = dot(mid, vec3(0.3, 0.59, 0.11)) / lb - 1.0;
    vec3 calm = broad * (vec3(1.0) + clamp(rel, -0.5, 0.5) * 0.2 * vec3(1.1, 1.0, 1.15));
    vec3 base = mix(photo, calm, closeK);
    // crisp lush and dry patches of its own
    vec2 q = p / 14.0;
    q += vec2(vnoise(q * 0.6 + 3.0), vnoise(q * 0.6 + 9.0)) * 1.2;
    float pn = vnoise(q) * 0.6 + vnoise(q * 2.5 + 1.7) * 0.4;
    float e = max(0.025, mpp * 0.1);
    float lush = smoothstep(0.56 - e, 0.56 + e, pn);
    float dry = smoothstep(0.32 + e, 0.32 - e, pn);
    base *= mix(vec3(1.0), vec3(1.0) + vec3(-0.17, -0.07, -0.15) * lush + vec3(0.06, 0.04, -0.07) * dry, closeK);
    // grain and tufts
    float d = layer(p, 0.5, mpp, 0.0) + layer(p, 1.4, mpp, 7.3) * 0.85 + layer(p, 3.8, mpp, 3.1) * 0.5;
    vec3 col = base * (1.0 + d * mix(0.26, 0.42, grass) * nearK);
    // mowing stripes on the airfield, parallel to the main runway
    float st = smoothstep(-0.3, 0.3, sin(ph));
    float sk = (1.0 - smoothstep(0.8, 2.5, phw)) * grass * field * nearK;
    col *= 1.0 + (st - 0.5) * 0.24 * sk;
    return col;
  }

  void main() {
    #include <logdepthbuf_fragment>
    vec3 albedo = texture2D(uOrtho, vUv).rgb;
    // the photo softened (~4 m) and broad (~90 m), and the airfield mask, fetched out
    // here where every pixel takes the same path
    vec3 mid = texture2D(uOrtho, vUv, 1.0).rgb;
    vec3 broad = texture2D(uOrtho, vUv, 5.5).rgb;
    float field = texture2D(uField, vUv).r;
    float wm = texture2D(uWaterMask, vUv).r;
    vec3 N = normalize(vN);
    vec3 V = normalize(cameraPosition - vWorld);
    float dist = length(cameraPosition - vWorld);

    if (uDetail > 0.5) albedo = groundDetail(albedo, mid, broad, field, wm, dist);

    // relief shading relative to flat ground (imagery already contains real lighting)
    float flatL = max(uSunDir.y, 0.0) + 0.3;
    float slopeL = max(dot(N, uSunDir), 0.0) + 0.3;
    float shade = clamp(slopeL / flatL, 0.35, 1.7);
    float dayK = clamp(uSunDir.y * 4.0 + 0.2, 0.0, 1.0);
    // the photo already contains midday light: re-light it at roughly unit gain
    vec3 land = albedo * (mix(1.0, shade, 0.65) * uSunColor * 0.92 * dayK + uAmbient * 0.3);

    // night: small warm points of light where the imagery looks built-up,
    // filtered to their average once a cell is smaller than a pixel
    float luma = dot(albedo, vec3(0.299, 0.587, 0.114));
    float sat = max(max(albedo.r, albedo.g), albedo.b) - min(min(albedo.r, albedo.g), albedo.b);
    float urban = smoothstep(0.12, 0.3, luma) * (1.0 - smoothstep(0.06, 0.16, sat)) * (1.0 - wm);
    if (uNight > 0.01 && urban > 0.0) {
      vec2 cp = vWorld.xz / 11.0;
      vec2 cell = floor(cp);
      vec2 o = fract(cp) - 0.5 - (vec2(hash12(cell + 1.7), hash12(cell + 5.3)) - 0.5) * 0.6;
      float on = step(0.8, hash12(cell)) * (0.5 + 0.5 * hash12(cell + 3.1));
      float dotk = exp(-dot(o, o) * 70.0) * on;
      float avg = 0.2 * 0.75 * 0.045;
      float fw = length(fwidth(cp));
      float lightK = mix(dotk, avg, smoothstep(0.25, 0.9, fw));
      float farK = smoothstep(700.0, 2500.0, dist);
      land += vec3(1.0, 0.74, 0.46) * urban * lightK * 9.0 * uNight * farK;
    }

    // rain soaks the grass a shade darker
    land *= 1.0 - 0.16 * uWet;
    // water
    vec3 col = land;
    if (wm > 0.02) {
      vec3 n = waterNormal(vWorld.xz, dist);
      vec3 R = reflect(-V, n);
      float fres = 0.02 + 0.98 * pow(1.0 - max(dot(n, V), 0.0), 5.0);
      vec3 skyR = mix(uHorizonColor, uSkyColor, pow(clamp(R.y, 0.0, 1.0), 0.45)) * 0.72;
      vec3 deep = vec3(0.010, 0.040, 0.062) * (uSunColor * 1.2 + uAmbient);
      vec3 shallow = albedo * 0.55;
      vec3 body = mix(deep, shallow, 0.25);
      float spec = pow(max(dot(R, uSunDir), 0.0), 380.0) * 14.0 + pow(max(dot(R, uSunDir), 0.0), 40.0) * 0.12;
      vec3 water = mix(body, skyR, fres) + uSunColor * spec;
      col = mix(land, water, smoothstep(0.02, 0.6, wm));
    }
    // aerial perspective: far country takes on the colour of the sky at the
    // horizon (blue-grey by day, pink at dawn and dusk), so the skyline reads
    // as distance instead of a dark band, and a low sun hazes it more
    float lowSun = 1.0 - clamp(uSunDir.y * 6.0, 0.0, 1.0);
    float aer = smoothstep(1500.0, 28000.0, dist) * (0.3 + 0.2 * lowSun) * (1.0 - uNight * 0.85);
    col = mix(col, uHorizonColor * 0.85, aer);
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;

/** Inside the airport boundary (white) over the inner patch, as a texture. */
function fieldMask(polys: PolyData[], half: number): THREE.Texture | null {
  if (!polys.length) return null;
  const S = 1024;
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d');
  if (!g) return null;
  g.fillStyle = '#000';
  g.fillRect(0, 0, S, S);
  g.fillStyle = '#fff';
  const k = S / (2 * half);
  for (const poly of polys) {
    g.beginPath();
    for (const ring of [poly.o, ...(poly.h ?? [])]) {
      for (let i = 0; i + 1 < ring.length; i += 2) {
        const x = (ring[i] + half) * k, y = (ring[i + 1] + half) * k;
        if (i === 0) g.moveTo(x, y);
        else g.lineTo(x, y);
      }
      g.closePath();
    }
    g.fill('evenodd');
  }
  const t = new THREE.CanvasTexture(c);
  t.flipY = false;
  t.colorSpace = THREE.NoColorSpace;
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}

export interface TerrainOptions {
  fieldElev: number; // metres MSL of the airfield (world y = 0)
  viewer: { x: number; z: number }; // tower position for curvature
  stride: number;
  /** returns how far to sink the terrain at a point (under airport pavement) */
  sink?: (x: number, z: number) => number;
  anisotropy: number;
  /** the airport boundary, mown in stripes parallel to the main runway */
  field?: { polys: PolyData[]; mowDir: [number, number] };
}

export class Terrain {
  readonly group = new THREE.Group();
  readonly field: HeightField;
  private materials: THREE.ShaderMaterial[] = [];

  constructor(patches: TerrainPatchData[], env: Environment, opts: TerrainOptions) {
    this.field = new HeightField(patches);
    const blank = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
    blank.needsUpdate = true;
    const fieldTex = opts.field && patches[0] ? fieldMask(opts.field.polys, patches[0].half) : null;
    const mow = new THREE.Vector2(...(opts.field?.mowDir ?? [1, 0]));
    patches.forEach((p, idx) => {
      const inner = idx > 0 ? patches[idx - 1] : null;
      const geo = this.buildGeometry(p, inner, opts);
      const ortho = this.texture(p.ortho, opts.anisotropy, true);
      const water = this.texture(p.waterMask, 1, false);
      const mat = new THREE.ShaderMaterial({
        uniforms: {
          ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog),
          uOrtho: { value: ortho },
          uWaterMask: { value: water },
          uDetail: { value: idx === 0 ? 1 : 0 },
          uField: { value: idx === 0 && fieldTex ? fieldTex : blank },
          uMowDir: { value: mow },
          uSunDir: env.uniforms.uSunDir,
          uSunColor: env.uniforms.uSunColor,
          uSkyColor: env.uniforms.uSkyColor,
          uHorizonColor: env.uniforms.uHorizonColor,
          uAmbient: env.uniforms.uAmbient,
          uTime: env.uniforms.uTime,
          uNight: env.uniforms.uNight,
          uWet: env.uniforms.uWet,
        },
        vertexShader: terrainVert,
        fragmentShader: terrainFrag,
        fog: true,
      });
      this.materials.push(mat);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.renderOrder = idx; // draw near patches first for early-z
      mesh.frustumCulled = idx > 0;
      mesh.name = `terrain_${p.name}`;
      this.group.add(mesh);
    });
  }

  private texture(img: ImageBitmap | HTMLImageElement | null, aniso: number, srgb: boolean): THREE.Texture {
    if (!img) {
      const t = new THREE.DataTexture(new Uint8Array([90, 100, 80, 255]), 1, 1);
      t.needsUpdate = true;
      return t;
    }
    const t = new THREE.Texture(img as TexImageSource as HTMLImageElement);
    t.flipY = false;
    t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    t.anisotropy = aniso;
    t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
    t.generateMipmaps = true;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.needsUpdate = true;
    return t;
  }

  private buildGeometry(p: TerrainPatchData, inner: TerrainPatchData | null, opts: TerrainOptions) {
    const s = Math.max(1, opts.stride);
    const Gs = Math.floor((p.grid - 1) / s) + 1;
    const step = ((2 * p.half) / (p.grid - 1)) * s;
    const H = p.heights;
    const G = p.grid;
    const hAt = (i: number, j: number) => H[Math.min(G - 1, j * s) * G + Math.min(G - 1, i * s)];
    const vx = opts.viewer.x;
    const vz = opts.viewer.z;
    const skirt = Math.max(4, step * 0.15);
    const holeHalf = inner ? inner.half : -1;

    const positions: number[] = [];
    const uvs: number[] = [];
    const normals: number[] = [];
    const idx: number[] = [];

    const vertY = (x: number, z: number, h: number) => {
      let y = h - opts.fieldElev - curvatureDrop(Math.hypot(x - vx, z - vz));
      if (opts.sink && p.half <= 4000) y -= opts.sink(x, z);
      return y;
    };

    for (let j = 0; j < Gs; j++) {
      for (let i = 0; i < Gs; i++) {
        const x = -p.half + i * step;
        const z = -p.half + j * step;
        let h = hAt(i, j);
        // on the hole boundary use the finer patch height to avoid cracks
        if (inner && Math.abs(x) <= inner.half + 1e-3 && Math.abs(z) <= inner.half + 1e-3) {
          h = sampleBilinear(inner, x, z);
        }
        positions.push(x, vertY(x, z, h), z);
        uvs.push((x + p.half) / (2 * p.half), (z + p.half) / (2 * p.half));
        // normal from central differences
        const hl = hAt(Math.max(0, i - 1), j);
        const hr = hAt(Math.min(Gs - 1, i + 1), j);
        const hd = hAt(i, Math.max(0, j - 1));
        const hu = hAt(i, Math.min(Gs - 1, j + 1));
        const nx = (hl - hr) / (2 * step);
        const nz = (hd - hu) / (2 * step);
        const inv = 1 / Math.hypot(nx, 1, nz);
        normals.push(nx * inv, inv, nz * inv);
      }
    }
    for (let j = 0; j < Gs - 1; j++) {
      for (let i = 0; i < Gs - 1; i++) {
        if (inner) {
          const x0 = -p.half + i * step;
          const z0 = -p.half + j * step;
          const x1 = x0 + step;
          const z1 = z0 + step;
          if (x0 >= -holeHalf - 1e-3 && x1 <= holeHalf + 1e-3 && z0 >= -holeHalf - 1e-3 && z1 <= holeHalf + 1e-3) continue;
        }
        const a = j * Gs + i;
        const b = a + 1;
        const c = a + Gs;
        const d = c + 1;
        // alternate diagonal for nicer triangulation
        if ((i + j) & 1) idx.push(a, c, b, b, c, d);
        else idx.push(a, c, d, a, d, b);
      }
    }
    // skirts around this patch's outer border (hide T-junction cracks with the coarser patch)
    const addSkirt = (ids: number[]) => {
      for (let k = 0; k < ids.length - 1; k++) {
        const v0 = ids[k];
        const v1 = ids[k + 1];
        const base = positions.length / 3;
        for (const v of [v0, v1]) {
          positions.push(positions[v * 3], positions[v * 3 + 1] - skirt, positions[v * 3 + 2]);
          uvs.push(uvs[v * 2], uvs[v * 2 + 1]);
          normals.push(normals[v * 3], normals[v * 3 + 1], normals[v * 3 + 2]);
        }
        idx.push(v0, base, v1, v1, base, base + 1);
      }
    };
    const top: number[] = [];
    const bottom: number[] = [];
    const left: number[] = [];
    const right: number[] = [];
    for (let i = 0; i < Gs; i++) {
      top.push(i);
      bottom.push((Gs - 1) * Gs + (Gs - 1 - i));
      left.push((Gs - 1 - i) * Gs);
      right.push(i * Gs + Gs - 1);
    }
    addSkirt(top);
    addSkirt(right);
    addSkirt(bottom);
    addSkirt(left);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setAttribute('aNormalT', new THREE.Float32BufferAttribute(normals, 3));
    geo.setIndex(idx);
    geo.computeBoundingSphere();
    return geo;
  }

  dispose() {
    this.group.traverse((o) => {
      if ((o as THREE.Mesh).geometry) (o as THREE.Mesh).geometry.dispose();
    });
    for (const m of this.materials) {
      (m.uniforms.uOrtho.value as THREE.Texture).dispose();
      (m.uniforms.uWaterMask.value as THREE.Texture).dispose();
      (m.uniforms.uField.value as THREE.Texture).dispose();
      m.dispose();
    }
  }
}

function sampleBilinear(p: TerrainPatchData, x: number, z: number) {
  const G = p.grid;
  const step = (2 * p.half) / (G - 1);
  const fx = (x + p.half) / step;
  const fz = (z + p.half) / step;
  const i = Math.min(G - 2, Math.max(0, Math.floor(fx)));
  const j = Math.min(G - 2, Math.max(0, Math.floor(fz)));
  const ax = Math.min(1, Math.max(0, fx - i));
  const az = Math.min(1, Math.max(0, fz - j));
  const h = p.heights;
  const a = h[j * G + i] * (1 - ax) + h[j * G + i + 1] * ax;
  const b = h[(j + 1) * G + i] * (1 - ax) + h[(j + 1) * G + i + 1] * ax;
  return a * (1 - az) + b * az;
}
