import * as THREE from 'three';
import { createSignTexture } from '../core/textures.js';

const materials = new Map();

export function signMaterial(text, opts = {}) {
  const key = JSON.stringify([text, opts]);
  if (materials.has(key)) return materials.get(key);
  const map = createSignTexture(text, opts);
  const mat = new THREE.MeshBasicMaterial({
    map,
    transparent: true,
    depthWrite: false,
    side: opts.side === 'front' ? THREE.FrontSide : THREE.DoubleSide,
    toneMapped: opts.toneMapped ?? true,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });
  mat.name = 'sign:' + text;
  materials.set(key, mat);
  return mat;
}

export function makeSign(text, opts = {}, w = 4, h = 1, x = 0, y = 0, z = 0, ry = 0, rx = 0) {
  const geo = new THREE.PlaneGeometry(w, h);
  const mesh = new THREE.Mesh(geo, signMaterial(text, opts));
  mesh.position.set(x, y, z);
  mesh.rotation.set(rx, ry, 0, 'YXZ');
  mesh.renderOrder = 3;
  return mesh;
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
