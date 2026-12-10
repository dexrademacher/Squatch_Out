// Squatch Out! — 7 Developed Western Washington Dr. Seuss Mazes & 20 Endangered WA Animals
// Features:
//   - Smooth continuous left/right lateral sliding (MAX_LATERAL = 6.6 across corridor width)
//   - PNW Foraging: '.' Wild Raspberries (quick-swipe), 'U' Blueberry Bushes (0.85s pick),
//                   'A' Washington Apple Trees (1.6s climb & shake)
//   - Salish Sea Coves, Enchantments & Picture Lakes ('~'): blocks walking, allows Hunter sightlines across water!
//   - Mount Baker & Mount Rainier Slopes ('^','v','>','<'): uphill slowdowns & unstoppable downhill snow slides!
//   - San Juan Tourists & Seattle Crowds: animated pedestrians strolling trails & boardwalks!
//
// Grid legend:
//   '#' = Opaque Dr. Seuss evergreen / sandstone / island cove / city / glacier wall
//   '~' = Shimmering Salish Cove / Alpine Lake (blocks feet, hunters spot across water!)
//   '^','v','>','<' = Slope pointing UPHILL (opposite direction triggers unstoppable downhill slide!)
//   '.' = Trail with Wild Pacific Raspberries (Quick-Swipe)
//   'U' = Wild Evergreen Blueberry Bush (0.85s Timed Pick)
//   'A' = Washington Honeycrisp Apple Tree (1.6s Timed Climb & Pick)
//   'T' = Glowing Evergreen Hiding Tree ([F] to hide & recharge stamina!)
//   'S' = Henry start tile
//   'E' = Sasquatch Hunter patrol spawn
//   'C' = Parked Escape Jeep
//   Endangered WA Animals & Nests:
//     '1'->'a' Marbled Murrelet         'K'->'k' Cascade Red Fox
//     '2'->'b' Tufted Puffin            'P'->'p' Mt. Rainier White-Tailed Ptarmigan
//     '3'->'c' Northern Spotted Owl     'Y'->'y' Canada Lynx
//     '4'->'d' Pacific Fisher           'Z'->'z' Grizzly Bear
//     '5'->'e' Oregon Spotted Frog      'O'->'o' Island Marble Butterfly
//     '6'->'f' Western Pond Turtle      'R'->'r' Northern Sea Otter
//     '7'->'g' Gray Wolf                'Q'->'q' Western Snowy Plover
//     '8'->'h' Taylor's Checkerspot     'W'->'w' North American Wolverine
//     '9'->'i' Pygmy Rabbit             'N'->'n' Woodland Caribou
//     '0'->'j' Streaked Horned Lark     'X'->'x' Western Gray Squirrel
//   'L' = Fallen Nurse Log (JUMP [Space])
//   'V' = Low Vine Maple Arch (SLIDE [S])
//   'B' = Mossy Spiral Boulder (Glide [A/D] around)
//   'M' = Skunk-Cabbage Mud Puddle (Jump or glide around)

export const TILE_SIZE = 22;
export const LANE_OFFSET = 4.6;
export const MAX_LATERAL = 6.6;

export const ANIMAL_SPECIES = {
  '1': {
    id: '1',
    nest: 'a',
    shape: 'seabird',
    name: 'Marbled Murrelet',
    scientific: 'Brachyramphus marmoratus',
    status: 'WA State Endangered',
    color: '#6b4936',
    accent: '#f7ebd4',
    emoji: '🐦',
    fact: 'Nests high in ancient coastal old-growth mossy branches near Bellingham Bay.',
  },
  '2': {
    id: '2',
    nest: 'b',
    shape: 'puffin',
    name: 'Tufted Puffin',
    scientific: 'Fratercula cirrhata',
    status: 'WA State Endangered',
    color: '#252834',
    accent: '#ff8a24',
    emoji: '🐧',
    fact: 'Golden eyebrow plumes & bright orange beak; nests on Salish Sea sea stacks.',
  },
  '3': {
    id: '3',
    nest: 'c',
    shape: 'owl',
    name: 'Northern Spotted Owl',
    scientific: 'Strix occidentalis caurina',
    status: 'WA State Endangered',
    color: '#69442c',
    accent: '#fff3df',
    emoji: '🦉',
    fact: 'Iconic quiet predator of ancient Hoh & Olympic old-growth canopies.',
  },
  '4': {
    id: '4',
    nest: 'd',
    shape: 'fisher',
    name: 'Pacific Fisher',
    scientific: 'Pekania pennanti',
    status: 'WA State Endangered',
    color: '#4f3524',
    accent: '#d6a468',
    emoji: '🦡',
    fact: 'Reintroduced agile rainforest tree-climber with a long plush tail.',
  },
  '5': {
    id: '5',
    nest: 'e',
    shape: 'frog',
    name: 'Oregon Spotted Frog',
    scientific: 'Rana pretiosa',
    status: 'WA State Endangered',
    color: '#5fa343',
    accent: '#e8564a',
    emoji: '🐸',
    fact: 'WA’s most aquatic wetland frog, basking along cool mountain tarns.',
  },
  '6': {
    id: '6',
    nest: 'f',
    shape: 'turtle',
    name: 'Western Pond Turtle',
    scientific: 'Actinemys marmorata',
    status: 'WA State Endangered',
    color: '#4f6d3a',
    accent: '#f2c14e',
    emoji: '🐢',
    fact: 'Once nearly lost in Washington; protected along sunlit freshwater lakes.',
  },
  '7': {
    id: '7',
    nest: 'g',
    shape: 'wolf',
    name: 'Gray Wolf',
    scientific: 'Canis lupus',
    status: 'WA State Endangered',
    color: '#88949e',
    accent: '#eef3f7',
    emoji: '🐺',
    fact: 'Roaming back across Washington Cascade ridges with howling family packs.',
  },
  '8': {
    id: '8',
    nest: 'h',
    shape: 'butterfly',
    name: "Taylor's Checkerspot",
    scientific: 'Euphydryas editha taylori',
    status: 'WA & Fed Endangered',
    color: '#ff6f2c',
    accent: '#231f20',
    emoji: '🦋',
    fact: 'Vivid stained-glass orange, black & cream wings of Puget Sound prairies.',
  },
  '9': {
    id: '9',
    nest: 'i',
    shape: 'rabbit',
    name: 'Pygmy Rabbit',
    scientific: 'Brachylagus idahoensis',
    status: 'WA & Fed Endangered',
    color: '#9c9288',
    accent: '#fff5e6',
    emoji: '🐇',
    fact: 'North America’s smallest rabbit — fits in the palm of Henry’s paw!',
  },
  '0': {
    id: '0',
    nest: 'j',
    shape: 'lark',
    name: 'Streaked Horned Lark',
    scientific: 'Eremophila alpestris strigata',
    status: 'WA State Endangered',
    color: '#c9a66b',
    accent: '#ffdf4d',
    emoji: '🐤',
    fact: 'Cheery ground-nester with lemon chest and quirky feather "horns".',
  },
  'K': {
    id: 'K',
    nest: 'k',
    shape: 'fox',
    name: 'Cascade Red Fox',
    scientific: 'Vulpes vulpes cascadensis',
    status: 'WA State Endangered',
    color: '#e85427',
    accent: '#ffffff',
    emoji: '🦊',
    fact: 'High-elevation snow mountaineer native to Mount Rainier subalpine meadows.',
  },
  'P': {
    id: 'P',
    nest: 'p',
    shape: 'ptarmigan',
    name: 'White-Tailed Ptarmigan',
    scientific: 'Lagopus leucura rainierensis',
    status: 'Fed Threatened (Rainier)',
    color: '#f2f7fc',
    accent: '#635147',
    emoji: '🕊️',
    fact: 'Endemic to Mount Rainier with snowshoe-feathered toes & winter white coat.',
  },
  'Y': {
    id: 'Y',
    nest: 'y',
    shape: 'lynx',
    name: 'Canada Lynx',
    scientific: 'Lynx canadensis',
    status: 'WA State Endangered',
    color: '#b8a898',
    accent: '#26211e',
    emoji: '🐱',
    fact: 'Giant snowshoe paws & tall tufted ears built for deep Cascade powder.',
  },
  'Z': {
    id: 'Z',
    nest: 'z',
    shape: 'bear',
    name: 'Grizzly Bear',
    scientific: 'Ursus arctos horribilis',
    status: 'WA State Endangered',
    color: '#73482b',
    accent: '#dec29e',
    emoji: '🐻',
    fact: 'Silver-tipped Cascade giant slowly recovering in North Cascades alpine wilds.',
  },
  'O': {
    id: 'O',
    nest: 'o',
    shape: 'butterfly',
    name: 'Island Marble Butterfly',
    scientific: 'Euchloe ausonides insulanus',
    status: 'WA & Fed Endangered',
    color: '#f0f5e8',
    accent: '#2f7d52',
    emoji: '🦋',
    fact: 'Found ONLY on San Juan Island in the entire world — marbled emerald & cream wings!',
  },
  'R': {
    id: 'R',
    nest: 'r',
    shape: 'otter',
    name: 'Northern Sea Otter',
    scientific: 'Enhydra lutris kenyoni',
    status: 'WA State Endangered',
    color: '#5c3b24',
    accent: '#ebd9be',
    emoji: '🦦',
    fact: 'Fluffy kelp-forest paddler recovering along Washington’s Salish Sea & outer coast.',
  },
  'Q': {
    id: 'Q',
    nest: 'q',
    shape: 'plover',
    name: 'Western Snowy Plover',
    scientific: 'Charadrius nivosus',
    status: 'WA End. / Fed Threatened',
    color: '#d9cbb8',
    accent: '#24211e',
    emoji: '🐦',
    fact: 'Tiny sand-camouflaged shorebird nesting along quiet driftwood spits & beaches.',
  },
  'W': {
    id: 'W',
    nest: 'w',
    shape: 'wolverine',
    name: 'North American Wolverine',
    scientific: 'Gulo gulo luscus',
    status: 'Fed Threatened',
    color: '#3d281c',
    accent: '#d9a45b',
    emoji: '🦡',
    fact: 'Fierce snowshoe-pawed mountaineer roaming Mount Baker & North Cascades snowfields.',
  },
  'N': {
    id: 'N',
    nest: 'n',
    shape: 'caribou',
    name: 'Woodland Caribou',
    scientific: 'Rangifer tarandus caribou',
    status: 'WA & Fed Endangered',
    color: '#786150',
    accent: '#f5efe6',
    emoji: '🦌',
    fact: 'Old-growth lichen-grazing mountain reindeer with snowy velvet antlers.',
  },
  'X': {
    id: 'X',
    nest: 'x',
    shape: 'squirrel',
    name: 'Western Gray Squirrel',
    scientific: 'Sciurus griseus',
    status: 'WA State Endangered',
    color: '#8b96a1',
    accent: '#f2f5f7',
    emoji: '🐿️',
    fact: 'Silver-plumed Cascade tree acrobat listed as Washington State Endangered.',
  },
};

export const LEVELS = [
  {
    id: 1,
    biomeKey: 'chuckanut',
    name: 'Chuckanut Mountains',
    subtitle: 'Bellingham Bay Sandstone & Evergreen Trail',
    difficulty: 'Breezy',
    description:
      'Glide smoothly along Puget Sound sandstone ridges! Swipe wild raspberries, stop to pick evergreen blueberries [0.85s], climb Washington apple trees [1.6s], and rescue Marbled Murrelet & Tufted Puffin chicks.',
    specialMechanic: 'Pacific Madrone cliffs & San Juan ferry backdrop; learn picking & tree-climbing!',
    mapPos: { x: 52.5, y: 21.5 },
    parTime: 135,
    baseSpeed: 23.0,
    sprintSpeed: 36.0,
    hunterPatrolSpeed: 12.0,
    hunterTrackSpeed: 15.0,
    hunterFleeSpeed: 24.5,
    hunterFocusRate: 0.7,
    hunterVisionRange: 38,
    hunterVisionAngle: 0.56,
    berryDensity: 2,
    crowdCount: 0,
    snowfall: false,
    theme: {
      skyTop: '#56bdf0',
      skyBottom: '#ddf5d8',
      fogColor: '#b7e3c4',
      fogNear: 34,
      fogFar: 108,
      groundColor: '#3f7d3a',
      wallColor: '#255c2e',
      wallTrim: '#48ab54',
      trailColor: '#d9b578',
      trailBorderColor: '#76b543',
      trunkPrimary: '#944a2a',
      trunkStripe: '#3ea89c',
      canopyColors: ['#218c6e', '#2eb8a6', '#d97634', '#4ec46a'],
      sunColor: '#fff5d4',
      ambientColor: '#98ccaa',
    },
    grid: [
      '###########',
      '#S..L..U.1#',
      '#.#.###.#.#',
      '#.A..T..B.#',
      '#.#.#.#.#.#',
      '#U.V.E..M.#',
      '#.#.#.#.#.#',
      '#b..2.#.A.#',
      '#.###.###.#',
      '#C..T..U.a#',
      '###########',
    ],
  },
  {
    id: 2,
    biomeKey: 'sanjuan',
    name: 'San Juan Islands',
    subtitle: 'Salish Sea Coves, Lime Kiln Lighthouse & Orca Channel',
    difficulty: 'Playful',
    description:
      'Hop across emerald driftwood coves surrounded by leaping Orcas, ferries, and the glowing Lime Kiln Lighthouse! Watch open Salish Sea coves (~) where Hunters spot straight across water, and weave past island sightseers!',
    specialMechanic: 'SALISH SEA COVES (~) + FERRY TOURISTS: Hunters spot across coves & startled tourists alert them!',
    mapPos: { x: 36.5, y: 21.0 },
    parTime: 165,
    baseSpeed: 23.6,
    sprintSpeed: 36.8,
    hunterPatrolSpeed: 12.8,
    hunterTrackSpeed: 16.0,
    hunterFleeSpeed: 25.5,
    hunterFocusRate: 0.74,
    hunterVisionRange: 56,
    hunterVisionAngle: 0.60,
    berryDensity: 2,
    crowdCount: 8,
    snowfall: false,
    theme: {
      skyTop: '#3eb6f2',
      skyBottom: '#fff0c8',
      fogColor: '#b5e3eb',
      fogNear: 34,
      fogFar: 110,
      groundColor: '#2c8266',
      wallColor: '#1d6152',
      wallTrim: '#57c78e',
      trailColor: '#e3cc9b',
      trailBorderColor: '#48b89f',
      trunkPrimary: '#a64628',
      trunkStripe: '#49d1b6',
      canopyColors: ['#219c78', '#33c4a6', '#e38039', '#57cf68'],
      sunColor: '#fff7d6',
      ambientColor: '#98d6cf',
    },
    grid: [
      '#############',
      '#S..L..U.A.o#',
      '#.###~~~###.#',
      '#..O~~~~~.E.#',
      '#.#.##~##.#.#',
      '#T..B...V..R#',
      '###.#.#.#.###',
      '#A..M..U.Q.T#',
      '#.#.###.###.#',
      '#E..~~~...r.#',
      '#.#.#####.#.#',
      '#C..U..A..q.#',
      '#############',
    ],
  },
  {
    id: 3,
    biomeKey: 'olympic',
    name: 'Olympic Rainforest',
    subtitle: 'Hoh Moss Spruces & Olympic Mountain Peaks',
    difficulty: 'Playful',
    description:
      'Step beneath cathedral Sitka Spruces draped in emerald clubmoss with towering snow-capped Olympic Mountains on the horizon! Two patrolling hunters sniff every footprint.',
    specialMechanic: 'Deep misty Hoh rainforest canopy & Olympic Mountain alpine skyline!',
    mapPos: { x: 25.5, y: 61.5 },
    parTime: 185,
    baseSpeed: 24.2,
    sprintSpeed: 37.5,
    hunterPatrolSpeed: 13.4,
    hunterTrackSpeed: 16.8,
    hunterFleeSpeed: 26.4,
    hunterFocusRate: 0.78,
    hunterVisionRange: 41,
    hunterVisionAngle: 0.58,
    berryDensity: 2,
    crowdCount: 0,
    snowfall: false,
    theme: {
      skyTop: '#3e9eb5',
      skyBottom: '#d8f2db',
      fogColor: '#9cd6bd',
      fogNear: 30,
      fogFar: 98,
      groundColor: '#266939',
      wallColor: '#194f2b',
      wallTrim: '#49ba69',
      trailColor: '#9e7d52',
      trailBorderColor: '#4da851',
      trunkPrimary: '#4d3726',
      trunkStripe: '#68cf7e',
      canopyColors: ['#1c7d4d', '#34b86d', '#7de082', '#269478'],
      sunColor: '#e8fff0',
      ambientColor: '#7dc99e',
    },
    grid: [
      '#############',
      '#S..L..U..A.#',
      '#.#.#####.#.#',
      '#.#3..T..B#.#',
      '#.#.#####.#.#',
      '#T..V.E..U..#',
      '###.#.#.#.###',
      '#A..M..U.L.T#',
      '#.#.#####.#.#',
      '#.#E...4.U#.#',
      '#.#.#####.#.#',
      '#C..c..A..d.#',
      '#############',
    ],
  },
  {
    id: 4,
    biomeKey: 'seattle',
    name: 'Seattle',
    subtitle: 'Space Needle, Monorail & Bustling Emerald City',
    difficulty: 'Tricky',
    description:
      'Bigfoot loose downtown! Navigate colorful Seussian skyscrapers beneath the towering Space Needle and elevated Monorail. Dodging Seattleites with [A/D] matters — bumping pedestrians draws Hunters fast!',
    specialMechanic: 'BUSTLING CROWDS: Dodge 24 coffee-sipping pedestrians or their gasps alert Hunters!',
    mapPos: { x: 58.0, y: 55.5 },
    parTime: 215,
    baseSpeed: 25.0,
    sprintSpeed: 38.8,
    hunterPatrolSpeed: 14.4,
    hunterTrackSpeed: 17.8,
    hunterFleeSpeed: 27.6,
    hunterFocusRate: 0.82,
    hunterVisionRange: 44,
    hunterVisionAngle: 0.62,
    berryDensity: 2,
    crowdCount: 24,
    snowfall: false,
    theme: {
      skyTop: '#247ba8',
      skyBottom: '#ffd69e',
      fogColor: '#b8d7e6',
      fogNear: 36,
      fogFar: 112,
      groundColor: '#3d695e',
      wallColor: '#266173',
      wallTrim: '#42d4c8',
      trailColor: '#c9c4ba',
      trailBorderColor: '#48b5a6',
      trunkPrimary: '#36586e',
      trunkStripe: '#3de0d2',
      canopyColors: ['#2ec4b6', '#ff8261', '#ffd166', '#4cc9f0'],
      sunColor: '#fff2d6',
      ambientColor: '#8dbcd4',
    },
    grid: [
      '###############',
      '#S..L..U..A..C#',
      '#.###.###.###.#',
      '#U..8..E...9.T#',
      '#.#.###.###.#.#',
      '#.#A..V..B..#.#',
      '#.#.###.###.#.#',
      '#T..M..E..U..h#',
      '#.#.###.###.#.#',
      '#.#0..L..A..#.#',
      '#.#.###.###.#.#',
      '#U..E..B..T..i#',
      '#.###.###.###.#',
      '#C..A..j...U..#',
      '###############',
    ],
  },
  {
    id: 5,
    biomeKey: 'baker',
    name: 'Mount Baker Wilderness',
    subtitle: 'Smoking Volcano, Mt. Shuksan, Picture Lake & Glacier Chutes',
    difficulty: 'Spicy',
    description:
      'Brave the steaming North Cascades volcano and jagged Mt. Shuksan spires! Cross-water Picture Lake (~) exposes you to Hunters, while glacier chutes (▲▼▶◀) slow uphill climbs and rocket downhill through falling snow!',
    specialMechanic: 'HYBRID WILDERNESS: Picture Lake (~) cross-water sightlines + Glacier snow slides (^v><) + snowfall!',
    mapPos: { x: 70.5, y: 17.5 },
    parTime: 225,
    baseSpeed: 25.8,
    sprintSpeed: 39.8,
    hunterPatrolSpeed: 15.0,
    hunterTrackSpeed: 18.8,
    hunterFleeSpeed: 28.6,
    hunterFocusRate: 0.86,
    hunterVisionRange: 54,
    hunterVisionAngle: 0.62,
    berryDensity: 2,
    crowdCount: 0,
    snowfall: true,
    theme: {
      skyTop: '#2e74c9',
      skyBottom: '#e8f5ff',
      fogColor: '#bedcf0',
      fogNear: 34,
      fogFar: 110,
      groundColor: '#a6cad6',
      wallColor: '#2c595e',
      wallTrim: '#9be0eb',
      trailColor: '#cfd8df',
      trailBorderColor: '#63a9ba',
      trunkPrimary: '#3b4a54',
      trunkStripe: '#84e3d6',
      canopyColors: ['#1c7d66', '#2aa88a', '#dceef7', '#7b68ee'],
      sunColor: '#f7fbff',
      ambientColor: '#a8cee6',
    },
    grid: [
      '###############',
      '#S..L..U..A..C#',
      '#.#.#######.#.#',
      '#.#W.>>>.E.N#.#',
      '#.#.##~~~##.#.#',
      '#^#.B.~~~.V.#v#',
      '#^#.#.~~~.#.#v#',
      '#T..E..X..U..T#',
      '#.#.#######.#.#',
      '#L..U..w..A..B#',
      '#.#.#######.#.#',
      '#.#n.<<<.E.x#.#',
      '#.#.#######.#.#',
      '#C..A..T..U..M#',
      '###############',
    ],
  },
  {
    id: 6,
    biomeKey: 'enchantments',
    name: 'The Enchantments',
    subtitle: 'Golden Larches, Granite Spires & Alpine Lakes',
    difficulty: 'Wild',
    description:
      'High Cascade wilderness ring of jagged granite peaks and golden Subalpine Larches! Watch the sparkling turquoise alpine lakes (~) — Three patrolling Hunters can spot and photograph Henry straight across open water!',
    specialMechanic: 'CROSS-LAKE SIGHTLINES (~): Water blocks feet, NOT hunter camera cones!',
    mapPos: { x: 86.5, y: 42.5 },
    parTime: 225,
    baseSpeed: 26.4,
    sprintSpeed: 40.6,
    hunterPatrolSpeed: 15.5,
    hunterTrackSpeed: 19.2,
    hunterFleeSpeed: 29.4,
    hunterFocusRate: 0.90,
    hunterVisionRange: 64,
    hunterVisionAngle: 0.62,
    berryDensity: 2,
    crowdCount: 0,
    snowfall: false,
    theme: {
      skyTop: '#2b8ce0',
      skyBottom: '#f2e8bd',
      fogColor: '#bfe3ed',
      fogNear: 34,
      fogFar: 108,
      groundColor: '#567846',
      wallColor: '#525b66',
      wallTrim: '#f5b836',
      trailColor: '#d9c79e',
      trailBorderColor: '#8ba352',
      trunkPrimary: '#5e432c',
      trunkStripe: '#ffbf3f',
      canopyColors: ['#ffbf2e', '#f58c2c', '#2aa88f', '#ffd859'],
      sunColor: '#fff3cc',
      ambientColor: '#a6cbe0',
    },
    grid: [
      '#############',
      '#S..L..U.A.e#',
      '#.###~~~###.#',
      '#..5~~~~~.E.#',
      '#.#.~~~~~.#.#',
      '#T..B..EV..6#',
      '###.###.#.###',
      '#A..~~~..U.T#',
      '#.#.~~~.###.#',
      '#E..~~~.7..f#',
      '#.#.#####.#.#',
      '#C..U..A..gC#',
      '#############',
    ],
  },
  {
    id: 7,
    biomeKey: 'rainier',
    name: 'Mount Rainier',
    subtitle: 'Alpenglow Glaciers, Uphill Trudges & Downhill Slides',
    difficulty: 'Legendary',
    description:
      'Conquer Washington’s colossal snowy volcano! Steep slopes (▲▼▶◀) cut your speed climbing uphill—and send you blasting down unstoppable downhill snow slides where you steer with [A/D] and leap logs at 44+ u/s!',
    specialMechanic: 'UPHILL SLOWDOWNS & UNSTOPPABLE DOWNHILL SNOW SLIDES (^ v > <)!',
    mapPos: { x: 76.0, y: 74.5 },
    parTime: 255,
    baseSpeed: 27.0,
    sprintSpeed: 41.5,
    hunterPatrolSpeed: 16.0,
    hunterTrackSpeed: 19.8,
    hunterFleeSpeed: 30.2,
    hunterFocusRate: 0.94,
    hunterVisionRange: 46,
    hunterVisionAngle: 0.64,
    berryDensity: 1,
    crowdCount: 0,
    snowfall: true,
    theme: {
      skyTop: '#3e84d6',
      skyBottom: '#f2f9ff',
      fogColor: '#d2e9fa',
      fogNear: 34,
      fogFar: 110,
      groundColor: '#d6ebf5',
      wallColor: '#48768f',
      wallTrim: '#b3e3fa',
      trailColor: '#cfdce6',
      trailBorderColor: '#7ebad6',
      trunkPrimary: '#36586e',
      trunkStripe: '#a8e6ff',
      canopyColors: ['#2a9d8f', '#56cfe1', '#eef7ff', '#3a7ca5'],
      sunColor: '#ffffff',
      ambientColor: '#b8dcf0',
    },
    grid: [
      '###############',
      '#S..L..U..A..C#',
      '#.#.#######.#.#',
      '#.#K.>>>.E.P#.#',
      '#.#.#######.#.#',
      '#^#.B..k..V.#v#',
      '#^#.###.###.#v#',
      '#^#.E..Y..T.#v#',
      '#.#.#######.#.#',
      '#L..U..y..Z..B#',
      '#.#.#######.#.#',
      '#.#p.<<<.T.E#.#',
      '#.#.#######.#.#',
      '#C..A..z..E.U.#',
      '###############',
    ],
  },
];

// Upward slope symbols: movement matching uphillDir = uphill slowdown;
// opposite direction ((uphillDir + 2) % 4) = unstoppable downhill slide!
const SLOPE_UPHILL_DIR = {
  '^': 0, // North (-Z) is uphill -> South (+Z) is downhill slide!
  '>': 1, // East (+X) is uphill  -> West (-X) is downhill slide!
  'v': 2, // South (+Z) is uphill -> North (-Z) is downhill slide!
  '<': 3, // West (-X) is uphill  -> East (+X) is downhill slide!
};

export function parseLevelGrid(level) {
  const rows = level.grid.length;
  const cols = level.grid[0].length;
  const grid = level.grid.map((row) => row.split(''));

  let start = { r: 1, c: 1 };
  const hunters = [];
  const cars = [];
  const babies = [];
  const nests = {};
  const hidingTrees = [];
  const obstacles = [];
  const lakes = [];
  const slopes = [];
  const foodTiles = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const ch = grid[r][c];
      if (ch === '#') continue;
      if (ch === '~') {
        lakes.push({ r, c });
        continue;
      }

      if (SLOPE_UPHILL_DIR[ch] !== undefined) {
        slopes.push({ r, c, uphillDir: SLOPE_UPHILL_DIR[ch], symbol: ch });
      }

      if (ch === 'S') start = { r, c };
      else if (ch === 'E') hunters.push({ r, c });
      else if (ch === 'C') cars.push({ r, c });
      else if (ch === 'T') hidingTrees.push({ r, c });
      else if (ANIMAL_SPECIES[ch]) {
        babies.push({ r, c, species: ANIMAL_SPECIES[ch] });
      } else if (['L', 'V', 'B', 'M'].includes(ch)) {
        obstacles.push({ r, c, type: ch });
      } else {
        const sp = Object.values(ANIMAL_SPECIES).find((s) => s.nest === ch);
        if (sp) nests[sp.id] = { r, c, species: sp };
      }

      if (ch === 'U') {
        foodTiles.push({ r, c, foodType: 'blueberry', hasObstacle: false });
      } else if (ch === 'A') {
        foodTiles.push({ r, c, foodType: 'apple', hasObstacle: false });
      } else if (['.', 'L', 'V', 'B', 'M', '^', 'v', '>', '<'].includes(ch)) {
        foodTiles.push({
          r,
          c,
          foodType: 'raspberry',
          hasObstacle: ['L', 'V', 'B', 'M'].includes(ch),
          isSlope: SLOPE_UPHILL_DIR[ch] !== undefined,
        });
      }
    }
  }

  return {
    rows,
    cols,
    grid,
    start,
    hunters,
    cars,
    babies,
    nests,
    hidingTrees,
    obstacles,
    lakes,
    slopes,
    foodTiles,
  };
}
