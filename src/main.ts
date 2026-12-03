import './styles.css';
import * as THREE from 'three';
import { RenderPipeline, detectQuality } from './render/pipeline';
import { Environment, startTimeFor, type TimeOfDay } from './render/environment';
import { Terrain } from './render/terrain';
import { TowerCab, EYE, CONSOLE_H } from './render/towerCab';
import { Crew } from './render/crew';
import { LookController } from './ui/look';
import { loadAirport } from './data/loader';
import { AIRPORT_CONFIGS, type Difficulty } from './data/airports';

// Temporary render harness (replaced by the full app shell).
async function boot() {
  const params = new URLSearchParams(location.search);
  const diff = (params.get('d') as Difficulty) || 'easy';
  const tod = (params.get('t') as TimeOfDay) || 'afternoon';
  const cfg = AIRPORT_CONFIGS[diff];
  const canvas = document.getElementById('view') as HTMLCanvasElement;
  const pipe = new RenderPipeline(canvas, (params.get('q') as never) || detectQuality());
  const bundle = await loadAirport(cfg.icao, pipe.settings.maxTexture, () => {});
  const fieldElev = bundle.osm ? bundle.osm.elevFt * 0.3048 : 0;
  const tower = bundle.osm?.tower ?? { x: cfg.towerFallback?.x ?? 400, z: cfg.towerFallback?.z ?? 0, height: cfg.towerHeightM };
  const env = new Environment(pipe.world, pipe.cab, bundle.osm.origin.lat, bundle.osm.origin.lon, 0.35);
  const terrain = new Terrain(bundle.patches, env, { fieldElev, viewer: tower, stride: pipe.settings.terrainStride, anisotropy: pipe.maxAnisotropy });
  pipe.world.add(terrain.group);
  const ground = terrain.field.heightAt(tower.x, tower.z) - fieldElev;
  const floorY = ground + (tower.height ?? cfg.towerHeightM);
  const cab = new TowerCab({ apothem: diff === 'easy' ? 4.4 : diff === 'medium' ? 5.2 : 6.0, sides: 8 });
  cab.group.position.set(tower.x, floorY, tower.z);
  const viewYaw = Number(params.get('yaw') ?? 0) * (Math.PI / 180);
  cab.group.rotation.y = -viewYaw;
  pipe.cab.add(cab.group);
  const crew = new Crew(cab, cfg.crewCount, ['GND', 'CD', 'CIC']);
  cab.group.add(crew.group);
  if (pipe.settings.shadows) {
    env.cabSun.castShadow = true;
    env.cabSun.shadow.mapSize.set(pipe.settings.shadowSize, pipe.settings.shadowSize);
    const sc = env.cabSun.shadow.camera;
    sc.left = sc.bottom = -9;
    sc.right = sc.top = 9;
    sc.near = 1;
    sc.far = 60;
    env.cabSun.shadow.bias = -0.0004;
    env.cabSun.shadow.normalBias = 0.02;
  }
  const look = new LookController(canvas, { onTap: () => {}, onModeChange: () => {} });
  look.yaw = viewYaw;
  look.consoleYaw = viewYaw;
  const eyeLocal = cab.playerSpot.clone().setY(EYE);
  const updateEye = () => {
    cab.group.updateMatrixWorld(true);
    look.eye.copy(eyeLocal).applyMatrix4(cab.group.matrixWorld);
    const conPos = cab.playerSpot.clone().add(new THREE.Vector3(0, EYE - 0.12, -0.18)).applyMatrix4(cab.group.matrixWorld);
    const conTgt = new THREE.Vector3(0, CONSOLE_H + 0.18, -(cab.spec.apothem - 0.5)).applyMatrix4(cab.group.matrixWorld);
    look.setConsolePose(conPos, conTgt, 60);
  };
  updateEye();
  if (params.get('pitch')) look.pitch = Number(params.get('pitch')) * (Math.PI / 180);
  const t0 = startTimeFor(tod, bundle.osm.origin.lat, bundle.osm.origin.lon, cfg.utcOffset);
  window.addEventListener('resize', () => pipe.resize());
  let last = performance.now();
  let simTime = t0;
  (window as never as { __ready: boolean }).__ready = false;
  const frame = () => {
    const now = performance.now();
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    simTime += dt * 1000;
    look.update(dt);
    pipe.worldCam.position.copy(look.position);
    pipe.worldCam.quaternion.copy(look.quaternion);
    pipe.cabCam.position.copy(look.position);
    pipe.cabCam.quaternion.copy(look.quaternion);
    if (Math.abs(pipe.worldCam.fov - look.fov) > 0.01) pipe.setFov(look.fov);
    const night = env.setTime(simTime, look.position);
    env.cabSun.position.copy(cab.group.position).addScaledVector(env.sunDir, 30);
    env.cabSun.target.position.copy(cab.group.position);
    cab.setNight(night);
    pipe.exposure = env.palette.exposure;
    env.update(dt);
    crew.update(dt, now / 1000);
    pipe.render();
    (window as never as { __ready: boolean }).__ready = true;
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

boot().catch((e) => {
  console.error(e);
  document.body.insertAdjacentHTML('beforeend', `<pre style="color:#f88;position:fixed;top:0;left:0;z-index:9">${String(e?.stack || e)}</pre>`);
});
