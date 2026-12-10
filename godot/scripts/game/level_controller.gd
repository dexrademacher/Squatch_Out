extends Node3D
## Main 3D Gameplay Controller for Squatch Out! in Godot 4.
## Features smooth continuous left/right sliding, Blueberry picking & Apple tree climbing,
## Enchantments cross-lake LOS, Seattle pedestrian crowds, and Mount Rainier slopes!

const DIRS: Array[Dictionary] = [
	{"cell": Vector2i(0, -1), "fwd": Vector2(0.0, -1.0), "yaw": PI},
	{"cell": Vector2i(1, 0), "fwd": Vector2(1.0, 0.0), "yaw": PI * 0.5},
	{"cell": Vector2i(0, 1), "fwd": Vector2(0.0, 1.0), "yaw": 0.0},
	{"cell": Vector2i(-1, 0), "fwd": Vector2(-1.0, 0.0), "yaw": -PI * 0.5},
]

var level: Dictionary
var parsed: Dictionary
var world: Dictionary
var henry: HenryCharacter
var footprints: FootprintManager
var hud: GameHUD
var camera: Camera3D
var hunters: Array[HunterAgent] = []
var slope_map: Dictionary = {}

var paused: bool = false
var finished: bool = false
var elapsed: float = 0.0
var score: int = 0
var berries_collected: int = 0
var berries_total: int = 0
var babies_reunited: int = 0
var babies_total: int = 0
var photos_taken: int = 0
var cameras_stolen: int = 0
var combo: int = 0
var combo_timer: float = 0.0
var chase_pulse_timer: float = 0.0

var cur_cell: Vector2i
var next_cell: Vector2i
var prog: float = 0.0
var dir_idx: int = 1
var visual_yaw: float = 0.0
var camera_yaw: float = 0.0
var lateral_pos: float = 0.0
var lateral_vel: float = 0.0
var lateral_tilt: float = 0.0
var pl_pos: Vector2 = Vector2.ZERO
var pl_y: float = 0.0
var pl_vy: float = 0.0
var cur_speed: float = 0.0
var is_moving: bool = false
var is_jumping: bool = false
var is_sliding: bool = false
var slide_timer: float = 0.0
var is_uphill: bool = false
var is_downhill_sliding: bool = false
var was_downhill_sliding: bool = false
var is_hiding: bool = false
var active_hide: Dictionary = {}
var near_hide: Dictionary = {}
var stamina: float = 100.0
var winded_timer: float = 0.0
var honey_boost_timer: float = 0.0
var stumble_timer: float = 0.0
var mud_slow_timer: float = 0.0
var queued_turn: int = 0
var queued_turn_timer: float = 0.0
var run_cycle: float = 0.0
var step_dist: float = 0.0
var foot_side: float = 1.0
var swipe_timer: float = 0.0
var forage_action: Dictionary = {}
var forage_cancel_cd: float = 0.0
var carried_babies: Array[Dictionary] = []

func _ready() -> void:
	hud = GameHUD.new()
	add_child(hud)
	hud.resume_requested.connect(func(): paused = false)
	hud.restart_requested.connect(func(): get_tree().reload_current_scene())
	hud.next_level_requested.connect(func():
		GameState.current_level_id = mini(GameState.levels.size(), GameState.current_level_id + 1)
		get_tree().reload_current_scene()
	)
	hud.map_requested.connect(func(): get_tree().change_scene_to_file("res://scenes/WorldMap.tscn"))
	_setup_level(GameState.get_current_level())

func _setup_level(lvl: Dictionary) -> void:
	level = lvl
	parsed = GameState.parse_level_grid(level)
	for s in parsed.get("slopes", []):
		slope_map[s["cell"]] = s

	var theme: Dictionary = level["theme"]
	var env := Environment.new()
	env.background_mode = Environment.BG_SKY
	var sky := Sky.new()
	var sky_mat := ProceduralSkyMaterial.new()
	sky_mat.sky_top_color = theme["sky_top"]
	sky_mat.sky_horizon_color = theme["sky_bottom"]
	sky_mat.ground_bottom_color = theme["ground_color"]
	sky_mat.ground_horizon_color = theme["fog_color"]
	sky.sky_material = sky_mat
	env.sky = sky
	env.ambient_light_source = Environment.AMBIENT_SOURCE_SKY
	env.ambient_light_energy = 0.9
	env.fog_enabled = true
	env.fog_light_color = theme["fog_color"]
	env.fog_density = 0.0085
	var world_env := WorldEnvironment.new()
	world_env.environment = env
	add_child(world_env)

	var sun := DirectionalLight3D.new()
	sun.light_energy = 1.3
	sun.rotation_degrees = Vector3(-52.0, 38.0, 0.0)
	sun.shadow_enabled = true
	add_child(sun)

	world = WorldBuilder.build_level(self, level, parsed)
	berries_total = world["collectibles"].size()
	babies_total = world["babies"].size()

	footprints = FootprintManager.new()
	add_child(footprints)

	var start_cell: Vector2i = parsed["start"]
	dir_idx = _first_open_dir(start_cell)
	cur_cell = start_cell
	next_cell = _step_cell(cur_cell, dir_idx)
	visual_yaw = DIRS[dir_idx]["yaw"]
	camera_yaw = visual_yaw
	pl_pos = Vector2(float(cur_cell.x) * GameState.TILE_SIZE, float(cur_cell.y) * GameState.TILE_SIZE)

	henry = HenryCharacter.new()
	henry.position = Vector3(pl_pos.x, 0.0, pl_pos.y)
	henry.rotation.y = visual_yaw
	add_child(henry)

	for i in range(parsed["hunters"].size()):
		var h_cell: Vector2i = parsed["hunters"][i]
		var hd := _first_open_dir(h_cell)
		var hu := HunterAgent.new()
		hu.setup(h_cell, hd, _step_cell(h_cell, hd), float(level["hunter_vision_range"]), float(level["hunter_vision_angle"]), float(i) * 1.7)
		hu.yaw = DIRS[hd]["yaw"]
		add_child(hu)
		hunters.append(hu)

	camera = Camera3D.new()
	camera.fov = 64.0
	camera.far = 950.0
	add_child(camera)
	camera.current = true
	_snap_camera()

	hud.show_toast("🌲 %s: %s" % [level["name"], level.get("special_mechanic", "Hold [W] Run, [A/D] Glide!")])

func _snap_camera() -> void:
	var fwd := Vector2(sin(camera_yaw), cos(camera_yaw))
	camera.position = Vector3(pl_pos.x - fwd.x * 11.4, 6.6, pl_pos.y - fwd.y * 11.4)
	camera.look_at(Vector3(pl_pos.x + fwd.x * 10.5, 2.4, pl_pos.y + fwd.y * 10.5), Vector3.UP)

func _is_opaque_wall(cell: Vector2i) -> bool:
	if cell.y < 0 or cell.y >= parsed["rows"] or cell.x < 0 or cell.x >= parsed["cols"]:
		return true
	return (parsed["grid"][cell.y] as String).substr(cell.x, 1) == "#"

func _is_walkable(cell: Vector2i) -> bool:
	if _is_opaque_wall(cell):
		return false
	return (parsed["grid"][cell.y] as String).substr(cell.x, 1) != "~"

func _step_cell(cell: Vector2i, d_idx: int) -> Vector2i:
	var nxt: Vector2i = cell + DIRS[d_idx]["cell"]
	return nxt if _is_walkable(nxt) else cell

func _first_open_dir(cell: Vector2i) -> int:
	for d in [1, 2, 3, 0]:
		if _is_walkable(cell + DIRS[d]["cell"]):
			return d
	return 1

func _lerp_angle_safe(a: float, b: float, t: float) -> float:
	var diff := fposmod(b - a + PI, TAU) - PI
	return a + diff * minf(1.0, t)

func _has_los(a: Vector2, b: Vector2) -> bool:
	var dist := a.distance_to(b)
	var steps := maxi(2, int(ceil(dist / (GameState.TILE_SIZE * 0.25))))
	for i in range(1, steps):
		var p := a.lerp(b, float(i) / float(steps))
		var cell := Vector2i(roundi(p.x / GameState.TILE_SIZE), roundi(p.y / GameState.TILE_SIZE))
		if _is_opaque_wall(cell):
			return false
	return true

func _compute_escape_path(start_cell: Vector2i) -> Dictionary:
	var car_map: Dictionary = {}
	for ca in world["cars"]:
		car_map[ca["cell"]] = ca
	var q: Array[Vector2i] = [start_cell]
	var parent_map: Dictionary = {start_cell: Vector2i(-1, -1)}
	var found := Vector2i(-1, -1)
	var chosen_car: Dictionary = world["cars"][0] if world["cars"].size() > 0 else {}

	while q.size() > 0:
		var cur: Vector2i = q.pop_front()
		if car_map.has(cur):
			found = cur; chosen_car = car_map[cur]; break
		for d in DIRS:
			var nxt: Vector2i = cur + d["cell"]
			if _is_walkable(nxt) and not parent_map.has(nxt):
				parent_map[nxt] = cur; q.append(nxt)

	var path: Array[Vector2i] = []
	if found.x >= 0:
		var cur := found
		while cur.x >= 0:
			path.append(cur); cur = parent_map[cur]
		path.reverse()
	else:
		path.append(start_cell)
	return {"path": path, "car": chosen_car}

func _cancel_forage(reason_jump: bool) -> void:
	if forage_action.is_empty():
		return
	if forage_action["type"] == "apple":
		var item: Dictionary = forage_action["item"]
		if item["canopy"] != null:
			(item["canopy"] as Node3D).rotation.z = 0.0
		var st: Vector2 = forage_action["start_pos"]
		pl_pos = pl_pos.lerp(st, 0.7)
		if pl_y > 0.25:
			is_jumping = true
			pl_vy = 9.0 if reason_jump else -4.0
	forage_action = {}
	forage_cancel_cd = 0.85

func _unhandled_input(event: InputEvent) -> void:
	if event.is_action_pressed("pause_game") and not finished:
		paused = not paused; hud.show_pause(paused); return
	if event.is_action_pressed("map_resize") and not finished:
		AudioSFX.play_click(); hud.cycle_map_size(); return
	if paused or finished:
		return

	if not forage_action.is_empty() and (event.is_action_pressed("jump") or event.is_action_pressed("sprint")):
		_cancel_forage(event.is_action_pressed("jump"))
		if event.is_action_pressed("jump") and not is_jumping:
			is_jumping = true; is_sliding = false; pl_vy = 18.8; AudioSFX.play_jump()
		return

	if event.is_action_pressed("hide_tree"):
		if not forage_action.is_empty(): _cancel_forage(false)
		_toggle_hide(); return
	if is_hiding and (event.is_action_pressed("move_forward") or event.is_action_pressed("jump") or event.is_action_pressed("turn_left") or event.is_action_pressed("turn_right") or event.is_action_pressed("turn_around")):
		_exit_hide()

	if event.is_action_pressed("jump"):
		if not is_jumping:
			is_jumping = true; is_sliding = false; pl_vy = 18.8; AudioSFX.play_jump()
	elif event.is_action_pressed("slide") and forage_action.is_empty():
		if is_jumping: pl_vy = -26.0
		is_sliding = true; slide_timer = 0.72; AudioSFX.play_slide()
	elif event.is_action_pressed("turn_left") and forage_action.is_empty():
		_trigger_turn(-1)
	elif event.is_action_pressed("turn_right") and forage_action.is_empty():
		_trigger_turn(1)
	elif event.is_action_pressed("turn_around") and forage_action.is_empty():
		_trigger_turn_around()

func _trigger_turn(delta: int) -> void:
	var cand := posmod(dir_idx + delta, 4)
	var step: Vector2i = DIRS[cand]["cell"]
	if prog < 0.34 and _is_walkable(cur_cell + step):
		dir_idx = cand; next_cell = cur_cell + step; prog = minf(0.15, prog)
		queued_turn = 0; queued_turn_timer = 0.0; AudioSFX.play_turn(); return
	if prog > 0.66 and _is_walkable(next_cell + step):
		cur_cell = next_cell; dir_idx = cand; next_cell = cur_cell + step; prog = 0.05
		queued_turn = 0; queued_turn_timer = 0.0; AudioSFX.play_turn(); return
	queued_turn = delta; queued_turn_timer = 4.0; AudioSFX.play_click()

func _trigger_turn_around() -> void:
	if is_downhill_sliding:
		hud.show_toast("🏂 Sliding downhill fast — can't turn back yet!")
		return
	var tmp := cur_cell; cur_cell = next_cell; next_cell = tmp
	prog = maxf(0.02, 1.0 - prog)
	dir_idx = (dir_idx + 2) % 4
	lateral_pos = -lateral_pos
	lateral_vel = -lateral_vel
	queued_turn = 0
	AudioSFX.play_turn_around()

func _toggle_hide() -> void:
	if is_hiding:
		_exit_hide(); return
	if not near_hide.is_empty():
		is_hiding = true; active_hide = near_hide; is_sliding = false
		AudioSFX.play_hide(true)
		hud.show_toast("🌲 Hidden behind tree! Stamina recharges fast!")
	else:
		hud.show_toast("Step next to a glowing green Hiding Tree to hide!")

func _exit_hide() -> void:
	if not is_hiding: return
	is_hiding = false; active_hide = {}; AudioSFX.play_hide(false)

func _process(dt: float) -> void:
	dt = minf(0.05, dt)
	if not paused and not finished:
		elapsed += dt
		if combo_timer > 0.0:
			combo_timer -= dt
			if combo_timer <= 0.0: combo = 0
		_update_player(dt)
		footprints.tick(dt)
		_update_collectibles_and_rescues(dt)
		_update_obstacles(dt)
		_update_pedestrians(dt)
		_update_hunters(dt)
		_update_props(dt)
		_update_camera(dt)
		_push_hud_and_minimap(dt)

func _update_player(dt: float) -> void:
	var tile := GameState.TILE_SIZE
	if winded_timer > 0.0: winded_timer = maxf(0.0, winded_timer - dt)
	if honey_boost_timer > 0.0: honey_boost_timer = maxf(0.0, honey_boost_timer - dt)
	if stumble_timer > 0.0: stumble_timer = maxf(0.0, stumble_timer - dt)
	if mud_slow_timer > 0.0: mud_slow_timer = maxf(0.0, mud_slow_timer - dt)
	if swipe_timer > 0.0: swipe_timer = maxf(0.0, swipe_timer - dt)
	if forage_cancel_cd > 0.0: forage_cancel_cd = maxf(0.0, forage_cancel_cd - dt)
	if queued_turn_timer > 0.0:
		queued_turn_timer -= dt
		if queued_turn_timer <= 0.0: queued_turn = 0

	near_hide = {}
	var best_d := tile * 0.62
	for spot in world["hiding_spots"]:
		var d := pl_pos.distance_to(spot["trail_pos"])
		if d < best_d: best_d = d; near_hide = spot

	if not forage_action.is_empty():
		forage_action["timer"] = float(forage_action["timer"]) + dt
		cur_speed = 0.0; is_moving = false; is_uphill = false; is_downhill_sliding = false
		var item: Dictionary = forage_action["item"]
		var ipos: Vector2 = item["pos"]
		visual_yaw = _lerp_angle_safe(visual_yaw, atan2(ipos.x - pl_pos.x, ipos.y - pl_pos.y), 14.0 * dt)
		var prog_f := clampf(float(forage_action["timer"]) / float(forage_action["duration"]), 0.0, 1.0)
		if forage_action["type"] == "blueberry":
			if float(forage_action["timer"]) >= float(forage_action["next_fx"]):
				forage_action["next_fx"] = float(forage_action["next_fx"]) + 0.25
				var step_i := int(forage_action["step"])
				forage_action["step"] = step_i + 1
				AudioSFX.play_blueberry_pluck(step_i)
			if prog_f >= 1.0:
				_complete_forage()
		else:
			var start_p: Vector2 = forage_action["start_pos"]
			var d_v := ipos - start_p
			var hug := ipos - d_v.normalized() * 1.45 if d_v.length() > 0.01 else start_p
			if prog_f <= 0.6:
				pl_pos = start_p.lerp(hug, minf(1.0, (prog_f / 0.6) * 2.2))
				pl_y = (prog_f / 0.6) * 5.2
				if float(forage_action["timer"]) >= float(forage_action["next_fx"]):
					forage_action["next_fx"] = float(forage_action["next_fx"]) + 0.22
					AudioSFX.play_apple_climb_step()
			elif prog_f <= 0.85:
				pl_pos = hug; pl_y = 5.2
				if item["canopy"] != null:
					(item["canopy"] as Node3D).rotation.z = sin(float(forage_action["timer"]) * 34.0) * 0.14
			else:
				if item["canopy"] != null:
					(item["canopy"] as Node3D).rotation.z = 0.0
				var down := (prog_f - 0.85) / 0.15
				pl_pos = hug.lerp(start_p, down)
				pl_y = (1.0 - down) * 5.2
			if prog_f >= 1.0:
				pl_pos = start_p; pl_y = 0.0
				_complete_forage()

		henry.position = Vector3(pl_pos.x, pl_y, pl_pos.y)
		henry.rotation.y = visual_yaw
		var ft := String(forage_action.get("type", ""))
		var fp := clampf(float(forage_action.get("timer", 0.0)) / float(forage_action.get("duration", 1.0)), 0.0, 1.0)
		henry.update_animation(dt, false, false, false, false, false, 0.0, run_cycle, 0.0, ft, fp, false, false, swipe_timer)
		return

	# Rainier Slope Check
	var cur_grid_cell := Vector2i(roundi(pl_pos.x / tile), roundi(pl_pos.y / tile))
	is_uphill = false; is_downhill_sliding = false
	if slope_map.has(cur_grid_cell) and not is_hiding:
		var sl: Dictionary = slope_map[cur_grid_cell]
		var up_d := int(sl["uphill_dir"])
		if dir_idx == up_d: is_uphill = true
		elif dir_idx == (up_d + 2) % 4: is_downhill_sliding = true

	if is_downhill_sliding and not was_downhill_sliding:
		AudioSFX.play_snow_slide_whoosh()
		hud.show_toast("🏂 Unstoppable Downhill Snow Slide! Glide [A/D] & Jump [Space]!")
	was_downhill_sliding = is_downhill_sliding

	var wants_fwd := (Input.is_action_pressed("move_forward") or is_downhill_sliding) and not is_hiding
	var wants_sprint := Input.is_action_pressed("sprint") and wants_fwd and not is_downhill_sliding
	var is_sprinting := wants_sprint and winded_timer <= 0.0 and stamina > 1.0
	is_moving = wants_fwd

	var lat_input := (1.0 if Input.is_action_pressed("lane_right") else 0.0) - (1.0 if Input.is_action_pressed("lane_left") else 0.0)

	if is_hiding:
		cur_speed = 0.0; lateral_vel = 0.0; lateral_tilt = lerpf(lateral_tilt, 0.0, 12.0 * dt)
		stamina = minf(100.0, stamina + 28.0 * dt)
		run_cycle += dt * 3.0
		if not active_hide.is_empty():
			var hp: Vector2 = active_hide["pos"]; var tp: Vector2 = active_hide["trail_pos"]
			pl_pos = pl_pos.lerp(hp + (hp - tp) * 0.22, 10.0 * dt)
		pl_y = lerpf(pl_y, 0.0, 12.0 * dt)
	else:
		lateral_vel = lerpf(lateral_vel, lat_input * 20.5, (18.0 if lat_input != 0.0 else 22.0) * dt)
		lateral_pos = clampf(lateral_pos + lateral_vel * dt, -GameState.MAX_LATERAL, GameState.MAX_LATERAL)
		lateral_tilt = lerpf(lateral_tilt, -(lateral_vel / 20.5) * 0.16, 14.0 * dt)

		if is_sprinting:
			stamina = maxf(0.0, stamina - (28.0 if is_uphill else 22.0) * dt)
			if stamina <= 0.5:
				winded_timer = 1.7
				hud.show_toast("😮‍💨 Winded! Grab Berries, Blueberries or Apple Trees!")
		else:
			stamina = minf(100.0, stamina + (5.5 if wants_fwd else 15.0) * dt)

		var target_spd := 0.0
		if wants_fwd:
			if is_downhill_sliding:
				target_spd = maxf(float(level["sprint_speed"]) * 1.08, float(level["base_speed"]) * 1.62)
			else:
				target_spd = float(level["sprint_speed"] if is_sprinting else level["base_speed"])
				if is_uphill: target_spd *= 0.54
			if honey_boost_timer > 0.0: target_spd *= 1.18
			if stumble_timer > 0.0: target_spd *= 0.42
			if mud_slow_timer > 0.0: target_spd *= 0.52

		cur_speed = lerpf(cur_speed, target_spd, (11.0 if wants_fwd else 14.0) * dt)
		if cur_speed < 0.25 and not wants_fwd: cur_speed = 0.0

		var dist_step := cur_speed * dt
		prog += dist_step / tile

		if cur_speed > 2.0 and not is_jumping and not is_sliding and not is_downhill_sliding:
			step_dist += dist_step
			var stride_len := 7.6 if is_sprinting else 6.4
			if step_dist >= stride_len:
				step_dist -= stride_len; foot_side = -foot_side
				var fwd: Vector2 = DIRS[dir_idx]["fwd"]; var right := Vector2(-fwd.y, fwd.x)
				var fp_pos := pl_pos + right * (foot_side * 0.95)
				footprints.spawn_footprint(Vector3(fp_pos.x, 0.0, fp_pos.y), visual_yaw, foot_side)
				AudioSFX.play_footstep(is_sprinting)

		if prog >= 1.0:
			cur_cell = next_cell; prog -= 1.0
			var chosen := dir_idx; var turned := false
			if queued_turn != 0:
				var cand := posmod(dir_idx + queued_turn, 4)
				if _is_walkable(cur_cell + DIRS[cand]["cell"]):
					chosen = cand; queued_turn = 0; queued_turn_timer = 0.0; turned = true
			if not turned and not _is_walkable(cur_cell + DIRS[dir_idx]["cell"]):
				var l_dir := posmod(dir_idx + 3, 4); var r_dir := posmod(dir_idx + 1, 4)
				var can_l := _is_walkable(cur_cell + DIRS[l_dir]["cell"])
				var can_r := _is_walkable(cur_cell + DIRS[r_dir]["cell"])
				if can_l and not can_r: chosen = l_dir; turned = true
				elif can_r and not can_l: chosen = r_dir; turned = true
				elif can_l and can_r: chosen = r_dir if lateral_pos > 0.0 else l_dir; turned = true
				else:
					chosen = (dir_idx + 2) % 4; lateral_pos = -lateral_pos; lateral_vel = -lateral_vel; turned = true
			if turned:
				dir_idx = chosen; AudioSFX.play_turn()
			next_cell = _step_cell(cur_cell, dir_idx)

		var fwd: Vector2 = DIRS[dir_idx]["fwd"]
		var right := Vector2(-fwd.y, fwd.x)
		var center := Vector2(lerpf(float(cur_cell.x), float(next_cell.x), prog), lerpf(float(cur_cell.y), float(next_cell.y), prog)) * tile
		pl_pos = center + right * lateral_pos

		if is_jumping:
			pl_y += pl_vy * dt; pl_vy -= 42.0 * dt
			if pl_y <= 0.0:
				pl_y = 0.0; pl_vy = 0.0; is_jumping = false; AudioSFX.play_footstep(true)
		if is_sliding:
			slide_timer -= dt
			if slide_timer <= 0.0: is_sliding = false

		run_cycle += dt * (cur_speed * 0.44 if cur_speed > 1.0 else 2.2)

	visual_yaw = _lerp_angle_safe(visual_yaw, DIRS[dir_idx]["yaw"], 14.0 * dt)
	henry.position = Vector3(pl_pos.x, pl_y, pl_pos.y)
	henry.rotation.y = visual_yaw
	henry.update_animation(dt, cur_speed > 1.2 or absf(lateral_vel) > 2.5, is_sprinting, is_jumping, is_sliding, is_hiding, stumble_timer, run_cycle, lateral_tilt, "", 0.0, is_downhill_sliding, is_uphill, swipe_timer)

func _complete_forage() -> void:
	var item: Dictionary = forage_action["item"]
	var ftype := String(forage_action["type"])
	item["collected"] = true
	if item["fruit"] != null: (item["fruit"] as Node3D).visible = false
	if item["ring"] != null: (item["ring"] as Node3D).visible = false
	if ftype == "blueberry":
		stamina = minf(100.0, stamina + 16.0); score += 75
		AudioSFX.play_blueberry_pluck(3)
		hud.show_toast("🫐 Picked Evergreen Blueberries! +16 Stamina!")
	else:
		stamina = minf(100.0, stamina + 45.0); honey_boost_timer = 3.2; winded_timer = 0.0; score += 150
		AudioSFX.play_apple_crunch()
		hud.show_toast("🍎 Climbed & picked Washington Apples! +45 Stamina & Speed Boost!")
	berries_collected += 1; combo += 1; combo_timer = 2.5
	forage_action = {}
	_check_win()

func _update_collectibles_and_rescues(dt: float) -> void:
	for item in world["collectibles"]:
		if item["collected"]: continue
		var node: Node3D = item["node"]
		var ft: String = item["food_type"]
		if ft == "raspberry":
			node.rotation.y += 1.8 * dt
			node.position.y = float(item["base_y"]) + sin(elapsed * 3.4 + float(item["phase"])) * 0.24
			if pl_pos.distance_to(item["pos"]) < 3.6 and pl_y < 3.9:
				item["collected"] = true; node.visible = false
				berries_collected += 1; combo += 1; combo_timer = 2.5
				stamina = minf(100.0, stamina + 4.0); score += 25; swipe_timer = 0.36
				AudioSFX.play_raspberry_swipe(combo)
				_check_win()
		elif ft in ["blueberry", "apple"]:
			var rad := 4.9 if ft == "apple" else 4.4
			if forage_action.is_empty() and not is_hiding and not is_downhill_sliding and forage_cancel_cd <= 0.0 and pl_y < 2.2 and pl_pos.distance_to(item["pos"]) < rad:
				forage_action = {"type": ft, "item": item, "timer": 0.0, "duration": 1.6 if ft == "apple" else 0.85, "next_fx": 0.14, "step": 0, "start_pos": pl_pos}
				is_sliding = false

	for b in world["babies"]:
		if b["state"] == "waiting":
			var bn: Node3D = b["node"]
			bn.position.y = 0.18 + absf(sin(elapsed * 4.5 + float(b["id"].hash()))) * 0.55
			if pl_pos.distance_to(b["pos"]) < 4.4:
				b["state"] = "carried"; (b["beacon"] as Node3D).visible = false
				bn.get_parent().remove_child(bn)
				henry.carry_anchor.add_child(bn)
				bn.position = Vector3(float(carried_babies.size()) * 0.6, 0.0, 0.0)
				bn.scale = Vector3(0.68, 0.68, 0.68)
				carried_babies.append(b)
				AudioSFX.play_baby_pickup()
				hud.show_toast("%s Rescued %s (%s)!" % [b["species"]["emoji"], b["species"]["name"], b["species"]["status"]])

	var nests: Dictionary = world["nests"]
	for sp_id in nests.keys():
		var n: Dictionary = nests[sp_id]
		(n["parent_mesh"] as Node3D).position.y = 0.12 + absf(sin(elapsed * 3.2)) * 0.25
		if not n["reunited"]:
			for idx in range(carried_babies.size()):
				if carried_babies[idx]["id"] == sp_id and pl_pos.distance_to(n["pos"]) < 5.6:
					var b: Dictionary = carried_babies.pop_at(idx)
					b["state"] = "reunited"; n["reunited"] = true
					(n["pillar"] as Node3D).visible = false
					var bn: Node3D = b["node"]
					bn.get_parent().remove_child(bn); (n["node"] as Node3D).add_child(bn)
					bn.scale = Vector3(0.85, 0.85, 0.85); bn.position = Vector3(1.2, 0.15, 0.45)
					babies_reunited += 1; score += 300; stamina = 100.0; winded_timer = 0.0
					AudioSFX.play_baby_reunion()
					hud.show_toast("💚 %s reunited! Full Stamina restored!" % b["species"]["name"])
					_check_win(); break

func _update_obstacles(dt: float) -> void:
	if is_hiding or not forage_action.is_empty() or cur_speed < 1.0: return
	var tile := GameState.TILE_SIZE
	for o in world["obstacles"]:
		if float(o["cooldown"]) > 0.0:
			o["cooldown"] = float(o["cooldown"]) - dt; continue
		var diff: Vector2 = (pl_pos - (o["pos"] as Vector2)).abs()
		var hit := false; var t: String = o["type"]
		if t == "L":
			var ac := (diff.x < 1.8 and diff.y < tile * 0.44) if o["is_horiz"] else (diff.y < 1.8 and diff.x < tile * 0.44)
			if ac and pl_y < 1.1: hit = true
		elif t == "V":
			var ac := (diff.x < 1.8 and diff.y < tile * 0.44) if o["is_horiz"] else (diff.y < 1.8 and diff.x < tile * 0.44)
			if ac and not is_sliding: hit = true
		elif t == "B":
			if diff.length() < 2.6 and pl_y < 2.0: hit = true
		elif t == "M" and diff.length() < 3.0 and pl_y < 0.6:
			o["cooldown"] = 1.6; mud_slow_timer = 1.45; stamina = maxf(0.0, stamina - 10.0)
			AudioSFX.play_stumble(); hud.show_toast("💦 Skunk-Cabbage Mud! Jump [Space] or glide!")
		if hit:
			o["cooldown"] = 1.4; stumble_timer = 0.68; stamina = maxf(0.0, stamina - 16.0)
			AudioSFX.play_stumble(); hud.show_toast("💥 Oof! Watch your step!")

func _update_pedestrians(dt: float) -> void:
	var peds: Array = world.get("pedestrians", [])
	var tile := GameState.TILE_SIZE
	for ped in peds:
		if float(ped["cooldown"]) > 0.0: ped["cooldown"] = float(ped["cooldown"]) - dt
		ped["prog"] = float(ped["prog"]) + (float(ped["speed"]) / tile) * dt
		if float(ped["prog"]) >= 1.0:
			ped["cur_cell"] = ped["next_cell"]; ped["prog"] = 0.0
			var rev := (int(ped["dir_idx"]) + 2) % 4
			var chs: Array[int] = []
			for d in range(4):
				if d != rev and _is_walkable((ped["cur_cell"] as Vector2i) + DIRS[d]["cell"]): chs.append(d)
			if chs.is_empty(): ped["dir_idx"] = rev
			elif not (int(ped["dir_idx"]) in chs) or randf() < 0.4: ped["dir_idx"] = chs[randi() % chs.size()]
			ped["next_cell"] = _step_cell(ped["cur_cell"], int(ped["dir_idx"]))
		var fwd: Vector2 = DIRS[int(ped["dir_idx"])]["fwd"]
		var rt := Vector2(-fwd.y, fwd.x)
		var cc: Vector2i = ped["cur_cell"]; var nc: Vector2i = ped["next_cell"]
		var pos := Vector2(lerpf(float(cc.x), float(nc.x), float(ped["prog"])), lerpf(float(cc.y), float(nc.y), float(ped["prog"]))) * tile + rt * float(ped["lat"])
		ped["pos"] = pos
		ped["yaw"] = _lerp_angle_safe(float(ped["yaw"]), DIRS[int(ped["dir_idx"])]["yaw"], 9.0 * dt)
		ped["cycle"] = float(ped["cycle"]) + dt * 9.5
		var pn: Node3D = ped["node"]
		pn.position = Vector3(pos.x, absf(sin(float(ped["cycle"]))) * 0.14, pos.y)
		pn.rotation.y = float(ped["yaw"])
		(ped["leg_l"] as Node3D).rotation.x = sin(float(ped["cycle"])) * 0.7
		(ped["leg_r"] as Node3D).rotation.x = -sin(float(ped["cycle"])) * 0.7
		if not is_hiding and not is_jumping and float(ped["cooldown"]) <= 0.0 and pl_pos.distance_to(pos) < 2.6:
			ped["cooldown"] = 3.5; stumble_timer = maxf(stumble_timer, 0.25)
			AudioSFX.play_crowd_gasp()
			hud.show_toast("☕ Pedestrian gasped & drew nearby Hunters!")
			var ap := footprints.spawn_footprint(Vector3(pl_pos.x, 0.0, pl_pos.y), visual_yaw, 1.0)
			for hu in hunters:
				if hu.state == HunterAgent.State.PATROL and hu.world_pos.distance_to(pl_pos) < 82.0:
					hu.state = HunterAgent.State.TRACKING; hu.track_id = ap; hu.track_lost_timer = 0.0

func _update_hunters(dt: float) -> void:
	var tile := GameState.TILE_SIZE
	var any_flee := false
	for hu in hunters:
		if hu.state == HunterAgent.State.STUNNED:
			hu.stun_timer -= dt
			if hu.stun_timer <= 0.0: hu.state = HunterAgent.State.PATROL
			hu.sync_visuals(dt, elapsed); continue

		if hu.state == HunterAgent.State.FLEEING:
			any_flee = true; hu.run_cycle += dt * 18.0
			var f_spd := float(level["hunter_flee_speed"])
			if hu.escape_idx < hu.escape_path.size():
				var tc := hu.escape_path[hu.escape_idx]
				var target := Vector2(float(tc.x) * tile, float(tc.y) * tile)
				var delta_v := target - hu.world_pos; var dist := delta_v.length()
				if dist < f_spd * dt + 0.5: hu.world_pos = target; hu.cur_cell = tc; hu.escape_idx += 1
				else: hu.world_pos += (delta_v / dist) * f_spd * dt; hu.yaw = _lerp_angle_safe(hu.yaw, atan2(delta_v.x, delta_v.y), 14.0 * dt)
			if not is_hiding and pl_pos.distance_to(hu.world_pos) < 5.6:
				hu.state = HunterAgent.State.STUNNED; hu.stun_timer = 6.5; hu.focus_progress = 0.0
				hu.escape_path.clear(); hu.track_id = -1; hu.next_cell = hu.cur_cell; hu.prog = 1.0
				cameras_stolen += 1; score += 500; stamina = minf(100.0, stamina + 35.0)
				AudioSFX.play_camera_steal(); hud.show_toast("🎉 YOINK! CAMERA STOLEN! +500 PTS!")
				hu.sync_visuals(dt, elapsed); continue
			if not hu.target_car.is_empty() and hu.world_pos.distance_to(hu.target_car["pos"]) < 5.4:
				_trigger_game_over(); return
			hu.sync_visuals(dt, elapsed); continue

		var sees := false
		if not is_hiding:
			var to_h := pl_pos - hu.world_pos; var d := to_h.length()
			if d < hu.vision_range:
				var ang := absf(fposmod(atan2(to_h.x, to_h.y) - hu.yaw + PI, TAU) - PI)
				if (ang <= hu.vision_angle or d < 5.8) and _has_los(hu.world_pos, pl_pos): sees = true

		if sees:
			hu.state = HunterAgent.State.FOCUSING; hu.track_id = -1
			var to_h := pl_pos - hu.world_pos
			hu.yaw = _lerp_angle_safe(hu.yaw, atan2(to_h.x, to_h.y), 9.0 * dt)
			hu.focus_progress = minf(1.0, hu.focus_progress + float(level["hunter_focus_rate"]) * dt)
			hu.focus_beep_cd -= dt
			if hu.focus_beep_cd <= 0.0: AudioSFX.play_focus_beep(hu.focus_progress); hu.focus_beep_cd = maxf(0.11, 0.34 - hu.focus_progress * 0.22)
			if hu.focus_progress >= 1.0:
				hu.state = HunterAgent.State.FLEEING; hu.focus_progress = 0.0
				var esc := _compute_escape_path(Vector2i(roundi(hu.world_pos.x / tile), roundi(hu.world_pos.y / tile)))
				hu.escape_path = esc["path"]; hu.escape_idx = mini(1, hu.escape_path.size() - 1)
				hu.escape_total = maxi(1, hu.escape_path.size() - 1); hu.target_car = esc["car"]
				photos_taken += 1; AudioSFX.play_camera_snap(); hud.trigger_photo_flash()
				hud.show_toast("📸 SNAP! Hold [W]+[SHIFT] & tackle them!")
		else:
			hu.focus_progress = maxf(0.0, hu.focus_progress - 1.1 * dt)
			if hu.state != HunterAgent.State.TRACKING:
				var best_fp: Dictionary = {}; var best_d := 11.5
				for fp in footprints.footprints:
					if float(fp["age"]) > 17.0: continue
					var d := hu.world_pos.distance_to(fp["pos"])
					if d < best_d and _has_los(hu.world_pos, fp["pos"]): best_d = d; best_fp = fp
				if not best_fp.is_empty():
					hu.state = HunterAgent.State.TRACKING; hu.track_id = int(best_fp["id"]); hu.track_lost_timer = 0.0
					AudioSFX.play_track_alert()

			if hu.state == HunterAgent.State.TRACKING:
				var target_fp: Dictionary = {}
				for fp in footprints.footprints:
					if int(fp["id"]) > hu.track_id and hu.world_pos.distance_to(fp["pos"]) < tile * 1.5 and _has_los(hu.world_pos, fp["pos"]):
						target_fp = fp; break
				if target_fp.is_empty():
					for fp in footprints.footprints:
						if int(fp["id"]) == hu.track_id: target_fp = fp; break
				if not target_fp.is_empty():
					var delta_v: Vector2 = target_fp["pos"] - hu.world_pos; var d := delta_v.length()
					if d < 2.4:
						hu.track_id = int(target_fp["id"])
						var has_newer := false
						for fp in footprints.footprints:
							if int(fp["id"]) > hu.track_id and hu.world_pos.distance_to(fp["pos"]) < tile * 1.35 and _has_los(hu.world_pos, fp["pos"]):
								has_newer = true; break
						if not has_newer:
							hu.track_lost_timer += dt
							if hu.track_lost_timer > 1.2:
								hu.state = HunterAgent.State.PATROL; hu.track_id = -1
								hu.cur_cell = Vector2i(roundi(hu.world_pos.x / tile), roundi(hu.world_pos.y / tile)); hu.next_cell = hu.cur_cell; hu.prog = 1.0
					else:
						hu.track_lost_timer = 0.0
						var nx := hu.world_pos + (delta_v / d) * float(level["hunter_track_speed"]) * dt
						if _is_walkable(Vector2i(roundi(nx.x / tile), roundi(nx.y / tile))): hu.world_pos = nx
						else: hu.state = HunterAgent.State.PATROL; hu.track_id = -1
						hu.yaw = _lerp_angle_safe(hu.yaw, atan2(delta_v.x, delta_v.y), 11.0 * dt); hu.run_cycle += dt * 12.5
				else:
					hu.state = HunterAgent.State.PATROL; hu.track_id = -1
					hu.cur_cell = Vector2i(roundi(hu.world_pos.x / tile), roundi(hu.world_pos.y / tile)); hu.next_cell = hu.cur_cell; hu.prog = 1.0
			else:
				hu.state = HunterAgent.State.PATROL
				hu.prog += (float(level["hunter_patrol_speed"]) / tile) * dt
				if hu.prog >= 1.0:
					hu.cur_cell = hu.next_cell; hu.prog = 0.0
					var rev := (hu.dir_idx + 2) % 4; var choices: Array[int] = []
					for d in range(4):
						if d != rev and _is_walkable(hu.cur_cell + DIRS[d]["cell"]): choices.append(d)
					if choices.is_empty(): hu.dir_idx = rev
					elif not (hu.dir_idx in choices and randf() < 0.55): hu.dir_idx = choices[randi() % choices.size()]
					hu.next_cell = _step_cell(hu.cur_cell, hu.dir_idx)
				hu.world_pos = Vector2(lerpf(float(hu.cur_cell.x), float(hu.next_cell.x), hu.prog), lerpf(float(hu.cur_cell.y), float(hu.next_cell.y), hu.prog)) * tile
				hu.yaw = _lerp_angle_safe(hu.yaw, DIRS[hu.dir_idx]["yaw"], 8.0 * dt); hu.run_cycle += dt * 9.5
		hu.sync_visuals(dt, elapsed)

	for ca in world["cars"]: (ca["beacon"] as Node3D).visible = any_flee
	if any_flee:
		chase_pulse_timer -= dt
		if chase_pulse_timer <= 0.0: AudioSFX.play_chase_pulse(); chase_pulse_timer = 0.42

func _update_props(dt: float) -> void:
	for ca in world["cars"]: (ca["radar"] as Node3D).rotation.y += dt * 2.2
	for spot in world["hiding_spots"]:
		if spot["ring"]:
			var is_near: bool = (not near_hide.is_empty() and near_hide["trail_pos"] == spot["trail_pos"])
			var sc := (1.15 + sin(elapsed * 9.0) * 0.1) if is_near else (0.95 + sin(elapsed * 3.0) * 0.05)
			(spot["ring"] as Node3D).scale = Vector3(sc, 1.0, sc)
	for ap in world.get("anim_props", []):
		var typ: String = ap["type"]
		if typ == "monorail" or typ == "ferry":
			ap["angle"] = float(ap["angle"]) + float(ap["speed"]) * dt
			var a := float(ap["angle"]); var rad := float(ap["radius"])
			var n: Node3D = ap["node"]
			n.position.x = cos(a) * rad; n.position.z = sin(a) * rad; n.rotation.y = -a
		elif typ == "spin_beacon":
			(ap["node"] as Node3D).rotation.y += float(ap["speed"]) * dt
		elif typ == "orca":
			ap["angle"] = float(ap["angle"]) + float(ap["speed"]) * dt
			var a := float(ap["angle"]); var rad := float(ap["radius"]); var ph := float(ap["phase"])
			var n: Node3D = ap["node"]
			n.position = Vector3(cos(a) * rad, -2.0 + sin(elapsed * 1.45 + ph) * 5.6, sin(a) * rad)
			n.rotation.y = -a if float(ap["speed"]) > 0.0 else -a + PI
		elif typ == "steam":
			var p := fmod(elapsed * float(ap["speed"]) + float(ap["phase"]), 1.0)
			var n: Node3D = ap["node"]
			n.position.y = float(ap["base_y"]) + p * 26.0
			n.position.x = float(ap["base_x"]) + sin(elapsed * 1.2 + float(ap["phase"]) * 5.0) * 6.0 + p * 12.0
			var scl := 7.0 + p * 11.0
			n.scale = Vector3(scl, scl, scl)

func _update_camera(dt: float) -> void:
	var is_sprinting := Input.is_action_pressed("sprint") and is_moving and not is_hiding and winded_timer <= 0.0 and stamina > 1.0
	camera_yaw = _lerp_angle_safe(camera_yaw, DIRS[dir_idx]["yaw"], 8.0 * dt)
	var fwd := Vector2(sin(camera_yaw), cos(camera_yaw))
	var stride_bob := absf(sin(run_cycle)) * 0.36 if (cur_speed > 2.0 and not is_jumping and not is_sliding and not is_downhill_sliding) else 0.0
	var cam_dist := 14.0 if (not forage_action.is_empty() and forage_action["type"] == "apple") else (9.8 if is_hiding else (13.0 if is_sprinting or is_downhill_sliding else 11.4))
	var cam_h := (5.6 if is_hiding else 6.6) + pl_y * 0.45 + stride_bob
	var desired := Vector3(pl_pos.x - fwd.x * cam_dist, cam_h, pl_pos.y - fwd.y * cam_dist)
	camera.position = camera.position.lerp(desired, 10.0 * dt)
	camera.look_at(Vector3(pl_pos.x + fwd.x * 10.5, 2.4 + pl_y * 0.42, pl_pos.y + fwd.y * 10.5), Vector3.UP)
	camera.fov = lerpf(camera.fov, 76.0 if is_downhill_sliding else (72.0 if is_sprinting else 64.0), 7.0 * dt)

func _check_win() -> void:
	if finished: return
	if berries_collected >= berries_total and babies_reunited >= babies_total:
		finished = true; AudioSFX.play_victory()
		var under := elapsed <= float(level["par_time"]); var clean := photos_taken == 0
		var stars := 1
		if under or clean: stars = 2
		if under and (clean or cameras_stolen > 0): stars = 3
		score += maxi(0, roundi((float(level["par_time"]) - elapsed) * 10.0))
		GameState.record_completion(int(level["id"]), stars, score)
		hud.show_victory(int(level["id"]), stars, score, elapsed, float(level["par_time"]), cameras_stolen, photos_taken)

func _trigger_game_over() -> void:
	if finished: return
	finished = true; AudioSFX.play_car_escape()
	hud.show_game_over(berries_collected, berries_total, babies_reunited, babies_total, score)

func _push_hud_and_minimap(dt: float) -> void:
	var max_f := 0.0; var flee_h: HunterAgent = null; var any_track := false
	for hu in hunters:
		if hu.focus_progress > max_f: max_f = hu.focus_progress
		if hu.state == HunterAgent.State.FLEEING: flee_h = hu
		if hu.state == HunterAgent.State.TRACKING: any_track = true

	var chase_prog := 0.0; var h_dist := 0
	if flee_h != null:
		var rem := maxi(0, flee_h.escape_path.size() - flee_h.escape_idx)
		chase_prog = 1.0 - float(rem) / float(maxi(1, flee_h.escape_total))
		h_dist = roundi(pl_pos.distance_to(flee_h.world_pos))

	var c_names: Array[String] = []
	for b in carried_babies: c_names.append("%s %s" % [b["species"]["emoji"], b["species"]["name"]])

	hud.update_hud({
		"level_id": int(level["id"]), "level_name": level["name"],
		"berries": berries_collected, "berries_total": berries_total,
		"babies": babies_reunited, "babies_total": babies_total,
		"score": score, "elapsed": elapsed, "stamina": stamina,
		"winded": winded_timer > 0.0, "honey_boost": honey_boost_timer > 0.0,
		"is_moving": is_moving, "is_hiding": is_hiding, "near_hide": not near_hide.is_empty(),
		"is_uphill": is_uphill, "is_downhill": is_downhill_sliding,
		"forage_type": String(forage_action.get("type", "")),
		"forage_prog": clampf(float(forage_action.get("timer", 0.0)) / float(forage_action.get("duration", 1.0)), 0.0, 1.0) if not forage_action.is_empty() else 0.0,
		"queued_turn": queued_turn, "carried_names": c_names, "max_focus": max_f,
		"is_tracking": any_track and flee_h == null, "is_chasing": flee_h != null,
		"chase_progress": chase_prog, "hunter_dist": h_dist,
	})

	hud.minimap.update_state({
		"parsed": parsed, "footprints": footprints.footprints,
		"hiding_spots": world["hiding_spots"], "collectibles": world["collectibles"],
		"cars": world["cars"], "nests": world["nests"], "babies": world["babies"],
		"hunters": hunters, "pedestrians": world.get("pedestrians", []),
		"player_pos": pl_pos, "player_yaw": visual_yaw, "is_hiding": is_hiding, "is_downhill": is_downhill_sliding,
	}, dt)
