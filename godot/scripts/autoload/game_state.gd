extends Node
## Global game state, 7 Western Washington Dr. Seuss mazes,
## 20 real Endangered/Threatened Washington State animals,
## persistent Angry Birds-style star progression, and InputMap setup.

const TILE_SIZE: float = 22.0
const LANE_OFFSET: float = 4.6
const MAX_LATERAL: float = 6.6
const SAVE_PATH: String = "user://squatch_out_save_v2.json"

const ANIMAL_SPECIES: Dictionary = {
	"1": {"id": "1", "nest": "a", "shape": "seabird", "name": "Marbled Murrelet", "status": "WA State Endangered", "color": Color("#6b4936"), "accent": Color("#f7ebd4"), "emoji": "🐦"},
	"2": {"id": "2", "nest": "b", "shape": "puffin", "name": "Tufted Puffin", "status": "WA State Endangered", "color": Color("#252834"), "accent": Color("#ff8a24"), "emoji": "🐧"},
	"3": {"id": "3", "nest": "c", "shape": "owl", "name": "Northern Spotted Owl", "status": "WA State Endangered", "color": Color("#69442c"), "accent": Color("#fff3df"), "emoji": "🦉"},
	"4": {"id": "4", "nest": "d", "shape": "fisher", "name": "Pacific Fisher", "status": "WA State Endangered", "color": Color("#4f3524"), "accent": Color("#d6a468"), "emoji": "🦡"},
	"5": {"id": "5", "nest": "e", "shape": "frog", "name": "Oregon Spotted Frog", "status": "WA State Endangered", "color": Color("#5fa343"), "accent": Color("#e8564a"), "emoji": "🐸"},
	"6": {"id": "6", "nest": "f", "shape": "turtle", "name": "Western Pond Turtle", "status": "WA State Endangered", "color": Color("#4f6d3a"), "accent": Color("#f2c14e"), "emoji": "🐢"},
	"7": {"id": "7", "nest": "g", "shape": "wolf", "name": "Gray Wolf", "status": "WA State Endangered", "color": Color("#88949e"), "accent": Color("#eef3f7"), "emoji": "🐺"},
	"8": {"id": "8", "nest": "h", "shape": "butterfly", "name": "Taylor's Checkerspot", "status": "WA & Fed Endangered", "color": Color("#ff6f2c"), "accent": Color("#231f20"), "emoji": "🦋"},
	"9": {"id": "9", "nest": "i", "shape": "rabbit", "name": "Pygmy Rabbit", "status": "WA & Fed Endangered", "color": Color("#9c9288"), "accent": Color("#fff5e6"), "emoji": "🐇"},
	"0": {"id": "0", "nest": "j", "shape": "lark", "name": "Streaked Horned Lark", "status": "WA State Endangered", "color": Color("#c9a66b"), "accent": Color("#ffdf4d"), "emoji": "🐤"},
	"K": {"id": "K", "nest": "k", "shape": "fox", "name": "Cascade Red Fox", "status": "WA State Endangered", "color": Color("#e85427"), "accent": Color("#ffffff"), "emoji": "🦊"},
	"P": {"id": "P", "nest": "p", "shape": "ptarmigan", "name": "White-Tailed Ptarmigan", "status": "Fed Threatened (Rainier)", "color": Color("#f2f7fc"), "accent": Color("#635147"), "emoji": "🕊️"},
	"Y": {"id": "Y", "nest": "y", "shape": "lynx", "name": "Canada Lynx", "status": "WA State Endangered", "color": Color("#b8a898"), "accent": Color("#26211e"), "emoji": "🐱"},
	"Z": {"id": "Z", "nest": "z", "shape": "bear", "name": "Grizzly Bear", "status": "WA State Endangered", "color": Color("#73482b"), "accent": Color("#dec29e"), "emoji": "🐻"},
	"O": {"id": "O", "nest": "o", "shape": "butterfly", "name": "Island Marble Butterfly", "status": "WA & Fed Endangered", "color": Color("#f0f5e8"), "accent": Color("#2f7d52"), "emoji": "🦋"},
	"R": {"id": "R", "nest": "r", "shape": "otter", "name": "Northern Sea Otter", "status": "WA State Endangered", "color": Color("#5c3b24"), "accent": Color("#ebd9be"), "emoji": "🦦"},
	"Q": {"id": "Q", "nest": "q", "shape": "plover", "name": "Western Snowy Plover", "status": "WA End. / Fed Threatened", "color": Color("#d9cbb8"), "accent": Color("#24211e"), "emoji": "🐦"},
	"W": {"id": "W", "nest": "w", "shape": "wolverine", "name": "North American Wolverine", "status": "Fed Threatened", "color": Color("#3d281c"), "accent": Color("#d9a45b"), "emoji": "🦡"},
	"N": {"id": "N", "nest": "n", "shape": "caribou", "name": "Woodland Caribou", "status": "WA & Fed Endangered", "color": Color("#786150"), "accent": Color("#f5efe6"), "emoji": "🦌"},
	"X": {"id": "X", "nest": "x", "shape": "squirrel", "name": "Western Gray Squirrel", "status": "WA State Endangered", "color": Color("#8b96a1"), "accent": Color("#f2f5f7"), "emoji": "🐿️"},
}

const SLOPE_UPHILL_DIR: Dictionary = {
	"^": 0,
	">": 1,
	"v": 2,
	"<": 3,
}

var levels: Array[Dictionary] = [
	{
		"id": 1,
		"biome_key": "chuckanut",
		"name": "Chuckanut Mountains",
		"subtitle": "Bellingham Bay Sandstone & Evergreen Trail",
		"difficulty": "Breezy",
		"description": "Glide smoothly along Puget Sound ridges! Swipe wild raspberries, stop to pick blueberries [0.85s], climb Washington apple trees [1.6s], and rescue Marbled Murrelet & Tufted Puffin chicks.",
		"special_mechanic": "Pacific Madrone cliffs & San Juan ferry backdrop; continuous A/D sliding!",
		"map_pos": Vector2(0.525, 0.215),
		"par_time": 135.0,
		"base_speed": 23.0,
		"sprint_speed": 36.0,
		"hunter_patrol_speed": 12.0,
		"hunter_track_speed": 15.0,
		"hunter_flee_speed": 24.5,
		"hunter_focus_rate": 0.70,
		"hunter_vision_range": 38.0,
		"hunter_vision_angle": 0.56,
		"berry_density": 2,
		"crowd_count": 0,
		"snowfall": false,
		"theme": {
			"sky_top": Color("#56bdf0"),
			"sky_bottom": Color("#ddf5d8"),
			"fog_color": Color("#b7e3c4"),
			"ground_color": Color("#3f7d3a"),
			"wall_color": Color("#255c2e"),
			"wall_trim": Color("#48ab54"),
			"trail_color": Color("#d9b578"),
			"trail_border": Color("#76b543"),
			"trunk_primary": Color("#944a2a"),
			"trunk_stripe": Color("#3ea89c"),
			"canopy_colors": [Color("#218c6e"), Color("#2eb8a6"), Color("#d97634"), Color("#4ec46a")],
		},
		"grid": [
			"###########",
			"#S..L..U.1#",
			"#.#.###.#.#",
			"#.A..T..B.#",
			"#.#.#.#.#.#",
			"#U.V.E..M.#",
			"#.#.#.#.#.#",
			"#b..2.#.A.#",
			"#.###.###.#",
			"#C..T..U.a#",
			"###########",
		],
	},
	{
		"id": 2,
		"biome_key": "sanjuan",
		"name": "San Juan Islands",
		"subtitle": "Salish Sea Coves, Lime Kiln Lighthouse & Orca Channel",
		"difficulty": "Playful",
		"description": "Hop across emerald driftwood coves surrounded by leaping Orcas, ferries & Lime Kiln Lighthouse! Hunters spot across Salish Sea coves (~) and startled sightseers alert them!",
		"special_mechanic": "SALISH SEA COVES (~) + FERRY TOURISTS: Cross-cove sightlines & island crowds!",
		"map_pos": Vector2(0.365, 0.210),
		"par_time": 165.0,
		"base_speed": 23.6,
		"sprint_speed": 36.8,
		"hunter_patrol_speed": 12.8,
		"hunter_track_speed": 16.0,
		"hunter_flee_speed": 25.5,
		"hunter_focus_rate": 0.74,
		"hunter_vision_range": 56.0,
		"hunter_vision_angle": 0.60,
		"berry_density": 2,
		"crowd_count": 8,
		"snowfall": false,
		"theme": {
			"sky_top": Color("#3eb6f2"),
			"sky_bottom": Color("#fff0c8"),
			"fog_color": Color("#b5e3eb"),
			"ground_color": Color("#2c8266"),
			"wall_color": Color("#1d6152"),
			"wall_trim": Color("#57c78e"),
			"trail_color": Color("#e3cc9b"),
			"trail_border": Color("#48b89f"),
			"trunk_primary": Color("#a64628"),
			"trunk_stripe": Color("#49d1b6"),
			"canopy_colors": [Color("#219c78"), Color("#33c4a6"), Color("#e38039"), Color("#57cf68")],
		},
		"grid": [
			"#############",
			"#S..L..U.A.o#",
			"#.###~~~###.#",
			"#..O~~~~~.E.#",
			"#.#.##~##.#.#",
			"#T..B...V..R#",
			"###.#.#.#.###",
			"#A..M..U.Q.T#",
			"#.#.###.###.#",
			"#E..~~~...r.#",
			"#.#.#####.#.#",
			"#C..U..A..q.#",
			"#############",
		],
	},
	{
		"id": 3,
		"biome_key": "olympic",
		"name": "Olympic Rainforest",
		"subtitle": "Hoh Moss Spruces & Olympic Mountain Peaks",
		"difficulty": "Playful",
		"description": "Step beneath cathedral Sitka Spruces draped in emerald moss with snow-capped Olympic Mountains on the horizon! Two hunters sniff every Bigfoot track.",
		"special_mechanic": "Misty Hoh rainforest canopy & soaring Olympic Mountains skyline!",
		"map_pos": Vector2(0.255, 0.615),
		"par_time": 185.0,
		"base_speed": 24.2,
		"sprint_speed": 37.5,
		"hunter_patrol_speed": 13.4,
		"hunter_track_speed": 16.8,
		"hunter_flee_speed": 26.4,
		"hunter_focus_rate": 0.78,
		"hunter_vision_range": 41.0,
		"hunter_vision_angle": 0.58,
		"berry_density": 2,
		"crowd_count": 0,
		"snowfall": false,
		"theme": {
			"sky_top": Color("#3e9eb5"),
			"sky_bottom": Color("#d8f2db"),
			"fog_color": Color("#9cd6bd"),
			"ground_color": Color("#266939"),
			"wall_color": Color("#194f2b"),
			"wall_trim": Color("#49ba69"),
			"trail_color": Color("#9e7d52"),
			"trail_border": Color("#4da851"),
			"trunk_primary": Color("#4d3726"),
			"trunk_stripe": Color("#68cf7e"),
			"canopy_colors": [Color("#1c7d4d"), Color("#34b86d"), Color("#7de082"), Color("#269478")],
		},
		"grid": [
			"#############",
			"#S..L..U..A.#",
			"#.#.#####.#.#",
			"#.#3..T..B#.#",
			"#.#.#####.#.#",
			"#T..V.E..U..#",
			"###.#.#.#.###",
			"#A..M..U.L.T#",
			"#.#.#####.#.#",
			"#.#E...4.U#.#",
			"#.#.#####.#.#",
			"#C..c..A..d.#",
			"#############",
		],
	},
	{
		"id": 4,
		"biome_key": "seattle",
		"name": "Seattle",
		"subtitle": "Space Needle, Monorail & Bustling Emerald City",
		"difficulty": "Tricky",
		"description": "Bigfoot loose downtown! Navigate beneath the Space Needle & elevated Monorail while dodging Seattle pedestrians whose gasps draw Hunters fast!",
		"special_mechanic": "BUSTLING CROWDS: Dodge pedestrians with [A/D] or their gasps alert Hunters!",
		"map_pos": Vector2(0.580, 0.555),
		"par_time": 215.0,
		"base_speed": 25.0,
		"sprint_speed": 38.8,
		"hunter_patrol_speed": 14.4,
		"hunter_track_speed": 17.8,
		"hunter_flee_speed": 27.6,
		"hunter_focus_rate": 0.82,
		"hunter_vision_range": 44.0,
		"hunter_vision_angle": 0.62,
		"berry_density": 2,
		"crowd_count": 24,
		"snowfall": false,
		"theme": {
			"sky_top": Color("#247ba8"),
			"sky_bottom": Color("#ffd69e"),
			"fog_color": Color("#b8d7e6"),
			"ground_color": Color("#3d695e"),
			"wall_color": Color("#266173"),
			"wall_trim": Color("#42d4c8"),
			"trail_color": Color("#c9c4ba"),
			"trail_border": Color("#48b5a6"),
			"trunk_primary": Color("#36586e"),
			"trunk_stripe": Color("#3de0d2"),
			"canopy_colors": [Color("#2ec4b6"), Color("#ff8261"), Color("#ffd166"), Color("#4cc9f0")],
		},
		"grid": [
			"###############",
			"#S..L..U..A..C#",
			"#.###.###.###.#",
			"#U..8..E...9.T#",
			"#.#.###.###.#.#",
			"#.#A..V..B..#.#",
			"#.#.###.###.#.#",
			"#T..M..E..U..h#",
			"#.#.###.###.#.#",
			"#.#0..L..A..#.#",
			"#.#.###.###.#.#",
			"#U..E..B..T..i#",
			"#.###.###.###.#",
			"#C..A..j...U..#",
			"###############",
		],
	},
	{
		"id": 5,
		"biome_key": "baker",
		"name": "Mount Baker Wilderness",
		"subtitle": "Smoking Volcano, Mt. Shuksan, Picture Lake & Glacier Chutes",
		"difficulty": "Spicy",
		"description": "Brave steaming Mt. Baker & jagged Mt. Shuksan! Picture Lake (~) exposes you across open water while glacier chutes (^v><) slow uphill climbs and rocket downhill!",
		"special_mechanic": "HYBRID WILDERNESS: Picture Lake (~) cross-water sightlines + Glacier slides (^v><)!",
		"map_pos": Vector2(0.705, 0.175),
		"par_time": 225.0,
		"base_speed": 25.8,
		"sprint_speed": 39.8,
		"hunter_patrol_speed": 15.0,
		"hunter_track_speed": 18.8,
		"hunter_flee_speed": 28.6,
		"hunter_focus_rate": 0.86,
		"hunter_vision_range": 54.0,
		"hunter_vision_angle": 0.62,
		"berry_density": 2,
		"crowd_count": 0,
		"snowfall": true,
		"theme": {
			"sky_top": Color("#2e74c9"),
			"sky_bottom": Color("#e8f5ff"),
			"fog_color": Color("#bedcf0"),
			"ground_color": Color("#a6cad6"),
			"wall_color": Color("#2c595e"),
			"wall_trim": Color("#9be0eb"),
			"trail_color": Color("#cfd8df"),
			"trail_border": Color("#63a9ba"),
			"trunk_primary": Color("#3b4a54"),
			"trunk_stripe": Color("#84e3d6"),
			"canopy_colors": [Color("#1c7d66"), Color("#2aa88a"), Color("#dceef7"), Color("#7b68ee")],
		},
		"grid": [
			"###############",
			"#S..L..U..A..C#",
			"#.#.#######.#.#",
			"#.#W.>>>.E.N#.#",
			"#.#.##~~~##.#.#",
			"#^#.B.~~~.V.#v#",
			"#^#.#.~~~.#.#v#",
			"#T..E..X..U..T#",
			"#.#.#######.#.#",
			"#L..U..w..A..B#",
			"#.#.#######.#.#",
			"#.#n.<<<.E.x#.#",
			"#.#.#######.#.#",
			"#C..A..T..U..M#",
			"###############",
		],
	},
	{
		"id": 6,
		"biome_key": "enchantments",
		"name": "The Enchantments",
		"subtitle": "Golden Larches, Granite Spires & Alpine Lakes",
		"difficulty": "Wild",
		"description": "Jagged granite peaks & golden Subalpine Larches! Watch sparkling alpine lakes (~) — Three patrolling Hunters can spot and snap Henry straight across open water!",
		"special_mechanic": "CROSS-LAKE SIGHTLINES (~): Water blocks feet, NOT hunter camera cones!",
		"map_pos": Vector2(0.865, 0.425),
		"par_time": 225.0,
		"base_speed": 26.4,
		"sprint_speed": 40.6,
		"hunter_patrol_speed": 15.5,
		"hunter_track_speed": 19.2,
		"hunter_flee_speed": 29.4,
		"hunter_focus_rate": 0.90,
		"hunter_vision_range": 64.0,
		"hunter_vision_angle": 0.62,
		"berry_density": 2,
		"crowd_count": 0,
		"snowfall": false,
		"theme": {
			"sky_top": Color("#2b8ce0"),
			"sky_bottom": Color("#f2e8bd"),
			"fog_color": Color("#bfe3ed"),
			"ground_color": Color("#567846"),
			"wall_color": Color("#525b66"),
			"wall_trim": Color("#f5b836"),
			"trail_color": Color("#d9c79e"),
			"trail_border": Color("#8ba352"),
			"trunk_primary": Color("#5e432c"),
			"trunk_stripe": Color("#ffbf3f"),
			"canopy_colors": [Color("#ffbf2e"), Color("#f58c2c"), Color("#2aa88f"), Color("#ffd859")],
		},
		"grid": [
			"#############",
			"#S..L..U.A.e#",
			"#.###~~~###.#",
			"#..5~~~~~.E.#",
			"#.#.~~~~~.#.#",
			"#T..B..EV..6#",
			"###.###.#.###",
			"#A..~~~..U.T#",
			"#.#.~~~.###.#",
			"#E..~~~.7..f#",
			"#.#.#####.#.#",
			"#C..U..A..gC#",
			"#############",
		],
	},
	{
		"id": 7,
		"biome_key": "rainier",
		"name": "Mount Rainier",
		"subtitle": "Alpenglow Glaciers, Uphill Trudges & Downhill Slides",
		"difficulty": "Legendary",
		"description": "Conquer Washington's colossal volcano! Steep slopes (^v><) slow uphill climbs — and blast you down unstoppable downhill snow slides where you carve [A/D] & leap logs!",
		"special_mechanic": "UPHILL SLOWDOWNS & UNSTOPPABLE DOWNHILL SNOW SLIDES!",
		"map_pos": Vector2(0.760, 0.745),
		"par_time": 255.0,
		"base_speed": 27.0,
		"sprint_speed": 41.5,
		"hunter_patrol_speed": 16.0,
		"hunter_track_speed": 19.8,
		"hunter_flee_speed": 30.2,
		"hunter_focus_rate": 0.94,
		"hunter_vision_range": 46.0,
		"hunter_vision_angle": 0.64,
		"berry_density": 1,
		"crowd_count": 0,
		"snowfall": true,
		"theme": {
			"sky_top": Color("#3e84d6"),
			"sky_bottom": Color("#f2f9ff"),
			"fog_color": Color("#d2e9fa"),
			"ground_color": Color("#d6ebf5"),
			"wall_color": Color("#48768f"),
			"wall_trim": Color("#b3e3fa"),
			"trail_color": Color("#cfdce6"),
			"trail_border": Color("#7ebad6"),
			"trunk_primary": Color("#36586e"),
			"trunk_stripe": Color("#a8e6ff"),
			"canopy_colors": [Color("#2a9d8f"), Color("#56cfe1"), Color("#eef7ff"), Color("#3a7ca5")],
		},
		"grid": [
			"###############",
			"#S..L..U..A..C#",
			"#.#.#######.#.#",
			"#.#K.>>>.E.P#.#",
			"#.#.#######.#.#",
			"#^#.B..k..V.#v#",
			"#^#.###.###.#v#",
			"#^#.E..Y..T.#v#",
			"#.#.#######.#.#",
			"#L..U..y..Z..B#",
			"#.#.#######.#.#",
			"#.#p.<<<.T.E#.#",
			"#.#.#######.#.#",
			"#C..A..z..E.U.#",
			"###############",
		],
	},
]

var current_level_id: int = 1
var unlocked_up_to: int = 1
var unlock_all: bool = false
var stars_by_level: Dictionary = {}
var best_scores: Dictionary = {}

func _ready() -> void:
	_register_inputs()
	load_progress()

func _register_inputs() -> void:
	var bindings := {
		"move_forward": [KEY_W, KEY_UP],
		"lane_left": [KEY_A, KEY_LEFT],
		"lane_right": [KEY_D, KEY_RIGHT],
		"jump": [KEY_SPACE],
		"slide": [KEY_S, KEY_DOWN],
		"turn_left": [KEY_Q],
		"turn_right": [KEY_E],
		"turn_around": [KEY_X, KEY_TAB],
		"hide_tree": [KEY_F, KEY_C],
		"sprint": [KEY_SHIFT],
		"map_resize": [KEY_M],
		"pause_game": [KEY_ESCAPE, KEY_P],
	}
	for action in bindings.keys():
		if not InputMap.has_action(action):
			InputMap.add_action(action)
		for key_code in bindings[action]:
			var ev := InputEventKey.new()
			ev.physical_keycode = key_code
			if not InputMap.action_has_event(action, ev):
				InputMap.action_add_event(action, ev)

func get_level(level_id: int) -> Dictionary:
	for lvl in levels:
		if int(lvl["id"]) == level_id:
			return lvl
	return levels[0]

func get_current_level() -> Dictionary:
	return get_level(current_level_id)

func is_level_unlocked(level_id: int) -> bool:
	return unlock_all or level_id <= unlocked_up_to

func get_total_stars() -> int:
	var total := 0
	for k in stars_by_level.keys():
		total += int(stars_by_level[k])
	return total

func record_completion(level_id: int, stars: int, score: int) -> void:
	var key := str(level_id)
	stars_by_level[key] = max(int(stars_by_level.get(key, 0)), stars)
	best_scores[key] = max(int(best_scores.get(key, 0)), score)
	if level_id >= unlocked_up_to and level_id < levels.size():
		unlocked_up_to = level_id + 1
	save_progress()

func save_progress() -> void:
	var data := {
		"unlocked_up_to": unlocked_up_to,
		"stars": stars_by_level,
		"best_scores": best_scores,
	}
	var f := FileAccess.open(SAVE_PATH, FileAccess.WRITE)
	if f:
		f.store_string(JSON.stringify(data))

func load_progress() -> void:
	if not FileAccess.file_exists(SAVE_PATH):
		return
	var f := FileAccess.open(SAVE_PATH, FileAccess.READ)
	if not f:
		return
	var parsed = JSON.parse_string(f.get_as_text())
	if typeof(parsed) == TYPE_DICTIONARY:
		unlocked_up_to = clampi(int(parsed.get("unlocked_up_to", 1)), 1, levels.size())
		stars_by_level = parsed.get("stars", {})
		best_scores = parsed.get("best_scores", {})

func parse_level_grid(level: Dictionary) -> Dictionary:
	var raw_grid: Array = level["grid"]
	var rows: int = raw_grid.size()
	var cols: int = (raw_grid[0] as String).length()
	var start := Vector2i(1, 1)
	var hunters: Array[Vector2i] = []
	var cars: Array[Vector2i] = []
	var babies: Array[Dictionary] = []
	var nests: Dictionary = {}
	var hiding_trees: Array[Vector2i] = []
	var obstacles: Array[Dictionary] = []
	var lakes: Array[Vector2i] = []
	var slopes: Array[Dictionary] = []

	for r in range(rows):
		var line: String = raw_grid[r]
		for c in range(cols):
			var ch := line.substr(c, 1)
			if ch == "#":
				continue
			if ch == "~":
				lakes.append(Vector2i(c, r))
				continue
			if SLOPE_UPHILL_DIR.has(ch):
				slopes.append({"cell": Vector2i(c, r), "uphill_dir": int(SLOPE_UPHILL_DIR[ch]), "symbol": ch})
			if ch == "S":
				start = Vector2i(c, r)
			elif ch == "E":
				hunters.append(Vector2i(c, r))
			elif ch == "C":
				cars.append(Vector2i(c, r))
			elif ch == "T":
				hiding_trees.append(Vector2i(c, r))
			elif ANIMAL_SPECIES.has(ch):
				babies.append({"cell": Vector2i(c, r), "species": ANIMAL_SPECIES[ch]})
			elif ch in ["L", "V", "B", "M"]:
				obstacles.append({"cell": Vector2i(c, r), "type": ch})
			else:
				for sp_id in ANIMAL_SPECIES.keys():
					if ANIMAL_SPECIES[sp_id]["nest"] == ch:
						nests[sp_id] = {"cell": Vector2i(c, r), "species": ANIMAL_SPECIES[sp_id]}

	return {
		"rows": rows,
		"cols": cols,
		"grid": raw_grid,
		"start": start,
		"hunters": hunters,
		"cars": cars,
		"babies": babies,
		"nests": nests,
		"hiding_trees": hiding_trees,
		"obstacles": obstacles,
		"lakes": lakes,
		"slopes": slopes,
	}
