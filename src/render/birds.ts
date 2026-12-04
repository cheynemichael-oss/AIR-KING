import * as THREE from 'three';
import type { Flock } from '../sim/wildlife';
import { BIRD } from '../sim/wildlife';
import type { WorldFrame } from './frame';

// Flocks of birds: one instanced mesh, wings flapped in the vertex shader.
// Circling flocks wheel round their centre, birds on the grass sit and
// shuffle, flushed ones beat hard and climb away. Birds are tiny from the
// tower, so they are drawn a little larger with distance to stay readable.

const MAX = 700;

const vert = /* glsl */ `
  attribute float aWing;     // 0 body, -1 / +1 wing tip side
  attribute vec3 aFlap;      // phase, rate (Hz), amplitude (rad)
  attribute vec3 aTint;
  uniform float uTime;
  varying vec3 vColor;
  #include <common>
  #include <fog_pars_vertex>
  #include <logdepthbuf_pars_vertex>
  void main() {
    vec3 p = position;
    if (aWing != 0.0) {
      // wing beats: rotate the wing about the body's long axis
      float a = sin(uTime * aFlap.y * 6.2832 + aFlap.x) * aFlap.z;
      float s = abs(p.x);
      p.y += s * sin(a);
      p.x = sign(p.x) * s * cos(a);
    }
    vec4 mvPosition = modelViewMatrix * instanceMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    vColor = aTint;
    #include <logdepthbuf_vertex>
    #include <fog_vertex>
  }
`;

const frag = /* glsl */ `
  uniform vec3 uLight;
  varying vec3 vColor;
  #include <common>
  #include <fog_pars_fragment>
  #include <logdepthbuf_pars_fragment>
  void main() {
    #include <logdepthbuf_fragment>
    gl_FragColor = vec4(vColor * uLight, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;

/** A bird 1 m across: a body and two swept wings, nose along -z. */
function birdGeometry() {
  // x across, y up, z along (nose -z)
  const P = [
    // body (thin diamond)
    0, 0.04, -0.32, 0.06, 0, 0.0, 0, -0.03, 0.28,
    0, 0.04, -0.32, 0, -0.03, 0.28, -0.06, 0, 0.0,
    // right wing
    0.04, 0, -0.08, 0.5, 0, 0.06, 0.04, 0, 0.1,
    // left wing
    -0.04, 0, -0.08, -0.04, 0, 0.1, -0.5, 0, 0.06,
  ];
  const wing = [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0];
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('aWing', new THREE.Float32BufferAttribute(wing, 1));
  return g;
}

interface BirdSlot {
  /** per-bird randoms */
  a: number;
  b: number;
  c: number;
}

export class BirdRenderer {
  readonly mesh: THREE.InstancedMesh;
  private flap: THREE.InstancedBufferAttribute;
  private tint: THREE.InstancedBufferAttribute;
  private rnd: BirdSlot[] = [];
  private u = { uTime: { value: 0 }, uLight: { value: new THREE.Color(1, 1, 1) } };
  private m = new THREE.Matrix4();
  private q = new THREE.Quaternion();
  private e = new THREE.Euler(0, 0, 0, 'YXZ');
  private v = new THREE.Vector3();
  private sc = new THREE.Vector3();
  private col = new THREE.Color();

  constructor(private frame: WorldFrame) {
    const g = birdGeometry();
    this.flap = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 3), 3);
    this.tint = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 3), 3);
    g.setAttribute('aFlap', this.flap);
    g.setAttribute('aTint', this.tint);
    const mat = new THREE.ShaderMaterial({
      uniforms: { ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog), ...this.u },
      vertexShader: vert,
      fragmentShader: frag,
      fog: true,
      side: THREE.DoubleSide,
    });
    // share the live uniforms (the clone above copied fog only)
    mat.uniforms.uTime = this.u.uTime;
    mat.uniforms.uLight = this.u.uLight;
    this.mesh = new THREE.InstancedMesh(g, mat, MAX);
    this.mesh.count = 0;
    this.mesh.frustumCulled = false;
    this.mesh.name = 'birds';
    for (let i = 0; i < MAX; i++) this.rnd.push({ a: Math.random(), b: Math.random(), c: Math.random() });
  }

  update(flocks: readonly Flock[], time: number, cam: THREE.Vector3, pxAngle: number, light: THREE.Color) {
    this.u.uTime.value = time;
    this.u.uLight.value.copy(light);
    let n = 0;
    for (const fl of flocks) {
      if (fl.state === 'gone') continue;
      const info = BIRD[fl.kind];
      this.col.setHex(info.color);
      const gy = this.frame.y(fl.x, fl.z, 0);
      for (let i = 0; i < fl.n && n < MAX; i++, n++) {
        const r = this.rnd[(fl.id * 37 + i) % MAX];
        let x: number, y: number, z: number, hdg: number, bank = 0;
        let rate = 3.2 + r.a * 1.2, amp = 0.75;
        if (fl.state === 'ground') {
          // sitting on the grass, a few shuffling about
          const ang = r.a * Math.PI * 2, rad = Math.sqrt(r.b) * fl.r;
          x = fl.x + Math.cos(ang) * rad;
          z = fl.z + Math.sin(ang) * rad;
          y = this.frame.y(x, z, 0.12 + Math.max(0, Math.sin(time * 1.3 + r.c * 40) - 0.92) * 3);
          hdg = r.c * Math.PI * 2 + Math.sin(time * 0.2 + r.a * 9) * 0.6;
          amp = Math.sin(time * 1.3 + r.c * 40) > 0.92 ? 0.9 : 0.05;
          rate = 6;
        } else {
          // wheeling round the centre; scattering birds fly off in a loose stream
          const dir = r.c < 0.5 ? 1 : -1;
          const w = (0.25 + r.b * 0.15) * dir;
          const ang = r.a * Math.PI * 2 + time * w;
          const rad = fl.r * (0.35 + 0.65 * r.b);
          x = fl.x + Math.cos(ang) * rad;
          z = fl.z + Math.sin(ang) * rad * 0.8;
          y = gy + Math.max(2, fl.alt + Math.sin(time * 0.7 + r.c * 20) * fl.r * 0.12 + (r.c - 0.5) * 8);
          // tangent of the circle
          hdg = Math.atan2(-Math.sin(ang) * dir, Math.cos(ang) * 0.8 * dir) + Math.PI / 2;
          bank = -0.4 * dir;
          if (fl.state === 'scatter') {
            hdg = Math.atan2(fl.vx, -fl.vz) + (r.a - 0.5) * 0.6;
            rate *= 1.5;
            bank = 0;
          }
        }
        // scale: real size close up, at least ~4.5 px across far away so a
        // flock reads as birds, not noise
        const d = Math.hypot(x - cam.x, y - cam.y, z - cam.z);
        const s = Math.max(info.size, d * pxAngle * 4.5);
        this.e.set(0, -hdg, bank);
        this.q.setFromEuler(this.e);
        this.m.compose(this.v.set(x, y, z), this.q, this.sc.setScalar(s));
        this.mesh.setMatrixAt(n, this.m);
        this.flap.setXYZ(n, r.a * 6.28, rate, amp);
        const k = 0.85 + r.b * 0.3;
        this.tint.setXYZ(n, this.col.r * k, this.col.g * k, this.col.b * k);
      }
    }
    this.mesh.count = n;
    this.mesh.instanceMatrix.needsUpdate = true;
    this.flap.needsUpdate = true;
    this.tint.needsUpdate = true;
  }
}
