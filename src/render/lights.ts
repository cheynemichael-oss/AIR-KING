import * as THREE from 'three';

/**
 * Point lights drawn as glowing sprites (runway/taxiway/approach lights,
 * obstruction lights, aircraft lights). Thousands of them cost one draw call.
 */
export const LightKind = {
  steady: 0,
  /** sequenced flasher ("the rabbit"), flashes when fract(t*2 - phase) passes 0 */
  rabbit: 1,
  /** runway guard lights: alternate pairs at 1 Hz */
  wigwag: 2,
  /** red obstruction light, slow blink */
  obstruction: 3,
  /** aircraft anti-collision beacon */
  beacon: 4,
  /** aircraft wingtip strobe (double flash) */
  strobe: 5,
} as const;

const vert = /* glsl */ `
  attribute vec3 color;
  attribute float aSize;
  attribute float aKind;
  attribute float aPhase;
  attribute float aDay;
  uniform float uTime;
  uniform float uNight;
  uniform float uPixelScale;
  uniform float uGain;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSharp;
  #include <common>
  #include <logdepthbuf_pars_vertex>
  void main() {
    if (aSize <= 0.0) {
      // switched off: park outside the clip volume
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      vAlpha = 0.0;
      vSharp = 1.0;
      vColor = vec3(0.0);
      return;
    }
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    #include <logdepthbuf_vertex>
    float dist = max(1.0, -mv.z);
    // apparent size of the lamp's glow in pixels
    float px = aSize * uPixelScale / dist;
    float k = 1.0;
    if (aKind > 0.5 && aKind < 1.5) {
      float t = fract(uTime * 2.0 - aPhase);
      k = (1.0 - smoothstep(0.0, 0.06, t)) * 3.5;
      px *= 1.6;
    } else if (aKind > 1.5 && aKind < 2.5) {
      k = step(0.5, fract(uTime - aPhase)) * 1.6;
    } else if (aKind > 2.5 && aKind < 3.5) {
      k = smoothstep(0.0, 0.1, fract(uTime * 0.55 + aPhase)) * (1.0 - smoothstep(0.45, 0.6, fract(uTime * 0.55 + aPhase)));
    } else if (aKind > 3.5 && aKind < 4.5) {
      float t = fract(uTime * 0.9 + aPhase);
      k = (1.0 - smoothstep(0.0, 0.12, t)) * 2.5;
    } else if (aKind > 4.5) {
      float t = fract(uTime * 0.8 + aPhase);
      k = ((1.0 - smoothstep(0.0, 0.035, t)) + (1.0 - smoothstep(0.0, 0.035, abs(t - 0.12)))) * 4.0;
      px *= 1.8;
    }
    float vis = mix(aDay, 1.0, uNight);
    // The sprite holds a bright core plus its halo. Distant lamps keep a
    // readable 3 px dot with a flatter profile and fade gently instead of
    // shrinking away; close ones stop growing so they never balloon into glare.
    float size = clamp(px * 2.2, 2.5, 15.0);
    vSharp = mix(1.8, 10.0, smoothstep(3.0, 10.0, size));
    // atmospheric extinction (about 55% left at 18 km)
    vAlpha = vis * k * clamp(px / 1.1, 0.3, 1.0) * uGain * exp(-dist / 30000.0);
    vColor = color;
    gl_PointSize = size;
    if (vAlpha < 0.002) gl_PointSize = 0.0;
  }
`;

const frag = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSharp;
  #include <common>
  #include <logdepthbuf_pars_fragment>
  void main() {
    #include <logdepthbuf_fragment>
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(p, p);
    if (r2 > 1.0) discard;
    float core = exp(-r2 * vSharp);
    float halo = exp(-r2 * 3.0) * 0.22 * (1.0 - r2);
    float a = (core * 1.1 + halo * 0.7) * vAlpha;
    gl_FragColor = vec4(vColor * a, 1.0);
  }
`;

export class LightField {
  readonly points: THREE.Points;
  readonly material: THREE.ShaderMaterial;
  private pos: number[] = [];
  private col: number[] = [];
  private size: number[] = [];
  private kind: number[] = [];
  private phase: number[] = [];
  private day: number[] = [];
  private geo = new THREE.BufferGeometry();
  readonly uniforms = {
    uTime: { value: 0 },
    uNight: { value: 0 },
    uPixelScale: { value: 800 },
    uGain: { value: 1 },
  };

  constructor(readonly dynamic = false) {
    this.material = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      vertexShader: vert,
      fragmentShader: frag,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      toneMapped: false,
    });
    this.points = new THREE.Points(this.geo, this.material);
    this.points.frustumCulled = false;
    this.points.renderOrder = 10;
  }

  get count() {
    return this.size.length;
  }

  /** Add a light; returns its index. Colour is linear RGB (can exceed 1 for very bright lights). */
  add(x: number, y: number, z: number, color: THREE.Color | [number, number, number], size = 1.2, kind = 0, phase = 0, day = 0.08) {
    this.pos.push(x, y, z);
    if (Array.isArray(color)) this.col.push(color[0], color[1], color[2]);
    else this.col.push(color.r, color.g, color.b);
    this.size.push(size);
    this.kind.push(kind);
    this.phase.push(phase);
    this.day.push(day);
    return this.size.length - 1;
  }

  build() {
    const g = this.geo;
    const usage = this.dynamic ? THREE.DynamicDrawUsage : THREE.StaticDrawUsage;
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3).setUsage(usage));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3).setUsage(usage));
    g.setAttribute('aSize', new THREE.Float32BufferAttribute(this.size, 1).setUsage(usage));
    g.setAttribute('aKind', new THREE.Float32BufferAttribute(this.kind, 1));
    g.setAttribute('aPhase', new THREE.Float32BufferAttribute(this.phase, 1));
    g.setAttribute('aDay', new THREE.Float32BufferAttribute(this.day, 1).setUsage(usage));
    g.computeBoundingSphere();
  }

  /** Dynamic fields: move a light. */
  setPos(i: number, x: number, y: number, z: number) {
    const a = this.geo.attributes.position as THREE.BufferAttribute;
    a.setXYZ(i, x, y, z);
  }

  setColor(i: number, r: number, g: number, b: number) {
    const a = this.geo.attributes.color as THREE.BufferAttribute;
    a.setXYZ(i, r, g, b);
  }

  setSize(i: number, s: number) {
    (this.geo.attributes.aSize as THREE.BufferAttribute).setX(i, s);
  }

  setDay(i: number, d: number) {
    (this.geo.attributes.aDay as THREE.BufferAttribute).setX(i, d);
  }

  commit() {
    const a = this.geo.attributes;
    (a.position as THREE.BufferAttribute).needsUpdate = true;
    (a.color as THREE.BufferAttribute).needsUpdate = true;
    (a.aSize as THREE.BufferAttribute).needsUpdate = true;
    (a.aDay as THREE.BufferAttribute).needsUpdate = true;
  }

  update(time: number, night: number, camera: THREE.PerspectiveCamera, viewportH: number) {
    this.uniforms.uTime.value = time;
    this.uniforms.uNight.value = night;
    this.uniforms.uPixelScale.value = viewportH / (2 * Math.tan(((camera.fov * Math.PI) / 180) / 2));
  }
}
