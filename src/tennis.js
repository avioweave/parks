// Tennis court: hard-court surface with the standard line layout (baselines, singles/doubles
// sidelines, service boxes, center line), a center net on two posts, and a perimeter chain-link fence.
import * as THREE from 'three';
import { addMesh, box, cyl } from './geo-utils.js';
import { stdMat, COURT_GREEN, COURT_RED, METAL_GALV } from './materials.js';
import { rngPick, rngRange } from './rng.js';

const SURFACE_TONES = [COURT_GREEN, 0x1b4f72, 0x2e7d32, 0x2f5f8a];
const SURROUND_TONES = [COURT_RED, 0x7a5a3a, 0x555555];

export function buildTennisCourt(spec, rng) {
  const g = new THREE.Group();
  g.name = 'tennis_court';
  const insideMat = stdMat(rngPick(rng, SURFACE_TONES), { roughness: 0.8 });
  const surroundMat = stdMat(rngPick(rng, SURROUND_TONES), { roughness: 0.8 });
  const lineMat = stdMat(0xffffff, { roughness: 0.5 });
  const postMat = stdMat(METAL_GALV, { roughness: 0.4, metalness: 0.6 });
  const netMat = stdMat(0x777777, { roughness: 0.9, side: THREE.DoubleSide, transparent: true, opacity: 0.45 });
  const fenceMat = stdMat(0x888888, { roughness: 0.5, metalness: 0.4, transparent: true, opacity: 0.35, side: THREE.DoubleSide });
  const fenceSegs = Math.round(rngRange(rng, 6, 14)); // also varies triangle count across seeds

  // real doubles court is 23.77m x 10.97m; keep full real proportions but let `spec.size`
  // scale the whole layout so the catalog's smaller default footprint still reads correctly.
  const realW = 23.77, realD = 10.97;
  const courtW = spec.size?.[0] ?? 18, courtD = spec.size?.[1] ?? 9;
  const sx = courtW / realW, sz = courtD / realD;
  const margin = 2.2 * Math.min(sx, sz);

  addMesh(g, box(courtW + margin * 2, 0.07, courtD + margin * 2), surroundMat, { pos: [0, 0.035, 0] });
  addMesh(g, box(courtW, 0.08, courtD), insideMat, { pos: [0, 0.04, 0] });

  const lineY = 0.085, lineW = 0.05 * Math.max(sx, sz);
  const singlesInset = 1.37 * sz; // doubles alley width, scaled
  const serviceLineX = 6.4 * sx; // distance from net to service line, scaled to half-court
  // baselines + doubles sidelines (outer rectangle)
  for (const [x, z, len, ry] of [
    [0, -courtD / 2, courtW, 0], [0, courtD / 2, courtW, 0],
    [-courtW / 2, 0, courtD, Math.PI / 2], [courtW / 2, 0, courtD, Math.PI / 2],
  ]) addMesh(g, box(len, 0.01, lineW), lineMat, { pos: [x, lineY, z], rot: [0, ry, 0] });
  // singles sidelines (inset from the doubles alleys)
  for (const z of [-(courtD / 2 - singlesInset), courtD / 2 - singlesInset]) {
    addMesh(g, box(courtW, 0.01, lineW), lineMat, { pos: [0, lineY, z] });
  }
  // service lines (both sides of net) + center service line + net-line center mark
  for (const x of [-serviceLineX, serviceLineX]) {
    addMesh(g, box(lineW, 0.01, courtD - singlesInset * 2), lineMat, { pos: [x, lineY, 0], rot: [0, Math.PI / 2, 0] });
  }
  addMesh(g, box(serviceLineX * 2, 0.01, lineW), lineMat, { pos: [0, lineY, 0], rot: [0, Math.PI / 2, 0] });

  // net: two posts at the singles/doubles sideline extent + a sagging strip between them
  const netH = 1.07, netPostX = 0;
  for (const z of [-(courtD / 2 + 0.2), courtD / 2 + 0.2]) {
    addMesh(g, cyl(0.04, 0.04, netH, 8), postMat, { pos: [netPostX, netH / 2, z] });
  }
  addMesh(g, box(0.01, netH - 0.14, courtD + 0.4), netMat, { pos: [netPostX, (netH - 0.14) / 2 + 0.07, 0] });
  addMesh(g, box(0.01, 0.03, courtD + 0.4), lineMat, { pos: [netPostX, netH - 0.02, 0] }); // white net band

  // perimeter chain-link fence: posts + horizontal rails (see-through, like the pool's safety
  // fence) rather than solid panels -- a solid box reads as a wall, not a chain-link fence.
  const fenceH = 3.0;
  const fenceHalfW = courtW / 2 + margin - 0.3, fenceHalfD = courtD / 2 + margin - 0.3;
  const postsPerSideW = Math.max(4, Math.round(fenceHalfW / 1.6));
  const postsPerSideD = Math.max(3, Math.round(fenceHalfD / 1.6));
  for (const sz of [-fenceHalfD, fenceHalfD]) {
    for (let i = 0; i <= postsPerSideW; i++) addMesh(g, cyl(0.03, 0.03, fenceH, fenceSegs), postMat, { pos: [-fenceHalfW + (i / postsPerSideW) * fenceHalfW * 2, fenceH / 2, sz] });
    for (const t of [0.4, 0.7, 1.0]) addMesh(g, box(fenceHalfW * 2, 0.03, 0.03), postMat, { pos: [0, fenceH * t, sz] });
    addMesh(g, box(fenceHalfW * 2, fenceH * 0.6, 0.01), fenceMat, { pos: [0, fenceH * 0.4, sz] });
  }
  for (const sx of [-fenceHalfW, fenceHalfW]) {
    for (let i = 0; i <= postsPerSideD; i++) addMesh(g, cyl(0.03, 0.03, fenceH, fenceSegs), postMat, { pos: [sx, fenceH / 2, -fenceHalfD + (i / postsPerSideD) * fenceHalfD * 2] });
    for (const t of [0.4, 0.7, 1.0]) addMesh(g, box(0.03, 0.03, fenceHalfD * 2), postMat, { pos: [sx, fenceH * t, 0], rot: [0, Math.PI / 2, 0] });
    addMesh(g, box(0.01, fenceH * 0.6, fenceHalfD * 2), fenceMat, { pos: [sx, fenceH * 0.4, 0], rot: [0, Math.PI / 2, 0] });
  }

  return g;
}
