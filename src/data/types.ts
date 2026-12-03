// Shapes of the baked airport data (see tools/bake/bake.mjs).

export interface RunwayEndData {
  id: string;
  x: number;
  z: number;
  elevFt: number;
  displacedFt: number;
  hdgTrue: number | null;
}

export interface RunwayData {
  ref: string;
  width: number;
  lengthFt: number | null;
  surface: string;
  lighted: boolean;
  ends: [RunwayEndData, RunwayEndData];
}

export type WayKind = 'taxiway' | 'taxilane' | 'runway' | 'parking_position' | 'stopway';

export interface WayData {
  k: WayKind;
  ref: string;
  w: number;
  n: number[];
  name: string;
}

export interface PolyData {
  o: number[];
  h: number[][];
}

export interface BuildingData {
  p: number[];
  hl?: number[][];
  h: number;
  mh: number;
  k: 'terminal' | 'hangar' | 'tower' | 'residential' | 'parking' | 'roof' | 'industrial' | 'generic';
  n?: string;
}

export interface HoldData {
  x: number;
  z: number;
  ref: string;
  osm?: number;
  type?: string;
}

export type StandData = { ref: string; n: number[] } | { ref: string; x: number; z: number };

export interface TowerData {
  x: number;
  z: number;
  height: number | null;
  name: string;
  footprint?: number[];
}

export interface AirportOsm {
  icao: string;
  iata: string;
  name: string;
  city: string;
  origin: { lat: number; lon: number };
  elevFt: number;
  tower: TowerData | null;
  runways: RunwayData[];
  nodes: number[];
  ways: WayData[];
  holds: HoldData[];
  gates: { ref: string; x: number; z: number }[];
  stands: StandData[];
  aprons: PolyData[];
  aerodrome: PolyData[];
  buildings: BuildingData[];
  water: PolyData[];
  windsocks: [number, number][];
  papis: { x: number; z: number; type: string }[];
  /** major roads: class (1 motorway .. 5 tertiary), polyline, bridge, link */
  roads?: { c: number; p: number[]; b: number; l: number }[];
  attribution: string[];
}

export interface TerrainPatchMeta {
  name: string;
  half: number;
  grid: number;
  hMin: number;
  hMax: number;
  img: number;
  water: number;
}

export interface TerrainPatchData extends TerrainPatchMeta {
  heights: Float32Array; // metres MSL, row-major (z rows, x cols)
  ortho: ImageBitmap | HTMLImageElement | null;
  waterMask: ImageBitmap | HTMLImageElement | null;
}
