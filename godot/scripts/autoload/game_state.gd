extends Node
## Global game state, 6 progressive Dr. Seuss walled forest levels,
## persistent Angry Birds-style star progression, and runtime InputMap registration.

const TILE_SIZE: float = 22.0
const LANE_OFFSET: float = 4.6
const SAVE_PATH: String = "user://squatch_out_save.json"

const ANIMAL_SPECIES: Dictionary = {
	"1": {"id": "1", "nest": "a", "name": "Baby Puff-Owl", "color": Color("#f6d186"), "accent": Color("#7c4d2b"), "emoji": "🦉"},
	"2": {"id": "2", "nest": "b", "name": "Baby Swirl-Fox", "color": Color("#ff7b3a"), "accent": Color("#fff4e6"), "emoji": "🦊"},
	"3": {"id": "3", "nest": "c", "name": "Baby Bouncy-Fawn", "color": Color("#c78a52"), "accent": Color("#fff2d6"), "emoji": "🦌"},
	"4": {"id": "4", "nest": "d", "name": "Baby Tuft-Bear", "color": Color("#6b4735"), "accent": Color("#d8a679"), "emoji": "🐻"},
}

var levels: Array[Dictionary] = [
	{
		"id": 1,
		"name": "Whispering Tuft Trail",
		"subtitle": "Walled Seussian Hedge Woods",
		"difficulty": "Breezy",
		"description": "Long walled forest stretches where it's easy to get lost without checking your minimap! Watch your giant footprints — Carl the Hunter will track them!",
		"map_pos": Vector2(0.205, 0.80),
		"par_time": 120.0,
		"base_speed": 22.5,
		"sprint_speed": 35.0,
		"hunter_patrol_speed": 12.2,
		"hunter_track_speed": 15.2,
		"hunter_flee_speed": 24.5,
		"hunter_focus_rate": 0.72,
		"hunter_vision_range": 38.0,
		"hunter_vision_angle": 0.56,
		"berry_density": 2,
		"theme": {
			"sky_top": Color("#6ecbf5"),
			"sky_bottom": Color("#e5f8d8"),
			"fog_color": Color("#bfe3ba"),
			"ground_color": Color("#48883a"),
			"wall_color": Color("#2c6b36"),
			"wall_trim": Color("#3fa852"),
			"trail_color": Color("#d9b574"),
			"trail_border": Color("#7eb546"),
			"trunk_primary": Color("#7d5034"),
			"trunk_stripe": Color("#3ea89c"),
			"canopy_colors": [Color("#2eb8a6"), Color("#ff8261"), Color("#f7c548"), Color("#52c46c")],
		},
		"grid": [
			"###########",
			"#S..L..T..#",
			"#.###.###.#",
			"#.#H...1#.#",
			"#.#.###.#.#",
			"#..B.#.E..#",
			"###.##.##.#",
			"#T..V..H..#",
			"#.####.##.#",
			"#C...M...a#",
			"###########",
		],
	},
	{
		"id": 2,
		"name": "Berry-Bounce Hollow",
		"subtitle": "Deep Magenta Thicket Maze",
		"difficulty": "Playful",
		"description": "High magenta bramble walls and winding switchbacks! Two hunters patrol and follow fresh Bigfoot tracks across long berry stretches.",
		"map_pos": Vector2(0.562, 0.855),
		"par_time": 165.0,
		"base_speed": 23.8,
		"sprint_speed": 36.5,
		"hunter_patrol_speed": 13.4,
		"hunter_track_speed": 16.5,
		"hunter_flee_speed": 26.0,
		"hunter_focus_rate": 0.78,
		"hunter_vision_range": 40.0,
		"hunter_vision_angle": 0.58,
		"berry_density": 2,
		"theme": {
			"sky_top": Color("#ff96b5"),
			"sky_bottom": Color("#ffe6bd"),
			"fog_color": Color("#efc0d0"),
			"ground_color": Color("#7d3367"),
			"wall_color": Color("#5e214d"),
			"wall_trim": Color("#b84284"),
			"trail_color": Color("#e2bd85"),
			"trail_border": Color("#c95c98"),
			"trunk_primary": Color("#6d395c"),
			"trunk_stripe": Color("#f2b84b"),
			"canopy_colors": [Color("#ff5c93"), Color("#ffa347"), Color("#ffd166"), Color("#9b5de5")],
		},
		"grid": [
			"#############",
			"#S...L..T..a#",
			"#.####.####.#",
			"#.#H..1..V#.#",
			"#.#.#####.#.#",
			"#T..B.#.E...#",
			"###.#.#.###.#",
			"#..M..H..L..#",
			"#.#####.###.#",
			"#.#E..2...#.#",
			"#.###.#####.#",
			"#C...V...T.b#",
			"#############",
		],
	},
	{
		"id": 3,
		"name": "Topsy-Turvy Timber",
		"subtitle": "Twisting Curly-Fern Labyrinth",
		"difficulty": "Tricky",
		"description": "Towering striped timber hedges with dead-end honey nooks and long deceptive straightaways. Keep your eyes on the top map!",
		"map_pos": Vector2(0.362, 0.52),
		"par_time": 185.0,
		"base_speed": 24.8,
		"sprint_speed": 38.0,
		"hunter_patrol_speed": 14.2,
		"hunter_track_speed": 17.6,
		"hunter_flee_speed": 27.2,
		"hunter_focus_rate": 0.84,
		"hunter_vision_range": 42.0,
		"hunter_vision_angle": 0.60,
		"berry_density": 2,
		"theme": {
			"sky_top": Color("#4fc4cf"),
			"sky_bottom": Color("#e9f7a8"),
			"fog_color": Color("#c5e8ae"),
			"ground_color": Color("#598d2e"),
			"wall_color": Color("#366623"),
			"wall_trim": Color("#78b837"),
			"trail_color": Color("#d4ac6a"),
			"trail_border": Color("#98c443"),
			"trunk_primary": Color("#2f827c"),
			"trunk_stripe": Color("#f2d04e"),
			"canopy_colors": [Color("#95d645"), Color("#f9c74f"), Color("#43aa8b"), Color("#f8961e")],
		},
		"grid": [
			"#############",
			"#S..L..T.V.b#",
			"#.###.#####.#",
			"#.#H....2.#.#",
			"#.#.#####.#.#",
			"#T..B.#.E.H.#",
			"####.##.###.#",
			"#..M..#..L..#",
			"#.###.#####.#",
			"#.#E...3..T.#",
			"#.#.#####.#.#",
			"#C..V...T..c#",
			"#############",
		],
	},
	{
		"id": 4,
		"name": "Snap-Happy Swamp",
		"subtitle": "Foggy Lantern-Lit Bayou Walls",
		"difficulty": "Spicy",
		"description": "Thick mossy cypress walls, heavy bayou fog, three tracking hunters, and TWO escape jeeps across a sprawling 15x15 swamp!",
		"map_pos": Vector2(0.70, 0.59),
		"par_time": 225.0,
		"base_speed": 25.5,
		"sprint_speed": 39.2,
		"hunter_patrol_speed": 15.0,
		"hunter_track_speed": 18.5,
		"hunter_flee_speed": 28.4,
		"hunter_focus_rate": 0.88,
		"hunter_vision_range": 43.0,
		"hunter_vision_angle": 0.62,
		"berry_density": 2,
		"theme": {
			"sky_top": Color("#247f8c"),
			"sky_bottom": Color("#a6eed8"),
			"fog_color": Color("#76c9bf"),
			"ground_color": Color("#256b64"),
			"wall_color": Color("#174f4c"),
			"wall_trim": Color("#349c90"),
			"trail_color": Color("#c9b485"),
			"trail_border": Color("#48b5a6"),
			"trunk_primary": Color("#3e545c"),
			"trunk_stripe": Color("#56e3c8"),
			"canopy_colors": [Color("#2ec4b6"), Color("#80ed99"), Color("#ff9f1c"), Color("#4cc9f0")],
		},
		"grid": [
			"###############",
			"#S..L..T...V.C#",
			"#.####.###.##.#",
			"#.#H.1..E...#.#",
			"#.#.#######.#.#",
			"#T..M..H..B..a#",
			"###.##.###.##.#",
			"#.b..B..E..M.T#",
			"#.####.###.##.#",
			"#.#..2..H...#.#",
			"#.#.#######.#.#",
			"#.#E..3...V.#.#",
			"#.###.#####.#.#",
			"#C...L..T..c..#",
			"###############",
		],
	},
	{
		"id": 5,
		"name": "Swoop-a-Loop Canopy",
		"subtitle": "Towering Sunset Hedge Maze",
		"difficulty": "Wild",
		"description": "Long amber corridors weaving through soaring Dr. Seuss hedges! Jump [Space] to break your footprint trail when hunters lock onto your tracks.",
		"map_pos": Vector2(0.505, 0.265),
		"par_time": 245.0,
		"base_speed": 26.5,
		"sprint_speed": 40.5,
		"hunter_patrol_speed": 15.8,
		"hunter_track_speed": 19.5,
		"hunter_flee_speed": 29.6,
		"hunter_focus_rate": 0.94,
		"hunter_vision_range": 44.0,
		"hunter_vision_angle": 0.64,
		"berry_density": 1,
		"theme": {
			"sky_top": Color("#e85d56"),
			"sky_bottom": Color("#ffd68a"),
			"fog_color": Color("#f2ac79"),
			"ground_color": Color("#a35d28"),
			"wall_color": Color("#78361c"),
			"wall_trim": Color("#d97236"),
			"trail_color": Color("#e8c487"),
			"trail_border": Color("#df8b3c"),
			"trunk_primary": Color("#7d3927"),
			"trunk_stripe": Color("#f9a63c"),
			"canopy_colors": [Color("#ff6b4a"), Color("#ff9f1c"), Color("#ffd166"), Color("#e63946")],
		},
		"grid": [
			"###############",
			"#S..L..T..B..C#",
			"#.###.#####.#.#",
			"#.#H.2..V.3.#.#",
			"#.#.###.###.#.#",
			"#T..M.#.H.L..b#",
			"###.#.#.###.###",
			"#E..#.E.#..c..#",
			"#.###.#.#####.#",
			"#d..B.T..M..T.#",
			"#.#####.###.#.#",
			"#.#E..4..L.H#.#",
			"#.#.#######.#.#",
			"#C..T..V..B..H#",
			"###############",
		],
	},
	{
		"id": 6,
		"name": "Mount Squatch-a-Lot",
		"subtitle": "Grand Crooked Summit Labyrinth",
		"difficulty": "Legendary",
		"description": "A massive 17x17 snow-walled Seussian labyrinth! Easy to get lost in the drifts — navigate by minimap, outwit 4 tracking hunters, and save all 4 babies!",
		"map_pos": Vector2(0.812, 0.362),
		"par_time": 300.0,
		"base_speed": 27.5,
		"sprint_speed": 42.0,
		"hunter_patrol_speed": 16.5,
		"hunter_track_speed": 20.5,
		"hunter_flee_speed": 31.0,
		"hunter_focus_rate": 1.0,
		"hunter_vision_range": 46.0,
		"hunter_vision_angle": 0.66,
		"berry_density": 1,
		"theme": {
			"sky_top": Color("#4c9be8"),
			"sky_bottom": Color("#eef8ff"),
			"fog_color": Color("#cde7f8"),
			"ground_color": Color("#cfe5f0"),
			"wall_color": Color("#48768f"),
			"wall_trim": Color("#9fd0e8"),
			"trail_color": Color("#c9b89e"),
			"trail_border": Color("#7ebad6"),
			"trunk_primary": Color("#36586e"),
			"trunk_stripe": Color("#a8e6ff"),
			"canopy_colors": [Color("#2a9d8f"), Color("#56cfe1"), Color("#f4a261"), Color("#eef7ff")],
		},
		"grid": [
			"#################",
			"#S..L..T...B..TC#",
			"#.###.#####.###.#",
			"#.#H.1..V..E.2#.#",
			"#.#.#####.###.#.#",
			"#T..M...a.#.b.L.#",
			"###.#####.#.###.#",
			"#E...B..H...M..T#",
			"#.#####.#######.#",
			"#T..L..c.#.d..V.#",
			"#.###.###.#####.#",
			"#.#H.3..M..E.4#.#",
			"#.#####.#####.#.#",
			"#...T...V...L..E#",
			"#.###.#######.#.#",
			"#C..T..B...H...T#",
			"#################",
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
		unlocked_up_to = max(1, int(parsed.get("unlocked_up_to", 1)))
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

	for r in range(rows):
		var line: String = raw_grid[r]
		for c in range(cols):
			var ch := line.substr(c, 1)
			if ch == "#":
				continue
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
			elif ch in ["a", "b", "c", "d"]:
				for sp_id in ANIMAL_SPECIES.keys():
					if ANIMAL_SPECIES[sp_id]["nest"] == ch:
						nests[sp_id] = {"cell": Vector2i(c, r), "species": ANIMAL_SPECIES[sp_id]}
			elif ch in ["L", "V", "B", "M"]:
				obstacles.append({"cell": Vector2i(c, r), "type": ch})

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
	}
