// Pool with lifeguard equipment: in-ground rectangular pool, coping + deck, perimeter fence, and a
// raised lifeguard chair (A-frame with a ladder, seat, and a small sun canopy).
import * as THREE from 'three';
import { addMesh, box, cyl } from './geo-utils.js';
import { stdMat, CONCRETE, POOL_WATER, POOL_TILE, METAL_GALV, LIFEGUARD_RED } from './materials.js';
import { rngPick } from './rng.js';

const TILE_TONES = [POOL_TILE, 0x2f6a95, 0x4a9bb0, 0x27608a];
const CANOPY_TONES = [0xf3f0e6, 0xd9dde8, 0xeadfc8];

export function buildPool(spec, rng) {
  const g = new THREE.Group();
  g.name = 'pool';
  const deckMat = stdMat(CONCRETE, { roughness: 0.9 });
  const copingMat = stdMat(0xd8d2c4, { roughness: 0.85 });
  const tileMat = stdMat(rngPick(rng, TILE_TONES), { roughness: 0.5, metalness: 0.1 });
  const waterMat = stdMat(POOL_WATER, { roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.88 });
  const fenceMat = stdMat(METAL_GALV, { roughness: 0.4, metalness: 0.7 });
  const chairMat = stdMat(METAL_GALV, { roughness: 0.4, metalness: 0.7 });
  const seatMat = stdMat(LIFEGUARD_RED, { roughness: 0.6 });
  const canopyMat = stdMat(rngPick(rng, CANOPY_TONES), { roughness: 0.7 });

  const poolW = spec.size?.[0] ?? 14, poolD = spec.size?.[1] ?? 7.5, depth = 1.6;
  const deckMargin = 3.5;

  addMesh(g, box(poolW + deckMargin * 2, 0.12, poolD + deckMargin * 2), deckMat, { pos: [0, -0.1, 0] });

  // coping: a border frame around the basin's top edge (NOT a full lid -- the water/basin must
  // stay visible looking straight down from above).
  const copeW = 0.4;
  for (const z of [-(poolD / 2 + copeW / 2), poolD / 2 + copeW / 2]) addMesh(g, box(poolW + copeW * 2, 0.08, copeW), copingMat, { pos: [0, 0, z] });
  for (const x of [-(poolW / 2 + copeW / 2), poolW / 2 + copeW / 2]) addMesh(g, box(copeW, 0.08, poolD), copingMat, { pos: [x, 0, 0] });
  addMesh(g, box(poolW - 0.3, depth, 0.15), tileMat, { pos: [0, -depth / 2, -(poolD / 2 - 0.15)] });
  addMesh(g, box(poolW - 0.3, depth, 0.15), tileMat, { pos: [0, -depth / 2, (poolD / 2 - 0.15)] });
  addMesh(g, box(0.15, depth, poolD - 0.3), tileMat, { pos: [-(poolW / 2 - 0.15), -depth / 2, 0] });
  addMesh(g, box(0.15, depth, poolD - 0.3), tileMat, { pos: [(poolW / 2 - 0.15), -depth / 2, 0] });
  addMesh(g, box(poolW - 0.6, 0.1, poolD - 0.6), tileMat, { pos: [0, -depth, 0] });
  addMesh(g, box(poolW - 0.6, 0.02, poolD - 0.6), waterMat, { pos: [0, -0.12, 0] });

  // perimeter safety fence (posts + horizontal rails) set back on the deck
  const fenceHalfW = poolW / 2 + deckMargin - 0.6, fenceHalfD = poolD / 2 + deckMargin - 0.6, fenceH = 1.2;
  const postsPerSideW = 6, postsPerSideD = 4;
  for (const sz of [-fenceHalfD, fenceHalfD]) {
    for (let i = 0; i <= postsPerSideW; i++) addMesh(g, cyl(0.03, 0.03, fenceH, 6), fenceMat, { pos: [-fenceHalfW + (i / postsPerSideW) * fenceHalfW * 2, fenceH / 2, sz] });
    for (const ry of [0]) addMesh(g, box(fenceHalfW * 2, 0.03, 0.03), fenceMat, { pos: [0, fenceH * 0.85, sz] });
    addMesh(g, box(fenceHalfW * 2, 0.03, 0.03), fenceMat, { pos: [0, fenceH * 0.4, sz] });
  }
  for (const sx of [-fenceHalfW, fenceHalfW]) {
    for (let i = 0; i <= postsPerSideD; i++) addMesh(g, cyl(0.03, 0.03, fenceH, 6), fenceMat, { pos: [sx, fenceH / 2, -fenceHalfD + (i / postsPerSideD) * fenceHalfD * 2] });
    addMesh(g, box(0.03, 0.03, fenceHalfD * 2), fenceMat, { pos: [sx, fenceH * 0.85, 0], rot: [0, Math.PI / 2, 0] });
    addMesh(g, box(0.03, 0.03, fenceHalfD * 2), fenceMat, { pos: [sx, fenceH * 0.4, 0], rot: [0, Math.PI / 2, 0] });
  }

  // lifeguard chair at poolside: A-frame legs, ladder, seat, footrest, sun canopy
  const chairX = -(poolW / 2 + 1.4), seatH = 1.9;
  for (const side of [-1, 1]) addMesh(g, cyl(0.06, 0.06, Math.hypot(seatH, 0.6), 8), chairMat, {
    pos: [chairX, seatH / 2, side * 0.45], rot: [Math.atan2(0.6, seatH) * -1, 0, 0],
  });
  for (let i = 0; i < 5; i++) addMesh(g, box(0.9, 0.03, 0.04), chairMat, { pos: [chairX, 0.3 + i * (seatH * 0.75 / 5), -0.1] });
  addMesh(g, box(0.55, 0.06, 0.55), seatMat, { pos: [chairX, seatH, 0] });
  addMesh(g, box(0.5, 0.4, 0.05), seatMat, { pos: [chairX, seatH + 0.22, -0.26] });
  addMesh(g, box(0.5, 0.03, 0.3), chairMat, { pos: [chairX, seatH * 0.5, 0.42] });
  addMesh(g, cyl(0.03, 0.03, 1.4, 6), chairMat, { pos: [chairX, seatH + 0.7, 0] });
  addMesh(g, cyl(0.9, 0.9, 0.04, 10), canopyMat, { pos: [chairX, seatH + 1.4, 0] });

  return g;
}
