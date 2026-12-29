// Third-person player controller: movement, collisions, stamina, jumping.
import * as THREE from 'three';
import { clamp, damp, angleDelta } from '../core/utils.js';
import { createCharacter, CHARACTER_PRESETS } from './character.js';
import { groundYAt, CITY, WALK_BOUNDS } from '../world/city.js';
import { HOME_BOUNDS, CAFE_BOUNDS, HOME_ORIGIN, CAFE_ORIGIN } from '../world/layout.js';

const WALK_SPEED = 2.65;
const RUN_SPEED = 5.25;
const STEP_UP = 0.32;
const PLAYER_RADIUS = 0.36;
const PLAYER_HEIGHT = 1.78;

// Circle vs AABB colliders, filtered by vertical overlap so we can walk under
// bridges and don't get caught on collars of things far above / below us.
export function resolveCircleFiltered(pos, radius, colliders, feetY, height, stepUp = STEP_UP) {
  let hit = false;
  for (let iter = 0; iter < 2; iter++) {
    for (let i = 0; i < colliders.length; i++) {
      const c = colliders[i];
      const cMinY = c.minY ?? 0, cMaxY = c.maxY ?? 50;
      if (cMaxY < feetY + stepUp) continue;
      if (cMinY > feetY + height) continue;
      const cx = clamp(pos.x, c.minX, c.maxX);
      const cz = clamp(pos.z, c.minZ, c.maxZ);
      let dx = pos.x - cx, dz = pos.z - cz;
      const d2 = dx * dx + dz * dz;
      if (d2 >= radius * radius) continue;
      hit = true;
      if (d2 > 1e-8) {
        const d = Math.sqrt(d2);
        const push = radius - d;
        pos.x += (dx / d) * push;
        pos.z += (dz / d) * push;
      } else {
        const left = pos.x - c.minX, right = c.maxX - pos.x;
        const top = pos.z - c.minZ, bottom = c.maxZ - pos.z;
        const m = Math.min(left, right, top, bottom);
        if (m === left) pos.x = c.minX - radius;
        else if (m === right) pos.x = c.maxX + radius;
        else if (m === top) pos.z = c.minZ - radius;
        else pos.z = c.maxZ + radius;
      }
    }
    if (!hit) break;
  }
  return hit;
}

export class Player {
  constructor(scene) {
    this.rig = createCharacter(CHARACTER_PRESETS.aryan, { name: 'Aryan Khan' });
    this.mesh = this.rig.group;
    scene.add(this.mesh);
    this.pos = new THREE.Vector3(-51, 0.16, 51.2);
    this.velX = 0; this.velZ = 0; this.vy = 0;
    this.yaw = Math.PI; // facing house (-z)
    this.grounded = true;
    this.mode = 'world'; // 'world' | 'home' | 'cafe'
    this.inVehicle = null;
    this.stepAccum = 0;
    this.speed = 0;
    this.sprinting = false;
    this.exhausted = false;
    this._tmp = { x: 0, z: 0 };
  }

  placeAt(x, z, mode = 'world') {
    const y = mode === 'world' ? groundYAt(x, z) : (mode === 'home' ? HOME_ORIGIN.y : CAFE_ORIGIN.y);
    this.pos.set(x, y, z);
    this.velX = this.velZ = this.vy = 0;
    this.grounded = true;
    this.mode = mode;
    this.inVehicle = null;
    this.mesh.visible = true;
    this.syncMesh(0);
  }

  get radius() { return PLAYER_RADIUS; }

  syncMesh(dt) {
    this.mesh.position.copy(this.pos);
    this.mesh.rotation.y = this.yaw;
    void dt;
  }

  update(dt, input, camYaw, game) {
    const frozen = !!game.inputFrozen;
    const axes = frozen ? { x: 0, y: 0, mag: 0 } : input.moveAxes();
    const st = game.state;

    // ---------- speed & stamina ----------
    const wantsRun = !frozen && input.down('run') && axes.mag > 0.15;
    if (st.stamina <= 0.5) this.exhausted = true;
    if (this.exhausted && st.stamina > 18) this.exhausted = false;
    this.sprinting = wantsRun && !this.exhausted;
    const maxSpd = this.sprinting ? RUN_SPEED : WALK_SPEED;
    // camera right vector is (-cos(yaw), 0, sin(yaw)) in this handedness
    const wishX = (Math.sin(camYaw) * axes.y - Math.cos(camYaw) * axes.x);
    const wishZ = (Math.cos(camYaw) * axes.y + Math.sin(camYaw) * axes.x);
    const targetVX = wishX * maxSpd;
    const targetVZ = wishZ * maxSpd;
    const accel = this.grounded ? 15 : 4.5;
    this.velX = damp(this.velX, targetVX, accel, dt);
    this.velZ = damp(this.velZ, targetVZ, accel, dt);
    if (Math.abs(this.velX) < 0.01) this.velX = 0;
    if (Math.abs(this.velZ) < 0.01) this.velZ = 0;

    if (this.sprinting && Math.hypot(this.velX, this.velZ) > 1.5) {
      st.stamina = Math.max(0, st.stamina - 12.5 * dt);
      game.stats.runMeters += Math.hypot(this.velX, this.velZ) * dt;
    } else {
      st.stamina = Math.min(100, st.stamina + (this.grounded ? 17 : 5) * dt);
    }

    // ---------- jump ----------
    if (!frozen && this.grounded && input.wasPressed('jump')) {
      this.vy = 6.35;
      this.grounded = false;
      game.audio.jump();
    }

    // ---------- horizontal move + collisions ----------
    const prevX = this.pos.x, prevZ = this.pos.z;
    this.pos.x += this.velX * dt;
    this.pos.z += this.velZ * dt;

    if (this.mode === 'world') {
      const cols = game.world.colliders;
      resolveCircleFiltered(this.pos, PLAYER_RADIUS, cols, this.pos.y, PLAYER_HEIGHT);
      // extra dynamic colliders (parked / stopped vehicles)
      if (game.vehicleColliders && game.vehicleColliders.length) {
        resolveCircleFiltered(this.pos, PLAYER_RADIUS, game.vehicleColliders, this.pos.y, PLAYER_HEIGHT);
      }
      this._clampWorld();
    } else {
      const room = this.mode === 'home' ? game.interiors.home : game.interiors.cafe;
      resolveCircleFiltered(this.pos, PLAYER_RADIUS, room.colliders, this.pos.y, PLAYER_HEIGHT);
      const b = room.bounds, o = room.origin, m = 0.38;
      this.pos.x = clamp(this.pos.x, o.x + b.minX + m, o.x + b.maxX - m);
      this.pos.z = clamp(this.pos.z, o.z + b.minZ + m, o.z + b.maxZ - m);
    }
    // If collision ate our motion, kill the velocity component into the wall (prevents jitter + moonwalking).
    const movedX = this.pos.x - prevX, movedZ = this.pos.z - prevZ;
    if (dt > 0.0001) {
      const mx = movedX / dt, mz = movedZ / dt;
      if (Math.abs(mx) < Math.abs(this.velX) * 0.5) this.velX = mx;
      if (Math.abs(mz) < Math.abs(this.velZ) * 0.5) this.velZ = mz;
    }

    // ---------- vertical ----------
    let floorY;
    if (this.mode === 'world') floorY = groundYAt(this.pos.x, this.pos.z);
    else floorY = (this.mode === 'home' ? HOME_ORIGIN : CAFE_ORIGIN).y;

    if (this.grounded) {
      const diff = floorY - this.pos.y;
      if (diff > 0.42) {
        // wall-like step too high: keep old height and nudge back
        this.pos.y += 0;
      } else if (Math.abs(diff) <= 0.42) {
        this.pos.y = Math.abs(diff) < 0.02 ? floorY : damp(this.pos.y, floorY, 24, dt);
      }
    } else {
      this.vy -= 18.5 * dt;
      this.pos.y += this.vy * dt;
      if (this.pos.y <= floorY) {
        this.pos.y = floorY;
        this.vy = 0;
        this.grounded = true;
        game.audio.land();
        game.fx.landPuff?.(this.pos);
      }
    }

    // ---------- facing & animation ----------
    const planar = Math.hypot(this.velX, this.velZ);
    this.speed = planar;
    const inputMag = Math.hypot(wishX, wishZ);
    if (inputMag > 0.1 && !frozen) {
      const targetYaw = Math.atan2(wishX, wishZ);
      this.yaw += angleDelta(this.yaw, targetYaw) * (1 - Math.exp(-12 * dt));
    } else if (planar > 0.4) {
      const targetYaw = Math.atan2(this.velX, this.velZ);
      this.yaw += angleDelta(this.yaw, targetYaw) * (1 - Math.exp(-10 * dt));
    }
    this.syncMesh(dt);
    const moving = planar > 0.25;
    this.rig.update(dt, { speed: moving ? planar : 0, maxSpeed: RUN_SPEED, grounded: this.grounded });

    // footsteps
    if (this.grounded && moving) {
      this.stepAccum += planar * dt;
      const stride = this.sprinting ? 2.15 : 1.55;
      if (this.stepAccum > stride) {
        this.stepAccum = 0;
        game.audio.footstep(this.sprinting, this.mode, this.pos);
      }
      game.stats.walkMeters += planar * dt;
    } else {
      this.stepAccum = Math.min(this.stepAccum, 1.0);
    }
  }

  _clampWorld() {
    this.pos.x = clamp(this.pos.x, WALK_BOUNDS.minX, WALK_BOUNDS.maxX);
    this.pos.z = clamp(this.pos.z, WALK_BOUNDS.minZ, WALK_BOUNDS.maxZ);
    // pier corridor: only the pier deck may extend past the promenade wall
    const p = CITY.pier;
    if (this.pos.x > 130.45) {
      const onPierZ = this.pos.z > p.minZ + 0.55 && this.pos.z < p.maxZ - 0.55;
      if (!onPierZ) this.pos.x = 130.45;
      else this.pos.x = Math.min(this.pos.x, p.maxX - 0.35);
    }
  }

  // nearest free standing spot around a point (used when exiting a vehicle)
  findFreeSpot(x, z, colliders, radius = PLAYER_RADIUS) {
    const offsets = [[0, 0], [1.7, 0], [-1.7, 0], [0, 1.7], [0, -1.7], [1.6, 1.6], [-1.6, 1.6], [1.6, -1.6], [-1.6, -1.6], [2.6, 0], [-2.6, 0], [0, 2.6], [0, -2.6]];
    for (const [ox, oz] of offsets) {
      const p = { x: x + ox, z: z + oz };
      const before = { x: p.x, z: p.z };
      resolveCircleFiltered(p, radius + 0.05, colliders, groundYAt(p.x, p.z), PLAYER_HEIGHT);
      if (Math.hypot(p.x - before.x, p.z - before.z) < 0.05) {
        // also make sure not inside a vehicle / block edge
        if (Math.abs(p.x) < 113.5 || (p.x > 115.4 && p.x < 121.0)) {
          const bi = Math.round((p.x + 88) / 44), bj = Math.round((p.z + 88) / 44);
          if (bi >= 0 && bi < 5 && bj >= 0 && bj < 5) {
            const bx = -88 + bi * 44, bz = -88 + bj * 44;
            if (Math.abs(p.x - bx) < 16.4 && Math.abs(p.z - bz) < 16.4) continue;
          }
          return { x: p.x, z: p.z };
        }
      }
    }
    return null;
  }
}
