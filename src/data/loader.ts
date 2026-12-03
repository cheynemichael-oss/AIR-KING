import type { AirportOsm, TerrainPatchData, TerrainPatchMeta } from './types';

export interface AirportBundle {
  osm: AirportOsm;
  patches: TerrainPatchData[];
}

type Progress = (frac: number, label: string) => void;

const base = () => new URL('./data/', document.baseURI).toString();

async function fetchBuf(url: string): Promise<ArrayBuffer> {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`Failed to load ${url} (${r.status})`);
  return r.arrayBuffer();
}

async function loadImage(url: string, maxSize: number): Promise<ImageBitmap | HTMLImageElement> {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`Failed to load ${url} (${r.status})`);
  const blob = await r.blob();
  if ('createImageBitmap' in window) {
    try {
      const probe = await createImageBitmap(blob);
      if (probe.width <= maxSize) return probe;
      probe.close();
      return await createImageBitmap(blob, { resizeWidth: maxSize, resizeHeight: maxSize, resizeQuality: 'high' });
    } catch {
      /* fall through to <img> */
    }
  }
  const img = new Image();
  img.decoding = 'async';
  img.src = URL.createObjectURL(blob);
  await img.decode();
  return img;
}

export async function loadAirport(icao: string, maxTexture: number, progress: Progress): Promise<AirportBundle> {
  const root = `${base()}${icao}/`;
  progress(0.02, 'Reading airport diagram');
  const [osmRes, terrRes] = await Promise.all([fetch(`${root}osm.json`), fetch(`${root}terrain.json`)]);
  if (!osmRes.ok || !terrRes.ok) throw new Error(`Airport data for ${icao} is missing`);
  const osm = (await osmRes.json()) as AirportOsm;
  const terr = (await terrRes.json()) as { patches: TerrainPatchMeta[] };

  const patches: TerrainPatchData[] = [];
  const n = terr.patches.length;
  let done = 0;
  const step = () => {
    done++;
    progress(0.05 + (0.85 * done) / (n * 3), 'Loading terrain and imagery');
  };
  await Promise.all(
    terr.patches.map(async (m) => {
      const [hbuf, ortho, water] = await Promise.all([
        fetchBuf(`${root}terrain_${m.name}.bin`).then((b) => (step(), b)),
        loadImage(`${root}ortho_${m.name}.jpg`, maxTexture).then((b) => (step(), b)),
        loadImage(`${root}water_${m.name}.png`, 1024).then((b) => (step(), b)),
      ]);
      const q = new Uint16Array(hbuf);
      const heights = new Float32Array(q.length);
      const range = m.hMax - m.hMin;
      for (let k = 0; k < q.length; k++) heights[k] = m.hMin + (q[k] / 65535) * range;
      patches.push({ ...m, heights, ortho, waterMask: water });
    }),
  );
  patches.sort((a, b) => a.half - b.half);
  progress(0.92, 'Building the airfield');
  return { osm, patches };
}
