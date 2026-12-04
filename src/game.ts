// One shift in the tower: the simulation, the 3D world, the console screens,
// the HUD and the radio, wired together and driven by a single frame loop.

import * as THREE from 'three';
import type { Quality } from './render/pipeline';
import type { TimeOfDay } from './render/environment';
import { loadAirport } from './data/loader';
import { AIRPORT_CONFIGS, type AirportConfig, type Difficulty } from './data/airports';
import { AirportModel } from './sim/airport';
import { Sim, type Flight, type Pos, type ScoreSheet, type TrafficLevel } from './sim/sim';
import type { Forecast } from './sim/weather';
import { World } from './render/world';
import { ConsoleScreens, type ScreenName } from './ui/screens';
import { Hud } from './ui/hud';
import { Radio, type CabAudio } from './ui/audio';
import type { GyroLook } from './ui/gyro';
import type { LookMode } from './ui/look';
import { clamp, dist } from './core/math';

export interface GameSettings {
  difficulty: Difficulty;
  timeOfDay: TimeOfDay;
  shiftMinutes: number;
  positions: Pos[];
  assist: boolean;
  readbackErrors: boolean;
  quality: Quality;
  voice: boolean;
  labels: boolean;
  /** turn the phone to look around (motion sensors) */
  gyro: boolean;
  /** swipe moves the view the other way (drag the world vs. turn the head) */
  invertLook: boolean;
  /** how busy the schedule is, on top of the airport's own rate */
  traffic: TrafficLevel;
  /** the shift's weather: one kind all shift, or changing */
  weather: Forecast;
  /** chance (percent) a VIP flight is on the shift's schedule, or 'random' */
  vipChance: number | 'random';
  /** draw ground flights' cleared routes on the pavement: none, the selected one, or all */
  taxiPaths: 'off' | 'selected' | 'all';
  /** float gate numbers over the stands */
  gateLabels: boolean;
  seed: number;
}

export interface GameResult {
  cfg: AirportConfig;
  settings: GameSettings;
  score: ScoreSheet;
  minutes: number;
  crowns: number;
  completed: boolean;
}

const ZOOMS = [1, 3, 7];

export class Game {
  readonly cfg: AirportConfig;
  private sim!: Sim;
  private world!: World;
  private screens!: ConsoleScreens;
  private hud!: Hud;
  private radio: Radio;
  paused = false;
  speed = 1;
  private raf = 0;
  private last = 0;
  private ended = false;
  private ray = new THREE.Raycaster();
  private focused: ScreenName | null = null;
  private jetT = 0;
  private onEnd: (r: GameResult) => void = () => {};
  onPause: () => void = () => {};
  /** the player switched gyro look from the HUD */
  onGyroChange: (on: boolean) => void = () => {};

  private constructor(readonly settings: GameSettings, private audio: CabAudio, private gyro: GyroLook) {
    this.cfg = AIRPORT_CONFIGS[settings.difficulty];
    this.radio = new Radio(audio);
    this.radio.enabled = settings.voice;
  }

  /** Load the airport and build everything; `progress` reports 0..1. */
  static async create(canvas: HTMLCanvasElement, uiRoot: HTMLElement, settings: GameSettings, audio: CabAudio, gyro: GyroLook, progress: (k: number, label: string) => void): Promise<Game> {
    const g = new Game(settings, audio, gyro);
    const cfg = g.cfg;
    const bundle = await loadAirport(cfg.icao, settings.quality === 'low' ? 2048 : 4096, progress);
    progress(0.93, 'Building the airfield');
    await frameYield();
    const model = new AirportModel(bundle.osm, cfg);
    g.sim = new Sim(model, cfg, {
      playerPositions: settings.positions,
      shiftMinutes: settings.shiftMinutes,
      assist: settings.assist,
      seed: settings.seed,
      traffic: settings.traffic,
      forecast: settings.weather,
      vipChance: settings.vipChance,
      readbackErrors: settings.readbackErrors ? (cfg.difficulty === 'easy' ? 0.06 : cfg.difficulty === 'medium' ? 0.09 : 0.12) : 0,
    });
    progress(0.96, 'Opening the tower cab');
    await frameYield();
    const crewPositions = [...(['TWR', 'GND', 'CD'] as const).filter((p) => !settings.positions.includes(p)), 'CIC', 'FD', 'CIC'];
    g.world = new World(canvas, cfg, bundle, model, { quality: settings.quality, timeOfDay: settings.timeOfDay, crewPositions }, {
      onTap: (x, y) => g.onTap(x, y),
      onModeChange: (m) => g.onMode(m),
    });
    g.world.look.gyro = gyro;
    g.world.look.invert = settings.invertLook;
    g.world.attachSim(g.sim);
    g.screens = new ConsoleScreens(g.world, g.sim);
    g.hud = new Hud(uiRoot, g.sim, cfg, {
      select: (f) => g.select(f),
      issue: (f, id) => g.issue(f, id),
      look: (f) => g.lookAt(f),
      lookAtSpot: (x, z, alt) => {
        const p = new THREE.Vector3(x, g.world.frame.y(x, z, 0) + alt + 4, z);
        g.world.look.lookAtPoint(p);
        const d = p.distanceTo(g.world.look.eye);
        g.world.look.setZoom(d > 3000 ? 6 : d > 1200 ? 3 : 1.5);
      },
      toggleConsole: () => g.toggleConsole(),
      openScreen: (name) => {
        if (g.world.look.mode === 'free') g.world.look.enterConsole();
        g.focusScreen(name);
      },
      cycleZoom: () => g.cycleZoom(),
      setSpeed: (s) => g.setSpeed(s),
      toggleVoice: () => g.setVoice(!g.radio.enabled),
      toggleLabels: () => {
        g.settings.labels = !g.settings.labels;
      },
      toggleGyro: () => g.toggleGyro(),
      pause: () => g.pause(),
      tap: () => audio.blip('tap'),
    });
    // a few frames to compile shaders and upload textures before the shift starts
    g.world.frameUpdate(0.016, g.sim.flights, 0);
    progress(1, 'Ready');
    return g;
  }

  get airport() {
    return this.world.bundle.osm;
  }

  /** What the controller being relieved tells you before you plug in. */
  briefing() {
    const fl = this.sim.flights;
    return {
      clockMs: this.world.clockMs,
      departures: fl.filter((f) => f.isDep && f.stage !== 'static' && f.stage !== 'gone').length,
      arrivals: this.sim.expectedArrivals(),
      inbound: fl.filter((f) => !f.isDep && (f.stage === 'inbound' || f.stage === 'final')).length,
      weather: this.sim.weather.words(),
      metar: this.sim.weather.metar(),
      atis: this.sim.atis,
      traffic: this.settings.traffic,
      vip: this.sim.vipBrief(),
      crew: this.world.crew.members.map((m) => ({ name: m.name, position: m.position })),
    };
  }

  /** The briefing has been read: take the position. */
  start(onEnd: (r: GameResult) => void) {
    this.onEnd = onEnd;
    this.gyro.reset();
    // the player asked for gyro look last time: this tap may ask for motion access
    if (this.settings.gyro && this.gyro.state === 'off') this.toggleGyro();
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.frame);
    this.hud.toast('good', `You have the position${this.settings.positions.length < 3 ? 's' : ''}: ${this.settings.positions.map((p) => (p === 'TWR' ? 'Local' : p === 'GND' ? 'Ground' : 'Clearance')).join(', ')}`);
  }

  private frames = 0;
  private frame = (now: number) => {
    this.raf = requestAnimationFrame(this.frame);
    if (++this.frames === 4) {
      // handles for automated tests
      const w = window as unknown as Record<string, unknown>;
      w.__world = this.world;
      w.__sim = this.sim;
      w.__ready = true;
    }
    const dt = Math.min(0.1, (now - this.last) / 1000);
    this.last = now;
    const simDt = this.paused ? 0 : dt * this.speed;
    if (simDt > 0) this.sim.update(simDt);
    for (const ev of this.sim.events) {
      this.hud.event(ev);
      if (ev.type === 'radio') {
        const mine = ev.who === 'crew' || ((ev.pos === 'CD' || ev.pos === 'GND' || ev.pos === 'TWR') && this.sim.isPlayer(ev.pos));
        if (mine) this.radio.say(ev.say, ev.who === 'atc' ? 'atc' : ev.who === 'crew' ? 'crew' : 'pilot', ev.voice);
      } else if (ev.type === 'alert') {
        if (ev.level === 'bad') this.audio.blip('bad');
        else if (ev.level === 'warn') this.audio.blip('warn');
      }
    }
    this.sim.events.length = 0;
    if (this.sim.selected && !this.sim.flights.includes(this.sim.selected)) this.select(null);

    const view = this.world.view;
    view.taxiPaths = this.settings.taxiPaths;
    view.gateLabels = this.settings.gateLabels;
    view.selected = this.sim.selected;
    this.world.frameUpdate(dt, this.sim.flights, simDt);
    const look = this.world.look;
    const hot = look.mode !== 'free' || look.pitch < -0.35;
    this.screens.update(dt, hot, this.world.night, this.sim.selected);
    this.hud.update(dt, {
      selected: this.sim.selected,
      mode: look.mode,
      zoom: look.zoom,
      speed: this.speed,
      voice: this.radio.enabled,
      labels: this.settings.labels,
      gyro: this.gyro.supported ? this.gyro.state : null,
      clockMs: this.world.clockMs,
      binoculars: look.binoculars,
      camera: this.world.pipe.worldCam,
      anchor: (f, out) => this.world.traffic.anchor(f, out),
    });
    this.radio.update(dt);
    this.jetT += dt;
    if (this.jetT > 0.5) {
      this.jetT = 0;
      this.audio.setJets(this.paused ? 0 : this.jetNoise());
    }
    if (!this.ended && this.sim.over) this.finish(true);
  };

  /** Rough loudness of engines reaching the cab. */
  private jetNoise() {
    const t = this.world.tower;
    let L = 0;
    for (const f of this.sim.flights) {
      if (!f.engines && f.onGround) continue;
      let p = 0;
      if (f.stage === 'takeoff') p = 1;
      else if (f.stage === 'climb' || f.stage === 'goAround') p = f.alt < 900 ? 0.8 : 0;
      else if (f.stage === 'rollout') p = 0.55;
      else if (f.stage === 'final') p = f.alt < 300 ? 0.35 : 0;
      else if (f.onGround && f.gs > 0.5) p = 0.12;
      else if (f.onGround) p = 0.05;
      if (!p) continue;
      const d = Math.hypot(dist(f.x, f.z, t.x, t.z), f.alt);
      const heavy = f.type.wake === 'HEAVY' || f.type.wake === 'SUPER' ? 1.4 : f.type.wake === 'SMALL' ? 0.35 : 1;
      L += (p * heavy) / (1 + (d / 700) ** 2);
    }
    return clamp(L, 0, 1);
  }

  // ---------------------------------------------------------------- input

  private select(f: Flight | null) {
    if (this.sim.selected === f) return;
    this.sim.selected = f;
    this.screens.refresh(f);
  }

  private issue(f: Flight, id: string) {
    const ok = this.sim.issue(f, id);
    if (ok) this.audio.blip('good');
    this.screens.refresh(this.sim.selected);
    return ok;
  }

  private onTap(x: number, y: number) {
    this.audio.unlock();
    const pipe = this.world.pipe;
    const look = this.world.look;
    const ndc = new THREE.Vector2((x / window.innerWidth) * 2 - 1, -(y / window.innerHeight) * 2 + 1);
    // 1) the console screens (drawn in the cab pass)
    this.ray.setFromCamera(ndc, pipe.cabCam);
    const hit = this.ray.intersectObjects(this.screens.meshes(), false)[0];
    if (hit?.uv) {
      const name = this.screens.nameOf(hit.object)!;
      if (look.mode === 'free') {
        look.enterConsole();
        this.focusScreen(name);
        return;
      }
      const h = this.screens.hit(name, hit.uv);
      if (h?.kind === 'flight') {
        this.audio.blip('tap');
        this.select(h.flight);
      } else if (h?.kind === 'action') this.audio.blip('tap');
      else if (look.mode === 'console' || this.focused !== name) this.focusScreen(name);
      return;
    }
    if (look.mode === 'focus') {
      look.exitFocus();
      this.focused = null;
      return;
    }
    if (look.mode === 'console') return;
    // 2) aircraft out of the window
    this.ray.setFromCamera(ndc, pipe.worldCam);
    const pxPerRad = window.innerHeight / (2 * Math.tan(((pipe.worldCam.fov * Math.PI) / 180) / 2));
    const f = this.world.traffic.pick(this.ray.ray, pxPerRad);
    if (f) {
      this.audio.blip('tap');
      this.select(f);
    }
  }

  private focusScreen(name: ScreenName) {
    const m = this.world.cab.screens[name];
    m.updateWorldMatrix(true, false);
    const center = new THREE.Vector3().setFromMatrixPosition(m.matrixWorld);
    const quat = new THREE.Quaternion();
    m.getWorldQuaternion(quat);
    const normal = new THREE.Vector3(0, 0, 1).applyQuaternion(quat);
    const p = (m.geometry as THREE.PlaneGeometry).parameters;
    // leave room for the HUD: top bar above, aircraft card below
    const portrait = window.innerHeight > window.innerWidth;
    this.world.look.focusOn(center, normal, quat, p.width, p.height, portrait ? 0.98 : 0.8, portrait ? 0.05 : 0.06);
    this.focused = name;
  }

  private onMode(m: LookMode) {
    if (m !== 'focus') this.focused = null;
  }

  private lookAt(f: Flight) {
    const look = this.world.look;
    const p = new THREE.Vector3();
    if (!this.world.traffic.anchor(f, p)) p.set(f.x, this.world.frame.y(f.x, f.z, 0) + f.alt, f.z);
    look.lookAtPoint(p);
    const d = p.distanceTo(look.eye);
    look.setZoom(d > 5000 ? 7 : d > 1500 ? 3 : 1);
  }

  private toggleConsole() {
    const look = this.world.look;
    if (look.mode === 'free') look.enterConsole();
    else look.exitConsole();
  }

  /** Gyro look on or off from the HUD (the tap is the gesture iOS needs). */
  private toggleGyro() {
    const gy = this.gyro;
    if (gy.state === 'pending') return; // still asking: the button pulses meanwhile
    if (gy.state === 'on') {
      gy.disable();
      this.settings.gyro = false;
      this.onGyroChange(false);
      return;
    }
    void gy.enable().then((r) => {
      const on = r === 'on';
      this.settings.gyro = on;
      this.onGyroChange(on);
      if (on) this.hud.toast('good', 'Gyro look on: turn your phone to look around');
      else this.hud.toast('warn', gyroRefusal(r));
    });
  }

  private cycleZoom() {
    const look = this.world.look;
    if (look.mode !== 'free') look.exitConsole();
    const i = ZOOMS.findIndex((z) => z >= look.zoom - 0.01);
    look.setZoom(ZOOMS[(i + 1) % ZOOMS.length]);
  }

  setSpeed(s: number) {
    this.speed = s;
    this.radio.speed = s;
    if (s > 2) this.radio.hush();
  }

  /** View options changed from the pause menu. */
  setView(k: 'invertLook' | 'taxiPaths' | 'gateLabels', v: boolean | string) {
    if (k === 'invertLook') {
      this.settings.invertLook = !!v;
      this.world.look.invert = !!v;
    } else if (k === 'taxiPaths') this.settings.taxiPaths = v as GameSettings['taxiPaths'];
    else this.settings.gateLabels = !!v;
  }

  setVoice(on: boolean) {
    this.radio.enabled = on;
    this.settings.voice = on;
    if (!on) this.radio.hush();
  }

  pause() {
    if (this.paused) return;
    this.paused = true;
    this.radio.hush();
    this.audio.setJets(0);
    this.onPause();
  }

  resume() {
    this.paused = false;
    this.last = performance.now();
  }

  /** End the shift now (from the pause menu) or when the clock runs out. */
  finish(completed: boolean) {
    if (this.ended) return;
    this.ended = true;
    this.paused = true;
    this.radio.hush();
    this.audio.setJets(0);
    const minutes = this.sim.time / 60;
    const score = this.sim.score;
    this.onEnd({ cfg: this.cfg, settings: this.settings, score, minutes, crowns: crownsFor(score, minutes, completed), completed });
  }

  dispose() {
    cancelAnimationFrame(this.raf);
    this.radio.hush();
    this.hud?.dispose();
    this.world?.dispose();
  }
}

/** Five crowns for a clean, sharp shift. */
export function crownsFor(s: ScoreSheet, minutes: number, completed: boolean): number {
  let c = 5;
  for (const i of s.incidents) c -= i.points >= 400 ? 2 : i.points >= 200 ? 1 : 0.5;
  const avg = s.responses.length ? s.responses.reduce((a, b) => a + b, 0) / s.responses.length : 0;
  if (avg > 45) c -= 2;
  else if (avg > 25) c -= 1;
  if (!completed && minutes < 5) c -= 2;
  if (s.departures + s.arrivals === 0) c = Math.min(c, 1);
  return clamp(Math.floor(c), 1, 5);
}

function frameYield() {
  return new Promise<void>((r) => requestAnimationFrame(() => r()));
}

/** Why gyro look could not start, in the player's terms. */
export function gyroRefusal(r: 'denied' | 'unavailable' | 'on'): string {
  if (inFrame()) return 'Motion sensors are blocked while the game runs inside another page. Open the game on its own page to use gyro look.';
  if (r === 'denied') return 'Motion access was not allowed. You can allow it for this site in your browser settings.';
  return 'This device\u2019s motion sensors are not available.';
}

function inFrame() {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}
