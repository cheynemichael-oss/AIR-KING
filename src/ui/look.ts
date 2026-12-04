import * as THREE from 'three';
import { clamp, wrapPi } from '../core/math';
import type { GyroLook } from './gyro';

export type LookMode = 'free' | 'console' | 'focus';

export interface LookCallbacks {
  onTap(x: number, y: number): void;
  onModeChange(mode: LookMode): void;
}

/**
 * First-person look controller for the tower cab.
 *  - swipe anywhere to look around: the scene stays under your finger, a
 *    flick carries on and slows (or, inverted, the view turns the way you
 *    swipe); two fingers pinch the binoculars in and out
 *  - looking down at the console (once you let go) eases onto the terminal
 *  - a tap on a display "leans in" to it (focus mode); swipe to back out
 *  - with gyro look on, turning the phone turns the view as well; at the
 *    console a deliberate tilt up (or a turn away) stands you back up
 * Everything else is a tap, forwarded to the game for picking.
 */
export class LookController {
  yaw = 0; // world heading of view (0 = north)
  pitch = -0.08;
  baseFov = 62;
  zoom = 1; // binocular magnification
  mode: LookMode = 'free';

  readonly eye = new THREE.Vector3();
  readonly position = new THREE.Vector3();
  readonly quaternion = new THREE.Quaternion();
  fov = 62;

  /** swipe turns the view the way the finger moves, instead of dragging the scene */
  invert = false;

  private vYaw = 0;
  private vPitch = 0;
  private dragging = false;
  /** past the tap slop: the swipe is turning the view */
  private swiping = false;
  private pointerId = -1;
  private startX = 0;
  private startY = 0;
  private lastX = 0;
  private lastY = 0;
  private lastT = 0;
  private moved = 0;
  private downT = 0;
  /** recent view angles while swiping, for a steady flick speed on release */
  private trail: { t: number; yaw: number; pitch: number }[] = [];
  private fingers = new Map<number, { x: number; y: number }>();
  private pinch: { d0: number; z0: number } | null = null;

  private consolePose = { pos: new THREE.Vector3(), quat: new THREE.Quaternion(), fov: 58 };
  private focusPose: { pos: THREE.Vector3; quat: THREE.Quaternion; fov: number } | null = null;
  private turnTo: { yaw: number; pitch: number } | null = null;
  consoleYaw = 0;
  private consoleCooldown = 0;
  /** phone motion, when gyro look is on */
  gyro: GyroLook | null = null;
  private tiltUp = 0;
  private tiltTurn = 0;

  constructor(private el: HTMLElement, private cb: LookCallbacks) {
    el.addEventListener('pointerdown', this.onDown);
    window.addEventListener('pointermove', this.onMove);
    window.addEventListener('pointerup', this.onUp);
    window.addEventListener('pointercancel', this.onUp);
    el.addEventListener('wheel', this.onWheel, { passive: true });
    el.style.touchAction = 'none';
  }

  dispose() {
    this.el.removeEventListener('pointerdown', this.onDown);
    window.removeEventListener('pointermove', this.onMove);
    window.removeEventListener('pointerup', this.onUp);
    window.removeEventListener('pointercancel', this.onUp);
    this.el.removeEventListener('wheel', this.onWheel);
  }

  /** Configure the console pose (world space) */
  setConsolePose(pos: THREE.Vector3, lookAt: THREE.Vector3, fov: number) {
    this.consolePose.pos.copy(pos);
    const m = new THREE.Matrix4().lookAt(pos, lookAt, new THREE.Vector3(0, 1, 0));
    this.consolePose.quat.setFromRotationMatrix(m);
    this.consolePose.fov = fov;
  }

  /** Lean in to a display. */
  /**
   * Lean in to a display. `fit` is the share of the viewport it may fill and
   * `lift` moves it up the screen (a fraction of the viewport height), so it
   * sits clear of the HUD's aircraft card.
   */
  focusOn(center: THREE.Vector3, normal: THREE.Vector3, quat: THREE.Quaternion, w: number, h: number, fit = 0.94, lift = 0) {
    const fov = 46;
    const aspect = window.innerWidth / Math.max(1, window.innerHeight);
    const vt = Math.tan(((fov / 2) * Math.PI) / 180);
    const dH = h / 2 / vt / fit;
    const dW = w / 2 / (vt * aspect) / fit;
    const d = Math.max(dH, dW);
    const up = new THREE.Vector3(0, 1, 0).applyQuaternion(quat);
    const pos = center.clone().addScaledVector(normal, d).addScaledVector(up, -lift * 2 * d * vt);
    this.focusPose = { pos, quat: quat.clone(), fov };
    this.setMode('focus');
  }

  exitFocus() {
    if (this.mode === 'focus') this.setMode('console');
  }

  exitConsole() {
    this.focusPose = null;
    this.pitch = -0.15;
    this.consoleCooldown = 0.6;
    this.setMode('free');
  }

  enterConsole() {
    this.yaw = this.consoleYaw;
    this.pitch = -0.75;
    this.setMode('console');
  }

  /** Smoothly turn the free-look view toward a world point. */
  lookAtPoint(p: THREE.Vector3) {
    if (this.mode !== 'free') this.exitConsole();
    const dx = p.x - this.eye.x;
    const dz = p.z - this.eye.z;
    const dy = p.y - this.eye.y;
    const yaw = Math.atan2(dx, -dz);
    const pitch = Math.atan2(dy, Math.hypot(dx, dz));
    this.turnTo = { yaw, pitch: clamp(pitch, -1.2, 0.6) };
  }

  setZoom(z: number) {
    this.zoom = z;
  }

  private setMode(m: LookMode) {
    if (m === this.mode) return;
    this.mode = m;
    this.tiltUp = this.tiltTurn = 0;
    this.transition = true;
    this.cb.onModeChange(m);
  }

  private onWheel = (e: WheelEvent) => {
    if (this.mode !== 'free') return;
    this.zoom = clamp(this.zoom * (e.deltaY > 0 ? 0.9 : 1.1), 1, 8);
  };

  private onDown = (e: PointerEvent) => {
    this.fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (this.fingers.size === 2 && this.mode === 'free') {
      // a second finger: pinch the binoculars, and this is no longer a swipe or a tap
      const [a, b] = [...this.fingers.values()];
      this.pinch = { d0: Math.max(24, Math.hypot(a.x - b.x, a.y - b.y)), z0: this.zoom };
      this.dragging = this.swiping = false;
      this.vYaw = this.vPitch = 0;
      return;
    }
    if (this.pointerId !== -1 || this.fingers.size > 1) return;
    this.pointerId = e.pointerId;
    this.dragging = true;
    this.swiping = false;
    this.startX = this.lastX = e.clientX;
    this.startY = this.lastY = e.clientY;
    this.lastT = this.downT = performance.now();
    this.moved = 0;
    this.trail.length = 0;
    this.vYaw = this.vPitch = 0;
    this.turnTo = null;
  };

  private onMove = (e: PointerEvent) => {
    const finger = this.fingers.get(e.pointerId);
    if (!finger) return;
    finger.x = e.clientX;
    finger.y = e.clientY;
    if (this.pinch) {
      if (this.fingers.size >= 2) {
        const [a, b] = [...this.fingers.values()];
        this.zoom = clamp((this.pinch.z0 * Math.hypot(a.x - b.x, a.y - b.y)) / this.pinch.d0, 1, 8);
      }
      return;
    }
    if (!this.dragging || e.pointerId !== this.pointerId) return;
    const now = performance.now();
    this.moved = Math.max(this.moved, Math.hypot(e.clientX - this.startX, e.clientY - this.startY));
    // below the slop it may still be a tap; past it, the whole movement counts
    if (!this.swiping && this.moved < 8) return;
    this.swiping = true;
    const dx = e.clientX - this.lastX;
    const dy = e.clientY - this.lastY;
    this.lastX = e.clientX;
    this.lastY = e.clientY;
    this.lastT = now;
    const s = this.invert ? -1 : 1;
    if (this.mode === 'focus') {
      if (this.moved > 40) this.exitFocus();
      return;
    }
    if (this.mode === 'console') {
      // pulling the view up (or a long sideways swipe) leaves the console
      if (s * (e.clientY - this.startY) > 50) this.exitConsole();
      else if (Math.abs(e.clientX - this.startX) > 120) this.exitConsole();
      return;
    }
    // the point under the finger stays under it: pixels to angle through
    // the camera's own projection, wider in heading when looking up or down
    const f = Math.max(1, window.innerHeight) / 2 / Math.tan((this.fov * Math.PI) / 360);
    this.yaw -= (s * dx) / f / Math.max(0.6, Math.cos(this.pitch));
    this.pitch = clamp(this.pitch + (s * dy) / f, -1.35, 0.75);
    this.trail.push({ t: now, yaw: this.yaw, pitch: this.pitch });
    while (this.trail.length > 2 && now - this.trail[0].t > 120) this.trail.shift();
  };

  private onUp = (e: PointerEvent) => {
    this.fingers.delete(e.pointerId);
    if (this.pinch) {
      if (this.fingers.size < 2) {
        // the finger left behind does not start a swipe
        this.pinch = null;
        this.pointerId = -1;
        this.dragging = this.swiping = false;
      }
      return;
    }
    if (e.pointerId !== this.pointerId) return;
    this.pointerId = -1;
    this.dragging = false;
    const now = performance.now();
    if (!this.swiping && now - this.downT < 600) {
      this.cb.onTap(e.clientX, e.clientY);
      this.vYaw = this.vPitch = 0;
    } else if (this.swiping && this.mode === 'free' && now - this.lastT < 60 && this.trail.length > 1) {
      // flick: the average speed over the last ~80 ms, not one jumpy event
      const last = this.trail[this.trail.length - 1];
      const first = this.trail.find((p) => last.t - p.t <= 80) ?? this.trail[0];
      const span = Math.max(16, last.t - first.t) / 1000;
      this.vYaw = clamp(wrapPi(last.yaw - first.yaw) / span, -5, 5);
      this.vPitch = clamp((last.pitch - first.pitch) / span, -3, 3);
    } else {
      this.vYaw = this.vPitch = 0;
    }
    this.swiping = false;
  };

  update(dt: number) {
    this.applyGyro(dt);
    // inertia
    if (!this.dragging && this.mode === 'free') {
      this.yaw += this.vYaw * dt;
      this.pitch = clamp(this.pitch + this.vPitch * dt, -1.35, 0.75);
      const damp = Math.exp(-dt * 5.5);
      this.vYaw *= damp;
      this.vPitch *= damp;
    }
    if (this.turnTo && this.mode === 'free' && !this.dragging) {
      const dy = wrapPi(this.turnTo.yaw - this.yaw);
      const dp = this.turnTo.pitch - this.pitch;
      const k = 1 - Math.exp(-dt * 4);
      this.yaw += dy * k;
      this.pitch += dp * k;
      if (Math.abs(dy) < 0.002 && Math.abs(dp) < 0.002) this.turnTo = null;
    }
    // a bad angle from anywhere must not stick (it would blank the view for good)
    if (!Number.isFinite(this.yaw)) this.yaw = this.consoleYaw;
    if (!Number.isFinite(this.pitch)) this.pitch = 0;
    if (!Number.isFinite(this.vYaw) || !Number.isFinite(this.vPitch)) this.vYaw = this.vPitch = 0;
    if (!Number.isFinite(this.zoom)) this.zoom = 1;
    this.consoleCooldown = Math.max(0, this.consoleCooldown - dt);
    // auto-enter console when looking down toward it, once the finger is off
    // the glass (so a swipe down to see the apron is never yanked away)
    if (this.mode === 'free' && !this.dragging && !this.pinch && this.consoleCooldown <= 0 && this.pitch < -0.68 && Math.abs(wrapPi(this.yaw - this.consoleYaw)) < 0.95) {
      this.setMode('console');
      this.vYaw = this.vPitch = 0;
    }

    // goal pose for the current mode
    const freeQ = new THREE.Quaternion().setFromEuler(new THREE.Euler(this.pitch, -this.yaw, 0, 'YXZ'));
    const freeFov = this.baseFov / this.zoom;
    let gPos: THREE.Vector3 = this.eye;
    let gQuat = freeQ;
    let gFov = freeFov;
    if (this.mode === 'console') {
      gPos = this.consolePose.pos;
      gQuat = this.consolePose.quat;
      gFov = this.consolePose.fov;
    } else if (this.mode === 'focus' && this.focusPose) {
      gPos = this.focusPose.pos;
      gQuat = this.focusPose.quat;
      gFov = this.focusPose.fov;
    }
    if (this.transition) {
      const rate = 1 - Math.exp(-dt * 6.5);
      this.position.lerp(gPos, rate);
      this.quaternion.slerp(gQuat, rate);
      this.fov += (gFov - this.fov) * rate;
      if (this.position.distanceTo(gPos) < 0.002 && this.quaternion.angleTo(gQuat) < 0.002 && Math.abs(gFov - this.fov) < 0.05) {
        this.transition = false;
      }
    } else {
      this.position.copy(gPos);
      this.quaternion.copy(gQuat);
      // binocular zoom eases in and out
      this.fov += (gFov - this.fov) * (1 - Math.exp(-dt * 9));
      if (Math.abs(gFov - this.fov) < 0.02) this.fov = gFov;
    }
  }

  private transition = true;

  /** Looking through the binoculars: zoomed in far enough that the cab
   *  itself (a frame, a shade's hem a metre away) is just a blur. */
  get binoculars(): boolean {
    return this.mode === 'free' && this.fov < this.baseFov / 1.8;
  }

  private applyGyro(dt: number) {
    if (!this.gyro) return;
    const g = this.gyro.take(dt, this.zoom);
    if (!g.dYaw && !g.dPitch) return;
    if (this.mode === 'free') {
      this.yaw += g.dYaw;
      this.pitch = clamp(this.pitch + g.dPitch, -1.35, 0.75);
      // a real turn of the phone overrides an automatic "look at"
      if (this.turnTo && Math.abs(g.dYaw) + Math.abs(g.dPitch) > 0.012) this.turnTo = null;
      return;
    }
    // seated at the console or leaning in to a screen: the view holds still,
    // but tilting the phone up about 20 degrees (or turning it away) backs out
    const decay = Math.exp(-dt * 0.5);
    this.tiltUp = this.tiltUp * decay + g.dPitch;
    this.tiltTurn = this.tiltTurn * decay + g.dYaw;
    if (this.tiltUp > 0.35 || Math.abs(this.tiltTurn) > 0.6) {
      if (this.mode === 'focus') this.exitFocus();
      else this.exitConsole();
    }
  }

  /** Current horizontal view heading even in console/focus modes. */
  get viewYaw() {
    const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(this.quaternion);
    return Math.atan2(fwd.x, -fwd.z);
  }
}
