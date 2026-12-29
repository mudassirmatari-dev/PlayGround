// Third-person orbit / follow camera with collision avoidance.
import * as THREE from 'three';
import { clamp, damp, angleDelta, rayCollidersDistance } from '../core/utils.js';

export class GameCamera {
  constructor(camera, input) {
    this.camera = camera;
    this.input = input;
    this.yaw = Math.PI;       // start looking north (toward the Khan house)
    this.pitch = 0.2;
    this.curDist = 4.6;
    this.desiredDist = 4.6;
    this.zoomBias = 0;
    this.fov = 58;
    this.target = new THREE.Vector3(-51, 1.8, 51);
    this.look = new THREE.Vector3();
    this.shake = 0;
    this.lookIdle = 10;
    this.everMoved = false;
    this._f = new THREE.Vector3();
    this._p = new THREE.Vector3();
    this._t = new THREE.Vector3();
    this.mode = 'foot';
    this.cinematic = false;
  }

  addShake(amount) {
    this.shake = Math.min(1.2, this.shake + amount);
  }

  setYawPitch(yaw, pitch) {
    this.yaw = yaw;
    this.pitch = clamp(pitch, -0.35, 1.1);
    this.lookIdle = 0;
  }

  snapTo(targetPos, yaw) {
    this.target.copy(targetPos);
    if (yaw !== undefined) this.yaw = yaw;
    this.curDist = this.desiredDist;
  }

  update(dt, opts) {
    const { targetPos, targetYaw, mode = 'foot', colliders, floorY = 0, speed = 0, speedFrac = 0, state } = opts;
    this.mode = mode;
    const inp = this.input;
    const look = inp.consumeLook();
    const sensBase = inp.touchMode ? 0.0052 : 0.0023;
    const sens = sensBase * (state?.sens ?? 1);
    const dx = look.dx * sens;
    const dy = look.dy * sens * (inp.invertY ? -1 : 1);
    const looking = Math.abs(look.dx) + Math.abs(look.dy) > 1.2;
    if (looking) {
      this.yaw -= dx;
      this.pitch = clamp(this.pitch + dy, mode === 'drive' ? -0.22 : -0.38, mode === 'drive' ? 0.95 : 1.08);
      this.lookIdle = 0;
      this.everMoved = true;
    } else {
      this.lookIdle += dt;
    }
    if (this.everMoved) this.yaw = ((this.yaw + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;

    const zoom = inp.consumeZoom();
    this.zoomBias = clamp(this.zoomBias + zoom * 0.6, -1.8, 4.2);

    // while driving the camera eases back behind the car when the player isn't looking around
    if (mode === 'drive' && targetYaw !== undefined && this.lookIdle > 0.85) {
      const d = angleDelta(this.yaw, targetYaw);
      this.yaw += d * (1 - Math.exp(-2.4 * dt));
      if (this.pitch < 0.12) this.pitch = damp(this.pitch, 0.2, 2.5, dt);
    }
    if (mode === 'drive' && targetYaw !== undefined && !inp.touchMode && this.lookIdle > 0.4 && Math.abs(angleDelta(this.yaw, targetYaw)) > 0.5) {
      // keyboard players expect the camera to follow the car; gently recenter
      this.yaw += angleDelta(this.yaw, targetYaw) * (1 - Math.exp(-1.6 * dt));
    }

    let baseDist = mode === 'drive' ? 7.4 : 4.5;
    if (mode === 'foot' && state?.inInterior) baseDist = 3.9;
    const desired = clamp(baseDist + this.zoomBias, 2.4, 11.5);
    this.desiredDist = desired;

    // smooth target
    const yOff = mode === 'drive' ? 1.55 : 1.5;
    this._t.set(targetPos.x, targetPos.y + yOff, targetPos.z);
    const lerpK = 1 - Math.exp(-(mode === 'drive' ? 11 : 16) * dt);
    if (this.target.distanceToSquared(this._t) > 100) this.target.copy(this._t);
    else this.target.lerp(this._t, lerpK);

    const cp = Math.cos(this.pitch), sp = Math.sin(this.pitch);
    this._f.set(Math.sin(this.yaw) * cp, -sp, Math.cos(this.yaw) * cp);
    // backward direction
    const bx = -this._f.x, by = -this._f.y, bz = -this._f.z;

    let allowed = desired;
    if (colliders && colliders.length) {
      const hit = rayCollidersDistance(this.target.x, this.target.y, this.target.z, bx, by, bz, colliders, desired + 0.45);
      if (hit < desired + 0.4) allowed = Math.max(0.8, hit - 0.3);
    }
    // keep the camera inside small interior rooms (no seeing through walls)
    const rb = state?.roomBounds;
    if (rb) {
      let maxT = allowed;
      if (bx > 1e-4) maxT = Math.min(maxT, (rb.maxX - 0.28 - this.target.x) / bx);
      else if (bx < -1e-4) maxT = Math.min(maxT, (rb.minX + 0.28 - this.target.x) / bx);
      if (bz > 1e-4) maxT = Math.min(maxT, (rb.maxZ - 0.28 - this.target.z) / bz);
      else if (bz < -1e-4) maxT = Math.min(maxT, (rb.minZ + 0.28 - this.target.z) / bz);
      allowed = Math.min(allowed, Math.max(0.75, maxT));
    }
    // floor clamp
    const lowY = floorY + 0.28;
    if (this.target.y + by * allowed < lowY) {
      const t = (this.target.y - lowY) / Math.max(0.001, -by);
      allowed = Math.min(allowed, Math.max(0.6, t));
    }
    if (allowed < this.curDist) this.curDist = damp(this.curDist, allowed, 22, dt);
    else this.curDist = damp(this.curDist, allowed, 3.2, dt);
    if (this.curDist < 0.5) this.curDist = 0.5;

    this._p.set(this.target.x + bx * this.curDist, this.target.y + by * this.curDist, this.target.z + bz * this.curDist);
    if (this._p.y < lowY) this._p.y = lowY;

    // camera shake
    if (this.shake > 0.001) {
      const s = this.shake * 0.12;
      this._p.x += (Math.random() - 0.5) * s;
      this._p.y += (Math.random() - 0.5) * s;
      this.shake = Math.max(0, this.shake - dt * 2.8);
    }
    this.camera.position.copy(this._p);
    this.look.copy(this.target).addScaledVector(this._f, 0.4);
    this.camera.lookAt(this.look);

    // FOV
    let targetFov = mode === 'drive' ? 64 + 10 * clamp(speedFrac, 0, 1) : 58 + (state?.sprinting ? 3 : 0);
    this.fov = damp(this.fov, targetFov, 4, dt);
    if (Math.abs(this.camera.fov - this.fov) > 0.01) {
      this.camera.fov = this.fov;
      this.camera.updateProjectionMatrix();
    }
  }
}
