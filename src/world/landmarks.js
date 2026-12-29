import * as THREE from 'three';
import { Builder, makeMatrix } from './builder.js';
import { makeSign } from './signs.js';
import { createFacadeTextures, createSignTexture } from '../core/textures.js';
import { createHouseLot } from './houses.js';

const G = 0.16;
const PI = Math.PI;

function addSignBoard(group, text, opts, w, h, x, y, z, ry = 0) {
  const o = { ...opts };
  if (!o.width) o.width = 1024;
  if (!o.height) o.height = Math.max(64, Math.round(1024 * (h / w)));
  const mesh = makeSign(text, o, w, h, x, y, z, ry);
  group.add(mesh);
  return mesh;
}

function colliderLocal(ctx, x1, x2, z1, z2, minY, maxY, tag = 'building') {
  const { block, colliders } = ctx;
  colliders.push({
    minX: block.cx + Math.min(x1, x2), maxX: block.cx + Math.max(x1, x2),
    minZ: block.cz + Math.min(z1, z2), maxZ: block.cz + Math.max(z1, z2),
    minY: G + minY, maxY: G + maxY, tag,
  });
}

function facadeMaterial(ctx, style, cols, floors, seed, opts = {}) {
  const { map, emissiveMap } = createFacadeTextures(style, cols, floors, seed, opts);
  const mat = new THREE.MeshStandardMaterial({
    map, emissiveMap, emissive: 0xffffff,
    emissiveIntensity: opts.dayIntensity ?? 0.04,
    roughness: opts.roughness ?? 0.55,
    metalness: opts.metalness ?? 0.22,
    envMapIntensity: opts.envMapIntensity ?? 1.0,
  });
  mat.name = 'facade:' + (ctx.block.name || 'block');
  mat.userData.dayIntensity = opts.dayIntensity ?? 0.04;
  mat.userData.nightIntensity = opts.nightIntensity ?? 1.55;
  ctx.facadeMats.push(mat);
  return mat;
}

function facadeTuning(style) {
  if (style.startsWith('glass')) return { roughness: 0.22, metalness: 0.5, envMapIntensity: 1.35, nightIntensity: 1.5 };
  if (style === 'darkGold' || style === 'dark') return { roughness: 0.28, metalness: 0.55, envMapIntensity: 1.3, nightIntensity: 1.45 };
  if (style === 'residential' || style === 'hotel' || style === 'classic') return { roughness: 0.78, metalness: 0.05, envMapIntensity: 0.55, nightIntensity: 1.75 };
  return { roughness: 0.66, metalness: 0.12, envMapIntensity: 0.75, nightIntensity: 1.55 };
}

function dashLightBox(group, text, opts, w, h, x, y, z, ry = 0) {
  return addSignBoard(group, text, { ...opts }, w, h, x, y, z, ry);
}

// ---------------------------------------------------------------------------
// Towers & landmarks
// ---------------------------------------------------------------------------
export function buildTower(ctx) {
  const { block, parent, M, rng } = ctx;
  const style = block.style === 'classical' ? 'classic' : block.style;
  const { cx, cz } = block;
  const group = new THREE.Group();
  group.position.set(cx, G, cz);
  parent.add(group);
  const b = new Builder();
  const w = block.w, d = block.d, height = block.height, zc = -1.25;
  const lobbyH = 5.2;
  const zfP = zc + d / 2 + 0.42;
  const xR = w / 2 + 0.42;
  const cols = Math.max(5, Math.round(w / 3.15));
  const floors = Math.max(5, Math.round(height / 3.05));
  const seed = Math.floor(rng() * 100000);
  const tune = facadeTuning(style);
  const isGlass = style.startsWith('glass') || style === 'darkGold' || style === 'dark';

  // plaza ---------------------------------------------------------------
  b.plane(28, 28, 0, 0.012, 0, M.pavingDark, { uv: false });
  b.box(26.4, 0.022, 1.5, 0, 0.025, 13.0, M.paving);
  b.box(26.4, 0.022, 1.2, 0, 0.025, -13.0, M.paving);
  b.box(1.2, 0.022, 26, -12.6, 0.025, 0, M.paving);
  b.box(1.2, 0.022, 26, 12.6, 0.025, 0, M.paving);

  // podium ----------------------------------------------------------------
  const podiumMat =
    style === 'classic' || style === 'hospital' ? M.concreteLight :
    style === 'residential' || style === 'hotel' ? M.concrete :
    style === 'glassBlue' || style === 'darkGold' ? M.concreteDark : M.concrete;
  const lobbyGlow = block.name === 'NOVA GALLERIA' || style === 'glassTeal' ? M.shopGlowCool : M.shopGlow;
  b.box(w + 0.84, lobbyH, d + 0.84, 0, lobbyH / 2, zc, podiumMat);
  b.box(w + 1.02, 0.32, d + 1.02, 0, lobbyH - 0.08, zc, style === 'darkGold' ? M.metalDark : M.concreteLight);
  b.box(w + 1.08, 0.2, d + 1.08, 0, lobbyH + 0.1, zc, style === 'darkGold' ? M.brass : M.concrete);
  // plinth
  b.box(w + 0.95, 0.42, d + 0.95, 0, 0.21, zc, M.concreteDark);

  // side ground-floor glazing
  for (const sx of [-1, 1]) {
    const gl = Math.min(d * 0.62, 9.5);
    b.box(0.08, 2.85, gl, sx * (xR + 0.02), 1.98, zc + 0.4, lobbyGlow);
    for (let i = 0; i <= 4; i++) b.box(0.14, 3.0, 0.1, sx * (xR + 0.08), 1.98, zc + 0.4 - gl / 2 + (i / 4) * gl, M.metalDark);
    b.box(0.16, 0.12, gl + 0.2, sx * (xR + 0.08), 3.43, zc + 0.4, M.metalDark);
    b.box(0.16, 0.12, gl + 0.2, sx * (xR + 0.08), 0.55, zc + 0.4, M.metalDark);
  }
  // front glazing
  const glassW = w / 2 - 2.25;
  for (const sx of [-1, 1]) {
    const gx = sx * (1.7 + glassW / 2);
    b.box(glassW, 2.85, 0.08, gx, 1.98, zfP + 0.02, lobbyGlow);
    const n = Math.max(2, Math.round(glassW / 2.3));
    for (let i = 0; i <= n; i++) b.box(0.1, 3.05, 0.16, gx - glassW / 2 + (i / n) * glassW, 1.98, zfP + 0.08, M.metalDark);
    b.box(glassW + 0.2, 0.13, 0.18, gx, 3.43, zfP + 0.08, M.metalDark);
    b.box(glassW + 0.2, 0.14, 0.18, gx, 0.56, zfP + 0.08, M.metalDark);
  }
  // entrance doors
  for (const sx of [-1, 1]) {
    b.box(1.15, 2.85, 0.1, sx * 0.63, 1.98, zfP + 0.035, M.shopGlowCool);
    b.box(0.06, 2.9, 0.14, sx * 0.03, 1.98, zfP + 0.1, M.metalDark);
    b.box(1.3, 0.1, 0.16, sx * 0.63, 3.45, zfP + 0.1, M.metalDark);
    b.cyl(0.035, 0.035, 0.62, 8, sx * 0.24, 1.9, zfP + 0.15, M.brass);
    b.box(0.07, 0.07, 0.16, sx * 0.24, 2.17, zfP + 0.1, M.brass);
    b.box(0.07, 0.07, 0.16, sx * 0.24, 1.63, zfP + 0.1, M.brass);
  }
  b.box(1.1, 0.06, 0.7, 0, 0.47, zfP + 0.35, M.concreteLight);
  // canopy
  b.box(5.8, 0.16, 2.6, 0, 3.6, zfP + 1.25, M.metalDark);
  b.box(5.8, 0.09, 0.08, 0, 3.55, zfP + 2.52, M.bulbWarm);
  for (const sx of [-1, 1]) {
    b.box(0.08, 0.07, 2.4, sx * 2.72, 3.55, zfP + 1.25, M.bulbWarm);
    b.box(0.1, 3.55, 0.1, sx * 2.72, 1.775, zfP + 2.35, M.metalDark);
  }
  // accent strip below the sign
  const accentMat = block.accent === '#6fd4ff' || block.accent === '#67f0e2' || block.accent === '#7db4ff' ? M.neonCyan :
    block.accent === '#ff5ccf' ? M.bulbNeon : M.neonAmber;
  b.box(Math.min(w * 0.62, 13.4), 0.075, 0.08, 0, 3.86, zfP + 0.14, accentMat);

  // tower shaft ------------------------------------------------------------
  const shaftMat = facadeMaterial(ctx, style, cols, floors, seed, tune);
  const topY = lobbyH + height;
  b.box(w, height, d, 0, lobbyH + height / 2, zc, shaftMat);
  // corner piers
  const pierMat = style === 'darkGold' ? M.metalDark : style === 'classic' || style === 'hospital' ? M.concreteLight : podiumMat;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    b.box(0.46, height, 0.46, sx * (w / 2 - 0.23), lobbyH + height / 2, zc + sz * (d / 2 - 0.23), pierMat);
  }
  // ledges / belt courses
  const bandStep = 4;
  const floorH = height / floors;
  for (let f = bandStep; f < floors; f += bandStep) {
    const y = lobbyH + f * floorH;
    if (y > topY - 1) break;
    b.box(w + 0.34, 0.2, d + 0.34, 0, y, zc, style === 'darkGold' ? M.brass : style === 'classic' || style === 'hospital' ? M.concreteLight : M.concrete);
  }
  b.box(w + 0.72, 0.36, d + 0.72, 0, topY + 0.08, zc, style === 'darkGold' ? M.brass : M.concrete);

  // crown ------------------------------------------------------------------
  let crownAdd = 6;
  let signY = 4.48, signZ = zfP + 0.19, signH = 1.12, signW = Math.min(w * 0.64, 13.2);
  if (block.crown === 'spire') {
    const cm = facadeMaterial(ctx, style, Math.max(4, cols - 2), 2, seed + 9, tune);
    b.box(w * 0.62, 5.0, d * 0.62, 0, topY + 2.7, zc, cm);
    b.box(w * 0.68, 0.26, d * 0.68, 0, topY + 5.28, zc, M.metalDark);
    b.cyl(0.08, 0.52, 14, 8, 0, topY + 12.4, zc, M.steel);
    for (let i = 0; i < 3; i++) b.cyl(0.3 - i * 0.07, 0.34 - i * 0.07, 0.22, 8, 0, topY + 6.6 + i * 2.6, zc, M.metalDark);
    b.sphere(0.26, 0, topY + 19.5, zc, M.lampRed, { ws: 8, hs: 6 });
    crownAdd = 20;
  } else if (block.crown === 'steps') {
    const c1 = facadeMaterial(ctx, style, Math.max(4, cols - 2), 2, seed + 11, tune);
    const c2 = facadeMaterial(ctx, style, Math.max(3, cols - 4), 2, seed + 12, tune);
    b.box(w * 0.78, 3.6, d * 0.78, 0, topY + 1.95, zc, c1);
    b.box(w * 0.82, 0.24, d * 0.82, 0, topY + 3.82, zc, M.concreteLight);
    b.box(w * 0.52, 3.2, d * 0.52, 0, topY + 3.9 + 1.6, zc, c2);
    b.box(w * 0.56, 0.24, d * 0.56, 0, topY + 7.1, zc, podiumMat);
    // rooftop plant
    b.box(2.4, 1.25, 1.8, w * 0.14, topY + 7.85, zc - 0.5, M.metal);
    b.cyl(0.32, 0.32, 1.9, 10, -w * 0.17, topY + 8.2, zc - 0.4, M.metalDark);
    b.cyl(0.45, 0.45, 0.12, 10, -w * 0.17, topY + 9.16, zc - 0.4, M.plasticDark);
    b.cyl(0.04, 0.07, 7.0, 6, 0, topY + 10.7, zc, M.metal);
    b.sphere(0.18, 0, topY + 14.25, zc, M.lampRed, { ws: 8, hs: 6 });
    crownAdd = 15;
  } else if (block.crown === 'moreno') {
    const c1 = facadeMaterial(ctx, 'darkGold', Math.max(4, cols - 2), 2, seed + 21, tune);
    const c2 = facadeMaterial(ctx, 'dark', Math.max(3, cols - 4), 2, seed + 22, tune);
    b.box(w * 0.72, 6.0, d * 0.72, 0, topY + 3.1, zc, c1);
    b.box(w * 0.75, 0.26, d * 0.75, 0, topY + 6.2, zc, M.brass);
    b.box(w * 0.42, 4.6, d * 0.42, 0, topY + 6.3 + 2.3, zc, c2);
    b.box(w * 0.45, 0.3, d * 0.45, 0, topY + 11.05, zc, M.brass);
    // two sweeping gold fins on the front corners
    for (const sx of [-1, 1]) {
      b.box(0.34, height + 9.5, 1.25, sx * (w / 2 + 0.12), lobbyH + (height + 9.5) / 2 - 0.5, zc + d / 2 - 0.4, M.brass);
      b.box(0.5, 0.7, 1.6, sx * (w / 2 + 0.12), topY + 9.0, zc + d / 2 - 0.4, M.brass, { rx: -0.35 });
      b.sphere(0.2, sx * (w / 2 + 0.12), topY + 9.5, zc + d / 2 - 0.2, M.lampRed, { ws: 8, hs: 6 });
    }
    b.cyl(0.05, 0.42, 17, 8, 0, topY + 11.3 + 8.5, zc, M.brass);
    for (let i = 0; i < 4; i++) b.cyl(0.32 - i * 0.06, 0.36 - i * 0.06, 0.3, 8, 0, topY + 12.2 + i * 2.6, zc, M.metalDark);
    b.sphere(0.28, 0, topY + 29.0, zc, M.lampRed, { ws: 8, hs: 6 });
    crownAdd = 29;
    signW = Math.min(w * 0.66, 13.6);
  } else if (block.crown === 'slant') {
    const c1 = facadeMaterial(ctx, style, Math.max(4, cols - 2), 2, seed + 31, tune);
    b.box(w * 0.8, 3.8, d * 0.8, 0, topY + 2.0, zc, c1);
    b.box(w * 0.98, 0.32, d * 0.98, 0, topY + 4.05, zc, M.glassDark, { rz: 0.14 });
    b.box(w * 0.98, 0.1, 0.3, 0.2, topY + 4.25, zc + d * 0.44, M.steel, { rz: 0.14 });
    b.cyl(0.04, 0.08, 9, 6, w * 0.22, topY + 8.0, zc, M.metal);
    b.sphere(0.17, w * 0.22, topY + 12.6, zc, M.lampRed, { ws: 8, hs: 6 });
    crownAdd = 13;
  } else if (block.crown === 'terrace') {
    const c1 = facadeMaterial(ctx, style, Math.max(4, cols - 2), 1, seed + 41, tune);
    b.box(w * 0.8, 3.0, d * 0.8, 0, topY + 1.65, zc, c1);
    b.box(w * 0.83, 0.2, d * 0.83, 0, topY + 3.22, zc, M.concreteLight);
    const tw = w * 0.76, td = d * 0.76, ty = topY + 3.32;
    // terrace hedges, pergola, water tank
    for (const sx of [-1, 1]) {
      b.box(0.36, 0.35, td, sx * (tw / 2 - 0.2), ty + 0.18, zc, M.concreteLight);
      for (let i = 0; i < 7; i++) b.sphere(0.42, sx * (tw / 2 - 0.2), ty + 0.62, zc - td / 2 + 0.6 + i * ((td - 1.2) / 6), i % 2 ? M.bush : M.leaf2, { ws: 7, hs: 5, scale: [0.8, 0.9, 1.0] });
    }
    for (let i = 0; i < 6; i++) b.box(0.14, 0.16, td * 0.52, -tw * 0.28 + i * (tw * 0.1), ty + 2.25, zc - td * 0.1, M.wood);
    for (const sx of [-1, 1]) b.box(0.18, 2.3, 0.18, sx * tw * 0.32, ty + 1.15, zc - td * 0.34, M.woodDark);
    b.cyl(0.55, 0.55, 1.2, 14, tw * 0.24, ty + 1.6, zc - td * 0.26, M.plasticDark);
    b.box(2.2, 1.1, 1.6, -tw * 0.16, ty + 0.55, zc - td * 0.25, M.metal);
    b.cyl(0.32, 0.32, 1.3, 10, tw * 0.05, ty + 0.65, zc - td * 0.3, M.metalDark);
    b.cyl(0.04, 0.06, 5.5, 6, 0, ty + 5.0, zc - td * 0.3, M.metal);
    crownAdd = 9;
  } else if (block.crown === 'sign') {
    const c1 = facadeMaterial(ctx, style, Math.max(4, cols - 2), 1, seed + 51, tune);
    b.box(w * 0.8, 2.6, d * 0.8, 0, topY + 1.45, zc, c1);
    b.box(w * 0.84, 0.22, d * 0.84, 0, topY + 2.86, zc, M.concreteLight);
    // rooftop sign frame
    for (const sx of [-1, 1]) {
      b.box(0.18, 3.6, 0.18, sx * 3.8, topY + 4.6, zc + d * 0.2, M.metalDark);
      b.box(0.18, 1.6, 2.0, sx * 3.8, topY + 3.2, zc + d * 0.2 - 1.0, M.metalDark, { rx: 0.5 });
    }
    b.box(8.6, 2.5, 0.22, 0, topY + 5.4, zc + d * 0.2, M.plasticDark);
    // equipment
    b.box(2.6, 1.3, 1.8, -w * 0.12, topY + 3.4, zc - d * 0.12, M.metal);
    b.cyl(0.55, 0.55, 1.25, 14, w * 0.2, topY + 3.4, zc - d * 0.2, M.plasticDark);
    const roofSignText = block.name.includes('HOSPITAL') ? 'NOVA GENERAL' : 'NOVA CITY POLICE';
    addSignBoard(group, roofSignText, {
      bg: block.name.includes('POLICE') ? '#0f2238' : '#a51f24', fg: '#ffffff', border: 'rgba(255,255,255,0.5)',
      width: 1024, height: 300, size: 122, glow: block.accent, radius: 8,
    }, 8.2, 2.3, 0, topY + 5.4, zc + d * 0.2 + 0.13);
    crownAdd = 8;
  }

  // classical portico + dome (City Hall) -----------------------------------
  let domed = false;
  if (block.crown === 'dome') {
    domed = true;
    const pz = zfP + 1.15;
    const colH = 9.7;
    const nCols = 6;
    for (let i = 0; i < nCols; i++) {
      const px = -w * 0.36 + (i / (nCols - 1)) * w * 0.72;
      b.box(1.05, 0.32, 1.05, px, 0.16, pz, M.concreteLight);
      b.cyl(0.38, 0.44, 0.24, 12, px, 0.44, pz, M.concreteLight);
      b.cyl(0.34, 0.38, colH - 0.85, 14, px, 0.56 + (colH - 0.85) / 2, pz, M.trimWhite);
      for (let k = 0; k < 9; k++) b.cyl(0.385, 0.385, 0.035, 14, px, 1.3 + k * 0.9, pz, M.trimCream);
      b.cyl(0.4, 0.33, 0.2, 12, px, colH - 0.08, pz, M.concreteLight);
      b.box(1.15, 0.22, 1.15, px, colH + 0.08, pz, M.concreteLight);
    }
    // entablature and pediment
    b.box(w * 0.88, 0.78, 2.85, 0, colH + 0.56, pz - 0.15, M.concreteLight);
    b.box(w * 0.9, 0.16, 3.02, 0, colH + 0.17, pz - 0.15, M.trimWhite);
    const zbk = pz + 1.22, zfr = pz + 1.25, pedBase = colH + 0.95, pedTop = colH + 3.25;
    const hw = w * 0.44;
    b.addTriangle([[-hw, pedBase, zfr], [hw, pedBase, zfr], [0, pedTop, zfr]], M.concreteLight, [0, 0, 1, 0, 0.5, 1]);
    b.addTriangle([[hw, pedBase, zbk], [-hw, pedBase, zbk], [0, pedTop, zbk]], M.concrete, [0, 0, 1, 0, 0.5, 1]);
    b.addQuad([[-hw, pedBase, zfr], [0, pedTop, zfr], [0, pedTop, zbk], [-hw, pedBase, zbk]], M.concrete, { uv: [0, 0, 0.5, 1, 0.5, 1, 0, 0] });
    b.addQuad([[0, pedTop, zfr], [hw, pedBase, zfr], [hw, pedBase, zbk], [0, pedTop, zbk]], M.concreteLight, { uv: [0.5, 1, 1, 0, 1, 0, 0.5, 1] });
    // pediment relief
    b.cyl(0.62, 0.62, 0.18, 18, 0, pedBase + 1.15, zfr + 0.12, M.brass, { rx: PI / 2 });
    b.cyl(0.42, 0.42, 0.2, 18, 0, pedBase + 1.15, zfr + 0.15, M.concreteLight, { rx: PI / 2 });
    // steps
    for (let i = 0; i < 5; i++) {
      const sh = 0.95 - i * 0.19;
      b.box(18.5 + i * 0.7, sh, 0.48, 0, sh / 2, pz + 0.9 + i * 0.46, i % 2 ? M.concreteLight : M.concrete);
    }
    // dome
    const r = Math.min(w, d) * 0.255;
    const db = topY + 0.26;
    b.cyl(r + 0.7, r + 0.85, 0.6, 20, 0, db + 0.3, zc, M.concreteLight);
    b.cyl(r, r, 3.2, 20, 0, db + 0.6 + 1.6, zc, M.concrete);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * PI * 2;
      b.box(0.22, 3.0, 0.22, Math.cos(a) * (r + 0.08), db + 2.2, zc + Math.sin(a) * (r + 0.08), M.trimWhite);
    }
    b.cyl(r + 0.25, r + 0.25, 0.28, 20, 0, db + 3.86, zc, M.copper);
    const dome = new THREE.SphereGeometry(r, 20, 10, 0, PI * 2, 0, PI / 2);
    b.addGeometry(dome, M.copper, makeMatrix(0, db + 3.95, zc));
    dome.dispose();
    b.cyl(0.22, 0.42, 1.5, 10, 0, db + 3.95 + r + 0.7, zc, M.copper);
    b.cyl(0.16, 0.46, 0.75, 10, 0, db + 3.95 + r + 1.8, zc, M.copper);
    b.sphere(0.26, 0, db + 3.95 + r + 2.45, zc, M.brass, { ws: 10, hs: 8 });
    b.sphere(0.15, 0, db + 3.95 + r + 3.0, zc, M.brass, { ws: 8, hs: 6 });
    crownAdd = 14;
    signY = colH + 1.42; signZ = zfr + 0.22; signW = Math.min(8.6, w * 0.36); signH = 1.08;
  }

  // roof details for the remaining crowns
  if (!domed) {
    for (const sx of [-1, 1]) {
      b.box(1.45, 0.85, 1.1, sx * (w * 0.27), topY + 0.95, zc + d * 0.26, M.metal);
      b.cyl(0.3, 0.3, 0.08, 10, sx * (w * 0.27), topY + 1.39, zc + d * 0.26, M.metalDark);
    }
  }

  // building sign ----------------------------------------------------------
  const signSize = block.name.length > 17 ? 86 : block.name.length > 13 ? 100 : 118;
  addSignBoard(group, block.name, {
    bg: '#0c1118', fg: '#f5eddc', accent: block.accent, border: 'rgba(255,255,255,0.2)',
    width: 1024, height: Math.max(96, Math.round(1024 * (signH / signW))), size: signSize, radius: 10, borderWidth: 4, padX: 36,
  }, signW, signH, 0, signY, signZ);

  // plaza dressing ---------------------------------------------------------
  const planterX = w / 2 - 0.35;
  for (const sx of [-1, 1]) {
    const px = sx * planterX, pz = zfP + 2.55;
    if (Math.abs(px) + 1.2 > 13.6) continue;
    b.box(2.3, 0.62, 1.1, px, 0.31, pz, M.concrete);
    b.box(2.16, 0.06, 0.96, px, 0.62, pz, M.soil);
    for (let i = 0; i < 5; i++) b.sphere(0.38, px - 0.84 + i * 0.42, 0.88, pz, i % 2 ? M.bush : M.leaf2, { ws: 7, hs: 5, scale: [1, 0.88, 1] });
    for (let i = 0; i < 4; i++) b.sphere(0.08, px - 0.7 + i * 0.46, 1.12 + (i % 2) * 0.06, pz + 0.2, [M.flowerRed, M.flowerYellow, M.flowerWhite][i % 3], { ws: 6, hs: 4 });
    colliderLocal(ctx, px - 1.18, px + 1.18, pz - 0.58, pz + 0.58, 0, 1.2, 'planter');
  }
  // bollards along the kerb
  for (const bx of [-10.5, -5.2, 5.2, 10.5]) {
    b.cyl(0.11, 0.13, 0.95, 8, bx, 0.475, 13.1, M.metalDark);
    b.cyl(0.14, 0.14, 0.08, 8, bx, 0.97, 13.1, M.brass);
  }

  b.build(group, { castShadow: true, receiveShadow: true });
  colliderLocal(ctx, -w / 2 - 0.55, w / 2 + 0.55, zc - d / 2 - 0.55, zc + d / 2 + 0.55, 0, topY + crownAdd, 'tower');
  ctx.towerGroup = group;
}

// ---------------------------------------------------------------------------
// Harbor Logistics warehouse
// ---------------------------------------------------------------------------
function addContainer(b, M, x, z, ry, mat, stack = 0) {
  // 2.5w x 2.6h x 5.8l, local length along z before rotation
  const y = 0.14 + 1.3 + stack * 2.62;
  const c = Math.cos(ry), s = Math.sin(ry);
  const P = (lx, lz) => [x + lx * c + lz * s, z - lx * s + lz * c];
  b.box(2.5, 2.6, 5.8, x, y, z, mat, { ry });
  // corrugated side ribs
  for (const side of [-1, 1]) {
    for (let i = 0; i < 11; i++) {
      const [wx, wz] = P(side * 1.27, -2.65 + i * 0.53);
      b.box(0.06, 2.32, 0.13, wx, y, wz, mat, { ry });
    }
  }
  // door end with lock bars (+z local)
  const [dx, dz] = P(0, 2.92);
  b.box(2.24, 2.36, 0.07, dx, y, dz, mat, { ry });
  for (const lx of [-0.86, -0.3, 0.3, 0.86]) {
    const [bx, bz] = P(lx, 2.97);
    b.box(0.05, 2.3, 0.06, bx, y, bz, M.metal, { ry });
  }
  const [hx, hz] = P(0.6, 3.01);
  b.box(0.1, 0.2, 0.08, hx, y - 0.1, hz, M.metalDark, { ry });
  // corner castings
  for (const lx of [-1, 1]) for (const lz of [-1, 1]) {
    const [cx, cz] = P(lx * 1.17, lz * 2.82);
    b.box(0.22, 0.24, 0.24, cx, y - 1.19, cz, M.metalDark, { ry });
    b.box(0.22, 0.24, 0.24, cx, y + 1.19, cz, M.metalDark, { ry });
  }
  b.box(2.54, 0.15, 5.84, x, y + 1.3, z, mat, { ry });
  b.box(2.54, 0.15, 5.84, x, y - 1.3, z, mat, { ry });
}

export function buildWarehouse(ctx) {
  const { block, parent, M, rng } = ctx;
  const { cx, cz } = block;
  const group = new THREE.Group();
  group.position.set(cx, G, cz);
  parent.add(group);
  const b = new Builder();

  b.plane(28, 28, 0, 0.012, 0, M.pavingDark, { uv: false });
  b.box(27.4, 0.02, 0.35, 0, 0.03, 8.3, M.paintYellow);
  b.box(27.4, 0.02, 0.35, 0, 0.03, -8.3, M.paintYellow);

  // main shed
  const w = 20, d = 13.5, zc = -3.25, h = 9.2;
  b.box(w, 1.5, d, 0, 0.75, zc, M.brickFaded);
  b.box(w, h - 1.5, d, 0, 1.5 + (h - 1.5) / 2, zc, M.metalPanelBlue);
  // pilasters
  for (let i = -2; i <= 2; i++) b.box(0.36, h, 0.3, i * 4.9, h / 2, zc + d / 2 + 0.04, M.metalDark);
  // roof
  b.box(w + 0.7, 0.25, d + 0.7, 0, h + 0.12, zc, M.metalPanel);
  b.box(w + 0.9, 0.36, 0.24, 0, h + 0.02, zc + d / 2 + 0.35, M.metalDark);
  for (let i = 0; i < 4; i++) b.box(3.2, 0.12, 1.8, -6.9 + i * 4.6, h + 0.32, zc - 1.8, M.shopGlowCool, { rx: -0.06 });
  // roll-up doors
  for (let i = 0; i < 3; i++) {
    const dx = -6.2 + i * 6.2;
    b.box(4.45, 4.95, 0.2, dx, 2.6, zc + d / 2 + 0.09, M.metalDark);
    b.box(4.15, 4.7, 0.12, dx, 2.55, zc + d / 2 + 0.16, M.metalPanel, { uvScale: [1, 1] });
    for (let k = 0; k < 11; k++) b.box(4.12, 0.055, 0.06, dx, 0.35 + k * 0.43, zc + d / 2 + 0.23, M.metalDark);
    for (const s of [-1, 1]) b.box(0.24, 0.45, 0.35, dx + s * 2.15, 0.5, zc + d / 2 + 0.3, M.rubber);
    b.box(4.5, 0.25, 0.55, dx, 5.18, zc + d / 2 + 0.4, M.metalDark);
  }
  // office strip and windows
  for (const wx of [-8.7, 8.7]) {
    b.box(1.5, 1.8, 0.12, wx, 6.5, zc + d / 2 + 0.08, M.glassDark);
    for (let k = 0; k < 3; k++) b.box(0.06, 1.8, 0.16, wx - 0.72 + k * 0.72, 6.5, zc + d / 2 + 0.13, M.metalDark);
  }
  // roof vents / AC
  for (const vx of [-7.5, -2.5, 3, 7.5]) {
    b.cyl(0.32, 0.38, 1.15, 10, vx, h + 0.85, zc - 3.2, M.metal);
    b.cyl(0.55, 0.55, 0.16, 10, vx, h + 1.48, zc - 3.2, M.metalDark);
  }
  b.box(3.0, 1.4, 2.2, 7.6, h + 0.98, zc + 1.6, M.metal);
  for (let k = 0; k < 3; k++) b.cyl(0.36, 0.36, 0.06, 10, 6.6 + k * 0.95, h + 1.7, zc + 2.72, M.metalDark, { rx: PI / 2 });
  // downpipes
  for (const sx of [-10.15, 10.15]) {
    b.cyl(0.1, 0.1, h, 8, sx, h / 2, zc + d / 2 + 0.17, M.metalDark);
  }
  // water tank on stand
  for (const sx of [-0.5, 0.5]) for (const sz of [-0.5, 0.5]) b.box(0.12, 2.1, 0.12, -7.2 + sx, h + 1.3, zc - 5.2 + sz, M.metalDark);
  b.box(1.45, 0.12, 1.45, -7.2, h + 2.38, zc - 5.2, M.metalDark);
  b.cyl(0.75, 0.75, 1.55, 16, -7.2, h + 3.2, zc - 5.2, M.plasticDark);
  b.cyl(0.79, 0.79, 0.1, 16, -7.2, h + 4.0, zc - 5.2, M.metalDark);

  // containers in the yard (sides)
  addContainer(b, M, -12.2, 5.1, 0, M.containerRed, 0);
  addContainer(b, M, -12.2, 5.1, 0, M.containerOchre, 1);
  addContainer(b, M, 12.2, 6.8, 0, M.containerGreen, 0);
  addContainer(b, M, 12.0, 0.8, 0, M.containerBlue, 0);
  // pallets, barrels and crates
  for (const [px, pz, s] of [[-8.5, 11.3, 1], [-9.6, 11.4, 0.8], [8.4, 11.7, 1], [9.5, 12.0, 0.9]]) {
    b.box(1.3 * s, 0.95 * s, 1.1 * s, px, 0.475 * s, pz, M.cardboard);
    b.box(1.36 * s, 0.08 * s, 1.16 * s, px, 0.96 * s, pz, M.boardWood);
    for (let k = 0; k < 2; k++) b.box(0.12, 0.96 * s, 1.18 * s, px - 0.38 * s + k * 0.76 * s, 0.48 * s, pz, M.woodDark);
  }
  for (const [bx, bz, mat] of [[-10.4, 8.4, M.blueMetal], [-10.4, 9.3, M.redMetal], [-10.9, 8.8, M.blueMetal], [10.6, 9.7, M.yellowMetal], [11.2, 9.1, M.blueMetal]]) {
    b.cyl(0.42, 0.42, 1.15, 12, bx, 0.59, bz, mat);
    b.cyl(0.44, 0.44, 0.06, 12, bx, 1.18, bz, M.metalDark);
    b.cyl(0.44, 0.44, 0.06, 12, bx, 0.05, bz, M.metalDark);
  }
  // drum rings
  for (const [bx, bz] of [[-10.4, 8.4], [-10.4, 9.3], [10.6, 9.7]]) {
    b.cyl(0.43, 0.43, 0.05, 12, bx, 0.78, bz, M.metalDark);
    b.cyl(0.43, 0.43, 0.05, 12, bx, 0.42, bz, M.metalDark);
  }
  // small gatehouse
  b.box(1.7, 2.5, 1.7, -12.0, 1.25, 12.7, M.concrete);
  b.box(1.9, 0.18, 1.9, -12.0, 2.58, 12.7, M.metalDark);
  b.box(1.0, 0.8, 0.08, -12.0, 1.85, 13.57, M.glassDark);
  // tall light poles
  for (const sx of [-9.5, 9.5]) {
    b.cyl(0.1, 0.15, 7.4, 8, sx, 3.7, 11.5, M.metalDark);
    b.box(1.9, 0.14, 0.5, sx, 7.45, 11.15, M.metalDark);
    b.box(1.6, 0.07, 0.4, sx, 7.35, 11.15, M.bulbWhite);
  }

  addSignBoard(group, block.name, {
    bg: '#122236', fg: '#f3e9d2', accent: block.accent, border: 'rgba(255,255,255,0.18)',
    width: 1024, height: 196, size: 114, radius: 8,
  }, 9.6, 1.84, 0, 8.15, zc + d / 2 + 0.32);
  addSignBoard(group, 'STORAGE · FREIGHT · CUSTOMS', {
    bg: 'rgba(10,16,24,0.88)', fg: '#ffbd62', width: 1024, height: 100, size: 54, subSize: 40,
  }, 7.2, 0.7, 0, 6.95, zc + d / 2 + 0.34);

  b.build(group, { castShadow: true, receiveShadow: true });
  colliderLocal(ctx, -w / 2 - 0.2, w / 2 + 0.2, zc - d / 2 - 0.2, zc + d / 2 + 0.2, 0, h + 4.5, 'warehouse');
  colliderLocal(ctx, -13.5, -10.9, 2.1, 8.1, 0, 5.4, 'container');
  colliderLocal(ctx, 10.9, 13.5, 3.8, 9.8, 0, 3.0, 'container');
  colliderLocal(ctx, 10.7, 13.3, -2.1, 3.7, 0, 3.0, 'container');
  colliderLocal(ctx, -10.7, -7.4, 10.6, 12.2, 0, 1.2, 'crates');
  colliderLocal(ctx, 7.5, 10.6, 11.0, 12.9, 0, 1.2, 'crates');
  colliderLocal(ctx, -13.1, -10.9, 11.8, 13.8, 0, 2.7, 'gatehouse');
}

// ---------------------------------------------------------------------------
// Old Steelworks (abandoned factory)
// ---------------------------------------------------------------------------
export function buildFactory(ctx) {
  const { block, parent, M, rng } = ctx;
  const { cx, cz } = block;
  const group = new THREE.Group();
  group.position.set(cx, G, cz);
  parent.add(group);
  const b = new Builder();

  b.plane(28, 28, 0, 0.012, 0, M.pavingDark, { uv: false });
  // cracks, weeds and grime
  for (let i = 0; i < 26; i++) {
    const wx = (rng() - 0.5) * 26, wz = (rng() - 0.5) * 26;
    if (Math.abs(wx) < 10 && wz < 3) continue;
    const s = 0.2 + rng() * 0.4;
    b.sphere(s, wx, s * 0.6, wz, rng() < 0.5 ? M.leafDry : M.bush, { ws: 6, hs: 4, scale: [1, s * 1.8, 1] });
  }
  for (let i = 0; i < 6; i++) b.box(2.4 + rng() * 4, 0.02, 1.4 + rng() * 2.5, (rng() - 0.5) * 20, 0.03, 4 + rng() * 9, M.soil);

  const w = 18, d = 12, zc = -4.2, wallH = 9.2;
  // brick shell
  b.box(w, 1.2, d, 0, 0.6, zc, M.brickDark);
  b.box(w, wallH - 1.2, d, 0, 1.2 + (wallH - 1.2) / 2, zc, M.brick);
  // buttresses
  for (let i = -2; i <= 2; i++) {
    for (const sz of [-1, 1]) {
      b.box(0.55, wallH - 0.5, 0.4, i * 4.3, (wallH - 0.5) / 2, zc + sz * (d / 2 + 0.18), M.brickDark);
      b.box(0.72, 0.35, 0.55, i * 4.3, wallH - 0.4, zc + sz * (d / 2 + 0.2), M.concreteDark);
    }
  }
  // tall industrial windows (dark, some broken)
  for (let i = 0; i < 5; i++) {
    const wx = -6.7 + i * 3.35;
    for (const y of [3.0, 6.6]) {
      b.box(1.9, 2.5, 0.1, wx, y, zc + d / 2 + 0.06, i === 2 && y === 6.6 ? M.plasticDark : M.glassDark);
      b.box(2.2, 0.18, 0.2, wx, y + 1.34, zc + d / 2 + 0.1, M.brickDark);
      b.box(2.2, 0.14, 0.24, wx, y - 1.34, zc + d / 2 + 0.11, M.concreteDark);
      for (let k = -1; k <= 1; k++) b.box(0.08, 2.5, 0.14, wx + k * 0.64, y, zc + d / 2 + 0.12, M.metalDark);
      b.box(1.9, 0.07, 0.14, wx, y, zc + d / 2 + 0.12, M.metalDark);
    }
  }
  // large central loading door (rusted, half-open)
  b.box(4.6, 4.8, 0.2, 0, 2.4, zc + d / 2 + 0.1, M.concreteDark);
  b.box(4.2, 3.6, 0.14, 0, 3.0, zc + d / 2 + 0.15, M.metalPanelRust);
  for (let k = 0; k < 8; k++) b.box(4.16, 0.05, 0.06, 0, 1.4 + k * 0.44, zc + d / 2 + 0.23, M.rust);
  // saw-tooth roof
  const teeth = 3, toothW = w / teeth, rise = 2.3;
  for (let t = 0; t < teeth; t++) {
    const x0 = -w / 2 + t * toothW;
    const run = toothW + 0.3;
    const len = Math.hypot(run, rise);
    const ang = Math.atan2(rise, run);
    b.box(len, 0.18, d + 0.7, x0 + toothW / 2, wallH + rise / 2 + 0.02, zc, M.roofTin, { rz: ang });
    // glazed north light face
    b.box(0.12, rise + 0.15, d + 0.5, x0 + toothW + 0.02, wallH + rise / 2 + 0.05, zc, M.shopGlowCool);
    for (let k = 1; k < 6; k++) b.box(0.16, rise, 0.08, x0 + toothW + 0.06, wallH + rise / 2, zc - d / 2 + (k / 6) * d, M.metalDark);
  }
  // triangular gable ends
  for (const sx of [-1, 1]) {
    const x = sx * (w / 2 + 0.01);
    b.addTriangle([[x, wallH, zc + d / 2], [x, wallH, zc - d / 2], [x, wallH + rise, zc - d / 2 + toothW * 0.8]], sx > 0 ? M.brick : M.brickDark, [0, 0, 1, 0, 0.5, 1]);
  }
  // smokestacks
  for (const [sx, sz, sh, rad] of [[-10.3, -6.8, 27, 1.18], [10.0, -8.2, 19, 0.95]]) {
    b.cyl(rad * 0.74, rad, sh, 14, sx, sh / 2, sz, M.brick);
    for (let k = 1; k < 5; k++) b.cyl(rad * (0.76 + 0.24 * (1 - k / 5)) + 0.06, rad * (0.76 + 0.24 * (1 - k / 5)) + 0.06, 0.28, 14, sx, (k / 5) * sh, sz, M.metalDark);
    b.cyl(rad * 0.92, rad * 0.7, 0.5, 14, sx, sh + 0.2, sz, M.metalDark);
    b.cyl(rad * 0.68, rad * 0.68, 0.08, 14, sx, sh + 0.02, sz, M.plasticDark);
  }
  // rusted pipes, tanks and yard clutter
  b.cyl(1.3, 1.3, 3.2, 14, 11.2, 1.6, 6.4, M.rust);
  b.cyl(1.35, 1.35, 0.14, 14, 11.2, 3.2, 6.4, M.metalDark);
  b.tube([[11.2, 3.2, 6.4], [11.2, 5.4, 6.4], [9.6, 7.2, 5.5], [9.0, 9.2, 5.2]], 0.16, M.rust, 10, 6);
  b.tube([[-11.3, 0.3, 4.8], [-11.3, 2.8, 4.8], [-8.9, 2.8, 4.8], [-8.9, 0.3, 4.8]], 0.13, M.rust, 10, 6);
  // crates / barrels
  for (const [px, pz, s] of [[7.7, 9.8, 1.25], [9.2, 10.5, 1.0], [-7.8, 10.3, 1.1]]) {
    b.box(1.25 * s, 1.0 * s, 1.1 * s, px, 0.5 * s, pz, M.woodDark);
    b.box(1.3 * s, 0.08 * s, 1.15 * s, px, 1.0 * s, pz, M.boardWood);
  }
  for (const [bx, bz] of [[-9.8, 8.3], [-9.0, 9.1], [-10.4, 9.6]]) {
    b.cyl(0.4, 0.4, 1.12, 12, bx, 0.56, bz, M.rust);
    b.cyl(0.42, 0.42, 0.06, 12, bx, 1.15, bz, M.metalDark);
  }
  // sagging gate + brick pillars at the front
  for (const sx of [-6.2, 6.2]) {
    b.box(0.75, 2.7, 0.75, sx, 1.35, 13.3, M.brickDark);
    b.box(0.92, 0.2, 0.92, sx, 2.78, 13.3, M.concreteDark);
    b.sphere(0.17, sx, 3.05, 13.3, M.metalDark, { ws: 8, hs: 6 });
    colliderLocal(ctx, sx - 0.4, sx + 0.4, 12.9, 13.7, 0, 3.1, 'gatepost');
  }
  // gate leaf hanging open
  for (let i = 0; i < 8; i++) b.box(0.05, 1.5 + (i % 2) * 0.15, 0.06, -6.0 + i * 0.0, 0.9, 12.35 - i * 0.14, M.rust, { rx: 0.08 * i });
  b.box(0.06, 0.07, 2.3, -6.05, 1.58, 11.4, M.rust, { rx: 0.9, ry: 0.3 });

  addSignBoard(group, 'OLD STEELWORKS', {
    bg: 'rgba(24,15,12,0.9)', fg: '#e5c48f', accent: '#ff7a45', border: 'rgba(255,150,90,0.3)',
    width: 1024, height: 180, size: 120, stroke: 'rgba(0,0,0,0.5)', strokeWidth: 5, radius: 6,
  }, 8.6, 1.5, 0, 8.35, zc + d / 2 + 0.38);

  b.build(group, { castShadow: true, receiveShadow: true });
  colliderLocal(ctx, -w / 2 - 0.4, w / 2 + 0.4, zc - d / 2 - 0.4, zc + d / 2 + 0.4, 0, wallH + rise + 0.5, 'factory');
  colliderLocal(ctx, -11.8, -8.8, -8.3, -5.3, 0, 27, 'smokestack');
  colliderLocal(ctx, 8.8, 11.0, -9.4, -7.0, 0, 19, 'smokestack');
  colliderLocal(ctx, 9.6, 12.8, 4.8, 8.0, 0, 3.4, 'tank');
}

// ---------------------------------------------------------------------------
// Nova Galleria (shopping & entertainment)
// ---------------------------------------------------------------------------
export function buildMall(ctx) {
  const { block, parent, M, rng } = ctx;
  const { cx, cz } = block;
  const group = new THREE.Group();
  group.position.set(cx, G, cz);
  parent.add(group);
  const b = new Builder();

  b.plane(28, 28, 0, 0.012, 0, M.pavingDark, { uv: false });
  b.box(26, 0.022, 1.3, 0, 0.03, 13.0, M.paving);
  // feature paving leading to doors
  for (let i = 0; i < 4; i++) b.box(5.4 - i * 0.35, 0.025, 0.72, 0, 0.035, 10.0 + i * 0.9, i % 2 ? M.paving : M.concreteLight);

  const w = 24, d = 17, zc = -2.6, lobbyH = 5.4, shaftH = 10.0, topY = lobbyH + shaftH;
  const zfP = zc + d / 2 + 0.38;
  const style = 'glassTeal';
  const cols = 11, floors = 4, seed = Math.floor(rng() * 90000);
  const tune = { ...facadeTuning(style), litChance: 0.55, nightIntensity: 1.65 };
  const fm = facadeMaterial(ctx, style, cols, floors, seed, tune);

  b.box(w + 0.76, lobbyH, d + 0.76, 0, lobbyH / 2, zc, M.concreteDark);
  b.box(w + 0.95, 0.3, d + 0.95, 0, lobbyH - 0.06, zc, M.concreteLight);
  b.box(w + 1.02, 0.22, d + 1.02, 0, lobbyH + 0.12, zc, M.metalDark);
  b.box(w, shaftH, d, 0, lobbyH + shaftH / 2, zc, fm);
  // corner piers
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    b.box(0.5, shaftH, 0.5, sx * (w / 2 - 0.25), lobbyH + shaftH / 2, zc + sz * (d / 2 - 0.25), M.metalDark);
  }
  for (let f = 2; f < floors; f += 2) b.box(w + 0.35, 0.18, d + 0.35, 0, lobbyH + (f / floors) * shaftH, zc, M.metalDark);
  b.box(w + 0.72, 0.34, d + 0.72, 0, topY + 0.1, zc, M.concreteLight);

  // ground floor storefront glazing either side of the atrium
  for (const sx of [-1, 1]) {
    const gw = 6.6, gx = sx * 8.35;
    b.box(gw, 3.1, 0.08, gx, 1.95, zfP + 0.02, sx > 0 ? M.shopGlow : M.shopGlowCool);
    for (let i = 0; i <= 4; i++) b.box(0.12, 3.3, 0.18, gx - gw / 2 + (i / 4) * gw, 1.95, zfP + 0.08, M.metalDark);
    b.box(gw + 0.15, 0.14, 0.2, gx, 3.55, zfP + 0.08, M.metalDark);
    b.box(gw + 0.15, 0.14, 0.2, gx, 0.4, zfP + 0.08, M.metalDark);
    // awnings
    b.box(gw + 0.4, 0.13, 1.25, gx, 3.82, zfP + 0.62, sx > 0 ? M.awningRed : M.awningGreen, { rx: 0.25 });
    b.box(gw + 0.4, 0.22, 0.06, gx, 3.52, zfP + 1.2, sx > 0 ? M.awningRed : M.awningGreen);
  }
  // side glazing
  for (const sx of [-1, 1]) {
    const gl = 10.0;
    b.box(0.08, 3.0, gl, sx * (w / 2 + 0.42), 1.95, zc + 0.3, M.shopGlowCool);
    for (let i = 0; i <= 4; i++) b.box(0.14, 3.2, 0.12, sx * (w / 2 + 0.46), 1.95, zc + 0.3 - gl / 2 + (i / 4) * gl, M.metalDark);
    b.box(0.16, 0.14, gl + 0.2, sx * (w / 2 + 0.46), 3.5, zc + 0.3, M.metalDark);
  }
  // glass atrium
  const atriumW = 8.2, atriumH = 15.4, atriumY = 7.9;
  b.box(atriumW, atriumH, 0.22, 0, atriumY, zfP + 0.14, M.shopGlowCool);
  for (const ax of [-4.1, -2.05, 0, 2.05, 4.1]) b.box(0.15, atriumH + 0.2, 0.34, ax, atriumY, zfP + 0.22, M.metalDark);
  for (const ay of [0.35, 4.3, 8.45, 12.3, 15.55]) b.box(atriumW + 0.25, 0.18, 0.34, 0, ay, zfP + 0.22, M.metalDark);
  // entrance doors at base of atrium
  for (const sx of [-1, 1]) {
    b.box(1.5, 4.0, 0.12, sx * 0.78, 2.06, zfP + 0.3, M.glassDark);
    b.cyl(0.04, 0.04, 0.85, 8, sx * 0.2, 2.0, zfP + 0.4, M.brass);
    b.box(2.9, 0.14, 0.2, sx * 0.78, 4.2, zfP + 0.36, M.metalDark);
  }
  // big entrance canopy
  b.box(12.4, 0.22, 3.2, 0, 4.62, zfP + 1.6, M.metalDark);
  b.box(12.4, 0.08, 0.1, 0, 4.48, zfP + 3.17, M.bulbNeon);
  for (const sx of [-1, 1]) {
    b.box(0.1, 0.08, 3.05, sx * 6.14, 4.48, zfP + 1.6, M.bulbNeon);
    b.box(0.16, 4.46, 0.16, sx * 5.9, 2.23, zfP + 2.95, M.metalDark);
    // downlight discs
    for (let i = 0; i < 4; i++) b.cyl(0.12, 0.12, 0.03, 10, sx * (1.5 + i * 1.35), 4.5, zfP + 1.1, M.bulbWarm);
  }
  // facade sign above canopy
  addSignBoard(group, block.name, {
    bg: '#0b0f18', fg: '#ffd9f4', accent: '#ff5ccf', border: 'rgba(255,110,210,0.55)',
    width: 1024, height: 144, size: 112, glow: '#ff5ccf', glowBlur: 12, radius: 8,
  }, 11.0, 1.56, 0, 5.72, zfP + 0.42);

  // rooftop sign & equipment
  for (const sx of [-1, 1]) {
    b.box(0.24, 4.0, 0.24, sx * 5.0, topY + 2.3, zc + 3.0, M.metalDark);
    b.box(0.2, 1.8, 2.2, sx * 5.0, topY + 1.0, zc + 2.2, M.metalDark, { rx: 0.65 });
  }
  b.box(12.8, 2.8, 0.25, 0, topY + 4.0, zc + 3.0, M.plasticDark);
  addSignBoard(group, 'NOVA GALLERIA', {
    bg: '#0a0d14', fg: '#ff7bdc', accent: '#67e8ff', border: 'rgba(255,120,225,0.55)',
    width: 1024, height: 210, size: 122, glow: '#ff4fd0', glowBlur: 20,
    sub: 'SHOPPING  ·  CINEMA  ·  DINING', subSize: 36, subColor: '#9fe8ff', radius: 6,
  }, 12.2, 2.5, 0, topY + 4.0, zc + 3.15);
  // blade signs on east elevation
  addSignBoard(group, 'CINEMA', {
    bg: 'rgba(8,10,16,0.94)', fg: '#ff86e0', border: 'rgba(255,120,225,0.5)', glow: '#ff4fd0',
    width: 512, height: 200, size: 112, radius: 8,
  }, 4.6, 1.8, w / 2 + 0.7, 12.0, 0.8, PI / 2);
  addSignBoard(group, 'ARCADE', {
    bg: 'rgba(8,10,16,0.94)', fg: '#7cecff', border: 'rgba(100,230,255,0.5)', glow: '#39d8ff',
    width: 512, height: 200, size: 112, radius: 8,
  }, 4.6, 1.8, w / 2 + 0.7, 9.7, 0.8, PI / 2);
  // roof plant
  b.box(3.2, 1.6, 2.2, -8.2, topY + 0.96, zc - 3.8, M.metal);
  b.box(2.4, 1.2, 1.8, 8.7, topY + 0.78, zc - 4.4, M.metalDark);
  for (let i = 0; i < 3; i++) b.cyl(0.45, 0.45, 1.5, 12, -6.0 + i * 2.1, topY + 1.0, zc - 5.8, M.plasticDark);
  // plaza planters
  for (const sx of [-1, 1]) {
    const px = sx * 8.7, pz = zfP + 3.7;
    b.box(2.4, 0.62, 1.15, px, 0.31, pz, M.concrete);
    b.box(2.24, 0.06, 1.0, px, 0.62, pz, M.soil);
    for (let i = 0; i < 5; i++) b.sphere(0.4, px - 0.84 + i * 0.42, 0.9, pz, i % 2 ? M.bush : M.leaf2, { ws: 7, hs: 5, scale: [1, 0.9, 1] });
    colliderLocal(ctx, px - 1.22, px + 1.22, pz - 0.6, pz + 0.6, 0, 1.25, 'planter');
  }
  // benches
  for (const sx of [-1, 1]) {
    const bx = sx * 4.0, bz = 11.9;
    b.box(2.0, 0.09, 0.48, bx, 0.48, bz, M.wood);
    b.box(2.0, 0.42, 0.08, bx, 0.78, bz - 0.2, M.wood);
    for (const k of [-0.85, 0.85]) b.box(0.08, 0.48, 0.46, bx + k, 0.24, bz, M.metalDark);
  }

  b.build(group, { castShadow: true, receiveShadow: true });
  colliderLocal(ctx, -w / 2 - 0.55, w / 2 + 0.55, zc - d / 2 - 0.55, zc + d / 2 + 0.55, 0, topY + 6.0, 'mall');
}

// ---------------------------------------------------------------------------
// Nova City University
// ---------------------------------------------------------------------------
export function buildUniversity(ctx) {
  const { block, parent, M, rng } = ctx;
  const { cx, cz } = block;
  const group = new THREE.Group();
  group.position.set(cx, G, cz);
  parent.add(group);
  const b = new Builder();

  b.plane(28, 28, 0, 0.014, 0, M.grass, { uv: false });
  b.plane(5.0, 12.0, 0, 0.03, 8.0, M.paving, { uv: false });
  b.plane(24, 2.4, 0, 0.032, 8.4, M.paving, { uv: false });
  // path edging
  for (const sx of [-1, 1]) {
    b.box(0.24, 0.12, 12.0, sx * 2.62, 0.06, 8.0, M.concrete);
    b.box(24.0, 0.12, 0.24, 0, 0.06, 8.4 + 1.32, M.concrete);
  }

  const w = 22, d = 12.5, zc = -3.9, zf = zc + d / 2;
  const seed = Math.floor(rng() * 90000);
  const fm = facadeMaterial(ctx, 'classic', 9, 4, seed, { ...facadeTuning('classic'), nightIntensity: 1.75 });
  b.box(w + 0.5, 0.8, d + 0.5, 0, 0.4, zc, M.concreteDark);
  b.box(w, 10.2, d, 0, 0.3 + 5.1, zc, fm);
  b.box(w + 0.7, 0.35, d + 0.7, 0, 10.55, zc, M.concreteLight);
  // wings slightly stepped forward
  for (const sx of [-1, 1]) {
    b.box(4.2, 9.6, 1.3, sx * 7.0, 5.2, zf + 0.55, M.concreteLight);
    for (let k = 0; k < 2; k++) {
      b.box(1.1, 2.6, 0.1, sx * 7.0, 3.4 + k * 3.3, zf + 1.22, M.glassDark);
      b.box(1.4, 0.16, 0.2, sx * 7.0, 1.95 + k * 3.3, zf + 1.24, M.trimWhite);
      b.box(1.4, 0.16, 0.2, sx * 7.0, 4.85 + k * 3.3, zf + 1.24, M.trimWhite);
    }
  }

  // portico
  const pz = zf + 1.35, colH = 8.35, nCols = 6;
  for (let i = 0; i < nCols; i++) {
    const px = -8.5 + (i / (nCols - 1)) * 17.0;
    b.box(1.0, 0.3, 1.0, px, 0.15, pz, M.concreteLight);
    b.cyl(0.36, 0.42, 0.22, 12, px, 0.41, pz, M.concreteLight);
    b.cyl(0.33, 0.37, colH - 0.8, 14, px, 0.52 + (colH - 0.8) / 2, pz, M.trimWhite);
    for (let k = 0; k < 8; k++) b.cyl(0.375, 0.375, 0.035, 14, px, 1.25 + k * 0.9, pz, M.trimCream);
    b.cyl(0.38, 0.32, 0.2, 12, px, colH - 0.06, pz, M.concreteLight);
    b.box(1.08, 0.2, 1.08, px, colH + 0.1, pz, M.concreteLight);
  }
  const entY = colH + 0.55;
  b.box(19.6, 0.78, 2.9, 0, entY, pz - 0.2, M.concreteLight);
  b.box(19.9, 0.16, 3.05, 0, entY + 0.4, pz - 0.2, M.trimWhite);
  const pedBase = entY + 0.46, pedTop = entY + 2.75, zfr = pz + 1.22, zbk = pz + 0.86, hw = 9.8;
  b.addTriangle([[-hw, pedBase, zfr], [hw, pedBase, zfr], [0, pedTop, zfr]], M.concreteLight, [0, 0, 1, 0, 0.5, 1]);
  b.addTriangle([[hw, pedBase, zbk], [-hw, pedBase, zbk], [0, pedTop, zbk]], M.concrete, [0, 0, 1, 0, 0.5, 1]);
  b.addQuad([[-hw, pedBase, zfr], [0, pedTop, zfr], [0, pedTop, zbk], [-hw, pedBase, zbk]], M.concrete, { uv: [0, 0, 0.5, 1, 0.5, 1, 0, 0] });
  b.addQuad([[0, pedTop, zfr], [hw, pedBase, zfr], [hw, pedBase, zbk], [0, pedTop, zbk]], M.concreteLight, { uv: [0.5, 1, 1, 0, 1, 0, 0.5, 1] });
  b.cyl(0.7, 0.7, 0.16, 20, 0, pedBase + 0.98, zfr + 0.08, M.brass, { rx: PI / 2 });
  b.cyl(0.45, 0.45, 0.2, 20, 0, pedBase + 0.98, zfr + 0.1, M.concreteLight, { rx: PI / 2 });

  // steps
  for (let i = 0; i < 5; i++) {
    const sh = 0.95 - i * 0.19;
    b.box(15.0 + i * 0.65, sh, 0.5, 0, sh / 2, pz + 0.9 + i * 0.48, i % 2 ? M.concreteLight : M.concrete);
  }
  // central clock tower
  const tz = zc + 0.8;
  const towerMat = facadeMaterial(ctx, 'classic', 3, 3, seed + 3, { ...facadeTuning('classic'), nightIntensity: 1.65 });
  b.box(4.6, 7.4, 4.6, 0, 10.55 + 3.7, tz, towerMat);
  b.box(5.2, 0.28, 5.2, 0, 18.05, tz, M.concreteLight);
  b.box(5.4, 0.12, 5.4, 0, 18.28, tz, M.copper);
  const spire = new THREE.ConeGeometry(3.3, 3.6, 4, 1, false, PI / 4);
  b.addGeometry(spire, M.roofSlate, makeMatrix(0, 20.1, tz, 0, 0, 0, 1, 1, 1));
  spire.dispose();
  b.cyl(0.05, 0.09, 2.4, 6, 0, 23.0, tz, M.metalDark);
  b.sphere(0.22, 0, 24.25, tz, M.brass, { ws: 10, hs: 8 });
  // clock face
  const zFace = tz + 2.38;
  b.cyl(1.18, 1.18, 0.12, 24, 0, 15.35, zFace, M.brass, { rx: PI / 2 });
  b.cyl(0.98, 0.98, 0.16, 24, 0, 15.35, zFace + 0.02, M.ceramic, { rx: PI / 2 });
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * PI * 2;
    b.box(0.075, 0.22, 0.05, Math.sin(a) * 0.78, 15.35 + Math.cos(a) * 0.78, zFace + 0.12, M.plasticDark, { rz: -a });
  }
  b.box(0.075, 0.58, 0.06, 0.16, 15.54, zFace + 0.14, M.plasticDark, { rz: -0.55 });
  b.box(0.06, 0.8, 0.06, -0.24, 15.16, zFace + 0.16, M.plasticDark, { rz: 0.95 });
  b.cyl(0.1, 0.1, 0.08, 12, 0, 15.35, zFace + 0.19, M.brass, { rx: PI / 2 });

  addSignBoard(group, 'NOVA CITY UNIVERSITY', {
    bg: '#151b27', fg: '#f4e6c4', accent: '#e4bd70', border: 'rgba(240,210,150,0.45)',
    width: 1024, height: 148, size: 104, radius: 6,
  }, 8.6, 1.2, 0, pedBase + 0.56, zfr + 0.05);

  // flag pole + flag
  const fx = -7.2, fz = 10.4;
  b.cyl(0.28, 0.36, 0.4, 10, fx, 0.2, fz, M.concreteLight);
  b.cyl(0.055, 0.075, 8.4, 8, fx, 4.4, fz, M.steel);
  b.box(2.1, 1.25, 0.04, fx + 1.1, 7.65, fz, M.blueMetal);
  b.box(2.1, 0.28, 0.05, fx + 1.1, 7.65, fz + 0.01, M.yellowMetal);
  b.box(0.8, 0.8, 0.055, fx + 0.5, 7.65, fz + 0.015, M.trimWhite);
  b.sphere(0.13, fx, 8.72, fz, M.brass, { ws: 8, hs: 6 });
  // hedges
  for (const sx of [-1, 1]) {
    b.box(7.5, 0.55, 0.9, sx * 8.8, 0.4, 11.7, M.concrete);
    for (let i = 0; i < 8; i++) b.sphere(0.48, sx * 8.8 - 3.5 + i * 1.0, 0.95, 11.7, i % 2 ? M.bush : M.leaf2, { ws: 7, hs: 5, scale: [1, 0.85, 1] });
    colliderLocal(ctx, sx * 8.8 - 3.9, sx * 8.8 + 3.9, 11.2, 12.2, 0, 1.3, 'hedge');
  }
  // bike racks
  for (let i = 0; i < 4; i++) {
    const bx = 5.2 + i * 0.65, bz = 11.2;
    b.tube([[bx, 0.05, bz - 0.4], [bx, 0.85, bz - 0.4], [bx, 0.85, bz + 0.4], [bx, 0.05, bz + 0.4]], 0.035, M.metal, 10, 5);
  }

  b.build(group, { castShadow: true, receiveShadow: true });
  colliderLocal(ctx, -w / 2 - 0.4, w / 2 + 0.4, zc - d / 2 - 0.4, zc + d / 2 + 0.4, 0, 11.0, 'university');
  colliderLocal(ctx, -2.4, 2.4, tz - 2.4, tz + 2.4, 9.5, 24.5, 'clocktower');
  // portico column colliders
  for (let i = 0; i < nCols; i++) {
    const px = -8.5 + (i / (nCols - 1)) * 17.0;
    colliderLocal(ctx, px - 0.42, px + 0.42, pz - 0.42, pz + 0.42, 0, 8.5, 'column');
  }
}

// ---------------------------------------------------------------------------
// Harbor Market
// ---------------------------------------------------------------------------
export function buildMarket(ctx) {
  const { block, parent, M, rng } = ctx;
  const { cx, cz } = block;
  const group = new THREE.Group();
  group.position.set(cx, G, cz);
  parent.add(group);
  const b = new Builder();

  b.plane(28, 28, 0, 0.012, 0, M.pavingDark, { uv: false });
  b.box(5.0, 0.024, 16.5, 0, 0.03, 6.2, M.paving);
  for (let i = 0; i < 6; i++) b.box(4.9, 0.03, 0.07, 0, 0.045, -1.5 + i * 2.6, M.concrete);

  // market hall shell
  const w = 24, d = 8.0, zc = -8.2, wallH = 5.4;
  b.box(w, 0.18, d, 0, 0.09, zc, M.concreteDark);
  b.box(w, wallH, 0.45, 0, wallH / 2, zc - d / 2 + 0.22, M.brick);
  for (const sx of [-1, 1]) {
    b.box(0.45, wallH, d, sx * (w / 2 - 0.22), wallH / 2, zc, M.brick);
    // side arched-ish windows
    for (let k = 0; k < 3; k++) {
      b.box(0.1, 1.9, 1.3, sx * (w / 2 + 0.03), 3.0, zc - 2.2 + k * 2.2, M.glassDark);
      b.box(0.16, 0.16, 1.55, sx * (w / 2 + 0.06), 4.02, zc - 2.2 + k * 2.2, M.trimCream);
      b.box(0.16, 0.16, 1.55, sx * (w / 2 + 0.06), 1.98, zc - 2.2 + k * 2.2, M.trimCream);
    }
  }
  // front columns + lintel
  for (let i = 0; i <= 6; i++) {
    const px = -12 + i * 4;
    b.box(0.52, wallH, 0.52, px, wallH / 2, zc + d / 2 - 0.3, M.brickDark);
    b.box(0.72, 0.24, 0.72, px, 0.14, zc + d / 2 - 0.3, M.concrete);
    b.box(0.68, 0.2, 0.68, px, wallH - 0.1, zc + d / 2 - 0.3, M.trimCream);
    b.box(0.68, 0.16, 0.68, px, 2.9, zc + d / 2 - 0.3, M.trimCream);
  }
  b.box(w + 0.5, 0.62, 0.72, 0, wallH - 0.15, zc + d / 2 - 0.25, M.woodDark);
  // scalloped awning valance along the front
  for (let i = 0; i < 12; i++) {
    b.box(2.0, 0.9, 0.07, -11 + i * 2.0, wallH - 0.86, zc + d / 2 + 0.14, i % 2 ? M.awningCream : M.awningRed, { rx: 0.16 });
  }
  // roof
  const run = d / 2 + 0.55, rise = 1.95, len = Math.hypot(run, rise), ang = Math.atan2(rise, run);
  b.box(w + 1.1, 0.18, len, 0, wallH + rise / 2 + 0.02, zc + run / 2, M.roofTin, { rx: ang });
  b.box(w + 1.1, 0.18, len, 0, wallH + rise / 2 + 0.02, zc - run / 2, M.roofTin, { rx: -ang });
  b.cyl(0.12, 0.12, w + 1.2, 8, 0, wallH + rise + 0.08, zc, M.metalDark, { rz: PI / 2 });
  for (const sx of [-1, 1]) {
    const x = sx * (w / 2 + 0.02);
    b.addTriangle([[x, wallH, zc + d / 2], [x, wallH, zc - d / 2], [x, wallH + rise, zc]], sx > 0 ? M.brick : M.brickDark, [0, 0, 1, 0, 0.5, 1]);
  }
  // warm food stalls inside the hall
  for (let i = 0; i < 5; i++) {
    const ix = -9.4 + i * 4.7;
    b.box(3.7, 2.4, 0.14, ix, 2.4, zc - d / 2 + 0.55, i % 2 ? M.shopGlow : M.shopGlowCool);
    b.box(3.9, 0.52, 0.46, ix, 1.62, zc - d / 2 + 0.82, M.woodDark);
    b.box(3.6, 0.08, 0.5, ix, 0.5, zc - d / 2 + 0.82, M.wood);
    b.box(3.4, 0.16, 0.9, ix, 4.28, zc - d / 2 + 0.95, i % 2 ? M.awningGreen : M.awningRed, { rx: 0.25 });
    addSignBoard(group, ['FRESH CATCH', 'SPICE MARKET', 'MAMA’S KITCHEN', 'FRUIT & CO.', 'NOVA ROAST'][i], {
      bg: 'rgba(20,16,12,0.9)', fg: '#f8dba6', border: 'rgba(250,200,120,0.4)', width: 512, height: 112, size: 60, radius: 6,
    }, 3.25, 0.72, ix, 3.68, zc - d / 2 + 0.66);
    // goods on back bench
    for (let k = 0; k < 5; k++) {
      const gx = ix - 1.3 + k * 0.65;
      b.box(0.5, 0.3, 0.5, gx, 1.15, zc - d / 2 + 1.3, [M.cardboard, M.wood, M.redMetal, M.blueMetal][(k + i) % 4]);
      for (let j = 0; j < 3; j++) b.sphere(0.13, gx - 0.14 + (j % 2) * 0.26, 1.38 + Math.floor(j / 2) * 0.12, zc - d / 2 + 1.3 + (j - 1) * 0.1, [M.leaf3, M.flowerRed, M.flowerYellow, M.flowerPink][(i + k + j) % 4], { ws: 6, hs: 4 });
    }
  }
  // hanging hall bulbs
  for (let i = 0; i < 9; i++) {
    const lx = -10 + i * 2.5;
    b.tube([[lx, wallH - 0.2, zc + 1.5], [lx, 4.1, zc + 1.5]], 0.018, M.plasticDark, 3, 4);
    b.sphere(0.14, lx, 4.0, zc + 1.5, M.bulbWarm, { ws: 8, hs: 6 });
  }

  // forecourt stalls
  const stallX = [-9.2, -3.1, 3.1, 9.2];
  const awnMats = [[M.awningRed, M.awningCream], [M.awningGreen, M.awningCream], [M.awningRed, M.awningCream], [M.awningGreen, M.awningCream]];
  stallX.forEach((sx, si) => {
    const sz = 2.0;
    const [c1, c2] = awnMats[si];
    // posts
    for (const px of [-1.42, 1.42]) for (const pz of [-0.85, 1.05]) {
      b.box(0.1, 2.75, 0.1, sx + px, 1.375, sz + pz, M.woodDark);
    }
    // counter
    b.box(2.95, 0.9, 0.76, sx, 0.45, sz + 0.5, M.wood);
    b.box(3.08, 0.1, 0.9, sx, 0.95, sz + 0.5, M.woodLight);
    for (let k = 0; k < 4; k++) b.box(0.04, 0.78, 0.05, sx - 1.05 + k * 0.7, 0.46, sz + 0.89, M.woodDark);
    // striped awning
    for (let k = 0; k < 6; k++) {
      b.box(0.55, 0.07, 2.75, sx - 1.375 + k * 0.55 + 0.275, 2.72, sz + 0.12, k % 2 ? c2 : c1, { rx: 0.17 });
    }
    for (let k = 0; k < 6; k++) {
      b.box(0.55, 0.32, 0.06, sx - 1.375 + k * 0.55 + 0.275, 2.45, sz + 1.43, k % 2 ? c2 : c1);
    }
    // produce crates
    for (let k = 0; k < 3; k++) {
      const gx = sx - 0.92 + k * 0.92;
      b.box(0.78, 0.24, 0.58, gx, 1.12, sz + 0.48, M.cardboard);
      b.box(0.82, 0.05, 0.62, gx, 1.25, sz + 0.48, M.woodLight);
      const fruitMat = [M.flowerRed, M.flowerYellow, M.leaf3, M.cone, M.bushFlower, M.flowerPink][(si * 3 + k) % 6];
      for (let j = 0; j < 9; j++) {
        b.sphere(0.115, gx - 0.24 + (j % 3) * 0.24, 1.36 + Math.floor(j / 3) * 0.08, sz + 0.33 + Math.floor(j / 3) * 0.14, fruitMat, { ws: 6, hs: 4 });
      }
    }
    // hanging lights and price board
    addSignBoard(group, ['FRUIT', 'FLOWERS', 'BREAD & CO.', 'SPICES'][si], {
      bg: 'rgba(20,16,12,0.9)', fg: '#ffe1a6', border: 'rgba(255,210,140,0.4)', width: 512, height: 128, size: 80, radius: 6,
    }, 1.8, 0.45, sx, 2.2, sz + 1.31);
    for (const lx of [-1.0, 0, 1.0]) {
      b.sphere(0.11, sx + lx, 2.28, sz + 0.95, M.bulbWarm, { ws: 8, hs: 6 });
    }
    colliderLocal(ctx, sx - 1.56, sx + 1.56, sz - 1.0, sz + 1.1, 0, 2.8, 'stall');
  });
  // crates by the hall front
  for (const [px, pz, s, rot] of [[-10.4, -2.7, 1.2, 0.2], [-8.8, -2.9, 0.95, -0.1], [9.3, -2.7, 1.1, 0.25], [10.6, -2.6, 0.9, 0.0]]) {
    b.box(1.3 * s, 0.95 * s, 1.15 * s, px, 0.475 * s, pz, M.cardboard, { ry: rot });
    b.box(1.36 * s, 0.07 * s, 1.2 * s, px, 0.96 * s, pz, M.boardWood, { ry: rot });
  }

  addSignBoard(group, block.name, {
    bg: '#231710', fg: '#ffe1aa', accent: '#ffb347', border: 'rgba(255,195,120,0.45)',
    width: 1024, height: 190, size: 118, radius: 6, stroke: 'rgba(0,0,0,0.4)', strokeWidth: 5,
  }, 11.2, 2.08, 0, wallH + rise + 0.5, zc + 1.4);

  b.build(group, { castShadow: true, receiveShadow: true });
  colliderLocal(ctx, -w / 2 - 0.25, w / 2 + 0.25, zc - d / 2 - 0.25, zc + d / 2 + 0.15, 0, wallH + rise + 3, 'market');
  colliderLocal(ctx, -10.9, -7.2, -3.5, -1.9, 0, 1.2, 'crates');
  colliderLocal(ctx, 7.8, 11.2, -3.3, -1.8, 0, 1.2, 'crates');
}

// ---------------------------------------------------------------------------
// Nova Marina
// ---------------------------------------------------------------------------
function addBoat(b, M, x, z, ry, hullMat, stripeMat, seed = 0) {
  const c = Math.cos(ry), s = Math.sin(ry);
  const P = (lx, lz) => [x + lx * c + lz * s, z - lx * s + lz * c];
  // trailer base
  b.box(1.9, 0.14, 4.6, x, 0.52, z, M.metalDark, { ry });
  for (const lx of [-1.03, 1.03]) for (const lz of [-1.45, 1.55]) {
    const [wx, wz] = P(lx, lz);
    b.cyl(0.34, 0.34, 0.22, 14, wx, 0.36, wz, M.tire, { rz: PI / 2, ry });
    b.cyl(0.19, 0.19, 0.24, 10, wx, 0.36, wz, M.metal, { rz: PI / 2, ry });
  }
  b.box(0.12, 0.4, 1.6, ...P(0, 3.15).slice(0, 1), 0.55, ...P(0, 3.15).slice(1), M.metalDark, { ry });
  const [tx, tz] = P(0, 3.2);
  b.box(0.13, 0.42, 1.5, tx, 0.55, tz, M.metalDark, { ry });
  // hull
  const hull = new THREE.SphereGeometry(1, 16, 10);
  b.addGeometry(hull, hullMat, makeMatrix(x, 1.22, z, 0, ry, 0, 1.08, 0.58, 2.55));
  hull.dispose();
  const deck = new THREE.SphereGeometry(1, 16, 8, 0, PI * 2, 0, PI * 0.45);
  b.addGeometry(deck, hullMat, makeMatrix(x, 1.42, z, 0, ry, 0, 1.06, 0.36, 2.5));
  deck.dispose();
  // colored waterline stripe
  const stripe = new THREE.SphereGeometry(1, 16, 6, 0, PI * 2, PI * 0.48, PI * 0.12);
  b.addGeometry(stripe, stripeMat, makeMatrix(x, 1.25, z, 0, ry, 0, 1.09, 0.58, 2.56));
  stripe.dispose();
  // cabin, windshield, seats
  const [cx, cz] = P(0, -0.15);
  b.box(1.45, 0.72, 1.55, cx, 1.98, cz, M.trimWhite, { ry });
  b.box(1.3, 0.42, 0.07, ...P(0, 0.65).slice(0, 1), 2.05, ...P(0, 0.65).slice(1), M.glassDark, { ry, rx: -0.35 });
  b.box(1.55, 0.08, 1.7, cx, 2.36, cz, stripeMat, { ry });
  // bow rail
  for (const sx of [-0.75, 0.75]) {
    const [rx, rz] = P(sx, 2.1);
    const [bx, bz] = P(sx * 0.75, 2.8);
    b.tube([[rx, 1.45, rz], [rx, 1.75, rz], [bx, 1.75, bz]], 0.032, M.steel, 8, 5);
  }
  // outboard motor
  const [mx, mz] = P(0, -2.9);
  b.box(0.48, 0.8, 0.4, mx, 1.22, mz, M.plasticDark, { ry });
  b.cyl(0.07, 0.07, 0.8, 8, ...P(0, -3.1).slice(0, 1), 0.62, ...P(0, -3.1).slice(1), M.metalDark, { ry });
  // small detail lines on deck
  const [dx1, dz1] = P(0, 1.7);
  b.box(1.3, 0.06, 0.5, dx1, 1.54, dz1, M.woodLight, { ry });
}

export function buildMarina(ctx) {
  const { block, parent, M, rng } = ctx;
  const { cx, cz } = block;
  const group = new THREE.Group();
  group.position.set(cx, G, cz);
  parent.add(group);
  const b = new Builder();

  b.plane(28, 28, 0, 0.012, 0, M.pavingDark, { uv: false });
  b.plane(15, 13, -5.8, 0.022, 6.0, M.paving, { uv: false });
  // boardwalk
  b.plane(9.0, 2.2, 8.2, 0.03, 12.6, M.floorWoodDark, { uv: false });
  for (let i = 0; i < 8; i++) b.box(0.1, 0.08, 2.2, 4.1 + i * 1.15, 0.07, 12.6, M.woodDark);

  // clubhouse
  const wx = -3.6, wz = -3.6, w = 11.4, d = 9.0, h = 4.7;
  const zf = wz + d / 2;
  b.box(w, 0.45, d, wx, 0.225, wz, M.concreteDark);
  b.box(w, h - 0.45, d, wx, 0.45 + (h - 0.45) / 2, wz, M.plasterBlueGrey);
  // roof slab with overhang
  b.box(w + 1.5, 0.24, d + 1.5, wx, h + 0.12, wz - 0.1, M.metalPanelBlue);
  b.box(w + 1.56, 0.16, 0.16, wx, h - 0.02, zf + 0.68, M.trimWhite);
  // timber cladding strips
  for (let i = 0; i < 9; i++) b.box(0.16, h - 0.7, 0.1, wx - w / 2 + 0.55 + i * (w - 1.1) / 8, 0.45 + (h - 0.45) / 2, zf + 0.04, i % 2 ? M.woodDark : M.wood);
  // storefront glass
  for (const sx of [-1, 1]) {
    const gx = wx + sx * 2.9;
    b.box(3.5, 2.75, 0.09, gx, 1.95, zf + 0.07, sx < 0 ? M.shopGlow : M.shopGlowCool);
    for (let k = 0; k <= 3; k++) b.box(0.1, 2.9, 0.17, gx - 1.75 + k * (3.5 / 3), 1.95, zf + 0.12, M.trimDark);
    b.box(3.7, 0.13, 0.19, gx, 3.38, zf + 0.12, M.trimDark);
    b.box(3.7, 0.13, 0.19, gx, 0.53, zf + 0.12, M.trimDark);
  }
  // door
  b.box(1.25, 2.65, 0.1, wx, 1.78, zf + 0.09, M.glassDark);
  b.box(0.08, 2.7, 0.17, wx - 0.66, 1.78, zf + 0.13, M.trimDark);
  b.box(0.08, 2.7, 0.17, wx + 0.66, 1.78, zf + 0.13, M.trimDark);
  b.cyl(0.035, 0.035, 0.55, 8, wx - 0.3, 1.85, zf + 0.19, M.brass);
  // side glass
  for (const sx of [-1, 1]) {
    b.box(0.08, 2.3, 4.4, wx + sx * (w / 2 + 0.02), 2.2, wz + 0.4, M.shopGlowCool);
    for (let k = 0; k <= 2; k++) b.box(0.14, 2.45, 0.1, wx + sx * (w / 2 + 0.07), 2.2, wz + 0.4 - 2.2 + k * 2.2, M.trimDark);
  }
  // front canopy
  b.box(6.8, 0.16, 2.2, wx, 3.62, zf + 1.1, M.wood, { rx: 0.12 });
  b.box(6.8, 0.26, 0.09, wx, 3.42, zf + 2.17, M.trimWhite);
  for (const px of [wx - 3.1, wx + 3.1]) {
    b.box(0.19, 3.4, 0.19, px, 1.7, zf + 2.05, M.woodDark);
    b.box(0.32, 0.16, 0.32, px, 0.08, zf + 2.05, M.concrete);
  }
  // roof gear
  b.box(2.4, 0.9, 1.8, wx - 3.2, h + 0.68, wz - 1.6, M.metal);
  b.cyl(0.55, 0.55, 1.1, 14, wx + 3.6, h + 0.8, wz - 1.8, M.plasticDark);
  addSignBoard(group, 'NOVA MARINA', {
    bg: '#102434', fg: '#f8efd9', accent: '#62d8f2', border: 'rgba(120,220,245,0.5)',
    width: 1024, height: 190, size: 124, radius: 8,
  }, 7.4, 1.38, wx, h + 0.72, zf + 0.2);
  // boat rental signpost
  const spx = 2.2, spz = 11.9;
  b.cyl(0.07, 0.09, 3.1, 8, spx, 1.55, spz, M.woodDark);
  b.box(2.5, 0.78, 0.08, spx + 0.3, 2.55, spz, M.wood, { rz: -0.04 });

  // display boats on trailers
  addBoat(b, M, 8.5, 3.6, 0, M.trimWhite, M.redMetal, 1);
  addBoat(b, M, 8.4, 10.0, 0, M.trimWhite, M.blueMetal, 2);
  // fuel pump / dock boxes
  for (const [px, pz, mat] of [[-10.8, 8.2, M.redMetal], [-10.2, 9.1, M.metal], [1.0, 2.2, M.blueMetal]]) {
    b.box(1.0, 1.35, 0.8, px, 0.7, pz, mat);
    b.box(1.06, 0.08, 0.86, px, 1.4, pz, M.metalDark);
  }
  // life rings
  for (const lx of [5.2, 11.2]) {
    const [tx, tz] = [lx, 12.3];
    b.cyl(0.06, 0.07, 1.2, 8, tx, 0.62, tz, M.woodDark);
    b.tube([[tx, 1.2, tz + 0.02], [tx + 0.34, 1.26, tz + 0.02], [tx + 0.36, 1.56, tz + 0.02], [tx, 1.62, tz + 0.02], [tx - 0.36, 1.56, tz + 0.02], [tx - 0.34, 1.26, tz + 0.02]], 0.075, M.cone, 16, 6, true);
  }

  b.build(group, { castShadow: true, receiveShadow: true });
  colliderLocal(ctx, wx - w / 2 - 0.2, wx + w / 2 + 0.2, wz - d / 2 - 0.2, wz + d / 2 + 0.2, 0, h + 1.5, 'marina');
  colliderLocal(ctx, 7.2, 9.8, 1.0, 6.2, 0, 2.8, 'boat');
  colliderLocal(ctx, 7.1, 9.7, 7.4, 12.6, 0, 2.8, 'boat');
  colliderLocal(ctx, -11.5, -9.5, 7.6, 9.7, 0, 1.45, 'dockbox');
}

// ---------------------------------------------------------------------------
// Nova Yacht Club
// ---------------------------------------------------------------------------
export function buildYachtClub(ctx) {
  const { block, parent, M, rng } = ctx;
  const { cx, cz } = block;
  const group = new THREE.Group();
  group.position.set(cx, G, cz);
  parent.add(group);
  const b = new Builder();

  b.plane(28, 28, 0, 0.012, 0, M.paving, { uv: false });
  b.plane(27, 3.0, 0, 0.025, 12.6, M.floorWoodDark, { uv: false });
  b.box(10.5, 0.03, 6.2, 0, 0.03, 5.8, M.pavingDark);
  // pool / reflecting strip by the terrace
  b.box(3.4, 0.12, 6.0, 8.8, 0.06, 5.6, M.concreteLight);
  b.box(2.8, 0.04, 5.4, 8.8, 0.132, 5.6, M.shopGlowCool);

  const w = 19, d = 10.5, zc = -4.6, gh = 5.3, zf = zc + d / 2;
  // ground floor
  b.box(w, gh, d, 0, gh / 2, zc, M.plasterWhite);
  b.box(w + 1.2, 0.42, d + 1.2, 0, 0.21, zc, M.concreteDark);
  // base glass band on the front
  const glassZ = zf + 0.04;
  for (const [gx, gw, mat] of [[-6.1, 5.0, M.shopGlow], [6.1, 5.0, M.shopGlowCool]]) {
    b.box(gw, 2.9, 0.09, gx, 2.15, glassZ, mat);
    for (let k = 0; k <= 4; k++) b.box(0.1, 3.05, 0.18, gx - gw / 2 + (k / 4) * gw, 2.15, glassZ + 0.06, M.woodDark);
    b.box(gw + 0.2, 0.14, 0.2, gx, 3.62, glassZ + 0.06, M.woodDark);
    b.box(gw + 0.2, 0.16, 0.2, gx, 0.68, glassZ + 0.06, M.woodDark);
  }
  // double doors
  for (const sx of [-1, 1]) {
    b.box(1.25, 2.95, 0.1, sx * 0.64, 2.0, glassZ + 0.02, M.glassDark);
    b.cyl(0.035, 0.035, 0.7, 8, sx * 0.22, 1.95, glassZ + 0.11, M.brass);
  }
  b.box(2.8, 0.18, 0.22, 0, 3.52, glassZ + 0.08, M.woodDark);
  // timber fins
  for (let i = 0; i < 24; i++) {
    b.box(0.11, gh - 0.5, 0.16, -w / 2 + 0.4 + i * (w - 0.8) / 23, gh / 2 + 0.28, zf + 0.16, i % 3 === 0 ? M.woodDark : M.wood);
  }
  // lower overhang + terrace
  b.box(w + 3.6, 0.24, d + 3.2, 0, gh + 0.32, zc + 1.0, M.concreteLight);
  b.box(w + 3.7, 0.1, 0.34, 0, gh + 0.24, zc + 2.62, M.wood);
  for (const sx of [-1, 1]) b.box(0.34, 0.1, d + 3.1, sx * (w / 2 + 1.72), gh + 0.24, zc + 1.0, M.wood);
  // upper storey
  const uw = 13.4, ud = 7.7, uz = zc - 0.2, ub = gh + 0.46, uh = 3.5;
  b.box(uw, uh, ud, 0, ub + uh / 2, uz, M.plasterWhite);
  // wood slat cladding + glazing
  b.box(7.2, 2.6, 0.1, 2.2, ub + 1.65, uz + ud / 2 + 0.04, M.shopGlowCool);
  for (let k = 0; k <= 4; k++) b.box(0.12, 2.75, 0.17, -1.4 + k * 1.8, ub + 1.65, uz + ud / 2 + 0.08, M.woodDark);
  b.box(7.5, 0.14, 0.19, 2.2, ub + 3.02, uz + ud / 2 + 0.08, M.woodDark);
  b.box(7.5, 0.14, 0.19, 2.2, ub + 0.22, uz + ud / 2 + 0.08, M.woodDark);
  for (let i = 0; i < 10; i++) b.box(0.16, uh - 0.25, 0.12, -6.1 + i * 0.48, ub + uh / 2, uz + ud / 2 + 0.06, i % 2 ? M.wood : M.woodDark);
  // side windows
  for (const sx of [-1, 1]) {
    b.box(0.09, 2.2, 4.5, sx * (uw / 2 + 0.02), ub + 1.7, uz + 0.2, M.shopGlow);
    for (let k = 0; k <= 2; k++) b.box(0.16, 2.36, 0.1, sx * (uw / 2 + 0.06), ub + 1.7, uz + 0.2 - 2.25 + k * 2.25, M.woodDark);
  }
  // balcony rail
  for (const sx of [-1, 0, 1]) {
    b.box(0.1, 1.05, 0.1, sx * 7.6, ub + 0.58, zc + 2.55, M.woodDark);
  }
  for (const sx of [-1, 1]) {
    b.box(0.08, 0.08, 3.0, sx * 7.6, ub + 1.12, zc + 1.05, M.woodDark);
    b.box(0.04, 0.88, 2.9, sx * 7.6, ub + 0.62, zc + 1.05, M.showerGlass);
  }
  b.box(15.2, 0.08, 0.08, 0, ub + 1.12, zc + 2.55, M.woodDark);
  b.box(15.0, 0.86, 0.035, 0, ub + 0.62, zc + 2.55, M.showerGlass);
  // upper roof slab
  b.box(uw + 2.6, 0.26, ud + 2.4, 0, ub + uh + 0.14, uz + 0.2, M.concreteLight);
  b.box(uw + 2.66, 0.12, 0.28, 0, ub + uh + 0.02, uz + 1.4 + 0.05, M.wood);
  // rooftop pergola
  for (const lx of [-4.2, -1.4, 1.4, 4.2]) b.box(0.16, 2.2, 0.16, lx, ub + uh + 1.35, uz - 0.4, M.woodDark);
  for (const lz of [-1.6, 0.6, 1.3]) b.box(9.3, 0.15, 0.18, 0, ub + uh + 2.45, uz + lz, M.wood);
  for (let i = 0; i < 11; i++) b.box(0.12, 0.12, 3.4, -4.5 + i * 0.9, ub + uh + 2.56, uz - 0.1, M.wood);
  b.cyl(0.6, 0.6, 1.2, 14, -3.5, ub + uh + 0.9, uz - 2.2, M.plasticDark);

  addSignBoard(group, 'NOVA YACHT CLUB', {
    bg: '#101a24', fg: '#f6e8c9', accent: '#e8bd6a', border: 'rgba(240,200,130,0.5)',
    width: 1024, height: 180, size: 118, radius: 8,
  }, 8.6, 1.5, 0, gh + 0.38, zf + 0.22);

  // terrace furniture (left side, leaves central walkway clear)
  const tx = -6.4, tz = 5.6;
  b.box(3.6, 0.16, 2.1, tx, 0.38, tz, M.wood);
  for (const sx of [-1.6, 1.6]) for (const sz of [-0.9, 0.9]) b.box(0.14, 0.38, 0.14, tx + sx, 0.19, tz + sz, M.woodDark);
  b.box(1.35, 0.26, 0.8, tx - 0.85, 0.6, tz, M.fabricCream);
  b.box(1.35, 0.26, 0.8, tx + 0.85, 0.6, tz, M.fabricCream);
  for (const sx of [-1, 1]) {
    b.box(0.5, 1.0, 2.1, tx + sx * 2.05, 0.56, tz, M.woodLight);
    b.box(0.18, 0.45, 1.95, tx + sx * 2.08, 1.05, tz, M.fabricCream);
    b.box(0.5, 0.28, 2.1, tx + sx * 2.05, 0.22, tz, M.woodDark);
  }
  // pergola over terrace
  for (const px of [tx - 2.6, tx + 2.6]) for (const pz of [tz - 1.5, tz + 1.5]) b.box(0.15, 2.75, 0.15, px, 1.6, pz, M.woodDark);
  for (const pz of [tz - 1.5, tz + 1.5]) b.box(5.4, 0.16, 0.16, tx, 3.0, pz, M.wood);
  for (let i = 0; i < 8; i++) b.box(0.12, 0.12, 3.3, tx - 2.5 + i * 0.72, 3.12, tz, M.wood);
  b.box(0.7, 0.3, 0.7, tx, 0.58, tz + 0.2, M.metalDark);
  for (let i = 0; i < 5; i++) b.sphere(0.09, tx + (i - 2) * 0.12, 0.77, tz + 0.2, M.cone, { ws: 6, hs: 4 });
  // planters flanking the doors
  for (const sx of [-1, 1]) {
    const px = sx * 2.6, pz = zf + 1.2;
    b.cyl(0.55, 0.42, 0.86, 14, px, 0.43, pz, M.concreteLight);
    b.cyl(0.5, 0.5, 0.06, 14, px, 0.86, pz, M.soil);
    for (let k = 0; k < 4; k++) b.sphere(0.34, px + Math.cos(k * 1.6) * 0.24, 1.2 + (k % 2) * 0.15, pz + Math.sin(k * 1.6) * 0.24, k % 2 ? M.bush : M.leaf2, { ws: 7, hs: 5 });
    colliderLocal(ctx, px - 0.58, px + 0.58, pz - 0.58, pz + 0.58, 0, 1.5, 'planter');
  }

  b.build(group, { castShadow: true, receiveShadow: true });
  colliderLocal(ctx, -w / 2 - 0.3, w / 2 + 0.3, zc - d / 2 - 0.3, zc + d / 2 + 0.4, 0, gh + uh + 3.0, 'yachtclub');
  colliderLocal(ctx, tx - 2.3, tx + 2.3, tz - 1.2, tz + 1.2, 0, 1.3, 'terrace');
}

// ---------------------------------------------------------------------------
// Casa del Mar (beachfront villa)
// ---------------------------------------------------------------------------
export function buildBeachVilla(ctx) {
  const { block, parent, colliders, M, rng } = ctx;
  const { cx, cz } = block;
  const ground = new Builder();
  ground.plane(28, 28, cx, 0.004, cz, M.paving, { uv: false });
  ground.build(parent, { castShadow: false, receiveShadow: true });

  const villa = createHouseLot({
    parent, colliders, M, rng, lotX: cx, lotZ: cz,
    w: 11.4, d: 8.8, hz: -3.4, floors: 2, wallMat: M.plasterWhite,
    trimMat: M.trimDark, roofType: 'flat', roofMat: M.roofFlat, doorMat: M.woodDark,
    shutter: null, balcony: true, abandoned: false, driveway: false, lotW: 14, lotD: 28,
    gateMat: M.gateBlack, doorX: -1.2, houseNumber: 1, roofRise: 2.0, accentPatch: false,
    flowerBoxes: false, boundary: false, wallHgt: 1.2, waterTank: true, onRoofTank: true,
    roofAc: true, aerial: false, yardGrass: false, porch: true, fenceMat: M.plasterWhite,
  });

  const g = new THREE.Group();
  g.position.set(cx, G, cz);
  parent.add(g);
  const b = new Builder();
  // timber deck around the pool
  b.box(7.0, 0.08, 8.0, 4.2, 0.06, 8.3, M.wood);
  for (let i = 0; i < 12; i++) b.box(0.06, 0.085, 8.0, 0.75 + i * 0.62, 0.062, 8.3, M.woodDark);
  // pool basin + coping
  b.box(3.6, 0.12, 5.0, 4.0, 0.07, 8.3, M.bathTile);
  const waterMat = new THREE.MeshPhysicalMaterial({ color: 0x1d9cb5, roughness: 0.07, metalness: 0.2, clearcoat: 1, envMapIntensity: 1.5, transparent: true, opacity: 0.86 });
  waterMat.name = 'poolWater';
  ctx.poolMats = ctx.poolMats || [];
  ctx.poolMats.push(waterMat);
  b.box(3.15, 0.035, 4.5, 4.0, 0.145, 8.3, waterMat);
  for (const [rx, rz, rw, rd] of [[4.0, 5.85, 3.8, 0.28], [4.0, 10.75, 3.8, 0.28], [2.25, 8.3, 0.28, 4.5], [5.75, 8.3, 0.28, 4.5]]) {
    b.box(rw, 0.16, rd, rx, 0.12, rz, M.concreteLight);
  }
  colliderLocal(ctx, 2.15, 5.85, 5.75, 10.9, 0, 0.6, 'pool');
  // sun loungers
  for (const [lx, lz, ry] of [[-4.8, 8.4, 0.15], [-4.3, 10.0, 0.05]]) {
    b.box(0.72, 0.12, 1.9, lx, 0.42, lz, M.woodLight, { ry });
    b.box(0.64, 0.12, 1.3, lx, 0.55, lz + 0.22, M.fabricCream, { ry });
    b.box(0.64, 0.12, 0.8, lx, 0.76, lz - 0.72, M.fabricCream, { ry, rx: -0.55 });
    for (const k of [-0.25, 0.25]) for (const j of [-0.75, 0.75]) b.box(0.06, 0.36, 0.06, lx + k, 0.22, lz + j, M.woodDark, { ry });
  }
  // poolside umbrella
  const ux = -1.6, uz = 9.4;
  b.cyl(0.05, 0.06, 2.5, 8, ux, 1.25, uz, M.woodDark);
  b.cyl(0.08, 1.65, 0.55, 12, ux, 2.55, uz, M.awningCream);
  b.sphere(0.08, ux, 2.86, uz, M.woodDark, { ws: 6, hs: 5 });
  b.box(1.2, 0.07, 0.7, ux, 0.55, uz + 0.1, M.woodLight);
  for (const k of [-0.5, 0.5]) b.box(0.08, 0.52, 0.08, ux + k, 0.26, uz + 0.1, M.woodDark);
  // potted plants along the terrace edge
  for (const [px, pz] of [[0.7, 12.2], [6.6, 12.3], [0.5, 4.6]]) {
    b.cyl(0.36, 0.28, 0.55, 12, px, 0.3, pz, M.planter || M.plantPot);
    b.cyl(0.32, 0.32, 0.05, 12, px, 0.59, pz, M.soil);
    for (let k = 0; k < 5; k++) b.sphere(0.3, px + Math.cos(k * 1.3) * 0.2, 0.86 + (k % 2) * 0.3, pz + Math.sin(k * 1.3) * 0.2, k % 2 ? M.leaf2 : M.bush, { ws: 7, hs: 5 });
  }
  b.build(g, { castShadow: true, receiveShadow: true });
  // palms
  if (ctx.addPalm) {
    ctx.addPalm(cx + 6.4, cz + 12.6, 7.4);
    ctx.addPalm(cx - 5.9, cz + 11.9, 6.6);
  }
  void villa;
}
