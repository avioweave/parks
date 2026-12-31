// Picnic shelter / pavilion: open-sided gable roof on posts over one or more picnic tables.
import * as THREE from 'three';
import { addMesh, box } from './geo-utils.js';
import { stdMat, WOOD_TONES, ROOF_BROWN, ROOF_GREEN } from './materials.js';
import { rngPick } from './rng.js';

export function buildPicnicShelter(spec, rng) {
  const g = new THREE.Group();
  g.name = 'picnic_shelter';
  const postMat = stdMat(0xffffff, { color: 0xd8d2c4, roughness: 0.8 });
  const beamMat = stdMat(rngPick(rng, WOOD_TONES));
  const roofMat = stdMat(rngPick(rng, [ROOF_BROWN, ROOF_GREEN]), { roughness: 0.6 });
  const tableMat = stdMat(rngPick(rng, WOOD_TONES));

  const W = spec.size?.[0] ?? 7, D = spec.size?.[1] ?? 5.5, eaveH = 2.6, ridgeRise = 1.3;
  const postR = 0.1;
  const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sz]) => [sx * (W / 2 - 0.3), sz * (D / 2 - 0.3)]);
  for (const [x, z] of corners) addMesh(g, new THREE.CylinderGeometry(postR, postR, eaveH, 10), postMat, { pos: [x, eaveH / 2, z] });

  // perimeter beams at eave height, ridge beam along the roof peak
  for (const [x, z, len, ry] of [[0, -D / 2 + 0.3, W - 0.6, 0], [0, D / 2 - 0.3, W - 0.6, 0], [-W / 2 + 0.3, 0, D - 0.6, Math.PI / 2], [W / 2 - 0.3, 0, D - 0.6, Math.PI / 2]]) {
    addMesh(g, box(len, 0.14, 0.14), beamMat, { pos: [x, eaveH + 0.07, z], rot: [0, ry, 0] });
  }
  addMesh(g, box(W, 0.18, 0.18), beamMat, { pos: [0, eaveH + ridgeRise, 0] });

  // gable roof: two sloped rectangular planes meeting at the ridge, with a bit of overhang.
  // Each plane's local +Z axis (its length direction) must point from the ridge down to its eave,
  // so the box's rotation about X is derived from that exact direction, not a fixed offset.
  const overhang = 0.5;
  const halfSpan = D / 2 + overhang;
  const slopeLen = Math.sqrt(halfSpan ** 2 + ridgeRise ** 2);
  for (const side of [-1, 1]) {
    const theta = Math.atan2(ridgeRise, side * halfSpan);
    addMesh(g, box(W + overhang * 2, 0.08, slopeLen), roofMat, {
      pos: [0, eaveH + ridgeRise / 2, side * halfSpan / 2],
      rot: [theta, 0, 0],
    });
  }

  // one picnic table centered under the shelter: top + two bench seats + A-frame legs
  const tableGroup = new THREE.Group();
  tableGroup.add(tablePart(box(1.8, 0.06, 0.8), tableMat, [0, 0.75, 0]));
  for (const side of [-1, 1]) tableGroup.add(tablePart(box(1.8, 0.05, 0.3), tableMat, [0, 0.45, side * 0.65]));
  for (const dx of [-0.7, 0.7]) {
    tableGroup.add(tablePart(box(0.06, 0.75, 0.9), tableMat, [dx, 0.375, 0], [0, 0, 0.12 * (dx > 0 ? -1 : 1)]));
  }
  g.add(tableGroup);

  return g;
}

function tablePart(geometry, material, pos, rot) {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(pos[0], pos[1], pos[2]);
  if (rot) m.rotation.set(rot[0] || 0, rot[1] || 0, rot[2] || 0);
  m.castShadow = true; m.receiveShadow = true;
  return m;
}
