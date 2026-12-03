// Gyro look: turn the phone to turn your head in the cab. Built on the
// standard DeviceOrientation API, so it works wherever the page may read the
// phone's motion sensors (iOS asks the player once). The phone's movement is
// turned into small look deltas that add on top of swiping, so the player can
// hold the phone however is comfortable and still swipe to re-aim.

import * as THREE from 'three';
import { wrapPi } from '../core/math';

export type GyroState = 'off' | 'pending' | 'on';
export type GyroResult = 'on' | 'denied' | 'unavailable';

type AskFn = () => Promise<'granted' | 'denied' | 'prompt' | 'default'>;

const D2R = Math.PI / 180;
const WAIT_MS = 1500;

export class GyroLook {
  state: GyroState = 'off';
  /** A touch device whose browser has the orientation API at all. */
  readonly supported: boolean;
  onChange: (s: GyroState) => void = () => {};

  private pending: Promise<GyroResult> | null = null;
  private listening = false;
  private heard = false;
  private waiters: (() => void)[] = [];
  private lastYaw = NaN;
  private lastPitch = NaN;
  private pendYaw = 0;
  private pendPitch = 0;
  private readonly out = { dYaw: 0, dPitch: 0 };
  private readonly euler = new THREE.Euler();
  private readonly q = new THREE.Quaternion();
  private readonly q0 = new THREE.Quaternion();
  // the camera looks out of the back of the phone, not out of its top edge
  private readonly q1 = new THREE.Quaternion(-Math.SQRT1_2, 0, 0, Math.SQRT1_2);
  private readonly zee = new THREE.Vector3(0, 0, 1);
  private readonly f = new THREE.Vector3();

  constructor() {
    let touch = false;
    try {
      touch = navigator.maxTouchPoints > 0 || matchMedia('(pointer: coarse)').matches;
    } catch {
      /* no media queries: not a phone */
    }
    this.supported = touch && typeof window !== 'undefined' && 'DeviceOrientationEvent' in window;
  }

  /**
   * Turn gyro look on. Call it straight from a tap: iOS only asks for motion
   * access from a user gesture. Resolves once the sensors answer, or with the
   * reason they did not.
   */
  enable(): Promise<GyroResult> {
    if (!this.supported) return Promise.resolve('unavailable');
    if (this.state === 'on') return Promise.resolve('on');
    if (this.pending) return this.pending;
    this.setState('pending');
    const ask = (DeviceOrientationEvent as unknown as { requestPermission?: AskFn }).requestPermission;
    // the permission prompt must be requested synchronously, inside the tap
    const permission: Promise<GyroResult | 'listen'> =
      typeof ask === 'function'
        ? ask.call(DeviceOrientationEvent).then(
            // only a "no" is a refusal: anything else (granted, or a browser
            // that could not decide) is settled by whether the sensor answers
            (p) => (p === 'denied' ? 'denied' : 'listen'),
            () => 'unavailable', // refused outright, e.g. inside a frame that may not ask
          )
        : Promise.resolve('listen');
    this.pending = permission
      .then((p) => {
        if (p !== 'listen') return p;
        this.listen();
        return this.heardWithin(WAIT_MS).then((ok): GyroResult => (ok ? 'on' : 'unavailable'));
      })
      .then((r) => {
        this.pending = null;
        if (r === 'on') {
          this.reset();
          this.setState('on');
        } else {
          this.unlisten();
          this.setState('off');
        }
        return r;
      });
    return this.pending;
  }

  disable() {
    this.unlisten();
    this.pending = null;
    this.reset();
    this.setState('off');
  }

  /** Forget the reference orientation, e.g. when a shift starts. */
  reset() {
    this.lastYaw = this.lastPitch = NaN;
    this.pendYaw = this.pendPitch = 0;
  }

  /**
   * Look movement since the last frame, eased a little so sensor jitter does
   * not shake the view (more so through binoculars, as a real pair steadies
   * against the glass).
   */
  take(dt: number, zoom = 1): { dYaw: number; dPitch: number } {
    const o = this.out;
    if (this.state !== 'on') {
      this.pendYaw = this.pendPitch = 0;
      o.dYaw = o.dPitch = 0;
      return o;
    }
    const tau = 0.025 + 0.012 * Math.max(0, zoom - 1);
    const k = 1 - Math.exp(-Math.max(0, dt) / tau);
    o.dYaw = this.pendYaw * k;
    o.dPitch = this.pendPitch * k;
    this.pendYaw -= o.dYaw;
    this.pendPitch -= o.dPitch;
    return o;
  }

  private setState(s: GyroState) {
    if (s === this.state) return;
    this.state = s;
    this.onChange(s);
  }

  private heardWithin(ms: number): Promise<boolean> {
    if (this.heard) return Promise.resolve(true);
    return new Promise((resolve) => {
      const t = setTimeout(() => resolve(false), ms);
      this.waiters.push(() => {
        clearTimeout(t);
        resolve(true);
      });
    });
  }

  private listen() {
    if (this.listening) return;
    this.listening = true;
    this.heard = false;
    window.addEventListener('deviceorientation', this.onOrient);
    window.addEventListener('orientationchange', this.onRebase);
    document.addEventListener('visibilitychange', this.onRebase);
  }

  private unlisten() {
    if (!this.listening) return;
    this.listening = false;
    this.heard = false;
    window.removeEventListener('deviceorientation', this.onOrient);
    window.removeEventListener('orientationchange', this.onRebase);
    document.removeEventListener('visibilitychange', this.onRebase);
  }

  private onRebase = () => {
    this.lastYaw = this.lastPitch = NaN;
  };

  private onOrient = (e: DeviceOrientationEvent) => {
    // a browser without a sensor (or a page that may not read it) sends nulls
    if (e.alpha == null || e.beta == null || e.gamma == null) return;
    if (!this.heard) {
      this.heard = true;
      for (const w of this.waiters.splice(0)) w();
    }
    const legacy = (window as unknown as { orientation?: number }).orientation;
    const screenAngle = (screen.orientation?.angle ?? legacy ?? 0) * D2R;
    this.euler.set(e.beta * D2R, e.alpha * D2R, -e.gamma * D2R, 'YXZ');
    this.q.setFromEuler(this.euler).multiply(this.q1).multiply(this.q0.setFromAxisAngle(this.zee, -screenAngle));
    const f = this.f.set(0, 0, -1).applyQuaternion(this.q);
    // the same heading convention as the look controller: 0 = -z, clockwise
    const yaw = Math.atan2(f.x, -f.z);
    const pitch = Math.asin(Math.max(-1, Math.min(1, f.y)));
    if (this.state === 'on' && !Number.isNaN(this.lastYaw)) {
      const dy = wrapPi(yaw - this.lastYaw);
      const dp = pitch - this.lastPitch;
      // skip jumps (screen rotation, sensor resets); the heading is not
      // trustworthy with the phone pointing nearly straight up or down
      if (Math.abs(dy) < 0.5 && Math.abs(dp) < 0.5) {
        if (Math.abs(f.y) < 0.94) this.pendYaw += dy;
        this.pendPitch += dp;
      }
    }
    this.lastYaw = yaw;
    this.lastPitch = pitch;
  };
}
