// Basketball court (half-court slab): painted key, free-throw circle, baseline/sideline stripes,
// and a pole-mounted hoop (backboard, rim, net) at the baseline.
import * as THREE from 'three';
import { addMesh, box, cyl, cone } from './geo-utils.js';
import { stdMat, COURT_BLUE, COURT_GREEN, METAL_GALV } from './materials.js';
import { rngPick, rngRange } from './rng.js';

const PAINT_TONES = [0xb5442c, 0x2176ae, 0x1e6b3c, 0x7a5195];

export function buildBasketballCourt(spec, rng) {
  const g = new THREE.Group();
  g.name = 'basketball_court';
  const surfaceMat = stdMat(rngPick(rng, [COURT_BLUE, COURT_GREEN]), { roughness: 0.75 });
  const paintMat = stdMat(rngPick(rng, PAINT_TONES), { roughness: 0.7 });
  const lineMat = stdMat(0xffffff, { roughness: 0.5 });
  const poleMat = stdMat(METAL_GALV, { roughness: 0.4, metalness: 0.6 });
  const backboardMat = stdMat(0xf2f2f2, { roughness: 0.3, metalness: 0.05 });
  const rimMat = stdMat(0xd2601e, { roughness: 0.4, metalness: 0.5 });
  const netMat = stdMat(0xffffff, { roughness: 0.9, side: THREE.DoubleSide });
  const netSegs = Math.round(rngRange(rng, 8, 16)); // also varies triangle count across seeds

  const courtW = spec.size?.[0] ?? 15, courtD = spec.size?.[1] ?? 12;
  addMesh(g, box(courtW, 0.08, courtD), surfaceMat, { pos: [0, 0.04, 0] });

  // baseline/sideline border lines, raised a hair above the surface to avoid z-fighting
  const lineY = 0.085, lineW = 0.06;
  for (const [x, z, len, ry] of [
    [0, -courtD / 2 + lineW / 2, courtW, 0], [0, courtD / 2 - lineW / 2, courtW, 0],
    [-courtW / 2 + lineW / 2, 0, courtD, Math.PI / 2], [courtW / 2 - lineW / 2, 0, courtD, Math.PI / 2],
  ]) addMesh(g, box(len, 0.01, lineW), lineMat, { pos: [x, lineY, z], rot: [0, ry, 0] });

  // key (the painted lane) in front of the baseline nearest the hoop, plus its outline
  const baselineX = -courtW / 2;
  const keyD = 4.9, keyW = 3.6;
  const keyCx = baselineX + keyD / 2;
  addMesh(g, box(keyD, 0.005, keyW), paintMat, { pos: [keyCx, lineY - 0.002, 0] });
  for (const [x, z, len, ry] of [
    [baselineX + keyD, 0, keyW, Math.PI / 2],
    [keyCx, -keyW / 2, keyD, 0], [keyCx, keyW / 2, keyD, 0],
  ]) addMesh(g, box(len, 0.01, lineW), lineMat, { pos: [x, lineY, z], rot: [0, ry, 0] });

  // free-throw circle at the top of the key (half torus ring, laid flat)
  const ftR = keyW / 2;
  addMesh(g, new THREE.TorusGeometry(ftR, 0.03, 8, 24), lineMat, { pos: [baselineX + keyD, lineY, 0], rot: [Math.PI / 2, 0, 0] });

  // hoop: pole behind the baseline, overhang arm, backboard, rim, and a tapered net
  const rimH = 3.05, poleX = baselineX - 0.35, overhang = 1.2;
  addMesh(g, cyl(0.09, 0.1, rimH + 0.9, 10), poleMat, { pos: [poleX, (rimH + 0.9) / 2, 0] });
  addMesh(g, cyl(0.06, 0.06, overhang, 8), poleMat, { pos: [poleX + overhang / 2, rimH + 0.55, 0], rot: [0, 0, Math.PI / 2] });
  const bbX = poleX + overhang;
  addMesh(g, box(0.05, 1.05, 1.8), backboardMat, { pos: [bbX, rimH + 0.45, 0] });
  addMesh(g, new THREE.TorusGeometry(0.23, 0.018, 8, 20), rimMat, { pos: [bbX + 0.28, rimH, 0], rot: [Math.PI / 2, 0, 0] });
  addMesh(g, cyl(0.18, 0.1, 0.42, netSegs, true), netMat, { pos: [bbX + 0.28, rimH - 0.21, 0] });

  return g;
}
