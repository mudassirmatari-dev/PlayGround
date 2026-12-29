// Nova City assembly: 5x5 block grid, asphalt + markings, raised sidewalk
// blocks, all district builders, street furniture, beach promenade, pier and
// the additive light pools that make the city glow after dark.
import * as THREE from 'three';
import { Builder, makeMatrix } from './builder.js';
import { mulberry32, hashString } from '../core/utils.js';
import {
  BLOCKS, ROADS, BLOCK_PLAN, WORLD, BLOCK_HEIGHT, SIDEWALK_H,
} from './layout.js';
import {
  buildTower, buildWarehouse, buildFactory, buildMall, buildUniversity, buildMarket,
  buildMarina, buildYachtClub, buildBeachVilla,
} from './landmarks.js';
import { buildHeroHomesBlock, buildHeroHomes2Block, buildRowhousesBlock } from './houses.js';
import { buildGarage } from './garage.js';
import { buildPark } from './park.js';
import { makeSign } from './signs.js';

const G = BLOCK_HEIGHT;
const PI = Math.PI;
const tick = () => new Promise((r) => setTimeout(r, 0));

export const CITY = {
  asphaltMinX: -115.3, asphaltMaxX: 115.4, asphaltMinZ: -115.3, asphaltMaxZ: 115.3,
  promenadeMinX: 115.4, promenadeMaxX: 121.5, sandMaxX: 131.3,
  seaY: 0.0, pier: { minX: 131.3, maxX: 152.2, minZ: 48.2, maxZ: 53.8, floorY: 0.12 },
};

export const WALK_BOUNDS = { minX: -114.3, maxX: 130.35, minZ: -114.3, maxZ: 114.3 };
export const DRIVE_BOUNDS = { minX: -113.6, maxX: 129.2, minZ: -113.6, maxZ: 113.6 };

// Walking surface height at a world position.
export function groundYAt(x, z) {
  // pier deck
  if (x > CITY.promenadeMaxX + 0.05 && z > CITY.pier.minZ && z < CITY.pier.maxZ) return CITY.pier.floorY;
  if (x > CITY.promenadeMinX) return 0.03;
  // raised blocks (blocks sit at multiples of 44 starting at -88)
  const bi = Math.round((x + 88) / 44), bj = Math.round((z + 88) / 44);
  if (bi >= 0 && bi < 5 && bj >= 0 && bj < 5) {
    const bx = -88 + bi * 44, bz = -88 + bj * 44;
    if (Math.abs(x - bx) <= 17 && Math.abs(z - bz) <= 17) return G;
  }
  return 0;
}

export function onPier(x, z) {
  return x > CITY.promenadeMaxX && z > CITY.pier.minZ + 0.45 && z < CITY.pier.maxZ - 0.45 && x < CITY.pier.maxX;
}

const BLOCK_BUILDERS = {
  tower: buildTower,
  warehouse: buildWarehouse,
  factory: buildFactory,
  mall: buildMall,
  university: buildUniversity,
  market: buildMarket,
  marina: buildMarina,
  yachtClub: buildYachtClub,
  beachVilla: buildBeachVilla,
  heroHomes: buildHeroHomesBlock,
  heroHomes2: buildHeroHomes2Block,
  rowhouses: buildRowhousesBlock,
  garage: buildGarage,
  park: buildPark,
};

function radialTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,0.95)');
  g.addColorStop(0.35, 'rgba(255,255,255,0.45)');
  g.addColorStop(0.7, 'rgba(255,255,255,0.14)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function waterTextures() {
  // tiling sea surface: colour + faint highlight streaks
  const size = 256;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const rnd = mulberry32(4242);
  ctx.fillStyle = '#1d6d86';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 90; i++) {
    const y = rnd() * size, x = rnd() * size, len = 30 + rnd() * 90;
    const light = rnd() > 0.45;
    ctx.strokeStyle = light ? `rgba(160,230,245,${0.05 + rnd() * 0.14})` : `rgba(8,40,58,${0.08 + rnd() * 0.14})`;
    ctx.lineWidth = 1 + rnd() * 2.2;
    ctx.beginPath();
    for (let k = 0; k <= 8; k++) {
      const px = x + (k / 8) * len;
      const py = y + Math.sin(k * 1.1 + i) * 3.2;
      if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      // wrap horizontally for seamless tiling
      if (px > size) { ctx.moveTo(px - size, py); }
    }
    ctx.stroke();
  }
  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

function foamTexture() {
  const c = document.createElement('canvas');
  c.width = 64; c.height = 128;
  const ctx = c.getContext('2d');
  const rnd = mulberry32(99);
  ctx.clearRect(0, 0, 64, 128);
  for (let i = 0; i < 60; i++) {
    const x = rnd() * 64, y = rnd() * 128, w = 14 + rnd() * 40, h = 2 + rnd() * 5;
    ctx.fillStyle = `rgba(255,255,255,${0.15 + rnd() * 0.45})`;
    ctx.beginPath();
    ctx.ellipse(x, y, w, h, 0, 0, PI * 2);
    ctx.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(1, 46);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export async function buildCity({ scene, M, quality = 'high', onProgress = () => {} }) {
  const rng = mulberry32(20260707);
  const root = new THREE.Group();
  root.name = 'nova-city';
  scene.add(root);
  const colliders = [];
  const facadeMats = [];
  const poolMats = [];
  const pickups = [];
  const lampPools = [];
  const ctxExtra = {};

  onProgress('Paving Nova City streets', 0.08);
  await tick();

  // =========================================================================
  // 1. Terrain, asphalt, promenade, sand, sea
  // =========================================================================
  {
    const b = new Builder();
    // outside land + beach shelves
    b.plane(840, 1400, -299.4, -0.035, 0, M.grassDry);
    b.plane(17.8, 1400, 123.3, 0.016, 0, M.sand);
    // city asphalt slab
    b.plane(230.7, 230.6, 0.05, 0.0, 0, M.asphalt);
    // promenade + dry beach (only within the city length)
    b.plane(6.1, 230.6, 118.45, 0.03, 0, M.paving);
    b.plane(9.8, 230.6, 126.4, 0.022, 0, M.sand);
    // promenade edge trim + low sea wall
    b.box(0.24, 0.12, 230.6, 121.5, 0.055, 0, M.concrete);
    b.box(0.1, 0.1, 230.6, 115.42, 0.05, 0, M.concreteDark);
    // scattered sand dunes / darker damp patches
    const dr = mulberry32(5150);
    for (let i = 0; i < 34; i++) {
      const dz = -108 + dr() * 216;
      const dx = 122.6 + dr() * 8.0;
      b.cyl(0.9 + dr() * 1.8, 1.1 + dr() * 1.8, 0.05, 9, dx, 0.024, dz, M.sand, { ry: dr() * 3, scale: undefined });
      b.cyl(0.18 + dr() * 0.3, 0.24 + dr() * 0.3, 0.025, 8, dx, 0.036, dz, M.grassDry, { ry: dr() * 3 });
    }
    // beach pebbles / rocks near the shore
    for (let i = 0; i < 26; i++) {
      const rz = -105 + dr() * 210, rx = 128.5 + dr() * 2.8;
      b.sphere(0.12 + dr() * 0.22, rx, 0.06, rz, dr() > 0.5 ? M.rock : M.rockDark, { ws: 6, hs: 4, scale: [1, 0.55, 1], ry: dr() * 3 });
    }
    b.build(root, { castShadow: false, receiveShadow: true });
  }

  // animated sea + foam line
  const waterMap = waterTextures();
  waterMap.repeat.set(28, 64);
  const waterMat = new THREE.MeshStandardMaterial({
    map: waterMap, color: 0xa8d8e4, roughness: 0.14, metalness: 0.35,
    transparent: true, opacity: 0.94, envMapIntensity: 1.25,
  });
  waterMat.name = 'sea';
  {
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(640, 1500), waterMat);
    sea.rotation.x = -PI / 2;
    sea.position.set(131.2 + 320, CITY.seaY, 0);
    sea.receiveShadow = false;
    sea.name = 'sea';
    root.add(sea);
  }
  const foamMat = new THREE.MeshBasicMaterial({ map: foamTexture(), transparent: true, opacity: 0.5, depthWrite: false });
  const foam = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 230.6), foamMat);
  foam.rotation.x = -PI / 2;
  foam.position.set(131.4, 0.045, 0);
  foam.renderOrder = 1;
  root.add(foam);

  // coastal barrier walls framing the playable city (north / south / west)
  {
    const b = new Builder();
    for (const [bx, bz, bw, bd] of [[0, 115.05, 230.9, 0.5], [0, -115.05, 230.9, 0.5], [-115.05, 0, 0.5, 230.6]]) {
      b.box(bw, 0.72, bd, bx, 0.36, bz, M.concrete);
      b.box(bw + (bd > bw ? 0.08 : 0), 0.14, bd + (bw > bd ? 0.08 : 0), bx, 0.8, bz, M.paintFaded);
      b.box(bw + (bd > bw ? -0.02 : 0), 0.16, bd + (bw > bd ? -0.02 : 0), bx, 0.09, bz, M.concreteDark);
    }
    // brushed-metal rail on top of the barrier
    for (const z of [115.05, -115.05]) {
      b.box(231, 0.07, 0.07, 0, 1.32, z, M.metal);
      b.box(231, 0.05, 0.05, 0, 1.08, z, M.metal);
      for (let x = -112; x <= 114; x += 7.6) b.box(0.07, 0.5, 0.07, x, 1.12, z, M.metalDark);
    }
    b.box(0.07, 0.07, 230.6, -115.05, 1.32, 0, M.metal);
    b.box(0.05, 0.05, 230.6, -115.05, 1.08, 0, M.metal);
    for (let z = -112; z <= 112; z += 7.6) b.box(0.07, 0.5, 0.07, -115.05, 1.12, z, M.metalDark);
    b.build(root, { castShadow: true, receiveShadow: true });
  }

  // =========================================================================
  // 2. Sidewalk blocks (all 25) + curbs
  // =========================================================================
  onProgress('Laying sidewalks & curbs', 0.14);
  {
    const b = new Builder();
    for (const cx of BLOCKS) for (const cz of BLOCKS) {
      b.box(34, G, 34, cx, G / 2, cz, M.sidewalk);
      // curbs
      b.box(34.16, 0.2, 0.3, cx, 0.1, cz - 17.0, M.curb);
      b.box(34.16, 0.2, 0.3, cx, 0.1, cz + 17.0, M.curb);
      b.box(0.3, 0.2, 33.7, cx - 17.0, 0.1, cz, M.curb);
      b.box(0.3, 0.2, 33.7, cx + 17.0, 0.1, cz, M.curb);
    }
    b.build(root, { castShadow: false, receiveShadow: true });
  }

  // =========================================================================
  // 3. Road markings, crosswalks, manholes
  // =========================================================================
  onProgress('Painting lane markings', 0.2);
  await tick();
  {
    const b = new Builder();
    const whiteY = 0.014, yellowY = 0.013;
    const span = 115.0;
    // --- N-S roads
    for (const r of ROADS) {
      for (let i = 0; i < ROADS.length - 1; i++) {
        const z0 = ROADS[i] + 7.6, z1 = ROADS[i + 1] - 7.6, len = z1 - z0, zc = (z0 + z1) / 2;
        // double yellow centre
        b.box(0.1, 0.012, len, r - 0.14, yellowY, zc, M.paintYellow);
        b.box(0.1, 0.012, len, r + 0.14, yellowY, zc, M.paintYellow);
        // dashed edge / parking lane lines
        for (let z = z0 + 1.2; z < z1 - 1.4; z += 4.4) {
          b.box(0.09, 0.012, 1.7, r - 4.15, whiteY, z + 0.85, M.paintWhite);
          b.box(0.09, 0.012, 1.7, r + 4.15, whiteY, z + 0.85, M.paintFaded);
        }
      }
      // outer stubs at both ends
      b.box(0.1, 0.012, 4.6, r - 0.14, yellowY, -span + 3.5, M.paintYellow);
      b.box(0.1, 0.012, 4.6, r + 0.14, yellowY, -span + 3.5, M.paintYellow);
      b.box(0.1, 0.012, 4.6, r - 0.14, yellowY, span - 3.5, M.paintYellow);
      b.box(0.1, 0.012, 4.6, r + 0.14, yellowY, span - 3.5, M.paintYellow);
    }
    // --- E-W roads
    for (const r of ROADS) {
      for (let i = 0; i < ROADS.length - 1; i++) {
        const x0 = ROADS[i] + 7.6, x1 = ROADS[i + 1] - 7.6, len = x1 - x0, xc = (x0 + x1) / 2;
        b.box(len, 0.012, 0.1, xc, yellowY, r - 0.14, M.paintYellow);
        b.box(len, 0.012, 0.1, xc, yellowY, r + 0.14, M.paintYellow);
        for (let x = x0 + 1.2; x < x1 - 1.4; x += 4.4) {
          b.box(1.7, 0.012, 0.09, x + 0.85, whiteY, r - 4.15, M.paintWhite);
          b.box(1.7, 0.012, 0.09, x + 0.85, whiteY, r + 4.15, M.paintFaded);
        }
      }
      b.box(5.2, 0.012, 0.1, -112.4, yellowY, r - 0.14, M.paintYellow);
      b.box(5.2, 0.012, 0.1, -112.4, yellowY, r + 0.14, M.paintYellow);
      b.box(5.2, 0.012, 0.1, 112.4, yellowY, r - 0.14, M.paintYellow);
      b.box(5.2, 0.012, 0.1, 112.4, yellowY, r + 0.14, M.paintYellow);
    }
    // --- Crosswalks + stop lines around every intersection
    for (const rx of ROADS) for (const rz of ROADS) {
      for (let k = 0; k < 6; k++) {
        const off = -3.6 + k * 1.44;
        // north & south approaches (stripes run along z)
        b.box(0.56, 0.012, 2.5, rx + off, whiteY, rz - 8.4, M.paintWhite);
        b.box(0.56, 0.012, 2.5, rx + off, whiteY, rz + 8.4, M.paintWhite);
        // east & west approaches (stripes run along x)
        b.box(2.5, 0.012, 0.56, rx - 8.4, whiteY, rz + off, M.paintWhite);
        b.box(2.5, 0.012, 0.56, rx + 8.4, whiteY, rz + off, M.paintWhite);
      }
      // stop lines (right-hand traffic)
      b.box(4.0, 0.012, 0.34, rx - 2.35, whiteY, rz - 10.35, M.paintWhite);
      b.box(4.0, 0.012, 0.34, rx + 2.35, whiteY, rz + 10.35, M.paintWhite);
      b.box(0.34, 0.012, 4.0, rx - 10.35, whiteY, rz - 2.35, M.paintWhite);
      b.box(0.34, 0.012, 4.0, rx + 10.35, whiteY, rz + 2.35, M.paintWhite);
    }
    // --- Manholes, patches, oil marks
    const mr = mulberry32(777);
    for (let i = 0; i < 34; i++) {
      const roadX = ROADS[Math.floor(mr() * 5)], along = -108 + mr() * 216, off = (mr() - 0.5) * 6.5;
      if (i % 2) b.cyl(0.42, 0.42, 0.014, 12, roadX + off, 0.012, along, M.manhole);
      else b.cyl(0.42, 0.42, 0.014, 12, along, 0.012, roadX + off, M.manhole);
    }
    for (let i = 0; i < 26; i++) {
      const roadX = ROADS[Math.floor(mr() * 5)], along = -100 + mr() * 200, off = (mr() - 0.5) * 5;
      const w = 1.2 + mr() * 2.8, d = 0.8 + mr() * 1.8;
      if (i % 2) b.box(w, 0.01, d, roadX + off, 0.009, along, mr() > 0.5 ? M.roadPatch : M.asphaltWet, { ry: mr() * 0.3 });
      else b.box(d, 0.01, w, along, 0.009, roadX + off, M.roadPatch, { ry: mr() * 0.3 });
    }
    b.build(root, { castShadow: false, receiveShadow: true });
  }

  // =========================================================================
  // 4. District blocks
  // =========================================================================
  onProgress('Raising the skyline', 0.26);
  await tick();

  // merged-tree / palm builders + helpers (blocks call these while building)
  const treeB = new Builder();
  const palmB = new Builder();
  const propB = new Builder();

  function addTree(x, z, scale = 1, seed = 1, kind = 'green') {
    if (treeB.buckets.size > 160) treeB.build(root, { castShadow: true, receiveShadow: true });
    const tr = mulberry32((seed | 0) * 7919 + 13);
    const th = (2.6 + tr() * 0.6) * scale;
    const rad = 0.2 * scale + 0.05;
    const lean = (tr() - 0.5) * 0.22;
    treeB.cyl(rad * 0.72, rad, th, 7, x, G + th / 2, z, M.trunk);
    treeB.cyl(rad * 0.42, rad * 0.72, 0.95 * scale, 6, x + lean * 0.45, G + th + 0.35 * scale, z, M.trunk, { rz: -lean * 0.7, rx: lean * 0.3 });
    for (let i = 0; i < 3; i++) {
      const a = tr() * PI * 2;
      treeB.cyl(0.03 * scale, rad * 0.75, 0.55 * scale, 5, x + Math.sin(a) * rad * 0.75, G + 0.14 * scale, z + Math.cos(a) * rad * 0.75, M.trunk, { rx: Math.cos(a) * 0.75, rz: -Math.sin(a) * 0.75 });
    }
    const mats = kind === 'autumn' ? [M.leafAutumn, M.leafAutumn, M.leafDry, M.leaf3] : [M.leaf1, M.leaf2, M.leaf3, M.leaf2];
    const cy = G + th + 1.2 * scale;
    const blobs = 5;
    for (let i = 0; i < blobs; i++) {
      const a = (i / blobs) * PI * 2 + tr() * 0.9;
      const rr = i === 0 ? 0.15 * scale : (0.72 + tr() * 0.45) * scale;
      const br = (i === 0 ? 1.34 : 0.92 + tr() * 0.34) * scale;
      const geo = new THREE.IcosahedronGeometry(br, i === 0 ? 1 : 0);
      treeB.addGeometry(
        geo, mats[i % mats.length],
        makeMatrix(x + Math.sin(a) * rr, cy + (i === 0 ? 0.4 * scale : (tr() - 0.32) * 0.75 * scale), z + Math.cos(a) * rr, tr() * 0.6, tr() * 3, 0, 1, 0.82 + tr() * 0.2, 1),
      );
      geo.dispose();
    }
    colliders.push({ minX: x - rad - 0.08, maxX: x + rad + 0.08, minZ: z - rad - 0.08, maxZ: z + rad + 0.08, minY: G, maxY: G + th, tag: 'tree' });
  }

  function addPalm(x, z, height = 7, seed = 1) {
    const pr = mulberry32(((seed | 0) + 3) * 3571 + 7);
    const baseY = Math.max(groundYAt(x, z), 0.02);
    const segs = 4, segH = height / segs;
    const leanX = (pr() - 0.5) * 1.15, leanZ = (pr() - 0.5) * 1.15;
    for (let i = 0; i < segs; i++) {
      const t = (i + 0.5) / segs, t2 = t * t;
      const rTop = 0.25 - (i + 1) * 0.03, rBot = 0.25 - i * 0.03;
      palmB.cyl(Math.max(0.1, rTop), rBot, segH + 0.05, 7, x + leanX * t2, baseY + segH * (i + 0.5), z + leanZ * t2, M.palmTrunk);
      palmB.cyl(Math.max(0.11, rTop) + 0.035, Math.max(0.11, rTop) + 0.035, 0.07, 7, x + leanX * t2, baseY + segH * i + 0.04, z + leanZ * t2, M.trunk);
    }
    const tx = x + leanX, ty = baseY + height, tz = z + leanZ;
    const n = 9;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * PI * 2 + pr() * 0.35;
      const tilt = 0.32 + pr() * 0.5;
      const len = (1.65 + pr() * 0.65) * (height / 7);
      const geo = new THREE.SphereGeometry(0.5, 6, 4);
      const ct = Math.cos(tilt), st = Math.sin(tilt);
      palmB.addGeometry(geo, i === 3 || i === 7 ? M.leaf3 : M.palmLeaf, makeMatrix(
        tx + Math.sin(a) * ct * len, ty + 0.06 - st * len * 0.5, tz + Math.cos(a) * ct * len, tilt, a, 0, 0.44, 0.06, len * 2.05,
      ));
      geo.dispose();
    }
    for (let i = 0; i < 3; i++) {
      const a = pr() * PI * 2 + i * 2.1;
      const geo = new THREE.SphereGeometry(0.5, 5, 4);
      palmB.addGeometry(geo, M.leafDry, makeMatrix(tx + Math.sin(a) * 0.35, ty - 0.55 - pr() * 0.25, tz + Math.cos(a) * 0.35, 1.15, a, 0, 0.32, 0.05, 1.9));
      geo.dispose();
    }
    for (let i = 0; i < 3; i++) {
      palmB.sphere(0.1, tx + Math.sin(i * 2.1) * 0.16, ty - 0.05, tz + Math.cos(i * 2.1) * 0.16, M.woodDark, { ws: 6, hs: 4 });
    }
    colliders.push({ minX: x - 0.3, maxX: x + 0.3, minZ: z - 0.3, maxZ: z + 0.3, minY: G, maxY: G + height * 0.6, tag: 'palm' });
  }

  const ctx = {
    parent: root, colliders, M, facadeMats, poolMats, pickups, lampPools,
    addTree, addPalm, addPalmRaw: addPalm,
  };
  for (let i = 0; i < BLOCK_PLAN.length; i++) {
    const block = BLOCK_PLAN[i];
    const builder = BLOCK_BUILDERS[block.type];
    if (!builder) { console.warn('[city] no builder for block type', block.type); continue; }
    ctx.block = block;
    ctx.rng = mulberry32(hashString(`${block.type}:${block.name || block.cx + ',' + block.cz}`));
    onProgress(`Building ${block.name || (block.type === 'heroHomes' ? 'Khan family home' : block.type === 'heroHomes2' ? 'Maple Heights' : block.type)}`, 0.26 + 0.36 * (i / BLOCK_PLAN.length));
    try {
      builder(ctx);
    } catch (err) {
      console.error('[city] block build failed:', block.type, block.name, err);
    }
    everyN(i, 3, tick);
    if (i % 3 === 2) { await tick(); await tick(); }
  }
  const extraTrees = { addTree, addPalm };
  ctxExtra.helpers = extraTrees;

  // =========================================================================
  // 5. Street lamps, traffic signals, street trees, promenade & beach props
  // =========================================================================
  onProgress('Installing street lights & signals', 0.66);
  await tick();

  function streetLamp(x, z, armDx, armDz) {
    // pole
    propB.cyl(0.17, 0.22, 0.55, 8, x, 0.275, z, M.metalDark);
    propB.cyl(0.075, 0.11, 6.2, 8, x, 3.4, z, M.metalDark);
    propB.cyl(0.13, 0.13, 0.08, 8, x, 0.56, z, M.metal);
    const ax = x + armDx * 0.85, az = z + armDz * 0.85;
    // curved arm as two segments
    const ryArm = Math.atan2(armDx, armDz);
    propB.box(armDx ? 1.9 : 0.085, 0.085, armDz ? 1.9 : 0.085, ax, 6.62, az, M.metalDark);
    propB.box(0.085, 0.5, 0.085, x + armDx * 0.12, 6.43, z + armDz * 0.12, M.metalDark, { rz: armDx ? -armDx * 0.5 : 0, rx: armDz ? armDz * 0.5 : 0 });
    // cobra head
    const hx = x + armDx * 1.95, hz = z + armDz * 1.95;
    propB.box(armDx ? 0.85 : 0.34, 0.15, armDz ? 0.85 : 0.34, hx, 6.63, hz, M.metalDark);
    propB.box(armDx ? 0.62 : 0.24, 0.05, armDz ? 0.62 : 0.24, hx, 6.54, hz, M.bulbWhite);
    colliders.push({ minX: x - 0.2, maxX: x + 0.2, minZ: z - 0.2, maxZ: z + 0.2, minY: 0.16, maxY: 6.5, tag: 'lamp' });
    lampPools.push({ x: hx, z: hz, y: 0.19, r: 8.4, color: 0xffc17a, intensity: 0.72 });
    void ryArm;
  }

  // N-S roads: lamps sit on the sidewalk edge (5.9m from road centre)
  ROADS.forEach((r, ri) => {
    const zs = [-90, -46, -2, 42, 86];
    zs.forEach((z, k) => {
      const side = (k + ri) % 2 === 0 ? -1 : 1;
      streetLamp(r + side * 5.95, z + (ri % 2 ? 8 : -6), -side, 0);
      const side2 = -side;
      streetLamp(r + side2 * 5.95, z + (ri % 2 ? -10 : 12) + 22 * Math.sign(side2), side, 0);
    });
  });
  // E-W roads
  ROADS.forEach((r, ri) => {
    const xs = [-86, -40, 4, 48, 92];
    xs.forEach((x, k) => {
      const side = (k + ri) % 2 === 0 ? 1 : -1;
      streetLamp(x + (ri % 2 ? 9 : -7), r + side * 5.95, 0, -side);
      const side2 = -side;
      streetLamp(x + (ri % 2 ? -11 : 11) + 20 * Math.sign(x + 10), r + side2 * 5.95, 0, side);
    });
  });

  // traffic signals at the four central intersections
  function trafficSignal(ix, iz) {
    const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (const [sx, sz] of corners) {
      const px = ix + sx * 5.75, pz = iz + sz * 5.75;
      propB.cyl(0.19, 0.25, 0.5, 8, px, 0.25, pz, M.concreteDark);
      propB.cyl(0.08, 0.12, 5.4, 8, px, 2.95, pz, M.metalDark);
      // mast arm reaching over the road in both directions
      propB.box(3.6, 0.1, 0.1, px - sx * 1.8, 5.35, pz, M.metalDark);
      propB.box(0.1, 0.1, 3.6, px, 5.35, pz - sz * 1.8, M.metalDark);
      // signal head hanging on the arm along x
      const hx = px - sx * 3.0, hz = pz;
      propB.box(0.42, 1.15, 0.34, hx, 4.85, hz, M.plasticDark);
      propB.box(0.34, 0.3, 0.05, hx, 5.22, hz + 0.19, M.lampOff);
      propB.box(0.34, 0.3, 0.05, hx, 4.85, hz + 0.19, M.lampAmber);
      propB.box(0.34, 0.3, 0.05, hx, 4.48, hz + 0.19, M.lampOff);
      propB.box(0.34, 0.3, 0.05, hx, 5.22, hz - 0.19, M.lampOff);
      propB.box(0.34, 0.3, 0.05, hx, 4.85, hz - 0.19, M.lampAmber);
      propB.box(0.34, 0.3, 0.05, hx, 4.48, hz - 0.19, M.lampOff);
      propB.box(0.34, 1.3, 0.42, px, 4.8, pz - sz * 3.0, M.plasticDark);
      propB.box(0.05, 0.3, 0.34, px + 0.19, 5.15, pz - sz * 3.0, M.lampOff);
      propB.box(0.05, 0.3, 0.34, px + 0.19, 4.78, pz - sz * 3.0, M.lampAmber);
      propB.box(0.05, 0.3, 0.34, px - 0.19, 5.15, pz - sz * 3.0, M.lampOff);
      propB.box(0.05, 0.3, 0.34, px - 0.19, 4.78, pz - sz * 3.0, M.lampAmber);
      colliders.push({ minX: px - 0.25, maxX: px + 0.25, minZ: pz - 0.25, maxZ: pz + 0.25, minY: 0.16, maxY: 5.0, tag: 'signal' });
    }
  }
  for (const [ix, iz] of [[-22, -22], [22, 22], [22, -22], [-22, 22]]) trafficSignal(ix, iz);

  // Street trees along sidewalks (skipping driveways & building entrances is
  // not critical because the sidewalk ring is 3m wide and always outside lots)
  function sidewalkFurniture() {
    const sr = mulberry32(31337);
    for (let bi = 0; bi < 5; bi++) for (let bj = 0; bj < 5; bj++) {
      const cx = BLOCKS[bi], cz = BLOCKS[bj];
      const planIdx = bj * 5 + bi;
      const plan = BLOCK_PLAN[planIdx];
      // trees on the sidewalk ring, 16.2m from block centre
      const edge = 16.15;
      const sides = [
        { rot: 0, pts: [[-9, -1], [4, -1], [11.5, -1]] }, // north side (z = cz - edge)
      ];
      void sides;
      // place trees on north & south sidewalks at x offsets, east/west at z offsets
      const offsNS = [-8.5, 3.2, 11.2];
      const offsEW = [-6.8, 5.4];
      for (const off of offsNS) {
        if (sr() < 0.72) {
          const zoff = sr() < 0.5 ? -edge : edge;
          // keep clear of gates / driveways near the centre of each side
          if (plan.type === 'tower' || plan.type === 'mall' || plan.type === 'warehouse' || plan.type === 'market') { if (Math.abs(off) < 6) continue; }
          if (plan.type === 'heroHomes' || plan.type === 'heroHomes2' || plan.type === 'rowhouses') { if (Math.abs(off) < 4) continue; }
          addTree(cx + off, cz + zoff, 0.72 + sr() * 0.22, 100 + bi * 31 + bj * 7 + Math.round(off), sr() < 0.18 ? 'autumn' : 'green');
        }
      }
      for (const off of offsEW) {
        if (sr() < 0.62) {
          const xoff = sr() < 0.5 ? -edge : edge;
          if (plan.type === 'tower' || plan.type === 'garage' || plan.type === 'mall') { if (off < 0) continue; }
          addTree(cx + xoff, cz + off, 0.68 + sr() * 0.2, 300 + bi * 17 + bj * 23 + Math.round(off), sr() < 0.15 ? 'autumn' : 'green');
        }
      }
    }
    // extra street trees along the residential blocks' lots (corners of front yards are already landscaped)
    const extra = [[-88, 44, 1.0], [-66 + 22, 0, 0], [44, -22, 0]];
    void extra;
  }
  sidewalkFurniture();

  // A few benches, bins and newspaper boxes along the busier sidewalks
  function streetBench(x, z, ry) {
    const ca = Math.cos(ry), sa = Math.sin(ry);
    const P = (lx, lz) => [x + lx * ca + lz * sa, z - lx * sa + lz * ca];
    for (let i = 0; i < 3; i++) { const [sx, sz] = P(0, -0.1 + i * 0.15); propB.box(1.7, 0.05, 0.12, sx, 0.46, sz, M.woodLight, { ry }); }
    for (let i = 0; i < 2; i++) { const [sx, sz] = P(0, -0.28 - i * 0.04); propB.box(1.7, 0.12, 0.05, sx, 0.64 + i * 0.16, sz, M.woodLight, { ry, rx: -0.18 }); }
    for (const ex of [-0.74, 0.74]) {
      for (const ez of [-0.18, 0.2]) { const [lx, lz] = P(ex, ez); propB.box(0.06, 0.46, 0.06, lx, 0.23, lz, M.metalDark, { ry }); }
      const [lx, lz] = P(ex, -0.3); propB.box(0.06, 0.55, 0.06, lx, 0.72, lz, M.metalDark, { ry, rx: -0.18 });
    }
    const hx = Math.abs(ca) * 0.9 + Math.abs(sa) * 0.34, hz = Math.abs(sa) * 0.9 + Math.abs(ca) * 0.34;
    colliders.push({ minX: x - hx, maxX: x + hx, minZ: z - hz, maxZ: z + hz, minY: 0.16, maxY: 1.0, tag: 'bench' });
  }
  streetBench(-39.5, 16.95, PI); // outside Khan Motors on the north side of the road? (front faces -z)
  streetBench(44 - 9, 0 - 16.95, 0);
  streetBench(88 + 9, 16.9, PI);
  streetBench(0 + 10.5, 88 - 16.95, 0);

  // =========================================================================
  // 6. Promenade, beach & pier
  // =========================================================================
  onProgress('Building the beach & pier', 0.78);
  await tick();

  // promenade lamps + benches + palms
  for (const pz of [-92, -48, -4, 40, 84]) {
    // sea-side promenade lamp (arm leans over the promenade)
    const lx = 120.7, lz = pz;
    propB.cyl(0.17, 0.22, 0.5, 8, lx, 0.25, lz, M.metalDark);
    propB.cyl(0.07, 0.1, 4.4, 8, lx, 2.5, lz, M.metalDark);
    propB.box(1.3, 0.08, 0.08, lx - 0.65, 4.72, lz, M.metalDark);
    propB.box(0.44, 0.13, 0.34, lx - 1.3, 4.68, lz, M.metalDark);
    propB.box(0.34, 0.05, 0.26, lx - 1.3, 4.6, lz, M.bulbWhite);
    propB.sphere(0.11, lx, 4.82, lz, M.brass, { ws: 8, hs: 6 });
    colliders.push({ minX: lx - 0.2, maxX: lx + 0.2, minZ: lz - 0.2, maxZ: lz + 0.2, minY: 0.03, maxY: 4.6, tag: 'lamp' });
    lampPools.push({ x: lx - 1.2, z: lz, y: 0.15, r: 7.2, color: 0xffc98a, intensity: 0.7 });
  }
  // palms along the promenade
  for (let i = 0; i < 11; i++) {
    const pz = -104 + i * 20.8;
    if (Math.abs(pz - 51) < 6) continue;
    addPalm(120.45, pz + (i % 2 ? 1.5 : -1.2), 6.4 + (i % 3) * 0.8, 40 + i);
  }
  // beach palms
  for (const [px, pz, ph] of [[124.2, -84, 7.2], [126.4, -38, 6.2], [123.6, 12.5, 7.8], [125.8, 86, 6.8], [124.0, 104, 7.0]]) {
    addPalm(px, pz, ph, Math.round(px * 3 + pz));
  }
  // promenade benches facing the sea (+x), with bins
  for (const bz of [-74, -30, 14, 78, 100]) {
    streetBench(120.55, bz, PI / 2);
    propB.cyl(0.26, 0.23, 0.78, 10, 119.6, 0.42, bz + 1.8, M.plasticGreen);
    propB.cyl(0.28, 0.28, 0.06, 10, 119.6, 0.84, bz + 1.8, M.plasticDark);
  }
  // promenade sea-side railing (gaps at the pier) + sea wall
  {
    const railMat = M.metalDark;
    const runs = [[-114.6, 47.4], [54.6, 114.6]];
    for (const [z0, z1] of runs) {
      const len = z1 - z0, zc = (z0 + z1) / 2;
      propB.box(0.42, 0.42, len, 131.1, 0.09, zc, M.concrete); // sea wall
      propB.box(0.08, 0.08, len, 131.1, 1.1, zc, railMat);
      propB.box(0.05, 0.05, len, 131.1, 0.74, zc, railMat);
      propB.box(0.05, 0.05, len, 131.1, 0.42, zc, railMat);
      const n = Math.floor(len / 2.6);
      for (let i = 0; i <= n; i++) {
        const z = z0 + (i / n) * len;
        propB.box(0.07, 1.02, 0.07, 131.1, 0.62, z, railMat);
      }
      colliders.push({ minX: 130.82, maxX: 131.4, minZ: z0, maxZ: z1, minY: 0.03, maxY: 1.2, tag: 'railing' });
    }
    // view pouches along the railing with coin telescopes
    for (const tz of [-60, 70]) {
      propB.cyl(0.07, 0.11, 1.15, 8, 130.45, 0.6, tz, M.metalDark);
      propB.cyl(0.13, 0.1, 0.3, 10, 130.45, 1.28, tz, M.metalPanelBlue);
      propB.cyl(0.055, 0.055, 0.42, 8, 130.3, 1.3, tz, M.steel, { rz: PI / 2 });
      colliders.push({ minX: 130.25, maxX: 130.65, minZ: tz - 0.2, maxZ: tz + 0.2, minY: 0.03, maxY: 1.4, tag: 'telescope' });
    }
  }

  // pier (walkable deck at y = 0.12 with railings, lamps and an end pavilion)
  {
    const { minX, maxX, minZ, maxZ, floorY } = CITY.pier;
    const pcx = (minX + maxX) / 2, plen = maxX - minX, pw = maxZ - minZ, pcz = (minZ + maxZ) / 2;
    propB.box(plen, 0.14, pw, pcx, floorY - 0.07, pcz, M.floorWoodDark);
    // plank lines
    for (let x = minX + 0.5; x < maxX; x += 0.8) propB.box(0.035, 0.015, pw - 0.1, x, floorY + 0.008, pcz, M.woodDark);
    // supporting piles
    for (let x = minX + 2; x < maxX; x += 4.2) for (const z of [minZ + 0.3, maxZ - 0.3]) {
      propB.cyl(0.2, 0.24, 3.2, 8, x, floorY - 1.75, z, M.woodDark);
    }
    // rails (players are kept inside by colliders)
    for (const [z, s] of [[minZ, -1], [maxZ, 1]]) {
      const railMat = M.woodDark;
      propB.box(plen, 0.09, 0.1, pcx, floorY + 1.02, z, railMat);
      propB.box(plen, 0.06, 0.07, pcx, floorY + 0.62, z, railMat);
      const n = Math.round(plen / 2.4);
      for (let i = 0; i <= n; i++) {
        const x = minX + (i / n) * plen;
        if (Math.abs(x - maxX) < 0.4) continue;
        propB.box(0.1, 1.05, 0.1, x, floorY + 0.52, z, M.woodDark);
      }
      colliders.push({ minX: minX, maxX: maxX, minZ: Math.min(z, z + s * 0.5), maxZ: Math.max(z, z + s * 0.5), minY: floorY, maxY: floorY + 1.25, tag: 'pierRail' });
    }
    // end railing
    const endX = maxX + 0.1;
    propB.box(0.1, 0.09, pw, endX, floorY + 1.02, pcz, M.woodDark);
    propB.box(0.07, 0.06, pw, endX, floorY + 0.62, pcz, M.woodDark);
    for (let z = minZ; z <= maxZ + 0.01; z += 1.4) propB.box(0.1, 1.05, 0.1, endX, floorY + 0.52, z, M.woodDark);
    colliders.push({ minX: endX - 0.25, maxX: endX + 0.25, minZ: minZ, maxZ: maxZ, minY: floorY, maxY: floorY + 1.25, tag: 'pierRail' });

    // end pavilion: four posts + pitched roof + bench
    const pavX = maxX - 3.2;
    for (const px of [pavX - 2.1, pavX + 2.1]) for (const pz of [minZ + 0.55, maxZ - 0.55]) {
      propB.box(0.18, 2.9, 0.18, px, floorY + 1.45, pz, M.woodDark);
      colliders.push({ minX: px - 0.16, maxX: px + 0.16, minZ: pz - 0.16, maxZ: pz + 0.16, minY: floorY, maxY: floorY + 2.9, tag: 'pavilion' });
    }
    propB.box(5.1, 0.16, pw + 0.2, pavX, floorY + 3.0, pcz, M.woodDark);
    // gable roof (ridge along z? use ridge along x for a front-facing gable)
    const rise = 1.0, run = (pw + 0.8) / 2, ang = Math.atan2(rise, run), sl = Math.hypot(rise, run) + 0.05;
    propB.box(5.4, 0.11, sl, pavX, floorY + 3.08 + rise / 2, pcz - run / 2 + 0.1, M.roofTin, { rx: -ang });
    propB.box(5.4, 0.11, sl, pavX, floorY + 3.08 + rise / 2, pcz + run / 2 - 0.1, M.roofTin, { rx: ang });
    propB.box(5.5, 0.12, 0.2, pavX, floorY + 3.08 + rise, pcz, M.woodDark);
    // hanging lanterns
    for (const lz of [minZ + 1.4, maxZ - 1.4]) {
      propB.cyl(0.02, 0.02, 0.4, 6, pavX, floorY + 2.72, lz, M.metalDark);
      propB.sphere(0.15, pavX, floorY + 2.48, lz, M.bulbWarm, { ws: 8, hs: 6 });
    }
    lampPools.push({ x: pavX, z: pcz, y: floorY + 0.03, r: 4.8, color: 0xffc27a, intensity: 0.85 });
    // bench facing out to sea
    streetBench(pavX + 0.9, pcz, PI / 2);
    // life ring on a post
    propB.cyl(0.07, 0.08, 1.5, 8, 133.4, floorY + 0.75, maxZ + 0.05, M.paintWhite);
    propB.cyl(0.34, 0.34, 0.12, 14, 133.4, floorY + 1.2, maxZ + 0.14, M.cone, { rx: PI / 2 });
    propB.cyl(0.19, 0.19, 0.14, 14, 133.4, floorY + 1.2, maxZ + 0.15, M.paintWhite, { rx: PI / 2 });
    lampPools.push({ x: 131.6, z: pcz, y: floorY + 0.03, r: 5.0, color: 0xffc27a, intensity: 0.55 });
  }

  // lifeguard tower + beach umbrellas & loungers
  {
    const lgx = 126.8, lgz = 24.0;
    for (const [ox, oz] of [[-0.9, -0.9], [0.9, -0.9], [-0.9, 0.9], [0.9, 0.9]]) {
      propB.box(0.16, 2.4, 0.16, lgx + ox, 0.03 + 1.2, lgz + oz, M.woodLight);
    }
    propB.box(2.3, 0.14, 2.3, lgx, 2.35, lgz, M.wood);
    propB.box(2.0, 1.5, 0.1, lgx, 3.2, lgz - 1.0, M.plasterWhite);
    propB.box(2.2, 1.5, 0.1, lgx + 1.0, 3.2, lgz, M.plasterWhite, { ry: PI / 2 });
    propB.box(1.5, 0.55, 0.08, lgx, 3.55, lgz - 0.94, M.glassDark);
    propB.box(3.1, 0.12, 3.2, lgx, 4.06, lgz, M.awningRed, { rz: 0.08 });
    propB.box(0.1, 0.9, 0.1, lgx - 1.4, 3.85, lgz, M.woodDark);
    propB.cyl(0.03, 0.03, 1.7, 6, lgx - 1.6, 4.6, lgz + 1.0, M.metal);
    propB.box(0.7, 0.45, 0.04, lgx - 1.6, 5.25, lgz + 1.0, M.redMetal);
    // ladder
    for (const ox of [-0.3, 0.3]) propB.box(0.06, 2.3, 0.06, lgx - 1.25, 1.2, lgz + ox, M.woodLight, { rz: -0.3 });
    for (let i = 0; i < 5; i++) propB.box(0.62, 0.05, 0.06, lgx - 1.0 - i * 0.11, 0.35 + i * 0.42, lgz, M.wood);
    colliders.push({ minX: lgx - 1.5, maxX: lgx + 1.5, minZ: lgz - 1.2, maxZ: lgz + 1.2, minY: 0.03, maxY: 4.2, tag: 'lifeguard' });

    // beach sets: umbrella + two loungers + towel
    const sets = [[125.6, -16, 0.2, 0xffffff], [127.4, 4.5, -0.3, 0], [124.6, 36.5, 0.1, 0], [126.6, 68, 0.4, 0], [124.8, 92, -0.2, 0], [126.2, -62, 0.15, 0]];
    sets.forEach(([ux, uz, ry, _unused], si) => {
      const ca = Math.cos(ry), sa = Math.sin(ry);
      const P = (lx, lz) => [ux + lx * ca + lz * sa, uz - lx * sa + lz * ca];
      // parasol
      propB.cyl(0.045, 0.055, 2.45, 8, ux, 1.26, uz, M.woodLight);
      propB.cyl(0.1, 1.5, 0.46, 12, ux, 2.52, uz, si % 2 ? M.awningRed : M.awningCream, { ry });
      propB.cyl(0.1, 1.5, 0.46, 12, ux, 2.52, uz, si % 2 ? M.awningCream : M.awningRed, { ry: ry + PI / 4, thetaLength: PI, open: true });
      propB.sphere(0.07, ux, 2.8, uz, M.woodDark, { ws: 6, hs: 5 });
      const [px, pz] = P(0, 0);
      colliders.push({ minX: px - 0.15, maxX: px + 0.15, minZ: pz - 0.15, maxZ: pz + 0.15, minY: 0.03, maxY: 2.4, tag: 'parasol' });
      // loungers
      for (const lz of [-0.95, 0.95]) {
        const [lx, lc] = P(1.05, lz);
        propB.box(1.95, 0.09, 0.66, lx, 0.36, lc, M.woodLight, { ry });
        propB.box(1.3, 0.1, 0.6, lx - 0.25 * ca, 0.47, lc + 0.25 * sa, M.fabricCream, { ry });
        propB.box(0.72, 0.1, 0.6, lx - 0.72 * ca, 0.68, lc + 0.72 * sa, M.fabricCream, { ry, rz: 0.0, rx: 0.0 });
        for (const o of [-0.85, 0.85]) for (const o2 of [-0.25, 0.25]) {
          const [fx, fz] = P(1.05 + o, lz + o2);
          propB.box(0.06, 0.32, 0.06, fx, 0.17, fz, M.woodDark, { ry });
        }
      }
      // towel on the sand
      const [tx, tz] = P(-0.75, 0.15);
      propB.box(0.75, 0.025, 1.7, tx, 0.045, tz, si % 3 === 0 ? M.fabricTeal : si % 3 === 1 ? M.fabricMustard : M.fabricMaroon, { ry: ry + 0.2 });
    });

    // surfboard rack near the promenade
    const sbx = 122.9, sbz = -41;
    for (const oz of [-0.7, 0.7]) propB.box(0.1, 1.15, 0.1, sbx, 0.6, sbz + oz, M.woodDark);
    propB.box(0.09, 0.09, 1.6, sbx, 1.12, sbz, M.woodDark);
    for (let i = 0; i < 4; i++) {
      const colors = [M.paintYellow, M.redMetal, M.awningGreen, M.blueMetal];
      propB.addGeometry(new THREE.SphereGeometry(0.5, 7, 5), colors[i], makeMatrix(sbx + 0.05, 0.72, sbz - 0.55 + i * 0.37, 0.13, 0.2 * (i - 1.5), 0, 0.1, 2.25, 0.56));
    }
    colliders.push({ minX: sbx - 0.25, maxX: sbx + 0.25, minZ: sbz - 0.8, maxZ: sbz + 0.8, minY: 0.03, maxY: 1.5, tag: 'surfRack' });
    // beach volleyball net + a few huts? keep it airy: add two simple beach showers
    for (const [sx, sz] of [[122.5, -8], [122.5, 58]]) {
      propB.cyl(0.06, 0.07, 2.3, 8, sx, 1.18, sz, M.metal);
      propB.box(0.6, 0.06, 0.06, sx + 0.28, 2.3, sz, M.metal);
      propB.cyl(0.18, 0.08, 0.08, 10, sx + 0.55, 2.25, sz, M.metal);
      propB.box(0.9, 0.08, 0.9, sx, 0.06, sz, M.woodDark);
      colliders.push({ minX: sx - 0.12, maxX: sx + 0.12, minZ: sz - 0.12, maxZ: sz + 0.12, minY: 0.03, maxY: 2.3, tag: 'shower' });
    }
  }

  // beach entrance arch from the promenade at the end of the central axis (z = 100ish? choose z = 18)
  {
    const ex = 121.6, ez = 30.5;
    for (const oz of [-1.8, 1.8]) {
      propB.box(0.24, 3.2, 0.24, ex, 1.62, ez + oz, M.woodDark);
      propB.box(0.5, 0.3, 0.5, ex, 0.15, ez + oz, M.concrete);
    }
    propB.box(0.3, 0.24, 4.4, ex, 3.35, ez, M.woodDark);
    colliders.push({ minX: ex - 0.22, maxX: ex + 0.22, minZ: ez - 2.0, maxZ: ez - 1.6, minY: 0, maxY: 3.4, tag: 'arch' });
    colliders.push({ minX: ex - 0.22, maxX: ex + 0.22, minZ: ez + 1.6, maxZ: ez + 2.0, minY: 0, maxY: 3.4, tag: 'arch' });
  }

  // =========================================================================
  // 7. Distant mountain ring
  // =========================================================================
  {
    const b = new Builder();
    const mr = mulberry32(808);
    for (let ring = 0; ring < 2; ring++) {
      const count = ring === 0 ? 16 : 14;
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * PI * 2 + mr() * 0.25;
        // keep the sea horizon (east) open
        const cxr = Math.cos(ang), szr = Math.sin(ang);
        if (cxr > 0.62) continue;
        const dist = ring === 0 ? 520 + mr() * 90 : 760 + mr() * 140;
        const h = (ring === 0 ? 70 : 120) + mr() * 100;
        const rad = 110 + mr() * 110;
        const geo = new THREE.ConeGeometry(rad, h, 7, 1);
        b.addGeometry(geo, ring === 0 ? M.mountain : M.mountainFar, makeMatrix(cxr * dist, h * 0.42 - 6, szr * dist, 0, mr() * 3, 0, 1 + mr() * 0.5, 1, 1 + mr() * 0.5));
        geo.dispose();
      }
    }
    const m = b.build(root, { castShadow: false, receiveShadow: false });
    m.forEach((mesh) => { mesh.frustumCulled = true; });
  }

  // =========================================================================
  // 8. Build merged vegetation & prop buckets + light pools
  // =========================================================================
  onProgress('Planting trees & hanging the lights', 0.9);
  await tick();
  treeB.build(root, { castShadow: true, receiveShadow: true });
  palmB.build(root, { castShadow: true, receiveShadow: true });
  propB.build(root, { castShadow: true, receiveShadow: true });

  // light pool decals (additive quads with vertex colour)
  const poolMat = new THREE.MeshBasicMaterial({
    map: radialTexture(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexColors: true, opacity: 0, toneMapped: true, side: THREE.DoubleSide, fog: false,
  });
  poolMat.name = 'light-pools';
  {
    const pos = [], uv = [], colr = [], idx = [];
    const c = new THREE.Color();
    for (const p of lampPools) {
      c.set(p.color ?? 0xffc27a);
      const r = p.r, y = p.y ?? 0.19;
      const q = [[-r, -r], [r, -r], [r, r], [-r, r]];
      const o = pos.length / 3;
      for (const [dx, dz] of q) {
        pos.push(p.x + dx, y, p.z + dz);
        uv.push((dx / r + 1) / 2, (dz / r + 1) / 2);
        colr.push(c.r, c.g, c.b);
      }
      idx.push(o, o + 1, o + 2, o, o + 2, o + 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute(colr, 3));
    g.setIndex(idx);
    const pools = new THREE.Mesh(g, poolMat);
    pools.name = 'light-pools';
    pools.frustumCulled = false;
    pools.renderOrder = 2;
    root.add(pools);
  }

  // =========================================================================
  // 9. Done — return bindings
  // =========================================================================
  const world = {
    root, colliders, facadeMats, poolMats, pickups, lampPools, waterMat, waterMap, foam, foamMat, poolMat,
    ctxExtra,
    update(dt, elapsed, nightFactor) {
      waterMap.offset.x = (elapsed * 0.006) % 1;
      waterMap.offset.y = (elapsed * 0.012) % 1;
      foam.position.x = 131.4 + Math.sin(elapsed * 0.7) * 0.35;
      foamMat.opacity = 0.32 + 0.22 * Math.sin(elapsed * 0.9) + 0.12 * nightFactor;
      poolMat.opacity = Math.pow(nightFactor, 1.25) * 0.95;
    },
  };
  onProgress('Nova City is ready', 1);
  return world;
}

function everyN(i, n, fn) { if (i % n === n - 1) fn(); }
