import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _p = new THREE.Vector3();
const _s = new THREE.Vector3(1, 1, 1);

function scaleBoxUV(g, w, h, d, tile) {
  const uv = g.attributes.uv;
  if (!uv) return;
  const f = tile || 1;
  const dims = [
    [d / f, h / f], // +x
    [d / f, h / f], // -x
    [w / f, d / f], // +y
    [w / f, d / f], // -y
    [w / f, h / f], // +z
    [w / f, h / f], // -z
  ];
  for (let face = 0; face < 6; face++) {
    for (let i = 0; i < 4; i++) {
      const idx = face * 4 + i;
      uv.setXY(idx, uv.getX(idx) * dims[face][0], uv.getY(idx) * dims[face][1]);
    }
  }
  uv.needsUpdate = true;
}

/**
 * Accumulates static geometry per material and merges it into a handful of
 * draw calls. Keeps the city detailed while staying friendly to mobile GPUs.
 */
export class Builder {
  constructor() {
    this.buckets = new Map();
  }

  addGeometry(geo, mat, matrix = null, uvScale = null) {
    if (!geo || !mat) return;
    let g = geo.index ? geo.toNonIndexed() : geo.clone();
    // keep only attributes every primitive shares
    for (const name of Object.keys(g.attributes)) {
      if (!['position', 'normal', 'uv'].includes(name)) g.deleteAttribute(name);
    }
    if (!g.attributes.normal) g.computeVertexNormals();
    if (!g.attributes.uv) {
      const n = g.attributes.position.count;
      g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
    }
    if (uvScale && g.attributes.uv) {
      const uv = g.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * uvScale[0], uv.getY(i) * uvScale[1]);
    }
    if (matrix) g.applyMatrix4(matrix);
    const key = mat.uuid;
    let b = this.buckets.get(key);
    if (!b) { b = { mat, geos: [] }; this.buckets.set(key, b); }
    b.geos.push(g);
  }

  box(w, h, d, x, y, z, mat, opts = {}) {
    const g = new THREE.BoxGeometry(w, h, d);
    if (mat.userData && mat.userData.tile) scaleBoxUV(g, w, h, d, mat.userData.tile);
    if (opts.uvScale) {
      const uv = g.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * opts.uvScale[0], uv.getY(i) * opts.uvScale[1]);
    }
    _e.set(opts.rx || 0, opts.ry || 0, opts.rz || 0, 'YXZ');
    _q.setFromEuler(_e);
    _p.set(x, y, z);
    _m.compose(_p, _q, _s);
    this.addGeometry(g, mat, _m);
    g.dispose();
  }

  cyl(radTop, radBottom, h, seg, x, y, z, mat, opts = {}) {
    const g = new THREE.CylinderGeometry(radTop, radBottom, h, seg, 1, !!opts.open, opts.thetaStart || 0, opts.thetaLength || Math.PI * 2);
    if (opts.uvScale) {
      const uv = g.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * opts.uvScale[0], uv.getY(i) * opts.uvScale[1]);
    }
    _e.set(opts.rx || 0, opts.ry || 0, opts.rz || 0, 'YXZ');
    _q.setFromEuler(_e);
    _p.set(x, y, z);
    _m.compose(_p, _q, _s);
    this.addGeometry(g, mat, _m);
    g.dispose();
  }

  sphere(r, x, y, z, mat, opts = {}) {
    const g = new THREE.SphereGeometry(r, opts.ws || 12, opts.hs || 8);
    if (opts.scale) g.scale(opts.scale[0], opts.scale[1], opts.scale[2]);
    _e.set(opts.rx || 0, opts.ry || 0, opts.rz || 0, 'YXZ');
    _q.setFromEuler(_e);
    _p.set(x, y, z);
    _m.compose(_p, _q, _s);
    this.addGeometry(g, mat, _m);
    g.dispose();
  }

  plane(w, h, x, y, z, mat, opts = {}) {
    const g = new THREE.PlaneGeometry(w, h, opts.segX || 1, opts.segY || 1);
    const rx = opts.rx !== undefined ? opts.rx : -Math.PI / 2;
    // scale UVs for world-sized tiling on planes
    if (mat.userData && mat.userData.tile && opts.uv !== false) {
      const tile = mat.userData.tile;
      const su = opts.uvW ? opts.uvW / tile : w / tile;
      const sv = opts.uvH ? opts.uvH / tile : h / tile;
      const uv = g.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * su, uv.getY(i) * sv);
    }
    if (opts.uvScale) {
      const uv = g.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * opts.uvScale[0], uv.getY(i) * opts.uvScale[1]);
    }
    _e.set(rx, opts.ry || 0, opts.rz || 0, 'YXZ');
    _q.setFromEuler(_e);
    _p.set(x, y, z);
    _m.compose(_p, _q, _s);
    this.addGeometry(g, mat, _m);
    g.dispose();
  }

  tube(points, radius, mat, segments = 12, radialSeg = 5, closed = false) {
    const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
    const g = new THREE.TubeGeometry(curve, segments, radius, radialSeg, closed);
    this.addGeometry(g, mat, null);
    g.dispose();
  }

  addQuad(points, mat, opts = {}) {
    // points: [a,b,c,d] as arrays, UVs 0..1 or scaled
    const [a, b, c, d] = points;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([...a, ...b, ...c, ...d], 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(opts.uv || [0, 0, 1, 0, 1, 1, 0, 1], 2));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    g.computeVertexNormals();
    this.addGeometry(g, mat, null);
    g.dispose();
  }

  addTriangle(points, mat, uv = null) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(points.flat(), 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv || [0, 0, 1, 0, 0.5, 1], 2));
    g.computeVertexNormals();
    this.addGeometry(g, mat, null);
    g.dispose();
  }

  build(parent, opts = {}) {
    const meshes = [];
    for (const { mat, geos } of this.buckets.values()) {
      if (!geos.length) continue;
      const merged = geos.length === 1 ? geos[0] : mergeGeometries(geos, false);
      if (!merged) {
        console.warn('[Builder] merge failed for material', mat.name || mat.uuid, 'parts:', geos.length);
        for (const g of geos) {
          const m = new THREE.Mesh(g, mat);
          m.castShadow = opts.castShadow ?? true;
          m.receiveShadow = opts.receiveShadow ?? true;
          parent.add(m);
          meshes.push(m);
        }
        continue;
      }
      if (geos.length > 1) geos.forEach((g) => g.dispose());
      const mesh = new THREE.Mesh(merged, mat);
      mesh.castShadow = opts.castShadow ?? true;
      mesh.receiveShadow = opts.receiveShadow ?? true;
      if (mat.userData && mat.userData.noShadow) mesh.castShadow = false;
      if (mat.userData && mat.userData.alpha) mesh.renderOrder = 2;
      parent.add(mesh);
      meshes.push(mesh);
    }
    this.buckets.clear();
    return meshes;
  }
}

export function makeMatrix(x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  const e = new THREE.Euler(rx, ry, rz, 'YXZ');
  const q = new THREE.Quaternion().setFromEuler(e);
  return new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(sx, sy, sz));
}
