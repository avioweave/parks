// AvioWeave Parks catalog: v1 shipped five types; v1.1 adds six more real-world park/rec
// facilities from Lewis's full Vision list (see README "Scope v1.1"). camping/trails/A.T.
// waymarking/pedestrian bridges/gate houses/botanical conservatory remain deferred past this pass.
export const TYPE_KEYS = [
  'playground_wood', 'splashpad', 'picnic_shelter', 'fire_lookout_tower', 'pool',
  'basketball_court', 'tennis_court', 'skate_park', 'campsite', 'bench_grill', 'scenic_overlook',
];

export const CATALOG = {
  playground_wood: {
    label: 'Wooden playground equipment (Fantasyland-era)',
    builder: 'buildPlaygroundWood',
    size: [10, 8],
    desc: 'Post-and-platform timber tower/tunnel/slide/swing structure, the 1970s-90s wooden-playground '
      + 'style cited by Fantasyland Playground (Lions Park, Front Royal, VA, built 1993). Cites the era '
      + 'and general form only, per the README scope note -- not a specific as-built layout.',
  },
  splashpad: {
    label: 'Splashpad',
    builder: 'buildSplashpad',
    size: [9, 9],
    desc: 'Flat poured concrete pad with ground-mounted water jets/spray features and a surrounding drain apron.',
  },
  picnic_shelter: {
    label: 'Picnic shelter / pavilion',
    builder: 'buildPicnicShelter',
    size: [8, 6],
    desc: 'Open-sided gable-roofed pavilion on posts, over one or more picnic tables.',
  },
  fire_lookout_tower: {
    label: 'Fire watch / lookout tower',
    builder: 'buildFireLookoutTower',
    size: [5, 5],
    desc: 'Timber/steel-leg lookout tower with a stair/ladder and an enclosed observation cab at the top.',
  },
  pool: {
    label: 'Pool with lifeguard equipment',
    builder: 'buildPool',
    size: [16, 10],
    desc: 'In-ground rectangular pool, coping and deck, perimeter fence, and a raised lifeguard chair.',
  },
  basketball_court: {
    label: 'Basketball court with hoop',
    builder: 'buildBasketballCourt',
    size: [15, 12],
    desc: 'Half-court painted slab (key, free-throw circle, baseline/sideline stripes) with a pole-mounted '
      + 'backboard, rim, and net at the baseline.',
  },
  tennis_court: {
    label: 'Tennis court',
    builder: 'buildTennisCourt',
    size: [18, 9],
    desc: 'Hard-court surface with the standard baseline/sideline/service-box line layout, a center net '
      + 'on two posts, and a perimeter chain-link fence.',
  },
  skate_park: {
    label: 'Skate park',
    builder: 'buildSkatePark',
    size: [14, 10],
    desc: 'Concrete plaza with two facing quarter-pipe ramps, a raised grind rail, and a low manual/fun box.',
  },
  campsite: {
    label: 'Campsite (fire ring, picnic table, bear box)',
    builder: 'buildCampsite',
    size: [8, 7],
    desc: 'Developed-campground site kit: gravel tent pad, a stone-ringed steel fire ring, a picnic table, '
      + 'and a bear-proof food storage box on legs.',
  },
  bench_grill: {
    label: 'Park bench / grill combo',
    builder: 'buildBenchGrill',
    size: [4, 2],
    desc: 'Slatted wood-and-steel park bench paired with a pedestal charcoal grill on its own concrete pad.',
  },
  scenic_overlook: {
    label: 'Scenic overlook platform',
    builder: 'buildScenicOverlook',
    size: [6, 5],
    desc: 'Raised timber-decked viewing platform on posts with guardrail on three sides, a lower viewing '
      + 'rail on the open side, and a two-post interpretive sign.',
  },
};

export function normalizeType(type) {
  const t = String(type || '').toLowerCase().replace(/[\s-]+/g, '_');
  if (CATALOG[t]) return t;
  const aliases = {
    playground: 'playground_wood', wooden_playground: 'playground_wood', fantasyland: 'playground_wood',
    splash_pad: 'splashpad', spray_pad: 'splashpad',
    pavilion: 'picnic_shelter', shelter: 'picnic_shelter', picnic_pavilion: 'picnic_shelter',
    lookout: 'fire_lookout_tower', lookout_tower: 'fire_lookout_tower', fire_tower: 'fire_lookout_tower', fire_watch_tower: 'fire_lookout_tower',
    swimming_pool: 'pool', pool_lifeguard: 'pool',
    basketball: 'basketball_court', hoop: 'basketball_court', basketball_hoop: 'basketball_court',
    tennis: 'tennis_court',
    skatepark: 'skate_park', skate_ramp: 'skate_park',
    campground: 'campsite', camp_site: 'campsite', fire_ring: 'campsite', bear_box: 'campsite',
    bench: 'bench_grill', grill: 'bench_grill', bbq: 'bench_grill', park_bench: 'bench_grill',
    overlook: 'scenic_overlook', overlook_platform: 'scenic_overlook', vista: 'scenic_overlook',
  };
  return aliases[t] || null;
}
