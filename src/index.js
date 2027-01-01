// AvioWeave Parks: procedural three.js park & recreation structures.
// v1 scope (see README "Scope v1"): five distinct prop/structure types, not the whole Vision list.
export const VERSION = '0.2.0';

export { CATALOG, TYPE_KEYS, normalizeType } from './catalog.js';
export { generateProp, resolveSpec, propStats } from './build.js';
export { makeRng, mixSeed, hashString } from './rng.js';
export { countTriangles, allFinite, boundingBox } from './geo-utils.js';
export { buildPlaygroundWood } from './playground.js';
export { buildSplashpad } from './splashpad.js';
export { buildPicnicShelter } from './shelter.js';
export { buildFireLookoutTower } from './tower.js';
export { buildPool } from './pool.js';
export { buildBasketballCourt } from './basketball.js';
export { buildTennisCourt } from './tennis.js';
export { buildSkatePark } from './skatepark.js';
export { buildCampsite } from './campsite.js';
export { buildBenchGrill } from './benchgrill.js';
export { buildScenicOverlook } from './overlook.js';
