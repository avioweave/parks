// Splashpad: flat poured-concrete pad, a scattered set of ground-mounted water jet nozzles, and a
// surrounding drain apron -- no standing water (splashpads drain continuously, unlike a pool).
import * as THREE from 'three';
import { addMesh, box, cyl } from './geo-utils.js';
import { stdMat, CONCRETE, METAL_GALV, PLASTIC_TONES } from './materials.js';
import { rngPick, rngRange } from './rng.js';

export function buildSplashpad(spec, rng) {
  const g = new THREE.Group();
  g.name = 'splashpad';
  const padMat = stdMat(CONCRETE, { roughness: 0.95 });
  const apronMat = stdMat(0x9a938a, { roughness: 0.95 });
  const jetMat = stdMat(METAL_GALV, { roughness: 0.4, metalness: 0.6 });
  const featureMat = stdMat(rngPick(rng, PLASTIC_TONES), { roughness: 0.35 });

  const padW = spec.size?.[0] ?? 7, padD = spec.size?.[1] ?? 7;
  addMesh(g, box(padW + 1.2, 0.08, padD + 1.2), apronMat, { pos: [0, 0.04, 0] });
  addMesh(g, box(padW, 0.1, padD), padMat, { pos: [0, 0.05, 0] });

  // scatter a deterministic grid of jet nozzles across the pad (seeded, not random-every-call)
  const cols = 4, rows = 4;
  const jetCount = Math.floor(rngRange(rng, 8, cols * rows));
  let n = 0;
  for (let i = 0; i < cols && n < jetCount; i++) {
    for (let j = 0; j < rows && n < jetCount; j++) {
      if (rng() < 0.15) continue; // a few grid cells sit empty, matches real layouts
      const x = (i / (cols - 1) - 0.5) * (padW - 1.4);
      const z = (j / (rows - 1) - 0.5) * (padD - 1.4);
      addMesh(g, cyl(0.07, 0.09, 0.22, 10), jetMat, { pos: [x, 0.21, z] });
      addMesh(g, cyl(0.03, 0.05, 0.08, 8), jetMat, { pos: [x, 0.36, z] });
      n++;
    }
  }

  // one larger centerpiece feature: a goal-post-style spray arch (horizontal bar on two legs),
  // a common splashpad centerpiece distinct from the ground jets above.
  const archR = Math.min(padW, padD) * 0.28;
  addMesh(g, cyl(0.06, 0.06, archR * 2, 14), featureMat, { pos: [0, archR, 0], rot: [0, 0, Math.PI / 2] });
  for (const side of [-1, 1]) addMesh(g, cyl(0.06, 0.06, archR, 10), featureMat, { pos: [side * archR, archR / 2, 0] });

  return g;
}
