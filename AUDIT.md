# Parks — audit findings (2027-01-01)

## What was checked
- Fresh clone, `npm install`, `npm test` (9/9 passing, no changes needed).
- Live demo (https://avioweave.github.io/parks/) loaded in a real browser: zero console errors.
- Ran the repo's own real headless-browser suite (`test/browser-demo.mjs`) against a served repo
  root: all 11 v1/v1.1 prop types render individually, in the combined catalog view, and with a
  seed-variation re-render (23 total checks) with **zero console errors**.
- Coverage vs. Lewis's own verbatim wishlist (quoted in full in the README): the README already
  honestly documents, in its own "What's in scope (full Vision, not all built yet)" section, every
  item not yet built (camping cabins, gate houses, trail systems + Appalachian Trail-specific
  waymarking, pedestrian bridges, the Fantasyland botanical-garden conservatory, soccer/baseball
  fields, pickleball courts, standalone benches/fountains) and frames the current 11 types as
  "Scope v1 / v1.1," a deliberately-thin-first slice rather than a silent gap. This is the kind of
  thin-coverage-vs-stated-scope the cross-audit asked to check for — it's already transparently
  flagged in the repo's own README, not a hidden gap needing a fix here.

## Bug found and fixed: `test:browser` was undocumented-broken on a fresh clone
Same root cause as railroad (see railroad/AUDIT.md for the full description): `package.json`'s
`test:browser` script `require()`s `playwright` directly, but `devDependencies` only listed
`three` — `playwright` was missing. A fresh clone's `npm install` left the README-documented
`npm run test:browser` command failing with `Cannot find module 'playwright'`.

**Fix**: added `"playwright": "^1.66.1"` to `devDependencies` (commit on `main`). Verified with a
completely fresh clone + `npm install`: `playwright` now installs automatically, and
`npm run test:browser` runs clean (23/23 checks, 0 errors) against a served copy of the repo.

## Signs-catalog cross-check
Parks does not import `@avioweave/signs`. Its `scenic_overlook` prop builds its own "two-post
interpretive sign" locally in `overlook.js` rather than via the signs catalog — see signs/AUDIT.md
for the full cross-repo finding (signs' catalog is currently an orphan library nothing in the org
actually calls into yet). Not treated as a parks-side bug; flagged for Lewis's call in signs'
own AUDIT.md.

## Needs Lewis's decision
None beyond the cross-repo signs-integration question already raised in signs/AUDIT.md. The v1.1
vs. full-vision gap is a scope choice the repo's own README already states plainly, not something
requiring a fresh decision from this audit.
