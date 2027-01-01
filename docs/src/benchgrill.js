// Park bench / grill combo: a slatted wood-and-steel park bench paired with a pedestal charcoal
// grill on its own concrete pad -- the common paired amenity seen at picnic areas and overlooks.
import * as THREE from 'three';
import { addMesh, box, cyl } from './geo-utils.js';
import { stdMat, WOOD_TONES, METAL_GALV, CHARCOAL_BLACK, CONCRETE } from './materials.js';
import { rngPick } from './rng.js';

export function buildBenchGrill(spec, rng) {
  const g = new THREE.Group();
  g.name = 'bench_grill';
  const slatMat = stdMat(rngPick(rng, WOOD_TONES));
  const frameMat = stdMat(METAL_GALV, { roughness: 0.4, metalness: 0.65 });
  const grillMat = stdMat(CHARCOAL_BLACK, { roughness: 0.5, metalness: 0.4 });
  const padMat = stdMat(CONCRETE, { roughness: 0.9 });

  // bench: 4 slats for the seat, 3 for the backrest, 2 cast-iron-style end frames
  const benchW = 1.6, seatH = 0.46, seatD = 0.45, backH = 0.45;
  for (const [sx] of [[-1], [1]]) {
    const x = sx * (benchW / 2 - 0.05);
    addMesh(g, box(0.05, seatH, seatD), frameMat, { pos: [x, seatH / 2, 0] });
    addMesh(g, box(0.05, backH, 0.05), frameMat, { pos: [x, seatH + backH / 2, -seatD / 2], rot: [0.22, 0, 0] });
  }
  const slatCount = 4;
  for (let i = 0; i < slatCount; i++) {
    const z = (i / (slatCount - 1) - 0.5) * (seatD - 0.06);
    addMesh(g, box(benchW, 0.04, 0.09), slatMat, { pos: [0, seatH + 0.02, z] });
  }
  const backSlats = 3;
  for (let i = 0; i < backSlats; i++) {
    const t = i / (backSlats - 1);
    const y = seatH + 0.08 + t * (backH - 0.12);
    const zOff = -seatD / 2 - t * 0.12;
    addMesh(g, box(benchW, 0.08, 0.04), slatMat, { pos: [0, y, zOff], rot: [0.22, 0, 0] });
  }

  // pedestal grill set a short distance away, on its own small concrete pad
  const grillX = benchW / 2 + 1.6, grillH = 0.75;
  addMesh(g, box(0.9, 0.06, 0.9), padMat, { pos: [grillX, 0.03, 0] });
  addMesh(g, cyl(0.04, 0.05, grillH, 8), frameMat, { pos: [grillX, grillH / 2, 0] });
  addMesh(g, cyl(0.03, 0.03, 0.5, 6), frameMat, { pos: [grillX - 0.2, grillH * 0.75, 0.2], rot: [0, 0, Math.PI / 3] });
  addMesh(g, cyl(0.03, 0.03, 0.5, 6), frameMat, { pos: [grillX + 0.2, grillH * 0.75, -0.2], rot: [0, 0, -Math.PI / 3] });
  addMesh(g, cyl(0.26, 0.2, 0.22, 12), grillMat, { pos: [grillX, grillH + 0.11, 0] }); // firebox basin
  addMesh(g, cyl(0.27, 0.27, 0.03, 12), grillMat, { pos: [grillX, grillH + 0.23, 0] }); // grate rim
  addMesh(g, cyl(0.26, 0.23, 0.14, 12, true), grillMat, { pos: [grillX, grillH + 0.33, 0], rot: [Math.PI, 0, 0] }); // domed lid
  addMesh(g, cyl(0.03, 0.03, 0.12, 6), frameMat, { pos: [grillX, grillH + 0.42, 0] }); // lid handle post
  addMesh(g, box(0.16, 0.03, 0.05), frameMat, { pos: [grillX, grillH + 0.46, 0] });

  return g;
}
