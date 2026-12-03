// Bundled with rolldown and run in node: validates the taxi network on real data.
import fs from 'node:fs';
import { AirportModel } from '../../src/sim/airport';
import { AIRPORT_CONFIGS } from '../../src/data/airports';

const diff = (process.argv[2] || 'hard') as 'easy' | 'medium' | 'hard';
const cfg = AIRPORT_CONFIGS[diff];
const osm = JSON.parse(fs.readFileSync(`public/data/${cfg.icao}/osm.json`, 'utf8'));
const t0 = Date.now();
const m = new AirportModel(osm, cfg);
console.log(cfg.icao, 'built in', Date.now() - t0, 'ms', 'nodes', m.nodes.length, 'edges', m.edges.length, 'stands', m.stands.length, '(gates', m.stands.filter((s) => s.kind === 'gate').length, ')');
for (const r of m.runways) {
  const holds = m.nodes.filter((n) => n.hold && n.hold.rwy === r);
  console.log(' rwy', r.ref, 'len', r.length.toFixed(0), 'w', r.width, 'H', r.holdDist, 'holds', holds.length, 'cl nodes', r.nodes.length);
  for (const end of [r.a, r.b]) {
    const entries = m.departureEntries(end);
    console.log('   end', end.id, 'hdg', (end.hdg * 180 / Math.PI).toFixed(1), 'exits', end.exits.map((e) => `${e.twy || '?'}@${e.dist.toFixed(0)}/${(e.angle * 57.3).toFixed(0)}`).join(' '));
    console.log('     dep entries', entries.map((e) => `${m.nodes[e.hold].hold!.twy}:${e.startDist.toFixed(0)}`).join(' '));
  }
}
const marks: any = { holds: [], stands: [], routes: [] };
for (const n of m.nodes) if (n.hold) marks.holds.push([n.x, n.z]);
for (const s of m.stands) marks.stands.push([m.nodes[s.node].x, m.nodes[s.node].z, m.nodes[s.junction].x, m.nodes[s.junction].z, s.ref]);
// route from every 7th stand to the first departure entry of the first dep runway
const depEnd = m.ends.get(cfg.depRunways[0])!;
const entries = m.departureEntries(depEnd);
let ok = 0, fail = 0;
for (const st of m.stands) {
  const target = new Set(entries.map((e) => e.hold));
  const r = m.route({ from: st.junction, goal: (n) => target.has(n.id), tx: depEnd.x, tz: depEnd.z, avoidCrossing: false });
  if (!r) { fail++; continue; }
  ok++;
  if (st.id % 9 === 0) {
    console.log('  route', st.ref, '->', depEnd.id, r.len.toFixed(0), 'm via', r.names.join(' '), 'cross', r.crossings.map((c) => c.rwy.ref).join(','));
    marks.routes.push(m.routePath(r).flat());
  }
}
console.log(' routes ok', ok, 'fail', fail);
// arrivals: from each arrival-runway exit to a gate
for (const id of cfg.arrRunways) {
  const end = m.ends.get(id)!;
  for (const ex of end.exits.slice(0, 40)) {
    const st = m.stands[(ex.node * 7) % m.stands.length];
    const r = m.route({ from: ex.node, firstEdge: ex.edge, goal: (n) => n.id === st.node, tx: st.gx, tz: st.gz, allowStand: st });
    console.log('  exit', id, ex.twy, ex.dist.toFixed(0), '->', st.ref, r ? `${r.len.toFixed(0)}m via ${r.names.join(' ')} cross ${r.crossings.map((c) => c.rwy.ref + '@' + m.nodes[c.hold].hold!.twy).join(',')}` : 'NO ROUTE');
    if (r && marks.routes.length < 14) marks.routes.push(m.routePath(r).flat());
  }
}
fs.writeFileSync(process.argv[3] || '/tmp/marks.json', JSON.stringify(marks));
