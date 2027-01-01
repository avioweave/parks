// Unit tests: determinism, every catalog type builds with finite geometry, triangle budgets,
// bounding-box sanity, and README/VERSION consistency -- node --test test/*.test.mjs.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { generateProp, propStats, TYPE_KEYS, CATALOG, normalizeType, VERSION } from '../src/index.js';

test('version matches package.json', () => {
  const pkg = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url)));
  assert.equal(VERSION, pkg.version);
});

test('catalog has exactly the eleven v1/v1.1 types, each with a builder and a label', () => {
  assert.equal(TYPE_KEYS.length, 11);
  for (const t of TYPE_KEYS) {
    assert.ok(CATALOG[t].label, `${t} has a label`);
    assert.ok(CATALOG[t].builder, `${t} has a builder`);
    assert.ok(Array.isArray(CATALOG[t].size) && CATALOG[t].size.length === 2, `${t} has a size`);
  }
});

test('every type builds with finite, non-degenerate geometry', () => {
  for (const type of TYPE_KEYS) {
    const group = generateProp({ type, seed: 7 });
    const stats = propStats(group);
    assert.ok(stats.finite, `${type}: all vertex positions finite`);
    assert.ok(stats.triangles > 50, `${type}: has real geometry (${stats.triangles} tris)`);
    assert.ok(stats.size[0] > 0.3 && stats.size[1] > 0.3 && stats.size[2] > 0.3, `${type}: real bounding box ${JSON.stringify(stats.size)}`);
    assert.ok(stats.min[1] >= -3, `${type}: not absurdly below ground (${stats.min[1]})`);
  }
});

test('deterministic: same type + size + seed = byte-identical geometry', () => {
  for (const type of TYPE_KEYS) {
    const a = generateProp({ type, seed: 42 });
    const b = generateProp({ type, seed: 42 });
    const sum = (g) => { let s = 0; g.traverse((o) => { if (!o.isMesh) return; const p = o.geometry.attributes.position.array; for (let i = 0; i < p.length; i++) s = (s * 31 + Math.round(p[i] * 1000)) | 0; }); return s; };
    assert.equal(sum(a), sum(b), `${type}: identical seed produces identical mesh`);
  }
});

test('different seeds produce different geometry (variation actually happens)', () => {
  for (const type of TYPE_KEYS) {
    const a = generateProp({ type, seed: 1 });
    const b = generateProp({ type, seed: 2 });
    const sum = (g) => { let s = 0; g.traverse((o) => { if (!o.isMesh) return; const m = o.material; s += (m.color ? m.color.getHex() : 0); }); return s; };
    // At least material color choices should differ across most types for different seeds.
    const colorsDiffer = sum(a) !== sum(b);
    const trisDiffer = propStats(a).triangles !== propStats(b).triangles;
    assert.ok(colorsDiffer || trisDiffer, `${type}: seed 1 vs seed 2 differ somehow`);
  }
});

test('triangle budgets stay sane for discrete, non-batched park props', () => {
  const budget = {
    playground_wood: 3000, splashpad: 1500, picnic_shelter: 1500, fire_lookout_tower: 3000, pool: 3000,
    basketball_court: 2000, tennis_court: 2500, skate_park: 1500, campsite: 2000, bench_grill: 2000, scenic_overlook: 2000,
  };
  for (const type of TYPE_KEYS) {
    const stats = propStats(generateProp({ type, seed: 3 }));
    assert.ok(stats.triangles <= budget[type], `${type}: ${stats.triangles} tris <= ${budget[type]}`);
  }
});

test('normalizeType resolves real-world aliases', () => {
  assert.equal(normalizeType('Playground'), 'playground_wood');
  assert.equal(normalizeType('fantasyland'), 'playground_wood');
  assert.equal(normalizeType('spray pad'), 'splashpad');
  assert.equal(normalizeType('pavilion'), 'picnic_shelter');
  assert.equal(normalizeType('fire tower'), 'fire_lookout_tower');
  assert.equal(normalizeType('swimming pool'), 'pool');
  assert.equal(normalizeType('hoop'), 'basketball_court');
  assert.equal(normalizeType('tennis'), 'tennis_court');
  assert.equal(normalizeType('skatepark'), 'skate_park');
  assert.equal(normalizeType('campground'), 'campsite');
  assert.equal(normalizeType('bbq'), 'bench_grill');
  assert.equal(normalizeType('vista'), 'scenic_overlook');
  assert.equal(normalizeType('bogus-type'), null);
});

test('resolveSpec rejects unknown types with a clear error', () => {
  assert.throws(() => generateProp({ type: 'kayak' }), /unknown park prop type/);
});

test('README documents every v1 type by its catalog label', () => {
  const readme = fs.readFileSync(new URL('../README.md', import.meta.url), 'utf8');
  for (const type of TYPE_KEYS) {
    const words = CATALOG[type].label.split(/[^a-z0-9]+/i).filter((w) => w.length > 3);
    const anyWordPresent = words.some((w) => readme.toLowerCase().includes(w.toLowerCase()));
    assert.ok(anyWordPresent, `README mentions something from ${type}'s label`);
  }
});
