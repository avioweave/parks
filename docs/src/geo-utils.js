// Shared mesh-assembly helpers used by every builder in this repo.
import * as THREE from 'three';

export function addMesh(group, geometry, material, { pos, rot, scale } = {}) {
  const m = new THREE.Mesh(geometry, material);
  if (pos) m.position.set(pos[0], pos[1], pos[2]);
  if (rot) m.rotation.set(rot[0] || 0, rot[1] || 0, rot[2] || 0);
  if (scale) m.scale.set(scale[0], scale[1], scale[2]);
  m.castShadow = true;
  m.receiveShadow = true;
  group.add(m);
  return m;
}

export function box(w, h, d) { return new THREE.BoxGeometry(w, h, d); }
export function cyl(rt, rb, h, seg = 10, openEnded = false) { return new THREE.CylinderGeometry(rt, rb, h, seg, 1, openEnded); }
export function cone(r, h, seg = 6) { return new THREE.ConeGeometry(r, h, seg); }

// Counts real render triangles for every mesh in a THREE.Group -- used both by tests (triangle
// budgets, no-NaN checks) and the demo's on-screen stats readout.
export function countTriangles(group) {
  let tris = 0;
  group.traverse((o) => {
    if (!o.isMesh) return;
    const g = o.geometry;
    tris += g.index ? g.index.count / 3 : g.attributes.position.count / 3;
  });
  return tris;
}

export function allFinite(group) {
  let ok = true;
  group.traverse((o) => {
    if (!o.isMesh) return;
    const pos = o.geometry.attributes.position;
    for (let i = 0; i < pos.count * 3; i++) if (!Number.isFinite(pos.array[i])) ok = false;
  });
  return ok;
}

export function boundingBox(group) {
  group.updateMatrixWorld(true);
  const box3 = new THREE.Box3().setFromObject(group);
  return box3;
}
