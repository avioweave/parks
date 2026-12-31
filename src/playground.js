// Wooden-era playground equipment (Fantasyland-style): post-and-platform timber tower, a tunnel,
// one slide, railings, and a swing set -- the dominant playground style roughly 1970s-90s before
// plastic/metal systems took over. See README "Scope v1" for the Fantasyland Playground citation.
import * as THREE from 'three';
import { addMesh, box, cyl } from './geo-utils.js';
import { stdMat, WOOD_TONES, WOOD_DECK_TONES, PLASTIC_TONES } from './materials.js';
import { rngPick, rngRange } from './rng.js';

export function buildPlaygroundWood(spec, rng) {
  const g = new THREE.Group();
  g.name = 'playground_wood';
  const postMat = stdMat(rngPick(rng, WOOD_TONES));
  const deckMat = stdMat(rngPick(rng, WOOD_DECK_TONES));
  const railMat = stdMat(rngPick(rng, WOOD_TONES));
  const slideMat = stdMat(rngPick(rng, PLASTIC_TONES), { roughness: 0.35, metalness: 0.1 });
  const chainMat = stdMat(0x3a3a3a, { roughness: 0.6, metalness: 0.7 });
  const seatMat = stdMat(rngPick(rng, PLASTIC_TONES), { roughness: 0.4 });

  const towerW = 2.4, towerD = 2.4, deckH = 1.8 + rngRange(rng, 0, 0.4);
  const postR = 0.09;
  const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sz]) => [sx * (towerW / 2 - postR), sz * (towerD / 2 - postR)]);
  for (const [x, z] of corners) addMesh(g, cyl(postR, postR, deckH + 0.6, 8), postMat, { pos: [x, (deckH + 0.6) / 2, z] });
  addMesh(g, box(towerW, 0.12, towerD), deckMat, { pos: [0, deckH, 0] });

  // railings around 3 of the 4 platform edges (the 4th is the slide exit)
  const railH = 0.7;
  const edges = [[0, towerD / 2, towerW, 0], [-towerW / 2, 0, towerD, Math.PI / 2], [towerW / 2, 0, towerD, Math.PI / 2]];
  for (const [x, z, len, ry] of edges) {
    addMesh(g, box(len, 0.08, 0.08), railMat, { pos: [x, deckH + railH, z], rot: [0, ry, 0] });
    for (let t = -0.5; t <= 0.5001; t += 0.5) {
      const px = ry ? x : x + t * len, pz = ry ? z + t * len : z;
      addMesh(g, cyl(0.04, 0.04, railH, 6), railMat, { pos: [px, deckH + railH / 2, pz] });
    }
  }

  // tunnel under the platform (open cylinder, axis along Z)
  addMesh(g, cyl(0.75, 0.75, towerD * 0.9, 12, true), deckMat, { pos: [0, 0.76, 0], rot: [Math.PI / 2, 0, 0] });

  // slide off the 4th edge: tilted bed + two low side rails, running to the ground
  const slideLen = 3.2, slideRun = Math.sqrt(slideLen * slideLen - deckH * deckH) || slideLen * 0.8;
  const slideAngle = Math.atan2(deckH, slideRun);
  const slideCenterX = -(towerW / 2 + slideRun / 2);
  addMesh(g, box(slideRun / Math.cos(slideAngle), 0.06, 0.55), slideMat, {
    pos: [slideCenterX, deckH / 2, 0], rot: [0, 0, slideAngle],
  });
  for (const sz of [-0.26, 0.26]) {
    addMesh(g, box(slideRun / Math.cos(slideAngle), 0.14, 0.03), slideMat, {
      pos: [slideCenterX, deckH / 2 + 0.07, sz], rot: [0, 0, slideAngle],
    });
  }

  // swing set: A-frame top beam + 4 raked legs + 2 swing seats on chains
  const swingX = towerW / 2 + 2.6, swingSpan = 3.6, topH = 2.3;
  const legAngle = 0.35;
  for (const side of [-1, 1]) {
    const bx = swingX + side * (swingSpan / 2 - 0.5) * 0; // single frame plane per side, offset below
    for (const dz of [-1, 1]) {
      addMesh(g, cyl(0.07, 0.07, topH / Math.cos(legAngle), 8), postMat, {
        pos: [swingX + side * Math.sin(legAngle) * topH * 0.5, topH / 2, dz * (swingSpan / 2 - 0.3)],
        rot: [0, 0, side * legAngle],
      });
    }
  }
  addMesh(g, cyl(0.09, 0.09, swingSpan, 8), postMat, { pos: [swingX, topH, 0], rot: [0, 0, Math.PI / 2] });
  for (const dz of [-0.9, 0.9]) {
    const chainLen = topH - 0.4;
    for (const dx of [-0.08, 0.08]) addMesh(g, cyl(0.012, 0.012, chainLen, 6), chainMat, { pos: [swingX + dx, topH - chainLen / 2, dz] });
    addMesh(g, box(0.45, 0.06, 0.18), seatMat, { pos: [swingX, topH - chainLen - 0.03, dz] });
  }

  g.userData.deckHeight = deckH;
  return g;
}
