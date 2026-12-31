// Deterministic seeded RNG (mulberry32) + string hashing, same family convention as sibling
// AvioWeave repos (buildings/src/rng.js): identical seed -> identical output, every time.
export function hashString(s) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

export function mixSeed(...parts) {
  let h = 0x9e3779b9;
  for (const p of parts) {
    const n = typeof p === 'string' ? hashString(p) : (p >>> 0);
    h ^= n + 0x9e3779b9 + (h << 6) + (h >>> 2);
  }
  return h >>> 0;
}

export function makeRng(seed) {
  let a = (seed >>> 0) || 1;
  return function rng() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function rngRange(rng, lo, hi) { return lo + rng() * (hi - lo); }
export function rngPick(rng, arr) { return arr[Math.floor(rng() * arr.length) % arr.length]; }
