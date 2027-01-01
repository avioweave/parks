// Scenic overlook: a raised timber-decked viewing platform on posts, guardrail on the three
// land-side edges plus a lower viewing rail on the open side, and a two-post interpretive sign.
import * as THREE from 'three';
import { addMesh, box, cyl } from './geo-utils.js';
import { stdMat, WOOD_TONES, WOOD_DECK_TONES, METAL_GALV, ROOF_BROWN } from './materials.js';
import { rngPick, rngRange } from './rng.js';

export function buildScenicOverlook(spec, rng) {
  const g = new THREE.Group();
  g.name = 'scenic_overlook';
  const postMat = stdMat(rngPick(rng, WOOD_TONES));
  const deckMat = stdMat(rngPick(rng, WOOD_DECK_TONES));
  const railMat = stdMat(METAL_GALV, { roughness: 0.5, metalness: 0.55 });
  const signPostMat = stdMat(rngPick(rng, WOOD_TONES));
  const signPanelMat = stdMat(ROOF_BROWN, { roughness: 0.7 });

  const W = spec.size?.[0] ?? 6, D = spec.size?.[1] ?? 5;
  const deckH = rngRange(rng, 1.2, 2.2);

  // support posts (deck is raised, as an overlook typically sits at a slope/drop-off edge)
  const postR = 0.1;
  const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sz]) => [sx * (W / 2 - 0.25), sz * (D / 2 - 0.25)]);
  for (const [x, z] of corners) addMesh(g, cyl(postR, postR, deckH, 8), postMat, { pos: [x, deckH / 2, z] });
  addMesh(g, box(W, 0.1, D), deckMat, { pos: [0, deckH, 0] });
  // a few decking planks for visible plank lines
  const plankCount = 6;
  for (let i = 0; i < plankCount; i++) {
    const z = (i / (plankCount - 1) - 0.5) * (D - 0.2);
    addMesh(g, box(W - 0.1, 0.012, D / plankCount * 0.85), deckMat, { pos: [0, deckH + 0.056, z] });
  }

  // guardrail: full height on the three "land" edges (back + two sides), a lower viewing rail
  // plus a waist-high handrail on the open "view" edge (+X, facing out over the scenery)
  const railH = 1.05, viewRailH = 0.55;
  // back edge (-X) and both side edges (+-Z): full guardrail with mid-rail
  const fullEdges = [[-W / 2, 0, D, Math.PI / 2], [0, -D / 2, W, 0], [0, D / 2, W, 0]];
  for (const [x, z, len, ry] of fullEdges) {
    addMesh(g, box(len, 0.06, 0.06), railMat, { pos: [x, deckH + railH, z], rot: [0, ry, 0] });
    addMesh(g, box(len, 0.04, 0.04), railMat, { pos: [x, deckH + railH * 0.55, z], rot: [0, ry, 0] });
    const posts = Math.max(2, Math.round(len / 1.0));
    for (let i = 0; i <= posts; i++) {
      const t = i / posts - 0.5;
      const px = ry ? x : x + t * len, pz = ry ? z + t * len : z;
      addMesh(g, cyl(0.03, 0.03, railH, 6), railMat, { pos: [px, deckH + railH / 2, pz] });
    }
  }
  // open/view edge (+X): lower rail only, so the view isn't blocked
  addMesh(g, box(D, 0.05, 0.05), railMat, { pos: [W / 2, deckH + viewRailH, 0], rot: [0, Math.PI / 2, 0] });
  for (let i = 0; i <= 3; i++) {
    const t = i / 3 - 0.5;
    addMesh(g, cyl(0.03, 0.03, viewRailH, 6), railMat, { pos: [W / 2, deckH + viewRailH / 2, t * D] });
  }

  // interpretive sign near the open edge: two posts + a slightly angled reading panel
  const signX = W / 2 - 0.9, signH = 1.1;
  for (const z of [-0.35, 0.35]) addMesh(g, cyl(0.05, 0.05, signH, 8), signPostMat, { pos: [signX, deckH + signH / 2, z] });
  addMesh(g, box(0.05, 0.7, 0.9), signPanelMat, { pos: [signX, deckH + signH * 0.78, 0], rot: [0.5, 0, 0] });

  return g;
}
