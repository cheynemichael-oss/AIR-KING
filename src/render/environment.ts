import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';
import { clamp, smoothstep, lerp } from '../core/math';

export type TimeOfDay = 'morning' | 'afternoon' | 'sunset' | 'night';

const D2R = Math.PI / 180;

/** Solar elevation/azimuth (radians, azimuth clockwise from north). */
export function sunPosition(date: Date, lat: number, lon: number) {
  const jd = date.getTime() / 86400000 + 2440587.5;
  const n = jd - 2451545.0;
  const L = (280.46 + 0.9856474 * n) % 360;
  const g = ((357.528 + 0.9856003 * n) % 360) * D2R;
  const lambda = (L + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * D2R;
  const eps = (23.439 - 0.0000004 * n) * D2R;
  const ra = Math.atan2(Math.cos(eps) * Math.sin(lambda), Math.cos(lambda));
  const dec = Math.asin(Math.sin(eps) * Math.sin(lambda));
  const gmst = (((18.697374558 + 24.06570982441908 * n) % 24) + 24) % 24;
  const ha = (gmst * 15 + lon) * D2R - ra;
  const phi = lat * D2R;
  const el = Math.asin(Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(ha));
  const azS = Math.atan2(Math.sin(ha), Math.cos(ha) * Math.sin(phi) - Math.tan(dec) * Math.cos(phi));
  const az = (azS + Math.PI + 2 * Math.PI) % (2 * Math.PI);
  return { el, az };
}

/** Pick a simulation start time (UTC ms) for a time-of-day preset at an airport. */
export function startTimeFor(tod: TimeOfDay, lat: number, lon: number, utcOffset: number, now = new Date()): number {
  const y = now.getUTCFullYear();
  const m = now.getUTCMonth();
  const d = now.getUTCDate();
  const atLocal = (h: number) => Date.UTC(y, m, d, 0, 0, 0) + (h - utcOffset) * 3600000;
  if (tod === 'morning') {
    // just after sunrise: a low sun climbing through the morning haze
    let best = atLocal(7.5), bestErr = 1e9;
    for (let h = 4.5; h <= 10; h += 1 / 60) {
      const t = atLocal(h);
      const err = Math.abs(sunPosition(new Date(t), lat, lon).el / D2R - 4.5);
      if (err < bestErr) {
        bestErr = err;
        best = t;
      }
    }
    return best;
  }
  // the middle of the day: the sun as high as it gets
  if (tod === 'afternoon') return atLocal(12.75);
  if (tod === 'night') return atLocal(21.0);
  // sunset: find when the sun is 3 degrees above the horizon in the afternoon
  let best = atLocal(17);
  let bestErr = 1e9;
  for (let h = 14; h <= 20.5; h += 1 / 60) {
    const t = atLocal(h);
    const { el } = sunPosition(new Date(t), lat, lon);
    const err = Math.abs(el / D2R - 2.5);
    if (err < bestErr) {
      bestErr = err;
      best = t;
    }
  }
  return best - 6 * 60000; // start a few minutes before so the sun sets during the shift
}

interface Palette {
  fog: THREE.Color;
  sun: THREE.Color;
  sunI: number;
  hemiSky: THREE.Color;
  hemiGround: THREE.Color;
  hemiI: number;
  exposure: number;
  night: number; // 0 day .. 1 full night
}

export class Environment {
  readonly sky: Sky;
  readonly sun = new THREE.DirectionalLight(0xffffff, 3);
  readonly hemi = new THREE.HemisphereLight(0xbfd7ff, 0x5b5040, 1);
  readonly cabSun = new THREE.DirectionalLight(0xffffff, 2);
  readonly cabHemi = new THREE.HemisphereLight(0xbfd7ff, 0x404040, 0.6);
  readonly sunDir = new THREE.Vector3(0, 1, 0);
  readonly fog: THREE.FogExp2;
  readonly palette: Palette;
  private stars: THREE.Points;
  readonly skyScale = { value: 0.3 };
  /** horizon fog colour also used by custom shaders */
  readonly uniforms = {
    uSunDir: { value: new THREE.Vector3(0, 1, 0) },
    uSunColor: { value: new THREE.Color(1, 1, 1) },
    uFogColor: { value: new THREE.Color(0.7, 0.8, 0.9) },
    uFogDensity: { value: 1 / 90000 },
    uSkyColor: { value: new THREE.Color(0.35, 0.55, 0.9) },
    uHorizonColor: { value: new THREE.Color(0.75, 0.82, 0.9) },
    uTime: { value: 0 },
    uNight: { value: 0 },
    uAmbient: { value: new THREE.Color(0.5, 0.5, 0.5) },
    /** how wet the ground is, 0..1 */
    uWet: { value: 0 },
  };
  /** the weather the sky and light are drawn for */
  private wx = { cloud: 0.2, rain: 0, visSm: 10, wet: 0 };
  /** 0 clear .. 1 overcast, for the sky shader */
  private skyGray = { value: 0 };
  private skyLid = { value: new THREE.Color(0.6, 0.63, 0.67) };
  /** morning haze/overcast/rain multiplier for fog density */
  private baseFog: number;

  constructor(world: THREE.Scene, cab: THREE.Scene, private lat: number, private lon: number, cloudCover: number, visibilityKm = 110) {
    this.sky = new Sky();
    this.sky.scale.setScalar(650000);
    const su = this.sky.material.uniforms;
    su.turbidity.value = 3.2;
    su.rayleigh.value = 1.4;
    su.mieCoefficient.value = 0.0028;
    su.mieDirectionalG.value = 0.78;
    su.cloudCoverage.value = cloudCover;
    su.cloudDensity.value = 0.55;
    su.cloudElevation.value = 0.55;
    su.cloudScale.value = 0.00022;
    su.cloudSpeed.value = 0.00003;
    // The Preetham sky is very bright in linear HDR; scale it so only the sun
    // disc (not the whole sky) crosses the bloom threshold.
    su.skyScale = this.skyScale;
    this.sky.material.onBeforeCompile = (shader) => {
      shader.uniforms.skyScale = this.skyScale;
      shader.uniforms.skyGray = this.skyGray;
      shader.uniforms.skyLid = this.skyLid;
      shader.fragmentShader = shader.fragmentShader
        .replace('void main() {', 'uniform float skyScale;\nuniform float skyGray;\nuniform vec3 skyLid;\nvoid main() {')
        .replace(
          'gl_FragColor = vec4( texColor, 1.0 );',
          // soft knee: the glow around a low sun stays bright without
          // saturating half the screen (and the bloom with it)
          `vec3 skyC = texColor * skyScale;
          // overcast: a flat grey lid, a little lighter towards the horizon
          float lidK = mix( 0.78, 1.0, 1.0 - clamp( direction.y * 2.5, 0.0, 1.0 ) );
          skyC = mix( skyC, skyLid * lidK, skyGray );
          float skyL = max( max( skyC.r, skyC.g ), skyC.b );
          if ( skyL > 1.0 ) skyC *= ( 1.0 + ( skyL - 1.0 ) / ( 1.0 + ( skyL - 1.0 ) * 0.55 ) ) / skyL;
          gl_FragColor = vec4( skyC, 1.0 );`,
        );
    };
    world.add(this.sky);

    this.baseFog = 1 / (visibilityKm * 850);
    this.fog = new THREE.FogExp2(0xb8c8d8, this.baseFog);
    this.uniforms.uFogDensity.value = this.fog.density;
    world.fog = this.fog;

    this.sun.position.set(0, 1000, 0);
    world.add(this.sun, this.sun.target, this.hemi);
    cab.add(this.cabSun, this.cabSun.target, this.cabHemi);

    // stars
    const N = 2500;
    const pos = new Float32Array(N * 3);
    const col = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const u = Math.random() * 2 - 1;
      const th = Math.random() * Math.PI * 2;
      const r = Math.sqrt(1 - u * u);
      const y = Math.abs(u);
      pos.set([r * Math.cos(th) * 500000, y * 500000 + 2000, r * Math.sin(th) * 500000], i * 3);
      const b = 0.4 + Math.random() * 0.6;
      col.set([b, b, b * (0.9 + Math.random() * 0.2)], i * 3);
    }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    sg.setAttribute('color', new THREE.BufferAttribute(col, 3));
    this.stars = new THREE.Points(
      sg,
      new THREE.PointsMaterial({ size: 1.6, sizeAttenuation: false, vertexColors: true, transparent: true, opacity: 0, depthWrite: false, fog: false }),
    );
    this.stars.frustumCulled = false;
    world.add(this.stars);

    this.palette = {
      fog: new THREE.Color(),
      sun: new THREE.Color(),
      sunI: 3,
      hemiSky: new THREE.Color(),
      hemiGround: new THREE.Color(),
      hemiI: 1,
      exposure: 1,
      night: 0,
    };
  }

  /** The shift's weather (from the sim): cloud cover, rain, visibility, wet ground. */
  setWeather(w: { cloud: number; rain: number; visSm: number; wet: number }) {
    this.wx.cloud = w.cloud;
    this.wx.rain = w.rain;
    this.wx.visSm = w.visSm;
    this.wx.wet = w.wet;
  }

  /** Update sun & sky for a UTC time. Returns the night factor (0..1). */
  setTime(utcMs: number, cameraPos: THREE.Vector3) {
    const { el, az } = sunPosition(new Date(utcMs), this.lat, this.lon);
    const dir = this.sunDir.set(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el));
    this.sky.material.uniforms.sunPosition.value.copy(dir);
    const elDeg = el / D2R;
    const wx = this.wx;

    const day = smoothstep(-2, 12, elDeg);
    const golden = 1 - smoothstep(2, 14, elDeg);
    const night = 1 - smoothstep(-10, -1, elDeg);
    // a rising sun (in the eastern half of the sky) gets a cooler, hazier dawn
    // palette; a setting one the deep orange of the evening
    const morning = (az < Math.PI ? 1 : 0) * golden * (1 - night);
    const evening = golden * (1 - morning);
    const overcast = smoothstep(0.45, 0.95, wx.cloud);
    const rain = wx.rain;
    const p = this.palette;
    p.night = night;

    // fog / horizon colour
    const fogDay = new THREE.Color(0.68, 0.76, 0.86);
    const fogGold = new THREE.Color(0.86, 0.62, 0.45);
    const fogDawn = new THREE.Color(0.84, 0.75, 0.72);
    const fogGrey = new THREE.Color(0.6, 0.63, 0.67);
    const fogRain = new THREE.Color(0.48, 0.51, 0.55);
    const fogNight = new THREE.Color(0.025, 0.035, 0.06);
    p.fog.copy(fogDay).lerp(fogGold, evening * 0.75 * (1 - night)).lerp(fogDawn, morning * 0.85);
    p.fog.lerp(fogGrey.multiplyScalar(lerp(0.75, 1, day)), overcast * 0.85 * (1 - night)).lerp(fogRain.multiplyScalar(lerp(0.7, 1, day)), rain * 0.8 * (1 - night));
    p.fog.lerp(fogNight, night);
    // sun
    const sunDay = new THREE.Color(1.0, 0.97, 0.9);
    const sunGold = new THREE.Color(1.0, 0.55, 0.25);
    const sunDawn = new THREE.Color(1.0, 0.72, 0.5);
    p.sun.copy(sunDay).lerp(sunGold, evening).lerp(sunDawn, morning);
    // cloud cover takes most of the direct sun away
    p.sunI = lerp(0, 3.0, day) * (1 - 0.84 * overcast) * (1 - 0.1 * rain);
    p.hemiSky.setRGB(0.6, 0.72, 0.95).lerp(new THREE.Color(0.55, 0.45, 0.5), evening * 0.6).lerp(new THREE.Color(0.62, 0.58, 0.66), morning * 0.5);
    p.hemiSky.lerp(new THREE.Color(0.66, 0.69, 0.74), overcast * 0.9).lerp(new THREE.Color(0.06, 0.08, 0.16), night);
    p.hemiGround.setRGB(0.42, 0.38, 0.32).lerp(new THREE.Color(0.03, 0.03, 0.04), night);
    // under a lid of cloud the light is flat: more of it comes from the sky
    p.hemiI = (lerp(0.25, 1.15, day) + night * 0.15) * (1 + 0.45 * overcast * day);
    p.exposure = lerp(1.35, 0.72, day) * (1 + 0.22 * overcast * day + 0.08 * rain);

    this.sun.color.copy(p.sun);
    this.sun.intensity = p.sunI;
    this.sun.position.copy(cameraPos).addScaledVector(dir, 5000);
    this.sun.target.position.copy(cameraPos);
    this.hemi.color.copy(p.hemiSky);
    this.hemi.groundColor.copy(p.hemiGround);
    this.hemi.intensity = p.hemiI;

    // the cab is lit by the same sun (shadows handled by cab module)
    this.cabSun.color.copy(p.sun);
    this.cabSun.intensity = p.sunI * 0.9;
    this.cabHemi.color.copy(p.hemiSky);
    this.cabHemi.groundColor.copy(p.hemiGround);
    // a cab is a glass box: by day it fills with skylight from every side
    this.cabHemi.intensity = p.hemiI * 0.85 + 0.06;

    this.fog.color.copy(p.fog);
    // visibility: clear days see for ever; rain closes it in; dawn is hazy
    const visKm = wx.visSm >= 9.5 ? 110 : Math.exp(lerp(Math.log(5), Math.log(110), clamp((wx.visSm - 3) / 7, 0, 1)));
    this.fog.density = Math.max(this.baseFog, 1 / (visKm * 850)) * (1 + 1.8 * morning * (1 - overcast));
    const u = this.uniforms;
    u.uFogDensity.value = this.fog.density;
    u.uSunDir.value.copy(dir);
    u.uSunColor.value.copy(p.sun).multiplyScalar(lerp(0.05, 1, day) * (1 - 0.78 * overcast));
    u.uFogColor.value.copy(p.fog);
    u.uNight.value = night;
    u.uWet.value = wx.wet;
    u.uSkyColor.value.setRGB(0.22, 0.42, 0.78).lerp(new THREE.Color(0.35, 0.3, 0.45), evening * 0.7).lerp(new THREE.Color(0.5, 0.48, 0.6), morning * 0.5);
    u.uSkyColor.value.lerp(new THREE.Color(0.5, 0.53, 0.57), overcast * 0.9).lerp(new THREE.Color(0.01, 0.015, 0.03), night);
    u.uHorizonColor.value.copy(p.fog);
    u.uAmbient.value.copy(p.hemiSky).multiplyScalar(p.hemiI * 0.6);

    const su = this.sky.material.uniforms;
    su.rayleigh.value = lerp(2.4, 1.2, day) * (1 - 0.4 * overcast) + morning * 0.6;
    su.turbidity.value = lerp(6, 3.0, day) + overcast * 5 + morning * 2.5;
    su.cloudCoverage.value = clamp(0.08 + wx.cloud * 0.9, 0, 0.99);
    su.cloudDensity.value = lerp(0.45, 1.0, overcast);
    this.skyGray.value = overcast * 0.92 * (1 - night * 0.5);
    // the lid matches the haze at the horizon, so the two meet without a seam
    this.skyLid.value.copy(p.fog);
    this.skyScale.value = 0.3 * (1 - 0.3 * rain) * (1 - 0.15 * overcast);
    (this.stars.material as THREE.PointsMaterial).opacity = clamp(night * 1.1 - 0.1, 0, 1) * (1 - overcast);
    this.stars.position.copy(cameraPos);
    return night;
  }

  update(dt: number) {
    this.uniforms.uTime.value += dt;
    this.sky.material.uniforms.time.value += dt;
  }
}
