// Renderer, camera, post-processing and quality presets.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

export class Stage {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
      stencil: false,
      alpha: false,
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.0;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.setClearColor(0x0a1220, 1);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(60, 1, 0.12, 2600);
    this.camera.position.set(0, 3, 10);

    this.quality = 'high';
    this.composer = null;
    this.bloomPass = null;
    this.fps = 60;
    this._frameTimes = [];
    this.resize();
  }

  applyPixelRatio() {
    const dpr = window.devicePixelRatio || 1;
    const w = window.innerWidth, h = window.innerHeight;
    let ratio;
    if (this.quality === 'low') ratio = Math.min(dpr, 1) * 0.72;
    else if (this.quality === 'medium') ratio = Math.min(dpr, 1.2);
    else ratio = Math.min(dpr, 1.6);
    // cap internal resolution for high-DPI phones / 4K screens
    const maxPixels = this.quality === 'high' ? 3.4e6 : this.quality === 'medium' ? 2.2e6 : 1.1e6;
    if (w * h * ratio * ratio > maxPixels) ratio = Math.sqrt(maxPixels / (w * h));
    this.renderer.setPixelRatio(Math.max(0.5, ratio));
    this.renderer.setSize(w, h, false);
  }

  resize() {
    const w = window.innerWidth, h = window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.applyPixelRatio();
    if (this.composer) {
      this.composer.setSize(w, h);
      if (this.bloomPass) this.bloomPass.setSize(w, h);
    }
  }

  setQuality(q) {
    this.quality = q;
    const wantBloom = q === 'high';
    this.renderer.shadowMap.enabled = q !== 'low';
    this.renderer.shadowMap.needsUpdate = true;
    this.applyPixelRatio();
    if (wantBloom) {
      if (!this.composer) {
        const w = window.innerWidth, h = window.innerHeight;
        this.composer = new EffectComposer(this.renderer);
        this.composer.setPixelRatio(this.renderer.getPixelRatio());
        this.composer.setSize(w, h);
        this.renderPass = new RenderPass(this.scene, this.camera);
        this.composer.addPass(this.renderPass);
        this.bloomPass = new UnrealBloomPass(new THREE.Vector2(w, h), 0.32, 0.55, 0.86);
        this.composer.addPass(this.bloomPass);
        this.composer.addPass(new OutputPass());
      }
      this.composer.setPixelRatio(this.renderer.getPixelRatio());
      this.composer.setSize(window.innerWidth, window.innerHeight);
    } else {
      this.composer = null;
      this.bloomPass = null;
    }
  }

  render(dt) {
    if (this._frameTimes.length > 40) this._frameTimes.shift();
    if (dt > 0) this._frameTimes.push(dt);
    const avg = this._frameTimes.reduce((a, b) => a + b, 0) / Math.max(1, this._frameTimes.length);
    this.fps = avg > 0 ? 1 / avg : 60;
    if (this.composer) this.composer.render(dt);
    else this.renderer.render(this.scene, this.camera);
  }
}
