// Fire watch / lookout tower: four raked legs with cross-bracing, a stair, and an enclosed
// observation cab at the top under a small pyramidal roof.
import * as THREE from 'three';
import { addMesh, box, cyl, cone } from './geo-utils.js';
import { stdMat, WOOD_TONES, METAL_GALV, ROOF_BROWN } from './materials.js';
import { rngPick, rngRange } from './rng.js';

export function buildFireLookoutTower(spec, rng) {
  const g = new THREE.Group();
  g.name = 'fire_lookout_tower';
  const legMat = stdMat(METAL_GALV, { roughness: 0.5, metalness: 0.6 });
  const stairMat = stdMat(rngPick(rng, WOOD_TONES));
  const cabMat = stdMat(0x8a6b45, { roughness: 0.7 });
  const windowMat = stdMat(0x274257, { roughness: 0.2, metalness: 0.3 });
  const roofMat = stdMat(ROOF_BROWN, { roughness: 0.6 });

  const towerH = rngRange(rng, 12, 18);
  const baseHalf = (spec.size?.[0] ?? 5) / 2, topHalf = 1.1;
  const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];

  // raked legs: approximate each as a straight cylinder from base corner to top corner
  for (const [sx, sz] of corners) {
    const bx = sx * baseHalf, bz = sz * baseHalf, tx = sx * topHalf, tz = sz * topHalf;
    const dx = tx - bx, dz = tz - bz, dy = towerH;
    const len = Math.sqrt(dx * dx + dy * dy + dz * dz);
    const leg = new THREE.Mesh(cyl(0.08, 0.12, len, 8), legMat);
    leg.position.set((bx + tx) / 2, towerH / 2, (bz + tz) / 2);
    leg.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(dx, dy, dz).normalize());
    leg.castShadow = true; leg.receiveShadow = true;
    g.add(leg);
  }

  // horizontal cross braces at a few levels, shrinking with height
  const levels = 4;
  for (let i = 1; i <= levels; i++) {
    const t = i / (levels + 1);
    const half = baseHalf + (topHalf - baseHalf) * t;
    const y = towerH * t;
    for (const [[x1, z1], [x2, z2]] of [[[-half, -half], [half, -half]], [[half, -half], [half, half]], [[half, half], [-half, half]], [[-half, half], [-half, -half]]]) {
      const midx = (x1 + x2) / 2, midz = (z1 + z2) / 2, len = Math.hypot(x2 - x1, z2 - z1);
      const ry = Math.atan2(x2 - x1, z2 - z1);
      addMesh(g, cyl(0.04, 0.04, len, 6), legMat, { pos: [midx, y, midz], rot: [Math.PI / 2, ry, 0] });
    }
  }

  // switchback stair up one face: a run of thin tread boxes plus two rails
  const treads = Math.round(towerH / 0.9);
  for (let i = 0; i < treads; i++) {
    const t = i / treads;
    const half = baseHalf + (topHalf - baseHalf) * t;
    const flip = i % 8 < 4 ? 1 : -1;
    addMesh(g, box(0.5, 0.03, 0.22), stairMat, { pos: [flip * (half - 0.25), 0.3 + t * (towerH - 0.3), baseHalf * 0.0 + half - 0.11] });
  }

  // observation cab at the top: enclosed box with window band, railing walkway, pyramidal roof
  const cabW = topHalf * 2 + 0.6, cabD = cabW, cabH = 2.1;
  addMesh(g, box(cabW, cabH, cabD), cabMat, { pos: [0, towerH + cabH / 2, 0] });
  addMesh(g, box(cabW * 0.96, cabH * 0.5, cabD * 0.02), windowMat, { pos: [0, towerH + cabH * 0.55, cabD / 2] });
  addMesh(g, box(cabW * 0.96, cabH * 0.5, cabD * 0.02), windowMat, { pos: [0, towerH + cabH * 0.55, -cabD / 2] });
  addMesh(g, box(cabW * 0.02, cabH * 0.5, cabD * 0.96), windowMat, { pos: [cabW / 2, towerH + cabH * 0.55, 0] });
  addMesh(g, box(cabW * 0.02, cabH * 0.5, cabD * 0.96), windowMat, { pos: [-cabW / 2, towerH + cabH * 0.55, 0] });
  addMesh(g, cone(cabW * 0.78, 1.1, 4), roofMat, { pos: [0, towerH + cabH + 0.55, 0], rot: [0, Math.PI / 4, 0] });
  // walkway railing around the cab base
  for (const z of [-cabD / 2 - 0.4, cabD / 2 + 0.4]) addMesh(g, box(cabW + 0.8, 0.08, 0.08), legMat, { pos: [0, towerH + 0.9, z] });
  addMesh(g, box(cabW + 0.8, 0.08, cabD + 0.8), stairMat, { pos: [0, towerH, 0] });

  g.userData.towerHeight = towerH;
  return g;
}
