class_name MinimapControl
extends Control
## Expandable Semi-Transparent Pac-Man Maze Minimap with Custom Henry Portrait Icon in Godot 4.

var map_data: Dictionary = {}
var _pulse: float = 0.0

func update_state(data: Dictionary, dt: float) -> void:
	map_data = data
	_pulse += dt * 5.2
	queue_redraw()

func _draw_henry_icon(hp: Vector2, cell: float, pl_yaw: float, is_hiding: bool, is_downhill: bool) -> void:
	var r := maxf(7.0, cell * 0.50)
	var ang := atan2(cos(pl_yaw), sin(pl_yaw))
	var fwd := Vector2(cos(ang), sin(ang))
	var rt := Vector2(-fwd.y, fwd.x)

	# Directional beacon triangle rotating with Henry's yaw
	var tri := PackedVector2Array([
		hp + fwd * r * 1.48,
		hp + fwd * r * 0.72 - rt * r * 0.55,
		hp + fwd * r * 0.72 + rt * r * 0.55,
	])
	var tri_col := Color("#4effb8") if is_hiding else (Color("#56e3ff") if is_downhill else Color("#ffd447"))
	draw_colored_polygon(tri, tri_col)

	# Portrait frame
	draw_circle(hp, r * 0.92, Color("#20c997") if is_hiding else Color("#ffcf5c"))
	draw_arc(hp, r * 0.92, 0.0, TAU, 16, Color("#1f1008"), 1.6)

	# Chocolate-brown shaggy hair base + crown lock tuft
	draw_circle(hp + Vector2(0.0, 0.3), r * 0.78, Color("#5c341e"))
	draw_colored_polygon(PackedVector2Array([
		hp + Vector2(-r * 0.42, -r * 0.44),
		hp + Vector2(0.0, -r * 0.90),
		hp + Vector2(r * 0.42, -r * 0.44),
	]), Color("#8a5836"))

	# Curved peach lip ridge + two tiny white fangs
	draw_circle(hp + Vector2(0.0, r * 0.28), r * 0.30, Color("#d5b597"))
	var fang_x := r * 0.18
	draw_rect(Rect2(hp + Vector2(-fang_x - r * 0.06, r * 0.22), Vector2(r * 0.12, r * 0.20)), Color("#fff9ee"))
	draw_rect(Rect2(hp + Vector2(fang_x - r * 0.06, r * 0.22), Vector2(r * 0.12, r * 0.20)), Color("#fff9ee"))

	# Fur brow + pale sage-green eyes
	draw_line(hp + Vector2(-r * 0.42, -r * 0.16), hp + Vector2(-r * 0.08, -r * 0.08), Color("#29150b"), maxf(1.4, r * 0.14))
	draw_line(hp + Vector2(r * 0.42, -r * 0.16), hp + Vector2(r * 0.08, -r * 0.08), Color("#29150b"), maxf(1.4, r * 0.14))
	draw_circle(hp + Vector2(-r * 0.24, -r * 0.02), maxf(1.3, r * 0.13), Color("#b4d6af"))
	draw_circle(hp + Vector2(r * 0.24, -r * 0.02), maxf(1.3, r * 0.13), Color("#b4d6af"))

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

	var slope_map: Dictionary = {}
	for s in parsed.get("slopes", []):
		slope_map[s["cell"]] = s

	# Maze tiles, Alpine Lakes ('~'), and Mount Rainier Slopes
	for r in range(rows):
		var line: String = grid[r]
		for c in range(cols):
			var ch := line.substr(c, 1)
			var rect := Rect2(origin + Vector2(float(c) * cell, float(r) * cell), Vector2(cell, cell))
			if ch == "#":
				draw_rect(rect.grow(-0.4), Color(0.08, 0.22, 0.14, 0.78))
			elif ch == "~":
				draw_rect(rect.grow(-0.3), Color(0.13, 0.78, 0.85, 0.72))
				draw_line(rect.position + Vector2(cell * 0.25, cell * 0.5), rect.position + Vector2(cell * 0.75, cell * 0.5), Color(0.86, 0.99, 1.0, 0.65), 1.0)
			elif slope_map.has(Vector2i(c, r)):
				draw_rect(rect, Color(0.64, 0.88, 1.0, 0.75))
				var s: Dictionary = slope_map[Vector2i(c, r)]
				var down := (int(s["uphill_dir"]) + 2) % 4
				var ctr := rect.position + Vector2(cell * 0.5, cell * 0.5)
				var dvecs := [Vector2(0, -1), Vector2(1, 0), Vector2(0, 1), Vector2(-1, 0)]
				var dv: Vector2 = dvecs[down]
				var perp := Vector2(-dv.y, dv.x)
				draw_polyline(PackedVector2Array([ctr - dv * cell * 0.2 - perp * cell * 0.22, ctr + dv * cell * 0.22, ctr - dv * cell * 0.2 + perp * cell * 0.22]), Color("#0d4e78"), maxf(1.2, cell * 0.14))
			else:
				draw_rect(rect, Color(0.97, 0.91, 0.76, 0.48))

	for fp in map_data.get("footprints", []):
		var p: Vector2 = to_map.call(fp["pos"])
		var alpha: float = maxf(0.1, 1.0 - float(fp["age"]) / float(fp["max_age"])) * 0.75
		draw_circle(p, maxf(1.5, cell * 0.12), Color(0.85, 0.60, 0.27, alpha))

	for ht in map_data.get("hiding_spots", []):
		draw_circle(to_map.call(ht["trail_pos"]), maxf(2.4, cell * 0.20), Color("#38f2a8"))

	for item in map_data.get("collectibles", []):
		if item["collected"]: continue
		var p: Vector2 = to_map.call(item["pos"])
		var ft: String = item.get("food_type", "raspberry")
		if ft == "apple":
			var r_a := maxf(3.2, cell * 0.25)
			draw_circle(p, r_a, Color("#ff2b3a"))
			draw_arc(p, r_a, 0.0, TAU, 12, Color("#a8ff8c"), 1.5)
		elif ft == "blueberry":
			var r_b := maxf(2.8, cell * 0.22)
			draw_circle(p, r_b, Color("#3d7eff"))
			draw_arc(p, r_b, 0.0, TAU, 12, Color("#d4ebff"), 1.2)
		else:
			draw_circle(p, maxf(1.8, cell * 0.13), Color("#ff3b7f"))

	for ped in map_data.get("pedestrians", []):
		draw_circle(to_map.call(ped["pos"]), maxf(1.4, cell * 0.10), Color(1.0, 0.98, 0.88, 0.78))

	var any_flee := false
	for hu in map_data.get("hunters", []):
		if hu.state == HunterAgent.State.FLEEING: any_flee = true; break

	for car in map_data.get("cars", []):
		var p: Vector2 = to_map.call(car["pos"])
		var sz := maxf(5.0, cell * 0.46)
		var rect := Rect2(p - Vector2(sz * 0.5, sz * 0.36), Vector2(sz, sz * 0.72))
		var col := Color("#ff3b3b") if (any_flee and sin(_pulse * 2.4) > 0.0) else Color("#26c6da")
		draw_rect(rect, col)
		draw_rect(rect, Color.WHITE, false, 1.3)

	var nests: Dictionary = map_data.get("nests", {})
	for sp_id in nests.keys():
		var n: Dictionary = nests[sp_id]
		var p: Vector2 = to_map.call(n["pos"])
		var rad := maxf(3.6, cell * 0.32) + (0.0 if n["reunited"] else sin(_pulse) * 1.1)
		draw_arc(p, rad, 0.0, TAU, 18, Color("#42ff8a", 0.45 if n["reunited"] else 1.0), 2.0)

	for b in map_data.get("babies", []):
		if b["state"] != "waiting": continue
		var p: Vector2 = to_map.call(b["pos"])
		var rad := maxf(3.2, cell * 0.26) + sin(_pulse * 1.4) * 1.1
		draw_circle(p, rad, Color("#fff066"))
		draw_arc(p, rad, 0.0, TAU, 14, Color("#ff3898"), 1.8)

	for hu_raw in map_data.get("hunters", []):
		var hu: HunterAgent = hu_raw as HunterAgent
		if hu.state == HunterAgent.State.FLEEING and hu.escape_path.size() > 0:
			var pts := PackedVector2Array()
			pts.append(to_map.call(hu.world_pos))
			for i in range(hu.escape_idx, hu.escape_path.size()):
				var c_vec: Vector2i = hu.escape_path[i]
				pts.append(to_map.call(Vector2(float(c_vec.x) * tile, float(c_vec.y) * tile)))
			if pts.size() >= 2:
				draw_polyline(pts, Color("#ff3b3b") if sin(_pulse * 2.5) > 0.0 else Color("#ffe14d"), 2.4)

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
		if hu.state == HunterAgent.State.FLEEING: m_col = Color("#ffe14d") if sin(_pulse * 3.0) > 0.0 else Color("#ff2e2e")
		elif hu.state == HunterAgent.State.TRACKING: m_col = Color("#ff9f1c")
		elif hu.state == HunterAgent.State.STUNNED: m_col = Color("#9aa8b8")
		var mr := maxf(3.6, cell * 0.33)
		draw_circle(hp, mr, m_col)
		draw_arc(hp, mr, 0.0, TAU, 14, Color.WHITE, 1.4)

	var pl_pos: Vector2 = map_data["player_pos"]
	_draw_henry_icon(to_map.call(pl_pos), cell, float(map_data["player_yaw"]), bool(map_data["is_hiding"]), bool(map_data.get("is_downhill", false)))
