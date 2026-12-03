import * as THREE from 'three';
import { hash2 } from '../core/math';

// Procedural canvas textures (no external image assets are needed).

export function canvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d')!;
  return [c, g];
}

function toTexture(c: HTMLCanvasElement, srgb = true, repeat = true): THREE.CanvasTexture {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}

/** Pavement texture (asphalt or concrete), tileable, ~ 32 m per tile. */
export function pavementTexture(kind: 'asphalt' | 'concrete', size = 512): THREE.CanvasTexture {
  const [c, g] = canvas(size, size);
  const base = kind === 'asphalt' ? [62, 64, 66] : [150, 148, 142];
  const img = g.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const n1 = hash2(x, y) - 0.5;
      const n2 = valueNoise(x / 37, y / 37) - 0.5;
      const n3 = valueNoise(x / 9, y / 9) - 0.5;
      const v = n1 * 10 + n2 * (kind === 'asphalt' ? 14 : 22) + n3 * 8;
      const k = (y * size + x) * 4;
      img.data[k] = clamp255(base[0] + v);
      img.data[k + 1] = clamp255(base[1] + v);
      img.data[k + 2] = clamp255(base[2] + v * 0.95);
      img.data[k + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  if (kind === 'concrete') {
    // expansion joints every 1/4 tile (~ 7.6 m slabs)
    g.strokeStyle = 'rgba(70,70,70,0.45)';
    g.lineWidth = 1.2;
    for (let i = 0; i <= 4; i++) {
      const p = (i * size) / 4;
      g.beginPath();
      g.moveTo(p, 0);
      g.lineTo(p, size);
      g.moveTo(0, p);
      g.lineTo(size, p);
      g.stroke();
    }
    // oil stains
    for (let i = 0; i < 18; i++) {
      const x = hash2(i, 7) * size;
      const y = hash2(i, 13) * size;
      const r = 6 + hash2(i, 3) * 26;
      const grd = g.createRadialGradient(x, y, 0, x, y, r);
      grd.addColorStop(0, 'rgba(40,38,36,0.22)');
      grd.addColorStop(1, 'rgba(40,38,36,0)');
      g.fillStyle = grd;
      g.fillRect(x - r, y - r, r * 2, r * 2);
    }
  } else {
    // crack sealant lines
    g.strokeStyle = 'rgba(25,25,25,0.35)';
    for (let i = 0; i < 14; i++) {
      g.lineWidth = 0.8 + hash2(i, 1) * 1.2;
      g.beginPath();
      let x = hash2(i, 2) * size;
      let y = hash2(i, 3) * size;
      g.moveTo(x, y);
      for (let k = 0; k < 8; k++) {
        x += (hash2(i, k + 10) - 0.5) * 60;
        y += (hash2(i, k + 30) - 0.5) * 60;
        g.lineTo(x, y);
      }
      g.stroke();
    }
  }
  const t = toTexture(c);
  return t;
}

function clamp255(v: number) {
  return v < 0 ? 0 : v > 255 ? 255 : v;
}

function valueNoise(x: number, y: number) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const fx = x - xi;
  const fy = y - yi;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  const a = hash2(xi, yi);
  const b = hash2(xi + 1, yi);
  const c = hash2(xi, yi + 1);
  const d = hash2(xi + 1, yi + 1);
  return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
}

/** Facade texture with window grid. Returns diffuse + emissive (night windows). */
export function facadeTextures(kind: 'office' | 'glass' | 'residential' | 'industrial' | 'hangar' | 'parking', seed = 1) {
  // One tile holds 8 floors and 2x the usual bays, so the lit-window pattern
  // repeats rarely enough not to read as a checkerboard at a distance.
  const W = 512;
  const H = 512;
  const [c, g] = canvas(W, H);
  const [ce, ge] = canvas(W, H);
  ge.fillStyle = '#000';
  ge.fillRect(0, 0, W, H);
  const floors = 8;
  const cols = kind === 'residential' ? 6 : kind === 'glass' ? 16 : 12;
  const fh = H / floors;
  const cw = W / cols;
  const palettes: Record<string, [string, string]> = {
    office: ['#b9b4aa', '#2b3640'],
    glass: ['#5c7286', '#22313d'],
    residential: ['#d8cbb5', '#3a3833'],
    industrial: ['#a7a59d', '#444'],
    hangar: ['#c9ccce', '#555'],
    parking: ['#a9a69e', '#1b1b1b'],
  };
  const [wall, win] = palettes[kind];
  g.fillStyle = wall;
  g.fillRect(0, 0, W, H);
  if (kind === 'hangar' || kind === 'industrial') {
    // corrugated cladding
    for (let x = 0; x < W; x += 4) {
      g.fillStyle = `rgba(0,0,0,${0.05 + (x % 8 === 0 ? 0.06 : 0)})`;
      g.fillRect(x, 0, 2, H);
    }
    if (kind === 'industrial') {
      for (let f = 0; f < floors; f += 4) {
        for (let i = 0; i < cols; i++) {
          g.fillStyle = win;
          g.fillRect(i * cw + cw * 0.2, f * fh + fh * 0.35, cw * 0.6, fh * 0.18);
          if (hash2(i + seed * 7, f) > 0.75) {
            ge.fillStyle = 'rgba(255,236,200,0.55)';
            ge.fillRect(i * cw + cw * 0.2, f * fh + fh * 0.35, cw * 0.6, fh * 0.18);
          }
        }
      }
    }
  } else if (kind === 'parking') {
    for (let f = 0; f < floors; f++) {
      g.fillStyle = '#1e1e1e';
      g.fillRect(0, f * fh + fh * 0.35, W, fh * 0.45);
      g.fillStyle = 'rgba(255,255,255,0.05)';
      g.fillRect(0, f * fh + fh * 0.3, W, 3);
      // garage decks glow evenly under their sodium/LED fittings
      ge.fillStyle = 'rgba(255,226,170,0.32)';
      ge.fillRect(0, f * fh + fh * 0.36, W, fh * 0.42);
    }
  } else {
    for (let f = 0; f < floors; f++) {
      // whole floors tend to be lit or dark together (cleaners, open-plan offices)
      const floorLit = hash2(f + seed * 13, seed * 3);
      for (let i = 0; i < cols; i++) {
        const x0 = i * cw + (kind === 'glass' ? 1 : cw * 0.14);
        const y0 = f * fh + (kind === 'glass' ? 1 : fh * 0.22);
        const w = kind === 'glass' ? cw - 2 : cw * 0.72;
        const h = kind === 'glass' ? fh - 2 : fh * 0.56;
        const grd = g.createLinearGradient(x0, y0, x0 + w, y0 + h);
        grd.addColorStop(0, win);
        grd.addColorStop(1, shade(win, 1.35));
        g.fillStyle = grd;
        g.fillRect(x0, y0, w, h);
        const r = hash2(i + seed * 31, f + seed * 17);
        if (kind === 'glass') {
          // terminals and glass towers: evenly lit curtain wall, a few dim bays
          ge.fillStyle = '#fff0d8';
          ge.globalAlpha = r < 0.8 ? 0.5 + floorLit * 0.25 : 0.15;
          ge.fillRect(x0, y0, w, h);
          ge.globalAlpha = 1;
        } else if (r < 0.15 + floorLit * 0.45) {
          ge.fillStyle = hash2(i, f + 99) > 0.15 ? '#ffd8a4' : '#f2f0ea';
          ge.globalAlpha = 0.3 + hash2(i + 5, f) * 0.45;
          ge.fillRect(x0, y0, w, h);
          ge.globalAlpha = 1;
        }
      }
    }
    if (kind === 'glass') {
      g.fillStyle = 'rgba(200,220,240,0.12)';
      g.fillRect(0, 0, W, H * 0.5);
    }
  }
  return { map: toTexture(c), emissive: toTexture(ce) };
}

function shade(hex: string, k: number) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, ((n >> 16) & 255) * k);
  const gg = Math.min(255, ((n >> 8) & 255) * k);
  const b = Math.min(255, (n & 255) * k);
  return `rgb(${r | 0},${gg | 0},${b | 0})`;
}

/** Soft radial blob for fake contact shadows and light glows. */
export function radialTexture(inner = 'rgba(0,0,0,0.55)', outer = 'rgba(0,0,0,0)', size = 128): THREE.CanvasTexture {
  const [c, g] = canvas(size, size);
  const grd = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grd.addColorStop(0, inner);
  grd.addColorStop(1, outer);
  g.fillStyle = grd;
  g.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Carpet / floor tile texture for the cab. */
export function carpetTexture(): THREE.CanvasTexture {
  const S = 256;
  const [c, g] = canvas(S, S);
  const img = g.createImageData(S, S);
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const n = hash2(x, y) * 18 + valueNoise(x / 6, y / 6) * 10;
      const k = (y * S + x) * 4;
      img.data[k] = 46 + n;
      img.data[k + 1] = 50 + n;
      img.data[k + 2] = 58 + n;
      img.data[k + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  g.strokeStyle = 'rgba(0,0,0,0.25)';
  g.lineWidth = 2;
  g.strokeRect(0, 0, S, S);
  return toTexture(c);
}

/** Perforated acoustic ceiling tile. */
export function ceilingTexture(): THREE.CanvasTexture {
  const S = 256;
  const [c, g] = canvas(S, S);
  g.fillStyle = '#2a2d31';
  g.fillRect(0, 0, S, S);
  g.fillStyle = '#1d1f22';
  for (let y = 6; y < S; y += 12) for (let x = 6; x < S; x += 12) g.fillRect(x, y, 3, 3);
  g.strokeStyle = '#3a3e44';
  g.lineWidth = 3;
  g.strokeRect(1, 1, S - 2, S - 2);
  return toTexture(c);
}

/** Brushed metal / laminate for console tops. */
export function laminateTexture(base = '#4a4f57'): THREE.CanvasTexture {
  const S = 256;
  const [c, g] = canvas(S, S);
  g.fillStyle = base;
  g.fillRect(0, 0, S, S);
  for (let i = 0; i < 400; i++) {
    g.fillStyle = `rgba(255,255,255,${hash2(i, 1) * 0.04})`;
    g.fillRect(0, hash2(i, 2) * S, S, 1);
  }
  return toTexture(c);
}
