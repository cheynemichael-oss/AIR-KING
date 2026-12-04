// The shift's weather: a forecast the player picks (sunny, cloudy, rainy) or
// one that changes as the shift goes on. Everything else reads the current
// state: the sky and the light, the rain on the glass, wet pavement (and the
// longer landing rolls that come with it), and the ATIS.

import { clamp, lerp, smoothstep, type Rng } from '../core/math';

export type WeatherKind = 'sunny' | 'cloudy' | 'rainy';
export type Forecast = WeatherKind | 'dynamic';

export interface WeatherState {
  /** share of the sky covered, 0..1 */
  cloud: number;
  /** rain intensity, 0..1 */
  rain: number;
  /** prevailing visibility, statute miles */
  visSm: number;
  /** base of the main cloud layer, feet */
  ceilingFt: number;
  /** how wet the pavement is, 0..1 (lags the rain: it takes a while to dry) */
  wet: number;
}

const PRESET: Record<WeatherKind, Omit<WeatherState, 'wet'>> = {
  sunny: { cloud: 0.12, rain: 0, visSm: 10, ceilingFt: 25000 },
  cloudy: { cloud: 0.86, rain: 0, visSm: 8, ceilingFt: 3400 },
  rainy: { cloud: 1, rain: 0.85, visSm: 3, ceilingFt: 1100 },
};

/** Ways a changeable day can go, as (share of the shift, weather) keys. */
const SCRIPTS: [number, WeatherKind][][] = [
  // showers building in
  [[0, 'sunny'], [0.3, 'cloudy'], [0.55, 'rainy'], [0.8, 'rainy'], [1, 'cloudy']],
  // a wet start, clearing
  [[0, 'rainy'], [0.25, 'rainy'], [0.5, 'cloudy'], [0.85, 'sunny'], [1, 'sunny']],
  // a passing band of rain
  [[0, 'cloudy'], [0.3, 'rainy'], [0.55, 'rainy'], [0.8, 'cloudy'], [1, 'sunny']],
];

/** A change takes this long to blow through, seconds. */
const BLEND = 150;

export class Weather {
  readonly state: WeatherState;
  private keys: { t: number; k: WeatherKind }[];
  /** the weather the last ATIS was written for */
  private reported: WeatherKind;

  constructor(readonly forecast: Forecast, shiftSec: number, rng: Rng) {
    if (forecast === 'dynamic') {
      const script = SCRIPTS[rng.int(0, SCRIPTS.length - 1)];
      this.keys = script.map(([f, k]) => ({ t: f * shiftSec, k }));
    } else {
      this.keys = [{ t: 0, k: forecast }];
    }
    const first = this.keys[0].k;
    this.state = { ...PRESET[first], wet: PRESET[first].rain > 0 ? 1 : 0 };
    this.reported = first;
  }

  /** The weather the forecast calls for at time t (no blending). */
  kindAt(t: number): WeatherKind {
    let k = this.keys[0].k;
    for (const key of this.keys) if (key.t <= t) k = key.k;
    return k;
  }

  update(t: number, dt: number) {
    // blend from the previous key's weather into the current one
    let i = 0;
    while (i + 1 < this.keys.length && this.keys[i + 1].t <= t) i++;
    const cur = PRESET[this.keys[i].k];
    const prev = PRESET[this.keys[Math.max(0, i - 1)].k];
    const a = i === 0 ? 1 : smoothstep(0, BLEND, t - this.keys[i].t);
    const s = this.state;
    s.cloud = lerp(prev.cloud, cur.cloud, a);
    // rain starts once the cloud has thickened, and stops before it clears
    s.rain = lerp(prev.rain, cur.rain, clamp(a * 1.3 - (cur.rain > prev.rain ? 0.3 : 0), 0, 1));
    s.visSm = lerp(prev.visSm, cur.visSm, a);
    s.ceilingFt = Math.exp(lerp(Math.log(prev.ceilingFt), Math.log(cur.ceilingFt), a));
    // pavement soaks in a couple of minutes and dries over a quarter of an hour
    s.wet = clamp(s.wet + (s.rain > 0.1 ? dt / 120 : -dt / 900), 0, 1);
  }

  /** The weather has turned since the last ATIS: returns the new kind once. */
  changed(): WeatherKind | null {
    const k = this.kindNow();
    if (k === this.reported) return null;
    this.reported = k;
    return k;
  }

  /** What it is doing now, from the blended state. */
  kindNow(): WeatherKind {
    const s = this.state;
    if (s.rain > 0.3) return 'rainy';
    if (s.cloud > 0.55) return 'cloudy';
    return 'sunny';
  }

  /** METAR-style visibility, weather and sky, e.g. "3SM -RA BR OVC011". */
  metar(): string {
    const s = this.state;
    const vis = s.visSm >= 9.5 ? '10SM' : `${Math.max(1, Math.round(s.visSm))}SM`;
    const wx = s.rain > 0.6 ? 'RA' : s.rain > 0.15 ? '-RA' : '';
    const mist = s.visSm < 5 ? 'BR' : '';
    const base = (ft: number) => String(Math.round(clamp(ft, 100, 25000) / 100)).padStart(3, '0');
    let sky: string;
    if (s.cloud < 0.2) sky = 'FEW250';
    else if (s.cloud < 0.45) sky = `SCT${base(s.ceilingFt * 1.4)}`;
    else if (s.cloud < 0.9) sky = `BKN${base(s.ceilingFt)} OVC${base(s.ceilingFt * 2.2)}`;
    else sky = `OVC${base(s.ceilingFt)}`;
    return [vis, wx, mist, sky].filter(Boolean).join(' ');
  }

  /** Plain words for the briefing and announcements. */
  words(): string {
    const s = this.state;
    if (s.rain > 0.6) return `rain, visibility ${Math.max(1, Math.round(s.visSm))} miles, overcast ${Math.round(s.ceilingFt / 100) * 100} feet`;
    if (s.rain > 0.15) return `light rain, overcast ${Math.round(s.ceilingFt / 100) * 100} feet`;
    if (s.cloud > 0.55) return `cloudy, ceiling ${Math.round(s.ceilingFt / 100) * 100} feet`;
    return 'clear skies';
  }
}

export const FORECAST_LABEL: Record<Forecast, string> = {
  sunny: 'Sunny',
  cloudy: 'Cloudy',
  rainy: 'Rainy',
  dynamic: 'Changing',
};
