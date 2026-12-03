// Headless shift: every position worked by the crew automation. Checks that the
// traffic flows end to end with no deadlocks and no incidents caused by the crew.
import fs from 'node:fs';
import { AirportModel } from '../../src/sim/airport';
import { AIRPORT_CONFIGS } from '../../src/data/airports';
import { Sim, type Pos } from '../../src/sim/sim';

const diff = (process.argv[2] || 'hard') as 'easy' | 'medium' | 'hard';
const minutes = Number(process.argv[3] || 20);
const seed = Number(process.argv[4] || 7);
const verbose = process.argv.includes('-v');
const players = (process.argv.find((a) => a.startsWith('--play='))?.slice(7).split(',').filter(Boolean) ?? []) as Pos[];
const cfg = AIRPORT_CONFIGS[diff];
const osm = JSON.parse(fs.readFileSync(`public/data/${cfg.icao}/osm.json`, 'utf8'));
const model = new AirportModel(osm, cfg);
const bot = process.argv.find((a) => a.startsWith('--bot='))?.slice(6) ?? '';
const sim = new Sim(model, cfg, { playerPositions: players, shiftMinutes: minutes, assist: true, seed, readbackErrors: bot ? 0.12 : 0 });
// a scripted player: 'good' waits for safe moments and catches readback errors, 'bad' just clears everything
const botNext = new Map<number, number>();
function playBot() {
  for (const f of sim.flights) {
    if (f.readback && !f.readback.resolved && f.readback.error && bot === 'good' && sim.time - f.readback.t > 2) sim.issue(f, 'correct');
  }
  for (const f of sim.requests()) {
    const r = f.req!;
    const due = botNext.get(f.id) ?? r.t0 + (bot === 'good' ? 4 : 2);
    if (sim.time < due) continue;
    botNext.set(f.id, sim.time + 2);
    const cmds = sim.commands(f).filter((c) => c.id !== 'correct' && c.id !== 'hold' && c.id !== 'goaround' && c.id !== 'abort' && c.id !== 'continue');
    const c = cmds.find((x) => x.primary) ?? cmds[0];
    if (!c) continue;
    if (bot === 'good' && c.warn) continue;
    if (bot === 'good' && c.id === 'takeoff' && sim.arrivalTime(f.rwyEnd!.rwy) < sim.departureTime(f) + 20) continue;
    sim.issue(f, c.id);
  }
}

const fmt = (t: number) => `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
console.log(`${cfg.icao} ${diff} ${minutes} min seed ${seed}: ${sim.flights.length} flights at start, stands ${model.stands.length}`);

const lastStage = new Map<number, { stage: string; t: number; x: number; z: number }>();
const stuck = new Map<number, string>();
const stageCount: Record<string, number> = {};
const dt = 0.2;
const tEnd = sim.shiftEnd + 900;
let maxFlights = 0;
const t0 = Date.now();
while (sim.time < tEnd) {
  sim.update(dt);
  if (bot) playBot();
  for (const ev of sim.events) {
    if (ev.type === 'radio' && verbose) console.log(fmt(sim.time), `[${ev.pos}]`, ev.who === 'pilot' ? '  ' : '> ', ev.text);
    if (ev.type === 'alert') {
      console.log(fmt(sim.time), 'ALERT', ev.level, ev.text);
      const m = ev.text.match(/: (\S+) on the runway/);
      const g = m && sim.flights.find((x) => x.cs === m[1]);
      if (g) console.log('      blocker', g.cs, g.stage, 'spd', g.spd.toFixed(1), 'since', (sim.time - g.tStage).toFixed(0), 's', 'clr', JSON.stringify({ ...g.clr, cross: [...g.clr.cross] }));
      if (ev.flight) console.log('      flight', ev.flight.cs, ev.flight.type.icao, 'distThr', (ev.flight.distThr / 1852).toFixed(2));
    }
    if (ev.type === 'score' && ev.delta < 0) console.log(fmt(sim.time), 'SCORE', ev.delta, ev.reason);
  }
  sim.events.length = 0;
  maxFlights = Math.max(maxFlights, sim.flights.filter((f) => f.stage !== 'static').length);
  // stuck detection: a moving stage with no progress for 4 minutes
  for (const f of sim.flights) {
    const l = lastStage.get(f.id);
    const moved = l ? Math.hypot(f.x - l.x, f.z - l.z) > 2 : true;
    if (!l || l.stage !== f.stage || moved) {
      lastStage.set(f.id, { stage: f.stage, t: sim.time, x: f.x, z: f.z });
      continue;
    }
    const idle = sim.time - l.t;
    if (['static', 'parked', 'arrived'].includes(f.stage)) continue;
    if (idle > 240 && !stuck.has(f.id)) {
      const why = `${f.cs} ${f.type.icao} stuck in ${f.stage} for ${idle.toFixed(0)}s at (${f.x.toFixed(0)},${f.z.toFixed(0)}) req=${f.req?.kind ?? '-'} blockedBy=${f.blockedBy?.cs ?? '-'} hold=${f.holdingFor ?? '-'} ps=${f.ps.toFixed(0)}/${f.path?.length.toFixed(0) ?? '-'} stop=${f.stopS.toFixed(0)}`;
      stuck.set(f.id, why);
      console.log(fmt(sim.time), 'STUCK', why);
      const b = f.blockedBy;
      if (b) console.log('      blocker', b.cs, b.stage, `(${b.x.toFixed(0)},${b.z.toFixed(0)})`, 'hdg', (b.hdg * 57.3).toFixed(0), 'stand', b.stand?.ref ?? '-', ' mine', f.stand?.ref ?? '-', 'my hdg', (f.hdg * 57.3).toFixed(0));
      if (f.req?.kind === 'departure') console.log('      takeoff check:', sim.checkTakeoff(f), 'arrivals:', sim.flights.filter((g) => g.stage === 'final' && g.rwyEnd?.rwy === f.rwyEnd?.rwy).map((g) => `${g.cs}@${(g.distThr / 1852).toFixed(1)}`).join(' '));
    }
  }
}
for (const f of sim.flights) stageCount[f.stage] = (stageCount[f.stage] ?? 0) + 1;
const s = sim.score;
console.log(`done in ${Date.now() - t0} ms; departures ${s.departures} arrivals ${s.arrivals} go-arounds ${s.goArounds} incidents ${s.incidents.length} points ${s.points} max active ${maxFlights} readback catches ${s.readbackCatches} misses ${s.readbackMisses} mean response ${(s.responses.reduce((a, b) => a + b, 0) / Math.max(1, s.responses.length)).toFixed(1)}s`);
console.log('stages at end', JSON.stringify(stageCount));
for (const i of s.incidents) console.log('  incident', fmt(i.t), i.kind, i.text);
if (stuck.size) console.log('STUCK FLIGHTS:', stuck.size);
