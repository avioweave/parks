// Dispatches a prop type + seed to its builder; shared entrypoint for the demo, tests and consumers.
import { CATALOG, normalizeType } from './catalog.js';
import { makeRng, mixSeed } from './rng.js';
import { countTriangles, allFinite, boundingBox } from './geo-utils.js';
import { buildPlaygroundWood } from './playground.js';
import { buildSplashpad } from './splashpad.js';
import { buildPicnicShelter } from './shelter.js';
import { buildFireLookoutTower } from './tower.js';
import { buildPool } from './pool.js';
import { buildBasketballCourt } from './basketball.js';
import { buildTennisCourt } from './tennis.js';
import { buildSkatePark } from './skatepark.js';
import { buildCampsite } from './campsite.js';
import { buildBenchGrill } from './benchgrill.js';
import { buildScenicOverlook } from './overlook.js';

const BUILDERS = {
  buildPlaygroundWood, buildSplashpad, buildPicnicShelter, buildFireLookoutTower, buildPool,
  buildBasketballCourt, buildTennisCourt, buildSkatePark, buildCampsite, buildBenchGrill, buildScenicOverlook,
};

export function resolveSpec(input = {}) {
  const type = normalizeType(input.type);
  if (!type) throw new Error(`unknown park prop type: ${input.type}`);
  const entry = CATALOG[type];
  return {
    type,
    size: input.size || entry.size,
    seed: input.seed ?? 1,
  };
}

/** Builds a THREE.Group for one park prop. Deterministic: same type+size+seed -> identical mesh. */
export function generateProp(input = {}) {
  const spec = resolveSpec(input);
  const seed = mixSeed(spec.type, spec.seed, Math.round(spec.size[0] * 100), Math.round(spec.size[1] * 100));
  const rng = makeRng(seed);
  const builderFn = BUILDERS[CATALOG[spec.type].builder];
  const group = builderFn(spec, rng);
  group.userData.type = spec.type;
  group.userData.spec = spec;
  group.userData.triangles = countTriangles(group);
  return group;
}

export function propStats(group) {
  const bb = boundingBox(group);
  return {
    triangles: countTriangles(group),
    finite: allFinite(group),
    size: [bb.max.x - bb.min.x, bb.max.y - bb.min.y, bb.max.z - bb.min.z],
    min: [bb.min.x, bb.min.y, bb.min.z],
    max: [bb.max.x, bb.max.y, bb.max.z],
  };
}
