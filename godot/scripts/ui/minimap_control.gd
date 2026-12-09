class_name MinimapControl
extends Control
## Semi-Transparent Top-Center Pac-Man Maze Minimap rendered in Godot 4 _draw().
## Shows walled corridors, fading Bigfoot footprints, hiding trees, berries/honey,
## baby animals, parent nests, hunter vision cones, chase escape routes, and Henry!

var map_data: Dictionary = {}
var _pulse: float = 0.0

func update_state(data: Dictionary, dt: float) -> void:
	map_data = data
	_pulse += dt * 5.2
	queue_redraw()

func _draw() -> void:
	if map_data.is_empty():
		return
	var parsed: Dictionary = map_data["parsed"]
	var rows: int = parsed["rows"]
	var cols: int = parsed["cols"]
	var grid: Array = parsed["grid"]
	var tile := GameState.TILE_SIZE

	var pad := 8.0
	var avail := size - Vector2(pad * 2.0, pad * 2.0)
	var cell := minf(avail.x / float(cols), avail.y / float(rows))
	var origin := Vector2((size.x - cell * float(cols)) * 0.5, (size.y - cell * float(rows)) * 0.5)

	var to_map := func(pos2: Vector2) -> Vector2:
		return origin + Vector2((pos2.x / tile + 0.5) * cell, (pos2.y / tile + 0.5) * cell)

	# Maze tiles
	for r in range(rows):
		var line: String = grid[r]
		for c in range(cols):
			var rect := Rect2(origin + Vector2(float(c) * cell, float(r) * cell), Vector2(cell, cell))
			if line.substr(c, 1) == "#":
				draw_rect(rect.grow(-0.4), Color(0.08, 0.22, 0.14, 0.78))
			else:
				draw_rect(rect, Color(0.97, 0.91, 0.76, 0.48))

	# Fading Bigfoot footprints
	for fp in map_data.get("footprints", []):
		var p: Vector2 = to_map.call(fp["pos"])
		var alpha: float = maxf(0.1, 1.0 - float(fp["age"]) / float(fp["max_age"])) * 0.75
		draw_circle(p, maxf(1.6, cell * 0.14), Color(0.85, 0.60, 0.27, alpha))

	# Hiding trees
	for ht in map_data.get("hiding_spots", []):
		draw_circle(to_map.call(ht["trail_pos"]), maxf(2.4, cell * 0.20), Color("#38f2a8"))

	# Remaining food
	for item in map_data.get("collectibles", []):
		if item["collected"]:
			continue
		var p: Vector2 = to_map.call(item["pos"])
		var is_h: bool = item["is_honey"]
		draw_circle(p, maxf(2.8, cell * 0.23) if is_h else maxf(1.8, cell * 0.14), Color("#ffd53d") if is_h else Color("#ff4fa3"))

	# Escape Jeeps
	var any_flee: bool = false
	for hu in map_data.get("hunters", []):
		if hu.state == HunterAgent.State.FLEEING:
			any_flee = true
			break

	for car in map_data.get("cars", []):
		var p: Vector2 = to_map.call(car["pos"])
		var sz := maxf(5.0, cell * 0.48)
		var rect := Rect2(p - Vector2(sz * 0.5, sz * 0.36), Vector2(sz, sz * 0.72))
		var col := Color("#ff3b3b") if (any_flee and sin(_pulse * 2.4) > 0.0) else Color("#26c6da")
		draw_rect(rect, col)
		draw_rect(rect, Color.WHITE, false, 1.3)

	# Parent Sanctuary Nests
	var nests: Dictionary = map_data.get("nests", {})
	for sp_id in nests.keys():
		var n: Dictionary = nests[sp_id]
		var p: Vector2 = to_map.call(n["pos"])
		var rad := maxf(3.6, cell * 0.32) + (0.0 if n["reunited"] else sin(_pulse) * 1.1)
		draw_arc(p, rad, 0.0, TAU, 18, Color("#42ff8a", 0.45 if n["reunited"] else 1.0), 2.0)

	# Waiting Baby Animals
	for b in map_data.get("babies", []):
		if b["state"] != "waiting":
			continue
		var p: Vector2 = to_map.call(b["pos"])
		var rad := maxf(3.2, cell * 0.26) + sin(_pulse * 1.4) * 1.1
		draw_circle(p, rad, Color("#fff066"))
		draw_arc(p, rad, 0.0, TAU, 14, Color("#ff3898"), 1.8)

	# Hunters + Vision Cones + Escape Route
	for hu_raw in map_data.get("hunters", []):
		var hu: HunterAgent = hu_raw as HunterAgent
		if hu.state == HunterAgent.State.FLEEING and hu.escape_path.size() > 0:
			var pts := PackedVector2Array()
			pts.append(to_map.call(hu.world_pos))
			for i in range(hu.escape_idx, hu.escape_path.size()):
				var c_vec: Vector2i = hu.escape_path[i]
				pts.append(to_map.call(Vector2(float(c_vec.x) * tile, float(c_vec.y) * tile)))
			if pts.size() >= 2:
				var route_col := Color("#ff3b3b") if sin(_pulse * 2.5) > 0.0 else Color("#ffe14d")
				draw_polyline(pts, route_col, 2.4)

		var hp: Vector2 = to_map.call(hu.world_pos)
		if hu.state in [HunterAgent.State.PATROL, HunterAgent.State.TRACKING, HunterAgent.State.FOCUSING]:
			var cone_len: float = (hu.vision_range / tile) * cell
			var map_ang: float = atan2(cos(hu.yaw), sin(hu.yaw))
			var poly := PackedVector2Array([hp])
			for s in range(9):
				var a: float = map_ang - hu.vision_angle + (float(s) / 8.0) * (hu.vision_angle * 2.0)
				poly.append(hp + Vector2(cos(a), sin(a)) * cone_len)
			var c_col := Color(1.0, 0.25, 0.25, 0.44) if hu.state == HunterAgent.State.FOCUSING else (Color(1.0, 0.65, 0.15, 0.36) if hu.state == HunterAgent.State.TRACKING else Color(1.0, 0.88, 0.35, 0.28))
			draw_colored_polygon(poly, c_col)

		var m_col := Color("#ff3d3d")
		if hu.state == HunterAgent.State.FLEEING:
			m_col = Color("#ffe14d") if sin(_pulse * 3.0) > 0.0 else Color("#ff2e2e")
		elif hu.state == HunterAgent.State.TRACKING:
			m_col = Color("#ff9f1c")
		elif hu.state == HunterAgent.State.STUNNED:
			m_col = Color("#9aa8b8")
		var mr := maxf(3.6, cell * 0.33)
		draw_circle(hp, mr, m_col)
		draw_arc(hp, mr, 0.0, TAU, 14, Color.WHITE, 1.4)

	# Henry Chevron
	var pl_pos: Vector2 = map_data["player_pos"]
	var pl_yaw: float = map_data["player_yaw"]
	var is_hiding: bool = map_data["is_hiding"]
	var hp_m: Vector2 = to_map.call(pl_pos)
	var ang := atan2(cos(pl_yaw), sin(pl_yaw))
	var asz := maxf(4.8, cell * 0.44)
	var fwd := Vector2(cos(ang), sin(ang))
	var right := Vector2(-fwd.y, fwd.x)
	var arrow := PackedVector2Array([
		hp_m + fwd * asz * 1.18,
		hp_m - fwd * asz * 0.72 - right * asz * 0.75,
		hp_m - fwd * asz * 0.32,
		hp_m - fwd * asz * 0.72 + right * asz * 0.75,
	])
	draw_colored_polygon(arrow, Color("#4effb8") if is_hiding else Color("#ff7b24"))
	draw_polyline(PackedVector2Array([arrow[0], arrow[1], arrow[2], arrow[3], arrow[0]]), Color("#211106"), 1.6)
