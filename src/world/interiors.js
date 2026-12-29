// Enterable interiors for the Khan family home and Café Nova. Both rooms live
// in a quiet corner of the scene (z = -600) so entering a door is instant.
import * as THREE from 'three';
import { Builder } from './builder.js';
import { makeSign } from './signs.js';
import {
  HOME_ORIGIN, CAFE_ORIGIN, HOME_BOUNDS, CAFE_BOUNDS, HOME_INTERACTIVES, CAFE_INTERACTIVES,
} from './layout.js';

const PI = Math.PI;

function wallColliders(bounds, origin, colliders, gaps = {}) {
  const t = 0.5;
  const { minX, maxX, minZ, maxZ, wallH } = bounds;
  const y0 = origin.y - 0.05, y1 = origin.y + wallH;
  // back, left, right
  colliders.push({ minX: origin.x + minX - t, maxX: origin.x + maxX + t, minZ: origin.z + minZ - t, maxZ: origin.z + minZ, minY: y0, maxY: y1, tag: 'roomWall' });
  colliders.push({ minX: origin.x + minX - t, maxX: origin.x + minX, minZ: origin.z + minZ - t, maxZ: origin.z + maxZ + t, minY: y0, maxY: y1, tag: 'roomWall' });
  colliders.push({ minX: origin.x + maxX, maxX: origin.x + maxX + t, minZ: origin.z + minZ - t, maxZ: origin.z + maxZ + t, minY: y0, maxY: y1, tag: 'roomWall' });
  // front wall left / right of the door gap
  const g0 = gaps.min ?? -0.8, g1 = gaps.max ?? 1.8;
  colliders.push({ minX: origin.x + minX - t, maxX: origin.x + g0, minZ: origin.z + maxZ, maxZ: origin.z + maxZ + t, minY: y0, maxY: y1, tag: 'roomWall' });
  colliders.push({ minX: origin.x + g1, maxX: origin.x + maxX + t, minZ: origin.z + maxZ, maxZ: origin.z + maxZ + t, minY: y0, maxY: y1, tag: 'roomWall' });
}

function addCollider(colliders, origin, x0, x1, z0, z1, h = 1.0, tag = 'furniture') {
  colliders.push({
    minX: origin.x + Math.min(x0, x1), maxX: origin.x + Math.max(x0, x1),
    minZ: origin.z + Math.min(z0, z1), maxZ: origin.z + Math.max(z0, z1),
    minY: origin.y, maxY: origin.y + h, tag,
  });
}

function wallLamp(parent, origin, x, y, z, color = 0xffd9a8, intensity = 22, dist = 15) {
  const l = new THREE.PointLight(color, intensity, dist, 2);
  l.position.set(origin.x + x, origin.y + y, origin.z + z);
  parent.add(l);
  return l;
}

// ---------------------------------------------------------------------------
// Khan family home — 16m x 11m, open-cutaway diorama
// ---------------------------------------------------------------------------
export function buildHomeInterior(scene, M) {
  const origin = HOME_ORIGIN;
  const b = HOME_BOUNDS;
  const group = new THREE.Group();
  group.name = 'interior-home';
  group.position.set(origin.x, origin.y, origin.z);
  scene.add(group);

  const colliders = [];
  wallColliders(b, origin, colliders, { min: -0.75, max: 1.75 });

  const B = new Builder();
  const H = b.wallH;

  // shell
  B.plane(16, 11, 0, 0.005, 0, M.floorWood, { uvW: 16, uvH: 11 });
  // rugs
  B.box(5.2, 0.025, 3.3, -3.4, 0.02, 0.8, M.rug);
  B.box(2.6, 0.025, 1.9, 0.5, 0.022, 3.4, M.rug);
  // walls
  const wallMat = M.interiorWallWarm || M.interiorWall;
  B.box(16.5, H, 0.3, 0, H / 2, -5.65, wallMat);
  B.box(0.3, H, 11.5, -8.15, H / 2, 0, M.interiorWallAccent || wallMat);
  B.box(0.3, H, 11.5, 8.15, H / 2, 0, wallMat);
  B.box(7.25, H, 0.3, -4.375, H / 2, 5.65, wallMat);
  B.box(6.25, H, 0.3, 4.875, H / 2, 5.65, wallMat);
  B.box(2.5, H - 2.3, 0.3, 0.5, 2.3 + (H - 2.3) / 2, 5.65, wallMat);
  // wall caps (cutaway trim)
  for (const [x, z, w, d] of [[0, -5.65, 16.5, 0.38], [-8.15, 0, 0.38, 11.5], [8.15, 0, 0.38, 11.5], [-4.375, 5.65, 7.3, 0.38], [4.875, 5.65, 6.3, 0.38]]) {
    B.box(w, 0.1, d, x, H + 0.04, z, M.trimCream);
  }
  // baseboards
  B.box(16, 0.16, 0.06, 0, 0.1, -5.48, M.trimCream);
  B.box(0.06, 0.16, 11, -7.98, 0.1, 0, M.trimCream);
  B.box(0.06, 0.16, 11, 7.98, 0.1, 0, M.trimCream);
  B.box(6.9, 0.16, 0.06, -4.5, 0.1, 5.48, M.trimCream);
  B.box(6.0, 0.16, 0.06, 5.0, 0.1, 5.48, M.trimCream);
  // front door frame + open door leaf
  for (const dx of [-0.82, 1.82]) B.box(0.16, 2.36, 0.36, dx, 1.16, 5.62, M.trimCream);
  B.box(2.8, 0.18, 0.38, 0.5, 2.38, 5.62, M.trimCream);
  B.box(1.1, 2.2, 0.07, -0.42, 1.1, 5.42, M.doorBlue, { ry: 0.5 });
  B.box(0.05, 0.05, 0.95, 0.5, 0.03, 5.45, M.metalDark);
  // windows (east wall + back wall) with warm sky glow
  for (const wz of [-1.4, 2.2]) {
    B.box(0.08, 1.35, 1.7, 7.95, 1.92, wz, M.glassCool);
    for (const oz of [-0.88, 0.88]) B.box(0.14, 1.52, 0.12, 7.92, 1.92, wz + oz, M.trimWhite);
    for (const oy of [-0.74, 0.74]) B.box(0.14, 0.12, 1.86, 7.92, 1.92 + oy, wz, M.trimWhite);
    B.box(0.14, 1.3, 0.07, 7.92, 1.92, wz, M.trimWhite);
    B.box(0.26, 0.08, 1.95, 7.86, 1.16, wz, M.trimCream);
  }
  // curtains on east wall windows
  for (const wz of [-2.52, -0.28, 1.08, 3.32]) {
    B.box(0.12, 1.95, 0.38, 7.85, 2.0, wz, M.fabricBeige);
    B.cyl(0.025, 0.025, 1.95, 6, 7.86, 2.0, wz, M.fabricBeige, { rz: 0.06 * (wz < 0 ? 1 : -1) });
  }
  B.cyl(0.025, 0.025, 4.2, 8, 7.82, 2.94, 0.4, M.metalDark, { rx: PI / 2 });

  // ---------------- Living room (west half) ----------------
  // sofa facing the TV wall (north), at z ~ 2.85
  {
    const sx = -3.5, sz = 3.0;
    B.box(3.2, 0.42, 1.0, sx, 0.3, sz, M.fabricNavy);
    B.box(3.2, 0.72, 0.28, sx, 0.74, sz + 0.42, M.fabricNavy);
    B.box(3.34, 0.52, 0.22, sx, 0.58, sz - 0.42, M.fabricNavy);
    for (const ax of [-1.56, 1.56]) B.box(0.24, 0.66, 1.02, sx + ax, 0.5, sz, M.fabricNavy);
    for (const cx of [-0.75, 0.75]) {
      B.box(1.38, 0.16, 0.86, sx + cx, 0.58, sz - 0.02, M.fabricNavy);
      B.box(1.38, 0.54, 0.2, sx + cx, 0.96, sz + 0.3, M.fabricNavy, { rx: -0.12 });
    }
    for (const px of [-1.2, 1.2]) B.box(0.56, 0.5, 0.16, sx + px, 0.86, sz + 0.1, px < 0 ? M.fabricMustard : M.fabricTeal, { rx: -0.2 });
    for (const [fx, fz] of [[-1.45, -0.38], [1.45, -0.38], [-1.45, 0.38], [1.45, 0.38]]) B.cyl(0.045, 0.035, 0.12, 6, sx + fx, 0.06, sz + fz, M.woodDark);
  }
  addCollider(colliders, origin, -5.25, -1.75, 2.42, 3.62, 1.0, 'sofa');

  // coffee table with the old tape recorder
  {
    const tx = -3.5, tz = 0.55;
    B.box(2.0, 0.08, 1.0, tx, 0.45, tz, M.woodDark);
    B.box(1.8, 0.05, 0.8, tx, 0.22, tz, M.wood);
    for (const [lx, lz] of [[-0.86, -0.38], [0.86, -0.38], [-0.86, 0.38], [0.86, 0.38]]) B.box(0.08, 0.44, 0.08, tx + lx, 0.22, tz + lz, M.woodDark);
    // books & mug
    B.box(0.36, 0.05, 0.28, tx + 0.24, 0.515, tz + 0.08, M.fabricMaroon, { ry: 0.25 });
    B.box(0.32, 0.045, 0.24, tx + 0.22, 0.56, tz + 0.05, M.fabricCream, { ry: -0.1 });
    B.cyl(0.055, 0.045, 0.11, 10, tx + 0.62, 0.545, tz - 0.18, M.ceramic);
    // tape recorder at (-3.8, 0.48) local → top y 1.02
    const rx = -3.8, rz = 0.48;
    B.box(0.62, 0.16, 0.36, rx, 0.57, rz, M.plasticDark);
    B.box(0.56, 0.05, 0.3, rx, 0.675, rz, M.metalDark);
    for (const ox of [-0.16, 0.16]) {
      B.cyl(0.105, 0.105, 0.035, 14, rx + ox, 0.71, rz, M.steel);
      B.cyl(0.045, 0.045, 0.05, 10, rx + ox, 0.715, rz, M.plasticDark);
    }
    B.box(0.3, 0.02, 0.1, rx, 0.712, rz - 0.01, M.paper);
    for (let i = 0; i < 4; i++) B.box(0.07, 0.035, 0.08, rx - 0.21 + i * 0.14, 0.69, rz + 0.22, i === 1 ? M.redMetal : M.steel);
  }
  addCollider(colliders, origin, -4.55, -2.45, 0.0, 1.1, 0.52, 'coffeeTable');

  // TV console + TV on north wall
  {
    B.box(3.0, 0.56, 0.6, -3.5, 0.32, -1.15, M.wood);
    B.box(3.06, 0.06, 0.66, -3.5, 0.62, -1.15, M.woodDark);
    for (const dx of [-0.95, 0, 0.95]) B.box(0.82, 0.34, 0.05, -3.5 + dx, 0.32, -0.84, M.woodDark);
    for (const dx of [-0.4, 0, 0.4]) B.sphere(0.035, -3.5 + dx, 0.32, -0.8, M.brass, { ws: 8, hs: 6 });
    // TV
    B.box(0.5, 0.08, 0.34, -3.5, 0.69, -1.15, M.tvBlack);
    B.box(0.07, 0.26, 0.08, -3.5, 0.84, -1.15, M.tvBlack);
    B.box(2.1, 1.22, 0.1, -3.5, 1.7, -1.12, M.tvBlack);
    B.box(1.96, 1.08, 0.03, -3.5, 1.7, -1.06, M.tvScreen);
    // bookshelf beside TV
    B.box(1.1, 2.1, 0.42, -5.8, 1.05, -1.2, M.woodDark);
    for (let s = 0; s < 4; s++) {
      B.box(1.02, 0.05, 0.4, -5.8, 0.42 + s * 0.46, -1.2, M.wood);
      const books = [M.fabricMaroon, M.fabricMustard, M.fabricTeal, M.fabricCream, M.fabricNavy];
      for (let k = 0; k < 5; k++) B.box(0.1 + (k % 2) * 0.03, 0.3, 0.26, -6.2 + k * 0.19, 0.6 + s * 0.46, -1.24, books[(k + s) % books.length]);
    }
    B.sphere(0.18, -5.8, 2.24, -1.2, M.plantPot, { ws: 10, hs: 6, scale: [1, 0.8, 1] });
    B.sphere(0.24, -5.8, 2.46, -1.2, M.leaf2, { ws: 8, hs: 6 });
  }
  addCollider(colliders, origin, -5.05, -1.95, -1.65, -0.8, 0.7, 'tvConsole');
  addCollider(colliders, origin, -6.4, -5.2, -1.5, -0.9, 2.0, 'bookshelf');

  // Family photograph on a sideboard along the west wall (interactive: photo)
  {
    const sx = -7.25, sz = 2.9;
    B.box(1.25, 0.86, 1.7, sx, 0.45, sz, M.woodDark);
    B.box(1.32, 0.06, 1.78, sx, 0.91, sz, M.wood);
    for (const dz of [-0.42, 0.42]) B.box(0.05, 0.7, 0.72, sx + 0.65, 0.46, sz + dz, M.wood);
    for (const dz of [-0.42, 0.42]) B.sphere(0.03, sx + 0.68, 0.5, sz + dz, M.brass, { ws: 8, hs: 6 });
    // framed photo (stands on the sideboard, facing east into the room)
    B.box(0.08, 0.74, 0.96, sx + 0.12, 1.24, sz, M.goldFrame);
    B.box(0.085, 0.6, 0.82, sx + 0.14, 1.24, sz, M.sepia || M.fabricCream);
    // abstract family silhouettes in the photo
    for (const [dz, hgt, mat] of [[-0.22, 0.34, M.plasticDark], [0.0, 0.3, M.doorBlue], [0.22, 0.26, M.fabricMaroon]]) {
      B.box(0.03, hgt, 0.16, sx + 0.188, 1.1 + hgt / 2, sz + dz, mat);
      B.sphere(0.07, sx + 0.19, 1.14 + hgt, sz + dz, mat, { ws: 8, hs: 6 });
    }
    B.sphere(0.09, sx, 1.08, sz - 0.62, M.plantPotWhite, { ws: 8, hs: 6 });
    B.sphere(0.14, sx, 1.24, sz - 0.62, M.leaf2, { ws: 8, hs: 6 });
    // small stack of letters
    B.box(0.34, 0.05, 0.26, sx + 0.02, 0.97, sz + 0.58, M.paper, { ry: 0.2 });
  }
  addCollider(colliders, origin, -7.95, -6.6, 2.0, 3.8, 0.95, 'sideboard');

  // Dad's desk / documents along the west wall (interactive: docs)
  {
    const dx = -7.2, dz = -2.4;
    B.box(1.55, 0.08, 0.95, dx, 0.78, dz, M.woodDark);
    for (const [ox, oz] of [[-0.68, -0.4], [0.68, -0.4], [-0.68, 0.4], [0.68, 0.4]]) B.box(0.09, 0.76, 0.09, dx + ox, 0.38, dz + oz, M.woodDark);
    B.box(1.38, 0.36, 0.78, dx - 0.03, 0.56, dz - 0.02, M.wood);
    B.box(0.42, 0.12, 0.05, dx - 0.25, 0.58, dz + 0.4, M.brass);
    // folder with papers, a brass desk lamp, a mug, a stack of case files
    B.box(0.56, 0.035, 0.4, dx + 0.15, 0.84, dz - 0.1, M.fabricMustard, { ry: -0.12 });
    B.box(0.48, 0.02, 0.34, dx + 0.16, 0.87, dz - 0.1, M.paper, { ry: 0.08 });
    B.box(0.34, 0.18, 0.28, dx + 0.42, 0.92, dz + 0.28, M.cardboard || M.paper, { ry: 0.3 });
    B.box(0.34, 0.06, 0.28, dx + 0.42, 1.04, dz + 0.28, M.fabricMaroon, { ry: 0.18 });
    B.cyl(0.1, 0.13, 0.06, 12, dx - 0.48, 0.85, dz - 0.28, M.brass);
    B.cyl(0.025, 0.025, 0.34, 8, dx - 0.48, 1.02, dz - 0.28, M.brass);
    B.cyl(0.042, 0.07, 0.22, 10, dx - 0.28, 1.26, dz - 0.28, M.brass, { rz: -0.55 });
    B.sphere(0.1, dx - 0.14, 1.21, dz - 0.28, M.fabricCream, { ws: 10, hs: 6 });
    B.cyl(0.055, 0.045, 0.11, 10, dx + 0.02, 0.88, dz + 0.34, M.ceramicBlue);
    // pinboard above the desk
    B.box(1.5, 0.95, 0.06, dx - 0.55, 1.86, dz, M.woodDark, { ry: PI / 2 });
    for (const [pz, py, pm] of [[-0.35, 0.18, M.paper], [0.05, 0.28, M.paper], [0.32, 0.05, M.fabricCream], [-0.15, -0.2, M.paper]]) {
      B.box(0.05, 0.3, 0.38, dx - 0.51, 1.86 + py, dz + pz, pm, { ry: PI / 2 });
    }
  }
  addCollider(colliders, origin, -7.95, -6.35, -3.0, -1.8, 0.9, 'desk');

  // ---------------- Kitchen (north-east) ----------------
  {
    // base cabinets along north wall
    for (let i = 0; i < 5; i++) {
      const cx = 1.45 + i * 0.9;
      B.box(0.88, 0.88, 0.62, cx, 0.46, -5.08, i % 2 ? M.cabinetSage : M.cabinet);
      B.box(0.78, 0.08, 0.04, cx, 0.72, -4.75, M.woodDark);
      B.box(0.08, 0.24, 0.05, cx, 0.74, -4.72, M.steel);
    }
    B.box(4.5, 0.08, 0.7, 3.25, 0.94, -5.05, M.counterTop);
    // backsplash + upper cabinets
    B.box(4.5, 0.62, 0.04, 3.25, 1.28, -5.45, M.kitchenBacksplash || M.interiorTileFloor);
    for (const cx of [1.7, 2.5, 4.0, 4.8]) B.box(0.74, 0.66, 0.34, cx, 1.98, -5.3, M.cabinetSage);
    // stove with burners
    B.box(0.86, 0.06, 0.56, 3.25, 0.95, -5.05, M.tvBlack);
    for (const [ox, oz] of [[-0.2, -0.12], [0.2, -0.12], [-0.2, 0.14], [0.2, 0.14]]) B.cyl(0.1, 0.1, 0.02, 12, 3.25 + ox, 0.99, -5.05 + oz, M.metalDark);
    // sink + faucet
    B.box(0.7, 0.03, 0.44, 2.3, 0.985, -5.05, M.steel);
    B.cyl(0.025, 0.025, 0.3, 8, 2.3, 1.14, -5.3, M.chrome);
    B.cyl(0.02, 0.02, 0.3, 8, 2.3, 1.28, -5.18, M.chrome, { rx: PI / 2 });
    // kettle + fruit bowl + microwave
    B.sphere(0.14, 3.6, 1.06, -5.1, M.redMetal, { ws: 10, hs: 7, scale: [1, 0.85, 1] });
    B.cyl(0.2, 0.14, 0.1, 12, 4.5, 1.04, -5.06, M.ceramicBlue);
    for (const [ox, oz, mat] of [[-0.06, 0, M.cone], [0.07, 0.04, M.doorRed], [0.0, -0.07, M.leaf2]]) B.sphere(0.07, 4.5 + ox, 1.12, -5.06 + oz, mat, { ws: 8, hs: 6 });
    B.box(0.56, 0.36, 0.42, 5.4, 1.17, -5.05, M.metalDark);
    B.box(0.4, 0.26, 0.02, 5.36, 1.17, -4.83, M.tvBlack);
    // fridge
    B.box(0.96, 2.05, 0.82, 7.35, 1.03, -5.05, M.fridgeWhite);
    B.box(0.94, 0.02, 0.02, 7.35, 1.28, -4.63, M.metalDark);
    for (const hy of [1.6, 0.95]) B.box(0.05, 0.48, 0.06, 7.08, hy, -4.6, M.metalDark);
    B.box(0.2, 0.24, 0.03, 6.95, 1.72, -4.625, M.paper, { ry: 0.08 });
    B.box(0.16, 0.2, 0.03, 7.1, 1.56, -4.625, M.fabricMustard, { ry: -0.12 });
  }
  addCollider(colliders, origin, 0.95, 5.55, -5.5, -4.68, 0.98, 'kitchen');
  addCollider(colliders, origin, 6.8, 7.95, -5.5, -4.58, 2.05, 'fridge');

  // small dining table on the east side
  {
    const tx = 4.35, tz = 1.5;
    B.box(1.6, 0.07, 1.05, tx, 0.77, tz, M.wood);
    for (const [ox, oz] of [[-0.68, -0.4], [0.68, -0.4], [-0.68, 0.4], [0.68, 0.4]]) B.box(0.08, 0.75, 0.08, tx + ox, 0.38, tz + oz, M.woodDark);
    for (const [ox, oz, ry] of [[-0.35, 0.78, 0], [0.35, 0.78, 0], [-0.35, -0.78, PI], [0.35, -0.78, PI]]) {
      B.box(0.46, 0.06, 0.46, tx + ox, 0.46, tz + oz, M.woodDark, { ry });
      B.box(0.46, 0.56, 0.06, tx + ox, 0.76, tz + oz + (ry ? -0.2 : 0.2), M.woodDark);
      for (const [lx, lz] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) B.box(0.05, 0.46, 0.05, tx + ox + lx, 0.23, tz + oz + lz, M.woodDark);
    }
    // table setting: bowl of fruit + two plates + jug
    B.cyl(0.16, 0.1, 0.09, 12, tx, 0.86, tz, M.ceramicBlue);
    for (const [ox, oz, mat] of [[-0.05, 0.02, M.cone], [0.06, -0.03, M.doorRed]]) B.sphere(0.065, tx + ox, 0.93, tz + oz, mat, { ws: 8, hs: 6 });
    for (const ox of [-0.52, 0.52]) B.cyl(0.15, 0.13, 0.025, 14, tx + ox, 0.81, tz, M.ceramic);
    B.cyl(0.06, 0.08, 0.26, 10, tx - 0.1, 0.93, tz + 0.3, M.ceramicBlue);
  }
  addCollider(colliders, origin, 3.45, 5.25, 0.65, 2.35, 0.8, 'diningTable');

  // hall bench + coat hooks on the front-right wall, plant by the door
  B.box(1.7, 0.42, 0.46, 2.95, 0.3, 5.15, M.woodDark);
  B.box(1.78, 0.07, 0.52, 2.95, 0.55, 5.15, M.wood);
  for (const hx of [2.3, 2.7, 3.1, 3.5]) {
    B.box(0.08, 0.08, 0.16, hx, 1.72, 5.42, M.brass);
    B.box(0.06, 0.28, 0.06, hx, 1.58, 5.36, M.woodDark);
  }
  B.box(0.44, 0.66, 0.26, 2.95, 1.5, 5.34, M.fabricMustard);
  addCollider(colliders, origin, 2.05, 3.85, 4.86, 5.5, 0.6, 'hallBench');
  // potted plant inside the entry
  B.cyl(0.24, 0.18, 0.42, 12, 1.45, 0.22, 4.85, M.plantPot);
  B.cyl(0.07, 0.09, 0.7, 8, 1.45, 0.75, 4.85, M.trunk);
  for (const [ox, oy, oz] of [[0, 1.25, 0], [-0.2, 1.1, 0.08], [0.22, 1.15, -0.06], [0.02, 1.05, 0.2]]) B.sphere(0.25, 1.45 + ox, oy, 4.85 + oz, M.leaf2, { ws: 8, hs: 6 });
  addCollider(colliders, origin, 1.12, 1.78, 4.5, 5.2, 1.0, 'plant');

  B.build(group, { castShadow: true, receiveShadow: true });

  // lights
  const lights = [
    wallLamp(group, origin, -3.0, 2.7, 0.8, 0xffd2a0, 30, 16),
    wallLamp(group, origin, 3.4, 2.7, -1.5, 0xffe2bd, 30, 16),
    wallLamp(group, origin, -6.4, 2.0, 0.1, 0xffc78a, 12, 8),
  ];

  return {
    name: 'home',
    group, origin, bounds: b, colliders, lights,
    floorY: origin.y,
    exit: { x: 0.5, z: 5.15, label: 'Leave home' },
    spawn: { x: 0.5, z: 3.6 },
    interactives: HOME_INTERACTIVES,
  };
}

// ---------------------------------------------------------------------------
// Café Nova — 12m x 9m coffee house
// ---------------------------------------------------------------------------
export function buildCafeInterior(scene, M) {
  const origin = CAFE_ORIGIN;
  const b = CAFE_BOUNDS;
  const group = new THREE.Group();
  group.name = 'interior-cafe';
  group.position.set(origin.x, origin.y, origin.z);
  scene.add(group);

  const colliders = [];
  wallColliders(b, origin, colliders, { min: -0.85, max: 0.85 });

  const B = new Builder();
  const H = b.wallH;
  B.plane(12, 9, 0, 0.005, 0, M.interiorTileFloor || M.bathFloor, { uvW: 12, uvH: 9 });
  B.plane(5.4, 3.0, 0.4, 0.012, 2.5, M.floorWoodDark, { uvW: 5.4, uvH: 3.0 });
  const wallMat = M.interiorWallWarm || M.interiorWall;
  // walls
  B.box(12.5, H, 0.3, 0, H / 2, -4.65, wallMat);
  B.box(0.3, H, 9.5, -6.15, H / 2, 0, M.plasterMint);
  B.box(0.3, H, 9.5, 6.15, H / 2, 0, wallMat);
  B.box(5.15, H, 0.3, -3.425, H / 2, 4.65, wallMat);
  B.box(5.15, H, 0.3, 3.425, H / 2, 4.65, wallMat);
  B.box(1.7, H - 2.3, 0.3, 0, 2.3 + (H - 2.3) / 2, 4.65, wallMat);
  for (const [x, z, w, d] of [[0, -4.65, 12.5, 0.38], [-6.15, 0, 0.38, 9.5], [6.15, 0, 0.38, 9.5], [-3.425, 4.65, 5.2, 0.38], [3.425, 4.65, 5.2, 0.38]]) {
    B.box(w, 0.1, d, x, H + 0.04, z, M.trimCream);
  }
  // wood wainscot on walls
  B.box(12, 1.05, 0.05, 0, 0.54, -4.49, M.woodDark);
  B.box(0.05, 1.05, 9, -5.99, 0.54, 0, M.woodDark);
  B.box(0.05, 1.05, 9, 5.99, 0.54, 0, M.woodDark);
  B.box(5.0, 1.05, 0.05, -3.45, 0.54, 4.49, M.woodDark);
  B.box(5.0, 1.05, 0.05, 3.45, 0.54, 4.49, M.woodDark);
  for (const dx of [-0.92, 0.92]) B.box(0.16, 2.36, 0.36, dx, 1.16, 4.62, M.trimCream);
  B.box(2.0, 0.18, 0.38, 0, 2.38, 4.62, M.trimCream);
  // glass door leaves folded open
  B.box(0.05, 2.2, 0.9, -0.5, 1.1, 4.36, M.glassWarm, { ry: 0.6 });
  B.box(0.05, 2.2, 0.9, 0.5, 1.1, 4.36, M.glassWarm, { ry: -0.6 });
  B.box(1.8, 0.05, 0.5, 0, 0.025, 4.42, M.metalDark);

  // storefront windows on the east wall
  for (const wz of [-2.5, -0.4, 1.9]) {
    B.box(0.08, 1.9, 2.0, 5.95, 1.75, wz, M.glassWarm);
    for (const oz of [-1.02, 1.02]) B.box(0.16, 2.06, 0.12, 5.92, 1.75, wz + oz, M.woodDark);
    for (const oy of [-0.98, 0.98]) B.box(0.16, 0.12, 2.14, 5.92, 1.75 + oy, wz, M.woodDark);
    B.box(0.16, 1.9, 0.07, 5.92, 1.75, wz, M.woodDark);
  }
  // back window (west wall)
  B.box(0.08, 1.4, 1.9, -5.95, 1.95, 1.6, M.glassCool);
  B.box(0.16, 1.56, 0.12, -5.92, 1.95, 0.6, M.trimWhite);
  B.box(0.16, 1.56, 0.12, -5.92, 1.95, 2.6, M.trimWhite);
  B.box(0.16, 0.12, 2.1, -5.92, 2.73, 1.6, M.trimWhite);

  // ---------------- Coffee counter (back-left) ----------------
  {
    const c0 = -4.6, c1 = 1.2, cz = -2.78;
    const cw = c1 - c0, ccx = (c0 + c1) / 2;
    // front panel + top
    B.box(cw, 1.02, 0.14, ccx, 0.51, cz + 0.42, M.woodDark);
    B.box(cw - 0.1, 0.86, 0.04, ccx, 0.5, cz + 0.5, M.wood);
    for (let i = 0; i < 6; i++) B.box(0.06, 0.88, 0.05, c0 + 0.5 + i * 0.92, 0.5, cz + 0.52, M.woodDark);
    B.box(cw + 0.12, 0.09, 0.95, ccx, 1.055, cz, M.counterTopLight);
    B.box(cw, 0.1, 0.72, ccx, 0.02, cz, M.concreteDark);
    // espresso machine
    const ex = -3.4, ez = cz - 0.05;
    B.box(1.25, 0.62, 0.56, ex, 1.42, ez, M.metal);
    B.box(1.3, 0.1, 0.6, ex, 1.76, ez, M.steel);
    B.box(1.05, 0.16, 0.05, ex, 1.2, ez + 0.3, M.chrome);
    for (const ox of [-0.32, 0.32]) {
      B.cyl(0.075, 0.075, 0.24, 10, ex + ox, 1.3, ez + 0.36, M.chrome);
      B.cyl(0.045, 0.055, 0.18, 8, ex + ox, 1.12, ez + 0.38, M.coffeeMachine);
      B.cyl(0.07, 0.055, 0.11, 10, ex + ox, 1.0, ez + 0.4, M.ceramic);
    }
    for (const ox of [-0.36, 0.36]) B.cyl(0.055, 0.065, 0.07, 10, ex + ox, 1.84, ez - 0.02, M.coffeeMachine);
    B.cyl(0.018, 0.018, 0.42, 8, ex + 0.5, 1.86, ez - 0.12, M.chrome);
    // pastry display case
    B.box(1.5, 0.08, 0.62, -1.75, 1.12, cz - 0.02, M.woodDark);
    B.box(1.46, 0.52, 0.58, -1.75, 1.42, cz - 0.02, M.glassCool);
    for (const ox of [-0.7, 0.7]) B.box(0.05, 0.62, 0.62, -1.75 + ox, 1.45, cz - 0.02, M.brass);
    B.box(1.5, 0.05, 0.64, -1.75, 1.76, cz - 0.02, M.brass);
    B.box(1.38, 0.03, 0.5, -1.75, 1.38, cz - 0.02, M.ceramic);
    for (let i = 0; i < 6; i++) {
      B.cyl(0.055, 0.045, 0.075, 10, -2.32 + i * 0.22, 1.43, cz + (i % 2 ? 0.12 : -0.08), i % 3 === 0 ? M.doorRed : i % 3 === 1 ? M.fabricMustard : M.plasterCream);
      if (i % 2 === 0) B.sphere(0.045, -2.32 + i * 0.22, 1.48, cz + (i % 2 ? 0.12 : -0.08), M.doorRed, { ws: 8, hs: 5 });
    }
    // register, cup stack, jars, coffee grinder
    B.box(0.4, 0.26, 0.36, 0.35, 1.23, cz + 0.08, M.plasticDark, { ry: -0.15 });
    B.box(0.3, 0.16, 0.03, 0.35, 1.3, cz + 0.27, M.shopGlowCool, { ry: -0.15 });
    for (let i = 0; i < 4; i++) B.cyl(0.07, 0.055, 0.06, 10, 0.85, 1.13 + i * 0.05, cz + 0.1, M.ceramic);
    for (const jx of [-4.25, -4.02]) {
      B.cyl(0.12, 0.12, 0.3, 12, jx, 1.25, cz, M.glassWarm);
      B.cyl(0.125, 0.125, 0.05, 12, jx, 1.42, cz, M.woodDark);
      B.cyl(0.09, 0.09, 0.2, 10, jx, 1.19, cz, jx < -4.1 ? M.doorBrown || M.woodDark : M.plasterCream);
    }
    B.cyl(0.12, 0.15, 0.42, 12, -0.75, 1.31, cz - 0.1, M.plasticDark);
    B.cyl(0.1, 0.13, 0.2, 12, -0.75, 1.6, cz - 0.1, M.glassWarm);
    // back counter + shelves against back wall
    B.box(cw, 0.92, 0.64, ccx, 0.46, -4.12, M.cabinet);
    B.box(cw + 0.1, 0.07, 0.72, ccx, 0.95, -4.12, M.counterTop);
    for (const sy of [1.6, 2.02, 2.44]) {
      B.box(cw - 0.3, 0.06, 0.34, ccx, sy, -4.3, M.woodDark);
      for (let i = 0; i < 11; i++) {
        const bx = c0 + 0.35 + i * 0.46;
        if ((i + Math.round(sy * 10)) % 3 === 0) {
          B.cyl(0.06, 0.05, 0.2, 10, bx, sy + 0.14, -4.3, M.glassWarm);
          B.cyl(0.03, 0.03, 0.05, 8, bx, sy + 0.27, -4.3, M.woodDark);
        } else if (i % 3 === 1) {
          B.cyl(0.065, 0.05, 0.1, 10, bx, sy + 0.09, -4.3, M.ceramic);
        } else {
          B.box(0.16, 0.2, 0.12, bx, sy + 0.14, -4.28, i % 2 ? M.fabricMaroon : M.fabricTeal);
        }
      }
    }
    // menu board signs on back wall
    group.add(makeSign('CAFÉ NOVA', {
      bg: '#12232b', fg: '#ffe7bd', accent: '#ffb347', border: 'rgba(255,196,120,0.5)', glow: '#ffb347', glowBlur: 10,
      width: 1024, height: 190, size: 110, sub: 'ESPRESSO · BREW · BAKERY', subSize: 36, subColor: '#ffcf85', radius: 10,
    }, 4.4, 0.84, -1.7, 2.46, -4.46, 0));
    group.add(makeSign('ESPRESSO 3  ·  AMERICANO 3  ·  LATTE 4', {
      bg: '#1b2a2e', fg: '#f6ead7', border: 'rgba(255,255,255,0.2)', width: 1024, height: 164, size: 54, radius: 6, chalk: true,
    }, 4.4, 0.7, -1.7, 1.62, -4.46, 0));
    // hanging pendant lamps
    for (const lx of [-3.6, -1.6, 0.4]) {
      B.cyl(0.02, 0.02, 0.5, 6, lx, 2.8, -2.7, M.metalDark);
      B.cyl(0.07, 0.28, 0.26, 14, lx, 2.5, -2.7, M.brass, { open: true });
      B.sphere(0.09, lx, 2.4, -2.7, M.bulbWarm, { ws: 10, hs: 6 });
    }
  }
  addCollider(colliders, origin, -4.72, 1.32, -4.5, -2.22, 1.15, 'cafeCounter');

  // ---------------- Tables & seating ----------------
  const table = (tx, tz, style = 0) => {
    if (style === 0) {
      B.cyl(0.52, 0.56, 0.045, 18, tx, 0.76, tz, M.woodLight);
      B.cyl(0.055, 0.07, 0.72, 10, tx, 0.38, tz, M.metalDark);
      B.cyl(0.24, 0.28, 0.05, 14, tx, 0.03, tz, M.metalDark);
    } else {
      B.box(1.25, 0.06, 0.8, tx, 0.75, tz, M.woodDark);
      for (const [ox, oz] of [[-0.52, -0.3], [0.52, -0.3], [-0.52, 0.3], [0.52, 0.3]]) B.box(0.06, 0.73, 0.06, tx + ox, 0.36, tz + oz, M.woodDark);
    }
    // cups & plates
    B.cyl(0.055, 0.045, 0.09, 10, tx + 0.18, 0.83, tz + 0.1, M.ceramic);
    B.cyl(0.12, 0.1, 0.02, 12, tx - 0.15, 0.795, tz - 0.05, M.ceramicBlue);
    // chairs
    for (const a of [0.55, 0.55 + PI]) {
      const px = tx + Math.sin(a) * (0.95), pz = tz + Math.cos(a) * 0.92;
      B.box(0.44, 0.05, 0.44, px, 0.46, pz, M.wood, { ry: a });
      B.box(0.44, 0.52, 0.055, px + Math.sin(a) * 0.2, 0.73, pz + Math.cos(a) * 0.2, M.wood, { ry: a });
      for (const [ox, oz] of [[-0.18, -0.18], [0.18, -0.18], [-0.18, 0.18], [0.18, 0.18]]) {
        const lx = ox * Math.cos(a) + oz * Math.sin(a), lz = -ox * Math.sin(a) + oz * Math.cos(a);
        B.box(0.05, 0.45, 0.05, px + lx, 0.225, pz + lz, M.metalDark);
      }
    }
    addCollider(colliders, origin, tx - 0.75, tx + 0.75, tz - 0.75, tz + 0.75, 0.8, 'cafeTable');
  };
  table(-3.5, 0.35, 0);
  table(3.45, 2.55, 0);
  table(1.95, -0.75, 1);
  // Sara's table (she sits nearby) — extra chair pulled out at (3.1, 0.45)

  // bench along west wall
  B.box(0.6, 0.12, 2.6, -5.55, 0.48, -0.6, M.woodDark);
  B.box(0.14, 0.68, 2.6, -5.82, 0.84, -0.6, M.wood);
  for (const [ox, oz] of [[-0.22, -1.1], [0.22, -1.1], [-0.22, 1.1], [0.22, 1.1]]) B.box(0.07, 0.44, 0.07, -5.55 + ox, 0.22, -0.6 + oz, M.metalDark);
  for (const cz of [-1.3, 0.1]) {
    B.box(0.5, 0.14, 0.5, -5.55, 0.6, cz, M.fabricTeal, { ry: 0.08 });
    B.box(0.5, 0.46, 0.14, -5.74, 0.86, cz, M.fabricTeal, { ry: 0.08 });
  }
  addCollider(colliders, origin, -6, -5.1, -1.95, 0.75, 0.9, 'cafeBench');

  // planters & decor
  for (const [px, pz, s] of [[-5.4, 3.8, 1], [5.3, -3.8, 1.1], [4.95, 4.0, 0.95]]) {
    B.cyl(0.28 * s, 0.22 * s, 0.5 * s, 12, px, 0.25 * s, pz, M.plantPot);
    B.cyl(0.08 * s, 0.1 * s, 0.9 * s, 8, px, 0.88 * s, pz, M.trunk);
    for (const [ox, oy, oz] of [[0, 1.42, 0], [-0.24, 1.25, 0.1], [0.26, 1.3, -0.08], [0.05, 1.2, 0.24]]) {
      B.sphere(0.3 * s, px + ox * s, oy * s, pz + oz * s, M.leaf2, { ws: 8, hs: 6 });
    }
    if (pz < 0) addCollider(colliders, origin, px - 0.35, px + 0.35, pz - 0.35, pz + 0.35, 1.2, 'cafePlant');
  }
  // wall art above the bench
  B.box(0.06, 0.9, 1.3, -5.9, 2.05, -0.6, M.goldFrame);
  B.box(0.065, 0.76, 1.16, -5.88, 2.05, -0.6, M.fabricMaroon);
  B.box(0.07, 0.3, 0.7, -5.87, 2.0, -0.68, M.fabricMustard);
  B.box(0.07, 0.28, 0.46, -5.87, 2.1, -0.3, M.fabricTeal);
  // tip jar & napkins on the counter
  B.cyl(0.075, 0.065, 0.17, 12, 0.62, 1.18, -2.28, M.glassCool);
  B.box(0.22, 0.24, 0.05, -0.2, 1.18, -2.26, M.metalDark);

  B.build(group, { castShadow: true, receiveShadow: true });

  const lights = [
    wallLamp(group, origin, -3.0, 2.55, -1.8, 0xffc98a, 30, 15),
    wallLamp(group, origin, 2.2, 2.6, 1.2, 0xffd6a4, 28, 15),
    wallLamp(group, origin, -4.8, 1.9, 2.2, 0xffbe7a, 12, 8),
  ];

  return {
    name: 'cafe',
    group, origin, bounds: b, colliders, lights,
    floorY: origin.y,
    exit: { x: 0, z: 4.15, label: 'Leave Café Nova' },
    spawn: { x: 0, z: 2.7 },
    interactives: CAFE_INTERACTIVES,
    saraSeat: { x: 3.2, z: 0.9 },
  };
}

export function buildInteriors(scene, M) {
  return { home: buildHomeInterior(scene, M), cafe: buildCafeInterior(scene, M) };
}
