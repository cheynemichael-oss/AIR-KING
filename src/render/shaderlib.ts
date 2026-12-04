// GLSL snippets shared by the airfield shaders.

export const NOISE_GLSL = /* glsl */ `
  float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
  float vnoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash12(i), hash12(i + vec2(1, 0)), f.x), mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), f.x), f.y);
  }
  float fbm3(vec2 p) { return vnoise(p) * 0.55 + vnoise(p * 2.13 + 7.1) * 0.3 + vnoise(p * 4.71 + 3.3) * 0.15; }
`;

/** Box-filtered stripes: exact pixel coverage of intervals, so paint stays clean at any distance. */
export const FILTER_GLSL = /* glsl */ `
  // fraction of the pixel footprint [x - w/2, x + w/2] inside [a, b]
  float band(float x, float a, float b, float w) {
    float lo = max(x - 0.5 * w, a);
    float hi = min(x + 0.5 * w, b);
    return clamp((hi - lo) / w, 0.0, 1.0);
  }
  // integral of a square wave that is 1 on [0, on) of every period p
  float dashI(float x, float on, float p) { return floor(x / p) * on + min(mod(x, p), on); }
  float dashes(float x, float on, float p, float w) {
    return clamp((dashI(x + 0.5 * w, on, p) - dashI(x - 0.5 * w, on, p)) / w, 0.0, 1.0);
  }
`;

/**
 * Lighting that matches the terrain shader: the imagery-derived albedo is lit by
 * the same sun/ambient terms, so our pavement blends into the photo ground.
 */
export const LIGHT_GLSL = /* glsl */ `
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uAmbient;
  uniform float uNight;
  // rain: 0 dry .. 1 soaked; the sky colour a wet surface mirrors
  uniform float uWet;
  uniform vec3 uSkyRefl;
  vec3 lightFlat(vec3 albedo, vec3 V, float gloss) {
    float dayK = clamp(uSunDir.y * 4.0 + 0.2, 0.0, 1.0);
    // wet pavement is darker, with a sheen of sky and a tighter sun glint
    albedo *= 1.0 - 0.3 * uWet;
    vec3 col = albedo * (uSunColor * 0.92 * dayK + uAmbient * 0.3);
    vec3 R = reflect(-V, vec3(0.0, 1.0, 0.0));
    float g = gloss + uWet * 0.45;
    if (g > 0.0) {
      float sp = pow(max(dot(R, uSunDir), 0.0), mix(48.0, 260.0, uWet));
      col += uSunColor * sp * g * dayK;
    }
    if (uWet > 0.0) {
      float fres = 0.04 + 0.96 * pow(1.0 - clamp(V.y, 0.0, 1.0), 5.0);
      col += uSkyRefl * fres * uWet * 0.42;
    }
    return col;
  }
`;

export const PAVEMENT_VERT = /* glsl */ `
  #include <common>
  #include <fog_pars_vertex>
  #include <logdepthbuf_pars_vertex>
  attribute vec3 color;
  attribute vec2 aUv;
  attribute float aLit;
  varying vec3 vColor;
  varying vec2 vUv;
  varying float vLit;
  varying vec3 vWorld;
  void main() {
    vColor = color;
    vUv = aUv;
    vLit = aLit;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorld = wp.xyz;
    vec4 mvPosition = viewMatrix * wp;
    gl_Position = projectionMatrix * mvPosition;
    #include <logdepthbuf_vertex>
    #include <fog_vertex>
  }
`;
