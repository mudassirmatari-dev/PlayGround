// Nova Park — the green heart of the city on block (0, 0). It holds the
// Café Nova corner building (door to the café interior), a fountain plaza,
// a playground, shade trees and plenty of benches.
import * as THREE from 'three';
import { Builder } from './builder.js';
import { makeSign } from './signs.js';

const G = 0.16;
const PI = Math.PI;

export function buildPark(ctx) {
  const { block, parent, colliders, M } = ctx;
  const cx = block.cx, cz = block.cz;
  const group = new THREE.Group();
  group.position.set(cx, G, cz);
  parent.add(group);
  const b = new Builder();

  const col = (x1, x2, z1, z2, minY, maxY, tag = 'park') => {
    colliders.push({
      minX: cx + Math.min(x1, x2), maxX: cx + Math.max(x1, x2),
      minZ: cz + Math.min(z1, z2), maxZ: cz + Math.max(z1, z2),
      minY: G + minY, maxY: G + maxY, tag,
    });
  };
  const lamp = (x, z, r = 5.4, color = 0xffc98a) => {
    if (ctx.lampPools) ctx.lampPools.push({ x: cx + x, z: cz + z, y: G + 0.075, r, color, intensity: 0.75 });
  };

  // -------------------------------------------------------------------------
  // Lawns, paths, plaza
  // -------------------------------------------------------------------------
  b.plane(28, 28, 0, 0.008, 0, M.grass, { uv: false });
  // softer mown patches for depth
  for (const [px, pz, pw, pd] of [[-9.6, 9.4, 8.4, 8.0], [2.6, 11.2, 5.6, 4.2], [10.6, 6.6, 5.6, 8.6]]) {
    b.box(pw, 0.012, pd, px, 0.014, pz, M.grassDry);
  }
  const plazaX = 0.6, plazaZ = 4.6, plazaR = 5.0;
  // main paths (N-S and E-W)
  b.plane(2.6, 14.4, 0.6, 0.022, -7.0, M.paving, { uv: false });
  b.plane(2.6, 3.6, 0.6, 0.022, 12.2, M.paving, { uv: false });
  b.plane(9.6, 2.6, -8.6, 0.022, 4.6, M.paving, { uv: false });
  b.plane(8.6, 2.6, 9.9, 0.022, 4.6, M.paving, { uv: false });
  // path edging
  for (const sx of [-1.3, 1.3]) {
    b.box(0.12, 0.07, 14.4, 0.6 + sx, 0.03, -7.0, M.concrete);
    b.box(0.12, 0.07, 3.6, 0.6 + sx, 0.03, 12.2, M.concrete);
  }
  for (const sz of [-1.3, 1.3]) {
    b.box(9.6, 0.07, 0.12, -8.6, 0.03, 4.6 + sz, M.concrete);
    b.box(8.6, 0.07, 0.12, 9.9, 0.03, 4.6 + sz, M.concrete);
  }
  // circular plaza
  b.cyl(plazaR + 0.15, plazaR + 0.15, 0.05, 40, plazaX, 0.025, plazaZ, M.concrete);
  b.cyl(plazaR, plazaR, 0.06, 40, plazaX, 0.042, plazaZ, M.paving);
  b.cyl(plazaR - 0.55, plazaR - 0.55, 0.016, 40, plazaX, 0.08, plazaZ, M.pavingDark);
  // café terrace paving (in front of the café, connecting to the E-W path)
  b.plane(2.9, 11.4, -5.95, 0.026, 0.3, M.paving, { uv: false });
  b.box(0.1, 0.05, 11.4, -4.5, 0.035, 0.3, M.concrete);

  // -------------------------------------------------------------------------
  // Café Nova building  (front faces +x at x = -7.3, door at z = -1.8)
  // -------------------------------------------------------------------------
  {
    const x0 = -13.7, x1 = -7.3, z0 = -5.4, z1 = 2.0, h = 4.0;
    const bcx = (x0 + x1) / 2, bcz = (z0 + z1) / 2, bw = x1 - x0, bd = z1 - z0;
    // foundation + shell
    b.box(bw + 0.3, 0.3, bd + 0.3, bcx, 0.15, bcz, M.concreteDark);
    b.box(bw, 0.75, bd, bcx, 0.375, bcz, M.brick);
    b.box(bw, h - 0.75, bd, bcx, 0.75 + (h - 0.75) / 2, bcz, M.plasterBlueGrey);
    // cornice, parapet, flat roof
    b.box(bw + 0.3, 0.16, bd + 0.3, bcx, h - 0.05, bcz, M.trimCream);
    b.box(bw, 0.42, bd, bcx, h + 0.16, bcz, M.plasterGrey);
    b.box(bw + 0.16, 0.1, bd + 0.16, bcx, h + 0.42, bcz, M.concrete);
    b.box(bw - 0.3, 0.05, bd - 0.3, bcx, h + 0.36, bcz, M.roofFlat);
    // rooftop bits
    b.box(1.5, 0.85, 1.1, -11.4, h + 0.86, -3.2, M.metalPanel);
    b.cyl(0.42, 0.42, 0.07, 12, -11.4, h + 1.3, -3.15, M.metalDark, { rx: PI / 2 });
    b.cyl(0.05, 0.05, 1.1, 6, -11.0, h + 1.85, -3.2, M.metalDark);
    b.box(0.8, 0.55, 0.8, -9.4, h + 0.74, 0.2, M.concrete);
    b.cyl(0.32, 0.32, 0.75, 12, -9.4, h + 1.36, 0.2, M.rust);
    // storefront (east front): bulkhead, glass, pilasters
    const fx = x1 + 0.02;
    b.box(0.1, 0.62, bd - 0.2, fx, 0.5, bcz, M.brick);
    for (const pz of [z0 + 0.25, -2.85, -0.75, z1 - 0.25]) {
      b.box(0.22, h - 0.1, 0.42, x1 + 0.06, h / 2 - 0.05, pz, M.trimCream);
    }
    // two big glowing windows
    for (const [wa, wb] of [[-5.1, -3.05], [-2.65, -0.98]]) {
      const wcz = (wa + wb) / 2, wl = wb - wa;
      b.box(0.08, 1.95, wl, fx + 0.02, 1.82, wcz, M.shopGlow);
      b.box(0.16, 0.12, wl + 0.1, fx + 0.07, 2.85, wcz, M.woodDark);
      b.box(0.18, 0.1, wl + 0.16, fx + 0.08, 0.86, wcz, M.woodDark);
      b.box(0.14, 1.98, 0.07, fx + 0.06, 1.82, wcz, M.woodDark);
      // mullions
      for (const off of [-wl / 4, wl / 4]) b.box(0.12, 1.95, 0.05, fx + 0.06, 1.82, wcz + off, M.woodDark);
      // interior silhouettes on the sill (plants & cups)
      for (let k = 0; k < 3; k++) {
        b.cyl(0.075, 0.06, 0.15, 8, fx + 0.12, 1.0, wcz - wl / 3 + k * (wl / 3), M.ceramic);
        b.sphere(0.1, fx + 0.1, 1.12, wcz - wl / 3 + k * (wl / 3), k === 1 ? M.flowerPink : M.leaf2, { ws: 6, hs: 5 });
      }
    }
    // door around z = -1.82
    const dz = -1.82;
    b.box(0.12, 2.35, 1.16, fx + 0.03, 1.2, dz, M.woodDark);
    b.box(0.16, 1.35, 0.86, fx + 0.07, 1.72, dz, M.shopGlow);
    b.box(0.17, 0.72, 0.86, fx + 0.07, 0.98, dz, M.doorBlue);
    b.box(0.2, 0.09, 0.92, fx + 0.08, 1.03, dz, M.brass);
    b.cyl(0.028, 0.028, 0.3, 8, fx + 0.14, 1.12, dz - 0.3, M.brass);
    b.box(0.3, 0.1, 1.44, fx + 0.14, 0.05, dz, M.concreteLight);
    // small canopy over the door
    b.box(1.1, 0.08, 1.6, x1 + 0.55, 2.52, dz, M.woodDark, { rz: -0.12 });
    for (const s of [-1, 1]) b.box(0.05, 0.6, 0.05, x1 + 1.0, 2.25, dz + s * 0.68, M.metalDark, { rz: -0.45 });
    // striped awning over the windows
    const awnZ0 = z0 + 0.1, slats = 13, sl = (bd - 0.2) / slats;
    for (let i = 0; i < slats; i++) {
      const sz = awnZ0 + sl * (i + 0.5);
      b.box(1.08, 0.055, sl * 0.96, x1 + 0.5, 3.12, sz, i % 2 ? M.awningCream : M.awningRed, { rz: -0.3 });
      b.box(0.04, 0.26, sl * 0.96, x1 + 1.0, 2.82, sz, i % 2 ? M.awningCream : M.awningRed);
    }
    b.box(0.07, 0.07, bd - 0.2, x1 + 1.0, 2.95, bcz, M.woodDark);
    // wall lamps beside the door
    for (const lz of [-2.95, -0.68]) {
      b.box(0.14, 0.2, 0.14, x1 + 0.12, 2.62, lz, M.metalDark);
      b.sphere(0.1, x1 + 0.2, 2.6, lz, M.bulbWarm, { ws: 8, hs: 6 });
    }
    // south side windows + detail
    for (const wx of [-12.2, -9.8]) {
      b.box(1.25, 1.2, 0.08, wx, 2.3, z1 + 0.02, M.glassWarm);
      b.box(1.45, 0.1, 0.16, wx, 2.95, z1 + 0.06, M.trimCream);
      b.box(1.55, 0.13, 0.24, wx, 1.62, z1 + 0.1, M.concreteLight);
      b.box(0.07, 1.2, 0.14, wx, 2.3, z1 + 0.05, M.trimCream);
    }
    b.cyl(0.07, 0.07, h, 8, x0 + 0.2, h / 2, z1 + 0.1, M.metalDark);
    b.cyl(0.07, 0.07, h, 8, x1 - 0.2, h / 2, z0 - 0.1, M.metalDark);
    // low planter box against the south wall
    b.box(2.6, 0.5, 0.6, -9.0, 0.25, z1 + 0.36, M.brick);
    b.box(2.4, 0.06, 0.44, -9.0, 0.52, z1 + 0.36, M.soil);
    for (let i = 0; i < 6; i++) {
      b.sphere(0.24, -10.05 + i * 0.42, 0.68, z1 + 0.36, i % 2 ? M.bush : M.leaf2, { ws: 7, hs: 5 });
      b.sphere(0.06, -10.0 + i * 0.42, 0.86, z1 + 0.42, [M.flowerRed, M.flowerYellow, M.flowerPink][i % 3], { ws: 5, hs: 4 });
    }
    col(x0 - 0.15, x1 + 1.05, z0 - 0.15, z1 + 0.12, 0, h + 0.5, 'cafe');
    col(-10.3, -7.7, z1, z1 + 0.68, 0, 0.95, 'planter');

    // signs (separate textured meshes)
    group.add(makeSign('CAFÉ NOVA', {
      bg: '#10222a', fg: '#ffe7bd', accent: '#ffb347', border: 'rgba(255,196,120,0.55)', glow: '#ffb347', glowBlur: 14,
      width: 1024, height: 200, size: 126, sub: 'COFFEE  ·  BAKERY  ·  STORIES', subSize: 38, subColor: '#ffcf85', radius: 8,
    }, 5.9, 1.16, x1 + 0.14, 3.86, -1.7, PI / 2));
    // blade sign facing the paths
    b.box(0.08, 0.08, 0.9, x1 + 0.3, 4.22, 2.3, M.metalDark);
    group.add(makeSign('CAFE', {
      bg: '#10222a', fg: '#ffd9a0', border: 'rgba(255,196,120,0.6)', glow: '#ffb347', glowBlur: 12,
      width: 384, height: 256, size: 128, radius: 12,
    }, 0.9, 0.6, x1 + 0.3, 4.0, 2.78, 0));
    group.add(makeSign('CAFE', {
      bg: '#10222a', fg: '#ffd9a0', border: 'rgba(255,196,120,0.6)', glow: '#ffb347', glowBlur: 12,
      width: 384, height: 256, size: 128, radius: 12,
    }, 0.9, 0.6, x1 + 0.3, 4.0, 1.82, PI));
    // A-frame chalkboard on the terrace
    b.box(0.5, 0.9, 0.05, -6.9, 0.47, 1.3, M.chalkboard, { rx: -0.2, ry: 0.5 });
    b.box(0.5, 0.9, 0.05, -6.98, 0.45, 1.38, M.chalkboard, { rx: 0.2, ry: 0.5 });
    b.box(0.52, 0.07, 0.07, -6.94, 0.9, 1.34, M.woodDark, { ry: 0.5 });
    lamp(-6.2, -1.8, 5.2, 0xffc27a);
  }

  // -------------------------------------------------------------------------
  // Café terrace tables
  // -------------------------------------------------------------------------
  const bistro = (tx, tz, colorMat, umbrella) => {
    // table
    b.cyl(0.055, 0.07, 0.72, 10, tx, 0.38, tz, M.metalDark);
    b.cyl(0.23, 0.26, 0.05, 12, tx, 0.05, tz, M.metalDark);
    b.cyl(0.52, 0.52, 0.055, 18, tx, 0.76, tz, M.woodLight);
    // cups & plate
    b.cyl(0.055, 0.045, 0.09, 10, tx + 0.2, 0.83, tz + 0.1, M.ceramic);
    b.cyl(0.04, 0.03, 0.07, 10, tx - 0.18, 0.82, tz - 0.12, M.ceramic);
    b.cyl(0.17, 0.15, 0.025, 14, tx - 0.05, 0.8, tz + 0.25, M.ceramicBlue);
    // two chairs
    for (const a of [0.6, 0.6 + PI]) {
      const px = tx + Math.sin(a) * 0.86, pz = tz + Math.cos(a) * 0.86;
      b.box(0.42, 0.05, 0.42, px, 0.46, pz, M.wood, { ry: a });
      b.box(0.42, 0.5, 0.05, px + Math.sin(a) * 0.2, 0.72, pz + Math.cos(a) * 0.2, M.wood, { ry: a });
      for (const [ox, oz] of [[-0.17, -0.17], [0.17, -0.17], [-0.17, 0.17], [0.17, 0.17]]) {
        const lx = ox * Math.cos(a) + oz * Math.sin(a), lz = -ox * Math.sin(a) + oz * Math.cos(a);
        b.box(0.045, 0.45, 0.045, px + lx, 0.225, pz + lz, M.metalDark);
      }
    }
    if (umbrella) {
      b.cyl(0.035, 0.04, 2.55, 8, tx + 0.32, 1.3, tz - 0.28, M.metalDark);
      b.cyl(0.16, 1.45, 0.42, 12, tx + 0.32, 2.55, tz - 0.28, colorMat);
      b.sphere(0.06, tx + 0.32, 2.8, tz - 0.28, M.metalDark, { ws: 6, hs: 5 });
      b.cyl(0.2, 0.24, 0.06, 12, tx + 0.32, 0.05, tz - 0.28, M.concreteDark);
    }
    col(tx - 0.62, tx + 0.62, tz - 0.62, tz + 0.62, 0, 0.86, 'bistro');
  };
  bistro(-5.55, -4.3, M.awningCream, true);
  bistro(-5.6, 1.45, M.awningRed, true);

  // -------------------------------------------------------------------------
  // Fountain plaza  (centre 0.6, 4.6)
  // -------------------------------------------------------------------------
  {
    const fx = plazaX, fz = plazaZ, segs = 14, rMid = 2.1, wallH = 0.6;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * PI * 2;
      const sx = fx + Math.sin(a) * rMid, sz = fz + Math.cos(a) * rMid;
      b.box(1.06, wallH, 0.2, sx, 0.36, sz, M.concrete, { ry: a });
      b.box(1.1, 0.08, 0.32, sx, 0.67, sz, M.concreteLight, { ry: a });
      b.box(1.04, 0.1, 0.26, sx, 0.1, sz, M.concreteDark, { ry: a });
    }
    // water surface + pedestal + bowls
    const water = M.poolWater.clone();
    water.name = 'fountainWater';
    water.transparent = true;
    water.opacity = 0.82;
    ctx.poolMats = ctx.poolMats || [];
    ctx.poolMats.push(water);
    b.cyl(2.0, 2.0, 0.05, 30, fx, 0.5, fz, water);
    b.cyl(0.52, 0.72, 0.75, 14, fx, 0.9, fz, M.concrete);
    b.cyl(1.02, 1.06, 0.09, 22, fx, 1.24, fz, M.concreteLight);
    b.cyl(0.28, 0.5, 0.24, 16, fx, 1.36, fz, M.concrete);
    b.cyl(0.92, 0.3, 0.22, 20, fx, 1.55, fz, M.concreteLight);
    b.cyl(0.78, 0.78, 0.04, 20, fx, 1.68, fz, water);
    b.cyl(0.14, 0.2, 0.5, 12, fx, 1.9, fz, M.concrete);
    b.sphere(0.2, fx, 2.28, fz, M.concreteLight, { ws: 12, hs: 8 });
    b.cyl(0.05, 0.07, 0.36, 8, fx, 2.56, fz, M.brass);
    // arcing jets (glass-like tubes)
    for (let i = 0; i < 4; i++) {
      const a = i * PI / 2 + PI / 4;
      const dx = Math.sin(a), dz = Math.cos(a);
      const pts = [];
      for (let k = 0; k <= 6; k++) {
        const t = k / 6, rr = 0.16 + t * 1.25;
        pts.push([fx + dx * rr, 2.45 + Math.sin(t * PI) * 0.55 - t * t * 0.95, fz + dz * rr]);
      }
      b.tube(pts, 0.035, M.showerGlass, 10, 5);
    }
    col(fx - 2.25, fx + 2.25, fz - 2.25, fz + 2.25, 0, 0.9, 'fountain');
    // flower ring segments on the plaza edge
    for (let i = 0; i < 4; i++) {
      const a = i * PI / 2;
      const px = fx + Math.sin(a) * (plazaR - 0.45), pz = fz + Math.cos(a) * (plazaR - 0.45);
      b.box(1.6, 0.34, 0.62, px, 0.22, pz, M.brick, { ry: a });
      b.box(1.44, 0.06, 0.46, px, 0.41, pz, M.soil, { ry: a });
      const fm = [M.flowerRed, M.flowerYellow, M.flowerPink, M.flowerWhite];
      for (let k = 0; k < 5; k++) {
        const off = (k - 2) * 0.29;
        const ox = px + Math.cos(a) * off, oz = pz - Math.sin(a) * off;
        b.sphere(0.15, ox, 0.55, oz, k % 2 ? M.bush : M.leaf2, { ws: 6, hs: 4 });
        b.sphere(0.07, ox + 0.03, 0.68, oz, fm[(k + i) % 4], { ws: 5, hs: 4 });
      }
    }
  }

  // -------------------------------------------------------------------------
  // Benches
  // -------------------------------------------------------------------------
  const placeBench = (bx, bz, ry, addCol = true) => {
    const ca = Math.cos(ry), sa = Math.sin(ry);
    const P = (lx, lz) => [bx + lx * ca + lz * sa, bz - lx * sa + lz * ca];
    // seat slats
    for (let i = 0; i < 4; i++) {
      const [sx, sz] = P(0, -0.12 + i * 0.13);
      b.box(1.9, 0.05, 0.105, sx, 0.47, sz, M.woodLight, { ry });
    }
    // backrest slats
    for (let i = 0; i < 3; i++) {
      const [sx, sz] = P(0, -0.3 - i * 0.035);
      b.box(1.9, 0.11, 0.05, sx, 0.64 + i * 0.14, sz, M.woodLight, { ry, rx: -0.18 });
    }
    // cast-iron ends
    for (const ex of [-0.82, 0.82]) {
      for (const ez of [-0.2, 0.2]) {
        const [lx, lz] = P(ex, ez);
        b.box(0.07, 0.46, 0.07, lx, 0.23, lz, M.metalDark, { ry });
      }
      const [ax, az] = P(ex, 0.0);
      b.box(0.08, 0.06, 0.62, ax, 0.66, az, M.metalDark, { ry });
      const [bx2, bz2] = P(ex, -0.32);
      b.box(0.07, 0.5, 0.07, bx2, 0.74, bz2, M.metalDark, { ry, rx: -0.18 });
    }
    if (addCol) {
      const hx = Math.abs(ca) * 1.0 + Math.abs(sa) * 0.36, hz = Math.abs(sa) * 1.0 + Math.abs(ca) * 0.36;
      col(bx - hx, bx + hx, bz - hz, bz + hz, 0, 0.95, 'bench');
    }
  };
  const benchAngles = [PI / 4, 3 * PI / 4, 5 * PI / 4, 7 * PI / 4];
  for (const a of benchAngles) {
    const bx = plazaX + Math.sin(a) * 6.35, bz = plazaZ + Math.cos(a) * 6.35;
    placeBench(bx, bz, Math.atan2(plazaX - bx, plazaZ - bz));
  }
  placeBench(-9.4, 7.4, PI, true); // lawn bench south of the café
  placeBench(4.3, -2.9, PI / 2, true); // beside the playground

  // bins
  for (const [tx, tz] of [[-3.4, 10.4], [6.6, 10.8], [4.9, -4.0], [-3.5, -0.7]]) {
    b.cyl(0.28, 0.25, 0.8, 12, tx, 0.41, tz, M.plasticGreen);
    b.cyl(0.3, 0.3, 0.06, 12, tx, 0.84, tz, M.plasticDark);
    col(tx - 0.28, tx + 0.28, tz - 0.28, tz + 0.28, 0, 0.9, 'bin');
  }

  // -------------------------------------------------------------------------
  // Playground  (centre 8.2, -7.6)
  // -------------------------------------------------------------------------
  {
    b.plane(9.4, 7.4, 8.2, 0.018, -7.6, M.mulch, { uv: false });
    for (const [ex, ez, ew, ed] of [[8.2, -11.36, 9.6, 0.16], [8.2, -3.84, 9.6, 0.16], [3.44, -7.6, 0.16, 7.4], [12.96, -7.6, 0.16, 7.4]]) {
      b.box(ew, 0.12, ed, ex, 0.06, ez, M.woodDark);
    }
    // --- swing set
    const swx = 7.4, swz = -9.3, swTop = 2.5;
    for (const ex of [-1.65, 1.65]) {
      for (const ez of [-0.72, 0.72]) {
        b.cyl(0.055, 0.065, 2.72, 8, swx + ex, 1.3, swz + ez * 0.86, M.metalPanelBlue, { rx: ez > 0 ? 0.3 : -0.3 });
      }
      b.cyl(0.04, 0.04, 1.35, 6, swx + ex, 1.15, swz, M.metalPanelBlue, { rx: PI / 2 });
    }
    b.cyl(0.065, 0.065, 3.7, 10, swx, swTop, swz, M.metalPanelBlue, { rz: PI / 2 });
    for (const sx of [-0.45, 0.5]) {
      for (const hx of [-0.24, 0.24]) {
        const tilt = hx > 0 ? 0.07 : -0.07;
        b.box(0.025, 2.12, 0.025, swx + sx + hx, 1.44, swz, M.metal, { rz: tilt });
      }
      b.box(0.56, 0.06, 0.22, swx + sx, 0.42, swz, M.rubber);
    }
    col(swx - 1.9, swx + 1.9, swz - 0.92, swz + 0.92, 0, 2.55, 'swings');
    // --- slide tower
    const tx = 9.7, tz = -6.4;
    for (const ax of [-0.55, 0.55]) for (const az of [-0.55, 0.55]) {
      b.box(0.12, 1.6, 0.12, tx + ax, 0.8, tz + az, M.woodDark);
    }
    b.box(1.34, 0.09, 1.34, tx, 1.52, tz, M.woodLight);
    for (const s of [-1, 1]) {
      b.box(1.2, 0.07, 0.07, tx, 2.02, tz + s * 0.6, M.wood);
      b.box(0.07, 0.07, 1.2, tx + s * 0.6, 2.02, tz, M.wood);
      for (const k of [-0.35, 0, 0.35]) {
        b.box(0.05, 0.5, 0.05, tx + k, 1.77, tz + s * 0.6, M.woodDark);
        b.box(0.05, 0.5, 0.05, tx + s * 0.6, 1.77, tz + k, M.woodDark);
      }
    }
    // pyramid roof
    b.cyl(0.05, 1.12, 0.6, 4, tx, 2.55, tz, M.awningRed, { ry: PI / 4 });
    // ladder on the north side (-z)
    for (const lx of [-0.3, 0.3]) b.box(0.06, 1.9, 0.06, tx + lx, 0.86, tz - 0.82, M.woodDark, { rx: -0.3 });
    for (let i = 0; i < 5; i++) b.box(0.56, 0.055, 0.09, tx, 0.28 + i * 0.3, tz - 0.66 - i * 0.09, M.wood);
    // slide chute heading east (+x)
    b.box(3.0, 0.08, 0.72, tx + 1.78, 0.94, tz + 0.1, M.paintYellow, { rz: 0.46 });
    for (const s of [-1, 1]) b.box(3.0, 0.16, 0.06, tx + 1.78, 1.04, tz + 0.1 + s * 0.38, M.paintYellow, { rz: 0.46 });
    b.box(0.72, 0.06, 0.72, tx + 3.24, 0.15, tz + 0.1, M.paintYellow);
    col(tx - 0.7, tx + 0.7, tz - 0.7, tz + 0.7, 0, 2.2, 'slideTower');
    col(tx + 0.7, tx + 3.5, tz - 0.32, tz + 0.52, 0, 1.4, 'slide');
    // --- spring riders
    const rider = (rx, rz, ry, mat) => {
      b.cyl(0.09, 0.13, 0.2, 10, rx, 0.1, rz, M.metalDark);
      b.cyl(0.07, 0.07, 0.28, 8, rx, 0.31, rz, M.steel);
      b.box(0.24, 0.26, 0.68, rx, 0.6, rz, mat, { ry });
      b.box(0.2, 0.36, 0.24, rx + Math.sin(ry) * 0.36, 0.82, rz + Math.cos(ry) * 0.36, mat, { ry, rx: 0.35 });
      b.box(0.06, 0.16, 0.06, rx + Math.sin(ry) * 0.34, 1.04, rz + Math.cos(ry) * 0.34, M.woodDark, { ry });
      b.cyl(0.03, 0.03, 0.5, 6, rx, 0.84, rz, M.metal, { rz: PI / 2, ry });
      col(rx - 0.3, rx + 0.3, rz - 0.3, rz + 0.3, 0, 0.9, 'rider');
    };
    rider(5.3, -5.2, 0.6, M.redMetal);
    rider(11.4, -9.6, -0.9, M.blueMetal);
    // sand toys: little bucket and a ball
    b.cyl(0.11, 0.08, 0.16, 10, 7.6, 0.1, -5.8, M.cone);
    b.sphere(0.15, 10.4, 0.17, -5.0, M.flowerRed, { ws: 10, hs: 8 });
  }

  // -------------------------------------------------------------------------
  // Park lanterns
  // -------------------------------------------------------------------------
  const placeLantern = (lx, lz) => {
    b.cyl(0.22, 0.3, 0.22, 12, lx, 0.11, lz, M.metalDark);
    b.cyl(0.06, 0.1, 3.1, 10, lx, 1.7, lz, M.metalDark);
    b.cyl(0.13, 0.13, 0.1, 12, lx, 3.25, lz, M.metalDark);
    b.sphere(0.27, lx, 3.52, lz, M.bulbWarm, { ws: 12, hs: 8, scale: [1, 1.12, 1] });
    b.cyl(0.03, 0.3, 0.2, 12, lx, 3.9, lz, M.metalDark);
    b.sphere(0.06, lx, 4.04, lz, M.brass, { ws: 8, hs: 6 });
    col(lx - 0.16, lx + 0.16, lz - 0.16, lz + 0.16, 0, 3.6, 'lantern');
    lamp(lx, lz, 6.2);
  };
  placeLantern(plazaX, plazaZ - plazaR - 0.2);
  placeLantern(plazaX, plazaZ + plazaR + 0.2);
  placeLantern(plazaX + plazaR + 0.2, plazaZ);
  placeLantern(-7.0, 9.6);
  placeLantern(0.6 + 1.75, -8.6);
  placeLantern(0.6 - 1.75, -10.6);
  placeLantern(11.7, 8.0);

  // -------------------------------------------------------------------------
  // Flower beds & hedges
  // -------------------------------------------------------------------------
  const flowerBed = (bx, bz, bw, bd) => {
    b.box(bw, 0.3, bd, bx, 0.19, bz, M.brick);
    b.box(bw - 0.18, 0.06, bd - 0.18, bx, 0.36, bz, M.soil);
    const cols = [M.flowerRed, M.flowerYellow, M.flowerPink, M.flowerWhite];
    const nx = Math.max(2, Math.round(bw / 0.34)), nz = Math.max(2, Math.round(bd / 0.3));
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
      const fx = bx - bw / 2 + 0.25 + (i / Math.max(1, nx - 1)) * (bw - 0.5);
      const fz = bz - bd / 2 + 0.25 + (j / Math.max(1, nz - 1)) * (bd - 0.5);
      b.sphere(0.13, fx, 0.46 + ((i + j) % 2) * 0.04, fz, (i + j) % 2 ? M.bush : M.leaf2, { ws: 6, hs: 4 });
      b.sphere(0.065, fx + 0.02, 0.6 + ((i + j) % 2) * 0.04, fz, cols[(i * 3 + j) % 4], { ws: 5, hs: 4 });
    }
    // low collider so the player steps around it
    colliders.push({ minX: cx + bx - bw / 2, maxX: cx + bx + bw / 2, minZ: cz + bz - bd / 2, maxZ: cz + bz + bd / 2, minY: G, maxY: G + 0.5, tag: 'flowerbed' });
  };
  flowerBed(-2.9, 12.8, 3.2, 1.3);
  flowerBed(3.9, 12.8, 3.4, 1.3);
  flowerBed(-8.8, -11.6, 2.2, 1.3);
  flowerBed(7.9, 1.6, 1.3, 2.4);
  flowerBed(12.6, 10.6, 1.6, 2.6);

  // park entrance sign at the south path
  {
    const sz = 13.82;
    for (const px of [0.6 - 1.45, 0.6 + 1.45]) {
      b.cyl(0.08, 0.1, 2.9, 8, px, 1.45, sz, M.woodDark);
      b.box(0.34, 0.16, 0.34, px, 0.08, sz, M.concreteDark);
    }
    b.box(3.2, 0.86, 0.14, 0.6, 2.62, sz, M.woodDark);
    group.add(makeSign('NOVA PARK', {
      bg: '#14231a', fg: '#f4ead2', accent: '#8fd18a', border: 'rgba(160,220,150,0.5)',
      width: 1024, height: 260, size: 132, radius: 10, sub: 'OPEN DAWN TO DUSK', subSize: 44, subColor: '#bfe3b4',
    }, 3.05, 0.76, 0.6, 2.62, sz + 0.09, 0));
    col(0.6 - 1.6, 0.6 + 1.6, sz - 0.22, sz + 0.22, 0, 3.05, 'parkSign');
  }

  // -------------------------------------------------------------------------
  // Trees (added through the city helpers so they share merged materials)
  // -------------------------------------------------------------------------
  if (ctx.addTree) {
    ctx.addTree(cx - 2.6, cz - 11.0, 1.25, 11);
    ctx.addTree(cx - 2.45, cz - 6.3, 1.05, 12);
    ctx.addTree(cx + 2.6, cz - 2.5, 1.1, 13);
    ctx.addTree(cx - 2.5, cz + 2.3, 0.95, 14);
    ctx.addTree(cx - 3.0, cz + 11.6, 1.2, 15);
    ctx.addTree(cx + 2.9, cz + 11.5, 0.9, 16);
    ctx.addTree(cx - 10.9, cz + 8.6, 1.3, 17);
    ctx.addTree(cx - 11.6, cz + 12.0, 1.0, 18);
    ctx.addTree(cx + 12.2, cz + 7.2, 0.85, 19, 'autumn');
    ctx.addTree(cx - 5.9, cz - 9.4, 0.9, 20, 'autumn');
  }
  if (ctx.addPalm) {
    ctx.addPalm(cx + 11.3, cz + 12.1, 6.8);
    ctx.addPalm(cx + 12.0, cz - 11.6, 5.8);
    ctx.addPalm(cx - 11.9, cz + 2.8 + 4.6, 6.2);
  }

  // benches, terraces and small props merged
  b.build(group, { castShadow: true, receiveShadow: true });
  return group;
}
