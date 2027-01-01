// Skate park: concrete plaza with two facing quarter-pipe ramps (transition approximated as a
// short run of angled segments), a raised grind rail, and a low manual/fun box.
import * as THREE from 'three';
import { addMesh, box, cyl } from './geo-utils.js';
import { stdMat, CONCRETE, METAL_GALV } from './materials.js';
import { rngPick, rngRange } from './rng.js';

const PAD_TONES = [0x8a8377, 0x6e6860, 0x9b9488];

function quarterPipe(g, mat, railMat, x, facing, segs) {
  // facing: +1 ramp opens toward +X, -1 opens toward -X. Built from N short flat segments that
  // approximate a quarter-circle transition from vertical (coping) down to the flat ground.
  const radius = 1.8, segLen = (Math.PI / 2 * radius) / segs, width = 2.6;
  for (let i = 0; i < segs; i++) {
    const a0 = (i / segs) * (Math.PI / 2), a1 = ((i + 1) / segs) * (Math.PI / 2);
    const y0 = radius - radius * Math.cos(a0), y1 = radius - radius * Math.cos(a1);
    const z0 = radius * Math.sin(a0), z1 = radius * Math.sin(a1);
    const midY = (y0 + y1) / 2, midZ = (z0 + z1) / 2;
    const theta = Math.atan2(y1 - y0, z1 - z0);
    addMesh(g, box(width, 0.1, segLen * 1.02), mat, {
      pos: [x, midY, facing * midZ],
      rot: [-facing * theta, 0, 0],
    });
  }
  // coping tube at the top lip
  addMesh(g, cyl(0.05, 0.05, width, 8), railMat, {
    pos: [x, radius, facing * radius], rot: [0, 0, Math.PI / 2],
  });
}

export function buildSkatePark(spec, rng) {
  const g = new THREE.Group();
  g.name = 'skate_park';
  const padMat = stdMat(CONCRETE, { roughness: 0.9 });
  const railMat = stdMat(METAL_GALV, { roughness: 0.3, metalness: 0.75 });
  const boxMat = stdMat(rngPick(rng, PAD_TONES), { roughness: 0.85 });
  const rampSegs = Math.round(rngRange(rng, 4, 8)); // also varies triangle count across seeds

  const W = spec.size?.[0] ?? 14, D = spec.size?.[1] ?? 10;
  addMesh(g, box(W, 0.1, D), padMat, { pos: [0, 0.05, 0] });

  // two quarter-pipes facing each other across the plaza
  quarterPipe(g, padMat, railMat, -W / 2 + 1.8, 1, rampSegs);
  quarterPipe(g, padMat, railMat, W / 2 - 1.8, -1, rampSegs);

  // grind rail: a raised steel rail on two short A-frame supports, down the center
  const railLen = Math.min(D * 0.55, 5), railH = 0.4;
  for (const dz of [-railLen / 2 + 0.2, railLen / 2 - 0.2]) {
    addMesh(g, box(0.18, railH, 0.18), railMat, { pos: [0, railH / 2, dz] });
  }
  addMesh(g, cyl(0.04, 0.04, railLen, 8), railMat, { pos: [0, railH, 0], rot: [0, 0, Math.PI / 2] });

  // low manual pad / fun box off to one side
  addMesh(g, box(1.8, 0.35, 1.4), boxMat, { pos: [W * 0.18, 0.175, D / 2 - 1.2] });

  return g;
}
