// AvioWeave Parks v1 catalog: five distinct, clearly-bounded prop/structure types.
// Scope decision (see README "Scope v1"): camping/trails/courts/fields/bridges/conservatory are
// real parts of the Vision section above but are explicitly deferred past v1 -- these five give a
// fully working, tested, demoable slice rather than a thin pass over everything at once.
export const TYPE_KEYS = ['playground_wood', 'splashpad', 'picnic_shelter', 'fire_lookout_tower', 'pool'];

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
  };
  return aliases[t] || null;
}
