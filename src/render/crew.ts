import * as THREE from 'three';
import { Rng, wrapPi, clamp } from '../core/math';
import type { TowerCab, CabPost } from './towerCab';
import { CONSOLE_H } from './towerCab';

/**
 * Procedurally built and animated tower staff. Each crew member has a post
 * (console position) and wanders through a small agenda: working the
 * console, scanning with binoculars, getting coffee, briefing the supervisor,
 * and keying the radio when their position transmits.
 */

type Activity = 'work' | 'binoculars' | 'walk' | 'coffee' | 'talk' | 'point' | 'idle' | 'radio';

interface Limb {
  upper: THREE.Group;
  lower: THREE.Group;
}

const SKIN = [0xf1c27d, 0xe0ac69, 0xc68642, 0x8d5524, 0xffdbac, 0x6b4423];
const HAIR = [0x2c1b10, 0x0f0f0f, 0x6a4e2e, 0xb08d57, 0x8e8e8e, 0x3b2a1a];
const SHIRT = [0x2f4b7c, 0xf4f4f4, 0x7a8a99, 0x4b6b3a, 0x8c2f39, 0x1f2a36, 0xc9c1a8, 0x5c3d7a];
const PANTS = [0x22252b, 0x3b3f46, 0x4a4033, 0x1c2a3d];

class Person {
  readonly root = new THREE.Group();
  readonly hips = new THREE.Group();
  readonly torso = new THREE.Group();
  readonly head = new THREE.Group();
  readonly armL: Limb;
  readonly armR: Limb;
  readonly legL: Limb;
  readonly legR: Limb;
  readonly props: Record<string, THREE.Object3D> = {};
  heading = 0;
  phase = Math.random() * 10;
  speed = 0;

  constructor(rng: Rng, readonly name: string, readonly role: string) {
    const skin = new THREE.MeshStandardMaterial({ color: rng.pick(SKIN), roughness: 0.7 });
    const hair = new THREE.MeshStandardMaterial({ color: rng.pick(HAIR), roughness: 0.9 });
    const shirt = new THREE.MeshStandardMaterial({ color: rng.pick(SHIRT), roughness: 0.85 });
    const pants = new THREE.MeshStandardMaterial({ color: rng.pick(PANTS), roughness: 0.9 });
    const shoe = new THREE.MeshStandardMaterial({ color: 0x15120f, roughness: 0.6 });
    const scale = rng.range(0.94, 1.06);
    const build = rng.range(0.9, 1.15);

    this.root.add(this.hips);
    this.hips.position.y = 0.93 * scale;
    // pelvis
    const pelvis = new THREE.Mesh(new THREE.CapsuleGeometry(0.15 * build, 0.08, 4, 10), pants);
    pelvis.rotation.z = Math.PI / 2;
    pelvis.scale.set(1, 1, 0.75);
    this.hips.add(pelvis);
    // torso
    this.hips.add(this.torso);
    this.torso.position.y = 0.05;
    const chest = new THREE.Mesh(new THREE.CapsuleGeometry(0.17 * build, 0.3, 6, 12), shirt);
    chest.position.y = 0.27;
    chest.scale.set(1.05, 1, 0.7);
    this.torso.add(chest);
    // head
    this.torso.add(this.head);
    this.head.position.y = 0.6;
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.055, 0.1, 8), skin);
    neck.position.y = -0.04;
    this.head.add(neck);
    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.105, 16, 12), skin);
    skull.scale.set(0.92, 1.1, 1);
    skull.position.y = 0.1;
    this.head.add(skull);
    const hairMesh = new THREE.Mesh(new THREE.SphereGeometry(0.112, 16, 10, 0, Math.PI * 2, 0, Math.PI * rng.range(0.45, 0.6)), hair);
    hairMesh.position.y = 0.12;
    hairMesh.rotation.x = -0.25;
    this.head.add(hairMesh);
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.04, 6), skin);
    nose.rotation.x = -Math.PI / 2;
    nose.position.set(0, 0.09, -0.105);
    this.head.add(nose);
    for (const sx of [-0.035, 0.035]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.011, 6, 6), new THREE.MeshStandardMaterial({ color: 0x111111 }));
      eye.position.set(sx, 0.125, -0.095);
      this.head.add(eye);
    }
    // headset
    const headsetMat = new THREE.MeshStandardMaterial({ color: 0x111214, roughness: 0.5 });
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.012, 6, 18, Math.PI), headsetMat);
    band.position.y = 0.12;
    this.head.add(band);
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.03, 12), headsetMat);
    cup.rotation.z = Math.PI / 2;
    cup.position.set(0.108, 0.1, 0);
    this.head.add(cup);
    const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.13, 6), headsetMat);
    boom.rotation.x = Math.PI / 2.3;
    boom.position.set(0.1, 0.06, -0.06);
    this.head.add(boom);

    const mkLimb = (len1: number, len2: number, r: number, mat: THREE.Material, handMat?: THREE.Material): Limb => {
      const upper = new THREE.Group();
      const u = new THREE.Mesh(new THREE.CapsuleGeometry(r, len1 - 2 * r, 4, 8), mat);
      u.position.y = -len1 / 2;
      upper.add(u);
      const lower = new THREE.Group();
      lower.position.y = -len1;
      upper.add(lower);
      const l = new THREE.Mesh(new THREE.CapsuleGeometry(r * 0.85, len2 - 2 * r, 4, 8), mat);
      l.position.y = -len2 / 2;
      lower.add(l);
      if (handMat) {
        const hand = new THREE.Mesh(new THREE.SphereGeometry(r * 1.1, 8, 6), handMat);
        hand.position.y = -len2 - 0.02;
        lower.add(hand);
      } else {
        const foot = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.06, 0.24), shoe);
        foot.position.set(0, -len2 - 0.02, -0.05);
        lower.add(foot);
      }
      return { upper, lower };
    };
    this.armL = mkLimb(0.3 * scale, 0.28 * scale, 0.045 * build, shirt, skin);
    this.armR = mkLimb(0.3 * scale, 0.28 * scale, 0.045 * build, shirt, skin);
    this.armL.upper.position.set(-0.21 * build, 0.47, 0);
    this.armR.upper.position.set(0.21 * build, 0.47, 0);
    this.torso.add(this.armL.upper, this.armR.upper);
    this.legL = mkLimb(0.46 * scale, 0.44 * scale, 0.065 * build, pants);
    this.legR = mkLimb(0.46 * scale, 0.44 * scale, 0.065 * build, pants);
    this.legL.upper.position.set(-0.095 * build, -0.02, 0);
    this.legR.upper.position.set(0.095 * build, -0.02, 0);
    this.hips.add(this.legL.upper, this.legR.upper);

    // props
    const bino = new THREE.Group();
    for (const x of [-0.035, 0.035]) {
      const t = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.032, 0.15, 10), headsetMat);
      t.rotation.x = Math.PI / 2;
      t.position.x = x;
      bino.add(t);
    }
    bino.visible = false;
    this.head.add(bino);
    bino.position.set(0, 0.12, -0.17);
    this.props.binoculars = bino;
    const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.036, 0.1, 12), new THREE.MeshStandardMaterial({ color: rng.pick([0xffffff, 0x1f4e79, 0x7a1f1f, 0x2f2f2f]), roughness: 0.4 }));
    mug.visible = false;
    this.armR.lower.add(mug);
    mug.position.set(0, -0.32, -0.03);
    this.props.mug = mug;
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.2, 0.004), new THREE.MeshStandardMaterial({ color: 0xf5f3e6 }));
    strip.visible = false;
    this.armL.lower.add(strip);
    strip.position.set(0, -0.35, -0.04);
    this.props.strip = strip;

    this.root.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        m.castShadow = true;
        m.receiveShadow = true;
      }
    });
  }

  pose(p: {
    walk?: number; // walk cycle amount 0..1
    armReach?: number; // arms forward (typing/console)
    typing?: number;
    binoculars?: number;
    drink?: number;
    point?: number;
    talk?: number;
    radio?: number;
    lean?: number;
    look?: number; // head yaw
    lookUp?: number;
  }, t: number) {
    const w = p.walk ?? 0;
    const ph = this.phase;
    const swing = Math.sin(ph) * 0.5 * w;
    this.legL.upper.rotation.x = swing;
    this.legR.upper.rotation.x = -swing;
    this.legL.lower.rotation.x = Math.max(0, -Math.sin(ph)) * 0.9 * w;
    this.legR.lower.rotation.x = Math.max(0, Math.sin(ph)) * 0.9 * w;
    this.hips.position.y = 0.93 + Math.abs(Math.cos(ph)) * 0.03 * w;
    this.torso.rotation.y = Math.sin(ph) * 0.08 * w;

    const reach = p.armReach ?? 0;
    const typing = p.typing ?? 0;
    const bin = p.binoculars ?? 0;
    const drink = p.drink ?? 0;
    const point = p.point ?? 0;
    const talk = p.talk ?? 0;
    const radio = p.radio ?? 0;
    // base: arms hang and swing opposite to legs
    let lx = -swing * 0.7;
    let rx = swing * 0.7;
    let lzx = 0.08;
    let rzx = -0.08;
    let lex = -0.15;
    let rex = -0.15;
    // console work: forearms forward onto the desk
    lx += -0.55 * reach;
    rx += -0.55 * reach;
    lex += -0.9 * reach;
    rex += -0.9 * reach;
    if (typing > 0) {
      lex += Math.sin(t * 13) * 0.06 * typing;
      rex += Math.sin(t * 11 + 1) * 0.06 * typing;
    }
    // binoculars: both hands to the face
    lx += -1.25 * bin;
    rx += -1.25 * bin;
    lzx += 0.35 * bin;
    rzx += -0.35 * bin;
    lex += -1.6 * bin;
    rex += -1.6 * bin;
    // coffee: right hand to mouth
    rx += -0.9 * drink;
    rex += -1.9 * drink;
    rzx += -0.25 * drink;
    // pointing out of the window with the right arm
    rx += -1.35 * point;
    rex += 0.1 * point;
    // talking gestures
    if (talk > 0) {
      lx += (-0.4 + Math.sin(t * 2.3) * 0.25) * talk;
      lex += (-0.9 + Math.sin(t * 3.1) * 0.3) * talk;
    }
    // keying the mic / touching the headset
    lx += -0.6 * radio;
    lex += -2.1 * radio;
    lzx += 0.5 * radio;
    this.armL.upper.rotation.set(lx, 0, lzx);
    this.armR.upper.rotation.set(rx, 0, rzx);
    this.armL.lower.rotation.x = lex;
    this.armR.lower.rotation.x = rex;
    this.props.binoculars.visible = bin > 0.6;
    this.props.mug.visible = drink > 0.05 || (p.armReach ?? 0) < -1;

    const lean = p.lean ?? 0;
    this.torso.rotation.x = -0.18 * lean + 0.02 * Math.sin(t * 1.3);
    this.head.rotation.y = (p.look ?? 0) + Math.sin(t * 0.37 + this.phase) * 0.08 + Math.sin(t * 7) * 0.02 * talk;
    this.head.rotation.x = -(p.lookUp ?? 0) + 0.1 * lean + Math.sin(t * 2.1) * 0.03 * talk - 0.25 * drink;
  }
}

interface Task {
  kind: Activity;
  until: number;
  to?: THREE.Vector3;
  face?: number;
  next?: Task;
}

export class CrewMember {
  readonly person: Person;
  private task: Task;
  private blend: Record<string, number> = { walk: 0, armReach: 0, typing: 0, binoculars: 0, drink: 0, point: 0, talk: 0, radio: 0, lean: 0 };
  private path: THREE.Vector3[] = [];
  radioUntil = 0;
  lookTarget = 0;

  constructor(
    rng: Rng,
    readonly name: string,
    readonly post: CabPost,
    readonly position: string,
    private cab: TowerCab,
    private rngLocal = new Rng(Math.floor(rng.next() * 1e9)),
  ) {
    this.person = new Person(rng, name, position);
    this.person.root.position.set(post.x, 0, post.z);
    this.person.heading = post.facing;
    this.task = { kind: 'work', until: rngLocal.range(4, 18) };
  }

  get root() {
    return this.person.root;
  }

  keyRadio(now: number, dur: number) {
    this.radioUntil = Math.max(this.radioUntil, now + dur);
  }

  private postPoint() {
    return new THREE.Vector3(this.post.x, 0, this.post.z);
  }

  private planPath(to: THREE.Vector3) {
    // walk around the cab along a ring so we never cut through consoles or the stairs
    const from = this.person.root.position.clone();
    const R = this.cab.walkRadius;
    const a0 = Math.atan2(from.x, -from.z);
    const a1 = Math.atan2(to.x, -to.z);
    let d = wrapPi(a1 - a0);
    const pts: THREE.Vector3[] = [];
    const n = Math.max(2, Math.ceil(Math.abs(d) / 0.35));
    for (let i = 1; i < n; i++) {
      const a = a0 + (d * i) / n;
      pts.push(new THREE.Vector3(Math.sin(a) * R, 0, -Math.cos(a) * R));
    }
    pts.push(to.clone());
    this.path = pts;
  }

  private choose(now: number) {
    const r = this.rngLocal.next();
    const back: Task = { kind: 'walk', until: now + 60, to: this.postPoint(), next: { kind: 'work', until: 0 } };
    if (r < 0.5) {
      this.task = { kind: 'work', until: now + this.rngLocal.range(8, 25) };
    } else if (r < 0.68) {
      this.task = { kind: 'binoculars', until: now + this.rngLocal.range(4, 9), face: this.post.facing + this.rngLocal.range(-0.6, 0.6) };
    } else if (r < 0.76) {
      this.task = { kind: 'point', until: now + this.rngLocal.range(2, 4), face: this.post.facing + this.rngLocal.range(-0.5, 0.5) };
    } else if (r < 0.88) {
      const spot = this.cab.coffeeSpot.clone().add(new THREE.Vector3(this.rngLocal.range(-0.3, 0.3), 0, this.rngLocal.range(-0.3, 0.3)));
      this.task = { kind: 'walk', until: now + 60, to: spot, next: { kind: 'coffee', until: 0, next: back } };
      this.planPath(spot);
    } else {
      const spot = this.cab.supervisorSpot.clone().add(new THREE.Vector3(this.rngLocal.range(-0.4, 0.4), 0, this.rngLocal.range(-0.4, 0.4)));
      this.task = { kind: 'walk', until: now + 60, to: spot, next: { kind: 'talk', until: 0, next: back } };
      this.planPath(spot);
    }
  }

  update(dt: number, now: number) {
    const P = this.person;
    const tk = this.task;
    const goal: Record<string, number> = { walk: 0, armReach: 0, typing: 0, binoculars: 0, drink: 0, point: 0, talk: 0, radio: 0, lean: 0 };
    let faceGoal = P.heading;
    let lookUp = 0;

    if (tk.kind === 'walk' && tk.to) {
      if (!this.path.length) this.planPath(tk.to);
      const tgt = this.path[0];
      const pos = P.root.position;
      const dx = tgt.x - pos.x;
      const dz = tgt.z - pos.z;
      const d = Math.hypot(dx, dz);
      const v = 1.05;
      if (d < 0.08) {
        this.path.shift();
        if (!this.path.length) {
          const nxt = tk.next ?? { kind: 'work', until: 0 };
          this.task = { ...nxt, until: now + (nxt.kind === 'coffee' ? 7 : nxt.kind === 'talk' ? 10 : this.rngLocal.range(8, 20)) };
          if (nxt.kind === 'walk' && nxt.to) this.planPath(nxt.to);
        }
      } else {
        const step = Math.min(d, v * dt);
        pos.x += (dx / d) * step;
        pos.z += (dz / d) * step;
        faceGoal = Math.atan2(dx, -dz);
        goal.walk = 1;
        P.phase += dt * 7.2;
      }
    } else if (tk.kind === 'work') {
      faceGoal = this.post.facing;
      goal.armReach = 1;
      goal.typing = 0.8;
      goal.lean = 0.6;
      lookUp = -0.45;
      // drift back to post if displaced
      const pp = this.postPoint();
      P.root.position.lerp(pp, 1 - Math.exp(-dt * 2));
    } else if (tk.kind === 'binoculars') {
      faceGoal = tk.face ?? this.post.facing;
      goal.binoculars = 1;
      lookUp = 0.05;
    } else if (tk.kind === 'point') {
      faceGoal = tk.face ?? this.post.facing;
      goal.point = 1;
      goal.talk = 0.3;
      lookUp = 0.1;
    } else if (tk.kind === 'coffee') {
      faceGoal = Math.atan2(this.cab.coffeeSpot.x * 2 - P.root.position.x, -(this.cab.coffeeSpot.z * 2 - P.root.position.z));
      goal.drink = (Math.sin(now * 0.9) > 0.3 ? 1 : 0.3);
    } else if (tk.kind === 'talk') {
      faceGoal = Math.atan2(-P.root.position.x, P.root.position.z);
      goal.talk = 1;
    }
    if (now < this.radioUntil) {
      goal.radio = 1;
      goal.typing = 0;
    }
    if (tk.kind !== 'walk' && now > tk.until) {
      if (tk.next) {
        const nxt = tk.next;
        this.task = { ...nxt, until: now + 60 };
        if (nxt.kind === 'walk' && nxt.to) this.planPath(nxt.to);
      } else this.choose(now);
    }

    const k = 1 - Math.exp(-dt * 4);
    for (const key of Object.keys(goal)) this.blend[key] += (goal[key] - this.blend[key]) * k;
    P.heading += wrapPi(faceGoal - P.heading) * (1 - Math.exp(-dt * 5));
    P.root.rotation.y = -P.heading;
    P.pose({ ...this.blend, lookUp: clamp(lookUp, -0.6, 0.4) } as never, now);
  }
}

export class Crew {
  readonly group = new THREE.Group();
  readonly members: CrewMember[] = [];

  constructor(cab: TowerCab, count: number, positions: string[], seed = 7) {
    const rng = new Rng(seed);
    const names = ['Rivera', 'Okafor', 'Chen', 'Kowalski', 'Haddad', 'Nakamura', 'Brooks', 'Silva', 'Patel', 'Johansson'];
    const posts = cab.posts.slice(0, count);
    posts.forEach((post, i) => {
      const m = new CrewMember(rng, names[(i + seed) % names.length], post, positions[i] ?? post.name, cab);
      this.members.push(m);
      this.group.add(m.root);
    });
  }

  /** Crew member working a given position (CD/GND/TWR/CIC) if any. */
  byPosition(pos: string) {
    return this.members.find((m) => m.position === pos) ?? null;
  }

  update(dt: number, now: number) {
    for (const m of this.members) m.update(dt, now);
  }
}

export { CONSOLE_H };
