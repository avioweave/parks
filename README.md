<a href="https://avioweave.github.io/"><img src="https://avioweave.github.io/brand/avioweave-icon-rounded.svg" width="32" height="32" alt="AvioWeave" align="left"></a>

# AvioWeave Parks

> **Working codename — not yet confirmed by Lewis.**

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

## What's in scope

### Camping & campground infrastructure
- Campsites, cabins, campground road loops, fire rings, bear boxes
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
- Picnic tables and picnic shelters, BBQ grills, splash pads, drinking fountains, benches
- Gate houses (see Camping above), fire watch / lookout towers, scenic overlook structures (platforms,
  railings, interpretive signage mounts)

### Courts & fields
- Tennis courts, pickleball courts, skate parks, soccer fields, baseball fields/diamonds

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

## Building geometry: use avioweave-buildings for the gate house

[avioweave/avioweave-buildings](https://git.lewismoten.com/lewismoten/avioweave-buildings) (private Forgejo
repo; not yet on GitHub) is the parametric building generator already used by AvioWeave Sim. It now has a
`gatehouse` catalog type purpose-built for this repo's "gate houses — park entrance control points" item
above: a small walk-up booth with a glazed ticket window and a striped boom gate, deliberately *not* a
scaled-down copy of any of its other building types. **Generate park entrance booths from that `gatehouse`
type rather than building parallel entrance-booth geometry here.**

This does not cover the fire watch/lookout tower (a freestanding lookout structure, not a gated booth) —
that stays in scope here as its own item.

## Not in scope here
- Watercraft (canoes/kayaks/small boats) — [avioweave/watercraft](https://github.com/avioweave/watercraft)
- Cars/trucks — [avioweave/automobiles](https://github.com/avioweave/automobiles)
- Rail bridges/trestles — [avioweave/railroad](https://github.com/avioweave/railroad)
- Rivers/lakes/hydrology — [avioweave/water](https://github.com/avioweave/water)
- Cultivated garden beds/plantings generally — [avioweave/garden](https://github.com/avioweave/garden)
  (the botanical conservatory building itself: see scoping call above)

## License
MIT — see [LICENSE](LICENSE).
