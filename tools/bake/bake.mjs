#!/usr/bin/env node
// AIR KING data bake pipeline.
//
//   NODE_USE_ENV_PROXY=1 node tools/bake/bake.mjs [osm|terrain|all] [ICAO ...]
//
// Sources (all open data):
//  - OpenStreetMap via the Overpass API (ODbL)           -> runways, taxiways, aprons, buildings, tower
//  - OurAirports runways.csv (public domain)            -> thresholds, displaced thresholds, elevations
//  - AWS Open Data "Terrain Tiles" (terrarium encoding) -> elevation (SRTM/NED/GMTED/ETOPO1 etc.)
//  - USGS The National Map orthoimagery (public domain) -> ground imagery
//
// Output: public/data/<ICAO>/{osm.json, terrain.json, height_<patch>.json, ortho_<patch>.jpg, water_<patch>.png}

import fs from 'node:fs/promises';
import fss from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { AIRPORTS, PATCHES } from './airports.mjs';
import { makeProjection, lonToPx, latToPx, round1 } from './geo.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../..');
const CACHE = path.join(HERE, '.cache');
const OUT = path.join(ROOT, 'public', 'data');

const OVERPASS = 'https://overpass-api.de/api/interpreter';
const OURAIRPORTS_RUNWAYS = 'https://raw.githubusercontent.com/davidmegginson/ourairports-data/main/runways.csv';
const TERRARIUM = (z, x, y) => `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${z}/${x}/${y}.png`;
const USGS_IMG = (z, x, y) =>
  `https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/tile/${z}/${y}/${x}`;

const FT = 0.3048;

// ---------------------------------------------------------------- fetching --

async function cachedFetch(url, { method = 'GET', body = null, ext = '' } = {}) {
  const key = crypto.createHash('sha1').update(method + url + (body || '')).digest('hex');
  const file = path.join(CACHE, key.slice(0, 2), key + ext);
  if (fss.existsSync(file)) return fs.readFile(file);
  if (fss.existsSync(file + '.404')) return null;
  let lastErr;
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      const res = await fetch(url, {
        method,
        body,
        headers: body ? { 'Content-Type': 'application/x-www-form-urlencoded' } : {},
      });
      if (res.status === 404) {
        await fs.mkdir(path.dirname(file), { recursive: true });
        await fs.writeFile(file + '.404', '');
        return null;
      }
      if (!res.ok) throw new Error(`HTTP ${res.status} for ${url.slice(0, 120)}`);
      const buf = Buffer.from(await res.arrayBuffer());
      await fs.mkdir(path.dirname(file), { recursive: true });
      await fs.writeFile(file, buf);
      return buf;
    } catch (e) {
      lastErr = e;
      await new Promise((r) => setTimeout(r, 800 * (attempt + 1) ** 2));
    }
  }
  throw lastErr;
}

async function pool(items, n, fn) {
  const out = new Array(items.length);
  let i = 0;
  const workers = Array.from({ length: n }, async () => {
    while (i < items.length) {
      const k = i++;
      out[k] = await fn(items[k], k);
    }
  });
  await Promise.all(workers);
  return out;
}

// ------------------------------------------------------------------ mosaic --

// A mosaic of slippy-map tiles decoded to raw RGB, sampled by lat/lon.
async function buildMosaic(urlFn, z, latMin, latMax, lonMin, lonMax, label) {
  const x0 = Math.floor(lonToPx(lonMin, z) / 256);
  const x1 = Math.floor(lonToPx(lonMax, z) / 256);
  const y0 = Math.floor(latToPx(latMax, z) / 256);
  const y1 = Math.floor(latToPx(latMin, z) / 256);
  const nx = x1 - x0 + 1;
  const ny = y1 - y0 + 1;
  const W = nx * 256;
  const H = ny * 256;
  const data = new Uint8Array(W * H * 3);
  const valid = new Uint8Array(nx * ny);
  const jobs = [];
  for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) jobs.push([tx, ty]);
  let done = 0;
  await pool(jobs, 8, async ([tx, ty]) => {
    const buf = await cachedFetch(urlFn(z, tx, ty));
    done++;
    if (done % 50 === 0 || done === jobs.length) process.stdout.write(`\r  ${label} z${z}: ${done}/${jobs.length} tiles   `);
    if (!buf) return;
    let raw;
    try {
      raw = await sharp(buf).removeAlpha().resize(256, 256).raw().toBuffer();
    } catch {
      return;
    }
    const ox = (tx - x0) * 256;
    const oy = (ty - y0) * 256;
    for (let r = 0; r < 256; r++) {
      const src = r * 256 * 3;
      const dst = ((oy + r) * W + ox) * 3;
      data.set(raw.subarray(src, src + 256 * 3), dst);
    }
    valid[(ty - y0) * nx + (tx - x0)] = 1;
  });
  process.stdout.write('\n');
  const px0 = x0 * 256;
  const py0 = y0 * 256;
  return {
    W,
    H,
    data,
    // bilinear RGB sample at lat/lon -> writes into out[0..2]; returns false if tile missing
    sample(lat, lon, out) {
      const fx = lonToPx(lon, z) - px0 - 0.5;
      const fy = latToPx(lat, z) - py0 - 0.5;
      const ix = Math.max(0, Math.min(W - 2, Math.floor(fx)));
      const iy = Math.max(0, Math.min(H - 2, Math.floor(fy)));
      const tIdx = Math.floor(iy / 256) * nx + Math.floor(ix / 256);
      if (!valid[tIdx]) return false;
      const ax = Math.max(0, Math.min(1, fx - ix));
      const ay = Math.max(0, Math.min(1, fy - iy));
      const i00 = (iy * W + ix) * 3;
      const i10 = i00 + 3;
      const i01 = i00 + W * 3;
      const i11 = i01 + 3;
      for (let c = 0; c < 3; c++) {
        const a = data[i00 + c] * (1 - ax) + data[i10 + c] * ax;
        const b = data[i01 + c] * (1 - ax) + data[i11 + c] * ax;
        out[c] = a * (1 - ay) + b * ay;
      }
      return true;
    },
  };
}

function terrariumHeight(mosaic, lat, lon, tmp) {
  // decode each corner separately (bilinear of encoded RGB would be wrong)
  const z = mosaic.zoom;
  const fx = lonToPx(lon, z) - mosaic.px0 - 0.5;
  const fy = latToPx(lat, z) - mosaic.py0 - 0.5;
  const W = mosaic.W;
  const ix = Math.max(0, Math.min(W - 2, Math.floor(fx)));
  const iy = Math.max(0, Math.min(mosaic.H - 2, Math.floor(fy)));
  const ax = Math.max(0, Math.min(1, fx - ix));
  const ay = Math.max(0, Math.min(1, fy - iy));
  const h = (x, y) => {
    const i = (y * W + x) * 3;
    const d = mosaic.data;
    return d[i] * 256 + d[i + 1] + d[i + 2] / 256 - 32768;
  };
  const a = h(ix, iy) * (1 - ax) + h(ix + 1, iy) * ax;
  const b = h(ix, iy + 1) * (1 - ax) + h(ix + 1, iy + 1) * ax;
  return a * (1 - ay) + b * ay;
}

async function buildDemMosaic(z, latMin, latMax, lonMin, lonMax) {
  const m = await buildMosaic(TERRARIUM, z, latMin, latMax, lonMin, lonMax, 'elevation');
  m.zoom = z;
  m.px0 = Math.floor(lonToPx(lonMin, z) / 256) * 256;
  m.py0 = Math.floor(latToPx(latMax, z) / 256) * 256;
  return m;
}

// --------------------------------------------------------------- polygons --

function pointInRing(x, z, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 2; i < ring.length; j = i, i += 2) {
    const xi = ring[i], zi = ring[i + 1], xj = ring[j], zj = ring[j + 1];
    if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
}

// Even-odd scanline rasterisation of polygons (flat [x,z,...] rings) into a mask.
function rasterize(mask, size, half, polys, value = 255) {
  const step = (2 * half) / size;
  for (const poly of polys) {
    const rings = [poly.o, ...(poly.h || [])];
    let minZ = Infinity, maxZ = -Infinity;
    for (let i = 1; i < poly.o.length; i += 2) {
      minZ = Math.min(minZ, poly.o[i]);
      maxZ = Math.max(maxZ, poly.o[i]);
    }
    const r0 = Math.max(0, Math.floor((minZ + half) / step));
    const r1 = Math.min(size - 1, Math.ceil((maxZ + half) / step));
    for (let r = r0; r <= r1; r++) {
      const z = -half + (r + 0.5) * step;
      const xs = [];
      for (const ring of rings) {
        const n = ring.length / 2;
        for (let i = 0; i < n; i++) {
          const j = (i + 1) % n;
          const x1 = ring[i * 2], z1 = ring[i * 2 + 1], x2 = ring[j * 2], z2 = ring[j * 2 + 1];
          if (z1 > z !== z2 > z) xs.push(x1 + ((z - z1) / (z2 - z1)) * (x2 - x1));
        }
      }
      xs.sort((a, b) => a - b);
      for (let k = 0; k + 1 < xs.length; k += 2) {
        const c0 = Math.max(0, Math.ceil((xs[k] + half) / step - 0.5));
        const c1 = Math.min(size - 1, Math.floor((xs[k + 1] + half) / step - 0.5));
        for (let c = c0; c <= c1; c++) mask[r * size + c] = value;
      }
    }
  }
}

// Join open ways into closed rings by matching endpoints.
function assembleRings(segments) {
  const rings = [];
  const open = segments.map((s) => s.slice()).filter((s) => s.length >= 2);
  const key = (p) => `${p[0].toFixed(7)},${p[1].toFixed(7)}`;
  while (open.length) {
    let cur = open.pop();
    let guard = 0;
    while (key(cur[0]) !== key(cur[cur.length - 1]) && guard++ < 10000) {
      const tail = key(cur[cur.length - 1]);
      let idx = open.findIndex((s) => key(s[0]) === tail);
      if (idx >= 0) {
        cur = cur.concat(open[idx].slice(1));
        open.splice(idx, 1);
        continue;
      }
      idx = open.findIndex((s) => key(s[s.length - 1]) === tail);
      if (idx >= 0) {
        cur = cur.concat(open[idx].slice(0, -1).reverse());
        open.splice(idx, 1);
        continue;
      }
      break; // cannot close
    }
    if (key(cur[0]) === key(cur[cur.length - 1]) && cur.length >= 4) rings.push(cur);
  }
  return rings;
}

function ringArea(flat) {
  let a = 0;
  const n = flat.length / 2;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    a += flat[i * 2] * flat[j * 2 + 1] - flat[j * 2] * flat[i * 2 + 1];
  }
  return a / 2;
}

// ------------------------------------------------------------------- OSM --

function bboxAround(lat, lon, radius) {
  const dLat = radius / 111320;
  const dLon = radius / (111320 * Math.cos((lat * Math.PI) / 180));
  return `${(lat - dLat).toFixed(5)},${(lon - dLon).toFixed(5)},${(lat + dLat).toFixed(5)},${(lon + dLon).toFixed(5)}`;
}

async function fetchOsm(ap) {
  const [lat, lon] = ap.arp;
  const bA = bboxAround(lat, lon, ap.osmRadius);
  const bB = bboxAround(lat, lon, ap.buildingRadius);
  const bC = bboxAround(lat, lon, ap.tallRadius);
  const bW = bboxAround(lat, lon, ap.waterRadius);
  const q = `[out:json][timeout:300][maxsize:1073741824];
(
  nwr["aeroway"](${bA});
  way["building"](${bB});
  relation["building"](${bB});
  way["building"]["height"](${bC});
  way["building"]["building:levels"](${bC});
  way["man_made"~"^(tower|mast|chimney|water_tower|lighthouse)$"](${bB});
  way["natural"="water"](${bW});
  relation["natural"="water"](${bW});
  way["waterway"="riverbank"](${bW});
  relation["waterway"="riverbank"](${bW});
  way["landuse"~"^(reservoir|basin)$"](${bW});
);
out body geom qt;`;
  console.log(`  overpass query for ${ap.icao} ...`);
  const buf = await cachedFetch(OVERPASS, { method: 'POST', body: 'data=' + encodeURIComponent(q), ext: '.json' });
  return JSON.parse(buf.toString('utf8'));
}

function parseHeight(tags) {
  const num = (s) => {
    if (s == null) return NaN;
    const m = String(s).replace(',', '.').match(/-?\d+(\.\d+)?/);
    if (!m) return NaN;
    let v = parseFloat(m[0]);
    if (/ft|'/.test(String(s))) v *= FT;
    return v;
  };
  let h = num(tags.height);
  if (!Number.isFinite(h) && tags['building:levels']) h = num(tags['building:levels']) * 3.4 + 1.5;
  let mh = num(tags.min_height);
  if (!Number.isFinite(mh) && tags['building:min_level']) mh = num(tags['building:min_level']) * 3.4;
  return { h, mh: Number.isFinite(mh) ? mh : 0 };
}

function defaultBuildingHeight(tags) {
  const b = tags.building;
  if (tags.aeroway === 'terminal' || b === 'terminal') return 18;
  if (tags.aeroway === 'hangar' || b === 'hangar') return 20;
  if (b === 'house' || b === 'detached' || b === 'residential' || b === 'garage' || b === 'shed') return 6.5;
  if (b === 'apartments') return 14;
  if (b === 'industrial' || b === 'warehouse' || b === 'commercial' || b === 'retail') return 9;
  if (b === 'parking') return 12;
  if (b === 'roof' || b === 'canopy') return 6;
  return 8;
}

function buildingKind(tags) {
  const b = tags.building;
  if (tags.aeroway === 'terminal' || b === 'terminal') return 'terminal';
  if (tags.aeroway === 'hangar' || b === 'hangar') return 'hangar';
  if (tags.aeroway === 'control_tower' || tags['tower:type'] === 'air_traffic_control' || tags.service === 'aircraft_control') return 'tower';
  if (b === 'house' || b === 'detached' || b === 'residential' || b === 'apartments' || b === 'terrace') return 'residential';
  if (b === 'parking' || tags.amenity === 'parking') return 'parking';
  if (b === 'roof' || b === 'canopy') return 'roof';
  if (b === 'industrial' || b === 'warehouse') return 'industrial';
  return 'generic';
}

async function loadOurAirportsRunways(icao) {
  const buf = await cachedFetch(OURAIRPORTS_RUNWAYS, { ext: '.csv' });
  const lines = buf.toString('utf8').split('\n');
  const header = parseCsvLine(lines[0]);
  const out = [];
  for (let i = 1; i < lines.length; i++) {
    if (!lines[i].includes(`"${icao}"`)) continue;
    const cols = parseCsvLine(lines[i]);
    const r = Object.fromEntries(header.map((h, k) => [h, cols[k]]));
    if (r.airport_ident !== icao || r.closed === '1' || !r.le_latitude_deg) continue;
    out.push(r);
  }
  return out;
}

function parseCsvLine(line) {
  const out = [];
  let cur = '';
  let q = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (q) {
      if (c === '"' && line[i + 1] === '"') { cur += '"'; i++; }
      else if (c === '"') q = false;
      else cur += c;
    } else if (c === '"') q = true;
    else if (c === ',') { out.push(cur); cur = ''; }
    else cur += c;
  }
  out.push(cur.replace(/\r$/, ''));
  return out;
}

async function bakeOsm(ap) {
  const proj = makeProjection(ap.arp[0], ap.arp[1]);
  const osm = await fetchOsm(ap);
  const P = (ll) => proj.toXZ(ll.lat, ll.lon);
  const flat = (geom) => {
    const a = [];
    for (const g of geom) {
      const [x, z] = P(g);
      a.push(round1(x), round1(z));
    }
    return a;
  };

  const nodeIndex = new Map(); // osm node id -> index
  const nodes = [];
  const idxOf = (id, ll) => {
    let i = nodeIndex.get(id);
    if (i === undefined) {
      i = nodes.length / 2;
      nodeIndex.set(id, i);
      const [x, z] = P(ll);
      nodes.push(round1(x), round1(z));
    }
    return i;
  };

  const ways = [];
  const holds = [];
  const gates = [];
  const standNodes = [];
  const aprons = [];
  const buildings = [];
  const water = [];
  const aerodrome = [];
  const windsocks = [];
  const papis = [];
  let tower = null;
  const seenBuilding = new Set();

  const polysOf = (el) => {
    // returns [{o:[...], h:[[...]]}] for closed ways or multipolygon relations
    if (el.type === 'way') {
      if (!el.geometry || el.geometry.length < 4) return [];
      const a = el.nodes;
      if (a[0] !== a[a.length - 1]) return [];
      const o = flat(el.geometry.slice(0, -1));
      return [{ o: ringArea(o) < 0 ? o : reverseFlat(o), h: [] }];
    }
    if (el.type === 'relation' && el.members) {
      const outerSeg = [];
      const innerSeg = [];
      for (const m of el.members) {
        if (m.type !== 'way' || !m.geometry) continue;
        const seg = m.geometry.filter(Boolean).map((g) => [g.lat, g.lon]);
        (m.role === 'inner' ? innerSeg : outerSeg).push(seg);
      }
      const toFlat = (ring) => {
        const a = [];
        for (let i = 0; i < ring.length - 1; i++) {
          const [x, z] = proj.toXZ(ring[i][0], ring[i][1]);
          a.push(round1(x), round1(z));
        }
        return a;
      };
      const outers = assembleRings(outerSeg).map(toFlat).map((o) => (ringArea(o) < 0 ? o : reverseFlat(o)));
      const inners = assembleRings(innerSeg).map(toFlat).map((o) => (ringArea(o) > 0 ? o : reverseFlat(o)));
      const res = outers.map((o) => ({ o, h: [] }));
      for (const inn of inners) {
        const host = res.find((p) => pointInRing(inn[0], inn[1], p.o));
        if (host) host.h.push(inn);
      }
      return res;
    }
    return [];
  };

  for (const el of osm.elements) {
    const t = el.tags || {};
    const aw = t.aeroway;
    if (el.type === 'node') {
      if (aw === 'holding_position') {
        const [x, z] = P(el);
        holds.push({ x: round1(x), z: round1(z), ref: t.ref || '', osm: el.id, type: t['holding_position:type'] || '' });
      } else if (aw === 'gate') {
        const [x, z] = P(el);
        gates.push({ ref: t.ref || '', x: round1(x), z: round1(z) });
      } else if (aw === 'parking_position') {
        const [x, z] = P(el);
        standNodes.push({ ref: t.ref || '', x: round1(x), z: round1(z) });
      } else if (aw === 'windsock') {
        const [x, z] = P(el);
        windsocks.push([round1(x), round1(z)]);
      } else if (aw === 'navigationaid' && /papi|vasi/i.test(t.navigationaid || '')) {
        const [x, z] = P(el);
        papis.push({ x: round1(x), z: round1(z), type: t.navigationaid });
      } else if (aw === 'control_tower' || (t.man_made === 'tower' && (t['tower:type'] === 'air_traffic_control' || t.service === 'aircraft_control'))) {
        const [x, z] = P(el);
        const { h } = parseHeight(t);
        if (!tower) tower = { x: round1(x), z: round1(z), height: Number.isFinite(h) ? h : null, name: t.name || '' };
      }
      continue;
    }
    if (el.type === 'way' && ['taxiway', 'taxilane', 'runway', 'parking_position', 'stopway'].includes(aw) && el.geometry) {
      if (aw === 'runway' && el.nodes[0] === el.nodes[el.nodes.length - 1]) {
        // runway mapped as an area - skip (centreline ways are what we need)
        continue;
      }
      const idx = el.nodes.map((id, k) => idxOf(id, el.geometry[k]));
      const w = parseFloat(t.width);
      ways.push({ k: aw, ref: t.ref || '', w: Number.isFinite(w) ? w : 0, n: idx, name: t.name || '' });
      continue;
    }
    if (aw === 'apron') {
      aprons.push(...polysOf(el));
      continue;
    }
    if (aw === 'aerodrome') {
      aerodrome.push(...polysOf(el));
      continue;
    }
    const isWater =
      t.natural === 'water' || t.waterway === 'riverbank' || t.landuse === 'reservoir' || t.landuse === 'basin';
    if (isWater) {
      water.push(...polysOf(el));
      continue;
    }
    const isTowerBuilding =
      aw === 'control_tower' || (t.man_made === 'tower' && (t['tower:type'] === 'air_traffic_control' || t.service === 'aircraft_control'));
    if (t.building || aw === 'terminal' || aw === 'hangar' || isTowerBuilding || t.man_made) {
      if (seenBuilding.has(el.type + el.id)) continue;
      seenBuilding.add(el.type + el.id);
      const polys = polysOf(el);
      if (!polys.length) continue;
      let { h, mh } = parseHeight(t);
      if (!Number.isFinite(h)) h = defaultBuildingHeight(t);
      const kind = buildingKind(t);
      for (const p of polys) {
        // keep small residential buildings only near the airport (they are many)
        buildings.push({ p: p.o, hl: p.h.length ? p.h : undefined, h: round1(h), mh: round1(mh), k: kind, n: t.name || undefined });
      }
      if (isTowerBuilding && polys.length) {
        // centroid of footprint
        const o = polys[0].o;
        let cx = 0, cz = 0;
        for (let i = 0; i < o.length; i += 2) { cx += o[i]; cz += o[i + 1]; }
        cx /= o.length / 2; cz /= o.length / 2;
        if (!tower || tower.height == null) tower = { x: round1(cx), z: round1(cz), height: Number.isFinite(h) ? h : null, name: t.name || '', footprint: o };
        else tower.footprint = o;
      }
    }
  }

  // stands from parking_position ways
  const stands = [];
  for (const w of ways) {
    if (w.k !== 'parking_position') continue;
    stands.push({ ref: w.ref, n: w.n });
  }
  for (const s of standNodes) stands.push({ ref: s.ref, x: s.x, z: s.z });

  // runways: OurAirports ends + OSM widths
  const oa = await loadOurAirportsRunways(ap.icao);
  const runways = oa.map((r) => {
    const end = (pfx) => {
      const [x, z] = proj.toXZ(parseFloat(r[pfx + '_latitude_deg']), parseFloat(r[pfx + '_longitude_deg']));
      return {
        id: r[pfx + '_ident'].replace(/^0/, ''),
        x: round1(x),
        z: round1(z),
        elevFt: parseFloat(r[pfx + '_elevation_ft']) || ap.elevFt,
        displacedFt: parseFloat(r[pfx + '_displaced_threshold_ft']) || 0,
        hdgTrue: parseFloat(r[pfx + '_heading_degT']) || null,
      };
    };
    const le = end('le');
    const he = end('he');
    const ref = `${le.id}/${he.id}`;
    const osmW = ways.find((w) => w.k === 'runway' && (w.ref === ref || w.ref === `${he.id}/${le.id}`));
    const widthM = (parseFloat(r.width_ft) || 150) * FT;
    return {
      ref,
      width: round1(osmW && osmW.w > 10 ? osmW.w : widthM),
      lengthFt: parseFloat(r.length_ft) || null,
      surface: r.surface,
      lighted: r.lighted === '1',
      ends: [le, he],
    };
  });

  // largest residential/generic buildings far away are kept only if tall
  const near = ap.buildingRadius;
  const kept = buildings.filter((b) => {
    const x = b.p[0], z = b.p[1];
    const d = Math.hypot(x, z);
    if (d <= near) return true;
    return b.h >= 35;
  });

  const out = {
    icao: ap.icao,
    iata: ap.iata,
    name: ap.name,
    city: ap.city,
    origin: { lat: ap.arp[0], lon: ap.arp[1] },
    elevFt: ap.elevFt,
    tower,
    runways,
    nodes,
    ways,
    holds,
    gates,
    stands,
    aprons,
    aerodrome,
    buildings: kept,
    water,
    windsocks,
    papis,
    attribution: [
      'Map data © OpenStreetMap contributors (ODbL)',
      'Runway data: OurAirports (public domain)',
      'Elevation: AWS Terrain Tiles (Mapzen/USGS/NASA SRTM, GMTED, ETOPO1)',
      'Imagery: USGS The National Map / USDA NAIP (public domain)',
    ],
  };
  await fs.mkdir(path.join(OUT, ap.icao), { recursive: true });
  await fs.writeFile(path.join(OUT, ap.icao, 'osm.json'), JSON.stringify(out));
  console.log(
    `  ${ap.icao}: ${runways.length} runways, ${ways.length} ways, ${nodes.length / 2} nodes, ${holds.length} holds, ${stands.length} stands, ${gates.length} gates, ${aprons.length} aprons, ${kept.length} buildings, ${water.length} water, tower=${tower ? `${tower.x},${tower.z} h=${tower.height}` : 'none'}`,
  );
  return out;
}

// OpenStreetMap-derived features via Overture Maps (tools/bake/overture.py extracts
// GeoJSON into .cache/overture/<ICAO>/). Produces the same osm.json shape as bakeOsm.
async function bakeOverture(ap) {
  const dir = path.join(CACHE, 'overture', ap.icao);
  const readFc = async (name) => {
    const f = path.join(dir, name + '.geojson');
    if (!fss.existsSync(f)) return [];
    return JSON.parse(await fs.readFile(f, 'utf8')).features;
  };
  const infra = await readFc('infrastructure');
  if (!infra.length) throw new Error('no Overture extract for ' + ap.icao + ' (run tools/bake/overture.py)');
  const landUse = await readFc('land_use');
  const bldNear = await readFc('buildings');
  const bldTall = await readFc('tall');
  const roadsFc = await readFc('roads');
  const waterFc = await readFc('water');
  const proj = makeProjection(ap.arp[0], ap.arp[1]);
  const xz = ([lon, lat]) => { const [x, z] = proj.toXZ(lat, lon); return [round1(x), round1(z)]; };
  const flatLine = (coords) => { const a = []; for (const c of coords) a.push(...xz(c)); return a; };
  const ringFlat = (ring) => { const a = []; for (let i = 0; i < ring.length - 1; i++) a.push(...xz(ring[i])); return a; };
  const polysOfGeom = (g) => {
    const polys = g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : [];
    return polys.filter((p) => p[0] && p[0].length >= 4).map((p) => {
      let o = ringFlat(p[0]);
      if (ringArea(o) >= 0) o = reverseFlat(o);
      const h = p.slice(1).filter((r) => r.length >= 4).map((r) => { const f = ringFlat(r); return ringArea(f) > 0 ? f : reverseFlat(f); });
      return { o, h };
    });
  };
  const tagsOf = (f) => f.properties.source_tags || {};
  const nameOf = (f) => (f.properties.names && f.properties.names.primary) || '';

  // --- taxi network: shared OSM nodes have identical coordinates
  const nodeIndex = new Map();
  const nodes = [];
  const idxOf = (c) => {
    const key = c[0].toFixed(7) + ',' + c[1].toFixed(7);
    let i = nodeIndex.get(key);
    if (i === undefined) {
      i = nodes.length / 2;
      nodeIndex.set(key, i);
      nodes.push(...xz(c));
    }
    return i;
  };
  const ways = [];
  const gates = [];
  const aprons = [];
  const aerodrome = [];
  const jetBridges = [];
  const helipads = [];
  const windsocks = [];
  let tower = null;
  for (const f of infra) {
    const p = f.properties;
    const t = tagsOf(f);
    const aw = t.aeroway;
    const g = f.geometry;
    if (!g) continue;
    if (['taxiway', 'taxilane', 'runway', 'stopway', 'parking_position'].includes(aw) && g.type === 'LineString') {
      const w = parseFloat(t.width);
      ways.push({ k: aw, ref: t.ref || '', w: Number.isFinite(w) ? w : 0, n: g.coordinates.map(idxOf), name: t.name || nameOf(f) || '' });
    } else if (aw === 'gate' && g.type === 'Point') {
      const [x, z] = xz(g.coordinates);
      gates.push({ ref: t.ref || nameOf(f) || '', x, z });
    } else if (aw === 'apron') {
      aprons.push(...polysOfGeom(g));
    } else if (aw === 'aerodrome' || p.class === 'international_airport') {
      aerodrome.push(...polysOfGeom(g));
    } else if (aw === 'jet_bridge' && g.type === 'LineString') {
      jetBridges.push(flatLine(g.coordinates));
    } else if (aw === 'helipad') {
      if (g.type === 'Point') helipads.push(xz(g.coordinates));
    } else if (aw === 'windsock' && g.type === 'Point') {
      windsocks.push(xz(g.coordinates));
    }
    const isAtc = aw === 'control_tower' || t['tower:type'] === 'air_traffic_control' || t.service === 'aircraft_control' || /control tower|atct/i.test(nameOf(f));
    if (isAtc) {
      let x, z;
      if (g.type === 'Point') [x, z] = xz(g.coordinates);
      else { const po = polysOfGeom(g)[0]; if (po) { x = 0; z = 0; for (let i = 0; i < po.o.length; i += 2) { x += po.o[i]; z += po.o[i + 1]; } x /= po.o.length / 2; z /= po.o.length / 2; } }
      if (x !== undefined) tower = { x: round1(x), z: round1(z), height: parseFloat(t.height) || p.height || null, name: nameOf(f), source: 'infra' };
    }
  }

  // --- buildings
  const kindOf = (p) => {
    const c = p.class || '';
    const n = (p.names && p.names.primary) || '';
    if (/control tower|atct|air traffic/i.test(n) || c === 'control_tower') return 'tower';
    if (c === 'hangar' || /hangar/i.test(n)) return 'hangar';
    if (c === 'terminal' || /terminal/i.test(n)) return 'terminal';
    if (['house', 'detached', 'residential', 'apartments', 'terrace', 'semidetached_house', 'bungalow', 'dormitory'].includes(c) || p.subtype === 'residential') return 'residential';
    if (c === 'parking' || c === 'garage' || c === 'garages' || /parking|garage/i.test(n)) return 'parking';
    if (c === 'roof' || c === 'carport') return 'roof';
    if (['industrial', 'warehouse', 'manufacture', 'factory'].includes(c) || p.subtype === 'industrial') return 'industrial';
    return 'generic';
  };
  const defaultH = (k, areaM2) => {
    if (k === 'terminal') return 16;
    if (k === 'hangar') return 18;
    if (k === 'residential') return areaM2 > 1500 ? 13 : 7;
    if (k === 'parking') return 14;
    if (k === 'roof') return 6;
    if (k === 'industrial') return areaM2 > 20000 ? 13 : 9;
    return areaM2 > 8000 ? 12 : 8;
  };
  const buildings = [];
  const seen = new Set();
  for (const f of [...bldNear, ...bldTall]) {
    const p = f.properties;
    if (seen.has(p.id) || p.is_underground) continue;
    seen.add(p.id);
    const polys = polysOfGeom(f.geometry);
    for (const po of polys) {
      const area = Math.abs(ringArea(po.o));
      if (area < 12) continue;
      const k = kindOf(p);
      let h = p.height;
      if (!(h > 0) && p.num_floors > 0) h = p.num_floors * 3.4 + 1.5;
      if (!(h > 0)) h = defaultH(k, area);
      const mh = p.min_height > 0 ? p.min_height : 0;
      const b = { p: po.o, h: round1(h), mh: round1(mh), k };
      if (po.h.length) b.hl = po.h;
      const nm = (p.names && p.names.primary) || '';
      if (nm) b.n = nm;
      if (p.roof_shape && p.roof_shape !== 'flat') b.rs = p.roof_shape;
      if (p.facade_color) b.fc = p.facade_color;
      if (p.roof_color) b.rc = p.roof_color;
      buildings.push(b);
      if (k === 'tower' && (!tower || tower.source !== 'building')) {
        let cx = 0, cz = 0;
        for (let i = 0; i < po.o.length; i += 2) { cx += po.o[i]; cz += po.o[i + 1]; }
        cx /= po.o.length / 2; cz /= po.o.length / 2;
        tower = { x: round1(cx), z: round1(cz), height: p.height || null, name: nm, footprint: po.o, source: 'building' };
      }
    }
  }

  // --- water (lakes, rivers, ponds; the sea comes from the DEM)
  const water = [];
  for (const f of waterFc) water.push(...polysOfGeom(f.geometry));

  // --- grass / green areas inside the field (for nicer ground shading)
  const grass = [];
  for (const f of landUse) {
    if (f.properties.class === 'grass' || f.properties.subtype === 'managed') grass.push(...polysOfGeom(f.geometry));
  }

  // --- major roads (for animated traffic)
  const roadClasses = { motorway: 1, trunk: 2, primary: 3, secondary: 4, tertiary: 5 };
  const roads = [];
  for (const f of roadsFc) {
    const p = f.properties;
    const c = roadClasses[p.class];
    if (!c || f.geometry.type !== 'LineString') continue;
    const flags = JSON.stringify(p.road_flags || '');
    if (flags.includes('is_tunnel')) continue;
    const pts = flatLine(f.geometry.coordinates);
    let len = 0;
    for (let i = 2; i < pts.length; i += 2) len += Math.hypot(pts[i] - pts[i - 2], pts[i + 1] - pts[i - 1]);
    if (len < 60) continue;
    roads.push({ c, p: pts, b: flags.includes('is_bridge') ? 1 : 0, l: flags.includes('is_link') ? 1 : 0 });
  }

  // --- runways: OurAirports thresholds + OSM widths
  const oa = await loadOurAirportsRunways(ap.icao);
  const runways = oa.map((r) => {
    const end = (pfx) => {
      const [x, z] = proj.toXZ(parseFloat(r[pfx + '_latitude_deg']), parseFloat(r[pfx + '_longitude_deg']));
      return {
        id: r[pfx + '_ident'].replace(/^0/, ''),
        x: round1(x),
        z: round1(z),
        elevFt: parseFloat(r[pfx + '_elevation_ft']) || ap.elevFt,
        displacedFt: parseFloat(r[pfx + '_displaced_threshold_ft']) || 0,
        hdgTrue: parseFloat(r[pfx + '_heading_degT']) || null,
      };
    };
    const le = end('le');
    const he = end('he');
    const ref = `${le.id}/${he.id}`;
    const norm = (s) => s.replace(/^0/, '').replace(/\/0/, '/');
    const osmW = ways.find((w) => w.k === 'runway' && (norm(w.ref) === ref || norm(w.ref) === `${he.id}/${le.id}`));
    const widthM = (parseFloat(r.width_ft) || 150) * FT;
    return { ref, width: round1(osmW && osmW.w > 10 ? osmW.w : widthM), lengthFt: parseFloat(r.length_ft) || null, surface: r.surface, lighted: r.lighted === '1', ends: [le, he] };
  });

  if (ap.towerOverride) tower = { ...ap.towerOverride, height: null, source: 'override' };
  // the tower's own building is drawn by the game (we stand in its cab)
  const towerBuildings = buildings.filter((b) => b.k === 'tower');
  for (const b of towerBuildings) buildings.splice(buildings.indexOf(b), 1);
  const out = {
    icao: ap.icao, iata: ap.iata, name: ap.name, city: ap.city,
    origin: { lat: ap.arp[0], lon: ap.arp[1] },
    elevFt: ap.elevFt,
    tower,
    runways, nodes, ways, holds: [], gates, stands: [], aprons, aerodrome, buildings, water, windsocks, papis: [],
    jetBridges, helipads, grass, roads,
    attribution: [
      'Map data © OpenStreetMap contributors (ODbL), via Overture Maps Foundation',
      'Building data: Overture Maps Foundation (OpenStreetMap, Esri Community Maps, Microsoft, Google Open Buildings; ODbL / CDLA-Permissive 2.0)',
      'Runway data: OurAirports (public domain)',
      'Elevation: AWS Terrain Tiles (Mapzen/USGS/NASA SRTM, GMTED, ETOPO1)',
      'Imagery: USGS The National Map / USDA NAIP (public domain)',
    ],
  };
  await fs.mkdir(path.join(OUT, ap.icao), { recursive: true });
  // water polygons only feed the terrain bake (the client gets the water masks)
  await writeOsm(ap.icao, out);
  const kb = (fss.statSync(path.join(OUT, ap.icao, 'osm.json')).size / 1024).toFixed(0);
  console.log(`  ${ap.icao}: ${runways.length} runways, ${ways.length} ways, ${nodes.length / 2} nodes, ${gates.length} gates, ${aprons.length} aprons, ${buildings.length} buildings, ${water.length} water, ${roads.length} roads, ${jetBridges.length} jet bridges, tower=${tower ? `${tower.x},${tower.z} h=${tower.height} ${tower.name}` : 'none'} (${kb} KB)`);
  return out;
}

const WATER_CACHE = (icao) => path.join(path.dirname(new URL(import.meta.url).pathname), '.cache', `${icao}_water.json`);

async function writeOsm(icao, out) {
  await fs.mkdir(path.dirname(WATER_CACHE(icao)), { recursive: true });
  await fs.writeFile(WATER_CACHE(icao), JSON.stringify(out.water ?? []));
  await fs.writeFile(path.join(OUT, icao, 'osm.json'), JSON.stringify({ ...out, water: [] }));
}

async function readOsm(file, icao) {
  const d = JSON.parse(await fs.readFile(file, 'utf8'));
  if ((!d.water || !d.water.length) && fss.existsSync(WATER_CACHE(icao))) d.water = JSON.parse(await fs.readFile(WATER_CACHE(icao), 'utf8'));
  return d;
}

// Minimal airport file from OurAirports only (used when OSM is unavailable).
async function bakeStub(ap) {
  const proj = makeProjection(ap.arp[0], ap.arp[1]);
  const oa = await loadOurAirportsRunways(ap.icao);
  const runways = oa.map((r) => {
    const end = (pfx) => {
      const [x, z] = proj.toXZ(parseFloat(r[pfx + '_latitude_deg']), parseFloat(r[pfx + '_longitude_deg']));
      return {
        id: r[pfx + '_ident'].replace(/^0/, ''),
        x: round1(x),
        z: round1(z),
        elevFt: parseFloat(r[pfx + '_elevation_ft']) || ap.elevFt,
        displacedFt: parseFloat(r[pfx + '_displaced_threshold_ft']) || 0,
        hdgTrue: parseFloat(r[pfx + '_heading_degT']) || null,
      };
    };
    const le = end('le');
    const he = end('he');
    return { ref: `${le.id}/${he.id}`, width: round1((parseFloat(r.width_ft) || 150) * FT), lengthFt: parseFloat(r.length_ft) || null, surface: r.surface, lighted: r.lighted === '1', ends: [le, he] };
  });
  const out = {
    icao: ap.icao, iata: ap.iata, name: ap.name, city: ap.city,
    origin: { lat: ap.arp[0], lon: ap.arp[1] }, elevFt: ap.elevFt, tower: null, runways,
    nodes: [], ways: [], holds: [], gates: [], stands: [], aprons: [], aerodrome: [], buildings: [], water: [], windsocks: [], papis: [],
    attribution: ['Runway data: OurAirports (public domain)'],
    stub: true,
  };
  await fs.mkdir(path.join(OUT, ap.icao), { recursive: true });
  await fs.writeFile(path.join(OUT, ap.icao, 'osm.json'), JSON.stringify(out));
  console.log(`  ${ap.icao}: stub with ${runways.length} runways`);
  return out;
}

function reverseFlat(a) {
  const r = [];
  for (let i = a.length - 2; i >= 0; i -= 2) r.push(a[i], a[i + 1]);
  return r;
}

// --------------------------------------------------------------- terrain --

async function bakeTerrain(ap, osmData) {
  const proj = makeProjection(ap.arp[0], ap.arp[1]);
  const dir = path.join(OUT, ap.icao);
  await fs.mkdir(dir, { recursive: true });
  const fieldElev = ap.elevFt * FT;
  const patchesMeta = [];

  // airport surfaces (aerodrome boundary) used to flatten the DEM
  const flatPolys = osmData ? osmData.aerodrome : [];
  const waterPolys = osmData ? osmData.water : [];

  // coarse -> fine so finer imagery can fall back to the coarser patch where tiles are missing
  let coarser = null;
  const sampleCoarser = (x, z, out) => {
    if (!coarser) return false;
    const { half, S, rgb } = coarser;
    const fx = ((x + half) / (2 * half)) * S - 0.5;
    const fy = ((z + half) / (2 * half)) * S - 0.5;
    if (fx < 0 || fy < 0 || fx > S - 2 || fy > S - 2) return false;
    const ix = Math.floor(fx), iy = Math.floor(fy);
    const ax = fx - ix, ay = fy - iy;
    for (let c = 0; c < 3; c++) {
      const i00 = (iy * S + ix) * 3 + c;
      const a = rgb[i00] * (1 - ax) + rgb[i00 + 3] * ax;
      const b = rgb[i00 + S * 3] * (1 - ax) + rgb[i00 + S * 3 + 3] * ax;
      out[c] = a * (1 - ay) + b * ay;
    }
    return true;
  };
  for (const P of [...PATCHES].reverse()) {
    console.log(` patch ${P.name} (±${P.half / 1000} km)`);
    // lat/lon bounds of the square patch
    let latMin = 90, latMax = -90, lonMin = 180, lonMax = -180;
    for (const [x, z] of [[-P.half, -P.half], [P.half, -P.half], [-P.half, P.half], [P.half, P.half], [0, -P.half], [0, P.half], [-P.half, 0], [P.half, 0]]) {
      const [la, lo] = proj.toLatLon(x, z);
      latMin = Math.min(latMin, la); latMax = Math.max(latMax, la);
      lonMin = Math.min(lonMin, lo); lonMax = Math.max(lonMax, lo);
    }
    const pad = 0.002;
    const dem = await buildDemMosaic(P.demZoom, latMin - pad, latMax + pad, lonMin - pad, lonMax + pad);

    // --- heights
    const G = P.grid;
    const step = (2 * P.half) / (G - 1);
    const heights = new Float32Array(G * G);
    for (let j = 0; j < G; j++) {
      for (let i = 0; i < G; i++) {
        const x = -P.half + i * step;
        const z = -P.half + j * step;
        const [la, lo] = proj.toLatLon(x, z);
        heights[j * G + i] = terrariumHeight(dem, la, lo);
      }
    }

    // --- water mask (DEM sea level + OSM water polygons)
    const WS = P.waterSize;
    const wmask = new Uint8Array(WS * WS);
    const wstep = (2 * P.half) / WS;
    for (let r = 0; r < WS; r++) {
      for (let c = 0; c < WS; c++) {
        const x = -P.half + (c + 0.5) * wstep;
        const z = -P.half + (r + 0.5) * wstep;
        const [la, lo] = proj.toLatLon(x, z);
        const h = terrariumHeight(dem, la, lo);
        if (h <= 0.0) wmask[r * WS + c] = 255;
      }
    }
    if (waterPolys.length) rasterize(wmask, WS, P.half, waterPolys, 255);
    // airport surfaces are never water
    if (flatPolys.length) {
      const dryMask = new Uint8Array(WS * WS);
      rasterize(dryMask, WS, P.half, flatPolys, 1);
      // only clear water inside the aerodrome where DEM is above sea level
      for (let r = 0; r < WS; r++) for (let c = 0; c < WS; c++) {
        const k = r * WS + c;
        if (!dryMask[k]) continue;
        const x = -P.half + (c + 0.5) * wstep, z = -P.half + (r + 0.5) * wstep;
        const [la, lo] = proj.toLatLon(x, z);
        if (terrariumHeight(dem, la, lo) > 0.3) wmask[k] = 0;
      }
    }

    // --- flatten the airfield to field elevation (smooth blend at the boundary)
    if (flatPolys.length && P.half <= 20000) {
      const inMask = new Uint8Array(G * G);
      // rasterize at grid resolution: cell centres = vertices
      for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) {
        const x = -P.half + i * step, z = -P.half + j * step;
        for (const poly of flatPolys) {
          if (pointInRing(x, z, poly.o)) { inMask[j * G + i] = 1; break; }
        }
      }
      // distance-ish blend: 3 dilation passes
      const weight = new Float32Array(G * G);
      for (let k = 0; k < G * G; k++) weight[k] = inMask[k] ? 1 : 0;
      for (let pass = 0; pass < Math.max(2, Math.round(250 / step)); pass++) {
        const w2 = weight.slice();
        for (let j = 1; j < G - 1; j++) for (let i = 1; i < G - 1; i++) {
          const k = j * G + i;
          const m = Math.max(weight[k - 1], weight[k + 1], weight[k - G], weight[k + G]);
          w2[k] = Math.max(weight[k], m * 0.8);
        }
        weight.set(w2);
      }
      for (let k = 0; k < G * G; k++) {
        if (weight[k] <= 0) continue;
        if (heights[k] <= 0.3 && !inMask[k]) continue; // leave water alone
        heights[k] = heights[k] * (1 - weight[k]) + fieldElev * weight[k];
      }
    }

    // clamp sea floor to sea level (water rendered at 0 m)
    let hMin = Infinity, hMax = -Infinity;
    for (let k = 0; k < G * G; k++) {
      if (heights[k] < 0) heights[k] = 0;
      hMin = Math.min(hMin, heights[k]);
      hMax = Math.max(hMax, heights[k]);
    }
    const q = new Uint16Array(G * G);
    const range = Math.max(1e-3, hMax - hMin);
    for (let k = 0; k < G * G; k++) q[k] = Math.round(((heights[k] - hMin) / range) * 65535);
    // base64 in JSON: served everywhere a static site or artifact host serves JSON
    await fs.writeFile(path.join(dir, `height_${P.name}.json`), JSON.stringify({ size: G, b64: Buffer.from(q.buffer).toString('base64') }));

    await sharp(Buffer.from(wmask), { raw: { width: WS, height: WS, channels: 1 } })
      .blur(0.6)
      .png({ compressionLevel: 9 })
      .toFile(path.join(dir, `water_${P.name}.png`));

    // --- imagery
    const img = await buildMosaic(USGS_IMG, P.imgZoom, latMin - pad, latMax + pad, lonMin - pad, lonMax + pad, 'imagery');
    const S = P.imgSize;
    const rgb = Buffer.alloc(S * S * 3);
    const tmp = [0, 0, 0];
    const istep = (2 * P.half) / S;
    let missing = 0;
    for (let r = 0; r < S; r++) {
      for (let c = 0; c < S; c++) {
        const x = -P.half + (c + 0.5) * istep;
        const z = -P.half + (r + 0.5) * istep;
        const [la, lo] = proj.toLatLon(x, z);
        const k = (r * S + c) * 3;
        let ok = img.sample(la, lo, tmp);
        // "no data" areas in the service come back pure black or pure white
        if (ok && ((tmp[0] < 4 && tmp[1] < 4 && tmp[2] < 4) || (tmp[0] > 252 && tmp[1] > 252 && tmp[2] > 252))) ok = false;
        if (!ok) {
          missing++;
          if (!sampleCoarser(x, z, tmp)) { tmp[0] = 28; tmp[1] = 52; tmp[2] = 70; } // open water fallback
        }
        rgb[k] = tmp[0]; rgb[k + 1] = tmp[1]; rgb[k + 2] = tmp[2];
      }
    }
    await sharp(rgb, { raw: { width: S, height: S, channels: 3 } })
      .jpeg({ quality: P.name === 'inner' ? 80 : 82, mozjpeg: true, chromaSubsampling: '4:2:0' })
      .toFile(path.join(dir, `ortho_${P.name}.jpg`));
    console.log(`  heights ${hMin.toFixed(1)}..${hMax.toFixed(1)} m, imagery missing ${(100 * missing / (S * S)).toFixed(1)}%`);
    patchesMeta.push({ name: P.name, half: P.half, grid: G, hMin: +hMin.toFixed(3), hMax: +hMax.toFixed(3), img: S, water: WS });
    coarser = { half: P.half, S, rgb };
  }
  return patchesMeta.sort((a, b) => a.half - b.half);
}

// ------------------------------------------------------------------ main --

async function main() {
  const args = process.argv.slice(2);
  const mode = ['osm', 'terrain', 'all', 'stub', 'overture'].includes(args[0]) ? args.shift() : 'all';
  const list = args.length ? args : Object.keys(AIRPORTS);
  for (const icao of list) {
    const ap = AIRPORTS[icao];
    if (!ap) throw new Error(`unknown airport ${icao}`);
    console.log(`== ${icao} (${mode})`);
    const dir = path.join(OUT, icao);
    await fs.mkdir(dir, { recursive: true });
    let osmData = null;
    const osmFile = path.join(dir, 'osm.json');
    if (mode === 'stub') {
      await bakeStub(ap);
      continue;
    }
    if (mode === 'overture' || mode === 'all') {
      try {
        osmData = await bakeOverture(ap);
      } catch (e) {
        console.warn(`  Overture bake failed: ${e.message}`);
      }
    }
    if (mode === 'osm') {
      try {
        osmData = await bakeOsm(ap);
      } catch (e) {
        console.warn(`  OSM bake failed: ${e.message}`);
      }
    }
    if (mode === 'overture') continue;
    if (!osmData && fss.existsSync(osmFile)) osmData = await readOsm(osmFile, icao);
    let terrain = null;
    const terrFile = path.join(dir, 'terrain.json');
    if (mode === 'terrain' || mode === 'all') {
      terrain = await bakeTerrain(ap, osmData);
      await fs.writeFile(terrFile, JSON.stringify({ patches: terrain }));
    } else if (fss.existsSync(terrFile)) {
      terrain = JSON.parse(await fs.readFile(terrFile, 'utf8')).patches;
    }
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
