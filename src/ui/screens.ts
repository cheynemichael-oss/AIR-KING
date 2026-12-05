// The AIR KING's terminal: three live displays drawn on canvases and mapped
// onto the console screens in the cab.
//   radar   - tower display workstation (STARS TDW): north-up, range rings,
//             final approach courses, data blocks
//   strips  - electronic flight strips: departures and arrivals
//   info    - surface movement map (ASDE-X), turned to match the view out of
//             the window, with the ATIS and runway configuration
// Taps on a screen come back as UV coordinates and are resolved here.

import * as THREE from 'three';
import type { ArrivalSlot, Flight, Sim } from '../sim/sim';
import type { World } from '../render/world';
import type { TerrainPatchData } from '../data/types';
import { FT, KT, NM } from '../core/math';
import { awaiting, clockText, statusOf, typeWake, zuluText, POS_COLOR } from './format';

export type ScreenHit = { kind: 'flight'; flight: Flight } | { kind: 'action'; action: string };

interface HitArea {
  x: number;
  y: number;
  w: number;
  h: number;
  hit: ScreenHit;
  /** point target: distance tolerance instead of a box */
  r?: number;
}

const MONO = '"DejaVu Sans Mono", ui-monospace, Menlo, Consolas, monospace';
const SANS = 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';

abstract class Display {
  readonly canvas: HTMLCanvasElement;
  protected g: CanvasRenderingContext2D;
  readonly texture: THREE.CanvasTexture;
  protected hits: HitArea[] = [];

  constructor(readonly W: number, readonly H: number, anisotropy: number) {
    this.canvas = document.createElement('canvas');
    this.canvas.width = W;
    this.canvas.height = H;
    this.g = this.canvas.getContext('2d')!;
    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.anisotropy = anisotropy;
  }

  /** Resolve a tap at texture coordinates (u, v), v up. */
  hitAt(u: number, v: number): ScreenHit | null {
    const x = u * this.W;
    const y = (1 - v) * this.H;
    let best: HitArea | null = null;
    let bestD = Infinity;
    for (const h of this.hits) {
      if (h.r !== undefined) {
        const d = Math.hypot(x - h.x, y - h.y);
        if (d < h.r && d < bestD) {
          best = h;
          bestD = d;
        }
      } else if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) {
        // boxes (buttons, strips) win over point targets
        return h.hit;
      }
    }
    return best?.hit ?? null;
  }

  protected text(s: string, x: number, y: number, color: string, font: string, align: CanvasTextAlign = 'left') {
    const g = this.g;
    g.font = font;
    g.fillStyle = color;
    g.textAlign = align;
    g.fillText(s, x, y);
  }

  protected button(label: string, x: number, y: number, w: number, h: number, action: string, on = false) {
    const g = this.g;
    g.fillStyle = on ? '#2a4a63' : '#17222d';
    g.strokeStyle = on ? '#7fc8ff' : '#3a4b5b';
    g.lineWidth = 2;
    g.beginPath();
    g.roundRect(x, y, w, h, 6);
    g.fill();
    g.stroke();
    this.text(label, x + w / 2, y + h / 2 + 7, on ? '#e9f6ff' : '#b8c7d6', `600 20px ${SANS}`, 'center');
    this.hits.push({ x, y, w, h, hit: { kind: 'action', action } });
  }
}

/** History of positions as the scope samples them (radar update rate). */
class Tracks {
  private last = -1e9;
  readonly pos = new Map<number, { x: number; z: number; alt: number; gs: number; hdg: number; trail: { x: number; z: number }[] }>();
  constructor(private period: number, private trailLen: number) {}
  sample(t: number, flights: readonly Flight[], keep: (f: Flight) => boolean) {
    if (t - this.last < this.period) return;
    this.last = t;
    const seen = new Set<number>();
    for (const f of flights) {
      if (!keep(f)) continue;
      seen.add(f.id);
      const p = this.pos.get(f.id);
      if (p) {
        p.trail.unshift({ x: p.x, z: p.z });
        if (p.trail.length > this.trailLen) p.trail.length = this.trailLen;
        p.x = f.x;
        p.z = f.z;
        p.alt = f.alt;
        p.gs = f.gs;
        p.hdg = f.hdg;
      } else this.pos.set(f.id, { x: f.x, z: f.z, alt: f.alt, gs: f.gs, hdg: f.hdg, trail: [] });
    }
    for (const id of [...this.pos.keys()]) if (!seen.has(id)) this.pos.delete(id);
  }
}

// ============================================================================ radar

export class RadarScope extends Display {
  rangeNm = 15;
  private tracks = new Tracks(1.0, 6);
  private ox: number;
  private oz: number;
  private water: { img: HTMLCanvasElement; half: number }[] = [];

  constructor(private world: World, private sim: Sim, anisotropy: number) {
    super(1024, 776, anisotropy);
    const rs = sim.model.runways;
    this.ox = rs.reduce((s, r) => s + r.cx, 0) / Math.max(1, rs.length);
    this.oz = rs.reduce((s, r) => s + r.cz, 0) / Math.max(1, rs.length);
    // coastlines from the baked water masks (mid range first, then detail)
    for (const name of ['mid', 'near']) {
      const p = world.bundle.patches.find((q) => q.name === name);
      if (p?.waterMask) {
        const img = tintMask(p, [10, 26, 40]);
        if (img) this.water.push({ img, half: p.half });
      }
    }
    if (this.world.cfg.difficulty === 'hard') this.rangeNm = 20;
  }

  private sx(x: number) {
    return this.W / 2 + (x - this.ox) * this.k;
  }
  private sy(z: number) {
    return this.H / 2 + 14 + (z - this.oz) * this.k;
  }
  private get k() {
    return (this.H / 2 - 24) / (this.rangeNm * NM);
  }

  draw(t: number, selected: Flight | null) {
    const g = this.g;
    const { W, H } = this;
    const sim = this.sim;
    const cfg = this.world.cfg;
    const k = this.k;
    this.hits = [];
    this.tracks.sample(sim.time, sim.flights, (f) => radarVisible(f));

    g.fillStyle = '#020403';
    g.fillRect(0, 0, W, H);
    // geography
    g.globalAlpha = 0.9;
    for (const w of this.water) {
      const s = 2 * w.half * k;
      g.drawImage(w.img, this.sx(-w.half), this.sy(-w.half), s, s);
    }
    g.globalAlpha = 1;
    // range rings every 5 NM and a compass rose on the outer ring
    const cx = this.sx(this.ox), cy = this.sy(this.oz);
    g.strokeStyle = 'rgba(70,95,80,0.55)';
    g.lineWidth = 1;
    for (let r = 5; r <= this.rangeNm + 5; r += 5) {
      g.beginPath();
      g.arc(cx, cy, r * NM * k, 0, Math.PI * 2);
      g.stroke();
    }
    const Rr = this.rangeNm * NM * k;
    g.strokeStyle = 'rgba(110,140,120,0.6)';
    for (let d = 0; d < 360; d += 10) {
      const a = (d * Math.PI) / 180;
      const l = d % 30 === 0 ? 14 : 7;
      g.beginPath();
      g.moveTo(cx + Math.sin(a) * Rr, cy - Math.cos(a) * Rr);
      g.lineTo(cx + Math.sin(a) * (Rr - l), cy - Math.cos(a) * (Rr - l));
      g.stroke();
      if (d % 30 === 0) this.text(String(d).padStart(3, '0'), cx + Math.sin(a) * (Rr - 30), cy - Math.cos(a) * (Rr - 30) + 6, 'rgba(120,150,130,0.75)', `15px ${MONO}`, 'center');
    }

    // final approach courses: dashed, a tick every mile, longer at 5 and 10
    for (const e of sim.arrEnds) {
      const ux = -e.ux, uz = -e.uz; // outward from the threshold
      g.strokeStyle = 'rgba(150,170,160,0.55)';
      g.setLineDash([10, 8]);
      g.beginPath();
      g.moveTo(this.sx(e.thrX), this.sy(e.thrZ));
      g.lineTo(this.sx(e.thrX + ux * 12 * NM), this.sy(e.thrZ + uz * 12 * NM));
      g.stroke();
      g.setLineDash([]);
      for (let m = 1; m <= 12; m++) {
        const px = e.thrX + ux * m * NM, pz = e.thrZ + uz * m * NM;
        const l = m % 5 === 0 ? 9 : 4;
        g.beginPath();
        g.moveTo(this.sx(px - uz * l / k), this.sy(pz + ux * l / k));
        g.lineTo(this.sx(px + uz * l / k), this.sy(pz - ux * l / k));
        g.stroke();
      }
    }
    // runways
    g.strokeStyle = '#c9d2da';
    g.lineCap = 'butt';
    for (const r of sim.model.runways) {
      g.lineWidth = Math.max(3, r.width * k);
      g.beginPath();
      g.moveTo(this.sx(r.a.x), this.sy(r.a.z));
      g.lineTo(this.sx(r.b.x), this.sy(r.b.z));
      g.stroke();
    }
    // arrival gates
    for (const gt of cfg.gates) {
      const b = (gt.bearing * Math.PI) / 180;
      const d = Math.min(gt.distNm, this.rangeNm - 1) * NM;
      const x = this.ox + Math.sin(b) * d, z = this.oz - Math.cos(b) * d;
      const X = this.sx(x), Y = this.sy(z);
      g.strokeStyle = 'rgba(160,180,200,0.7)';
      g.lineWidth = 1.5;
      g.beginPath();
      g.moveTo(X, Y - 7);
      g.lineTo(X + 6, Y + 5);
      g.lineTo(X - 6, Y + 5);
      g.closePath();
      g.stroke();
      this.text(gt.name, X + 9, Y + 5, 'rgba(160,180,200,0.75)', `14px ${MONO}`);
    }

    // targets
    const blink = Math.floor(t * 2.5) % 2 === 0;
    const alternate = Math.floor(t / 2) % 2 === 0;
    for (const f of sim.flights) {
      const p = this.tracks.pos.get(f.id);
      if (!p) continue;
      const X = this.sx(p.x), Y = this.sy(p.z);
      if (X < -40 || X > W + 40 || Y < -40 || Y > H + 40) continue;
      const sel = f === selected;
      const wants = awaiting(sim, f);
      let col = f.isDep ? '#7fe3ff' : '#e8f2e8';
      if (!sim.isPlayer('TWR') || f.freq !== 'TWR') col = f.isDep ? '#5fb7d4' : '#6fdc8c';
      if (f.vip) col = '#ffd700';
      if (f.emergency) col = blink ? '#ff5a5f' : '#ff9a9a';
      if (wants && blink) col = '#ffb020';
      if (sel) col = '#ffd36b';
      // history
      p.trail.forEach((q, i) => {
        g.fillStyle = `rgba(70,130,210,${0.75 - i * 0.11})`;
        g.beginPath();
        g.arc(this.sx(q.x), this.sy(q.z), 2.6, 0, Math.PI * 2);
        g.fill();
      });
      // position symbol
      g.fillStyle = col;
      g.beginPath();
      g.arc(X, Y, sel ? 6 : 4.5, 0, Math.PI * 2);
      g.fill();
      if (sel) {
        g.strokeStyle = col;
        g.lineWidth = 2;
        g.beginPath();
        g.arc(X, Y, 13, 0, Math.PI * 2);
        g.stroke();
      }
      // leader + data block
      const flip = X > W - 190;
      const lx = X + (flip ? -26 : 26), ly = Y - 26;
      g.strokeStyle = col;
      g.lineWidth = 1.5;
      g.beginPath();
      g.moveTo(X + (flip ? -5 : 5), Y - 5);
      g.lineTo(lx, ly);
      g.stroke();
      const altH = Math.max(0, Math.round((p.alt / FT + this.world.bundle.osm.elevFt) / 100));
      const spd = Math.round(p.gs / KT / 10);
      const l1 = f.cs + (f.type.wake === 'HEAVY' || f.type.wake === 'SUPER' ? ' H' : '');
      const l2 = alternate ? `${String(altH).padStart(3, '0')} ${String(spd).padStart(2, '0')}` : `${f.type.icao} ${f.rwyEnd?.id ?? ''}`;
      const al: CanvasTextAlign = flip ? 'right' : 'left';
      const tx = lx + (flip ? -4 : 4);
      this.text(l1, tx, ly - 4, col, `bold 19px ${MONO}`, al);
      this.text(l2, tx, ly + 17, col, `19px ${MONO}`, al);
      this.hits.push({ x: X, y: Y, w: 0, h: 0, r: 34, hit: { kind: 'flight', flight: f } });
      this.hits.push({ x: flip ? tx - 120 : tx, y: ly - 22, w: 120, h: 44, hit: { kind: 'flight', flight: f } });
    }

    // header
    const osm = this.world.bundle.osm;
    this.text(`${zuluText(this.world.clockMs)}  ${(cfg.altimeter).toFixed(2)}`, 18, 32, '#d9e3ea', `bold 22px ${MONO}`);
    this.text(`ATIS ${this.sim.atis}   ${String(cfg.wind.dir).padStart(3, '0')}/${String(cfg.wind.kt).padStart(2, '0')}${cfg.wind.gust ? 'G' + cfg.wind.gust : ''}`, 18, 60, '#9fb2c2', `20px ${MONO}`);
    const birds = this.sim.wildlife.atisNote();
    this.text(`${this.sim.weather.metar()}${birds ? `  ${birds}` : ''}`, 18, 86, birds ? '#ffb020' : '#8aa0b3', `18px ${MONO}`);
    this.text(`${osm.icao} TDW`, 18, H - 18, '#5d7184', `18px ${MONO}`);
    this.text(`RNG ${this.rangeNm}`, W - 168, 34, '#d9e3ea', `bold 22px ${MONO}`, 'right');
    this.button('−', W - 150, 10, 60, 40, 'rng-');
    this.button('+', W - 80, 10, 60, 40, 'rng+');
    this.texture.needsUpdate = true;
  }

  act(action: string) {
    const steps = [5, 10, 15, 20, 30, 40];
    const i = steps.indexOf(this.rangeNm);
    if (action === 'rng-') this.rangeNm = steps[Math.max(0, i - 1)];
    if (action === 'rng+') this.rangeNm = steps[Math.min(steps.length - 1, i + 1)];
  }
}

function radarVisible(f: Flight) {
  if (f.stage === 'gone' || f.stage === 'static') return false;
  if (!f.onGround) return true;
  return f.stage === 'takeoff' && f.gs > 40 * KT;
}

/** Water mask -> a faint water fill with a brighter coastline, like a video map. */
function tintMask(p: TerrainPatchData, rgb: [number, number, number]): HTMLCanvasElement | null {
  const m = p.waterMask;
  if (!m) return null;
  const S = 1024;
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d')!;
  g.drawImage(m as CanvasImageSource, 0, 0, S, S);
  const d = g.getImageData(0, 0, S, S);
  const src = new Uint8Array(S * S);
  for (let i = 0; i < S * S; i++) src[i] = d.data[i * 4] > 127 ? 1 : 0;
  // a video map shows coastlines and big lakes, not every retention pond:
  // drop water bodies smaller than ~0.4 km²
  const px = (2 * p.half) / S;
  const minPx = Math.max(24, Math.round(400_000 / (px * px)));
  const seen = new Uint8Array(S * S);
  const stack = new Int32Array(S * S);
  const comp: number[] = [];
  for (let i0 = 0; i0 < S * S; i0++) {
    if (!src[i0] || seen[i0]) continue;
    let top = 0;
    comp.length = 0;
    stack[top++] = i0;
    seen[i0] = 1;
    while (top) {
      const i = stack[--top];
      comp.push(i);
      const x = i % S;
      if (x > 0 && src[i - 1] && !seen[i - 1]) (seen[i - 1] = 1), (stack[top++] = i - 1);
      if (x < S - 1 && src[i + 1] && !seen[i + 1]) (seen[i + 1] = 1), (stack[top++] = i + 1);
      if (i >= S && src[i - S] && !seen[i - S]) (seen[i - S] = 1), (stack[top++] = i - S);
      if (i < S * S - S && src[i + S] && !seen[i + S]) (seen[i + S] = 1), (stack[top++] = i + S);
    }
    if (comp.length < minPx) for (const i of comp) src[i] = 0;
  }
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const i = y * S + x;
      const w = src[i];
      const edge = (x > 0 && src[i - 1] !== w) || (x < S - 1 && src[i + 1] !== w) || (y > 0 && src[i - S] !== w) || (y < S - 1 && src[i + S] !== w);
      const o = i * 4;
      if (edge) {
        d.data[o] = 70;
        d.data[o + 1] = 110;
        d.data[o + 2] = 140;
        d.data[o + 3] = 200;
      } else {
        d.data[o] = rgb[0];
        d.data[o + 1] = rgb[1];
        d.data[o + 2] = rgb[2];
        d.data[o + 3] = w ? 120 : 0;
      }
    }
  }
  g.putImageData(d, 0, 0);
  return c;
}

// ============================================================================ strips

const DEP_ORDER: Record<string, number> = {
  climb: 0, takeoff: 1, luaw: 2, lineup: 3, reqDeparture: 4, holdCross: 5, taxiOut: 6, reqTaxi: 7, startup: 8, pushing: 9, reqPush: 10, cleared: 11, reqClearance: 12, parked: 13,
};
const ARR_ORDER: Record<string, number> = {
  goAround: 0, final: 1, inbound: 2, rollout: 3, vacated: 4, crossing: 5, reqTaxiIn: 6, taxiIn: 7, arrived: 8,
};

export class StripBay extends Display {
  constructor(private sim: Sim, anisotropy: number) {
    super(1024, 720, anisotropy);
  }

  /** Departures and arrivals in bay order. */
  lists() {
    const sim = this.sim;
    const deps = sim.flights.filter((f) => f.isDep && f.stage in DEP_ORDER && !(f.stage === 'climb' && f.handedOff) && !(f.stage === 'parked' && f.tReady - sim.time > 900));
    const arrs = sim.flights.filter((f) => !f.isDep && f.stage in ARR_ORDER && !(f.stage === 'arrived' && sim.time - f.tStage > 30));
    const key = (f: Flight, order: Record<string, number>) => (awaiting(sim, f) ? -100 + (f.req?.t0 ?? 0) / 1e6 : order[f.stage]);
    deps.sort((a, b) => key(a, DEP_ORDER) - key(b, DEP_ORDER) || a.tReady - b.tReady);
    arrs.sort((a, b) => key(a, ARR_ORDER) - key(b, ARR_ORDER) || a.distThr - b.distThr);
    return { deps, arrs };
  }

  draw(t: number, selected: Flight | null) {
    const g = this.g;
    const { W, H } = this;
    this.hits = [];
    g.fillStyle = '#1b2026';
    g.fillRect(0, 0, W, H);
    const { deps, arrs } = this.lists();
    const soon = this.sim.upcoming();
    const colW = (W - 36) / 2;
    const top = 58;
    const sh = 60;
    const gap = 6;
    const blink = Math.floor(t * 2.5) % 2 === 0;
    const col = (title: string, list: Flight[], x: number, dep: boolean, pending: ArrivalSlot[] = []) => {
      g.fillStyle = '#262d35';
      g.fillRect(x, 8, colW, 42);
      this.text(`${title}`, x + 12, 37, '#dfe7ee', `bold 22px ${SANS}`);
      this.text(String(list.length + pending.length), x + colW - 12, 37, '#8fa3b8', `bold 22px ${SANS}`, 'right');
      const max = Math.floor((H - top - 8) / (sh + gap));
      list.slice(0, max).forEach((f, i) => {
        const y = top + i * (sh + gap);
        this.strip(f, x, y, colW, sh, dep, f === selected, blink);
      });
      // inbound strips posted ahead of time, still with approach control
      pending.slice(0, Math.max(0, max - list.length)).forEach((sl, i) => this.pendingStrip(sl, x, top + (list.length + i) * (sh + gap), colW, sh));
      const total = list.length + pending.length;
      if (total > max) this.text(`+${total - max} more`, x + colW / 2, H - 6, '#8fa3b8', `16px ${SANS}`, 'center');
    };
    col('DEPARTURES', deps, 12, true);
    col('ARRIVALS', arrs, 24 + colW, false, soon);
    this.texture.needsUpdate = true;
  }

  /** An arrival approach has told us about: pale, with its estimate over the threshold. */
  private pendingStrip(sl: ArrivalSlot, x: number, y: number, w: number, h: number) {
    const g = this.g;
    g.fillStyle = '#b9ad8a';
    g.beginPath();
    g.roundRect(x, y, w, h, 4);
    g.fill();
    g.fillStyle = POS_COLOR.APP ?? '#5d6b79';
    g.fillRect(x, y, 9, h);
    const ink = '#2a2f35';
    this.text(sl.callsign?.cs ?? '', x + 18, y + 26, ink, `bold 23px ${MONO}`);
    this.text(typeWake(sl), x + 18, y + 50, '#4a525b', `17px ${MONO}`);
    this.text(`${sl.end.id}  ${sl.origin ?? ''}`, x + 168, y + 26, ink, `bold 18px ${MONO}`);
    const mins = Math.max(0, Math.round((sl.tThr - this.sim.time) / 60));
    const bw = 150;
    const bx = x + w - bw - 8;
    g.fillStyle = 'rgba(17,22,27,0.1)';
    g.beginPath();
    g.roundRect(bx, y + 8, bw, h - 16, 4);
    g.fill();
    this.text(`ETA ${mins} MIN`, bx + bw / 2, y + 30, ink, `bold 16px ${SANS}`, 'center');
    this.text('APP', bx + bw / 2, y + 48, '#4a525b', `14px ${MONO}`, 'center');
  }

  private strip(f: Flight, x: number, y: number, w: number, h: number, dep: boolean, sel: boolean, blink: boolean) {
    const g = this.g;
    const sim = this.sim;
    const wants = awaiting(sim, f);
    const active = !(f.stage === 'parked' || (f.stage === 'cleared' && !wants));
    g.fillStyle = dep ? (active ? '#d3e3f7' : '#a9b8c9') : active ? '#f6e7bd' : '#cdbf97';
    g.beginPath();
    g.roundRect(x, y, w, h, 4);
    g.fill();
    // frequency owner bar
    g.fillStyle = POS_COLOR[f.freq] ?? '#5d6b79';
    g.fillRect(x, y, 9, h);
    const ink = '#11161b';
    this.text(f.cs, x + 18, y + 26, ink, `bold 23px ${MONO}`);
    this.text(typeWake(f), x + 18, y + 50, '#39434d', `17px ${MONO}`);
    if (f.vip || f.emergency) {
      // a flag after the type: the VIP, or an aircraft in trouble
      const label = f.vip ? 'VIP' : 'EMERG';
      g.font = `17px ${MONO}`;
      const bx0 = x + 18 + g.measureText(typeWake(f)).width + 8;
      g.font = `bold 13px ${SANS}`;
      const bw0 = g.measureText(label).width + 12;
      g.fillStyle = f.vip ? '#b8860b' : '#d23b3b';
      g.beginPath();
      g.roundRect(bx0, y + 36, bw0, 19, 4);
      g.fill();
      this.text(label, bx0 + bw0 / 2, y + 50, '#fff', `bold 13px ${SANS}`, 'center');
    }
    const rwy = f.rwyEnd?.id ?? '';
    const stand = f.stand ? (f.stand.kind === 'gate' ? f.stand.ref : 'RAMP') : '';
    if (dep) {
      this.text(`${rwy}  ${f.sid ? shortSid(f.sid.name) : ''}`, x + 168, y + 26, ink, `bold 18px ${MONO}`);
      this.text(`${f.other}  ${stand}  ${f.squawk}`, x + 168, y + 50, '#39434d', `16px ${MONO}`);
    } else {
      this.text(`${rwy}  ${f.other}`, x + 168, y + 26, ink, `bold 18px ${MONO}`);
      this.text(`${stand}  ${f.squawk}`, x + 168, y + 50, '#39434d', `16px ${MONO}`);
    }
    // status box
    const st = wants ? f.req!.label.toUpperCase() : statusOf(f);
    const bw = 150;
    const bx = x + w - bw - 8;
    g.fillStyle = wants ? (blink ? '#ffb020' : '#ffd27a') : f.stage === 'goAround' ? '#ff5a5f' : 'rgba(17,22,27,0.1)';
    g.beginPath();
    g.roundRect(bx, y + 8, bw, h - 16, 4);
    g.fill();
    this.text(fit(st, 13), bx + bw / 2, y + 30, ink, `bold 16px ${SANS}`, 'center');
    if (wants) {
      const wait = Math.max(0, sim.time - f.req!.t0);
      this.text(`${Math.floor(wait / 60)}:${String(Math.floor(wait % 60)).padStart(2, '0')}`, bx + bw / 2, y + 48, '#2b2f33', `14px ${MONO}`, 'center');
    } else this.text(f.freq === 'OFF' ? '' : f.freq, bx + bw / 2, y + 48, '#3d4852', `14px ${MONO}`, 'center');
    if (sel) {
      g.strokeStyle = '#f2b134';
      g.lineWidth = 5;
      g.beginPath();
      g.roundRect(x + 1, y + 1, w - 2, h - 2, 4);
      g.stroke();
    }
    this.hits.push({ x, y, w, h, hit: { kind: 'flight', flight: f } });
  }
}

function shortSid(name: string) {
  if (name === 'radar vectors') return 'RV';
  return name.replace(/\s+(one|two|three|four|five|six|seven|eight|nine)$/i, (m) => ' ' + ({ one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9 } as Record<string, number>)[m.trim().toLowerCase()]).toUpperCase().slice(0, 10);
}

function fit(s: string, n: number) {
  return s.length > n ? s.slice(0, n - 1) + '…' : s;
}

// ============================================================================ surface

export class SurfaceMap extends Display {
  private base: HTMLCanvasElement;
  private tracks = new Tracks(0.5, 0);
  private ca: number;
  private sa: number;
  private s = 1;
  private ox = 0;
  private oy = 0;
  private readonly top = 52;

  constructor(private world: World, private sim: Sim, anisotropy: number) {
    super(1024, 720, anisotropy);
    // turn the map so "up" is the way the AIR KING faces
    const h = world.consoleYaw;
    this.ca = Math.cos(h);
    this.sa = Math.sin(h);
    this.fit();
    this.base = document.createElement('canvas');
    this.base.width = this.W;
    this.base.height = this.H;
    this.drawBase();
  }

  private rx(x: number, z: number) {
    return this.ca * x + this.sa * z;
  }
  private ry(x: number, z: number) {
    return -this.sa * x + this.ca * z;
  }
  px(x: number, z: number): [number, number] {
    return [this.ox + this.rx(x, z) * this.s, this.oy + this.ry(x, z) * this.s];
  }

  private fit() {
    const m = this.sim.model;
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    const add = (x: number, z: number) => {
      const a = this.rx(x, z), b = this.ry(x, z);
      x0 = Math.min(x0, a);
      x1 = Math.max(x1, a);
      y0 = Math.min(y0, b);
      y1 = Math.max(y1, b);
    };
    for (const r of m.runways) {
      add(r.a.x, r.a.z);
      add(r.b.x, r.b.z);
    }
    for (const n of m.nodes) add(n.x, n.z);
    const t = this.world.tower;
    add(t.x, t.z);
    const pad = 26;
    const w = this.W - pad * 2, h = this.H - this.top - pad * 2;
    this.s = Math.min(w / (x1 - x0), h / (y1 - y0));
    this.ox = pad + (w - (x1 - x0) * this.s) / 2 - x0 * this.s;
    this.oy = this.top + pad + (h - (y1 - y0) * this.s) / 2 - y0 * this.s;
  }

  private drawBase() {
    const g = this.base.getContext('2d')!;
    const { W, H } = this;
    const m = this.sim.model;
    g.fillStyle = '#0c1015';
    g.fillRect(0, 0, W, H);
    const poly = (ring: number[]) => {
      g.beginPath();
      for (let i = 0; i < ring.length; i += 2) {
        const [X, Y] = this.px(ring[i], ring[i + 1]);
        if (i === 0) g.moveTo(X, Y);
        else g.lineTo(X, Y);
      }
      g.closePath();
    };
    // aprons
    g.fillStyle = '#1a222b';
    for (const a of this.world.layout.aprons) {
      g.beginPath();
      for (const ring of a.rings) {
        for (let i = 0; i < ring.length; i += 2) {
          const [X, Y] = this.px(ring[i], ring[i + 1]);
          if (i === 0) g.moveTo(X, Y);
          else g.lineTo(X, Y);
        }
        g.closePath();
      }
      g.fill('evenodd');
    }
    // terminals and hangars near the field
    g.fillStyle = '#2c3845';
    for (const b of this.world.bundle.osm.buildings) {
      if (b.k !== 'terminal' && b.k !== 'hangar') continue;
      poly(b.p);
      g.fill();
    }
    // taxiways
    g.lineCap = 'round';
    g.lineJoin = 'round';
    g.strokeStyle = '#283139';
    for (const e of m.edges) {
      if (e.kind === 'runway' || e.kind === 'stopway') continue;
      const a = m.nodes[e.a], b = m.nodes[e.b];
      g.lineWidth = Math.max(2, (e.kind === 'stand' ? 10 : e.kind === 'taxilane' ? 16 : 22) * this.s);
      const [ax, ay] = this.px(a.x, a.z);
      const [bx, by] = this.px(b.x, b.z);
      g.beginPath();
      g.moveTo(ax, ay);
      g.lineTo(bx, by);
      g.stroke();
    }
    // runways
    for (const r of m.runways) {
      const hw = r.width / 2;
      const nx = -r.uz * hw, nz = r.ux * hw;
      poly([r.a.x + nx, r.a.z + nz, r.b.x + nx, r.b.z + nz, r.b.x - nx, r.b.z - nz, r.a.x - nx, r.a.z - nz]);
      g.fillStyle = '#4a545e';
      g.fill();
      g.strokeStyle = '#78848f';
      g.lineWidth = 1.5;
      g.stroke();
      // centreline
      g.strokeStyle = 'rgba(230,235,240,0.5)';
      g.setLineDash([8, 8]);
      g.lineWidth = 1;
      const [ax, ay] = this.px(r.a.x, r.a.z);
      const [bx, by] = this.px(r.b.x, r.b.z);
      g.beginPath();
      g.moveTo(ax, ay);
      g.lineTo(bx, by);
      g.stroke();
      g.setLineDash([]);
    }
    // hold lines
    g.strokeStyle = '#d6b23a';
    g.lineWidth = 2;
    for (const n of m.nodes) {
      if (!n.hold) continue;
      const d = this.holdDir(n.id);
      if (!d) continue;
      const [X, Y] = this.px(n.x, n.z);
      const px = -d[1], py = d[0];
      g.beginPath();
      g.moveTo(X + px * 6, Y + py * 6);
      g.lineTo(X - px * 6, Y - py * 6);
      g.stroke();
    }
    // runway designators just beyond each end
    for (const r of m.runways) {
      for (const e of [r.a, r.b]) {
        const [X, Y] = this.px(e.x - e.ux * 60, e.z - e.uz * 60);
        g.font = `bold 20px ${MONO}`;
        g.fillStyle = '#e6edf3';
        g.textAlign = 'center';
        g.fillText(e.id, X, Y + 7);
      }
    }
    // the tower
    const [tx, ty] = this.px(this.world.tower.x, this.world.tower.z);
    g.fillStyle = '#f2b134';
    g.beginPath();
    g.arc(tx, ty, 6, 0, Math.PI * 2);
    g.fill();
    g.font = `bold 15px ${SANS}`;
    g.fillText('TWR', tx, ty + 24);
  }

  /** Screen-space direction of the taxiway at a hold node (for the hold bar). */
  private holdDir(id: number): [number, number] | null {
    const m = this.sim.model;
    const n = m.nodes[id];
    const e = m.edges[n.edges[0]];
    if (!e) return null;
    const o = m.nodes[e.a === id ? e.b : e.a];
    const [ax, ay] = this.px(n.x, n.z);
    const [bx, by] = this.px(o.x, o.z);
    const L = Math.hypot(bx - ax, by - ay) || 1;
    return [(bx - ax) / L, (by - ay) / L];
  }

  draw(t: number, selected: Flight | null) {
    const g = this.g;
    const { W } = this;
    const sim = this.sim;
    const cfg = this.world.cfg;
    this.hits = [];
    this.tracks.sample(sim.time, sim.flights, (f) => f.stage !== 'gone' && (f.onGround || f.alt < 900 * FT));
    g.drawImage(this.base, 0, 0);
    const blink = Math.floor(t * 2.5) % 2 === 0;

    // runways closed for a sweep: a red cross at each end
    for (const [r] of sim.wildlife.closures) {
      if (!sim.wildlife.closed(r)) continue;
      for (const e of [r.a, r.b]) {
        const [X, Y] = this.px(e.x + e.ux * 120, e.z + e.uz * 120);
        g.strokeStyle = blink ? '#ff4d4d' : '#b83232';
        g.lineWidth = 4;
        g.beginPath();
        g.moveTo(X - 11, Y - 11);
        g.lineTo(X + 11, Y + 11);
        g.moveTo(X + 11, Y - 11);
        g.lineTo(X - 11, Y + 11);
        g.stroke();
      }
      const [cx, cy] = this.px(r.cx, r.cz);
      this.text(`${r.ref} CLOSED`, cx, cy - 10, '#ff6b6b', `bold 16px ${MONO}`, 'center');
    }
    // birds reported on the field, and the operations trucks
    for (const fl of sim.wildlife.hazards()) {
      const [X, Y] = this.px(fl.x, fl.z);
      g.strokeStyle = '#ffb020';
      g.lineWidth = 2;
      g.setLineDash([5, 4]);
      g.beginPath();
      g.arc(X, Y, Math.max(12, fl.r * this.s * 1.4), 0, Math.PI * 2);
      g.stroke();
      g.setLineDash([]);
      this.text('BIRDS', X, Y + 5, '#ffb020', `bold 14px ${MONO}`, 'center');
    }
    for (const v of sim.wildlife.vehicles) {
      const [X, Y] = this.px(v.x, v.z);
      g.fillStyle = blink ? '#ffcc33' : '#d99a00';
      g.fillRect(X - 5, Y - 5, 10, 10);
      this.text(v.kind === 'sweep' ? 'SWEEP' : 'OPS', X + 9, Y - 7, '#ffcc33', `bold 13px ${MONO}`);
    }

    // aircraft holding short: red stop bar across their hold line
    for (const f of sim.flights) {
      if (!f.holdingFor || f.stage === 'static') continue;
      const [X, Y] = this.px(f.nx, f.nz);
      g.strokeStyle = '#ff4d4d';
      g.lineWidth = 3;
      const h = this.scrHdg(f.hdg);
      const c = Math.cos(h), s = Math.sin(h);
      g.beginPath();
      g.moveTo(X + c * 9 + s * 6, Y + s * 9 - c * 6);
      g.lineTo(X - c * 9 + s * 6, Y - s * 9 - c * 6);
      g.stroke();
    }

    for (const f of sim.flights) {
      const p = this.tracks.pos.get(f.id);
      if (!p) continue;
      const [X, Y] = this.px(p.x, p.z);
      if (X < -30 || X > W + 30 || Y < this.top - 10 || Y > this.H + 30) continue;
      const sel = f === selected;
      const wants = awaiting(sim, f);
      const idle = f.stage === 'static' || f.stage === 'parked' || f.stage === 'arrived' || (f.stage === 'cleared' && !wants);
      let col = idle ? '#59636e' : f.isDep ? '#7fe3ff' : '#ffe27a';
      if (f.vip) col = '#ffd700';
      if (f.emergency && !idle) col = blink ? '#ff5a5f' : '#ff9a9a';
      if (wants && blink) col = '#ffb020';
      if (sel) col = '#ffd36b';
      this.plane(X, Y, this.scrHdg(p.hdg), Math.max(idle ? 7 : 11, f.type.length * this.s), Math.max(idle ? 6 : 10, f.type.span * this.s), col);
      if (sel) {
        g.strokeStyle = col;
        g.lineWidth = 2;
        g.beginPath();
        g.arc(X, Y, 16, 0, Math.PI * 2);
        g.stroke();
      }
      if (!idle || sel || wants) {
        // tags sit up and to the right unless that runs off the display
        const left = X > W - 170;
        const up = Y < this.top + 50;
        const tx = X + (left ? -14 : 14), ty = Y + (up ? 26 : -14);
        const al: CanvasTextAlign = left ? 'right' : 'left';
        this.text(f.cs, tx, ty, col, `bold 17px ${MONO}`, al);
        this.text(fit(wants ? f.req!.label.toUpperCase() : statusOf(f), 14), tx, ty + 18, col === '#59636e' ? '#7d8893' : col, `15px ${MONO}`, al);
      }
      this.hits.push({ x: X, y: Y, w: 0, h: 0, r: 30, hit: { kind: 'flight', flight: f } });
    }

    // header: ATIS, wind, altimeter, flow, clocks
    g.fillStyle = '#161d25';
    g.fillRect(0, 0, W, this.top - 6);
    const osm = this.world.bundle.osm;
    const flow = `ARR ${cfg.arrRunways.join(' ')}   DEP ${cfg.depRunways.join(' ')}`;
    this.text(`${osm.icao}  ATIS ${this.sim.atis}   WIND ${String(cfg.wind.dir).padStart(3, '0')}/${String(cfg.wind.kt).padStart(2, '0')}${cfg.wind.gust ? 'G' + cfg.wind.gust : ''}   A${Math.round(cfg.altimeter * 100)}   ${flow}`, 14, 31, '#dfe7ee', `bold 19px ${MONO}`);
    this.text(`${clockText(this.world.clockMs, cfg.utcOffset)}L  ${zuluText(this.world.clockMs)}`, W - 14, 31, '#9fb2c2', `bold 19px ${MONO}`, 'right');
    this.texture.needsUpdate = true;
  }

  /** World heading -> screen angle (radians, 0 = up, clockwise). */
  private scrHdg(h: number) {
    return h - this.world.consoleYaw;
  }

  private plane(X: number, Y: number, h: number, L: number, S: number, col: string) {
    const g = this.g;
    g.save();
    g.translate(X, Y);
    g.rotate(h);
    g.fillStyle = col;
    g.beginPath();
    g.moveTo(0, -L / 2);
    g.lineTo(L * 0.07, -L * 0.1);
    g.lineTo(S / 2, L * 0.06);
    g.lineTo(S / 2, L * 0.14);
    g.lineTo(L * 0.07, L * 0.08);
    g.lineTo(L * 0.05, L * 0.36);
    g.lineTo(S * 0.18, L * 0.47);
    g.lineTo(S * 0.18, L * 0.52);
    g.lineTo(0, L * 0.48);
    g.lineTo(-S * 0.18, L * 0.52);
    g.lineTo(-S * 0.18, L * 0.47);
    g.lineTo(-L * 0.05, L * 0.36);
    g.lineTo(-L * 0.07, L * 0.08);
    g.lineTo(-S / 2, L * 0.14);
    g.lineTo(-S / 2, L * 0.06);
    g.lineTo(-L * 0.07, -L * 0.1);
    g.closePath();
    g.fill();
    g.restore();
  }
}

// ============================================================================ the console

export type ScreenName = 'radar' | 'strips' | 'info';

/** Owns the three displays, keeps them drawn and maps taps back to flights. */
export class ConsoleScreens {
  readonly radar: RadarScope;
  readonly strips: StripBay;
  readonly surface: SurfaceMap;
  private acc = { radar: 0, strips: 0, info: 0 };
  private mats: THREE.MeshBasicMaterial[] = [];

  constructor(private world: World, private sim: Sim) {
    const aniso = world.pipe.maxAnisotropy;
    this.radar = new RadarScope(world, sim, aniso);
    this.strips = new StripBay(sim, aniso);
    this.surface = new SurfaceMap(world, sim, aniso);
    const cab = world.cab;
    const set = (m: THREE.Mesh, tex: THREE.Texture) => {
      const mat = m.material as THREE.MeshBasicMaterial;
      mat.map?.dispose();
      mat.map = tex;
      mat.needsUpdate = true;
      this.mats.push(mat);
    };
    set(cab.screens.radar, this.radar.texture);
    set(cab.screens.strips, this.strips.texture);
    set(cab.screens.info, this.surface.texture);
    // the crew's positions mirror the same feeds
    cab.ambientScreens.forEach((m, i) => set(m, i % 3 === 0 ? this.strips.texture : i % 3 === 1 ? this.radar.texture : this.surface.texture));
    const t = performance.now() / 1000;
    this.radar.draw(t, null);
    this.strips.draw(t, null);
    this.surface.draw(t, null);
  }

  /**
   * Redraw the displays. `hot` while the player is working the console, so the
   * screens stay crisp and live; otherwise a slow refresh is plenty.
   */
  update(dt: number, hot: boolean, night: number, selected: Flight | null) {
    const t = performance.now() / 1000;
    const period = hot ? 0.12 : 0.6;
    for (const k of ['radar', 'strips', 'info'] as const) {
      this.acc[k] += dt;
      if (this.acc[k] < period) continue;
      this.acc[k] = 0;
      if (k === 'radar') this.radar.draw(t, selected);
      else if (k === 'strips') this.strips.draw(t, selected);
      else this.surface.draw(t, selected);
      break; // at most one redraw per frame
    }
    // screens are dimmed at night so the controllers keep their night vision
    const b = 1 - night * 0.35;
    for (const m of this.mats) m.color.setScalar(b);
  }

  /** Force an immediate redraw (after a selection change). */
  refresh(selected: Flight | null) {
    const t = performance.now() / 1000;
    this.radar.draw(t, selected);
    this.strips.draw(t, selected);
    this.surface.draw(t, selected);
  }

  meshes(): THREE.Mesh[] {
    const s = this.world.cab.screens;
    return [s.radar, s.strips, s.info];
  }

  nameOf(mesh: THREE.Object3D): ScreenName | null {
    const s = this.world.cab.screens;
    return mesh === s.radar ? 'radar' : mesh === s.strips ? 'strips' : mesh === s.info ? 'info' : null;
  }

  hit(name: ScreenName, uv: THREE.Vector2): ScreenHit | null {
    const d = name === 'radar' ? this.radar : name === 'strips' ? this.strips : this.surface;
    const h = d.hitAt(uv.x, uv.y);
    if (h?.kind === 'action' && name === 'radar') {
      this.radar.act(h.action);
      this.radar.draw(performance.now() / 1000, this.sim.selected);
    }
    return h;
  }
}
