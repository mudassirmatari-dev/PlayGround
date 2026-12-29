import * as THREE from 'three';
import { createCanvas, mulberry32, hashString } from './utils.js';

let MAX_ANISO = 4;
const cache = new Map();

export function setTextureAnisotropy(v) {
  MAX_ANISO = Math.min(8, Math.max(1, v || 4));
}

function finish(canvas, { repeat = true, srgb = true, aniso = true } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  if (repeat) {
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  } else {
    tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  }
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  if (aniso) tex.anisotropy = MAX_ANISO;
  tex.needsUpdate = true;
  return tex;
}

function addNoise(ctx, w, h, amount, seed = 1, mono = true) {
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  const rnd = mulberry32(seed);
  for (let i = 0; i < d.length; i += 4) {
    if (mono) {
      const n = (rnd() - 0.5) * amount;
      d[i] = Math.max(0, Math.min(255, d[i] + n));
      d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + n));
      d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + n));
    } else {
      d[i] = Math.max(0, Math.min(255, d[i] + (rnd() - 0.5) * amount));
      d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + (rnd() - 0.5) * amount));
      d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + (rnd() - 0.5) * amount));
    }
  }
  ctx.putImageData(img, 0, 0);
}

function speckle(ctx, w, h, count, colors, seed, size = 1) {
  const rnd = mulberry32(seed);
  for (let i = 0; i < count; i++) {
    ctx.fillStyle = colors[Math.floor(rnd() * colors.length)];
    const s = size * (0.5 + rnd());
    ctx.fillRect(rnd() * w, rnd() * h, s, s);
  }
}

function crack(ctx, x, y, len, seed, color = 'rgba(15,15,15,0.45)', width = 1.2) {
  const rnd = mulberry32(seed);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.moveTo(x, y);
  let a = rnd() * Math.PI * 2;
  const steps = Math.max(3, Math.floor(len / 8));
  for (let i = 0; i < steps; i++) {
    a += (rnd() - 0.5) * 0.9;
    x += Math.cos(a) * 8;
    y += Math.sin(a) * 8;
    ctx.lineTo(x, y);
    if (rnd() < 0.18) {
      ctx.moveTo(x, y);
      ctx.lineTo(x + (rnd() - 0.5) * 22, y + (rnd() - 0.5) * 22);
      ctx.moveTo(x, y);
    }
  }
  ctx.stroke();
}

function drawAsphalt(ctx, w, h, seed) {
  ctx.fillStyle = '#2b2e33';
  ctx.fillRect(0, 0, w, h);
  addNoise(ctx, w, h, 34, seed);
  speckle(ctx, w, h, 3400, ['#3b3f46', '#23262a', '#474b52', '#1f2225'], seed + 7, 1.2);
  const rnd = mulberry32(seed + 3);
  // repair patches
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = 'rgba(20,22,25,0.22)';
    ctx.fillRect(rnd() * w, rnd() * h, 60 + rnd() * 100, 30 + rnd() * 50);
    ctx.strokeStyle = 'rgba(80,84,90,0.15)';
    ctx.lineWidth = 2;
    ctx.strokeRect(rnd() * w, rnd() * h, 50 + rnd() * 90, 25 + rnd() * 40);
  }
  for (let i = 0; i < 5; i++) crack(ctx, rnd() * w, rnd() * h, 45 + rnd() * 50, seed + i, 'rgba(10,11,12,0.55)', 1.1);
  // oil stains
  for (let i = 0; i < 3; i++) {
    const g = ctx.createRadialGradient(rnd() * w, rnd() * h, 2, rnd() * w, rnd() * h, 50);
    g.addColorStop(0, 'rgba(10,10,12,0.3)');
    g.addColorStop(1, 'rgba(10,10,12,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }
}

function drawSidewalk(ctx, w, h, seed) {
  ctx.fillStyle = '#98958e';
  ctx.fillRect(0, 0, w, h);
  addNoise(ctx, w, h, 22, seed);
  const n = 4, s = w / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const v = 148 + Math.floor(mulberry32(seed + i * 17 + j * 31)() * 18);
    ctx.fillStyle = `rgb(${v},${v - 3},${v - 8})`;
    ctx.fillRect(i * s + 2, j * s + 2, s - 4, s - 4);
  }
  speckle(ctx, w, h, 1500, ['rgba(50,48,45,0.25)', 'rgba(220,216,206,0.22)', 'rgba(90,86,80,0.2)'], seed + 2, 1.3);
  const rnd = mulberry32(seed + 5);
  for (let i = 0; i < 4; i++) {
    const g = ctx.createRadialGradient(rnd() * w, rnd() * h, 3, rnd() * w, rnd() * h, 70);
    g.addColorStop(0, 'rgba(55,50,42,0.22)');
    g.addColorStop(1, 'rgba(55,50,42,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }
  crack(ctx, 70, 20, 150, seed + 11, 'rgba(40,38,34,0.38)', 1.2);
  ctx.strokeStyle = 'rgba(55,52,48,0.55)';
  ctx.lineWidth = 4;
  for (let i = 0; i <= n; i++) {
    ctx.beginPath(); ctx.moveTo(i * s, 0); ctx.lineTo(i * s, h); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i * s); ctx.lineTo(w, i * s); ctx.stroke();
  }
}

function drawConcrete(ctx, w, h, seed) {
  ctx.fillStyle = '#a5a198';
  ctx.fillRect(0, 0, w, h);
  addNoise(ctx, w, h, 24, seed);
  const rnd = mulberry32(seed + 1);
  for (let i = 0; i < 8; i++) {
    const x = rnd() * w;
    const g = ctx.createLinearGradient(x, 0, x + 30, 0);
    g.addColorStop(0, 'rgba(50,48,44,0)');
    g.addColorStop(0.5, 'rgba(50,48,44,0.14)');
    g.addColorStop(1, 'rgba(50,48,44,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x, rnd() * h * 0.4, 30 + rnd() * 30, 60 + rnd() * 200);
  }
  crack(ctx, rnd() * w, 30, 110, seed + 4);
}

function drawBrick(ctx, w, h, seed) {
  ctx.fillStyle = '#b5aa99';
  ctx.fillRect(0, 0, w, h);
  addNoise(ctx, w, h, 22, seed);
  const rows = 12, bh = h / rows, bw = w / 4;
  const rnd = mulberry32(seed + 2);
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * bw * 0.5;
    for (let c = -1; c < 5; c++) {
      const base = 104 + Math.floor(rnd() * 44);
      const g = base - 22 + Math.floor(rnd() * 18);
      const b = base - 44 + Math.floor(rnd() * 20);
      ctx.fillStyle = `rgb(${base},${g},${Math.max(40, b)})`;
      ctx.fillRect(c * bw + off + 3, r * bh + 3, bw - 6, bh - 6);
      // brick edge shading
      ctx.fillStyle = 'rgba(255,220,190,0.08)';
      ctx.fillRect(c * bw + off + 3, r * bh + 3, bw - 6, 2);
      ctx.fillStyle = 'rgba(20,10,8,0.16)';
      ctx.fillRect(c * bw + off + 3, r * bh + bh - 5, bw - 6, 2);
    }
  }
  speckle(ctx, w, h, 1000, ['rgba(20,15,12,0.25)', 'rgba(230,210,185,0.15)'], seed + 8, 1.2);
  // grime streaks
  for (let i = 0; i < 5; i++) {
    const x = rnd() * w;
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, 'rgba(30,25,20,0.22)');
    g.addColorStop(1, 'rgba(30,25,20,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, 8 + rnd() * 24, h * (0.3 + rnd() * 0.4));
  }
}

function drawPlaster(ctx, w, h, seed) {
  ctx.fillStyle = '#e4dfd4';
  ctx.fillRect(0, 0, w, h);
  addNoise(ctx, w, h, 16, seed);
  const rnd = mulberry32(seed + 3);
  for (let i = 0; i < 7; i++) {
    const x = rnd() * w, y = rnd() * h;
    const r = 40 + rnd() * 90;
    const g = ctx.createRadialGradient(x, y, 2, x, y, r);
    g.addColorStop(0, 'rgba(85,78,65,0.14)');
    g.addColorStop(1, 'rgba(85,78,65,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // water stains
  for (let i = 0; i < 3; i++) {
    const x = rnd() * w;
    const g = ctx.createLinearGradient(0, 0, 0, h * 0.6);
    g.addColorStop(0, 'rgba(70,62,48,0.22)');
    g.addColorStop(1, 'rgba(70,62,48,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, 10 + rnd() * 22, h * 0.6);
  }
  for (let i = 0; i < 3; i++) crack(ctx, rnd() * w, rnd() * h, 60 + rnd() * 50, seed + i * 5, 'rgba(60,55,48,0.35)', 1);
}

function drawRoof(ctx, w, h, seed, palette) {
  ctx.fillStyle = palette[0];
  ctx.fillRect(0, 0, w, h);
  addNoise(ctx, w, h, 20, seed);
  const rows = 8, rh = h / rows, cols = 8, cw = w / cols;
  const rnd = mulberry32(seed + 1);
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * cw * 0.5;
    for (let c = -1; c < cols + 1; c++) {
      const col = palette[1 + Math.floor(rnd() * (palette.length - 1))];
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.roundRect(c * cw + off + 1, r * rh + 1, cw - 2, rh + 4, [2, 2, 12, 12]);
      ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,0.18)';
      ctx.fillRect(c * cw + off + 1, r * rh + rh - 3, cw - 2, 4);
      ctx.fillStyle = 'rgba(255,255,255,0.10)';
      ctx.fillRect(c * cw + off + 4, r * rh + 4, cw - 10, 3);
    }
  }
  speckle(ctx, w, h, 500, ['rgba(30,30,20,0.2)', 'rgba(230,220,190,0.16)'], seed + 4, 1.5);
}

function drawWood(ctx, w, h, seed, base = [116, 76, 44]) {
  ctx.fillStyle = `rgb(${base[0]},${base[1]},${base[2]})`;
  ctx.fillRect(0, 0, w, h);
  const rnd = mulberry32(seed);
  const planks = 8, ph = h / planks;
  for (let p = 0; p < planks; p++) {
    const t = (rnd() - 0.5) * 24;
    ctx.fillStyle = `rgb(${base[0] + t},${base[1] + t * 0.8},${base[2] + t * 0.6})`;
    ctx.fillRect(0, p * ph + 1, w, ph - 2);
    for (let i = 0; i < 26; i++) {
      const y = p * ph + rnd() * ph;
      ctx.strokeStyle = `rgba(${35 + rnd() * 30},${22 + rnd() * 20},${10 + rnd() * 10},${0.12 + rnd() * 0.18})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(w * 0.3, y + (rnd() - 0.5) * 6, w * 0.6, y + (rnd() - 0.5) * 6, w, y + (rnd() - 0.5) * 4);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(20,12,6,0.55)';
    ctx.fillRect(0, p * ph, w, 2);
    ctx.fillStyle = 'rgba(25,15,8,0.55)';
    ctx.fillRect(rnd() * w, p * ph + ph * 0.5 - 2, 3, 3);
  }
}

function drawGrass(ctx, w, h, seed) {
  ctx.fillStyle = '#4e6b35';
  ctx.fillRect(0, 0, w, h);
  const rnd = mulberry32(seed);
  const cols = ['#5c7b3b', '#3e592a', '#6e8b44', '#45622e', '#7d9650', '#354d25'];
  for (let i = 0; i < 9000; i++) {
    ctx.strokeStyle = cols[Math.floor(rnd() * cols.length)];
    ctx.globalAlpha = 0.45 + rnd() * 0.4;
    ctx.lineWidth = 1 + rnd();
    const x = rnd() * w, y = rnd() * h;
    const l = 2 + rnd() * 5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rnd() - 0.5) * 3, y - l);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // dry patches
  for (let i = 0; i < 5; i++) {
    const x = rnd() * w, y = rnd() * h, r = 30 + rnd() * 50;
    const g = ctx.createRadialGradient(x, y, 2, x, y, r);
    g.addColorStop(0, 'rgba(128,113,62,0.42)');
    g.addColorStop(1, 'rgba(128,113,62,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
}

function drawSand(ctx, w, h, seed) {
  ctx.fillStyle = '#c2a67a';
  ctx.fillRect(0, 0, w, h);
  addNoise(ctx, w, h, 26, seed);
  const rnd = mulberry32(seed + 2);
  for (let i = 0; i < 30; i++) {
    ctx.strokeStyle = 'rgba(110,86,54,0.16)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    const y = rnd() * h;
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(w * 0.3, y + 10, w * 0.6, y - 10, w, y + 4);
    ctx.stroke();
  }
  speckle(ctx, w, h, 2200, ['rgba(240,224,190,0.35)', 'rgba(100,78,50,0.25)'], seed + 3, 1.2);
}

function drawPaving(ctx, w, h, seed) {
  ctx.fillStyle = '#827f78';
  ctx.fillRect(0, 0, w, h);
  addNoise(ctx, w, h, 14, seed);
  const n = 4, s = w / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const v = 128 + Math.floor(mulberry32(seed + i * 13 + j * 7)() * 28);
    ctx.fillStyle = `rgb(${v},${v - 2},${v - 8})`;
    ctx.fillRect(i * s + 2, j * s + 2, s - 4, s - 4);
  }
  speckle(ctx, w, h, 1000, ['rgba(40,38,34,0.2)', 'rgba(220,210,190,0.14)'], seed + 5, 1.4);
}

function drawMetalPanel(ctx, w, h, seed) {
  ctx.fillStyle = '#7f858a';
  ctx.fillRect(0, 0, w, h);
  addNoise(ctx, w, h, 14, seed);
  const n = 16, sw = w / n;
  for (let i = 0; i < n; i++) {
    const g = ctx.createLinearGradient(i * sw, 0, (i + 1) * sw, 0);
    g.addColorStop(0, 'rgba(30,32,35,0.5)');
    g.addColorStop(0.35, 'rgba(220,224,228,0.28)');
    g.addColorStop(0.65, 'rgba(120,125,130,0.1)');
    g.addColorStop(1, 'rgba(30,32,35,0.5)');
    ctx.fillStyle = g;
    ctx.fillRect(i * sw, 0, sw, h);
  }
  const rnd = mulberry32(seed + 9);
  for (let i = 0; i < 10; i++) {
    const x = rnd() * w, y = rnd() * h;
    const g = ctx.createRadialGradient(x, y, 2, x, y, 30 + rnd() * 40);
    g.addColorStop(0, 'rgba(96,52,28,0.4)');
    g.addColorStop(1, 'rgba(96,52,28,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - 70, y - 70, 140, 140);
  }
}

function drawTiles(ctx, w, h, seed, base = '#d9d4c8', grout = '#8d887e', n = 8) {
  ctx.fillStyle = grout;
  ctx.fillRect(0, 0, w, h);
  const s = w / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const v = mulberry32(seed + i * 23 + j * 11)();
    ctx.fillStyle = base;
    ctx.globalAlpha = 0.86 + v * 0.14;
    ctx.fillRect(i * s + 2, j * s + 2, s - 4, s - 4);
  }
  ctx.globalAlpha = 1;
  addNoise(ctx, w, h, 8, seed + 1);
}

function drawRug(ctx, w, h, seed) {
  ctx.fillStyle = '#6b2b2b';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#c9a25e'; ctx.lineWidth = 14; ctx.strokeRect(18, 18, w - 36, h - 36);
  ctx.strokeStyle = '#1b2a44'; ctx.lineWidth = 8; ctx.strokeRect(38, 38, w - 76, h - 76);
  ctx.strokeStyle = '#d9b877'; ctx.lineWidth = 3; ctx.strokeRect(54, 54, w - 108, h - 108);
  // central medallion
  ctx.save();
  ctx.translate(w / 2, h / 2);
  for (let i = 0; i < 3; i++) {
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = i % 2 ? '#1e3352' : '#c59a54';
    ctx.fillRect(-w * 0.14 * (1 - i * 0.22), -w * 0.14 * (1 - i * 0.22), w * 0.28 * (1 - i * 0.22), w * 0.28 * (1 - i * 0.22));
  }
  ctx.restore();
  ctx.fillStyle = '#c9a25e';
  for (let i = 0; i < 12; i++) {
    ctx.beginPath();
    ctx.arc(80 + (i % 6) * ((w - 160) / 5), h - 76 + Math.floor(i / 6) * 0, 8, 0, 7);
    ctx.fill();
  }
  addNoise(ctx, w, h, 14, seed);
}

function make(key, draw, w = 512, h = 512, opts = {}) {
  if (cache.has(key)) return cache.get(key);
  const c = createCanvas(w, h);
  const ctx = c.getContext('2d');
  draw(ctx, w, h);
  const tex = finish(c, opts);
  cache.set(key, tex);
  return tex;
}

function makeBump(key, draw, w = 512, h = 512, opts = {}) {
  const k = 'bump:' + key;
  if (cache.has(k)) return cache.get(k);
  const c = createCanvas(w, h);
  const ctx = c.getContext('2d');
  draw(ctx, w, h);
  const tex = finish(c, { ...opts, srgb: false, repeat: opts.repeat ?? true });
  cache.set(k, tex);
  return tex;
}

export const TEX = {
  asphalt: () => make('asphalt', (c, w, h) => drawAsphalt(c, w, h, 101)),
  asphaltBump: () => makeBump('asphalt', (c, w, h) => {
    c.fillStyle = '#777'; c.fillRect(0, 0, w, h); addNoise(c, w, h, 110, 303);
    const rnd = mulberry32(55);
    for (let i = 0; i < 8000; i++) { c.fillStyle = rnd() > 0.5 ? '#bbb' : '#333'; c.fillRect(rnd() * w, rnd() * h, 2, 2); }
  }),
  sidewalk: () => make('sidewalk', (c, w, h) => drawSidewalk(c, w, h, 201)),
  sidewalkBump: () => makeBump('sidewalk', (c, w, h) => {
    c.fillStyle = '#909090'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#333'; c.lineWidth = 5; const n = 4, s = w / n;
    for (let i = 0; i <= n; i++) { c.beginPath(); c.moveTo(i * s, 0); c.lineTo(i * s, h); c.stroke(); c.beginPath(); c.moveTo(0, i * s); c.lineTo(w, i * s); c.stroke(); }
  }),
  concrete: () => make('concrete', (c, w, h) => drawConcrete(c, w, h, 301)),
  concreteBump: () => makeBump('concrete', (c, w, h) => { c.fillStyle = '#888'; c.fillRect(0, 0, w, h); addNoise(c, w, h, 80, 302); }),
  brick: () => make('brick', (c, w, h) => drawBrick(c, w, h, 401)),
  brickBump: () => makeBump('brick', (c, w, h) => {
    c.fillStyle = '#333'; c.fillRect(0, 0, w, h);
    const rows = 12, bh = h / rows, bw = w / 4;
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * bw * 0.5;
      for (let cc = -1; cc < 5; cc++) { c.fillStyle = '#d0d0d0'; c.fillRect(cc * bw + off + 4, r * bh + 4, bw - 8, bh - 8); }
    }
  }),
  plaster: () => make('plaster', (c, w, h) => drawPlaster(c, w, h, 501)),
  plasterBump: () => makeBump('plaster', (c, w, h) => { c.fillStyle = '#888'; c.fillRect(0, 0, w, h); addNoise(c, w, h, 46, 502); }),
  roofTerracotta: () => make('roofTerra', (c, w, h) => drawRoof(c, w, h, 601, ['#6e301f', '#a84c31', '#b65b3a', '#94422b', '#c06945', '#7e3624'])),
  roofSlate: () => make('roofSlate', (c, w, h) => drawRoof(c, w, h, 602, ['#2f3942', '#485866', '#3d4b58', '#556675', '#313d48', '#62717e'])),
  roofTin: () => make('roofTin', (c, w, h) => drawRoof(c, w, h, 603, ['#5a4a3a', '#7f6b56', '#8d6a4b', '#6f5c49', '#8b7d6d', '#523f32'])),
  wood: () => make('wood', (c, w, h) => drawWood(c, w, h, 701)),
  woodDark: () => make('woodDark', (c, w, h) => drawWood(c, w, h, 702, [74, 48, 29])),
  woodLight: () => make('woodLight', (c, w, h) => drawWood(c, w, h, 703, [166, 122, 78])),
  grass: () => make('grass', (c, w, h) => drawGrass(c, w, h, 801)),
  grassBump: () => makeBump('grass', (c, w, h) => { c.fillStyle = '#777'; c.fillRect(0, 0, w, h); addNoise(c, w, h, 120, 802); }),
  sand: () => make('sand', (c, w, h) => drawSand(c, w, h, 851)),
  sandBump: () => makeBump('sand', (c, w, h) => { c.fillStyle = '#888'; c.fillRect(0, 0, w, h); addNoise(c, w, h, 70, 852); }),
  paving: () => make('paving', (c, w, h) => drawPaving(c, w, h, 901)),
  metalPanel: () => make('metalPanel', (c, w, h) => drawMetalPanel(c, w, h, 951)),
  interiorTile: () => make('intTile', (c, w, h) => drawTiles(c, w, h, 1001, '#cfc6b3', '#7b7365', 6)),
  bathTile: () => make('bathTile', (c, w, h) => drawTiles(c, w, h, 1002, '#c3d4d8', '#7f9aa0', 8)),
  kitchenTile: () => make('kitchenTile', (c, w, h) => drawTiles(c, w, h, 1003, '#e3e0d7', '#9d9990', 8)),
  roofFlat: () => make('roofFlat', (c, w, h) => {
    c.fillStyle = '#5a5b5c'; c.fillRect(0, 0, w, h); addNoise(c, w, h, 42, 1100);
    const rnd = mulberry32(77);
    for (let i = 0; i < 6; i++) { c.fillStyle = 'rgba(20,20,22,0.25)'; c.fillRect(rnd() * w, rnd() * h, 80 + rnd() * 80, 40 + rnd() * 60); }
  }),
  rug: () => make('rug', (c, w, h) => drawRug(c, w, h, 1201), 512, 384, { repeat: false }),
  fabric: () => make('fabric', (c, w, h) => {
    c.fillStyle = '#d8d3c8'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < h; i += 3) { c.fillStyle = i % 6 ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.08)'; c.fillRect(0, i, w, 1); }
    for (let i = 0; i < w; i += 3) { c.fillStyle = i % 6 ? 'rgba(0,0,0,0.04)' : 'rgba(255,255,255,0.05)'; c.fillRect(i, 0, 1, h); }
    addNoise(c, w, h, 12, 1210);
  }),
};

export function getPaintingTexture(index) {
  const key = 'painting_' + index;
  if (cache.has(key)) return cache.get(key);
  const c = createCanvas(320, 240);
  const ctx = c.getContext('2d');
  const rnd = mulberry32(9000 + index * 7);
  if (index % 4 === 0) {
    const g = ctx.createLinearGradient(0, 0, 0, 240);
    g.addColorStop(0, '#f0b060'); g.addColorStop(0.48, '#d9694a'); g.addColorStop(0.5, '#1c3e58'); g.addColorStop(1, '#0b1f33');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 320, 240);
    ctx.fillStyle = '#ffe2a0'; ctx.beginPath(); ctx.arc(220, 108, 30, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(10,20,30,0.85)';
    for (let i = 0; i < 9; i++) { const w = 18 + rnd() * 26, h = 30 + rnd() * 80; ctx.fillRect(20 + i * 33, 122 - h * 0.35, w, h); }
    ctx.fillStyle = 'rgba(240,170,90,0.4)'; ctx.fillRect(0, 138, 320, 2);
  } else if (index % 4 === 1) {
    ctx.fillStyle = '#e9e1d1'; ctx.fillRect(0, 0, 320, 240);
    const cols = ['#b53a2e', '#e0a33a', '#1f4d6b', '#2d6b57', '#1a1c22'];
    for (let i = 0; i < 7; i++) {
      ctx.fillStyle = cols[i % cols.length]; ctx.globalAlpha = 0.86;
      ctx.save(); ctx.translate(40 + rnd() * 240, 40 + rnd() * 160); ctx.rotate(rnd() * 3);
      ctx.fillRect(-40 - rnd() * 40, -20 - rnd() * 30, 60 + rnd() * 80, 35 + rnd() * 40); ctx.restore();
    }
    ctx.globalAlpha = 1;
  } else if (index % 4 === 2) {
    ctx.fillStyle = '#1c343f'; ctx.fillRect(0, 0, 320, 240);
    const g = ctx.createLinearGradient(0, 60, 0, 200); g.addColorStop(0, '#8aa4a4'); g.addColorStop(1, '#e2c295');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, 160); ctx.lineTo(80, 85); ctx.lineTo(150, 150); ctx.lineTo(230, 60); ctx.lineTo(320, 150); ctx.lineTo(320, 240); ctx.lineTo(0, 240); ctx.fill();
    ctx.fillStyle = '#1a2b2e'; ctx.beginPath(); ctx.moveTo(0, 185); ctx.lineTo(110, 130); ctx.lineTo(180, 180); ctx.lineTo(260, 120); ctx.lineTo(320, 185); ctx.lineTo(320, 240); ctx.lineTo(0, 240); ctx.fill();
  } else {
    ctx.fillStyle = '#d9c7a4'; ctx.fillRect(0, 0, 320, 240);
    ctx.fillStyle = '#3d2b23'; ctx.beginPath(); ctx.ellipse(160, 112, 60, 74, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#c58e66'; ctx.beginPath(); ctx.ellipse(160, 128, 44, 58, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#2a1a14'; ctx.beginPath(); ctx.ellipse(160, 82, 52, 34, 0, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#1b1410'; ctx.fillRect(196, 92, 34, 6); ctx.fillRect(210, 98, 12, 30);
    ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.beginPath(); ctx.arc(142, 122, 5, 0, 7); ctx.arc(178, 122, 5, 0, 7); ctx.fill();
  }
  // canvas texture grain
  addNoise(ctx, 320, 240, 14, 300 + index);
  ctx.strokeStyle = 'rgba(30,22,16,0.25)'; ctx.lineWidth = 6; ctx.strokeRect(3, 3, 314, 234);
  const tex = finish(c, { repeat: false });
  cache.set(key, tex);
  return tex;
}

const FACADE_STYLES = {
  glassBlue: { frame: '#1d2a35', frame2: '#2b3e4e', glassA: '#6c96b3', glassB: '#1c3a51', spandrel: '#243747', mullion: '#15222c', band: '#334c5e', lit: ['#ffd596', '#c8e6ff', '#ffe9bf'] },
  glassTeal: { frame: '#173034', frame2: '#254a4e', glassA: '#65a4a6', glassB: '#143a42', spandrel: '#1f3f42', mullion: '#10272a', band: '#2a5558', lit: ['#ffe0a8', '#c6f0ff'] },
  darkGold: { frame: '#121419', frame2: '#232733', glassA: '#5b6577', glassB: '#101319', spandrel: '#171a21', mullion: '#0b0c10', band: '#8e6a2e', lit: ['#ffd38c', '#ffe9c0', '#9fc5e8'] },
  corporate: { frame: '#aaa597', frame2: '#c5c0b3', glassA: '#6b879a', glassB: '#22394a', spandrel: '#8e897d', mullion: '#6c675d', band: '#9a9487', lit: ['#ffe0a3', '#d3e8f7'] },
  classic: { frame: '#c2b69e', frame2: '#d8ccb4', glassA: '#6f8b99', glassB: '#263b46', spandrel: '#ab9f88', mullion: '#8a7e68', band: '#b3a68c', lit: ['#ffdca2', '#f5e6c8'] },
  residential: { frame: '#b59b80', frame2: '#c9b198', glassA: '#6e8c9e', glassB: '#263c4a', spandrel: '#9f856c', mullion: '#6e5a48', band: '#c2aa90', lit: ['#ffd08a', '#ffe5ba', '#c7e0f2'] },
  hospital: { frame: '#cfd4d3', frame2: '#e5e8e6', glassA: '#7fa2ad', glassB: '#315160', spandrel: '#b4bfbf', mullion: '#7d8f92', band: '#aab7b8', lit: ['#ffe4b0', '#ccecff', '#e9f8ff'] },
  hotel: { frame: '#6d5d4b', frame2: '#8b7760', glassA: '#6d8b9e', glassB: '#233b4c', spandrel: '#5c4f41', mullion: '#3e352c', band: '#9b8465', lit: ['#ffcf87', '#ffe3b3'] },
  dark: { frame: '#1a1c21', frame2: '#2c2f37', glassA: '#4d5564', glassB: '#121419', spandrel: '#20232a', mullion: '#0e0f12', band: '#3a3e48', lit: ['#ffd18a', '#bfe0ff'] },
};

export function createFacadeTextures(styleName, cols, floors, seed = 1, opts = {}) {
  const s = FACADE_STYLES[styleName] || FACADE_STYLES.corporate;
  const W = opts.width || 512;
  const H = opts.height || Math.min(1024, Math.max(512, Math.round(256 + floors * 22)));
  const c = createCanvas(W, H);
  const e = createCanvas(W, H);
  const ctx = c.getContext('2d');
  const ectx = e.getContext('2d');
  const rnd = mulberry32(seed + 13);
  ectx.fillStyle = '#000';
  ectx.fillRect(0, 0, W, H);
  const base = ctx.createLinearGradient(0, 0, 0, H);
  base.addColorStop(0, s.frame2);
  base.addColorStop(1, s.frame);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, W, H);
  const cw = W / cols, ch = H / floors;
  const isGlass = styleName.startsWith('glass') || styleName === 'darkGold' || styleName === 'dark';
  const marginX = isGlass ? cw * 0.045 : cw * 0.18;
  const marginTop = isGlass ? ch * 0.06 : ch * 0.2;
  const marginBottom = isGlass ? ch * 0.24 : ch * 0.3;

  for (let f = 0; f < floors; f++) {
    const y = f * ch;
    // floor spandrel band
    ctx.fillStyle = isGlass ? s.spandrel : s.frame;
    ctx.fillRect(0, y, W, ch);
    // horizontal architectural band
    const bandEvery = isGlass ? 4 : 3;
    if (f % bandEvery === 0) {
      ctx.fillStyle = s.band;
      ctx.fillRect(0, y, W, Math.max(2, ch * 0.07));
      ctx.fillStyle = 'rgba(0,0,0,0.24)';
      ctx.fillRect(0, y + Math.max(2, ch * 0.07), W, Math.max(1, ch * 0.03));
    }
    for (let ccol = 0; ccol < cols; ccol++) {
      const x = ccol * cw;
      const lit = rnd() < (opts.litChance ?? 0.34);
      const cool = rnd() < 0.22;
      const wx = x + marginX, wy = y + marginTop, ww = cw - marginX * 2, wh = ch - marginTop - marginBottom;
      // recess shadow
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.fillRect(wx - 2, wy - 2, ww + 4, wh + 4);
      // window glass gradient (sky reflection)
      const g = ctx.createLinearGradient(wx, wy, wx + ww * 0.4, wy + wh);
      g.addColorStop(0, s.glassA);
      g.addColorStop(0.45, s.glassB);
      g.addColorStop(1, lit ? (cool ? '#dcecff' : '#ffdda1') : s.glassB);
      ctx.fillStyle = g;
      ctx.fillRect(wx, wy, ww, wh);
      // reflection streaks
      ctx.save();
      ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip();
      ctx.globalAlpha = 0.16;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.moveTo(wx - ww * 0.2, wy + wh); ctx.lineTo(wx + ww * 0.5, wy); ctx.lineTo(wx + ww * 0.75, wy); ctx.lineTo(wx + ww * 0.05, wy + wh); ctx.fill();
      ctx.globalAlpha = 1;
      // curtains / blinds on some windows
      if (rnd() < 0.35) {
        ctx.fillStyle = lit ? 'rgba(255,255,255,0.22)' : 'rgba(190,185,170,0.2)';
        const blindDrop = wh * (0.2 + rnd() * 0.5);
        ctx.fillRect(wx, wy, ww, blindDrop);
        ctx.fillStyle = 'rgba(0,0,0,0.16)';
        for (let l = wy; l < wy + blindDrop; l += 5) ctx.fillRect(wx, l, ww, 1);
      }
      // silhouettes of plants/furniture in lit windows
      if (lit && !cool && rnd() < 0.28) {
        ctx.fillStyle = 'rgba(40,25,15,0.45)';
        ctx.fillRect(wx + ww * (0.1 + rnd() * 0.5), wy + wh * 0.62, ww * 0.18, wh * 0.38);
      }
      ctx.restore();
      // mullions
      ctx.fillStyle = s.mullion;
      ctx.fillRect(wx + ww * 0.5 - cw * 0.012, wy, cw * 0.024, wh);
      if (wh > 18) ctx.fillRect(wx, wy + wh * 0.52, ww, Math.max(1, ch * 0.02));
      if (!isGlass) {
        // sill
        ctx.fillStyle = s.frame2;
        ctx.fillRect(wx - 4, wy + wh, ww + 8, Math.max(2, ch * 0.055));
        ctx.fillStyle = 'rgba(0,0,0,0.2)';
        ctx.fillRect(wx - 4, wy + wh + Math.max(2, ch * 0.055), ww + 8, 2);
      }
      if (styleName === 'residential' || styleName === 'hotel') {
        // balcony slab + railing
        const by = wy + wh + 2;
        ctx.fillStyle = s.frame2;
        ctx.fillRect(x + 1, by, cw - 2, Math.max(3, ch * 0.075));
        ctx.fillStyle = 'rgba(20,20,22,0.7)';
        ctx.fillRect(x + cw * 0.06, by - ch * 0.3, cw * 0.88, Math.max(2, ch * 0.04));
        for (let b = 0; b < 6; b++) ctx.fillRect(x + cw * 0.08 + b * cw * 0.16, by - ch * 0.3, Math.max(1, cw * 0.018), ch * 0.3);
      }
      if (lit) {
        // emissive window on separate map
        const eg = ectx.createLinearGradient(wx, wy, wx, wy + wh);
        const warm = cool ? ['#d9efff', '#86b3d9'] : ['#ffe4ac', rnd() < 0.5 ? '#ffc36a' : '#ffd58b'];
        eg.addColorStop(0, warm[0]);
        eg.addColorStop(0.55, warm[1]);
        eg.addColorStop(1, warm[1]);
        ectx.fillStyle = eg;
        ectx.fillRect(wx, wy, ww, wh);
        if (rnd() < 0.5) {
          ectx.fillStyle = 'rgba(0,0,0,0.45)';
          ectx.fillRect(wx, wy, ww * (0.15 + rnd() * 0.2), wh);
          ectx.fillRect(wx + ww * 0.78, wy, ww * 0.22, wh);
        }
        ectx.fillStyle = '#000';
        ectx.fillRect(wx + ww * 0.5 - cw * 0.012, wy, cw * 0.024, wh);
      } else {
        // faint ambient emission from dim rooms, so towers don't look dead
        ectx.fillStyle = cool ? 'rgba(40,60,80,0.25)' : 'rgba(80,52,25,0.2)';
        ectx.fillRect(wx, wy, ww, wh);
      }
    }
    // vertical shading at floor line
    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    ctx.fillRect(0, y + ch - 2, W, 2);
  }
  // vertical piers at edges (3D relief suggestion)
  if (!isGlass) {
    ctx.fillStyle = 'rgba(0,0,0,0.13)';
    ctx.fillRect(0, 0, 6, H); ctx.fillRect(W - 6, 0, 6, H);
  }
  const map = finish(c, { repeat: false, aniso: true });
  const emissiveMap = finish(e, { repeat: false, aniso: true });
  return { map, emissiveMap };
}

export function getFacadeStyleNames() { return Object.keys(FACADE_STYLES); }

// ---- Sign / text helpers ------------------------------------------------------
const signCache = new Map();
export function createSignTexture(text, opts = {}) {
  const key = JSON.stringify([text, opts]);
  if (signCache.has(key)) return signCache.get(key);
  const W = opts.width || 1024, H = opts.height || 256;
  const c = createCanvas(W, H);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, W, H);
  if (opts.bg) {
    ctx.fillStyle = opts.bg;
    const r = opts.radius ?? 18;
    ctx.beginPath(); ctx.roundRect(0, 0, W, H, r); ctx.fill();
  }
  if (opts.border) {
    ctx.strokeStyle = opts.border; ctx.lineWidth = opts.borderWidth || 8;
    ctx.beginPath(); ctx.roundRect(8, 8, W - 16, H - 16, opts.radius ?? 14); ctx.stroke();
  }
  if (opts.glow) { ctx.shadowColor = opts.glow; ctx.shadowBlur = opts.glowBlur ?? 26; }
  const weight = opts.weight || 800;
  const family = opts.font || '"Barlow Condensed", "Arial Narrow", Impact, sans-serif';
  const size = opts.size || Math.floor(H * 0.62);
  ctx.font = `${opts.italic ? 'italic ' : ''}${weight} ${size}px ${family}`;
  ctx.textAlign = opts.align || 'center';
  ctx.textBaseline = 'middle';
  const x = opts.align === 'left' ? (opts.padX || 40) : W / 2;
  const y = opts.sub ? H * 0.43 : H * 0.52;
  if (opts.stroke) {
    ctx.strokeStyle = opts.stroke; ctx.lineWidth = opts.strokeWidth || 8;
    ctx.lineJoin = 'round';
    ctx.strokeText(opts.upper === false ? text : text.toUpperCase(), x, y);
  }
  ctx.fillStyle = opts.fg || '#ffffff';
  ctx.fillText(opts.upper === false ? text : text.toUpperCase(), x, y);
  ctx.shadowBlur = 0;
  if (opts.sub) {
    ctx.font = `${opts.subWeight || 600} ${opts.subSize || Math.floor(H * 0.2)}px "Inter", "Arial", sans-serif`;
    ctx.fillStyle = opts.subColor || opts.fg || '#ffffff';
    ctx.globalAlpha = 0.82;
    ctx.fillText(opts.sub, x, H * 0.78);
    ctx.globalAlpha = 1;
  }
  if (opts.accent) {
    ctx.fillStyle = opts.accent;
    ctx.fillRect(W * 0.5 - 60, H - 20, 120, 6);
  }
  const tex = finish(c, { repeat: false });
  signCache.set(key, tex);
  return tex;
}

export function createNeonSign(text, opts = {}) {
  return createSignTexture(text, {
    bg: opts.bg || 'rgba(8,10,15,0.88)',
    fg: opts.fg || '#ffd27a',
    glow: opts.glow || opts.fg || '#ffb347',
    glowBlur: 22,
    border: opts.border || 'rgba(255,190,90,0.45)',
    borderWidth: 5,
    radius: 16,
    ...opts,
  });
}

export function getTexture(key) {
  return cache.get(key);
}
