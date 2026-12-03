import './styles.css';
import { detectQuality, type Quality } from './render/pipeline';
import type { TimeOfDay } from './render/environment';
import { loadAirport } from './data/loader';
import { AIRPORT_CONFIGS, type Difficulty } from './data/airports';
import { AirportModel } from './sim/airport';
import { Sim } from './sim/sim';
import { World } from './render/world';

// Temporary render harness (replaced by the full app shell): the world plus a
// crew-run simulation.
async function boot() {
  const params = new URLSearchParams(location.search);
  const diff = (params.get('d') as Difficulty) || 'easy';
  const tod = (params.get('t') as TimeOfDay) || 'afternoon';
  const cfg = AIRPORT_CONFIGS[diff];
  const canvas = document.getElementById('view') as HTMLCanvasElement;
  const quality = (params.get('q') as Quality) || detectQuality();
  const bundle = await loadAirport(cfg.icao, quality === 'low' ? 2048 : 4096, () => {});
  const model = new AirportModel(bundle.osm, cfg);
  const sim = new Sim(model, cfg, { playerPositions: [], shiftMinutes: 60, assist: true, seed: Number(params.get('seed') ?? 7), readbackErrors: 0 });
  const ff = Number(params.get('ff') ?? 0);
  for (let t = 0; t < ff; t += 0.25) sim.update(0.25);
  sim.events.length = 0;
  const world = new World(canvas, cfg, bundle, model, { quality, timeOfDay: tod, crewPositions: ['GND', 'CD', 'CIC', 'TWR', 'CD'] }, { onTap: () => {}, onModeChange: () => {} });
  const w = window as unknown as Record<string, unknown>;
  w.__world = world;
  w.__sim = sim;
  if (params.get('yaw')) world.look.yaw = (Number(params.get('yaw')) * Math.PI) / 180;
  if (params.get('pitch')) world.look.pitch = (Number(params.get('pitch')) * Math.PI) / 180;
  if (params.get('zoom')) world.look.setZoom(Number(params.get('zoom')));
  const speed = Number(params.get('sp') ?? 1);
  let last = performance.now();
  w.__ready = false;
  let frames = 0;
  const frame = () => {
    const now = performance.now();
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    sim.update(dt * speed);
    sim.events.length = 0;
    world.frameUpdate(dt, sim.flights, dt * speed);
    if (++frames > 2) w.__ready = true;
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

boot().catch((e) => {
  console.error(e);
  document.body.insertAdjacentHTML('beforeend', `<pre style="color:#f88;position:fixed;top:0;left:0;z-index:9">${String(e?.stack || e)}</pre>`);
});
