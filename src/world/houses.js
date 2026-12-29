import * as THREE from 'three';
import { Builder, makeMatrix } from './builder.js';
import { signMaterial } from './signs.js';
import { createSignTexture } from '../core/textures.js';
import { clamp } from '../core/utils.js';

const G = 0.16;
const PI = Math.PI;

function addCollider(colliders, lotX, lotZ, x1, x2, z1, z2, minY, maxY, tag = 'building') {
  colliders.push({
    minX: lotX + Math.min(x1, x2), maxX: lotX + Math.max(x1, x2),
    minZ: lotZ + Math.min(z1, z2), maxZ: lotZ + Math.max(z1, z2),
    minY: G + minY, maxY: G + maxY, tag,
  });
}

// ---------------------------------------------------------------------------
// Windows
// ---------------------------------------------------------------------------
export function addWindow(b, M, o) {
  const { x, y, z, w, h, face = '+z' } = o;
  const trim = o.trim || M.trimWhite;
  const glass = o.glass || M.glassDark;
  const axisZ = face === '+z' || face === '-z';
  const out = face === '+z' ? 1 : face === '-z' ? -1 : 0;
  const outX = face === '+x' ? 1 : face === '-x' ? -1 : 0;
  const B = (uw, vh, dep, u, v, d, mat, opts = {}) => {
    if (axisZ) b.box(uw, vh, dep, x + u, y + v, z + out * d, mat, opts);
    else b.box(dep, vh, uw, x + outX * d, y + v, z + u, mat, opts);
  };
  // glass
  B(w - 0.1, h - 0.1, 0.06, 0, 0, 0.015, glass);
  // frame
  const fw = 0.11;
  B(w + fw, fw, 0.18, 0, h / 2, 0.06, trim);
  B(w + 0.2, 0.12, 0.25, 0, -h / 2 - 0.04, 0.1, trim); // sill
  B(w + fw, fw, 0.18, 0, -h / 2, 0.06, trim);
  B(fw, h, 0.18, -w / 2, 0, 0.06, trim);
  B(fw, h, 0.18, w / 2, 0, 0.06, trim);
  // lintel
  B(w + 0.36, 0.15, 0.24, 0, h / 2 + 0.14, 0.08, o.lintel || trim);
  // mullions
  B(0.055, h - 0.1, 0.08, 0, 0, 0.05, trim);
  B(w - 0.1, 0.05, 0.08, 0, 0.08, 0.05, trim);
  // shadow line under lintel
  B(w + 0.3, 0.04, 0.1, 0, h / 2 + 0.05, 0.15, M.plasticDark);

  if (o.shutter) {
    const sw = Math.min(0.38, w * 0.34);
    for (const s of [-1, 1]) {
      const u = s * (w / 2 + fw / 2 + sw / 2 + 0.02);
      B(sw, h + 0.08, 0.07, u, 0, 0.1, o.shutter);
      for (let k = -2; k <= 2; k++) B(sw - 0.08, 0.035, 0.09, u, k * h * 0.18, 0.12, o.shutterDark || M.trimDark);
    }
  }
  if (o.boards) {
    const tilts = [-0.08, 0.05, -0.04];
    for (let i = 0; i < 3; i++) {
      const v = (i - 1) * h * 0.32;
      if (axisZ) B(w + 0.24, 0.2, 0.075, 0, v, 0.17, M.boardWood, { rz: tilts[i] });
      else B(w + 0.24, 0.2, 0.075, 0, v, 0.17, M.boardWood, { rx: tilts[i] });
    }
    for (let i = 0; i < 2; i++) {
      const u = (i ? 1 : -1) * w * 0.34;
      if (axisZ) B(0.11, 0.25, 0.035, u, 0, 0.27, M.metalDark, { rz: (i ? 1 : -1) * 0.4 });
      else B(0.11, 0.25, 0.035, u, 0, 0.27, M.metalDark, { rx: (i ? 1 : -1) * 0.4 });
    }
  }
  if (o.flowerBox) {
    const v = -h / 2 - 0.25;
    B(w + 0.16, 0.22, 0.28, 0, v, 0.2, o.shutter || M.woodDark);
    B(w + 0.05, 0.12, 0.2, 0, v - 0.16, 0.16, M.soil);
    const fMats = [M.flowerRed, M.flowerYellow, M.flowerPink, M.flowerWhite];
    for (let i = 0; i < 7; i++) {
      const u = -w / 2 + 0.16 + (i / 6) * (w - 0.32);
      B(0.24, 0.2, 0.24, u, v + 0.12, 0.22, M.leaf2);
      B(0.1, 0.1, 0.1, u + 0.04, v + 0.26, 0.26, fMats[i % 4]);
    }
  }
}

// ---------------------------------------------------------------------------
// Front door
// ---------------------------------------------------------------------------
function addFrontDoor(group, b, M, o) {
  const { x, yBase, z, w = 1.0, h = 2.08 } = o;
  const trim = o.trim || M.trimWhite;
  const door = o.door || M.woodDark;
  const zf = z;
  // frame
  b.box(0.14, h + 0.1, 0.2, x - w / 2 - 0.07, yBase + h / 2 + 0.05, zf + 0.06, trim);
  b.box(0.14, h + 0.1, 0.2, x + w / 2 + 0.07, yBase + h / 2 + 0.05, zf + 0.06, trim);
  b.box(w + 0.42, 0.16, 0.24, x, yBase + h + 0.13, zf + 0.08, trim);
  b.box(w + 0.34, 0.05, 0.1, x, yBase + h + 0.02, zf + 0.16, M.plasticDark);
  // door leaf + inset panels
  b.box(w, h, 0.085, x, yBase + h / 2, zf + 0.035, door);
  for (const [py, ph] of [[0.62, 0.62], [1.45, 0.86]]) {
    b.box(w - 0.3, ph, 0.035, x, yBase + py, zf + 0.085, door);
    b.box(w - 0.38, ph - 0.08, 0.02, x, yBase + py, zf + 0.11, o.panel || M.woodDark);
  }
  // kick plate + handle + lock
  b.box(w - 0.12, 0.14, 0.03, x, yBase + 0.12, zf + 0.085, M.brass);
  b.box(0.06, 0.2, 0.05, x + w * 0.36, yBase + 1.03, zf + 0.11, M.brass);
  b.sphere(0.055, x + w * 0.36, yBase + 1.03, zf + 0.16, M.brass, { ws: 10, hs: 8 });
  b.cyl(0.025, 0.025, 0.16, 6, x + w * 0.36, yBase + 1.03, zf + 0.13, M.brass, { rx: PI / 2 });
  // threshold + doorbell
  b.box(w + 0.2, 0.06, 0.32, x, yBase + 0.02, zf + 0.17, M.metalDark);
  b.box(0.11, 0.16, 0.05, x + w / 2 + 0.3, yBase + 1.25, zf + 0.05, M.plasticDark);
  b.sphere(0.028, x + w / 2 + 0.3, yBase + 1.28, zf + 0.085, M.lampAmber, { ws: 6, hs: 5 });
  // porch lamp
  b.box(0.14, 0.22, 0.16, x - w / 2 - 0.36, yBase + 1.95, zf + 0.1, M.metalDark);
  b.sphere(0.085, x - w / 2 - 0.36, yBase + 2.02, zf + 0.14, M.bulbWarm, { ws: 8, hs: 6 });
  b.box(0.2, 0.04, 0.22, x - w / 2 - 0.36, yBase + 1.78, zf + 0.1, M.metalDark);

  if (o.number !== undefined) {
    const key = { bg: 'rgba(18,20,24,0.92)', fg: '#f3e6c8', border: 'rgba(255,205,130,0.55)', width: 256, height: 128, size: 86, radius: 12, borderWidth: 5 };
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(0.58, 0.29), signMaterial(String(o.number), key));
    mesh.position.set(x + w / 2 + 0.68, yBase + 2.02, z + 0.06);
    group.add(mesh);
  }
}

// ---------------------------------------------------------------------------
// Roof helpers
// ---------------------------------------------------------------------------
function addGableRoofX(b, M, o) {
  const { w, d, hz, baseY, rise, overhang = 0.48, mat, wallMat, fasciaMat = M.trimCream } = o;
  const run = d / 2 + overhang;
  const len = Math.hypot(run, rise);
  const ang = Math.atan2(rise, run);
  const th = 0.16;
  b.box(w + overhang * 2, th, len, 0, baseY + rise / 2 + 0.04, hz + run / 2, mat, { rx: ang });
  b.box(w + overhang * 2, th, len, 0, baseY + rise / 2 + 0.04, hz - run / 2, mat, { rx: -ang });
  // ridge cap
  b.cyl(0.13, 0.13, w + overhang * 2 + 0.15, 8, 0, baseY + rise + 0.1, hz, M.roofSlate, { rz: PI / 2, uvScale: [5, 1] });
  // eave fascia + soffit
  for (const s of [-1, 1]) {
    b.box(w + overhang * 2 + 0.1, 0.16, 0.13, 0, baseY + 0.02, hz + s * (run - 0.02), fasciaMat);
    b.box(w + overhang * 2, 0.07, 0.4, 0, baseY - 0.05, hz + s * (d / 2 + 0.11), fasciaMat);
  }
  // gable triangles
  const xr = w / 2 + 0.012;
  const zf = hz + d / 2, zb = hz - d / 2, by = baseY + 0.005, ry = baseY + rise;
  b.addTriangle([[xr, by, zf], [xr, by, zb], [xr, ry, hz]], wallMat, [0, 0, 1.2, 0, 0.6, 1]);
  b.addTriangle([[-xr, by, zb], [-xr, by, zf], [-xr, ry, hz]], wallMat, [0, 0, 1.2, 0, 0.6, 1]);
  // gable vents + bargeboards
  for (const s of [-1, 1]) {
    b.box(0.08, 0.52, 0.52, s * (xr + 0.02), baseY + rise * 0.42, hz, fasciaMat);
    b.box(0.1, 0.36, 0.36, s * (xr + 0.07), baseY + rise * 0.42, hz, M.plasticDark);
    for (let k = 0; k < 3; k++) b.box(0.11, 0.035, 0.3, s * (xr + 0.09), baseY + rise * 0.42 - 0.1 + k * 0.1, hz, fasciaMat);
  }
  // gutters + downpipes
  const gx = w / 2 + overhang * 0.72;
  for (const s of [-1, 1]) {
    b.cyl(0.075, 0.075, w + overhang * 2 + 0.2, 8, 0, baseY - 0.04, hz + s * (run + 0.08), M.metalDark, { rz: PI / 2 });
    for (const sx of [-1, 1]) {
      const xx = sx * gx;
      const zz = hz + s * (run + 0.05);
      b.cyl(0.055, 0.055, baseY + 0.1, 8, xx, (baseY + 0.1) / 2, zz, M.metalDark);
      b.sphere(0.09, xx, baseY - 0.03, zz, M.metalDark, { ws: 8, hs: 6 });
      b.box(0.28, 0.055, 0.16, xx, baseY - 0.13, zz, M.metalDark, { rz: sx * 0.5 });
      // pipe brackets
      for (let k = 0; k < 3; k++) b.box(0.18, 0.055, 0.12, xx, 0.6 + k * Math.max(0.8, baseY / 3), zz, M.metalDark);
    }
  }
}

function addGableRoofZ(b, M, o) {
  const { w, d, hz, baseY, rise, overhang = 0.48, mat, wallMat, fasciaMat = M.trimCream } = o;
  const run = w / 2 + overhang;
  const len = Math.hypot(run, rise);
  const ang = Math.atan2(rise, run);
  const th = 0.16;
  b.box(len, th, d + overhang * 2, run / 2, baseY + rise / 2 + 0.04, hz, mat, { rz: -ang });
  b.box(len, th, d + overhang * 2, -run / 2, baseY + rise / 2 + 0.04, hz, mat, { rz: ang });
  b.cyl(0.13, 0.13, d + overhang * 2 + 0.15, 8, 0, baseY + rise + 0.1, hz, M.roofSlate, { rx: PI / 2, uvScale: [5, 1] });
  for (const s of [-1, 1]) {
    b.box(0.13, 0.16, d + overhang * 2 + 0.1, s * (run - 0.02), baseY + 0.02, hz, fasciaMat);
    b.box(0.4, 0.07, d + overhang * 2, s * (w / 2 + 0.11), baseY - 0.05, hz, fasciaMat);
  }
  const zr = hz + d / 2 + 0.012, zrb = hz - d / 2 - 0.012;
  const xl = -w / 2, xrr = w / 2, by = baseY + 0.005, ry = baseY + rise;
  b.addTriangle([[xl, by, zr], [xrr, by, zr], [0, ry, zr]], wallMat, [0, 0, 1.2, 0, 0.6, 1]);
  b.addTriangle([[xrr, by, zrb], [xl, by, zrb], [0, ry, zrb]], wallMat, [0, 0, 1.2, 0, 0.6, 1]);
  // round attic window
  b.cyl(0.42, 0.42, 0.1, 16, 0, baseY + rise * 0.4, zr + 0.04, fasciaMat, { rx: PI / 2 });
  b.cyl(0.31, 0.31, 0.12, 16, 0, baseY + rise * 0.4, zr + 0.05, M.glassDark, { rx: PI / 2 });
  b.box(0.05, 0.6, 0.05, 0, baseY + rise * 0.4, zr + 0.11, fasciaMat);
  b.box(0.6, 0.05, 0.05, 0, baseY + rise * 0.4, zr + 0.11, fasciaMat);
  // gutters + downpipes
  for (const s of [-1, 1]) {
    b.cyl(0.075, 0.075, d + overhang * 2 + 0.2, 8, s * (run + 0.08), baseY - 0.04, hz, M.metalDark, { rx: PI / 2 });
    for (const sz of [-1, 1]) {
      const xx = s * (run + 0.05), zz = hz + sz * (d / 2 + overhang * 0.55);
      b.cyl(0.055, 0.055, baseY + 0.1, 8, xx, (baseY + 0.1) / 2, zz, M.metalDark);
      b.sphere(0.09, xx, baseY - 0.03, zz, M.metalDark, { ws: 8, hs: 6 });
      for (let k = 0; k < 3; k++) b.box(0.12, 0.055, 0.18, xx, 0.6 + k * Math.max(0.8, baseY / 3), zz, M.metalDark);
    }
  }
}

function addHipRoof(b, M, o) {
  const { w, d, hz, baseY, rise, overhang = 0.55, mat, fasciaMat = M.trimCream } = o;
  const rx = (w / 2 + overhang) / Math.SQRT1_2;
  const rz = (d / 2 + overhang) / Math.SQRT1_2;
  const g = new THREE.ConeGeometry(1, rise, 4, 1, false, PI / 4);
  const mtx = makeMatrix(0, baseY + rise / 2 + 0.02, hz, 0, 0, 0, rx, 1, rz);
  // scale UVs so roof tiles read at a plausible size
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 5, uv.getY(i) * 2.2);
  b.addGeometry(g, mat, mtx);
  g.dispose();
  // eave box + fascia
  b.box(w + overhang * 2 + 0.16, 0.14, d + overhang * 2 + 0.16, 0, baseY - 0.04, hz, fasciaMat);
  b.box(w + overhang * 2 + 0.26, 0.06, d + overhang * 2 + 0.26, 0, baseY + 0.02, hz, M.roofFlat);
  // finial
  b.cyl(0.05, 0.09, 0.7, 8, 0, baseY + rise + 0.35, hz, M.metalDark);
  b.sphere(0.13, 0, baseY + rise + 0.72, hz, M.brass, { ws: 10, hs: 8 });
  // wrap-around gutter
  const xr = w / 2 + overhang, zr = d / 2 + overhang;
  b.cyl(0.07, 0.07, w + overhang * 2, 8, 0, baseY - 0.12, hz + zr + 0.07, M.metalDark, { rz: PI / 2 });
  b.cyl(0.07, 0.07, w + overhang * 2, 8, 0, baseY - 0.12, hz - zr - 0.07, M.metalDark, { rz: PI / 2 });
  b.cyl(0.07, 0.07, d + overhang * 2, 8, xr + 0.07, baseY - 0.12, hz, M.metalDark, { rx: PI / 2 });
  b.cyl(0.07, 0.07, d + overhang * 2, 8, -xr - 0.07, baseY - 0.12, hz, M.metalDark, { rx: PI / 2 });
  for (const sx of [-1, 1]) {
    b.cyl(0.055, 0.055, baseY, 8, sx * (xr + 0.02), baseY / 2, hz + zr + 0.02, M.metalDark);
    b.box(0.12, 0.055, 0.18, sx * (xr + 0.02), baseY * 0.55, hz + zr + 0.02, M.metalDark);
  }
}

function addFlatRoof(b, M, o) {
  const { w, d, hz, baseY, mat = M.roofFlat, parapetMat = M.concrete, wm, dm } = o;
  // roof deck
  b.box(w + 0.15, 0.18, d + 0.15, 0, baseY + 0.09, hz, mat);
  // parapet walls
  const ph = 0.58, pt = 0.24;
  b.box(w + 0.3, ph, pt, 0, baseY + ph / 2 + 0.16, hz + d / 2 + 0.03, wm);
  b.box(w + 0.3, ph, pt, 0, baseY + ph / 2 + 0.16, hz - d / 2 - 0.03, wm);
  b.box(pt, ph, d + 0.3, -w / 2 - 0.03, baseY + ph / 2 + 0.16, hz, wm);
  b.box(pt, ph, d + 0.3, w / 2 + 0.03, baseY + ph / 2 + 0.16, hz, wm);
  // coping
  b.box(w + 0.45, 0.09, 0.34, 0, baseY + ph + 0.2, hz + d / 2 + 0.03, parapetMat);
  b.box(w + 0.45, 0.09, 0.34, 0, baseY + ph + 0.2, hz - d / 2 - 0.03, parapetMat);
  b.box(0.34, 0.09, d + 0.45, -w / 2 - 0.03, baseY + ph + 0.2, hz, parapetMat);
  b.box(0.34, 0.09, d + 0.45, w / 2 + 0.03, baseY + ph + 0.2, hz, parapetMat);
  // roof drain + membrane seams
  b.cyl(0.12, 0.12, 0.06, 10, w / 2 - 1, baseY + 0.2, hz - d / 2 + 1, M.metalDark);
  for (let i = -2; i <= 2; i++) b.box(0.04, 0.025, d - 0.4, i * (w / 5), baseY + 0.2, hz, M.metalDark);
}

// ---------------------------------------------------------------------------
// Rooftop machinery, AC, tanks, aerials
// ---------------------------------------------------------------------------
function addRooftopStuff(b, M, o) {
  const { w, d, hz, baseY, rng, watTank = true, tankSide = -1 } = o;
  // Water tank on a small stand (visible above the rear of the house)
  if (watTank) {
    const tx = tankSide * (w / 2 - 1.15), tz = hz - d / 2 - 0.9;
    const tankY = o.tankGroundY ?? 1.9;
    // If roof is flat, put the tank on the roof; gabled homes get a rear utility stand.
    if (o.onRoof) {
      const ty = baseY + 0.25;
      for (const sx of [-0.35, 0.35]) for (const sz of [-0.35, 0.35]) b.box(0.09, 0.45, 0.09, tx + sx, ty + 0.22, hz + tz + sz, M.metalDark);
      b.box(1.0, 0.08, 1.0, tx, ty + 0.46, hz + tz, M.metalDark);
      b.cyl(0.52, 0.52, 1.15, 16, tx, ty + 1.06, hz + tz, M.plasticDark);
      b.cyl(0.55, 0.55, 0.08, 16, tx, ty + 1.64, hz + tz, M.metalDark);
      b.cyl(0.08, 0.08, 0.16, 8, tx, ty + 1.74, hz + tz, M.metalDark);
      b.tube([[tx - 0.2, ty + 0.5, hz + tz], [tx - 0.5, ty + 0.2, hz + tz], [tx - 0.7, ty + 0.05, hz + tz + 0.7]], 0.04, M.metalDark, 8, 5);
    } else {
      const gx = tx, gz = tz;
      for (const sx of [-0.38, 0.38]) for (const sz of [-0.38, 0.38]) b.box(0.11, tankY, 0.11, gx + sx, tankY / 2, gz + sz, M.metal, { rz: sx * 0.04 });
      b.box(1.05, 0.1, 1.05, gx, tankY + 0.04, gz, M.concreteDark);
      b.cyl(0.54, 0.54, 1.2, 16, gx, tankY + 0.7, gz, M.plasticDark);
      b.cyl(0.57, 0.57, 0.08, 16, gx, tankY + 1.32, gz, M.metalDark);
      b.cyl(0.09, 0.09, 0.16, 8, gx, tankY + 1.44, gz, M.metalDark);
      b.tube([[gx - 0.3, tankY + 0.15, gz], [gx - 0.6, tankY * 0.6, gz], [gx - 0.7, 0.2, gz + 0.5]], 0.036, M.metal, 8, 5);
    }
  }
  // small AC window unit / condenser on roof or wall (handled separately for walls)
  if (o.roofAc) {
    const ax = (rng() - 0.5) * (w - 3), az = hz + (rng() - 0.5) * (d - 3);
    b.box(0.95, 0.62, 0.45, ax, baseY + 0.55, az, M.whiteMetal);
    b.cyl(0.2, 0.2, 0.04, 12, ax, baseY + 0.56, az + 0.24, M.metalDark, { rx: PI / 2 });
    b.box(0.8, 0.06, 0.5, ax, baseY + 0.23, az, M.metalDark);
  }
  // TV aerial
  if (o.aerial) {
    const ax = -w / 2 + 0.8, az = hz - d / 4;
    b.cyl(0.025, 0.025, 2.3, 6, ax, baseY + 1.15, az, M.metalDark);
    b.box(0.04, 0.04, 1.2, ax, baseY + 2.2, az, M.metalDark);
    for (let i = 0; i < 5; i++) b.box(0.75 - i * 0.07, 0.035, 0.035, ax, baseY + 2.2, az - 0.35 + i * 0.18, M.metalDark);
  }
}

export function addACUnit(b, M, o) {
  // o: { x, y, z, face: '+x' | '-x' | '+z' | '-z' }
  const { x, y, z, face } = o;
  const sx = face === '+x' ? 1 : face === '-x' ? -1 : 0;
  const sz = face === '+z' ? 1 : face === '-z' ? -1 : 0;
  const cx = x + sx * 0.22, cz = z + sz * 0.22;
  if (sx) {
    b.box(0.42, 0.62, 0.92, cx, y, cz, M.whiteMetal);
    b.cyl(0.21, 0.21, 0.03, 14, cx + sx * 0.225, y + 0.02, cz, M.metalDark, { rz: PI / 2 });
    b.box(0.36, 0.08, 1.0, cx, y - 0.36, cz, M.metalDark);
    for (let i = 0; i < 3; i++) b.box(0.03, 0.45, 0.025, cx + sx * 0.215, y + 0.02, cz - 0.18 + i * 0.18, M.metal);
    b.tube([[x - sx * 0.1, y + 0.1, z + 0.35], [x + sx * 0.3, y + 0.4, z + 0.45], [x + sx * 0.35, y + 1.2, z + 0.55]], 0.035, M.metal, 6, 5);
  } else {
    b.box(0.92, 0.62, 0.42, cx, y, cz, M.whiteMetal);
    b.cyl(0.21, 0.21, 0.03, 14, cx, y + 0.02, cz + sz * 0.225, M.metalDark, { rx: PI / 2 });
    b.box(1.0, 0.08, 0.36, cx, y - 0.36, cz, M.metalDark);
    for (let i = 0; i < 3; i++) b.box(0.025, 0.45, 0.03, cx - 0.18 + i * 0.18, y + 0.02, cz + sz * 0.215, M.metal);
  }
}

function addMeterAndWires(b, M, o) {
  const { w, x, zf, hz, baseY, d, side = 1 } = o;
  const wx = side * (w / 2 + 0.08), wz = zf - 0.9;
  // meter box + conduit
  b.box(0.14, 0.42, 0.34, wx, 1.55, wz, M.concreteDark);
  b.box(0.05, 0.22, 0.22, wx + side * 0.09, 1.55, wz, M.plasticDark);
  b.cyl(0.035, 0.035, baseY - 1.7, 6, wx + side * 0.03, 1.7 + (baseY - 1.7) / 2, wz + 0.2, M.metalDark);
  // sagging overhead service wire toward the street
  const sx = side * (w / 2 + 0.1);
  b.tube([
    [sx, baseY - 0.15, wz + 0.3],
    [sx + side * 0.6, baseY - 0.4, wz + 1.8],
    [sx + side * 0.7, 3.4, zf + 4.5],
    [sx + side * 0.4, 4.7, zf + 9.5],
  ], 0.022, M.plasticDark, 12, 4);
  b.tube([
    [sx, baseY - 0.2, wz + 0.3],
    [sx + side * 0.7, baseY - 0.55, wz + 1.9],
    [sx + side * 0.8, 3.25, zf + 4.4],
    [sx + side * 0.5, 4.62, zf + 9.5],
  ], 0.022, M.plasticDark, 12, 4);
  // small junction box near the top
  b.box(0.18, 0.26, 0.12, sx - side * 0.05, baseY - 0.2, wz + 0.25, M.concreteDark);
}

function addUtilityDetails(b, M, o) {
  // Drain pipes, wall vents, cable clips
  const { w, d, hz, zf, baseY, side = 1 } = o;
  // side drain pipe at back
  const px = side * (w / 2 + 0.09), pz = hz - d / 2 + 0.7;
  b.cyl(0.055, 0.055, baseY - 0.15, 8, px, (baseY - 0.1) / 2, pz, M.metalDark);
  for (let i = 0; i < 3; i++) b.box(0.2, 0.06, 0.16, px, 0.8 + i * (baseY / 3.3), pz, M.metalDark);
}

// ---------------------------------------------------------------------------
// Main house lot builder
// ---------------------------------------------------------------------------
export function createHouseLot(opts) {
  const {
    parent, colliders, M, lotX, lotZ, rng,
    w = 10.4, d = 8.8, hz = -2.5, floors = 2, floorH = 3.0,
    wallMat, trimMat = M.trimWhite, roofType = 'gableX', roofMat = M.roofTerra,
    doorMat = M.doorRed, shutter = null, shutterDark = M.trimDark,
    balcony = true, abandoned = false, driveway = true, lotW = 14, lotD = 28,
    gateMat = M.gateTeal, doorX = -0.5, narrow = false, flowerBoxes = true,
    boundary = true, wallHgt = 1.5, houseNumber = 24, treeDirt = false,
    roofRise = floors > 1 ? 2.2 : 1.95, accentPatch = false, onRoofTank = null, roofAc = false, aerial = true,
    porch = true, fenceMat = null, entrySteps = true, waterTank = true, yardGrass = true,
  } = opts;
  const wallH = floors * floorH + 0.15;
  const baseY = 0.45;
  const zf = hz + d / 2;
  const zb = hz - d / 2;
  const b = new Builder();
  const group = new THREE.Group();
  group.position.set(lotX, G, lotZ);
  parent.add(group);

  // --- Yard surfaces ---------------------------------------------------------
  if (yardGrass) b.plane(lotW - 0.1, lotD - 0.1, 0, 0.015, 0, M.grass, { uv: false });
  // drive + path
  if (driveway) {
    b.plane(3.65, 10.0, 4.72, 0.03, 9.0, M.concrete, { uv: false });
    // driveway tire strips / expansion joints
    for (let i = 0; i < 5; i++) b.box(3.55, 0.025, 0.05, 4.72, 0.045, 4.6 + i * 2.15, M.concreteDark);
    b.box(3.55, 0.035, 0.16, 4.72, 0.05, 4.1, M.concreteDark);
  }
  const pathCx = doorX;
  b.plane(1.35, lotD - 2.0 - (zf + 2.8), pathCx, 0.032, ((zf + 2.8) + (lotD - 2.0)) / 2, M.paving, { uv: false });
  for (let i = 0; i < 5; i++) {
    const pz = zf + 3.4 + i * 1.75;
    if (pz < lotD - 2.2) b.box(1.36, 0.025, 0.06, pathCx, 0.045, pz, M.concreteDark);
  }
  // stepping pads from gate
  if (!driveway) {
    // tiny front yard lawn strip
  }

  // --- Foundation & walls -----------------------------------------------------
  b.box(w + 0.38, 0.45, d + 0.38, 0, 0.225, hz, M.concrete);
  b.box(w + 0.22, 0.16, d + 0.22, 0, 0.1, hz, M.concreteDark);
  b.box(w, wallH, d, 0, baseY + wallH / 2, hz, wallMat);

  // floor string course
  b.box(w + 0.16, 0.16, d + 0.16, 0, baseY + floorH, hz, trimMat);
  if (floors > 1) {
    b.box(w + 0.12, 0.12, d + 0.12, 0, baseY + floorH - 0.08, hz, trimMat);
  }
  // corner pilasters (subtle architectural rhythm)
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    b.box(0.24, wallH, 0.16, sx * (w / 2 - 0.02), baseY + wallH / 2, hz + sz * (d / 2 - 0.02), trimMat);
  }
  // plinth band (darker base course)
  b.box(w + 0.08, 0.38, d + 0.08, 0, baseY + 0.19, hz, M.concreteDark);

  // --- Porch, steps, columns ---------------------------------------------------
  const porchHalf = narrow ? 1.25 : 1.85;
  const porchDepth = narrow ? 1.25 : 1.55;
  const porchTop = baseY;
  if (porch) {
    b.box(porchHalf * 2, 0.16, porchDepth + 0.08, doorX, porchTop - 0.08, zf + porchDepth / 2, M.concrete);
    b.box(porchHalf * 2 - 0.1, 0.025, porchDepth - 0.1, doorX, porchTop + 0.012, zf + porchDepth / 2, M.paving);
    // steps
    const steps = 3;
    for (let i = 0; i < steps; i++) {
      const sh = porchTop * (steps - i) / (steps + 0.6);
      const sd = 0.34;
      b.box(narrow ? 1.65 : 2.15, sh, sd, doorX, sh / 2, zf + porchDepth + sd / 2 + i * sd, M.concrete);
      b.box(narrow ? 1.6 : 2.1, 0.03, sd, doorX, sh + 0.015, zf + porchDepth + sd / 2 + i * sd, M.concreteLight);
    }
    if (entrySteps) {
      // low cheek walls by the steps
      for (const s of [-1, 1]) {
        b.box(0.16, 0.5, 1.25, doorX + s * (porchHalf - 0.1), 0.25, zf + porchDepth + 0.35, M.concreteDark);
        b.box(0.24, 0.09, 1.33, doorX + s * (porchHalf - 0.1), 0.54, zf + porchDepth + 0.35, M.concreteLight);
      }
    }
    // columns
    const colH = 3.45 - porchTop - 0.08;
    for (const s of [-1, 1]) {
      const cx = doorX + s * (porchHalf - 0.22), cz = zf + porchDepth - 0.18;
      b.box(0.3, 0.18, 0.3, cx, porchTop + 0.09, cz, trimMat);
      b.box(0.22, colH, 0.22, cx, porchTop + colH / 2 + 0.1, cz, trimMat);
      b.box(0.3, 0.14, 0.3, cx, porchTop + colH + 0.1, cz, trimMat);
    }
    // beam / fascia above columns
    b.box(porchHalf * 2 + 0.18, 0.26, 0.24, doorX, 3.45, zf + porchDepth - 0.15, trimMat);

    if (floors > 1 && balcony) {
      // balcony slab
      b.box(porchHalf * 2 + 0.12, 0.18, porchDepth + 0.08, doorX, 3.56, zf + porchDepth / 2, M.concrete);
      b.box(porchHalf * 2 + 0.05, 0.04, porchDepth, doorX, 3.66, zf + porchDepth / 2, M.concreteLight);
      // railing: front + sides
      const railMat = gateMat;
      const railTop = 3.67 + 0.96;
      const xL = doorX - porchHalf + 0.03, xR = doorX + porchHalf - 0.03;
      const zF = zf + porchDepth - 0.05, zB = zf + 0.06;
      for (const [ax, ay, az, bx2, bz] of [
        [xL, railTop, zF, xR, zF], [xL, railTop, zB, xL, zF], [xR, railTop, zB, xR, zF],
      ]) {
        const len = Math.hypot(bx2 - ax, bz - az);
        const ry = Math.atan2(bx2 - ax, bz - az);
        b.box(0.065, 0.065, len, (ax + bx2) / 2, ay, (az + bz) / 2, railMat, { ry });
        b.box(0.05, 0.05, len, (ax + bx2) / 2, 3.75, (az + bz) / 2, railMat, { ry });
        const count = Math.floor(len / 0.18);
        for (let i = 1; i < count; i++) {
          const t = i / count;
          b.box(0.028, 0.92, 0.028, ax + (bx2 - ax) * t, 3.67 + 0.46, az + (bz - az) * t, railMat);
        }
      }
      // corner posts with ball finials
      for (const cx of [xL, xR]) {
        b.box(0.11, 1.12, 0.11, cx, 3.67 + 0.56, zF, railMat);
        b.sphere(0.075, cx, 4.82, zF, railMat, { ws: 8, hs: 6 });
      }
      // small canopy over balcony (eaves)
      if (roofType !== 'flat') {
        const cang = 0.24;
        const canLen = porchDepth + 0.55;
        b.box(porchHalf * 2 + 0.5, 0.15, canLen, doorX, 6.6, zf + porchDepth / 2 + 0.08, roofMat, { rx: cang });
        b.box(porchHalf * 2 + 0.56, 0.14, 0.14, doorX, 6.42, zf + porchDepth + 0.4, trimMat);
        // upper porch posts
        for (const s of [-1, 1]) {
          const cx = doorX + s * (porchHalf - 0.22), cz = zf + porchDepth - 0.18;
          b.box(0.18, 2.75, 0.18, cx, 3.67 + 1.375, cz, trimMat);
          b.box(0.27, 0.12, 0.27, cx, 3.67 + 0.06, cz, trimMat);
          b.box(0.27, 0.12, 0.27, cx, 6.33, cz, trimMat);
        }
        // hip-ish side cheeks
        for (const s of [-1, 1]) {
          const cx = doorX + s * (porchHalf + 0.16);
          b.box(0.16, 0.24, canLen, cx, 6.62, zf + porchDepth / 2 + 0.08, trimMat, { rx: cang });
        }
      } else if (roofType === 'flat') {
        // modern flat canopy with recessed downlights
        b.box(porchHalf * 2 + 0.45, 0.16, porchDepth + 0.4, doorX, 6.62, zf + porchDepth / 2 + 0.05, M.concreteLight);
        b.box(porchHalf * 2 + 0.45, 0.05, 0.07, doorX, 6.53, zf + porchDepth + 0.24, M.trimDark);
        for (const s of [-1, 0, 1]) b.cyl(0.075, 0.075, 0.025, 10, doorX + s * 0.95, 6.525, zf + 0.75, M.bulbWarm);
        for (const s of [-1, 1]) {
          const cx = doorX + s * (porchHalf - 0.22), cz = zf + porchDepth - 0.18;
          b.box(0.14, 2.8, 0.14, cx, 3.67 + 1.4, cz, M.trimDark);
        }
      }
    } else {
      // one-storey porch canopy
      const cang = 0.2;
      const canLen = porchDepth + 0.42;
      if (roofType === 'flat') {
        b.box(porchHalf * 2 + 0.5, 0.17, canLen, doorX, 3.56, zf + porchDepth / 2 + 0.02, M.concreteLight);
        b.box(porchHalf * 2 + 0.5, 0.06, 0.08, doorX, 3.46, zf + porchDepth + 0.21, M.trimDark);
        for (const s of [-1, 0, 1]) b.cyl(0.075, 0.075, 0.025, 10, doorX + s * 0.95, 3.465, zf + 0.75, M.bulbWarm);
      } else {
        b.box(porchHalf * 2 + 0.55, 0.15, canLen, doorX, 3.57, zf + porchDepth / 2 + 0.06, roofMat, { rx: cang });
        b.box(porchHalf * 2 + 0.6, 0.15, 0.14, doorX, 3.4, zf + porchDepth + 0.22, trimMat);
        for (const s of [-1, 1]) {
          const cx = doorX + s * (porchHalf + 0.22);
          b.box(0.14, 0.22, canLen, cx, 3.59, zf + porchDepth / 2 + 0.06, trimMat, { rx: cang });
        }
      }
    }
  }

  // --- Front door + number -----------------------------------------------------
  addFrontDoor(group, b, M, { x: doorX, yBase: porchTop + (porch ? 0.03 : 0.02), z: zf, door: doorMat, trim: trimMat, number: houseNumber });

  // --- Windows -----------------------------------------------------------------
  const gGl = rng() < 0.45 ? M.glassWarm : M.glassDark;
  const rearGl = rng() < 0.3 ? M.glassCool : M.glassDark;
  const frontY1 = baseY + 1.62;
  const sideWinW = Math.min(1.5, d * 0.2);
  // ground floor front windows either side of door (avoid when narrow)
  const frontSlots = narrow ? [w / 2 - 1.65] : [-w / 2 + 1.55, w / 2 - 1.65];
  if (floors > 1 && !narrow) frontSlots.push(-w / 2 + 1.55, w / 2 - 1.65);
  frontSlots.forEach((wx, i) => {
    if (Math.abs(wx - doorX) < 1.35) return;
    addWindow(b, M, { x: wx, y: frontY1, z: zf, w: 1.32, h: 1.48, face: '+z', glass: gGl, trim: shutter ? trimMat : trimMat, shutter, shutterDark, boards: abandoned && (i % 2 === 0 || rng() < 0.5), flowerBox: !abandoned && flowerBoxes && i === 0 });
  });
  // upper floor front
  if (floors > 1) {
    const uy = baseY + floorH + 1.2;
    if (balcony && porch) {
      // balcony door (glazed) at doorX
      addWindow(b, M, { x: doorX, y: uy + 0.12, z: zf, w: narrow ? 1.0 : 1.15, h: 2.02, face: '+z', glass: M.glassWarm, trim: trimMat });
    } else {
      addWindow(b, M, { x: doorX, y: uy, z: zf, w: 1.3, h: 1.45, face: '+z', glass: gGl, trim: trimMat, shutter, shutterDark, flowerBox: flowerBoxes && !abandoned });
    }
    const upperSlots = narrow ? [w / 2 - 1.65] : [-w / 2 + 1.55, w / 2 - 1.65];
    upperSlots.forEach((wx) => addWindow(b, M, { x: wx, y: uy, z: zf, w: 1.3, h: 1.45, face: '+z', glass: rng() < 0.35 ? M.glassWarm : gGl, trim: trimMat, shutter, shutterDark, boards: abandoned && rng() < 0.4, flowerBox: !abandoned && flowerBoxes }));
  }
  // side windows
  for (const sx of [-1, 1]) {
    const xFace = sx * (w / 2);
    addWindow(b, M, { x: xFace, y: frontY1, z: hz + d * 0.16, w: sideWinW, h: 1.35, face: sx > 0 ? '+x' : '-x', glass: rng() < 0.3 ? M.glassWarm : M.glassDark, trim: trimMat, shutter, shutterDark, boards: abandoned && rng() < 0.35 });
    addWindow(b, M, { x: xFace, y: frontY1, z: hz - d * 0.2, w: sideWinW, h: 1.35, face: sx > 0 ? '+x' : '-x', glass: M.glassDark, trim: trimMat, shutter, shutterDark });
    if (floors > 1) {
      addWindow(b, M, { x: xFace, y: baseY + floorH + 1.25, z: hz + d * 0.16, w: sideWinW, h: 1.35, face: sx > 0 ? '+x' : '-x', glass: rng() < 0.4 ? M.glassWarm : M.glassDark, trim: trimMat, shutter, shutterDark });
      addWindow(b, M, { x: xFace, y: baseY + floorH + 1.25, z: hz - d * 0.2, w: sideWinW, h: 1.35, face: sx > 0 ? '+x' : '-x', glass: M.glassDark, trim: trimMat, shutter, shutterDark });
    }
  }
  // back windows + back door
  addWindow(b, M, { x: -w * 0.22, y: frontY1, z: zb, w: 1.3, h: 1.35, face: '-z', glass: rearGl, trim: trimMat, shutter, shutterDark });
  addWindow(b, M, { x: w * 0.26, y: frontY1 + 0.1, z: zb, w: 0.95, h: 1.95, face: '-z', glass: M.glassDark, trim: trimMat });
  if (floors > 1) {
    addWindow(b, M, { x: -w * 0.22, y: baseY + floorH + 1.25, z: zb, w: 1.3, h: 1.35, face: '-z', glass: gGl, trim: trimMat, shutter, shutterDark });
    addWindow(b, M, { x: w * 0.24, y: baseY + floorH + 1.25, z: zb, w: 1.3, h: 1.35, face: '-z', glass: rearGl, trim: trimMat, shutter, shutterDark });
  }

  // --- Roof --------------------------------------------------------------------
  const roofBase = baseY + wallH;
  if (roofType === 'gableX') {
    addGableRoofX(b, M, { w, d, hz, baseY: roofBase, rise: roofRise, mat: roofMat, wallMat, fasciaMat: trimMat });
  } else if (roofType === 'gableZ') {
    addGableRoofZ(b, M, { w, d, hz, baseY: roofBase, rise: roofRise, mat: roofMat, wallMat, fasciaMat: trimMat });
  } else if (roofType === 'hip') {
    addHipRoof(b, M, { w, d, hz, baseY: roofBase, rise: roofRise, mat: roofMat, fasciaMat: trimMat });
  } else {
    addFlatRoof(b, M, { w, d, hz, baseY: roofBase, wm: wallMat, parapetMat: M.concreteLight });
  }

  // --- Rooftop / utility details ------------------------------------------------
  addRooftopStuff(b, M, {
    w, d, hz, baseY: roofBase, rng, watTank: waterTank && roofType !== 'flat',
    tankSide: -1, onRoof: roofType === 'flat' && onRoofTank !== false, roofAc: roofAc || roofType === 'flat', aerial: aerial && roofType !== 'flat',
  });
  if (roofType === 'flat' && waterTank) {
    // roof tank for flat roofs
    const tx = -w / 2 + 1.6, tz = hz - d / 2 + 1.6, ty = roofBase + 0.25;
    for (const sx of [-0.36, 0.36]) for (const sz of [-0.36, 0.36]) b.box(0.09, 0.4, 0.09, tx + sx, ty + 0.2, hz + tz + sz, M.metalDark);
    b.box(1.02, 0.08, 1.02, tx, ty + 0.42, hz + tz, M.metalDark);
    b.cyl(0.5, 0.5, 1.1, 16, tx, ty + 0.98, hz + tz, M.plasticDark);
    b.cyl(0.53, 0.53, 0.08, 16, tx, ty + 1.55, hz + tz, M.metalDark);
  }
  addACUnit(b, M, { x: w / 2, y: baseY + (floors > 1 ? floorH + 0.75 : 2.25), z: hz - 0.5, face: '+x' });
  addACUnit(b, M, { x: -w / 2, y: baseY + 0.75, z: hz - d * 0.36, face: '-x' });
  addMeterAndWires(b, M, { w, x: 0, zf, hz, baseY, d, side: rng() < 0.5 ? 1 : -1 });
  addUtilityDetails(b, M, { w, d, hz, zf, baseY, side: rng() < 0.5 ? 1 : -1 });

  // exposed plaster patches / aging (non-abandoned houses also show wear)
  if (accentPatch || abandoned) {
    const px = rng() < 0.5 ? -w * 0.32 : w * 0.3;
    b.box(1.5, 0.85, 0.035, px, 1.15, zf + 0.02, M.brickFaded);
    b.box(1.1, 0.45, 0.035, px + 0.8, 3.35, zf + 0.02, M.brick);
    b.box(0.5, 0.3, 0.04, -w / 2 - 0.02, 2.2, hz + 1.3, M.brick, { ry: PI / 2 });
  }
  if (abandoned) {
    // blue tarp draped over part of the roof, hanging slightly over the eave
    if (roofType === 'gableX') {
      b.box(2.7, 0.045, 3.1, w * 0.2, roofBase + roofRise * 0.58 + 0.45, hz + d * 0.15, M.blueMetal, { rx: 0.44 });
      b.box(0.05, 0.7, 3.1, w * 0.2 + 1.33, roofBase + 0.42, hz + d * 0.15, M.blueMetal, { rx: 0.44 });
    }
    // weeds by the foundation
    for (let i = 0; i < 14; i++) {
      const wx = (rng() - 0.5) * (w + 0.6);
      const wz = rng() < 0.5 ? zf + 0.15 + rng() * 0.5 : zb - 0.15 - rng() * 0.4;
      const hh = 0.25 + rng() * 0.5;
      b.sphere(0.28 + rng() * 0.15, wx, hh * 0.5 + 0.05, wz, rng() < 0.5 ? M.leafDry : M.bush, { ws: 6, hs: 4, scale: [0.8, hh * 1.7, 0.8], ry: rng() * 3 });
    }
    // a couple of dirt decals
    b.box(1.4, 0.02, 0.5, 3.0, 0.03, 6.6, M.soil);
    b.box(0.8, 0.02, 0.9, -3.6, 0.03, 11.2, M.soil);
    // broken fence picket / fallen plank
    b.box(0.16, 0.05, 1.5, -1.6, 0.08, 10.2, M.boardWood, { ry: 0.55 });
  }

  // --- Boundary wall, gates, pillars, mailbox ----------------------------------
  const bx = lotW / 2 - 0.11, frontZ = lotD / 2 - 0.12, backZ = -lotD / 2 + 0.11;
  const wallMatB = fenceMat || (opts.boundaryMat || M.concrete);
  const wallCap = opts.wallCap || M.concreteLight;
  if (boundary) {
    const wallT = 0.22, wallHh = wallHgt;
    const addWall = (x1, x2, z1, z2) => {
      const cx = (x1 + x2) / 2, cz = (z1 + z2) / 2;
      const ww = Math.max(0.22, Math.abs(x2 - x1)), dd = Math.max(0.22, Math.abs(z2 - z1));
      b.box(ww, wallHh, dd, cx, wallHh / 2, cz, wallMatB);
      b.box(ww + 0.1, 0.09, dd + 0.1, cx, wallHh + 0.04, cz, wallCap);
      addCollider(colliders, lotX, lotZ, cx - ww / 2, cx + ww / 2, cz - dd / 2, cz + dd / 2, 0, wallHh + 0.1, 'wall');
    };
    const addPillar = (px, pz, extra = 0.45) => {
      const ph = wallHh + extra;
      b.box(0.42, ph, 0.42, px, ph / 2, pz, wallMatB);
      b.box(0.52, 0.11, 0.52, px, ph + 0.05, pz, wallCap);
      b.box(0.34, 0.09, 0.34, px, ph + 0.15, pz, wallCap);
      b.sphere(0.11, px, ph + 0.3, pz, M.concreteLight, { ws: 8, hs: 6 });
      addCollider(colliders, lotX, lotZ, px - 0.24, px + 0.24, pz - 0.24, pz + 0.24, 0, ph + 0.3, 'pillar');
    };
    // side + back walls
    addWall(-bx, -bx, backZ, frontZ);
    addWall(bx, bx, backZ, frontZ);
    addWall(-bx, bx, backZ, backZ);
    // front wall openings
    const walkL = pathCx - 0.62, walkR = pathCx + 0.62;
    const driveL = 2.72, driveR = 6.72;
    addWall(-bx - 0.1, walkL, frontZ, frontZ);
    if (driveway) {
      addWall(walkR, driveL, frontZ, frontZ);
      addWall(driveR, bx + 0.1, frontZ, frontZ);
    } else {
      addWall(walkR, bx + 0.1, frontZ, frontZ);
    }
    addPillar(walkL, frontZ, 0.52);
    addPillar(walkR, frontZ, 0.52);
    if (driveway) { addPillar(driveL, frontZ, 0.4); addPillar(driveR, frontZ, 0.4); }
    addPillar(-bx, frontZ, 0.2);
    addPillar(bx, frontZ, 0.2);
    addPillar(-bx, backZ, 0.1);
    addPillar(bx, backZ, 0.1);

    // open driveway gate leaves swung into the yard
    if (driveway) {
      for (const [gx, tilt] of [[driveL + 0.08, 1], [driveR - 0.08, -1]]) {
        const z0 = frontZ - 0.12, len = 1.78;
        const zc = z0 - len / 2;
        // frame rails
        b.box(0.055, 0.07, len, gx, 0.36, zc, gateMat);
        b.box(0.055, 0.07, len, gx, 1.35, zc, gateMat);
        b.box(0.055, 1.06, 0.07, gx, 0.86, z0 - 0.04, gateMat);
        b.box(0.055, 1.06, 0.07, gx, 0.86, z0 - len + 0.04, gateMat);
        for (let i = 1; i < 11; i++) b.box(0.032, 1.02, 0.032, gx, 0.86, z0 - (i / 11) * len, gateMat);
        // scroll diagonal
        b.box(0.035, 0.045, len * 0.86, gx, 0.85, zc, gateMat, { rx: 0.42 * tilt });
        // gate collider (side strips inside the opening)
        addCollider(colliders, lotX, lotZ, gx - 0.09, gx + 0.09, z0 - len, z0, 0, 1.5, 'gate');
      }
    }
    // capped lanterns on walkway pillars
    for (const px of [walkL, walkR]) {
      b.box(0.2, 0.05, 0.2, px, wallHh + 0.72, frontZ, M.metalDark);
      b.box(0.17, 0.27, 0.17, px, wallHh + 0.88, frontZ, M.bulbWarm);
      b.box(0.24, 0.05, 0.24, px, wallHh + 1.04, frontZ, M.metalDark);
    }
    // mailbox on post beside walkway gate
    const mbx = walkR + 0.48, mbz = frontZ - 0.45;
    b.box(0.09, 1.15, 0.09, mbx, 0.575, mbz, M.woodDark);
    b.box(0.34, 0.25, 0.46, mbx, 1.25, mbz, abandoned ? M.rust : M.blueMetal);
    b.cyl(0.175, 0.175, 0.46, 10, mbx, 1.38, mbz, abandoned ? M.rust : M.blueMetal, { rx: PI / 2 });
    b.box(0.03, 0.22, 0.1, mbx + 0.2, 1.42, mbz - 0.12, abandoned ? M.rust : M.metal, { rz: 0.4 });
    b.box(0.36, 0.02, 0.28, mbx, 1.245, mbz + 0.33, M.paper, { rx: 0.2 });
    // boundary utility box
    b.box(0.36, 0.52, 0.2, -bx + 0.12, 0.9, 6.5, M.concreteDark);
  } else if (driveway) {
    // no boundary wall: just gate posts + mailbox on a post
    const px = 2.66, pz = lotD / 2 - 0.3;
    b.box(0.34, 2.1, 0.34, px, 1.05, pz, M.brick);
    b.box(0.46, 0.12, 0.46, px, 2.15, pz, M.concreteLight);
    b.sphere(0.1, px, 2.32, pz, M.concreteLight, { ws: 8, hs: 6 });
  }

  // brick planter / low hedge at front window for lived-in warmth
  if (!abandoned && !narrow) {
    const fx = -w / 2 + 1.55;
    b.box(1.7, 0.38, 0.5, fx, 0.19, zf + 0.5, M.brick);
    b.box(1.6, 0.08, 0.4, fx, 0.4, zf + 0.5, M.soil);
    for (let i = 0; i < 5; i++) b.sphere(0.22, fx - 0.6 + i * 0.3, 0.58, zf + 0.5, i % 2 ? M.bush : M.leaf2, { ws: 7, hs: 5, scale: [1, 0.9, 1] });
    for (let i = 0; i < 6; i++) b.sphere(0.055, fx - 0.65 + i * 0.26, 0.72 + (i % 3) * 0.04, zf + 0.47, [M.flowerRed, M.flowerYellow, M.flowerPink][i % 3], { ws: 6, hs: 4 });
  }

  // street-facing house number on gate pillar
  if (boundary) {
    const key = { bg: 'rgba(247,242,232,0.95)', fg: '#21252b', border: 'rgba(40,40,40,0.3)', width: 256, height: 128, size: 80, radius: 16, borderWidth: 4 };
    const plaque = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.25), signMaterial(String(houseNumber), key));
    plaque.position.set(pathCx - 1.02, wallHgt + 0.12, frontZ + 0.125);
    group.add(plaque);
  }

  // assemble merged static meshes
  b.build(group, { castShadow: true, receiveShadow: true });

  // --- Colliders ----------------------------------------------------------------
  const houseMaxY = roofBase + (roofType === 'gableX' || roofType === 'gableZ' || roofType === 'hip' ? roofRise + 0.4 : 0.9);
  addCollider(colliders, lotX, lotZ, -w / 2 - 0.12, w / 2 + 0.12, hz - d / 2 - 0.12, hz + d / 2 + 0.12, 0, houseMaxY, 'house');
  if (porch) {
    // porch/steps are intentionally walkable (no collider) so the door marker can be approached
  }
  if (waterTank && roofType !== 'flat') {
    const tx = -(w / 2 - 1.15), tz = hz - d / 2 - 0.9;
    addCollider(colliders, lotX, lotZ, tx - 0.6, tx + 0.6, tz - 0.6, tz + 0.6, 0, 2.8, 'tank');
  }

  return { group, frontZ: zf, zf, zb, w, d, hz, doorX, pathCx, lotX, lotZ };
}

// ---------------------------------------------------------------------------
// Residential blocks
// ---------------------------------------------------------------------------
export function buildHeroHomesBlock(ctx) {
  const { block, parent, colliders, M, rng } = ctx;
  const cx = block.cx, cz = block.cz;
  // Block ground is already covered with sidewalk; lay a lawn patch for the two lots.
  const lawn = new Builder();
  lawn.plane(28, 28, cx, 0.004, cz, M.grass, { uv: false, rx: -PI / 2 });
  // tiny front garden strips remain inside the lots
  lawn.build(parent, { castShadow: false, receiveShadow: true });

  // --- The Khan family home (left lot): once proud, now weathered ------------
  const khan = createHouseLot({
    parent, colliders, M, rng, lotX: cx - 7, lotZ: cz,
    w: 10.5, d: 8.8, hz: -2.5, floors: 2, wallMat: M.plasterAbandoned,
    trimMat: M.trimCream, roofType: 'gableX', roofMat: M.roofSlate, doorMat: M.doorBlue,
    shutter: null, balcony: true, abandoned: true, driveway: true, gateMat: M.gateTeal,
    doorX: -0.55, houseNumber: 24, roofRise: 2.15, accentPatch: true, flowerBoxes: false,
    boundaryMat: M.plasterGrey, wallCap: M.concrete, aerial: true, roofAc: false,
  });
  ctx.houseRefs = ctx.houseRefs || {};
  ctx.houseRefs[block.name || 'hero'] = khan;

  // --- The neighbor's house (right lot): warm single-storey home -------------
  const neighbor = createHouseLot({
    parent, colliders, M, rng, lotX: cx + 7, lotZ: cz,
    w: 9.8, d: 8.4, hz: -2.7, floors: 1, wallMat: M.plasterYellow,
    trimMat: M.trimWhite, roofType: 'gableX', roofMat: M.roofTerra, doorMat: M.doorGreen,
    shutter: M.doorGreen, shutterDark: M.trimDark, balcony: false, abandoned: false,
    driveway: true, gateMat: M.gateBlack, doorX: -0.45, houseNumber: 26,
    roofRise: 2.0, accentPatch: false, flowerBoxes: true, boundaryMat: M.plasterBlueGrey,
    wallCap: M.concreteLight, aerial: true, roofAc: false, porch: true,
  });
  // a parked bicycle silhouette under the neighbor's porch (cheap but charming)
  void neighbor;
}

export function buildHeroHomes2Block(ctx) {
  const { block, parent, colliders, M, rng } = ctx;
  const cx = block.cx, cz = block.cz;
  const lawn = new Builder();
  lawn.plane(28, 28, cx, 0.004, cz, M.grass, { uv: false, rx: -PI / 2 });
  lawn.build(parent, { castShadow: false, receiveShadow: true });

  // Left lot: Daniel's modern two-storey home (flat roof)
  const modern = createHouseLot({
    parent, colliders, M, rng, lotX: cx - 7, lotZ: cz,
    w: 10.2, d: 8.6, hz: -2.4, floors: 2, wallMat: M.plasterWhite,
    trimMat: M.trimDark, roofType: 'flat', roofMat: M.roofFlat, doorMat: M.woodDark,
    shutter: null, balcony: true, abandoned: false, driveway: true, gateMat: M.gateBlack,
    doorX: -0.45, houseNumber: 31, accentPatch: false, flowerBoxes: false,
    boundaryMat: M.plasterGrey, wallCap: M.concrete, aerial: false, roofAc: true, waterTank: true,
    onRoofTank: true,
  });
  // modern horizontal accent panels on the facade
  // (added as a compact overlay group)
  const accentB = new Builder();
  for (let i = 0; i < 4; i++) accentB.box(1.0, 0.14, 0.08, -4.1 + i * 0.2, 3.15, -2.4 + 4.3 + 0.08, M.wood, { rz: 0.0 });
  accentB.box(3.8, 0.22, 0.08, 3.2, 3.52, -2.4 + 4.3 + 0.08, M.concreteDark);
  accentB.build(modern.group, { castShadow: false, receiveShadow: false });

  // Right lot: old colonial / historical house with hip roof and full-width veranda
  const colonial = createHouseLot({
    parent, colliders, M, rng, lotX: cx + 7, lotZ: cz,
    w: 10.0, d: 8.6, hz: -2.7, floors: 1, wallMat: M.plasterBlue,
    trimMat: M.trimWhite, roofType: 'hip', roofMat: M.roofSlate, doorMat: M.woodDark,
    shutter: M.trimWhite, shutterDark: M.plasterBlueGrey, balcony: false, abandoned: false,
    driveway: false, gateMat: M.gateBlack, doorX: -0.2, houseNumber: 33,
    roofRise: 2.5, accentPatch: false, flowerBoxes: true, boundaryMat: M.brick,
    wallCap: M.concreteLight, aerial: true, roofAc: false,
  });
  // white picket-style low fence over the boundary wall for the historic home
  const fenceB = new Builder();
  const czLot = cz;
  const zf = 14 - 0.12;
  for (let i = 0; i < 26; i++) {
    const x = cx + 7 - 4.4 + i * 0.34;
    if (Math.abs(x - (cx + 7 + (-0.2))) < 0.8) continue;
    fenceB.box(0.08, 0.62, 0.05, x, 1.68, czLot + zf + 0.16, M.trimWhite);
    fenceB.box(0.11, 0.08, 0.09, x, 1.95, czLot + zf + 0.16, M.trimWhite);
  }
  fenceB.box(9.2, 0.07, 0.06, cx + 7, 1.52, czLot + zf + 0.16, M.trimWhite);
  fenceB.box(9.2, 0.07, 0.06, cx + 7, 1.84, czLot + zf + 0.16, M.trimWhite);
  fenceB.build(parent, { castShadow: false, receiveShadow: true });
}

export function buildRowhousesBlock(ctx) {
  const { block, parent, colliders, M } = ctx;
  const cx = block.cx, cz = block.cz;
  const style = block.style;
  const rng = ctx.rng;
  const b0 = new Builder();
  b0.plane(28, 28, cx, 0.004, cz, style === 'poor' ? M.grassDry : M.grass, { uv: false });
  b0.build(parent, { castShadow: false, receiveShadow: true });
  const names = { middle: 'Maple Row', poor: 'Ironside Lane' };
  const lotW = 28 / 3;
  const configs = style === 'poor' ? [
    { wallMat: M.plasterPink, roofType: 'gableX', roofMat: M.roofTin, floors: 1, trim: M.trimCream, door: M.doorBlue, abandoned: false, shutter: M.doorBlue, num: 4, patch: true, rise: 1.6, boundaryMat: M.brickFaded },
    { wallMat: M.plasterMint, roofType: 'flat', roofMat: M.roofFlat, floors: 2, trim: M.trimCream, door: M.doorRed, abandoned: false, shutter: null, num: 6, patch: true, rise: 1.4, boundaryMat: M.brickFaded },
    { wallMat: M.brickFaded, roofType: 'gableX', roofMat: M.roofTin, floors: 1, trim: M.trimCream, door: M.doorBrown, abandoned: true, shutter: null, num: 8, patch: true, rise: 1.55, boundaryMat: M.brickFaded },
  ] : [
    { wallMat: M.plasterCream, roofType: 'gableX', roofMat: M.roofTerra, floors: 2, trim: M.trimWhite, door: M.doorRed, abandoned: false, shutter: M.doorRed, num: 11, rise: 1.8, boundaryMat: M.plasterCream },
    { wallMat: M.plasterBlueGrey, roofType: 'gableZ', roofMat: M.roofSlate, floors: 1, trim: M.trimWhite, door: M.doorBlue, abandoned: false, shutter: M.doorBlue, num: 13, rise: 1.7, boundaryMat: M.brickFaded },
    { wallMat: M.plasterPink, roofType: 'gableX', roofMat: M.roofTerra, floors: 2, trim: M.trimCream, door: M.doorGreen, abandoned: false, shutter: M.doorGreen, num: 15, rise: 1.8, boundaryMat: M.plasterGrey },
  ];
  configs.forEach((c, i) => {
    const lotX = cx - 28 / 2 + lotW * (i + 0.5);
    createHouseLot({
      parent, colliders, M, rng, lotX, lotZ: cz, lotW: lotW - 0.12, lotD: 28,
      w: style === 'poor' ? 8.2 : 8.4, d: 7.2, hz: -3.3, floors: c.floors,
      wallMat: c.wallMat, trimMat: c.trim, roofType: c.roofType, roofMat: c.roofMat,
      doorMat: c.door, shutter: c.shutter, shutterDark: M.trimDark, balcony: c.floors > 1,
      abandoned: c.abandoned, driveway: false, doorX: -1.05, houseNumber: c.num,
      roofRise: c.rise, accentPatch: c.patch || false, flowerBoxes: !c.abandoned,
      boundaryMat: c.boundaryMat, wallCap: M.concreteLight, narrow: true,
      gateMat: M.gateRust, aerial: i % 2 === 0, waterTank: true,
    });
  });
  // shared overhead cables and a community tap / water pump add street character
  const extras = new Builder();
  const topY = 6.6;
  extras.tube([[cx - 14, topY - 0.8, cz + 6.0], [cx - 7, topY - 1.25, cz + 6.5], [cx, topY - 0.9, cz + 6.0]], 0.025, M.plasticDark, 10, 4);
  extras.tube([[cx, topY - 0.9, cz + 6.0], [cx + 7, topY - 1.3, cz + 6.4], [cx + 14, topY - 0.8, cz + 5.8]], 0.025, M.plasticDark, 10, 4);
  extras.tube([[cx - 14, topY - 1.0, cz + 5.8], [cx - 6, topY - 1.5, cz + 6.2], [cx - 1, topY - 1.15, cz + 5.8]], 0.02, M.plasticDark, 10, 4);
  if (style === 'poor') {
    // shared hand pump at the corner
    const px = cx - 11.3, pz = cz + 12.2;
    extras.cyl(0.12, 0.16, 0.85, 10, px, 0.43, pz, M.rust);
    extras.cyl(0.05, 0.05, 0.55, 8, px + 0.14, 0.95, pz, M.rust, { rz: -0.7 });
    extras.box(0.5, 0.12, 0.5, px, 0.06, pz, M.concreteDark);
  }
  extras.build(parent, { castShadow: true, receiveShadow: true });
}
