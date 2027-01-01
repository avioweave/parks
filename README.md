<a href="https://avioweave.github.io/"><img src="https://avioweave.github.io/brand/avioweave-icon-rounded.svg" width="32" height="32" alt="AvioWeave" align="left"></a>

# AvioWeave Parks

<img src="icon.svg" width="72" height="72" alt="icon" align="right">


Parks & recreation infrastructure for browser flight sims and the county sim: camping and campground
buildings, trail systems and waymarking, play and sport facilities, water-recreation features, and
pedestrian bridges. Part of the [AvioWeave](https://github.com/avioweave) family. All AvioWeave
libraries: https://github.com/avioweave and https://avioweave.github.io/

**See the family together:** [AvioWeave Sim](https://github.com/avioweave/sim) drives and flies a real
county (Warren County, Virginia). This repo supplies the county's parks and rec facilities to it.

## Vision

Lewis's own wishlist (Dec 2026), quoted in full so scope isn't guessed at:

> "We are also going to need a repo for watercraft, automobiles, parks & rec (camping, cabins, gates,
> trails, trail markers). We have the appalachia trail that comes through our county, as well as a few
> big parks. there is also the normal parks & rec stuff with picnic tables, bbq's, splashpad, fountains,
> different types of playground equipment, tennis courts, pickelball, skate park, soccer fields,
> baseball fields, pools & equipement (lifeguard), gate house, fire watch/lookout, overlook areas,
> benches, etc. Also - the park at Fantasyland is one of the last wooden playground parks, so that's
> another thing to support. paths around town have a few pedestrian bridges of varrying types, and one
> has a small botonical garden conservatory along it."

Watercraft and automobiles are split into their own repos ([avioweave/watercraft](https://github.com/avioweave/watercraft),
[avioweave/automobiles](https://github.com/avioweave/automobiles)) — distinct vehicle domains from
aircraft (Hangar) and rail (Railroad), not parks facilities. Everything else in the quote above lives
here.

## Scope v1 (what's actually built)

The Vision section below covers everything Lewis listed; this repo ships a real, tested, demoable
slice first rather than a thin, unfinished pass over the whole list. **v1 is five distinct prop/
structure types:**

1. **Wooden-era playground equipment** (`playground_wood`) — post-and-platform timber tower, tunnel,
   slide, railings and a swing set, citing Fantasyland Playground's era and general form (see below).
2. **Splashpad** (`splashpad`) — poured concrete pad, scattered ground jets, a goal-post-style spray
   arch, and a drain apron.
3. **Picnic shelter / pavilion** (`picnic_shelter`) — open-sided gable-roofed pavilion on posts, over
   a picnic table.
4. **Fire watch / lookout tower** (`fire_lookout_tower`) — raked legs with cross-bracing, a switchback
   stair, and an enclosed observation cab under a pyramidal roof.
5. **Pool with lifeguard equipment** (`pool`) — in-ground rectangular pool with coping, deck, perimeter
   safety fence, and a raised lifeguard chair.

## Scope v1.1 (six more real park/rec facility types)

Same pattern as v1 -- a builder file per type, a catalog entry, tests, and the demo view picks it
up automatically (the demo iterates the catalog, it isn't hardcoded to five). These six cover more
of Lewis's courts/skate-park/camping/bench/overlook wishlist:

6. **Basketball court with hoop** (`basketball_court`) — half-court painted slab (key, free-throw
   circle, baseline/sideline stripes) with a pole-mounted backboard, rim, and net at the baseline.
7. **Tennis court** (`tennis_court`) — hard-court surface with the standard baseline/sideline/
   service-box line layout (proportioned to a real doubles court, scaled to the footprint), a center
   net on two posts, and a perimeter chain-link fence.
8. **Skate park** (`skate_park`) — concrete plaza with two facing quarter-pipe ramps, a raised grind
   rail, and a low manual/fun box.
9. **Campsite** (`campsite`) — developed-campground site kit: gravel tent pad, a stone-ringed steel
   fire ring, a picnic table, and a bear-proof food storage box on legs.
10. **Park bench / grill combo** (`bench_grill`) — slatted wood-and-steel park bench paired with a
    pedestal charcoal grill on its own concrete pad.
11. **Scenic overlook platform** (`scenic_overlook`) — raised timber-decked viewing platform on posts
    with guardrail on three sides, a lower viewing rail on the open side, and a two-post interpretive
    sign.

Everything else under "What's in scope" below (camping cabins, trails and A.T. waymarking, pedestrian
bridges, gate houses, the botanical conservatory, soccer/baseball fields, pickleball courts,
benches/fountains as standalone types, etc.) is real, intentional future scope for this repo — it is
documented so nothing gets guessed at or dropped, but it isn't built yet. Picking it up is a
straightforward repeat of this same pattern rather than a redesign.

**Live demo:** https://avioweave.github.io/parks/ — one prop at a time, or all eleven side by side.

## Using the library

```js
import { generateProp, propStats, TYPE_KEYS, CATALOG } from '@lewismoten/avioweave-parks';

const group = generateProp({ type: 'playground_wood', seed: 7 }); // a THREE.Group
const stats = propStats(group); // { triangles, finite, size, min, max }
```

`generateProp({ type, size, seed })` is deterministic: the same `type` + `size` + `seed` always
produces byte-identical geometry. `type` accepts the catalog keys above or common aliases
(`normalizeType('fantasyland')` → `'playground_wood'`, `normalizeType('pavilion')` → `'picnic_shelter'`,
`normalizeType('hoop')` → `'basketball_court'`, `normalizeType('campground')` → `'campsite'`,
`normalizeType('bbq')` → `'bench_grill'`, `normalizeType('vista')` → `'scenic_overlook'`, etc. — see
`src/catalog.js`).

### Development
```
npm install
npm test            # node --test test/*.test.mjs -- determinism, finite geometry, triangle budgets
npm run test:browser  # headless Playwright screenshots + console-error check of docs/
```

## What's in scope (full Vision, not all built yet -- see "Scope v1" above)

### Camping & campground infrastructure
- Campsites (`campsite` — fire ring, picnic table, bear box — built); cabins, campground road loops
  remain future scope
- Gates and **gate houses** — park entrance control points, distinct from Railroad's grade-crossing gates

### Trails & waymarking
- Trail surfaces and widths (dirt singletrack through paved multi-use paths), trailheads, kiosks
- Trail markers generally, plus an **Appalachian Trail–specific waymarking reference**: the real
  2 in × 6 in white rectangular paint blazes that mark the A.T. end-to-end (single blaze = stay the
  course, double blaze = turn ahead), per the Appalachian Trail Conservancy's own published standard.
  Warren County, Virginia is on the real A.T. corridor, which is why this gets first-class support
  rather than a generic "trail marker" stand-in.
- Blue-blazed side trails (ATC convention) as a distinct, lower-priority variant

### Playground equipment, by era/type
- Modern plastic/metal playground systems (current safety-standard norm)
- **Wooden-playground-equipment era**: post-and-platform timber structures (towers, tunnels, multiple
  slides, swing sets) that were the dominant playground style roughly the 1970s–90s before falling out
  of favor on safety/maintenance grounds and being largely replaced by plastic/metal equipment. Real
  local reference: **Fantasyland Playground**, Lions Park, Front Royal, VA — a large wooden play
  structure built by community volunteers in 1993, one of the last playgrounds of this type still
  standing locally. (Scope note: this repo cites Fantasyland's *era and general form* — community-built
  timber tower/slide/swing/tunnel playground — as the real-world precedent for the wooden-equipment
  variant; it does not invent a specific layout Lewis hasn't described.)
- Inclusive/accessible playground equipment as its own variant (distinct ramps, sensory panels, ground
  surfacing), separate from the standard and wooden eras above

### Standard park amenities
- Picnic tables and picnic shelters, BBQ grills, splash pads, drinking fountains, benches — a combined
  park bench / grill (`bench_grill`) is built; picnic shelters/tables, splashpads are built; standalone
  drinking fountains remain future scope.
- Gate houses (see Camping above), fire watch / lookout towers (built), scenic overlook structures
  (`scenic_overlook` — platform, railings, and an interpretive sign mount — built).

### Courts & fields
- Tennis courts (`tennis_court`) and basketball courts with hoops (`basketball_court`) are built.
  Pickleball courts, skate parks are built (`skate_park`); soccer fields and baseball fields/diamonds
  remain future scope.

### Pools & water recreation on land
- Pools, pool decking/fencing, and lifeguard equipment (lifeguard stands/chairs, rescue equipment
  mounts)

### Pedestrian bridges
- Multiple varying types — truss, suspension, and simple beam footbridges — scoped here explicitly
  because they are **not** rail infrastructure. [avioweave/railroad](https://github.com/avioweave/railroad)
  already covers rail-specific bridges and trestles; this repo's bridges are pedestrian/trail-path
  structures only, so there's no overlap.

### Scoping call: the botanical garden conservatory
Lewis mentioned "one [pedestrian bridge path] has a small botanical garden conservatory along it." A
real local match exists: **Dr. Seide Memorial Botanical Gardens**, which borders Lions Park (home of
Fantasyland) in Front Royal. **Decision: the conservatory structure itself is scoped OUT of this repo**
and tracked as a follow-up issue instead of built here. Reasoning: a conservatory (glass/greenhouse
structure) plus whatever planted-garden content it houses pulls in horticultural/greenhouse-specific
modeling that's a different domain from "pedestrian bridge along a path" — closer kin to
[avioweave/garden](https://github.com/avioweave/garden) (cultivated ornamentals) than to Parks' bridge
and facility structures. This repo will support the pedestrian bridge type the path needs; the
conservatory building is left for a dedicated issue/repo decision once Lewis weighs in. See
[avioweave/avioweave](https://github.com/avioweave/avioweave) ROADMAP.md for the tracked note.

## Not in scope here
- Watercraft (canoes/kayaks/small boats) — [avioweave/watercraft](https://github.com/avioweave/watercraft)
- Cars/trucks — [avioweave/automobiles](https://github.com/avioweave/automobiles)
- Rail bridges/trestles — [avioweave/railroad](https://github.com/avioweave/railroad)
- Rivers/lakes/hydrology — [avioweave/water](https://github.com/avioweave/water)
- Cultivated garden beds/plantings generally — [avioweave/garden](https://github.com/avioweave/garden)
  (the botanical conservatory building itself: see scoping call above)

## License
MIT — see [LICENSE](LICENSE).
