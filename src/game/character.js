// Procedural low-poly humanoid rig used for the player and all NPCs.
import * as THREE from 'three';
import { clamp, damp, lerp } from '../core/utils.js';

const matCache = new Map();
function mat(hex, opts = {}) {
  const key = hex + '|' + (opts.roughness ?? 0.86) + '|' + (opts.metal ?? 0) + '|' + (opts.emissive ?? '');
  let m = matCache.get(key);
  if (!m) {
    m = new THREE.MeshStandardMaterial({
      color: hex, roughness: opts.roughness ?? 0.86, metalness: opts.metal ?? 0,
      emissive: opts.emissive ?? 0x000000, emissiveIntensity: opts.emissiveIntensity ?? 0,
    });
    matCache.set(key, m);
  }
  return m;
}

function part(geo, material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, material);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = false;
  return m;
}

export const SKINS = ['#b47b55', '#8d5a3c', '#d6a27c', '#6f4a32', '#c68e66', '#e3b38d', '#9c6a48'];
export const HAIRS = ['#14100e', '#221813', '#3a2a1c', '#0e0e10', '#5a4632', '#1a1a1f', '#6b6560'];

export const CHARACTER_PRESETS = {
  aryan: { skin: '#b47b55', hair: '#14100e', jacket: '#203247', shirt: '#cfc7b6', pants: '#2b3644', shoes: '#e7e2d6', accent: '#ffb347', sleeve: '#203247', collar: '#182536' },
  daniel: { skin: '#9c6a48', hair: '#17120f', jacket: '#3c5a4a', shirt: '#2a2d33', pants: '#3c3f46', shoes: '#2a2420', accent: '#d9a14a', cap: '#2f4a3d', sleeve: '#3c5a4a' },
  sara: { skin: '#d6a27c', hair: '#2a1c14', jacket: '#8a3b3b', shirt: '#f0e7db', pants: '#2a3140', shoes: '#3a2c25', accent: '#ffd38a', longHair: true, scarf: '#e0b25c', sleeve: '#8a3b3b' },
  marcus: { skin: '#6f4a32', hair: '#14100e', jacket: '#6b4a2f', shirt: '#e8e1d2', pants: '#2d3038', shoes: '#1e1a17', accent: '#ffb347', bald: false, flatCap: '#4a3623', sleeve: '#6b4a2f' },
  victor: { skin: '#d0a07a', hair: '#7f7c78', jacket: '#17191e', shirt: '#f4f1ea', pants: '#15171c', shoes: '#0e0e10', accent: '#b7934a', tie: '#8c2f2f', sleeve: '#17191e', lapel: '#242830' },
  rao: { skin: '#a06d4a', hair: '#1b1512', jacket: '#4a5366', shirt: '#d7dce2', pants: '#252a34', shoes: '#17181b', accent: '#8fb3e8', moustache: true, sleeve: '#4a5366' },
  guard: { skin: '#c68e66', hair: '#15110f', jacket: '#1b1e25', shirt: '#e9e6df', pants: '#191b20', shoes: '#0c0c0e', accent: '#4a5366', sleeve: '#1b1e25', noFaceDetail: false },
};

export function createCharacter(preset = {}, opts = {}) {
  const p = typeof preset === 'string' ? { ...CHARACTER_PRESETS.aryan } : { ...preset };
  const scale = opts.scale || 1;
  const skinM = mat(p.skin || '#b47b55');
  const hairM = mat(p.hair || '#14100e', { roughness: 0.95 });
  const jacketM = mat(p.jacket || '#25303e', { roughness: 0.82 });
  const shirtM = mat(p.shirt || '#d8d2c4');
  const pantsM = mat(p.pants || '#2c3440', { roughness: 0.9 });
  const shoesM = mat(p.shoes || '#e9e4d8', { roughness: 0.7 });
  const accentM = mat(p.accent || '#ffb347', { roughness: 0.6 });

  const group = new THREE.Group();
  group.name = opts.name || 'character';
  const body = new THREE.Group();
  group.add(body);

  // ---- torso -----------------------------------------------------------
  const torso = new THREE.Group();
  body.add(torso);
  // hips
  torso.add(part(new THREE.BoxGeometry(0.36, 0.2, 0.24), pantsM, 0, 0.96, 0));
  // jacket body (slightly tapered look via two overlapping boxes)
  const chest = part(new THREE.BoxGeometry(0.46, 0.42, 0.27), jacketM, 0, 1.27, 0);
  torso.add(chest);
  torso.add(part(new THREE.BoxGeometry(0.42, 0.14, 0.255), jacketM, 0, 1.045, 0));
  // shirt V / open jacket front
  if (!p.tie) {
    torso.add(part(new THREE.BoxGeometry(0.15, 0.4, 0.03), shirtM, 0, 1.27, 0.14));
    torso.add(part(new THREE.BoxGeometry(0.17, 0.05, 0.035), jacketM, -0.085, 1.225, 0.15, 0));
  } else {
    torso.add(part(new THREE.BoxGeometry(0.17, 0.42, 0.03), shirtM, 0, 1.27, 0.138));
    torso.add(part(new THREE.BoxGeometry(0.055, 0.34, 0.035), mat(p.tie, { roughness: 0.7 }), 0, 1.25, 0.152));
    // lapels
    const lapM = mat(p.lapel || p.jacket, { roughness: 0.7 });
    const lapL = part(new THREE.BoxGeometry(0.07, 0.32, 0.035), lapM, -0.1, 1.3, 0.15);
    lapL.rotation.z = -0.24;
    const lapR = part(new THREE.BoxGeometry(0.07, 0.32, 0.035), lapM, 0.1, 1.3, 0.15);
    lapR.rotation.z = 0.24;
    torso.add(lapL, lapR);
    // dark button line
    torso.add(part(new THREE.BoxGeometry(0.025, 0.46, 0.035), mat('#0d0e11'), 0, 1.16, 0.155));
  }
  // jacket hem + zip accent + pockets
  torso.add(part(new THREE.BoxGeometry(0.47, 0.045, 0.28), accentM, 0, 1.075, 0));
  torso.add(part(new THREE.BoxGeometry(0.1, 0.045, 0.03), accentM, -0.26, 1.4, 0.02));
  torso.add(part(new THREE.BoxGeometry(0.1, 0.045, 0.03), accentM, 0.26, 1.4, 0.02));
  // collar
  torso.add(part(new THREE.BoxGeometry(0.34, 0.07, 0.3), mat(p.collar || p.jacket, { roughness: 0.82 }), 0, 1.5, -0.005));

  // backpack for Aryan (optional)
  if (p.backpack) {
    const bpM = mat(p.backpack, { roughness: 0.85 });
    torso.add(part(new THREE.BoxGeometry(0.34, 0.42, 0.16), bpM, 0, 1.25, -0.21));
    torso.add(part(new THREE.BoxGeometry(0.26, 0.16, 0.06), bpM, 0, 1.17, -0.31));
    torso.add(part(new THREE.BoxGeometry(0.06, 0.45, 0.3), bpM, -0.17, 1.3, -0.04));
    torso.add(part(new THREE.BoxGeometry(0.06, 0.45, 0.3), bpM, 0.17, 1.3, -0.04));
  }

  // ---- head ------------------------------------------------------------
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.56, 0);
  torso.add(headGroup);
  headGroup.add(part(new THREE.CylinderGeometry(0.07, 0.085, 0.1, 8), skinM, 0, 0.03, 0));
  const head = part(new THREE.SphereGeometry(0.135, 14, 11), skinM, 0, 0.19, 0.01);
  head.scale.set(0.98, 1.1, 1.0);
  headGroup.add(head);
  // jaw
  headGroup.add(part(new THREE.BoxGeometry(0.15, 0.09, 0.15), skinM, 0, 0.115, 0.035));
  // ears
  headGroup.add(part(new THREE.SphereGeometry(0.035, 6, 5), skinM, -0.135, 0.19, 0.0));
  headGroup.add(part(new THREE.SphereGeometry(0.035, 6, 5), skinM, 0.135, 0.19, 0.0));
  // nose
  headGroup.add(part(new THREE.BoxGeometry(0.035, 0.06, 0.05), skinM, 0, 0.18, 0.145));
  // eyes + brows
  if (!p.noFaceDetail) {
    const eyeM = mat('#100d0b', { roughness: 0.4 });
    headGroup.add(part(new THREE.BoxGeometry(0.038, 0.022, 0.012), eyeM, -0.052, 0.215, 0.138));
    headGroup.add(part(new THREE.BoxGeometry(0.038, 0.022, 0.012), eyeM, 0.052, 0.215, 0.138));
    const browM = hairM;
    const bl = part(new THREE.BoxGeometry(0.055, 0.012, 0.015), browM, -0.052, 0.248, 0.138);
    bl.rotation.z = 0.1;
    const br = part(new THREE.BoxGeometry(0.055, 0.012, 0.015), browM, 0.052, 0.248, 0.138);
    br.rotation.z = -0.1;
    headGroup.add(bl, br);
    // mouth
    headGroup.add(part(new THREE.BoxGeometry(0.07, 0.012, 0.015), mat('#6e3f34'), 0, 0.125, 0.142));
  }
  if (p.moustache) {
    headGroup.add(part(new THREE.BoxGeometry(0.095, 0.022, 0.02), hairM, 0, 0.146, 0.145));
  }
  // hair
  if (p.bald) {
    // nothing on top
  } else if (p.longHair) {
    const hairCap = part(new THREE.SphereGeometry(0.148, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62), hairM, 0, 0.2, 0.0);
    hairCap.scale.set(1.03, 1.08, 1.06);
    headGroup.add(hairCap);
    headGroup.add(part(new THREE.BoxGeometry(0.3, 0.36, 0.13), hairM, 0, 0.02, -0.11));
    headGroup.add(part(new THREE.BoxGeometry(0.07, 0.34, 0.11), hairM, -0.145, 0.06, -0.02));
    headGroup.add(part(new THREE.BoxGeometry(0.07, 0.34, 0.11), hairM, 0.145, 0.06, -0.02));
  } else if (!p.cap && !p.flatCap) {
    const hairCap = part(new THREE.SphereGeometry(0.143, 14, 9, 0, Math.PI * 2, 0, Math.PI * 0.56), hairM, 0, 0.205, -0.012);
    hairCap.scale.set(1.02, 1.06, 1.05);
    headGroup.add(hairCap);
    headGroup.add(part(new THREE.BoxGeometry(0.25, 0.11, 0.08), hairM, 0, 0.19, -0.1));
    if (p.hairStyle === 'quiff') headGroup.add(part(new THREE.BoxGeometry(0.2, 0.07, 0.14), hairM, 0.015, 0.315, 0.045));
  }
  if (p.cap) {
    const capM = mat(p.cap, { roughness: 0.88 });
    headGroup.add(part(new THREE.CylinderGeometry(0.145, 0.15, 0.085, 14), capM, 0, 0.3, -0.005));
    headGroup.add(part(new THREE.BoxGeometry(0.22, 0.025, 0.16), capM, 0, 0.275, 0.17));
    headGroup.add(part(new THREE.BoxGeometry(0.1, 0.02, 0.04), accentM, 0, 0.345, 0.07));
  }
  if (p.flatCap) {
    const capM = mat(p.flatCap, { roughness: 0.9 });
    const c1 = part(new THREE.CylinderGeometry(0.17, 0.15, 0.06, 14), capM, 0, 0.3, 0.015);
    c1.rotation.x = 0.1;
    c1.scale.z = 1.18;
    headGroup.add(c1);
    headGroup.add(part(new THREE.BoxGeometry(0.24, 0.025, 0.12), capM, 0, 0.275, 0.17));
  }
  if (p.scarf) {
    torso.add(part(new THREE.BoxGeometry(0.26, 0.12, 0.29), mat(p.scarf, { roughness: 0.92 }), 0, 1.5, 0.005));
    torso.add(part(new THREE.BoxGeometry(0.1, 0.3, 0.05), mat(p.scarf, { roughness: 0.92 }), 0.1, 1.33, 0.165));
  }

  // ---- arms ------------------------------------------------------------
  const sleeveM = mat(p.sleeve || p.jacket, { roughness: 0.82 });
  const gloveSkin = skinM;
  function makeArm(side) {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.285, 1.43, 0);
    shoulder.rotation.z = side * 0.1;
    torso.add(shoulder);
    // shoulder cap
    shoulder.add(part(new THREE.SphereGeometry(0.085, 8, 7), sleeveM, 0, 0.0, 0));
    const upper = part(new THREE.CapsuleGeometry(0.066, 0.2, 4, 8), sleeveM, 0, -0.14, 0);
    shoulder.add(upper);
    shoulder.add(part(new THREE.BoxGeometry(0.14, 0.04, 0.17), accentM, 0, -0.02, 0));
    const elbow = new THREE.Group();
    elbow.position.set(0, -0.28, 0);
    shoulder.add(elbow);
    elbow.add(part(new THREE.SphereGeometry(0.064, 7, 6), sleeveM, 0, 0, 0));
    elbow.add(part(new THREE.CapsuleGeometry(0.056, 0.18, 4, 8), sleeveM, 0, -0.13, 0));
    // cuff + hand
    elbow.add(part(new THREE.CylinderGeometry(0.06, 0.058, 0.05, 8), accentM, 0, -0.245, 0));
    const hand = part(new THREE.SphereGeometry(0.062, 8, 7), gloveSkin, 0, -0.31, 0);
    hand.scale.set(0.9, 1.15, 0.78);
    elbow.add(hand);
    return { shoulder, elbow, hand };
  }
  const armL = makeArm(-1);
  const armR = makeArm(1);

  // ---- legs ------------------------------------------------------------
  function makeLeg(side) {
    const hip = new THREE.Group();
    hip.position.set(side * 0.105, 0.93, 0);
    body.add(hip);
    hip.add(part(new THREE.CapsuleGeometry(0.092, 0.26, 4, 8), pantsM, 0, -0.19, 0));
    const knee = new THREE.Group();
    knee.position.set(0, -0.42, 0);
    hip.add(knee);
    knee.add(part(new THREE.SphereGeometry(0.085, 7, 6), pantsM, 0, 0, 0.012));
    knee.add(part(new THREE.CapsuleGeometry(0.075, 0.26, 4, 8), pantsM, 0, -0.2, 0));
    // shoe
    const shoe = part(new THREE.BoxGeometry(0.135, 0.1, 0.27), shoesM, 0, -0.425, 0.055);
    knee.add(shoe);
    knee.add(part(new THREE.BoxGeometry(0.145, 0.035, 0.28), mat('#f2efe8', { roughness: 0.5 }), 0, -0.47, 0.055));
    // accent stripe
    knee.add(part(new THREE.BoxGeometry(0.142, 0.022, 0.1), accentM, 0, -0.395, 0.08));
    return { hip, knee, shoe };
  }
  const legL = makeLeg(-1);
  const legR = makeLeg(1);

  group.scale.setScalar(scale);

  // ---- animation --------------------------------------------------------
  const rig = {
    group, body, torso, headGroup, armL, armR, legL, legR, preset: p,
    phase: Math.random() * Math.PI * 2,
    speedS: 0, moveS: 0, seed: Math.random() * 10, time: 0,
    airS: 0, sitS: 0, dead: false,
    // Overrides used by vehicles / cutscenes
    pose: null,
    update(dt, state = {}) {
      this.time += dt;
      const speed = state.speed ?? 0;
      const maxSpeed = state.maxSpeed ?? 5.0;
      const grounded = state.grounded !== false;
      const targetMove = clamp(speed / maxSpeed, 0, 1.25);
      this.moveS = damp(this.moveS, targetMove, 9, dt);
      this.airS = damp(this.airS, grounded ? 0 : 1, 10, dt);
      this.sitS = damp(this.sitS, state.sitting ? 1 : 0, 8, dt);
      const sp = clamp(this.moveS, 0, 1.15);
      const moving = sp > 0.03;
      if (moving) this.phase += dt * (speed > 0.1 ? (4.0 + speed * 1.55) * (speed > 0 ? 1 : -1) * Math.min(1, Math.abs(speed) / 0.6 + 0.3) : 0);
      const ph = this.phase;
      const sw = Math.sin(ph) * sp;
      const idle = Math.sin(this.time * 1.7 + this.seed) * 0.012;

      // legs
      const legAmp = lerp(0.45, 0.95, clamp((speed - 1) / 4.5, 0, 1));
      let lHip = -sw * legAmp, rHip = sw * legAmp;
      let lKnee = (0.12 + Math.max(0, -Math.sin(ph - 0.7)) * 0.95) * sp;
      let rKnee = (0.12 + Math.max(0, Math.sin(ph - 0.7)) * 0.95) * sp;
      // arms
      let lArm = sw * legAmp * 0.72 - 0.06, rArm = -sw * legAmp * 0.72 - 0.06;
      let lElbow = -0.28 - 0.55 * sp, rElbow = -0.28 - 0.55 * sp;
      let lArmZ = -0.1, rArmZ = 0.1;
      let bodyY = Math.abs(Math.sin(ph)) * 0.045 * sp + idle;
      let bodyRx = 0.03 + 0.11 * sp;
      let headRx = -0.03 - 0.05 * sp;
      let headRy = Math.sin(this.time * 0.5 + this.seed) * 0.08 * (1 - sp);

      if (this.airS > 0.02) {
        const a = this.airS;
        lHip = lerp(lHip, -0.55, a); rHip = lerp(rHip, 0.28, a);
        lKnee = lerp(lKnee, 0.95, a); rKnee = lerp(rKnee, 0.45, a);
        lArm = lerp(lArm, -0.7, a); rArm = lerp(rArm, -0.5, a);
        lElbow = lerp(lElbow, -0.9, a); rElbow = lerp(rElbow, -1.0, a);
        lArmZ = lerp(lArmZ, -0.5, a); rArmZ = lerp(rArmZ, 0.5, a);
        bodyRx = lerp(bodyRx, 0.02, a);
        bodyY = lerp(bodyY, 0.04, a);
      }
      if (this.sitS > 0.02) {
        const s = this.sitS;
        lHip = lerp(lHip, -1.42, s); rHip = lerp(rHip, -1.42, s);
        lKnee = lerp(lKnee, 1.42, s); rKnee = lerp(rKnee, 1.42, s);
        lArm = lerp(lArm, -0.55, s); rArm = lerp(rArm, -0.55, s);
        lElbow = lerp(lElbow, -1.05, s); rElbow = lerp(rElbow, -1.05, s);
        bodyY = lerp(bodyY, -0.34, s);
        bodyRx = lerp(bodyRx, 0.05, s);
      }
      if (this.pose) {
        const p2 = this.pose;
        lHip = p2.lHip ?? lHip; rHip = p2.rHip ?? rHip;
        lKnee = p2.lKnee ?? lKnee; rKnee = p2.rKnee ?? rKnee;
        lArm = p2.lArm ?? lArm; rArm = p2.rArm ?? rArm;
        lElbow = p2.lElbow ?? lElbow; rElbow = p2.rElbow ?? rElbow;
        lArmZ = p2.lArmZ ?? lArmZ; rArmZ = p2.rArmZ ?? rArmZ;
        bodyY = p2.bodyY ?? bodyY; bodyRx = p2.bodyRx ?? bodyRx;
      }
      const k = dt * 16;
      legL.hip.rotation.x = dampAngle(legL.hip.rotation.x, lHip, k, dt);
      legR.hip.rotation.x = dampAngle(legR.hip.rotation.x, rHip, k, dt);
      legL.knee.rotation.x = dampAngle(legL.knee.rotation.x, lKnee, k, dt);
      legR.knee.rotation.x = dampAngle(legR.knee.rotation.x, rKnee, k, dt);
      armL.shoulder.rotation.x = dampAngle(armL.shoulder.rotation.x, lArm, k, dt);
      armR.shoulder.rotation.x = dampAngle(armR.shoulder.rotation.x, rArm, k, dt);
      armL.elbow.rotation.x = dampAngle(armL.elbow.rotation.x, lElbow, k, dt);
      armR.elbow.rotation.x = dampAngle(armR.elbow.rotation.x, rElbow, k, dt);
      armL.shoulder.rotation.z = dampAngle(armL.shoulder.rotation.z, lArmZ, k, dt);
      armR.shoulder.rotation.z = dampAngle(armR.shoulder.rotation.z, rArmZ, k, dt);
      body.position.y = damp(body.position.y, bodyY, 14, dt);
      body.rotation.x = damp(body.rotation.x, bodyRx, 10, dt);
      torso.rotation.y = damp(torso.rotation.y, sw * 0.16, 10, dt);
      headGroup.rotation.x = dampAngle(headGroup.rotation.x, headRx + (state.lookPitch || 0), 8, dt);
      headGroup.rotation.y = dampAngle(headGroup.rotation.y, headRy + (state.lookYaw || 0), 6, dt);
    },
  };
  // start in neutral pose
  rig.update(0.016, { speed: 0 });
  return rig;
}

function dampAngle(from, to, lambda, dt) {
  return from + (to - from) * (1 - Math.exp(-lambda * dt));
}
