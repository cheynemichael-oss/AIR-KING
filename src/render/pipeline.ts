import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

export type Quality = 'low' | 'medium' | 'high' | 'ultra';

export interface QualitySettings {
  pixelRatio: number;
  bloom: boolean;
  msaa: number;
  shadows: boolean;
  shadowSize: number;
  terrainStride: number; // 1 = full terrain grid, 2 = every other vertex
  maxTexture: number;
  anisotropy: number;
  buildingsFar: boolean;
  screenHz: number;
}

export function detectQuality(): Quality {
  const ua = navigator.userAgent;
  const mobile = /Android|iPhone|iPad|iPod|Mobile/i.test(ua) || (navigator.maxTouchPoints > 1 && /Mac/.test(ua));
  const cores = navigator.hardwareConcurrency || 4;
  if (mobile) return cores >= 6 ? 'medium' : 'low';
  return cores >= 8 ? 'ultra' : 'high';
}

export function qualitySettings(q: Quality): QualitySettings {
  const dpr = window.devicePixelRatio || 1;
  switch (q) {
    case 'low':
      return { pixelRatio: Math.min(dpr, 1.25), bloom: false, msaa: 0, shadows: false, shadowSize: 512, terrainStride: 2, maxTexture: 2048, anisotropy: 4, buildingsFar: false, screenHz: 4 };
    case 'medium':
      return { pixelRatio: Math.min(dpr, 1.75), bloom: true, msaa: 2, shadows: false, shadowSize: 1024, terrainStride: 1, maxTexture: 2048, anisotropy: 8, buildingsFar: true, screenHz: 6 };
    case 'high':
      return { pixelRatio: Math.min(dpr, 2), bloom: true, msaa: 4, shadows: true, shadowSize: 2048, terrainStride: 1, maxTexture: 4096, anisotropy: 16, buildingsFar: true, screenHz: 10 };
    case 'ultra':
    default:
      return { pixelRatio: Math.min(dpr, 2.5), bloom: true, msaa: 4, shadows: true, shadowSize: 4096, terrainStride: 1, maxTexture: 4096, anisotropy: 16, buildingsFar: true, screenHz: 12 };
  }
}

/**
 * Two-pass renderer: the outside world (near plane 2.5 m, far 700 km) and the
 * tower cab interior (near 3 cm, far 60 m) share one orientation but separate
 * depth ranges, which keeps runway markings stable kilometres away while the
 * console a metre in front of you is still razor sharp.
 */
export class RenderPipeline {
  readonly renderer: THREE.WebGLRenderer;
  readonly world = new THREE.Scene();
  readonly cab = new THREE.Scene();
  readonly worldCam: THREE.PerspectiveCamera;
  readonly cabCam: THREE.PerspectiveCamera;
  private composer: EffectComposer | null = null;
  private bloomPass: UnrealBloomPass | null = null;
  settings: QualitySettings;
  quality: Quality;
  exposure = 1;
  /** draw the tower cab interior (off while looking through the binoculars) */
  cabVisible = true;
  private cabPass: RenderPass | null = null;

  constructor(canvas: HTMLCanvasElement, quality: Quality) {
    this.quality = quality;
    this.settings = qualitySettings(quality);
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: !this.settings.bloom && this.settings.msaa > 0,
      powerPreference: 'high-performance',
      stencil: false,
      alpha: false,
    });
    this.renderer.setPixelRatio(this.settings.pixelRatio);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1;
    this.renderer.shadowMap.enabled = this.settings.shadows;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.autoClear = false;

    const aspect = window.innerWidth / Math.max(1, window.innerHeight);
    this.worldCam = new THREE.PerspectiveCamera(60, aspect, 2.5, 700000);
    this.cabCam = new THREE.PerspectiveCamera(60, aspect, 0.03, 60);
    this.world.matrixWorldAutoUpdate = true;
    this.setupComposer();
    this.resize();
  }

  get maxAnisotropy() {
    return Math.min(this.settings.anisotropy, this.renderer.capabilities.getMaxAnisotropy());
  }

  private setupComposer() {
    this.composer?.dispose();
    this.composer = null;
    this.bloomPass = null;
    if (!this.settings.bloom) return;
    const size = this.renderer.getDrawingBufferSize(new THREE.Vector2());
    const rt = new THREE.WebGLRenderTarget(Math.max(1, size.x), Math.max(1, size.y), {
      type: THREE.HalfFloatType,
      samples: this.settings.msaa,
    });
    const composer = new EffectComposer(this.renderer, rt);
    const worldPass = new RenderPass(this.world, this.worldCam);
    const cabPass = new RenderPass(this.cab, this.cabCam);
    cabPass.clear = false;
    cabPass.clearDepth = true;
    const bloom = new UnrealBloomPass(new THREE.Vector2(size.x, size.y), 0.45, 0.5, 1.6);
    composer.addPass(worldPass);
    composer.addPass(cabPass);
    this.cabPass = cabPass;
    composer.addPass(bloom);
    composer.addPass(new OutputPass());
    this.composer = composer;
    this.bloomPass = bloom;
  }

  setBloom(strength: number, threshold: number) {
    if (!this.bloomPass) return;
    this.bloomPass.strength = strength;
    this.bloomPass.threshold = threshold;
  }

  setFov(fov: number) {
    this.worldCam.fov = fov;
    this.cabCam.fov = fov;
    this.worldCam.updateProjectionMatrix();
    this.cabCam.updateProjectionMatrix();
  }

  resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.renderer.setSize(w, h, false);
    const aspect = w / Math.max(1, h);
    for (const c of [this.worldCam, this.cabCam]) {
      c.aspect = aspect;
      c.updateProjectionMatrix();
    }
    if (this.composer) {
      this.composer.setPixelRatio(this.settings.pixelRatio);
      this.composer.setSize(w, h);
    }
  }

  render() {
    this.renderer.toneMappingExposure = this.exposure;
    if (this.composer) {
      if (this.cabPass) this.cabPass.enabled = this.cabVisible;
      this.composer.render();
      return;
    }
    const r = this.renderer;
    r.setRenderTarget(null);
    r.clear(true, true, true);
    r.render(this.world, this.worldCam);
    if (!this.cabVisible) return;
    r.clearDepth();
    r.render(this.cab, this.cabCam);
  }

  dispose() {
    this.composer?.dispose();
    this.renderer.dispose();
    // free the GPU memory now rather than whenever the context is collected
    this.renderer.forceContextLoss();
  }
}
