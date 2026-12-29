// Sky dome, sun / moon, lighting and the 24h Nova City day-night palette.
import * as THREE from 'three';
import { clamp, lerp, smoothstep } from './utils.js';

const C = (hex) => new THREE.Color(hex);
const PAL = {
  dayTop: C('#1d5aa6'), dayHor: C('#a9cdec'),
  setTop: C('#2a3c78'), setHor: C('#ff9550'),
  nightTop: C('#030711'), nightHor: C('#0d1a33'),
  daySun: C('#fff3da'), setSun: C('#ff9a4a'), moon: C('#9db8ff'),
  dayHemiSky: C('#c2dcff'), setHemiSky: C('#ffc18c'), nightHemiSky: C('#2e4374'),
  dayHemiGnd: C('#746a58'), setHemiGnd: C('#5a4040'), nightHemiGnd: C('#0c1018'),
  dayFog: C('#b6d4ea'), setFog: C('#e79a6a'), nightFog: C('#0b1528'),
};

const SKY_VERT = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 mv = viewMatrix * vec4(position + cameraPosition, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_Position.z = gl_Position.w;
}`;

const SKY_FRAG = /* glsl */ `
uniform vec3 topColor;
uniform vec3 horizonColor;
uniform vec3 groundColor;
uniform vec3 sunColor;
uniform vec3 moonColor;
uniform vec3 sunDir;
uniform vec3 moonDir;
uniform float starAlpha;
uniform float sunGlow;
varying vec3 vDir;
float hash3(vec3 p) {
  return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453123);
}
void main() {
  vec3 d = normalize(vDir);
  float h = clamp(d.y, 0.0, 1.0);
  float t = pow(h, 0.52);
  vec3 col = mix(horizonColor, topColor, t);
  col = mix(col, groundColor, smoothstep(0.0, -0.1, d.y));
  vec3 sd3 = normalize(sunDir);
  float sd = max(dot(d, sd3), 0.0);
  float sunUp = smoothstep(-0.14, 0.02, sd3.y);
  col += sunColor * (pow(sd, 6.0) * 0.2 + pow(sd, 48.0) * 0.42 + pow(sd, 900.0) * 4.0) * sunGlow * sunUp;
  // horizon haze band
  float band = exp(-abs(d.y) * 16.0);
  col += sunColor * band * (0.12 + 0.28 * pow(max(dot(normalize(vec3(d.x, 0.0, d.z)), normalize(vec3(sd3.x, 0.0, sd3.z))), 0.0), 3.0)) * sunGlow * sunUp;
  vec3 md = normalize(moonDir);
  float mdot = max(dot(d, md), 0.0);
  float moonVis = starAlpha;
  col += moonColor * (smoothstep(0.99925, 0.99955, mdot) * 2.4 + pow(mdot, 180.0) * 0.22 + pow(mdot, 12.0) * 0.05) * moonVis;
  // stars
  vec3 sp = floor(d * 300.0);
  float sh = hash3(sp);
  float star = step(0.9968, sh) * (0.45 + 0.55 * hash3(sp + 7.3));
  star *= smoothstep(0.02, 0.28, d.y) * starAlpha;
  col += vec3(0.82, 0.9, 1.0) * star;
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export class SkySystem {
  constructor(scene) {
    this.scene = scene;
    this.uniforms = {
      topColor: { value: new THREE.Color() },
      horizonColor: { value: new THREE.Color() },
      groundColor: { value: new THREE.Color() },
      sunColor: { value: new THREE.Color() },
      moonColor: { value: PAL.moon.clone() },
      sunDir: { value: new THREE.Vector3(0, 1, 0) },
      moonDir: { value: new THREE.Vector3(0, -1, 0) },
      starAlpha: { value: 0 },
      sunGlow: { value: 1 },
    };
    const geo = new THREE.SphereGeometry(1500, 32, 20);
    const mat = new THREE.ShaderMaterial({
      vertexShader: SKY_VERT,
      fragmentShader: SKY_FRAG,
      uniforms: this.uniforms,
      side: THREE.BackSide,
      depthWrite: false,
      depthTest: true,
      fog: false,
    });
    this.dome = new THREE.Mesh(geo, mat);
    this.dome.frustumCulled = false;
    this.dome.renderOrder = -1000;
    this.dome.name = 'sky-dome';
    scene.add(this.dome);

    // Lights
    this.hemi = new THREE.HemisphereLight(0xbfd9ff, 0x6f6555, 1.0);
    scene.add(this.hemi);
    this.sun = new THREE.DirectionalLight(0xfff2d8, 3.0);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.camera.near = 1;
    this.sun.shadow.camera.far = 190;
    this.sun.shadow.bias = -0.00025;
    this.sun.shadow.normalBias = 0.045;
    scene.add(this.sun);
    scene.add(this.sun.target);
    this.shadowExtent = 34;
    this._setShadowExtent(34);

    // fill light (keeps shaded facades readable at dusk / night)
    this.fill = new THREE.DirectionalLight(0x6f8fd0, 0.0);
    scene.add(this.fill);
    scene.add(this.fill.target);

    this.fog = new THREE.Fog(0xa9cdec, 130, 960);
    scene.fog = this.fog;

    this.env = {
      hour: 12, sunY: 1, dayFactor: 1, nightFactor: 0, sunsetFactor: 0,
      sunDir: new THREE.Vector3(0, 1, 0.2), moonDir: new THREE.Vector3(0, -1, -0.2), exposure: 1.0,
    };
    this._c1 = new THREE.Color();
    this._c2 = new THREE.Color();
    this._dir = new THREE.Vector3(0, 1, 0.2);
    this._white = new THREE.Color(0xffffff);
    this.setQuality('high');
  }

  _setShadowExtent(e) {
    const c = this.sun.shadow.camera;
    c.left = -e; c.right = e; c.top = e; c.bottom = -e;
    c.updateProjectionMatrix();
  }

  setQuality(q) {
    this.quality = q;
    if (q === 'low') {
      this.sun.castShadow = false;
      this.sun.shadow.mapSize.set(512, 512);
    } else if (q === 'medium') {
      this.sun.castShadow = true;
      this.sun.shadow.mapSize.set(1024, 1024);
      this.shadowExtent = 26;
      this._setShadowExtent(26);
      if (this.sun.shadow.map) { this.sun.shadow.map.dispose(); this.sun.shadow.map = null; }
    } else {
      this.sun.castShadow = true;
      this.sun.shadow.mapSize.set(2048, 2048);
      this.shadowExtent = 34;
      this._setShadowExtent(34);
      if (this.sun.shadow.map) { this.sun.shadow.map.dispose(); this.sun.shadow.map = null; }
    }
  }

  static sunElevation(hour) {
    return Math.sin(((hour - 6) / 12) * Math.PI);
  }

  // Computes and applies the palette for a given hour.
  update(hour, focus, camera, elapsed = 0) {
    const t = ((hour - 6) / 12) * Math.PI;
    const sy = Math.sin(t);
    const sunDir = this.env.sunDir.set(-Math.cos(t) * 0.92, sy * 0.95, 0.3 + 0.16 * Math.sin(t)).normalize();
    const moonDir = this.env.moonDir.set(0.28, 0.62, 0.36).normalize();
    // moon drifts slowly across the night
    const nightT = ((hour + 12) % 24) / 24 * Math.PI;
    moonDir.set(Math.cos(nightT) * 0.55, 0.58 + 0.2 * Math.sin(nightT), 0.38).normalize();

    const day = smoothstep(-0.06, 0.22, sy);
    const night = smoothstep(0.1, -0.16, sy);
    const sunset = clamp(1 - Math.abs(sy) / 0.36, 0, 1) * (sy > -0.3 ? 1 : 0);
    this.env.hour = hour;
    this.env.sunY = sy;
    this.env.dayFactor = day;
    this.env.nightFactor = night;
    this.env.sunsetFactor = sunset;

    const u = this.uniforms;
    // sky colors
    this._mix3(PAL.nightTop, PAL.dayTop, PAL.setTop, day, sunset, u.topColor.value);
    this._mix3(PAL.nightHor, PAL.dayHor, PAL.setHor, day, sunset, u.horizonColor.value);
    this._mix3(PAL.nightFog, PAL.dayFog, PAL.setFog, day, sunset, this.fog.color);
    this._c1.copy(PAL.nightHor).lerp(PAL.nightTop, 0.6);
    u.groundColor.value.copy(this._c1);
    this._mix3(PAL.moon, PAL.daySun, PAL.setSun, day, sunset, u.sunColor.value);
    u.sunDir.value.copy(sunDir);
    u.moonDir.value.copy(moonDir);
    u.starAlpha.value = Math.pow(night, 1.4);
    u.sunGlow.value = 0.25 + 0.75 * day + 0.9 * sunset;

    // lights
    this._mix3(PAL.nightHemiSky, PAL.dayHemiSky, PAL.setHemiSky, day, sunset, this.hemi.color);
    this._mix3(PAL.nightHemiGnd, PAL.dayHemiGnd, PAL.setHemiGnd, day, sunset, this.hemi.groundColor);
    this.hemi.intensity = lerp(0.62, 1.15, day) + 0.22 * night;

    const sunInt = day * lerp(3.1, 2.25, sunset * 0.8);
    const moonInt = night * 1.0;
    if (sy > 0.0) {
      this.sun.color.copy(u.sunColor.value).lerp(this._white, 0.25 * day * (1 - sunset));
      this.sun.intensity = sunInt;
      this._dir.copy(sunDir);
    } else {
      this.sun.color.copy(PAL.moon);
      this.sun.intensity = moonInt;
      this._dir.copy(moonDir);
    }
    // second fill from the opposite side, cool, no shadows
    this.fill.color.set(0x6f8fd0);
    this.fill.intensity = 0.12 + 0.28 * night;
    this.fill.position.set(-this._dir.x * 40, 30, -this._dir.z * 40);
    if (focus) { this.fill.target.position.set(focus.x, 0, focus.z); this.fill.target.updateMatrixWorld(); }

    if (focus) {
      const snap = this.quality === 'high' ? 2 : 4;
      const fx = Math.round(focus.x / snap) * snap, fz = Math.round(focus.z / snap) * snap;
      this.sun.position.set(fx + this._dir.x * 75, Math.max(12, this._dir.y * 75), fz + this._dir.z * 75);
      this.sun.target.position.set(fx, focus.y || 0, fz);
      this.sun.target.updateMatrixWorld();
    }
    if (camera) this.dome.position.copy(camera.position);
    this.env.exposure = lerp(1.0, 1.12, night) + 0.03 * sunset;
    // fog gets a touch denser at night for mood
    this.fog.near = lerp(130, 90, night);
    this.fog.far = lerp(980, 760, night);
    void elapsed;
    return this.env;
  }

  _mix3(night, day, set, dayF, setF, out) {
    out.copy(night).lerp(day, dayF);
    out.lerp(set, setF * 0.88 * Math.max(dayF, 0.35));
    return out;
  }
}
