// Campsite: gravel tent pad, a stone-ringed steel fire ring, a picnic table, and a bear-proof
// food storage box on short legs -- the standard developed-campground site kit.
import * as THREE from 'three';
import { addMesh, box, cyl } from './geo-utils.js';
import { stdMat, WOOD_TONES, METAL_GALV, STEEL_DARK } from './materials.js';
import { rngPick } from './rng.js';

function tablePart(geometry, material, pos, rot) {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(pos[0], pos[1], pos[2]);
  if (rot) m.rotation.set(rot[0] || 0, rot[1] || 0, rot[2] || 0);
  m.castShadow = true; m.receiveShadow = true;
  return m;
}

export function buildCampsite(spec, rng) {
  const g = new THREE.Group();
  g.name = 'campsite';
  const gravelMat = stdMat(0x9a948a, { roughness: 0.95 });
  const tableMat = stdMat(rngPick(rng, WOOD_TONES));
  const stoneMat = stdMat(0x7a776f, { roughness: 1.0 });
  const ringMat = stdMat(METAL_GALV, { roughness: 0.5, metalness: 0.6 });
  const ashMat = stdMat(0x2a2620, { roughness: 1.0 });
  const boxMat = stdMat(STEEL_DARK, { roughness: 0.4, metalness: 0.7 });
  const legMat = stdMat(METAL_GALV, { roughness: 0.5, metalness: 0.6 });

  const W = spec.size?.[0] ?? 8, D = spec.size?.[1] ?? 7;
  addMesh(g, box(W, 0.06, D), gravelMat, { pos: [0, 0.03, 0] });

  // fire ring: a low ring of stones with a steel liner band and a dark ash patch in the center
  const fireX = -W / 2 + 1.6, fireR = 0.55;
  addMesh(g, cyl(fireR * 0.9, fireR * 0.9, 0.01, 16), ashMat, { pos: [fireX, 0.07, 0] });
  addMesh(g, cyl(fireR, fireR, 0.25, 16, true), ringMat, { pos: [fireX, 0.18, 0] });
  const stoneCount = 10;
  for (let i = 0; i < stoneCount; i++) {
    const a = (i / stoneCount) * Math.PI * 2;
    addMesh(g, box(0.22, 0.16, 0.22), stoneMat, { pos: [fireX + Math.cos(a) * (fireR + 0.12), 0.08, Math.sin(a) * (fireR + 0.12)], rot: [0, a, 0] });
  }

  // picnic table
  const tx = 1.4, tz = 0;
  const tableGroup = new THREE.Group();
  tableGroup.position.set(tx, 0, tz);
  tableGroup.add(tablePart(box(1.8, 0.06, 0.8), tableMat, [0, 0.75, 0]));
  for (const side of [-1, 1]) tableGroup.add(tablePart(box(1.8, 0.05, 0.3), tableMat, [0, 0.45, side * 0.65]));
  for (const dx of [-0.7, 0.7]) tableGroup.add(tablePart(box(0.06, 0.75, 0.9), tableMat, [dx, 0.375, 0], [0, 0, 0.12 * (dx > 0 ? -1 : 1)]));
  g.add(tableGroup);

  // bear box: a welded steel food-storage locker on short legs, set away from the fire/table
  const bbX = W / 2 - 1.6, bbZ = D / 2 - 1.3, bbW = 1.1, bbH = 0.75, bbD = 0.7, legH = 0.3;
  for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    addMesh(g, cyl(0.04, 0.04, legH, 6), legMat, { pos: [bbX + sx * (bbW / 2 - 0.1), legH / 2, bbZ + sz * (bbD / 2 - 0.1)] });
  }
  addMesh(g, box(bbW, bbH, bbD), boxMat, { pos: [bbX, legH + bbH / 2, bbZ] });
  addMesh(g, box(bbW * 0.9, 0.04, bbD * 0.9), boxMat, { pos: [bbX, legH + bbH + 0.02, bbZ] }); // hinged lid
  addMesh(g, box(0.18, 0.04, 0.06), legMat, { pos: [bbX, legH + bbH + 0.05, bbZ - bbD / 2 + 0.1] }); // latch handle

  return g;
}
