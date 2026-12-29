// Khan Motors — the Khan family's open-front workshop on block (-44, 0).
// The two service bays are physically enterable from the forecourt, so the
// garage is a seamless part of the city rather than a separate loading screen.
import * as THREE from 'three';
import { Builder } from './builder.js';
import { makeSign } from './signs.js';

const G = 0.16;
const PI = Math.PI;

export function buildGarage(ctx) {
  const { block, parent, colliders, M } = ctx;
  const cx = block.cx, cz = block.cz;
  const group = new THREE.Group();
  group.position.set(cx, G, cz);
  parent.add(group);
  const b = new Builder();

  const col = (x1, x2, z1, z2, minY, maxY, tag = 'garage') => {
    colliders.push({
      minX: cx + Math.min(x1, x2), maxX: cx + Math.max(x1, x2),
      minZ: cz + Math.min(z1, z2), maxZ: cz + Math.max(z1, z2),
      minY: G + minY, maxY: G + maxY, tag,
    });
  };
  const lamp = (x, z, r = 5.2, y = 0.07, color = 0xffc27a) => {
    if (ctx.lampPools) ctx.lampPools.push({ x: cx + x, z: cz + z, y: G + y, r, color, intensity: 0.85 });
  };

  // -------------------------------------------------------------------------
  // Lot base + forecourt apron
  // -------------------------------------------------------------------------
  b.plane(28, 28, 0, 0.012, 0, M.pavingDark, { uv: false });
  b.plane(22.6, 8.3, 0, 0.03, 9.75, M.concrete, { uv: false });
  // expansion joints
  for (let i = 0; i <= 8; i++) {
    b.box(0.045, 0.012, 8.2, -11.2 + i * 2.8, 0.038, 9.75, M.concreteDark);
  }
  b.box(22.6, 0.012, 0.045, 0, 0.038, 9.75, M.concreteDark);
  // service-bay parking lines
  for (const lx of [-10.4, -0.55, 0.55, 10.4]) {
    b.box(0.13, 0.014, 6.0, lx, 0.04, 8.9, M.paintYellow);
  }
  b.box(20.8, 0.014, 0.13, 0, 0.04, 5.95, M.paintYellow);
  // oil + coolant stains
  for (const [sx, sz, sw, sd, ry] of [[-5.2, 7.6, 1.8, 1.0, 0.4], [5.8, 8.4, 1.3, 0.8, -0.5], [-8.6, 11.2, 0.9, 0.6, 1.1], [4.1, 6.9, 0.7, 0.5, 0.2]]) {
    b.cyl(sw * 0.5, sw * 0.5, 0.006, 10, sx, 0.036, sz, M.roadPatch, { ry });
  }
  // floor drain grate
  b.box(0.6, 0.02, 0.6, 5.4, 0.035, 7.0, M.metalDark);

  // -------------------------------------------------------------------------
  // Shell
  // -------------------------------------------------------------------------
  const H = 5.45, W = 22.4, zF = 5.6, zB = -12.2, zRidge = -3.3, yRidge = 6.45, yEave = 5.35;
  // floors
  b.box(21.7, 0.06, 17.4, 0, 0.03, -3.3, M.concreteLight);
  for (const bayX of [-5.4, 5.4]) {
    b.box(8.8, 0.012, 16.2, bayX, 0.066, -3.6, M.pavingDark);
    for (const lx of [-4.4, 4.4]) b.box(0.12, 0.014, 16.2, bayX + lx, 0.072, -3.6, M.paintYellow);
    // bay number stencil
    b.box(1.3, 0.014, 0.18, bayX, 0.074, 4.6, M.paintWhite);
  }
  // interior walkway strip between bays
  b.box(1.5, 0.012, 16.6, 0, 0.066, -3.4, M.concrete);

  // walls
  b.box(0.4, H, 17.8, -W / 2 + 0.2, H / 2, -3.3, M.garageBrick);
  b.box(0.4, H, 17.8, W / 2 - 0.2, H / 2, -3.3, M.garageBrick);
  b.box(W, H, 0.4, 0, H / 2, zB + 0.2, M.garageBrick);
  // front header above the bay openings
  b.box(W, 1.97, 0.42, 0, 4.435, zF - 0.21, M.garageBrick);
  b.box(W + 0.5, 0.2, 0.7, 0, 5.48, zF - 0.1, M.concrete);
  b.box(W + 0.3, 0.2, 0.34, 0, 3.47, zF - 0.12, M.concreteDark);
  // brick pilasters on the facade
  for (const px of [-11.05, -0.0, 11.05]) {
    if (px === 0) continue;
    b.box(0.55, 3.45, 0.18, px, 1.725, zF + 0.08, M.garageBrick);
    b.box(0.7, 0.24, 0.26, px, 3.36, zF + 0.1, M.concrete);
  }
  // gable infill triangles on both ends
  const tri = (x, order, mat) => {
    const p = [[x, 5.45, zF], [x, 5.45, zB], [x, yRidge + 0.02, zRidge]];
    if (order) b.addTriangle([p[1], p[0], p[2]], mat); else b.addTriangle([p[0], p[1], p[2]], mat);
  };
  tri(-W / 2 + 0.2, true, M.garageBrick);
  tri(W / 2 - 0.2, false, M.garageBrick);
  // painted name band along the interior back wall
  b.box(21.5, 0.35, 0.05, 0, 3.75, zB + 0.43, M.garageBrick);
  b.box(21.5, 0.08, 0.06, 0, 3.52, zB + 0.44, M.paintYellow);

  // roof (shallow gable, ridge along X)
  const run = 9.6, rise = 1.1, slope = Math.atan2(rise, run), slopeLen = Math.hypot(run, rise) + 0.05;
  b.box(23.9, 0.12, slopeLen, 0, 5.92, 1.5, M.roofTin, { rx: slope });
  b.box(23.9, 0.12, slopeLen, 0, 5.92, -8.1, M.roofTin, { rx: -slope });
  b.box(24.1, 0.16, 0.34, 0, yRidge + 0.1, zRidge, M.metalDark);
  // skylights on the street-facing slope
  for (const sx of [-6.8, 0, 6.8]) {
    b.box(2.8, 0.06, 1.5, sx, 6.12, 2.1, M.shopGlowCool, { rx: slope });
    for (const k of [-1.45, 1.45]) b.box(0.1, 0.1, 1.65, sx + k, 6.13, 2.1, M.metalDark, { rx: slope });
  }
  // roof vents & whirlybirds
  for (const vx of [-9.2, 9.2]) {
    b.cyl(0.16, 0.2, 0.8, 8, vx, 6.0, -1.8, M.metal);
    b.sphere(0.34, vx, 6.5, -1.8, M.metal, { ws: 10, hs: 7, scale: [1, 0.8, 1] });
  }
  // gutters + downpipes
  b.box(24.0, 0.12, 0.16, 0, 5.36, zF + 0.72, M.metalDark);
  for (const sx of [-11.75, 11.75]) {
    b.cyl(0.075, 0.075, 5.3, 8, sx, 2.65, zF + 0.5, M.metalDark);
    b.box(0.3, 0.18, 0.3, sx, 5.3, zF + 0.5, M.metalDark);
  }

  // steel roof trusses
  for (const tz of [-9.2, -5.6, -2.0, 1.6, 4.9]) {
    b.box(21.6, 0.16, 0.14, 0, 5.08, tz, M.metalDark);
    for (const hx of [-7.2, -3.6, 0, 3.6, 7.2]) {
      b.box(0.09, 0.62, 0.09, hx, 5.4, tz, M.metalDark);
    }
  }
  b.box(0.12, 1.15, 0.12, 0, 5.7, zRidge, M.metalDark);

  // hanging industrial lamps (interior)
  for (const [lx, lz] of [[-5.4, -3.9], [5.4, -3.9], [-5.4, 1.2], [5.4, 1.2], [0, 3.4]]) {
    b.cyl(0.018, 0.018, 0.72, 6, lx, 4.74, lz, M.metalDark);
    b.cyl(0.08, 0.42, 0.26, 12, lx, 4.34, lz, M.metalDark, { open: true });
    b.sphere(0.12, lx, 4.3, lz, M.bulbWarm, { ws: 8, hs: 6 });
    lamp(lx, lz, 5.4);
  }
  // valance strip lights under the front header
  for (const sx of [-5.6, 5.6]) {
    b.box(2.4, 0.07, 0.16, sx, 3.43, zF - 0.5, M.bulbWhite);
  }
  lamp(0, 7.4, 5.6, 0.07, 0xffd9a8);

  // -------------------------------------------------------------------------
  // Center pier, front details
  // -------------------------------------------------------------------------
  b.box(0.72, 3.45, 0.5, 0, 1.725, zF - 0.22, M.garageBrick);
  b.box(0.95, 0.55, 0.62, 0, 0.275, zF - 0.2, M.concreteDark);
  b.box(0.95, 0.1, 0.66, 0, 0.6, zF - 0.2, M.concreteLight);
  // hazard chevrons on the pier
  for (let i = 0; i < 4; i++) {
    b.box(0.74, 0.12, 0.06, 0, 0.95 + i * 0.26, zF + 0.055, i % 2 ? M.paintWhite : M.paintYellow);
  }
  col(-0.48, 0.48, zF - 0.5, zF + 0.12, 0, 3.5, 'pier');
  // wall lamps over each bay
  for (const lx of [-8.2, 8.2]) {
    b.box(0.3, 0.22, 0.2, lx, 3.18, zF + 0.12, M.metalDark);
    b.sphere(0.14, lx, 3.08, zF + 0.2, M.bulbWarm, { ws: 8, hs: 6 });
  }
  // rolled shutter drums tucked under the header
  for (const sx of [-5.6, 5.6]) {
    b.cyl(0.3, 0.3, 9.6, 12, sx, 3.32, zF - 1.0, M.metal, { rz: PI / 2 });
    b.box(9.8, 0.1, 0.1, sx, 3.62, zF - 1.0, M.metalDark);
  }
  // safety bollards at the bay corners
  for (const px of [-10.35, -1.05, 1.05, 10.35]) {
    b.cyl(0.14, 0.16, 1.05, 10, px, 0.525, zF + 0.95, M.yellowMetal);
    b.cyl(0.165, 0.165, 0.16, 10, px, 0.78, zF + 0.95, M.rubber);
    b.cyl(0.165, 0.165, 0.16, 10, px, 0.3, zF + 0.95, M.rubber);
    b.sphere(0.145, px, 1.06, zF + 0.95, M.yellowMetal, { ws: 8, hs: 6 });
    col(px - 0.18, px + 0.18, zF + 0.77, zF + 1.13, 0, 1.1, 'bollard');
  }

  // -------------------------------------------------------------------------
  // Interior — back wall workshop run
  // -------------------------------------------------------------------------
  const zBW = zB + 0.4; // interior face of the back wall (-11.8)

  // -- parts shelving (left of bench)
  const shelfX0 = -10.7, shelfX1 = -0.6, shelfZ = zBW + 0.36;
  for (const sx of [shelfX0, -7.9, -5.2, -2.7, shelfX1]) {
    b.box(0.1, 2.25, 0.07, sx, 1.125, shelfZ + 0.32, M.metalDark);
    b.box(0.1, 2.25, 0.07, sx, 1.125, shelfZ - 0.32, M.metalDark);
  }
  for (const sy of [0.32, 0.92, 1.52, 2.12]) {
    b.box(shelfX1 - shelfX0 + 0.2, 0.06, 0.72, (shelfX0 + shelfX1) / 2, sy, shelfZ, M.woodDark);
  }
  // boxes, cans, filters on the shelves
  const shelfMats = [M.cardboard, M.plasticDark, M.blueMetal, M.redMetal, M.paintWhite, M.cone];
  let sIdx = 0;
  for (const sy of [0.36, 0.96, 1.56, 2.16]) {
    let px = shelfX0 + 0.45;
    while (px < shelfX1 - 0.35) {
      const bw = 0.32 + ((sIdx * 37) % 10) * 0.035;
      const bh = 0.26 + ((sIdx * 17) % 7) * 0.04;
      if ((sIdx * 13) % 5 !== 0) {
        b.box(bw, bh, 0.46, px + bw / 2, sy + bh / 2, shelfZ, shelfMats[sIdx % shelfMats.length]);
        if (sIdx % 4 === 0) b.box(bw + 0.02, 0.035, 0.48, px + bw / 2, sy + bh + 0.018, shelfZ, M.paintYellow);
      }
      px += bw + 0.2 + ((sIdx * 7) % 4) * 0.06;
      sIdx++;
    }
  }
  col(shelfX0 - 0.15, shelfX1 + 0.1, zBW, shelfZ + 0.4, 0, 2.3, 'shelf');

  // -- main repair bench with pegboard
  const benchCx = 1.8, benchW = 2.9, benchTop = 0.95, benchD = 0.78, benchZ = zBW + 0.42;
  b.box(benchW, 0.09, benchD, benchCx, benchTop, benchZ, M.woodLight);
  b.box(benchW + 0.06, 0.04, benchD + 0.05, benchCx, benchTop - 0.065, benchZ, M.metalDark);
  for (let i = 0; i < 4; i++) {
    b.box(0.62, 0.72, 0.64, benchCx - 1.04 + i * 0.69, 0.5, benchZ, i % 2 ? M.redMetal : M.blueMetal);
    b.box(0.5, 0.05, 0.03, benchCx - 1.04 + i * 0.69, 0.74, benchZ + 0.335, M.steel);
    b.box(0.5, 0.05, 0.03, benchCx - 1.04 + i * 0.69, 0.42, benchZ + 0.335, M.steel);
  }
  // bench top clutter: vise, oil cans, parts tray
  b.box(0.26, 0.2, 0.3, benchCx - 1.05, 1.1, benchZ + 0.08, M.steel);
  b.box(0.16, 0.12, 0.42, benchCx - 1.05, 1.12, benchZ + 0.25, M.metalDark);
  b.cyl(0.07, 0.07, 0.22, 10, benchCx - 0.6, 1.105, benchZ - 0.1, M.cone);
  b.box(0.56, 0.05, 0.34, benchCx + 0.55, 1.02, benchZ + 0.08, M.metalDark);
  b.box(0.5, 0.07, 0.28, benchCx + 0.55, 1.05, benchZ + 0.08, M.steel);
  for (let i = 0; i < 4; i++) {
    b.cyl(0.035, 0.035, 0.2, 6, benchCx + 0.38 + i * 0.11, 1.1, benchZ + 0.08, M.chrome, { rz: PI / 2, ry: 0.3 * i });
  }
  b.box(0.34, 0.24, 0.22, benchCx + 1.1, 1.12, benchZ - 0.12, M.plasticDark); // battery charger
  b.box(0.2, 0.1, 0.02, benchCx + 1.1, 1.16, benchZ + 0.0, M.lampGreen);
  // pegboard with tool silhouettes
  b.box(benchW + 0.2, 1.35, 0.06, benchCx, 2.05, zBW + 0.05, M.wood);
  b.box(benchW + 0.34, 0.08, 0.12, benchCx, 2.76, zBW + 0.08, M.metalDark);
  b.box(benchW + 0.34, 0.08, 0.12, benchCx, 1.34, zBW + 0.08, M.metalDark);
  for (let i = 0; i < 6; i++) {
    const tx = benchCx - 1.15 + i * 0.46;
    const th = 0.32 + (i % 3) * 0.12;
    b.box(0.06, th, 0.045, tx, 2.3 - (i % 2) * 0.22, zBW + 0.1, M.steel);
    b.box(0.2 + (i % 3) * 0.05, 0.07, 0.05, tx, 2.3 - (i % 2) * 0.22 + th / 2, zBW + 0.1, i % 2 ? M.redMetal : M.metalDark);
  }
  // desk lamp + work light
  b.cyl(0.025, 0.025, 0.5, 6, benchCx - 1.3, 1.25, benchZ - 0.3, M.metalDark, { rz: 0.35 });
  b.cyl(0.05, 0.17, 0.16, 10, benchCx - 1.42, 1.5, benchZ - 0.3, M.metalDark);
  b.sphere(0.09, benchCx - 1.42, 1.44, benchZ - 0.3, M.bulbWarm, { ws: 8, hs: 6 });
  col(benchCx - benchW / 2 - 0.05, benchCx + benchW / 2 + 0.05, zBW, benchZ + benchD / 2 + 0.02, 0, 1.05, 'bench');

  // -- lockers + calendar (right of bench)
  for (let i = 0; i < 3; i++) {
    const lx = 4.0 + i * 0.62;
    b.box(0.58, 2.0, 0.52, lx, 1.0, zBW + 0.28, i === 1 ? M.blueMetal : M.metalPanelBlue);
    for (let v = 0; v < 3; v++) b.box(0.38, 0.025, 0.02, lx, 1.78 - v * 0.07, zBW + 0.545, M.metalDark);
    b.box(0.05, 0.16, 0.04, lx + 0.2, 1.1, zBW + 0.56, M.chrome);
  }
  col(3.65, 5.6, zBW, zBW + 0.58, 0, 2.0, 'lockers');
  // wall calendar + clock
  const cal = makeSign('24', { bg: '#f4efe4', fg: '#b5302a', border: 'rgba(0,0,0,0.25)', width: 128, height: 160, size: 78, radius: 4, sub: 'MON', subSize: 30, subColor: '#2b2d33' }, 0.5, 0.62, 4.62, 2.45, zBW + 0.03, 0);
  group.add(cal);
  b.cyl(0.26, 0.26, 0.07, 18, 5.1, 3.0, zBW + 0.05, M.metalDark, { rx: PI / 2 });
  b.cyl(0.22, 0.22, 0.02, 18, 5.1, 3.0, zBW + 0.1, M.paintWhite, { rx: PI / 2 });
  b.box(0.025, 0.15, 0.02, 5.12, 3.05, zBW + 0.12, M.plasticDark);
  b.box(0.11, 0.025, 0.02, 5.04, 3.0, zBW + 0.12, M.plasticDark);

  // -- tire rack + consumables (far right of back wall)
  for (const sx of [6.3, 9.3]) for (const sz of [zBW + 0.1, zBW + 0.86]) {
    b.box(0.1, 2.5, 0.1, sx, 1.25, sz, M.metalDark);
  }
  for (const sy of [0.55, 1.35, 2.15]) {
    b.box(3.1, 0.08, 0.86, 7.8, sy, zBW + 0.48, M.metalDark);
    for (let k = 0; k < 3; k++) {
      b.cyl(0.34, 0.34, 0.24, 14, 6.75 + k * 1.02, sy + 0.22 + (sy > 2 ? 0 : 0), zBW + 0.48, M.tire, { rz: PI / 2 });
      b.cyl(0.17, 0.17, 0.25, 10, 6.75 + k * 1.02, sy + 0.22, zBW + 0.48, M.metal, { rz: PI / 2 });
    }
  }
  col(6.15, 9.45, zBW, zBW + 0.95, 0, 2.6, 'tires');
  // oil drum + compressor (back right corner)
  for (const [dx, dz, mat] of [[10.15, -10.85, M.redMetal], [9.5, -10.95, M.blueMetal]]) {
    b.cyl(0.3, 0.3, 0.95, 14, dx, 0.475, dz, mat);
    b.cyl(0.31, 0.31, 0.05, 14, dx, 0.3, dz, M.metalDark);
    b.cyl(0.31, 0.31, 0.05, 14, dx, 0.72, dz, M.metalDark);
  }
  b.cyl(0.34, 0.34, 1.35, 14, 10.2, 0.78, -9.3, M.redMetal);
  b.sphere(0.34, 10.2, 1.45, -9.3, M.redMetal, { ws: 12, hs: 6, scale: [1, 0.6, 1] });
  b.box(0.42, 0.3, 0.36, 10.2, 0.34, -8.75, M.metalDark);
  b.cyl(0.04, 0.04, 0.5, 6, 10.2, 1.85, -9.3, M.chrome);
  col(9.1, 10.7, -11.25, -8.45, 0, 1.95, 'compressor');

  // -- left rear corner: drums + cart with tire balancer
  for (const [dx, dz, mat] of [[-10.25, -11.05, M.blueMetal], [-9.6, -11.15, M.yellowMetal]]) {
    b.cyl(0.3, 0.3, 0.95, 14, dx, 0.475, dz, mat);
    b.cyl(0.31, 0.31, 0.05, 14, dx, 0.3, dz, M.metalDark);
    b.cyl(0.31, 0.31, 0.05, 14, dx, 0.72, dz, M.metalDark);
  }

  // -------------------------------------------------------------------------
  // Bay 1 (left): two-post lift + project car
  // -------------------------------------------------------------------------
  const liftX = -5.2, liftZ = -2.4, carY = 1.32;
  for (const px of [liftX - 2.0, liftX + 2.0]) {
    b.box(0.34, 3.5, 0.34, px, 1.75, liftZ, M.metalDark);
    b.box(0.52, 0.18, 0.56, px, 0.09, liftZ, M.concreteDark);
    b.box(0.28, 3.2, 0.16, px, 1.75, liftZ + 0.24, M.blueMetal);
    b.box(0.4, 0.26, 0.42, px, 3.6, liftZ, M.yellowMetal);
    // lift arms
    for (const az of [-1.25, 1.25]) {
      b.box(0.16, 0.12, 1.55, px, 1.22, liftZ + az * 0.72, M.yellowMetal);
      b.box(0.3, 0.07, 0.3, px, 1.31, liftZ + az * 1.42, M.rubber);
    }
    col(px - 0.28, px + 0.28, liftZ - 0.3, liftZ + 0.36, 0, 3.75, 'lift');
  }
  // hydraulic lines
  b.tube([[liftX - 2.0, 2.6, liftZ - 0.1], [liftX - 2.3, 3.6, liftZ - 0.3], [liftX - 4.6, 4.6, -6.5], [liftX - 4.9, 4.9, -9.8]], 0.035, M.plasticDark, 14, 5);
  b.tube([[liftX + 2.0, 2.6, liftZ - 0.1], [liftX + 2.3, 3.6, liftZ - 0.3], [liftX + 3.4, 4.6, -6.5], [liftX + 3.0, 4.9, -9.8]], 0.035, M.plasticDark, 14, 5);

  // project car up on the lift (primer-grey shell)
  {
    const py = carY;
    const body = M.metalPanelBlue;
    b.box(1.76, 0.44, 4.1, liftX, py + 0.5, liftZ, body);
    b.box(1.84, 0.14, 3.3, liftX, py + 0.3, liftZ, M.plasticDark);
    b.box(1.66, 0.16, 1.05, liftX, py + 0.78, liftZ + 1.5, body, { rx: -0.045 });
    b.box(1.66, 0.18, 0.82, liftX, py + 0.8, liftZ - 1.6, body);
    b.box(1.52, 0.5, 1.9, liftX, py + 1.04, liftZ - 0.15, M.plasticDark);
    b.box(1.46, 0.09, 1.5, liftX, py + 1.32, liftZ - 0.24, M.rust);
    // missing door panel on the right side reveals the interior
    b.box(0.05, 0.38, 0.86, liftX + 0.88, py + 0.52, liftZ + 0.28, M.rust);
    b.box(0.05, 0.38, 0.86, liftX - 0.88, py + 0.52, liftZ + 0.28, body);
    // wheels
    for (const wx of [-0.84, 0.84]) for (const wz of [1.3, -1.32]) {
      b.cyl(0.33, 0.33, 0.24, 16, liftX + wx, py + 0.33, liftZ + wz, M.tire, { rz: PI / 2 });
      b.cyl(0.19, 0.19, 0.25, 10, liftX + wx, py + 0.33, liftZ + wz, M.steel, { rz: PI / 2 });
    }
    for (const hx of [-0.6, 0.6]) b.box(0.34, 0.14, 0.06, liftX + hx, py + 0.6, liftZ + 2.06, M.lampOff);
    for (const tx of [-0.6, 0.6]) b.box(0.34, 0.14, 0.06, liftX + tx, py + 0.62, liftZ - 2.06, M.taillight);
    b.box(1.84, 0.16, 0.16, liftX, py + 0.38, liftZ + 2.1, M.metalDark);
    b.box(1.84, 0.16, 0.16, liftX, py + 0.38, liftZ - 2.1, M.metalDark);
    // fender-less front wheel arch hint + shop rag
    b.box(0.5, 0.03, 0.3, liftX - 1.15, py + 0.9, liftZ - 0.9, M.paintFaded);
    col(liftX - 1.0, liftX + 1.0, liftZ - 2.2, liftZ + 2.2, 1.2, 2.75, 'liftedCar');
  }

  // rolling tool cart with the torque wrench (pickup 1)
  {
    const tx = -8.75, tz = -8.6;
    b.box(1.15, 0.72, 0.56, tx, 0.5, tz, M.redMetal);
    b.box(1.22, 0.05, 0.62, tx, 0.89, tz, M.metalDark);
    b.box(1.05, 0.06, 0.5, tx, 0.42, tz - 0.3, M.steel); // drawer pulled open
    for (const wx of [-0.48, 0.48]) for (const wz of [-0.2, 0.2]) b.cyl(0.07, 0.07, 0.05, 8, tx + wx, 0.09, tz + wz, M.tire, { rz: PI / 2 });
    b.cyl(0.025, 0.025, 0.52, 8, -8.5, 0.95, -8.25, M.chrome, { ry: 0.5, rz: PI / 2 });
    b.box(0.14, 0.09, 0.16, -8.72, 0.95, -8.4, M.steel, { ry: 0.5 });
    b.box(0.7, 0.03, 0.3, -9.0, 0.92, -8.85, M.plasticDark, { ry: 0.15 });
    col(tx - 0.65, tx + 0.65, tz - 0.34, tz + 0.34, 0, 0.95, 'toolCart');
    ctx.pickups.push({ id: 'tool_torque', x: cx - 8.35, z: cz - 8.3, y: G + 1.02, label: 'Torque wrench', reward: 45 });
  }

  // -------------------------------------------------------------------------
  // Bay 2 (right): diagnostic station, side bench, office desk
  // -------------------------------------------------------------------------
  // diagnostic scanner on a pedestal (pickup 2)
  {
    const sx = 5.8, sz = -6.0;
    b.box(0.5, 0.06, 0.5, sx, 0.1, sz, M.metalDark);
    b.cyl(0.06, 0.07, 1.2, 10, sx, 0.72, sz, M.steel);
    b.box(0.62, 0.46, 0.12, sx, 1.42, sz, M.plasticDark, { rx: -0.45 });
    b.box(0.52, 0.36, 0.03, sx, 1.44, sz + 0.085, M.shopGlowCool, { rx: -0.45 });
    b.box(0.2, 0.04, 0.16, sx, 1.16, sz + 0.1, M.plasticDark);
    b.tube([[sx + 0.1, 1.3, sz], [sx + 0.5, 0.6, sz + 0.3], [sx + 0.9, 0.25, sz + 0.7], [sx + 1.7, 0.2, sz + 0.8]], 0.025, M.rubber, 12, 5);
    col(sx - 0.3, sx + 0.3, sz - 0.3, sz + 0.3, 0, 1.7, 'scanner');
    ctx.pickups.push({ id: 'tool_scanner', x: cx + sx, z: cz + sz + 0.35, y: G + 1.42, label: 'Diagnostic scanner', reward: 55 });
  }
  // side workbench along the right wall, with impact driver (pickup 3)
  {
    const bx0 = 6.7, bx1 = 10.72, bz0 = 0.75, bz1 = 2.15;
    const bcx = (bx0 + bx1) / 2, bcz = (bz0 + bz1) / 2, bw = bx1 - bx0, bd = bz1 - bz0;
    b.box(bw, 0.09, bd, bcx, 0.95, bcz, M.woodLight);
    b.box(bw, 0.7, bd - 0.12, bcx, 0.5, bcz - 0.06, M.blueMetal);
    for (let i = 0; i < 3; i++) {
      b.box(1.05, 0.56, 0.04, bx0 + 0.62 + i * 1.24, 0.5, bz1 - 0.015, i === 1 ? M.redMetal : M.blueMetal);
      b.box(0.44, 0.045, 0.05, bx0 + 0.62 + i * 1.24, 0.68, bz1 + 0.01, M.steel);
    }
    // pegboard on the right wall
    b.box(0.06, 1.25, 3.2, 10.74, 1.85, 1.4, M.wood);
    for (let i = 0; i < 5; i++) {
      b.box(0.05, 0.36, 0.06, 10.69, 1.95 - (i % 2) * 0.16, -0.1 + i * 0.58, M.steel);
      b.box(0.05, 0.07, 0.22, 10.69, 2.14 - (i % 2) * 0.16, -0.1 + i * 0.58, i % 2 ? M.yellowMetal : M.redMetal);
    }
    // impact driver + battery + sockets
    b.box(0.1, 0.2, 0.26, 6.95, 1.1, 1.25, M.yellowMetal);
    b.box(0.13, 0.1, 0.12, 6.95, 1.0, 1.38, M.plasticDark);
    b.cyl(0.035, 0.035, 0.18, 8, 6.95, 1.12, 1.06, M.steel, { rx: PI / 2 });
    b.box(0.42, 0.06, 0.3, 7.45, 1.03, 1.2, M.metalDark);
    for (let i = 0; i < 6; i++) b.cyl(0.045, 0.045, 0.09, 8, 7.3 + (i % 3) * 0.13, 1.1, 1.12 + Math.floor(i / 3) * 0.15, M.chrome);
    b.box(0.3, 0.2, 0.36, 9.8, 1.1, 1.5, M.redMetal);
    col(bx0 - 0.05, bx1, bz0, bz1, 0, 1.0, 'sideBench');
    ctx.pickups.push({ id: 'tool_driver', x: cx + 6.95, z: cz + 1.12, y: G + 1.1, label: 'Impact driver', reward: 50 });
  }

  // office desk near the front-right corner
  {
    const dx = 9.05, dz = 4.15;
    b.box(2.15, 0.08, 0.82, dx, 0.95, dz, M.woodDark);
    b.box(0.12, 0.9, 0.74, dx - 0.95, 0.46, dz, M.metalDark);
    b.box(0.12, 0.9, 0.74, dx + 0.95, 0.46, dz, M.metalDark);
    b.box(0.6, 0.5, 0.06, dx + 0.52, 0.66, dz - 0.2, M.metalDark);
    // monitor, keyboard, phone, mug, ledger
    b.box(0.62, 0.4, 0.06, dx - 0.35, 1.36, dz - 0.16, M.plasticDark, { rx: -0.12 });
    b.box(0.54, 0.32, 0.02, dx - 0.35, 1.36, dz - 0.12, M.shopGlowCool, { rx: -0.12 });
    b.box(0.2, 0.22, 0.14, dx - 0.35, 1.11, dz - 0.24, M.metalDark);
    b.box(0.5, 0.035, 0.18, dx - 0.32, 1.01, dz + 0.14, M.plasticDark);
    b.box(0.22, 0.06, 0.28, dx + 0.35, 1.02, dz + 0.1, M.plasticDark);
    b.cyl(0.06, 0.05, 0.14, 10, dx + 0.68, 1.06, dz - 0.1, M.ceramic);
    b.box(0.42, 0.06, 0.3, dx + 0.1, 1.02, dz - 0.05, M.paper, { ry: 0.2 });
    b.box(0.36, 0.1, 0.05, dx - 0.78, 1.04, dz, M.paintYellow, { ry: 0.5 });
    // swivel chair
    const chx = dx - 0.1, chz = dz + 0.95;
    b.cyl(0.04, 0.04, 0.44, 8, chx, 0.26, chz, M.metalDark);
    b.box(0.56, 0.1, 0.54, chx, 0.5, chz, M.plasticDark);
    b.box(0.54, 0.56, 0.08, chx, 0.86, chz + 0.26, M.plasticDark);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * PI * 2;
      b.box(0.06, 0.05, 0.36, chx + Math.sin(a) * 0.18, 0.07, chz + Math.cos(a) * 0.18, M.metalDark, { ry: a });
    }
    b.tube([[dx - 0.35, 1.15, dz - 0.2], [dx - 0.5, 0.5, dz - 0.45], [dx - 0.9, 0.5, dz - 0.7], [dx - 1.2, 0.3, dz - 0.5]], 0.02, M.plasticDark, 10, 5);
    col(dx - 1.15, dx + 1.15, dz - 0.5, dz + 0.55, 0, 1.05, 'desk');
    col(chx - 0.35, chx + 0.35, chz - 0.35, chz + 0.38, 0, 0.95, 'chair');
  }

  // spare parts stacked by the right bay pillar and a floor jack
  for (let i = 0; i < 3; i++) {
    b.cyl(0.34, 0.34, 0.24, 14, -10.0, 0.2 + i * 0.25, 2.1, M.tire, { rz: PI / 2 });
    b.cyl(0.17, 0.17, 0.25, 10, -10.0, 0.2 + i * 0.25, 2.1, M.steel, { rz: PI / 2 });
  }
  b.box(0.5, 0.16, 1.0, 2.2, 0.14, 1.4, M.redMetal, { ry: 0.4 });
  b.cyl(0.03, 0.03, 1.1, 6, 2.35, 0.22, 1.05, M.metalDark, { rx: PI / 2 + 0.15, ry: 0.4 });
  b.cyl(0.09, 0.09, 0.06, 8, 2.5, 0.2, 0.55, M.plasticDark, { rx: PI / 2 + 0.15, ry: 0.4 });
  col(1.85, 2.55, 0.9, 1.9, 0, 0.35, 'floorJack');
  // drip trays and a creeper under the right bay
  b.box(1.2, 0.05, 0.72, 4.6, 0.09, 2.4, M.metalDark, { ry: 0.2 });
  b.box(1.0, 0.04, 0.5, 4.6, 0.11, 2.4, M.plasticDark, { ry: 0.2 });

  // -------------------------------------------------------------------------
  // Exterior details
  // -------------------------------------------------------------------------
  // tire stacks by the left facade
  for (let i = 0; i < 4; i++) {
    b.cyl(0.34, 0.34, 0.25, 14, -11.9, 0.2 + i * 0.255, 7.9, M.tire);
    b.cyl(0.34, 0.34, 0.25, 14, -11.35, 0.2 + i * 0.255, 8.25, M.tire);
  }
  for (let i = 0; i < 2; i++) b.cyl(0.34, 0.34, 0.25, 14, -11.62, 1.23 + i * 0.255, 8.08, M.tire);
  col(-12.3, -10.95, 7.5, 8.6, 0, 1.75, 'tires');
  // traffic cones
  for (const [qx, qz] of [[3.3, 6.6], [-8.9, 10.6]]) {
    b.box(0.42, 0.05, 0.42, qx, 0.06, qz, M.cone);
    b.cyl(0.05, 0.17, 0.56, 10, qx, 0.35, qz, M.cone);
    b.cyl(0.085, 0.115, 0.1, 10, qx, 0.4, qz, M.paintWhite);
  }
  // potted shrubs at the facade ends
  for (const px of [-10.4, 10.4]) {
    b.cyl(0.34, 0.26, 0.58, 12, px, 0.29, 6.25, M.planter);
    b.cyl(0.3, 0.3, 0.05, 12, px, 0.57, 6.25, M.soil);
    for (let k = 0; k < 4; k++) b.sphere(0.28, px + Math.cos(k * 1.6) * 0.16, 0.86 + (k % 2) * 0.24, 6.25 + Math.sin(k * 1.6) * 0.16, k % 2 ? M.bush : M.leaf2, { ws: 7, hs: 5 });
    col(px - 0.36, px + 0.36, 5.88, 6.62, 0, 1.2, 'planter');
  }
  // side windows with warm interior glow (east + west walls)
  for (const sx of [-1, 1]) {
    for (const wz of [-8.6, -4.6, -0.6, 3.2]) {
      const gx = sx * (W / 2 + 0.025);
      b.box(0.06, 1.15, 1.5, gx, 3.05, wz, M.glassWarm);
      b.box(0.14, 0.12, 1.72, gx + sx * 0.03, 3.68, wz, M.trimCream);
      b.box(0.2, 0.14, 1.8, gx + sx * 0.04, 2.42, wz, M.concreteLight);
      b.box(0.13, 1.15, 0.08, gx + sx * 0.03, 3.05, wz, M.trimCream);
      b.box(0.13, 0.07, 1.5, gx + sx * 0.03, 3.05, wz, M.trimCream);
    }
  }
  // AC unit + conduit on the right wall
  b.box(0.6, 0.62, 0.9, W / 2 + 0.3, 3.4, -3.2, M.whiteMetal);
  b.cyl(0.28, 0.28, 0.05, 12, W / 2 + 0.62, 3.4, -3.2, M.metalDark, { rz: PI / 2 });
  b.box(0.08, 0.08, 0.4, W / 2 + 0.1, 3.4, -2.5, M.metalDark);

  // pylon sign near the sidewalk (south-west corner of the lot)
  {
    const px = -12.3, pz = 12.7;
    for (const off of [-0.7, 0.7]) {
      b.box(0.16, 4.4, 0.16, px, 2.2, pz + off * 0.25, M.metalDark);
      b.box(0.42, 0.2, 0.42, px, 0.1, pz + off * 0.25, M.concreteDark);
    }
    b.box(2.9, 1.55, 0.22, px, 4.05, pz, M.metalDark);
    b.box(3.0, 0.1, 0.3, px, 4.86, pz, M.neonAmber);
    b.box(3.0, 0.07, 0.28, px, 3.24, pz, M.metalDark);
    group.add(makeSign('KHAN MOTORS', {
      bg: '#0f1a24', fg: '#fdf2da', accent: '#ffb347', border: 'rgba(255,190,95,0.55)', glow: '#ffb347', glowBlur: 16,
      width: 1024, height: 300, size: 138, sub: 'AUTO REPAIR · PARTS · SERVICE', subSize: 44, subColor: '#ffcf85', radius: 10,
    }, 2.72, 0.8, px, 4.36, pz + 0.14, 0));
    group.add(makeSign('EST. 1987', {
      bg: 'rgba(0,0,0,0)', fg: '#ffcf85', width: 512, height: 96, size: 62,
    }, 2.5, 0.46, px, 3.62, pz + 0.14, 0));
    group.add(makeSign('KHAN MOTORS', {
      bg: 'rgba(0,0,0,0)', fg: '#ffcf85', width: 512, height: 96, size: 62,
    }, 2.5, 0.46, px, 3.62, pz - 0.14, PI));
    col(px - 1.5, px + 1.5, pz - 0.3, pz + 0.3, 0, 4.95, 'pylon');
  }

  // main facade sign
  group.add(makeSign('KHAN MOTORS', {
    bg: '#0e1822', fg: '#fdf2da', accent: '#ffb347', border: 'rgba(255,190,95,0.6)', glow: '#ffb347', glowBlur: 18,
    width: 1200, height: 230, size: 132, sub: 'AUTO REPAIR  ·  EST. 1987', subSize: 40, subColor: '#ffcf85', radius: 10, stroke: 'rgba(0,0,0,0.45)', strokeWidth: 4,
  }, 9.6, 1.84, 0, 4.42, zF + 0.06, 0));
  // smaller side bay signs
  for (const [sx, txt] of [[-5.6, 'BAY 01'], [5.6, 'BAY 02']]) {
    group.add(makeSign(txt, {
      bg: 'rgba(8,12,18,0.88)', fg: '#ffd48a', border: 'rgba(255,190,95,0.4)', width: 384, height: 110, size: 72, radius: 8,
    }, 1.7, 0.49, sx, 3.76, zF + 0.05, 0));
  }

  // -------------------------------------------------------------------------
  // Colliders: shell walls
  // -------------------------------------------------------------------------
  col(-W / 2, -W / 2 + 0.42, zB, zF, 0, H, 'garageWall');
  col(W / 2 - 0.42, W / 2, zB, zF, 0, H, 'garageWall');
  col(-W / 2, W / 2, zB, zB + 0.42, 0, H, 'garageWall');

  b.build(group, { castShadow: true, receiveShadow: true });

  // waste-bin + air hose reel by the left wall (small exterior props)
  const ext = new Builder();
  ext.cyl(0.3, 0.27, 0.85, 12, -10.35, 0.425, 8.9, M.plasticGreen);
  ext.cyl(0.32, 0.32, 0.06, 12, -10.35, 0.87, 8.9, M.plasticDark);
  ext.cyl(0.26, 0.26, 0.14, 12, -10.72, 2.2, 7.2, M.redMetal, { rz: PI / 2 });
  ext.cyl(0.06, 0.06, 0.2, 8, -10.7, 2.2, 7.2, M.metalDark, { rz: PI / 2 });
  ext.build(group, { castShadow: true, receiveShadow: true });

  return group;
}
