// Squatch Out — 6 Deep, Winding Pac-Man × Runner Walled Forest Mazes
// Longer stretches (TILE_SIZE = 22), twisting corridors you can get lost in without the minimap,
// manual forward running (faster!) + giant Bigfoot footprints that hunters can track!
//
// Grid legend:
//   '#' = Thick impenetrable Dr. Seuss forest hedge/timber wall
//   '.' = Trail with glowing Snazzle-Berries
//   'H' = Trail with Golden Honey-Cone (+35 stamina & speed sparkle)
//   'T' = Trail with adjacent glowing Hiding Tree ([F] to hide & recharge stamina!)
//   'S' = Henry start tile
//   'E' = Sasquatch Hunter patrol spawn
//   'C' = Parked Escape Jeep (hunters flee here once they snap your photo!)
//   '1','2','3','4' = Lost Baby Animals (1: Puff-Owl, 2: Swirl-Fox, 3: Bouncy-Fawn, 4: Tuft-Bear)
//   'a','b','c','d' = Matching Parent Sanctuary Nests (a->1, b->2, c->3, d->4)
//   'L' = Fallen Striped Log (JUMP [Space])
//   'V' = Low Twisted Vine Arch (SLIDE [S])
//   'B' = Mossy Spiral Boulder (SIDESTEP [A/D])
//   'M' = Squishy Mud Puddle (JUMP or SIDESTEP)

export const TILE_SIZE = 22;
export const LANE_OFFSET = 4.6;

export const ANIMAL_SPECIES = {
  '1': { id: '1', nest: 'a', name: 'Baby Puff-Owl', color: '#f6d186', accent: '#7c4d2b', emoji: '🦉' },
  '2': { id: '2', nest: 'b', name: 'Baby Swirl-Fox', color: '#ff7b3a', accent: '#fff4e6', emoji: '🦊' },
  '3': { id: '3', nest: 'c', name: 'Baby Bouncy-Fawn', color: '#c78a52', accent: '#fff2d6', emoji: '🦌' },
  '4': { id: '4', nest: 'd', name: 'Baby Tuft-Bear', color: '#6b4735', accent: '#d8a679', emoji: '🐻' },
};

export const LEVELS = [
  {
    id: 1,
    name: 'Whispering Tuft Trail',
    subtitle: 'Walled Seussian Hedge Woods',
    difficulty: 'Breezy',
    description: 'Long walled forest stretches where it\'s easy to get turned around without checking your minimap! Watch your giant footprints — Carl the Hunter will track them!',
    mapPos: { x: 20.5, y: 80.0 },
    parTime: 120,
    baseSpeed: 22.5,
    sprintSpeed: 35.0,
    hunterPatrolSpeed: 12.2,
    hunterTrackSpeed: 15.0,
    hunterFleeSpeed: 24.5,
    hunterFocusRate: 0.72,
    hunterVisionRange: 38,
    hunterVisionAngle: 0.56,
    berryDensity: 2,
    theme: {
      skyTop: '#6ecbf5',
      skyBottom: '#e5f8d8',
      fogColor: '#bfe3ba',
      fogNear: 28,
      fogFar: 96,
      groundColor: '#48883a',
      wallColor: '#2c6b36',
      wallTrim: '#3fa852',
      trailColor: '#d9b574',
      trailBorderColor: '#7eb546',
      trunkPrimary: '#7d5034',
      trunkStripe: '#3ea89c',
      canopyColors: ['#2eb8a6', '#ff8261', '#f7c548', '#52c46c'],
      sunColor: '#fff5d4',
      ambientColor: '#98ccaa',
    },
    grid: [
      '###########',
      '#S..L..T..#',
      '#.###.###.#',
      '#.#H...1#.#',
      '#.#.###.#.#',
      '#..B.#.E..#',
      '###.##.##.#',
      '#T..V..H..#',
      '#.####.##.#',
      '#C...M...a#',
      '###########',
    ],
  },
  {
    id: 2,
    name: 'Berry-Bounce Hollow',
    subtitle: 'Deep Magenta Thicket Maze',
    difficulty: 'Playful',
    description: 'High magenta bramble walls and winding switchbacks! Two hunters patrol and follow fresh Bigfoot tracks across long berry stretches.',
    mapPos: { x: 56.2, y: 85.5 },
    parTime: 165,
    baseSpeed: 23.8,
    sprintSpeed: 36.5,
    hunterPatrolSpeed: 13.4,
    hunterTrackSpeed: 16.4,
    hunterFleeSpeed: 26.0,
    hunterFocusRate: 0.78,
    hunterVisionRange: 40,
    hunterVisionAngle: 0.58,
    berryDensity: 2,
    theme: {
      skyTop: '#ff96b5',
      skyBottom: '#ffe6bd',
      fogColor: '#efc0d0',
      fogNear: 26,
      fogFar: 94,
      groundColor: '#7d3367',
      wallColor: '#5e214d',
      wallTrim: '#b84284',
      trailColor: '#e2bd85',
      trailBorderColor: '#c95c98',
      trunkPrimary: '#6d395c',
      trunkStripe: '#f2b84b',
      canopyColors: ['#ff5c93', '#ffa347', '#ffd166', '#9b5de5'],
      sunColor: '#ffe9d6',
      ambientColor: '#e8a8be',
    },
    grid: [
      '#############',
      '#S...L..T..a#',
      '#.####.####.#',
      '#.#H..1..V#.#',
      '#.#.#####.#.#',
      '#T..B.#.E...#',
      '###.#.#.###.#',
      '#..M..H..L..#',
      '#.#####.###.#',
      '#.#E..2...#.#',
      '#.###.#####.#',
      '#C...V...T.b#',
      '#############',
    ],
  },
  {
    id: 3,
    name: 'Topsy-Turvy Timber',
    subtitle: 'Twisting Curly-Fern Labyrinth',
    difficulty: 'Tricky',
    description: 'Towering striped timber hedges with tricky dead-end honey nooks and long deceptive straightaways. Keep your eyes on the top map!',
    mapPos: { x: 36.2, y: 52.0 },
    parTime: 185,
    baseSpeed: 24.8,
    sprintSpeed: 38.0,
    hunterPatrolSpeed: 14.2,
    hunterTrackSpeed: 17.5,
    hunterFleeSpeed: 27.2,
    hunterFocusRate: 0.84,
    hunterVisionRange: 42,
    hunterVisionAngle: 0.60,
    berryDensity: 2,
    theme: {
      skyTop: '#4fc4cf',
      skyBottom: '#e9f7a8',
      fogColor: '#c5e8ae',
      fogNear: 25,
      fogFar: 92,
      groundColor: '#598d2e',
      wallColor: '#366623',
      wallTrim: '#78b837',
      trailColor: '#d4ac6a',
      trailBorderColor: '#98c443',
      trunkPrimary: '#2f827c',
      trunkStripe: '#f2d04e',
      canopyColors: ['#95d645', '#f9c74f', '#43aa8b', '#f8961e'],
      sunColor: '#fff8c9',
      ambientColor: '#a8db9a',
    },
    grid: [
      '#############',
      '#S..L..T.V.b#',
      '#.###.#####.#',
      '#.#H....2.#.#',
      '#.#.#####.#.#',
      '#T..B.#.E.H.#',
      '####.##.###.#',
      '#..M..#..L..#',
      '#.###.#####.#',
      '#.#E...3..T.#',
      '#.#.#####.#.#',
      '#C..V...T..c#',
      '#############',
    ],
  },
  {
    id: 4,
    name: 'Snap-Happy Swamp',
    subtitle: 'Foggy Lantern-Lit Bayou Walls',
    difficulty: 'Spicy',
    description: 'Thick mossy cypress walls, heavy bayou fog, three tracking hunters, and TWO escape jeeps at opposite ends of a sprawling 15×15 swamp!',
    mapPos: { x: 70.0, y: 59.0 },
    parTime: 225,
    baseSpeed: 25.5,
    sprintSpeed: 39.2,
    hunterPatrolSpeed: 15.0,
    hunterTrackSpeed: 18.4,
    hunterFleeSpeed: 28.4,
    hunterFocusRate: 0.88,
    hunterVisionRange: 43,
    hunterVisionAngle: 0.62,
    berryDensity: 2,
    theme: {
      skyTop: '#247f8c',
      skyBottom: '#a6eed8',
      fogColor: '#76c9bf',
      fogNear: 22,
      fogFar: 86,
      groundColor: '#256b64',
      wallColor: '#174f4c',
      wallTrim: '#349c90',
      trailColor: '#c9b485',
      trailBorderColor: '#48b5a6',
      trunkPrimary: '#3e545c',
      trunkStripe: '#56e3c8',
      canopyColors: ['#2ec4b6', '#80ed99', '#ff9f1c', '#4cc9f0'],
      sunColor: '#d7fff1',
      ambientColor: '#6ec2bb',
    },
    grid: [
      '###############',
      '#S..L..T...V.C#',
      '#.####.###.##.#',
      '#.#H.1..E...#.#',
      '#.#.#######.#.#',
      '#T..M..H..B..a#',
      '###.##.###.##.#',
      '#.b..B..E..M.T#',
      '#.####.###.##.#',
      '#.#..2..H...#.#',
      '#.#.#######.#.#',
      '#.#E..3...V.#.#',
      '#.###.#####.#.#',
      '#C...L..T..c..#',
      '###############',
    ],
  },
  {
    id: 5,
    name: 'Swoop-a-Loop Canopy',
    subtitle: 'Towering Sunset Hedge Maze',
    difficulty: 'Wild',
    description: 'Long amber corridors weaving through soaring Dr. Seuss hedges! Jump to break your footprint trail when hunters lock onto your tracks.',
    mapPos: { x: 50.5, y: 26.5 },
    parTime: 245,
    baseSpeed: 26.5,
    sprintSpeed: 40.5,
    hunterPatrolSpeed: 15.8,
    hunterTrackSpeed: 19.4,
    hunterFleeSpeed: 29.6,
    hunterFocusRate: 0.94,
    hunterVisionRange: 44,
    hunterVisionAngle: 0.64,
    berryDensity: 1,
    theme: {
      skyTop: '#e85d56',
      skyBottom: '#ffd68a',
      fogColor: '#f2ac79',
      fogNear: 23,
      fogFar: 88,
      groundColor: '#a35d28',
      wallColor: '#78361c',
      wallTrim: '#d97236',
      trailColor: '#e8c487',
      trailBorderColor: '#df8b3c',
      trunkPrimary: '#7d3927',
      trunkStripe: '#f9a63c',
      canopyColors: ['#ff6b4a', '#ff9f1c', '#ffd166', '#e63946'],
      sunColor: '#ffe3a3',
      ambientColor: '#e89b6e',
    },
    grid: [
      '###############',
      '#S..L..T..B..C#',
      '#.###.#####.#.#',
      '#.#H.2..V.3.#.#',
      '#.#.###.###.#.#',
      '#T..M.#.H.L..b#',
      '###.#.#.###.###',
      '#E..#.E.#..c..#',
      '#.###.#.#####.#',
      '#d..B.T..M..T.#',
      '#.#####.###.#.#',
      '#.#E..4..L.H#.#',
      '#.#.#######.#.#',
      '#C..T..V..B..H#',
      '###############',
    ],
  },
  {
    id: 6,
    name: 'Mount Squatch-a-Lot',
    subtitle: 'Grand Crooked Summit Labyrinth',
    difficulty: 'Legendary',
    description: 'A massive 17×17 snow-walled Seussian labyrinth! Easy to get lost in the drifts — navigate by minimap, outwit 4 tracking hunters, and save all 4 babies!',
    mapPos: { x: 81.2, y: 36.2 },
    parTime: 300,
    baseSpeed: 27.5,
    sprintSpeed: 42.0,
    hunterPatrolSpeed: 16.5,
    hunterTrackSpeed: 20.2,
    hunterFleeSpeed: 31.0,
    hunterFocusRate: 1.0,
    hunterVisionRange: 46,
    hunterVisionAngle: 0.66,
    berryDensity: 1,
    theme: {
      skyTop: '#4c9be8',
      skyBottom: '#eef8ff',
      fogColor: '#cde7f8',
      fogNear: 24,
      fogFar: 90,
      groundColor: '#cfe5f0',
      wallColor: '#48768f',
      wallTrim: '#9fd0e8',
      trailColor: '#c9b89e',
      trailBorderColor: '#7ebad6',
      trunkPrimary: '#36586e',
      trunkStripe: '#a8e6ff',
      canopyColors: ['#2a9d8f', '#56cfe1', '#f4a261', '#eef7ff'],
      sunColor: '#ffffff',
      ambientColor: '#b3d9ed',
    },
    grid: [
      '#################',
      '#S..L..T...B..TC#',
      '#.###.#####.###.#',
      '#.#H.1..V..E.2#.#',
      '#.#.#####.###.#.#',
      '#T..M...a.#.b.L.#',
      '###.#####.#.###.#',
      '#E...B..H...M..T#',
      '#.#####.#######.#',
      '#T..L..c.#.d..V.#',
      '#.###.###.#####.#',
      '#.#H.3..M..E.4#.#',
      '#.#####.#####.#.#',
      '#...T...V...L..E#',
      '#.###.#######.#.#',
      '#C..T..B...H...T#',
      '#################',
    ],
  },
];

// Validate and parse a level grid into structured metadata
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
  const foodTiles = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const ch = grid[r][c];
      if (ch === '#') continue;

      if (ch === 'S') start = { r, c };
      else if (ch === 'E') hunters.push({ r, c });
      else if (ch === 'C') cars.push({ r, c });
      else if (ch === 'T') hidingTrees.push({ r, c });
      else if (ANIMAL_SPECIES[ch]) {
        babies.push({ r, c, species: ANIMAL_SPECIES[ch] });
      } else if (['a', 'b', 'c', 'd'].includes(ch)) {
        const sp = Object.values(ANIMAL_SPECIES).find((s) => s.nest === ch);
        nests[sp.id] = { r, c, species: sp };
      } else if (['L', 'V', 'B', 'M'].includes(ch)) {
        obstacles.push({ r, c, type: ch });
      }

      if (ch === '.' || ch === 'H' || ch === 'L' || ch === 'V' || ch === 'B' || ch === 'M') {
        foodTiles.push({ r, c, isHoney: ch === 'H', hasObstacle: ['L', 'V', 'B', 'M'].includes(ch) });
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
    foodTiles,
  };
}
