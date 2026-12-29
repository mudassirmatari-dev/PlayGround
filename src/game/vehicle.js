// Drivable vehicles: procedural low-poly cars with arcade physics, wheel spin,
// body roll, collision response and working headlights at night.
import * as THREE from 'three';
import { clamp, damp, angleDelta } from '../core/utils.js';
import { resolveCircleFiltered } from './player.js';
import { groundYAt, DRIVE_BOUNDS } from '../world/city.js';

const CAR_TYPES = {
  sedan: {
    L: 4.5, W: 1.86, clearance: 0.3, bodyH: 0.62, cabinH: 0.56, cabLen: 2.15, cabZ: -0.25, wheelR: 0.36, wheelBase: 1.38,
    maxSpeed: 24.5, accel: 10.5, brake: 22, grip: 1.0, mass: 1.0,
  },
  coupe: {
    L: 4.35, W: 1.92, clearance: 0.24, bodyH: 0.56, cabinH: 0.46, cabLen: 1.85, cabZ: -0.42, wheelR: 0.36, wheelBase: 1.32,
    maxSpeed: 28.5, accel: 13, brake: 24, grip: 1.08, mass: 0.9, spoiler: true,
  },
  taxi: {
    L: 4.65, W: 1.88, clearance: 0.3, bodyH: 0.65, cabinH: 0.6, cabLen: 2.35, cabZ: -0.2, wheelR: 0.37, wheelBase: 1.42,
    maxSpeed: 23.5, accel: 10, brake: 22, grip: 0.96, mass: 1.05, taxi: true,
  },
  suv: {
    L: 4.75, W: 1.98, clearance: 0.42, bodyH: 0.82, cabinH: 0.68, cabLen: 2.75, cabZ: -0.35, wheelR: 0.43, wheelBase: 1.45,
    maxSpeed: 22.5, accel: 9.5, brake: 21, grip: 0.9, mass: 1.25, roofRails: true,
  },
  pickup: {
    L: 5.05, W: 1.96, clearance: 0.4, bodyH: 0.74, cabinH: 0.62, cabLen: 1.95, cabZ: 0.42, wheelR: 0.42, wheelBase: 1.58,
    maxSpeed: 22, accel: 9.2, brake: 20, grip: 0.9, mass: 1.2, pickup: true,
  },
};

const CAR_SPAWNS = [
  { id: 'khan_sedan', name: 'Khan Sedan', type: 'sedan', color: 0x1f3a52, accent: 0xd6a34a, x: -46.6, z: 52.2, heading: Math.PI, owned: true },
  { id: 'nova_cab', name: 'Nova Cab', type: 'taxi', color: 0xf0b32e, accent: 0x14171c, x: 69.3, z: 2.0, heading: 0 },
  { id: 'galleria_gt', name: 'Galleria GT', type: 'coupe', color: 0xa82727, accent: 0xe8e2d6, x: -18.6, z: -8.0, heading: 0 },
  { id: 'harbor_suv', name: 'Harbor SUV', type: 'suv', color: 0x33443c, accent: 0xd9d4c6, x: 2.5, z: 62.7, heading: Math.PI / 2 },
  { id: 'dockside_pickup', name: 'Dockside Pickup', type: 'pickup', color: 0x5b6671, accent: 0x1c1f24, x: 40.6, z: 90.0, heading: 0 },
];

function buildCarMesh(def, type) {
  const T = CAR_TYPES[type];
  const { L, W, clearance, bodyH, cabinH, cabLen, cabZ, wheelR, wheelBase } = T;
  const root = new THREE.Group();
  root.name = 'car:' + def.id;
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const bodyMat = new THREE.MeshStandardMaterial({ color: def.color, metalness: 0.55, roughness: 0.32 });
  const accentMat = new THREE.MeshStandardMaterial({ color: def.accent ?? 0x1a1d22, metalness: 0.45, roughness: 0.4 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x14171c, metalness: 0.3, roughness: 0.6 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x0a1420, metalness: 0.85, roughness: 0.08, envMapIntensity: 1.4 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xcfd6dc, metalness: 0.9, roughness: 0.18 });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x0d0e10, roughness: 0.92 });
  const headMat = new THREE.MeshStandardMaterial({ color: 0xfff4d6, emissive: 0xffe2a8, emissiveIntensity: 1.7, roughness: 0.2 });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0x9c1616, emissive: 0xff2a1a, emissiveIntensity: 1.1, roughness: 0.3 });

  const addBox = (w, h, d, x, y, z, mat, rx = 0, ry = 0, rz = 0) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz, 'YXZ');
    m.castShadow = true;
    m.receiveShadow = true;
    bodyGroup.add(m);
    return m;
  };

  const baseY = clearance + bodyH / 2;
  const frontZ = L / 2;

  // main lower body
  addBox(W, bodyH, L - 0.22, 0, baseY, 0, bodyMat);
  // sill skirt
  addBox(W + 0.02, 0.16, L - 0.9, 0, clearance + 0.08, 0, darkMat);
  // hood slope
  const hoodLen = T.pickup ? 1.25 : (T.coupe ? 1.35 : 1.2);
  addBox(W * 0.94, 0.1, hoodLen, 0, clearance + bodyH + 0.02, frontZ - hoodLen / 2 - 0.08, bodyMat, 0.035);
  // trunk / rear deck for non-pickup
  if (!T.pickup) {
    const deckLen = type === 'suv' ? 0.5 : (T.coupe ? 0.85 : 0.8);
    addBox(W * 0.94, 0.1, deckLen, 0, clearance + bodyH + 0.02, -frontZ + deckLen / 2 + 0.08, bodyMat, -0.03);
  }
  // pickup bed
  if (T.pickup) {
    const bedLen = 1.95, bedZ = -frontZ + bedLen / 2 + 0.06;
    addBox(W * 0.95, 0.07, bedLen, 0, clearance + bodyH + 0.03, bedZ, darkMat);
    addBox(0.09, 0.3, bedLen, -W * 0.46, clearance + bodyH + 0.16, bedZ, bodyMat);
    addBox(0.09, 0.3, bedLen, W * 0.46, clearance + bodyH + 0.16, bedZ, bodyMat);
    addBox(W, 0.3, 0.09, 0, clearance + bodyH + 0.16, -frontZ + 0.07, bodyMat);
    addBox(W * 0.9, 0.05, 0.06, 0, clearance + bodyH + 0.2, bedZ, chromeMat);
  }

  // cabin: glass core + body roof + pillars
  const cabBaseY = clearance + bodyH + 0.06;
  const cabGlassH = cabinH * 0.78;
  addBox(W * 0.82, cabGlassH, cabLen * 0.86, 0, cabBaseY + cabGlassH / 2, cabZ, glassMat);
  // roof
  addBox(W * 0.78, 0.09, cabLen * 0.8, 0, cabBaseY + cabinH, cabZ, bodyMat);
  // pillars (A, B, C)
  for (const sx of [-1, 1]) {
    for (const pz of [-cabLen * 0.45, cabLen * 0.45]) {
      addBox(0.075, cabinH, 0.09, sx * W * 0.4, cabBaseY + cabinH / 2, cabZ + pz, bodyMat);
    }
    // B pillars
    addBox(0.06, cabinH * 0.94, 0.09, sx * W * 0.4, cabBaseY + cabinH / 2, cabZ + (type === 'suv' ? 0.15 : -0.05), darkMat);
    // sloped windscreen pillars
    addBox(0.075, cabinH * 1.02, 0.1, sx * W * 0.38, cabBaseY + cabinH * 0.48, cabZ + cabLen * 0.52, bodyMat, 0.5);
    addBox(0.075, cabinH * 1.02, 0.1, sx * W * 0.38, cabBaseY + cabinH * 0.48, cabZ - cabLen * 0.52, bodyMat, -0.42);
  }
  // beltline trim
  addBox(W * 0.86, 0.035, cabLen * 0.92, 0, cabBaseY + 0.03, cabZ, chromeMat);

  // bumpers
  addBox(W + 0.04, 0.2, 0.2, 0, clearance + 0.16, frontZ - 0.02, darkMat);
  addBox(W + 0.04, 0.2, 0.2, 0, clearance + 0.16, -frontZ + 0.02, darkMat);
  // grille
  addBox(W * 0.5, 0.17, 0.06, 0, clearance + bodyH * 0.72, frontZ - 0.09, darkMat);
  for (let i = 0; i < 3; i++) addBox(W * 0.46, 0.022, 0.07, 0, clearance + bodyH * 0.72 - 0.05 + i * 0.05, frontZ - 0.07, chromeMat);
  // headlights & taillights
  for (const sx of [-1, 1]) {
    addBox(0.34, 0.15, 0.07, sx * W * 0.34, clearance + bodyH * 0.72, frontZ - 0.06, headMat);
    addBox(0.38, 0.14, 0.07, sx * W * 0.32, clearance + bodyH * 0.72, -frontZ + 0.06, tailMat);
  }
  // number plates
  addBox(0.42, 0.12, 0.035, 0, clearance + 0.24, frontZ + 0.07, new THREE.MeshStandardMaterial({ color: 0xe9e4d4, roughness: 0.6 }));
  addBox(0.42, 0.12, 0.035, 0, clearance + 0.24, -frontZ - 0.07, new THREE.MeshStandardMaterial({ color: 0xe9e4d4, roughness: 0.6 }));
  // side mirrors
  for (const sx of [-1, 1]) addBox(0.2, 0.1, 0.12, sx * (W * 0.5 + 0.06), cabBaseY + cabGlassH * 0.72, cabZ + cabLen * 0.34, bodyMat);
  // door handles
  for (const sx of [-1, 1]) for (const pz of [cabZ + 0.15, cabZ - 0.55]) addBox(0.035, 0.035, 0.18, sx * (W * 0.5 + 0.012), baseY + bodyH * 0.3, pz, chromeMat);
  // side accent stripe
  if (def.accent !== undefined) {
    for (const sx of [-1, 1]) addBox(0.02, 0.07, L * 0.62, sx * (W * 0.5 + 0.006), baseY + 0.08, 0, accentMat);
  }
  // taxi sign
  if (T.taxi) {
    addBox(0.62, 0.22, 0.24, 0, cabBaseY + cabinH + 0.16, cabZ, new THREE.MeshStandardMaterial({ color: 0xffd45e, emissive: 0xffb347, emissiveIntensity: 0.9, roughness: 0.4 }));
    addBox(0.7, 0.04, 0.2, 0, cabBaseY + cabinH + 0.06, cabZ, darkMat);
    // checker stripe
    for (let i = 0; i < 8; i++) for (const sx of [-1, 1]) {
      if ((i + (sx > 0 ? 1 : 0)) % 2 === 0) addBox(0.022, 0.12, 0.32, sx * (W * 0.5 + 0.008), baseY - 0.02, -1.6 + i * 0.46, darkMat);
    }
  }
  if (T.spoiler) {
    addBox(W * 0.9, 0.05, 0.26, 0, clearance + bodyH + 0.22, -frontZ + 0.32, bodyMat);
    for (const sx of [-0.65, 0.65]) addBox(0.07, 0.2, 0.14, sx, clearance + bodyH + 0.12, -frontZ + 0.34, darkMat);
  }
  if (T.roofRails) {
    for (const sx of [-1, 1]) addBox(0.05, 0.05, cabLen * 0.72, sx * W * 0.32, cabBaseY + cabinH + 0.07, cabZ, chromeMat);
  }
  // roof antenna
  addBox(0.02, 0.34, 0.02, 0, cabBaseY + cabinH + 0.2, cabZ - cabLen * 0.34, darkMat, -0.25);

  // wheels
  const wheels = [];
  const steerWheels = [];
  const tireGeo = new THREE.CylinderGeometry(wheelR, wheelR, 0.26, 16);
  tireGeo.rotateZ(Math.PI / 2);
  const rimGeo = new THREE.CylinderGeometry(wheelR * 0.58, wheelR * 0.58, 0.275, 10);
  rimGeo.rotateZ(Math.PI / 2);
  const rimMat = type === 'coupe' ? chromeMat : new THREE.MeshStandardMaterial({ color: 0x9aa1a8, metalness: 0.7, roughness: 0.35 });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const wg = new THREE.Group();
    wg.position.set(sx * (W / 2 - 0.1), wheelR, sz * wheelBase);
    const tire = new THREE.Mesh(tireGeo, tireMat);
    tire.castShadow = true;
    const rim = new THREE.Mesh(rimGeo, rimMat);
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.285, 0.06, wheelR * 1.02), darkMat);
    const spoke2 = new THREE.Mesh(new THREE.BoxGeometry(0.285, wheelR * 1.02, 0.06), darkMat);
    wg.add(tire, rim, spoke, spoke2);
    root.add(wg);
    wheels.push(wg);
    if (sz > 0) steerWheels.push(wg);
  }
  // wheel arch flares (dark boxes over wheels)
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    addBox(0.06, wheelR * 1.25, wheelR * 2.5, sx * (W / 2 + 0.01), wheelR + 0.04, sz * wheelBase, darkMat);
  }

  // headlight beam (only the active car shows it)
  const spot = new THREE.SpotLight(0xffe8bd, 55, 36, 0.48, 0.55, 1.4);
  spot.position.set(0, clearance + bodyH * 0.7, frontZ - 0.2);
  spot.target.position.set(0, 0.25, frontZ + 12);
  spot.visible = false;
  root.add(spot, spot.target);

  // soft blob shadow under the car
  const blob = new THREE.Mesh(
    new THREE.PlaneGeometry(W + 0.8, L + 0.6),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.32, depthWrite: false }),
  );
  blob.rotation.x = -Math.PI / 2;
  blob.position.y = 0.035;
  root.add(blob);

  root.userData.wheels = wheels;
  root.userData.steerWheels = steerWheels;
  root.userData.bodyGroup = bodyGroup;
  root.userData.spot = spot;
  root.userData.blob = blob;
  return root;
}

export class VehicleManager {
  constructor(scene, audio) {
    this.scene = scene;
    this.audio = audio;
    this.cars = [];
    this.byId = {};
    this.active = null;
    this._parkedColliders = [];
    this._dirtyColliders = true;
    this._crashCooldown = 0;
    for (const def of CAR_SPAWNS) this.spawn(def);
  }

  spawn(def) {
    const T = CAR_TYPES[def.type];
    const mesh = buildCarMesh(def, def.type);
    this.scene.add(mesh);
    const car = {
      ...def, T, mesh,
      pos: new THREE.Vector3(def.x, groundYAt(def.x, def.z), def.z),
      heading: def.heading ?? 0,
      speed: 0, steer: 0, wheelSpin: 0,
      home: { x: def.x, z: def.z, heading: def.heading ?? 0 },
      radius: 1.18,
      halfL: T.L / 2, halfW: T.W / 2 + 0.08,
    };
    this._syncMesh(car, 0);
    this.cars.push(car);
    this.byId[car.id] = car;
    return car;
  }

  resetAll() {
    for (const car of this.cars) {
      car.pos.set(car.home.x, groundYAt(car.home.x, car.home.z), car.home.z);
      car.heading = car.home.heading;
      car.speed = 0; car.steer = 0;
      this._syncMesh(car, 0);
    }
    this.active = null;
    this._dirtyColliders = true;
  }

  serialize() {
    return this.cars.map((c) => ({ id: c.id, x: +c.pos.x.toFixed(2), z: +c.pos.z.toFixed(2), heading: +c.heading.toFixed(3) }));
  }

  restore(list) {
    if (!Array.isArray(list)) return;
    for (const s of list) {
      const c = this.byId[s.id];
      if (!c) continue;
      c.pos.set(s.x, groundYAt(s.x, s.z), s.z);
      c.heading = s.heading;
      c.speed = 0; c.steer = 0;
      this._syncMesh(c, 0);
    }
    this._dirtyColliders = true;
  }

  setActive(car) {
    if (this.active === car) return;
    if (this.active) {
      this.active.mesh.userData.spot.visible = false;
      this.active.speed = 0;
    }
    this.active = car;
    if (car) {
      car.speed = 0;
      car.steer = 0;
      this.audio.startEngine();
    } else {
      this.audio.stopEngine();
    }
    this._dirtyColliders = true;
  }

  nearest(x, z, maxDist = 2.6, exclude = null) {
    let best = null, bestD = maxDist;
    for (const c of this.cars) {
      if (c === exclude) continue;
      // measure to car footprint (closest point on oriented box approximated by circle)
      const d = Math.hypot(c.pos.x - x, c.pos.z - z) - 1.1;
      if (d < bestD) { bestD = d; best = c; }
    }
    return best;
  }

  get vehicleColliders() {
    if (this._dirtyColliders || this._parkedColliders.length !== this.cars.length - (this.active ? 1 : 0)) {
      this._dirtyColliders = false;
      this._parkedColliders = [];
      for (const c of this.cars) {
        if (c === this.active) continue;
        // oriented-ish AABB: expand along heading using box extents
        const s = Math.abs(Math.sin(c.heading)), co = Math.abs(Math.cos(c.heading));
        const hx = c.halfW * co + c.halfL * s;
        const hz = c.halfW * s + c.halfL * co;
        this._parkedColliders.push({
          minX: c.pos.x - hx, maxX: c.pos.x + hx, minZ: c.pos.z - hz, maxZ: c.pos.z + hz,
          minY: c.pos.y, maxY: c.pos.y + 1.5, tag: 'vehicle', car: c,
        });
      }
    }
    return this._parkedColliders;
  }

  update(dt, input, game, nightFactor) {
    const car = this.active;
    this._crashCooldown = Math.max(0, this._crashCooldown - dt);
    if (car) {
      this._drive(car, dt, input, game);
      car.mesh.userData.spot.visible = nightFactor > 0.25;
    }
    // idle cars keep grounded
    for (const c of this.cars) {
      if (c === car) continue;
      const gy = groundYAt(c.pos.x, c.pos.z);
      if (Math.abs(c.pos.y - gy) > 0.002) { c.pos.y = damp(c.pos.y, gy, 12, dt); c.mesh.position.y = c.pos.y; }
    }
  }

  _drive(car, dt, input, game) {
    const T = car.T;
    const frozen = !!game.inputFrozen;
    const throttle = !frozen && input.down('forward');
    const brake = !frozen && input.down('back');
    const hand = !frozen && input.down('handbrake');
    const steerIn = frozen ? 0 : ((input.down('right') ? 1 : 0) - (input.down('left') ? 1 : 0));
    const speed = car.speed;

    // longitudinal
    let v = car.speed;
    const prevV = v;
    if (throttle) {
      if (v < -0.4) v = Math.min(0, v + T.brake * dt);
      else v += T.accel * dt * (1 - Math.pow(clamp(v / T.maxSpeed, 0, 1), 1.6) * 0.85);
    }
    if (brake) {
      if (v > 0.4) v = Math.max(0, v - T.brake * dt);
      else v -= T.accel * 0.72 * dt * (1 - clamp(-v / 8.5, 0, 1) * 0.85);
    }
    if (!throttle && !brake) {
      const drag = (1.25 + 0.028 * v * v) * dt;
      if (Math.abs(v) <= drag) v = 0; else v -= Math.sign(v) * drag;
    }
    if (hand) {
      const hb = 26 * dt;
      if (Math.abs(v) <= hb) v = 0; else v -= Math.sign(v) * hb;
    }
    // off-road / sand drag
    if (car.pos.x > 115.4) v *= Math.exp(-0.9 * dt);
    v = clamp(v, -8.5, T.maxSpeed);
    car.speed = v;

    // steering (less lock at speed)
    const speedFrac = Math.min(1, Math.abs(v) / T.maxSpeed);
    const maxSteer = 0.58 * (1 - 0.56 * speedFrac);
    const steerTarget = steerIn * maxSteer;
    car.steer = damp(car.steer, steerTarget, steerIn ? 7.5 : 9.5, dt);

    // yaw
    if (Math.abs(v) > 0.05) {
      const wheelBase = T.wheelBase * 2;
      let yawRate = (v / wheelBase) * Math.tan(car.steer);
      if (hand && Math.abs(v) > 4) yawRate *= 1.35; // handbrake slide
      car.heading += yawRate * dt;
    }
    // integrate position
    const fwdX = Math.sin(car.heading), fwdZ = Math.cos(car.heading);
    car.pos.x += fwdX * v * dt;
    car.pos.z += fwdZ * v * dt;

    // collision against the city
    const px = car.pos.x, pz = car.pos.z;
    const hit = resolveCircleFiltered(car.pos, car.radius, game.world.colliders, car.pos.y, 1.7);
    // parked cars
    if (game.vehicleColliders && game.vehicleColliders.length) {
      resolveCircleFiltered(car.pos, car.radius * 0.95, game.vehicleColliders.filter((c) => c.car !== car), car.pos.y, 1.7);
    }
    // world limits
    car.pos.x = clamp(car.pos.x, DRIVE_BOUNDS.minX + 0.6, DRIVE_BOUNDS.maxX - 0.6);
    car.pos.z = clamp(car.pos.z, DRIVE_BOUNDS.minZ + 0.8, DRIVE_BOUNDS.maxZ - 0.8);
    const movedX = car.pos.x - px, movedZ = car.pos.z - pz;
    const intended = Math.hypot(fwdX * v * dt, fwdZ * v * dt);
    const actual = Math.hypot(movedX, movedZ);
    if (intended > 1e-4) {
      const ratio = actual / intended;
      if (ratio < 0.82 || hit) {
        const impact = Math.abs(v);
        if (impact > 1.2) {
          car.speed = v * (ratio < 0.4 ? -0.16 : 0.35);
          if (impact > 4 && this._crashCooldown <= 0) {
            game.audio.crash();
            game.camera.addShake(Math.min(0.5, impact * 0.03));
            this._crashCooldown = 0.5;
            if (impact > 7) game.onCrash?.(car, impact);
          }
        } else {
          car.speed = v * 0.5;
        }
        car.steer *= 0.8;
      }
    }

    // vertical follow
    const gy = groundYAt(car.pos.x, car.pos.z);
    car.pos.y = damp(car.pos.y, gy, 16, dt);

    // stats + audio
    const dist = actual;
    if (dist > 0) game.stats.driveMeters += dist;
    this.audio.setEngine(Math.min(1, Math.abs(car.speed) / T.maxSpeed) + (throttle ? 0.06 : 0), throttle || brake);

    // visuals
    car.wheelSpin += (car.speed / T.wheelR) * dt;
    this._syncMesh(car, dt, { throttle, brake, prevV, hand });
  }

  _syncMesh(car, dt, drive = null) {
    const { mesh } = car;
    const ud = mesh.userData;
    mesh.position.copy(car.pos);
    mesh.rotation.y = car.heading;
    for (const w of ud.wheels) w.rotation.x = car.wheelSpin;
    for (const w of ud.steerWheels) w.rotation.y = car.steer * 0.95;
    const body = ud.bodyGroup;
    if (dt > 0 && drive) {
      const accel = (car.speed - drive.prevV) / Math.max(dt, 0.001);
      body.rotation.z = damp(body.rotation.z, -car.steer * Math.min(1, Math.abs(car.speed) / 18) * 0.11, 8, dt);
      body.rotation.x = damp(body.rotation.x, clamp(-accel * 0.006, -0.045, 0.055), 8, dt);
      body.position.y = damp(body.position.y, Math.abs(car.speed) > 0.2 ? Math.sin(performance.now() * 0.012 + car.speed) * 0.004 : 0, 6, dt);
    } else {
      body.rotation.z = 0; body.rotation.x = 0; body.position.y = 0;
    }
    ud.blob.visible = true;
  }

  // Where the player should stand when leaving a car.
  exitSpot(car, colliders) {
    const side = 1; // left side (driver side)
    const rx = Math.cos(car.heading) * 1.55 * side;
    const rz = -Math.sin(car.heading) * 1.55 * side;
    let x = car.pos.x + rx, z = car.pos.z + rz;
    if (Math.abs(rx) < 0.01 && Math.abs(rz) < 0.01) { x = car.pos.x; z = car.pos.z + 1.5; }
    // nudge away from colliders
    const p = { x, z };
    resolveCircleFiltered(p, 0.5, colliders, groundYAt(p.x, p.z), 1.78);
    return { x: p.x, z: p.z };
  }
}

export { CAR_SPAWNS, CAR_TYPES };
