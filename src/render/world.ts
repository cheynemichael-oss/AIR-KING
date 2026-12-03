import * as THREE from 'three';
import type { AirportConfig } from '../data/airports';
import type { AirportBundle } from '../data/loader';
import type { AirportModel } from '../sim/airport';
import type { Flight } from '../sim/flight';
import { vecHdg } from '../core/math';
import { RenderPipeline, type Quality } from './pipeline';
import { Environment, startTimeFor, type TimeOfDay } from './environment';
import { Terrain } from './terrain';
import { WorldFrame } from './frame';
import { PavementLayout } from './pavement';
import { Airfield } from './airfield';
import { Buildings, towerShaft } from './buildings';
import { TrafficRenderer } from './traffic';
import { TowerCab, EYE, CONSOLE_H } from './towerCab';
import { Crew } from './crew';
import { LookController, type LookCallbacks } from '../ui/look';

export interface WorldOptions {
  quality: Quality;
  timeOfDay: TimeOfDay;
  crewPositions: string[];
}

/**
 * The complete 3D scene for one shift: real terrain and imagery, the airfield,
 * the city, the traffic, and the tower cab you stand in.
 */
export class World {
  readonly pipe: RenderPipeline;
  readonly env: Environment;
  readonly terrain: Terrain;
  readonly frame: WorldFrame;
  readonly layout: PavementLayout;
  readonly airfield: Airfield;
  readonly buildings: Buildings;
  readonly traffic: TrafficRenderer;
  readonly cab: TowerCab;
  readonly crew: Crew;
  readonly look: LookController;
  readonly tower: { x: number; z: number; floorY: number; groundY: number };
  /** UTC milliseconds of the scenery clock */
  clockMs: number;
  /** heading (rad) the AIR KING's console faces */
  readonly consoleYaw: number;
  night = 0;
  private sunLocal = new THREE.Vector3();
  private cabQuatInv = new THREE.Quaternion();
  private elapsed = 0;

  constructor(
    canvas: HTMLCanvasElement,
    readonly cfg: AirportConfig,
    readonly bundle: AirportBundle,
    readonly model: AirportModel,
    opts: WorldOptions,
    lookCb: LookCallbacks,
  ) {
    const osm = bundle.osm;
    this.pipe = new RenderPipeline(canvas, opts.quality);
    const pipe = this.pipe;
    pipe.worldCam.near = 6;
    pipe.worldCam.updateProjectionMatrix();
    const fieldElev = osm.elevFt * 0.3048;
    const t = osm.tower ?? { x: cfg.towerFallback?.x ?? 400, z: cfg.towerFallback?.z ?? 0 };
    const cloud = /broken|overcast/i.test(cfg.sky) ? 0.62 : /scattered/i.test(cfg.sky) ? 0.42 : 0.24;
    this.env = new Environment(pipe.world, pipe.cab, osm.origin.lat, osm.origin.lon, cloud);
    this.layout = new PavementLayout(osm, model);
    this.terrain = new Terrain(bundle.patches, this.env, {
      fieldElev,
      viewer: t,
      stride: pipe.settings.terrainStride,
      anisotropy: pipe.maxAnisotropy,
      sink: this.layout.sinkFn(),
    });
    pipe.world.add(this.terrain.group);
    this.frame = new WorldFrame(this.terrain.field, fieldElev, { x: t.x, z: t.z });
    const groundY = this.frame.y(t.x, t.z, 0);
    const floorY = groundY + cfg.towerHeightM;
    this.tower = { x: t.x, z: t.z, floorY, groundY };

    this.airfield = new Airfield(model, cfg, this.frame, this.layout, this.env, bundle.patches[0]);
    pipe.world.add(this.airfield.group);
    const pxPerRad = window.innerHeight / (2 * Math.tan((31 * Math.PI) / 180));
    this.buildings = new Buildings(osm, this.frame, { tower: t, far: pipe.settings.buildingsFar, pixelScale: pxPerRad * 2.2 });
    pipe.world.add(this.buildings.group);
    this.traffic = new TrafficRenderer(this.frame);
    pipe.world.add(this.traffic.group);

    // ---- the cab: face the console towards the runways in use
    this.consoleYaw = this.computeConsoleYaw();
    const apothem = cfg.difficulty === 'easy' ? 4.4 : cfg.difficulty === 'medium' ? 5.2 : 6.0;
    pipe.world.add(towerShaft(t.x, t.z, groundY, floorY, apothem * 0.62));
    this.cab = new TowerCab({ apothem, sides: 8 });
    this.cab.group.position.set(t.x, floorY, t.z);
    this.cab.group.rotation.y = -this.consoleYaw;
    this.cabQuatInv.copy(this.cab.group.quaternion).invert();
    pipe.cab.add(this.cab.group);
    this.crew = new Crew(this.cab, cfg.crewCount, opts.crewPositions);
    this.cab.group.add(this.crew.group);
    if (pipe.settings.shadows) {
      const s = this.env.cabSun;
      s.castShadow = true;
      s.shadow.mapSize.set(pipe.settings.shadowSize, pipe.settings.shadowSize);
      const sc = s.shadow.camera;
      sc.left = sc.bottom = -9;
      sc.right = sc.top = 9;
      sc.near = 1;
      sc.far = 60;
      s.shadow.bias = -0.0004;
      s.shadow.normalBias = 0.02;
    }

    this.look = new LookController(canvas, lookCb);
    this.look.yaw = this.consoleYaw;
    this.look.consoleYaw = this.consoleYaw;
    this.cab.group.updateMatrixWorld(true);
    const eyeLocal = this.cab.playerSpot.clone().setY(EYE);
    this.look.eye.copy(eyeLocal).applyMatrix4(this.cab.group.matrixWorld);
    // seated-height view of the whole console: strips, radar and surface map
    const conPos = this.cab.playerSpot.clone().add(new THREE.Vector3(0, EYE - 0.1, 0.12)).applyMatrix4(this.cab.group.matrixWorld);
    const conTgt = new THREE.Vector3(0, CONSOLE_H + 0.12, -(this.cab.spec.apothem - 0.5)).applyMatrix4(this.cab.group.matrixWorld);
    this.look.setConsolePose(conPos, conTgt, 62);
    this.airfield.setEye(this.look.eye);

    this.clockMs = startTimeFor(opts.timeOfDay, osm.origin.lat, osm.origin.lon, cfg.utcOffset);
    window.addEventListener('resize', this.onResize);
  }

  private onResize = () => this.pipe.resize();

  /** Heading from the tower to the middle of the runways in use. */
  private computeConsoleYaw(): number {
    const osm = this.bundle.osm;
    const t = osm.tower ?? { x: 0, z: 0 };
    const ends = [...this.cfg.arrRunways, ...this.cfg.depRunways].map((id) => this.model.ends.get(id)).filter(Boolean);
    let x = 0, z = 0, n = 0;
    for (const e of ends) {
      x += e!.rwy.cx;
      z += e!.rwy.cz;
      n++;
    }
    if (!n) return 0;
    x /= n;
    z /= n;
    // if the tower sits right on top of that point, face along the runway
    if (Math.hypot(x - t.x, z - t.z) < 300 && ends[0]) return ends[0].hdg;
    return vecHdg(x - t.x, z - t.z);
  }

  /** Advance the scenery clock and draw one frame. */
  frameUpdate(dt: number, flights: readonly Flight[], clockDt = dt) {
    this.elapsed += dt;
    this.clockMs += clockDt * 1000;
    const look = this.look;
    const pipe = this.pipe;
    look.update(dt);
    pipe.worldCam.position.copy(look.position);
    pipe.worldCam.quaternion.copy(look.quaternion);
    pipe.cabCam.position.copy(look.position);
    pipe.cabCam.quaternion.copy(look.quaternion);
    if (Math.abs(pipe.worldCam.fov - look.fov) > 0.01) pipe.setFov(look.fov);
    pipe.worldCam.updateMatrixWorld();
    const night = this.env.setTime(this.clockMs, look.position);
    this.night = night;
    this.env.cabSun.position.copy(this.cab.group.position).addScaledVector(this.env.sunDir, 30);
    this.env.cabSun.target.position.copy(this.cab.group.position);
    this.cab.setNight(night);
    this.cab.setSun(this.sunLocal.copy(this.env.sunDir).applyQuaternion(this.cabQuatInv), night, this.elapsed < 0.5 ? 0 : dt);
    pipe.exposure = this.env.palette.exposure;
    pipe.setBloom(0.32 + night * 0.48, night > 0.5 ? 1.0 : 2.0);
    this.env.update(dt);
    const h = pipe.renderer.domElement.height;
    this.airfield.update(this.elapsed, night, pipe.worldCam, h);
    this.buildings.update(this.elapsed, night, pipe.worldCam, h);
    this.traffic.sync(flights, this.elapsed, night, pipe.worldCam, h, this.env.sunDir);
    this.crew.update(dt, this.elapsed);
    pipe.render();
  }

  dispose() {
    window.removeEventListener('resize', this.onResize);
    this.look.dispose();
    this.terrain.dispose();
    this.pipe.dispose();
  }
}
