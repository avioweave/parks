// Shared, cheap MeshStandardMaterial presets. One material instance per color key per generated
// prop (not per-mesh, not globally cached) so each prop's THREE.Group disposes cleanly on its own.
import * as THREE from 'three';

export function stdMat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0.05, ...opts });
}

// Weathered/treated lumber tones for the wooden-era playground equipment (Fantasyland-style
// post-and-platform timber), distinct from the galvanized-metal tones used elsewhere.
export const WOOD_TONES = [0x9a6b3f, 0x8a5a33, 0xa9794d, 0x7d5230, 0x95673c];
export const WOOD_DECK_TONES = [0x6e4a2c, 0x7a5330, 0x63431f];
export const PLASTIC_TONES = [0xd1495b, 0x2176ae, 0xedae49, 0x118a4a, 0x7a5195];
export const METAL_GALV = 0xb9bfc6;
export const CONCRETE = 0xb7b0a3;
export const POOL_WATER = 0x3a93c4;
export const POOL_TILE = 0x3f7fae;
export const SAFETY_SURFACE = 0xb55239; // rubberized mulch / poured-in-place safety surfacing
export const LIFEGUARD_RED = 0xc23b3b;
export const ROOF_BROWN = 0x5c4330;
export const ROOF_GREEN = 0x3f6b4a;

export function makeMaterials(rng, tones) {
  const idx = Math.floor(rng() * tones.length) % tones.length;
  return stdMat(tones[idx]);
}
