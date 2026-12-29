// HUD minimap and pause-menu city map. Everything is drawn procedurally on
// 2D canvases from the shared city layout, so no map assets are required.
import { BLOCKS, ROADS, BLOCK_PLAN, POINTS } from '../world/layout.js';

const BLOCK_COLORS = {
  tower: '#465a70', warehouse: '#5a564f', factory: '#5d534b', garage: '#a8652b', park: '#356b45',
  mall: '#6e4568', market: '#6d5f3d', heroHomes: '#6d5a47', heroHomes2: '#6d5a47', rowhouses: '#62513f',
  university: '#56657a', beachVilla: '#7b6c55', marina: '#5f6b76', yachtClub: '#7b6c55',
};
const ROAD = '#242b35';
const ROAD_EDGE = '#39434f';
const BLOCK = '#3c4654';
const CITY_HALF = 115.3;

function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

// Draws the static city in "map coordinates" (metres) mapped through tx/ty.
function drawCity(ctx, tx, ty, s, opts = {}) {
  const detail = opts.detail !== false;
  // sea, sand, promenade
  ctx.fillStyle = '#0f2a3a';
  ctx.fillRect(-1000, -1000, 3000, 3000);
  ctx.fillStyle = '#b7a374';
  ctx.fillRect(tx(121.3), ty(-CITY_HALF), (131.4 - 121.3) * s, (CITY_HALF * 2) * s);
  ctx.fillStyle = '#525b66';
  ctx.fillRect(tx(115.3), ty(-CITY_HALF), (121.5 - 115.3) * s, (CITY_HALF * 2) * s);
  // ground under city
  ctx.fillStyle = '#1b222c';
  ctx.fillRect(tx(-CITY_HALF), ty(-CITY_HALF), (CITY_HALF * 2) * s, (CITY_HALF * 2) * s);
  // roads grid
  ctx.fillStyle = ROAD;
  for (const r of ROADS) {
    if (Math.abs(r) > 112) continue;
    ctx.fillRect(tx(r - 5.2), ty(-CITY_HALF), 10.4 * s, CITY_HALF * 2 * s);
    ctx.fillRect(tx(-CITY_HALF), ty(r - 5.2), CITY_HALF * 2 * s, 10.4 * s);
  }
  // lane centre lines
  ctx.strokeStyle = 'rgba(255,205,120,0.22)';
  ctx.lineWidth = Math.max(1, 0.35 * s);
  for (const r of ROADS) {
    if (Math.abs(r) > 112) continue;
    ctx.beginPath(); ctx.moveTo(tx(r), ty(-CITY_HALF)); ctx.lineTo(tx(r), ty(CITY_HALF)); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(tx(-CITY_HALF), ty(r)); ctx.lineTo(tx(CITY_HALF), ty(r)); ctx.stroke();
  }
  // blocks
  for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) {
    const cx = BLOCKS[i], cz = BLOCKS[j];
    const plan = BLOCK_PLAN[j * 5 + i];
    const x = tx(cx - 17), y = ty(cz - 17), w = 34 * s, h = 34 * s;
    ctx.fillStyle = plan.type === 'park' ? '#2f6a42' : BLOCK;
    roundRect(ctx, x, y, w, h, 2.2 * s);
    ctx.fill();
    // building footprint
    if (plan.type !== 'park' && detail) {
      ctx.fillStyle = BLOCK_COLORS[plan.type] || '#4a5564';
      const inset = plan.type === 'heroHomes' || plan.type === 'heroHomes2' || plan.type === 'rowhouses' ? 4.5 : 6;
      roundRect(ctx, tx(cx - 17 + inset), ty(cz - 17 + inset), (34 - inset * 2) * s, (34 - inset * 2) * s, 1.4 * s);
      ctx.fill();
    }
    if (plan.type === 'park') {
      // fountain plaza + café block hint
      ctx.fillStyle = '#4c8f5d';
      ctx.beginPath(); ctx.arc(tx(cx + 0.6), ty(cz + 4.6), 4.6 * s, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#2f5d8a';
      ctx.beginPath(); ctx.arc(tx(cx + 0.6), ty(cz + 4.6), 2.2 * s, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#8c6849';
      ctx.fillRect(tx(cx - 13.7), ty(cz - 5.4), 6.4 * s, 7.4 * s);
    }
  }
  // pier
  ctx.fillStyle = '#7d6a52';
  ctx.fillRect(tx(131.3), ty(48.2), 21 * s, 5.6 * s);
  // coastline
  ctx.strokeStyle = 'rgba(160,220,240,0.45)';
  ctx.lineWidth = Math.max(1, 0.6 * s);
  ctx.beginPath(); ctx.moveTo(tx(131.3), ty(-CITY_HALF)); ctx.lineTo(tx(131.3), ty(CITY_HALF)); ctx.stroke();
}

function drawDiamond(ctx, x, y, r, fill, stroke = 'rgba(0,0,0,0.6)', glow = null) {
  ctx.save();
  if (glow) { ctx.shadowColor = glow; ctx.shadowBlur = r * 2.4; }
  ctx.beginPath();
  ctx.moveTo(x, y - r); ctx.lineTo(x + r, y); ctx.lineTo(x, y + r); ctx.lineTo(x - r, y); ctx.closePath();
  ctx.fillStyle = fill; ctx.fill();
  ctx.shadowBlur = 0;
  ctx.lineWidth = Math.max(1.5, r * 0.22); ctx.strokeStyle = stroke; ctx.stroke();
  ctx.restore();
}

function drawPlayerArrow(ctx, x, y, angleRad, size) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angleRad);
  ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 6;
  ctx.beginPath();
  ctx.moveTo(0, -size); ctx.lineTo(size * 0.72, size * 0.82); ctx.lineTo(0, size * 0.42); ctx.lineTo(-size * 0.72, size * 0.82); ctx.closePath();
  ctx.fillStyle = '#ffffff'; ctx.fill();
  ctx.shadowBlur = 0;
  ctx.lineWidth = Math.max(1.5, size * 0.18); ctx.strokeStyle = '#0d141d'; ctx.stroke();
  ctx.restore();
}

function currentObjective(game) {
  const t = game.missions.target();
  return t;
}

function playerMapPose(game) {
  const p = game.player;
  if (p.inVehicle) {
    return { x: p.inVehicle.pos.x, z: p.inVehicle.pos.z, yaw: p.inVehicle.heading };
  }
  return { x: p.pos.x, z: p.pos.z, yaw: p.yaw };
}

// ---------------------------------------------------------------------------
// Circular HUD minimap
// ---------------------------------------------------------------------------
export function drawMinimap(canvas, game) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const cx = W / 2, cy = H / 2, R = W / 2 - 4;
  ctx.clearRect(0, 0, W, H);
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();

  const p = game.player;
  if (p.mode !== 'world') {
    drawInteriorMinimap(ctx, canvas, game);
    ctx.restore();
    return;
  }
  const pose = playerMapPose(game);
  const scale = 2.15; // px per metre
  const tx = (wx) => cx + (wx - pose.x) * scale;
  const ty = (wz) => cy + (wz - pose.z) * scale;

  drawCity(ctx, tx, ty, scale, { detail: true });

  // static safehouse + contact markers
  const marker = (pt, color, size, shape = 'square') => {
    const x = tx(pt.x), y = ty(pt.z);
    if (Math.hypot(x - cx, y - cy) > R - 10) return;
    ctx.save();
    ctx.shadowColor = color; ctx.shadowBlur = 8;
    ctx.fillStyle = color;
    if (shape === 'square') { ctx.fillRect(x - size, y - size, size * 2, size * 2); }
    else { ctx.beginPath(); ctx.arc(x, y, size, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
    ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(6,10,15,0.8)';
    if (shape === 'square') ctx.strokeRect(x - size, y - size, size * 2, size * 2);
    else { ctx.beginPath(); ctx.arc(x, y, size, 0, Math.PI * 2); ctx.stroke(); }
  };
  marker(POINTS.HOME, '#58d68d', 5.5);
  marker(POINTS.GARAGE, '#58d68d', 5.5);
  marker(POINTS.CAFE, '#67d8ff', 5, 'dot');
  marker(POINTS.DANIEL, '#67d8ff', 4.5, 'dot');

  // parked cars
  for (const car of game.vehicles.cars) {
    if (car === p.inVehicle) continue;
    const x = tx(car.pos.x), y = ty(car.pos.z);
    if (Math.hypot(x - cx, y - cy) > R - 8) continue;
    ctx.save();
    ctx.translate(x, y); ctx.rotate(-car.heading);
    ctx.fillStyle = 'rgba(245,248,250,0.9)'; ctx.strokeStyle = 'rgba(8,12,18,0.8)'; ctx.lineWidth = 2;
    roundRect(ctx, -3.6, -6.2, 7.2, 12.4, 2.4); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  // objective marker (clamped to the ring edge when off-screen)
  const obj = currentObjective(game);
  if (obj) {
    let dx = (obj.x - pose.x) * scale, dz = (obj.z - pose.z) * scale;
    let dist = Math.hypot(dx, dz);
    const maxR = R - 22;
    let clamped = false;
    if (dist > maxR) { dx = (dx / dist) * maxR; dz = (dz / dist) * maxR; dist = maxR; clamped = true; }
    const x = cx + dx, y = cy + dz;
    ctx.save();
    if (clamped) {
      ctx.fillStyle = 'rgba(255,179,71,0.18)';
      ctx.beginPath(); ctx.arc(x, y, 21, 0, Math.PI * 2); ctx.fill();
    }
    drawDiamond(ctx, x, y, clamped ? 10 : 12, '#ffb347', 'rgba(30,18,4,0.85)', 'rgba(255,179,71,0.9)');
    ctx.restore();
  }

  // player arrow
  drawPlayerArrow(ctx, cx, cy, Math.PI - pose.yaw, 13);

  // subtle inner vignette
  const g = ctx.createRadialGradient(cx, cy, R * 0.55, cx, cy, R);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(0,0,0,0.5)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}

function drawInteriorMinimap(ctx, canvas, game) {
  const W = canvas.width, H = canvas.height;
  const p = game.player;
  const room = p.mode === 'home' ? game.interiors.home : game.interiors.cafe;
  const b = room.bounds;
  const rw = b.maxX - b.minX, rh = b.maxZ - b.minZ;
  ctx.fillStyle = '#0c141d';
  ctx.fillRect(0, 0, W, H);
  // floor plan
  const pad = 62;
  const scale = Math.min((W - pad * 2) / rw, (H - pad * 2) / rh) * 1.25;
  const ox = W / 2 - (rw * scale) / 2 - b.minX * scale;
  const oy = H / 2 - (rh * scale) / 2 - b.minZ * scale;
  ctx.fillStyle = room.name === 'home' ? '#2c3c4c' : '#3a3038';
  ctx.fillRect(ox + b.minX * scale, oy + b.minZ * scale, rw * scale, rh * scale);
  ctx.strokeStyle = room.name === 'home' ? '#ffcf85' : '#ffb3a0';
  ctx.lineWidth = 7;
  // front wall gap for the door
  const gap0 = room.name === 'home' ? -0.8 : -0.9, gap1 = room.name === 'home' ? 1.8 : 0.9;
  ctx.beginPath();
  ctx.moveTo(ox + gap1 * scale, oy + b.maxZ * scale);
  ctx.lineTo(ox + b.maxX * scale, oy + b.maxZ * scale);
  ctx.lineTo(ox + b.maxX * scale, oy + b.minZ * scale);
  ctx.lineTo(ox + b.minX * scale, oy + b.minZ * scale);
  ctx.lineTo(ox + b.minX * scale, oy + b.maxZ * scale);
  ctx.lineTo(ox + gap0 * scale, oy + b.maxZ * scale);
  ctx.stroke();
  // exit marker
  const ex = ox + (room.exit.x) * scale, ez = oy + (room.exit.z) * scale;
  ctx.save();
  ctx.strokeStyle = '#58d68d'; ctx.lineWidth = 5; ctx.shadowColor = '#58d68d'; ctx.shadowBlur = 10;
  ctx.beginPath(); ctx.arc(ex, ez, 11, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
  // objective marker
  const obj = currentObjective(game);
  if (obj) {
    drawDiamond(ctx, ox + obj.x * scale, oy + obj.z * scale, 12, '#ffb347', 'rgba(30,18,4,0.85)', 'rgba(255,179,71,0.9)');
  }
  // player
  const px = ox + p.pos.x * scale, pz = oy + p.pos.z * scale;
  drawPlayerArrow(ctx, px, pz, Math.PI - p.yaw, 12);
  const grd = ctx.createRadialGradient(W / 2, H / 2, W * 0.25, W / 2, H / 2, W / 2);
  grd.addColorStop(0, 'rgba(0,0,0,0)'); grd.addColorStop(1, 'rgba(0,0,0,0.55)');
  ctx.fillStyle = grd; ctx.fillRect(0, 0, W, H);
  void canvas; void ex; void ez;
}

// ---------------------------------------------------------------------------
// Full-screen phone map
// ---------------------------------------------------------------------------
export function drawBigMap(canvas, game) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);
  // backdrop
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#0d1722'); bg.addColorStop(1, '#080d14');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

  const minX = -121, maxX = 139, minZ = -119, maxZ = 119;
  const pad = 20;
  const scale = Math.min((W - pad * 2) / (maxX - minX), (H - pad * 2) / (maxZ - minZ));
  const ox = (W - (maxX - minX) * scale) / 2;
  const oy = (H - (maxZ - minZ) * scale) / 2;
  const tx = (wx) => ox + (wx - minX) * scale;
  const ty = (wz) => oy + (wz - minZ) * scale;

  ctx.save();
  roundRect(ctx, 2, 2, W - 4, H - 4, 16); ctx.clip();
  // sea as full backdrop then city
  ctx.fillStyle = '#0f2a3a';
  ctx.fillRect(0, 0, W, H);
  drawCity(ctx, tx, ty, scale, { detail: true });

  // building footprints per block for readability
  for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) {
    const cx = BLOCKS[i], cz = BLOCKS[j];
    const plan = BLOCK_PLAN[j * 5 + i];
    if (plan.type === 'park') continue;
    ctx.fillStyle = 'rgba(10,14,20,0.22)';
    roundRect(ctx, tx(cx - 11), ty(cz - 11), 22 * scale, 22 * scale, 2 * scale); ctx.fill();
  }
  // pier label
  ctx.fillStyle = 'rgba(230,240,250,0.55)';
  ctx.font = `600 ${Math.max(11, 0.55 * scale * 8)}px "Barlow Condensed", sans-serif`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(160,215,240,0.75)';
  ctx.save(); ctx.translate(tx(131.2), ty(-62)); ctx.rotate(-Math.PI / 2); ctx.fillText('NOVA BEACH · OCEAN', 0, 0); ctx.restore();

  // district labels
  const districts = [
    ['DOWNTOWN', 0, -102], ['CIVIC CENTER', 0, -58], ['MIDTOWN', 22, -2], ['RESIDENTIAL', -44, 58],
    ['HARBOR DISTRICT', -40, 102], ['MARINA', 70, 58],
  ];
  ctx.font = `600 ${0.9 * scale * 4.4}px "Barlow Condensed", sans-serif`;
  ctx.fillStyle = 'rgba(190,205,220,0.35)';
  for (const [name, x, z] of districts) ctx.fillText(name, tx(x), ty(z));

  // point labels
  const labels = [
    [POINTS.HOME, 'KHAN HOME', '#d9f7c9'], [POINTS.GARAGE, 'KHAN MOTORS', '#ffcf85'], [POINTS.CAFE, 'CAFÉ NOVA', '#bfe9ff'],
    [POINTS.PARK, 'NOVA PARK', '#c7f0cf'], [POINTS.MORENO_TOWER, 'MORENO TOWER', '#ffd9a0'], [POINTS.POLICE_HQ, 'NCPD HQ', '#bcd4ff'],
    [POINTS.HOSPITAL, 'NOVA GENERAL', '#ffc0bd'], [POINTS.BEACH, 'NOVA BEACH', '#ffe2b0'], [POINTS.GALLERIA, 'GALLERIA', '#ffc0ee'],
    [POINTS.UNIVERSITY, 'UNIVERSITY', '#d7e2f2'],
  ];
  ctx.font = `700 ${1.15 * scale * 3.4}px "Barlow Condensed", sans-serif`;
  for (const [pt, text, col] of labels) {
    const x = tx(pt.x), y = ty(pt.z) - 24;
    ctx.fillStyle = 'rgba(6,10,15,0.62)';
    const w = ctx.measureText(text).width + 14;
    roundRect(ctx, x - w / 2, y - 12, w, 24, 6); ctx.fill();
    ctx.fillStyle = col;
    ctx.fillText(text, x, y);
  }

  // safehouses (green) and contacts (cyan)
  const dot = (pt, color, r) => {
    ctx.save(); ctx.shadowColor = color; ctx.shadowBlur = 12; ctx.fillStyle = color;
    ctx.beginPath(); ctx.arc(tx(pt.x), ty(pt.z), r, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(4,8,12,0.85)';
    ctx.beginPath(); ctx.arc(tx(pt.x), ty(pt.z), r, 0, Math.PI * 2); ctx.stroke();
  };
  dot(POINTS.HOME, '#58d68d', 7); dot(POINTS.GARAGE, '#58d68d', 7);
  dot(POINTS.DANIEL, '#67d8ff', 6); dot(POINTS.CAFE, '#67d8ff', 6);
  dot(POINTS.MERIDIAN_FIN, '#67d8ff', 5);

  // vehicles
  for (const car of game.vehicles.cars) {
    ctx.save();
    ctx.translate(tx(car.pos.x), ty(car.pos.z)); ctx.rotate(-car.heading);
    ctx.fillStyle = car.owned ? '#ffd38a' : '#f2f6f9';
    ctx.strokeStyle = 'rgba(6,10,15,0.85)'; ctx.lineWidth = 2.5;
    roundRect(ctx, -6, -10, 12, 20, 4); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  // objective
  const obj = currentObjective(game);
  if (obj) {
    const x = tx(obj.x), y = ty(obj.z);
    // pulse ring
    const t = (performance.now() % 1600) / 1600;
    ctx.strokeStyle = `rgba(255,179,71,${0.7 * (1 - t)})`;
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(x, y, 14 + t * 26, 0, Math.PI * 2); ctx.stroke();
    drawDiamond(ctx, x, y, 13, '#ffb347', 'rgba(30,18,4,0.9)', 'rgba(255,179,71,0.95)');
  }

  // player arrow
  if (game.player.mode === 'world') {
    const pose = playerMapPose(game);
    drawPlayerArrow(ctx, tx(pose.x), ty(pose.z), Math.PI - pose.yaw, 14);
  } else {
    ctx.fillStyle = '#fff';
    ctx.font = '700 26px "Barlow Condensed", sans-serif';
    ctx.fillText('INSIDE · ' + (game.player.mode === 'home' ? 'KHAN FAMILY HOME' : 'CAFÉ NOVA'), W / 2, H - 44);
  }
  ctx.restore();
}

// Human-friendly current location label for the HUD.
export function locationName(game) {
  const p = game.player;
  if (p.mode === 'home') return 'Khan Family Home';
  if (p.mode === 'cafe') return 'Café Nova';
  const pose = playerMapPose(game);
  const x = pose.x, z = pose.z;
  if (x > 131.2) return 'Nova Beach Pier';
  if (x > 121.3) return 'Nova Beach';
  if (x > 114.6) return 'Ocean Promenade';
  // nearest named point (within 26m)
  let best = null, bestD = 27;
  for (const key of Object.keys(POINTS)) {
    const pt = POINTS[key];
    if (key === 'HOME_DOOR' || key === 'HOME_CAR' || key === 'GARAGE_TOOL1' || key === 'GARAGE_TOOL2' || key === 'GARAGE_TOOL3' || key === 'DANIEL' || key === 'GARAGE_BENCH' || key === 'GARAGE_BAY' || key.startsWith('MERIDIAN') && key !== 'MERIDIAN_FIN') continue;
    const d = Math.hypot(pt.x - x, pt.z - z);
    if (d < bestD && pt.label) { bestD = d; best = pt.label; }
  }
  if (best) return best;
  if (z < -70) return 'Downtown Nova';
  if (z < -24) return 'Civic Center';
  if (z > 84) return 'Harbor District';
  if (z > 34 && x < 20) return 'Maple Heights';
  if (x > 60) return 'Marina District';
  return 'Midtown Nova';
}
