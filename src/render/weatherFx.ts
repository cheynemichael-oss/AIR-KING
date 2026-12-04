import * as THREE from 'three';

// Rain falling past the tower: streaks in a box that travels with the
// camera, so it is always raining around you whichever way you look. The
// drops wrap round the box on the GPU; nothing moves on the CPU.

const N = 5200;
const BOX = new THREE.Vector3(150, 90, 150);

const vert = /* glsl */ `
  attribute vec4 aSeed;   // xyz: place in the box (0..1), w: speed jitter
  attribute float aEnd;   // 0: head of the streak, 1: tail
  uniform vec3 uCam;
  uniform vec3 uBox;
  uniform float uTime;
  uniform float uRain;
  uniform vec2 uWind;
  varying float vA;
  #include <common>
  #include <logdepthbuf_pars_vertex>
  void main() {
    float speed = 8.5 + aSeed.w * 2.5;
    vec3 vel = vec3(uWind.x, -speed, uWind.y);
    vec3 p = aSeed.xyz * uBox + vel * uTime;
    // wrap into a box centred on the camera
    p = mod(p - uCam + uBox * 0.5, uBox) + uCam - uBox * 0.5;
    p -= vel * 0.075 * aEnd;
    vec4 mv = viewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    #include <logdepthbuf_vertex>
    float d = length(p - uCam);
    // only some of the drops in light rain; none right on the glass
    float on = step(aSeed.w, uRain * 1.05);
    vA = on * smoothstep(5.0, 12.0, d) * (1.0 - smoothstep(40.0, 74.0, d)) * (1.0 - aEnd * 0.9);
  }
`;

const frag = /* glsl */ `
  uniform vec3 uColor;
  varying float vA;
  #include <common>
  #include <logdepthbuf_pars_fragment>
  void main() {
    #include <logdepthbuf_fragment>
    if (vA < 0.01) discard;
    gl_FragColor = vec4(uColor, vA * 0.24);
  }
`;

export class RainFx {
  readonly mesh: THREE.LineSegments;
  private u = {
    uCam: { value: new THREE.Vector3() },
    uBox: { value: BOX.clone() },
    uTime: { value: 0 },
    uRain: { value: 0 },
    uWind: { value: new THREE.Vector2(1.5, 0.8) },
    uColor: { value: new THREE.Color(0.75, 0.78, 0.82) },
  };

  constructor() {
    const seed = new Float32Array(N * 2 * 4);
    const end = new Float32Array(N * 2);
    const pos = new Float32Array(N * 2 * 3);
    for (let i = 0; i < N; i++) {
      const s = [Math.random(), Math.random(), Math.random(), Math.random()];
      for (let k = 0; k < 2; k++) {
        seed.set(s, (i * 2 + k) * 4);
        end[i * 2 + k] = k;
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 4));
    g.setAttribute('aEnd', new THREE.BufferAttribute(end, 1));
    const mat = new THREE.ShaderMaterial({ uniforms: this.u, vertexShader: vert, fragmentShader: frag, transparent: true, depthWrite: false });
    this.mesh = new THREE.LineSegments(g, mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 20;
    this.mesh.visible = false;
  }

  /** windDir: where the wind blows from (rad, true), kt. */
  update(dt: number, cam: THREE.Vector3, rain: number, light: THREE.Color, windFrom: number, windKt: number) {
    const u = this.u;
    u.uTime.value += dt;
    // the wrap is periodic, so keep the clock small for float precision
    if (u.uTime.value > 3600) u.uTime.value -= 3600;
    u.uCam.value.copy(cam);
    u.uRain.value = rain;
    const w = windKt * 0.5144 * 0.6;
    u.uWind.value.set(-Math.sin(windFrom) * w, Math.cos(windFrom) * w);
    u.uColor.value.copy(light);
    this.mesh.visible = rain > 0.02;
  }
}
