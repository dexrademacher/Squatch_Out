class_name WorldBuilder
extends RefCounted
## Procedural Whimsical 3D Dr. Seuss Walled Maze Factory for Godot 4.
## Builds thick opaque impenetrable forest hedge/timber walls, soaring Truffula trees,
## glowing hiding trees, 3-lane trails, obstacles, Snazzle-Berries, Honey-Cones,
## adorable baby & parent animals, and turquoise wood-paneled Escape Jeeps!

static func toon_mat(col: Color, emissive: Color = Color.BLACK, emission_energy: float = 0.0) -> StandardMaterial3D:
	var m := StandardMaterial3D.new()
	m.albedo_color = col
	m.roughness = 0.82
	m.diffuse_mode = BaseMaterial3D.DIFFUSE_TOON
	m.specular_mode = BaseMaterial3D.SPECULAR_TOON
	if emission_energy > 0.0:
		m.emission_enabled = true
		m.emission = emissive
		m.emission_energy_multiplier = emission_energy
	return m

static func unshaded_alpha(col: Color) -> StandardMaterial3D:
	var m := StandardMaterial3D.new()
	m.albedo_color = col
	m.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	m.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	m.cull_mode = BaseMaterial3D.CULL_DISABLED
	return m

static func _add(parent: Node3D, mesh: Mesh, mat: Material, pos: Vector3 = Vector3.ZERO, rot: Vector3 = Vector3.ZERO, scl: Vector3 = Vector3.ONE) -> MeshInstance3D:
	var mi := MeshInstance3D.new()
	mi.mesh = mesh
	mi.material_override = mat
	mi.position = pos
	mi.rotation = rot
	mi.scale = scl
	parent.add_child(mi)
	return mi

static func create_animal_mesh(species: Dictionary, is_parent: bool = false) -> Node3D:
	var root := Node3D.new()
	var sc := 1.65 if is_parent else 1.0
	root.scale = Vector3(sc, sc, sc)

	var main_mat := toon_mat(species["color"])
	var acc_mat := toon_mat(species["accent"])
	var eye_w := unshaded_alpha(Color("#ffffff"))
	var pup_m := unshaded_alpha(Color("#1a120f"))

	var body := SphereMesh.new()
	body.radius = 0.68
	body.height = 1.36
	_add(root, body, main_mat, Vector3(0.0, 0.68, 0.0), Vector3.ZERO, Vector3(1.0, 0.95, 1.08))

	var belly := SphereMesh.new()
	belly.radius = 0.46
	belly.height = 0.92
	_add(root, belly, acc_mat, Vector3(0.0, 0.58, 0.30))

	var head := SphereMesh.new()
	head.radius = 0.52
	head.height = 1.04
	_add(root, head, main_mat, Vector3(0.0, 1.36, 0.16))

	var eye := SphereMesh.new()
	eye.radius = 0.14
	eye.height = 0.28
	var pup := SphereMesh.new()
	pup.radius = 0.075
	pup.height = 0.15
	_add(root, eye, eye_w, Vector3(-0.20, 1.44, 0.56))
	_add(root, eye, eye_w, Vector3(0.20, 1.44, 0.56))
	_add(root, pup, pup_m, Vector3(-0.20, 1.44, 0.67))
	_add(root, pup, pup_m, Vector3(0.20, 1.44, 0.67))

	var ear := CylinderMesh.new()
	ear.top_radius = 0.03
	ear.bottom_radius = 0.18
	ear.height = 0.48
	_add(root, ear, main_mat, Vector3(-0.32, 1.88, 0.10), Vector3(0.0, 0.0, 0.22))
	_add(root, ear, main_mat, Vector3(0.32, 1.88, 0.10), Vector3(0.0, 0.0, -0.22))
	return root

static func _create_seuss_tree(bark_mat: Material, stripe_mat: Material, canopy_col: Color, seed_val: int, is_hiding: bool = false) -> Dictionary:
	var root := Node3D.new()
	var bend_x := 0.55 if is_hiding else sin(float(seed_val) * 1.7) * 1.6
	var bend_z := 0.35 if is_hiding else cos(float(seed_val) * 1.3) * 1.6
	var seg_h := 3.6 if is_hiding else 3.2
	var rad := 1.15 if is_hiding else 0.72

	# 3 curved stacked trunk segments alternating primary/stripe bark for authentic Dr. Seuss bend!
	var cur := Vector3.ZERO
	for seg in range(3):
		var next_p := Vector3(
			bend_x * (0.45 if seg == 0 else (-0.25 if seg == 1 else 0.35)),
			(seg + 1) * seg_h,
			bend_z * (0.45 if seg == 0 else (-0.25 if seg == 1 else 0.35))
		)
		var cyl := CylinderMesh.new()
		cyl.top_radius = rad * (1.0 - seg * 0.12)
		cyl.bottom_radius = rad * (1.08 - seg * 0.10)
		cyl.height = seg_h + 0.35
		var mid := (cur + next_p) * 0.5
		var tilt := Vector3((next_p.z - cur.z) * 0.12, 0.0, -(next_p.x - cur.x) * 0.12)
		_add(root, cyl, stripe_mat if seg == 1 else bark_mat, mid, tilt)
		cur = next_p

	# Fluffy Truffula pom-pom canopy cluster at top!
	var can_mat := toon_mat(Color("#26d99a") if is_hiding else canopy_col)
	var puffs := [
		[Vector3(0.0, 0.8, 0.0), 3.3 if is_hiding else 3.1],
		[Vector3(2.0, -0.2, 0.9), 2.2],
		[Vector3(-1.9, -0.2, -0.8), 2.3],
		[Vector3(0.6, 1.7, -1.1), 2.0],
		[Vector3(-0.7, 1.5, 1.2), 1.9],
	]
	for pf in puffs:
		var sp := SphereMesh.new()
		sp.radius = pf[1]
		sp.height = pf[1] * 2.0
		sp.radial_segments = 10
		sp.rings = 6
		_add(root, sp, can_mat, cur + pf[0])

	var ring: MeshInstance3D = null
	if is_hiding:
		var ring_m := TorusMesh.new()
		ring_m.inner_radius = 2.4
		ring_m.outer_radius = 3.0
		ring = _add(root, ring_m, unshaded_alpha(Color("#4effb8", 0.78)), Vector3(0.0, 0.16, 0.0))

	return {"node": root, "ring": ring}

static func _create_escape_jeep() -> Dictionary:
	var root := Node3D.new()
	var teal := toon_mat(Color("#28a7ad"))
	var wood := toon_mat(Color("#b8743b"))
	var cream := toon_mat(Color("#f2e5c6"))
	var glass := toon_mat(Color("#9ce6ff"))
	var tire := toon_mat(Color("#28282b"))
	var hub := toon_mat(Color("#e6d2a2"))

	var ch := BoxMesh.new()
	ch.size = Vector3(3.8, 1.5, 6.0)
	_add(root, ch, teal, Vector3(0.0, 1.35, 0.0))

	var wd := BoxMesh.new()
	wd.size = Vector3(3.92, 0.82, 4.2)
	_add(root, wd, wood, Vector3(0.0, 1.28, -0.15))

	var cab := BoxMesh.new()
	cab.size = Vector3(3.4, 1.45, 3.6)
	_add(root, cab, cream, Vector3(0.0, 2.75, -0.45))

	var win := BoxMesh.new()
	win.size = Vector3(3.52, 0.92, 3.0)
	_add(root, win, glass, Vector3(0.0, 2.75, -0.45))

	# Spinning SQUATCH RADAR dish on roof!
	var radar := Node3D.new()
	radar.position = Vector3(0.0, 3.55, 0.55)
	root.add_child(radar)
	var pole := CylinderMesh.new()
	pole.top_radius = 0.10
	pole.bottom_radius = 0.15
	pole.height = 1.0
	_add(radar, pole, toon_mat(Color("#7d8791")), Vector3(0.0, 0.5, 0.0))
	var dish := CylinderMesh.new()
	dish.top_radius = 0.85
	dish.bottom_radius = 0.15
	dish.height = 0.35
	_add(radar, dish, toon_mat(Color("#dce3ea")), Vector3(0.0, 1.12, 0.15), Vector3(0.8, 0.0, 0.0))
	var tip := SphereMesh.new()
	tip.radius = 0.16
	tip.height = 0.32
	_add(radar, tip, unshaded_alpha(Color("#ff3b3b")), Vector3(0.0, 1.38, 0.45))

	# Wheels
	var wm := CylinderMesh.new()
	wm.top_radius = 0.78
	wm.bottom_radius = 0.78
	wm.height = 0.58
	var hm := CylinderMesh.new()
	hm.top_radius = 0.36
	hm.bottom_radius = 0.36
	hm.height = 0.62
	for wp in [Vector3(-1.95, 0.78, 1.8), Vector3(1.95, 0.78, 1.8), Vector3(-1.95, 0.78, -1.8), Vector3(1.95, 0.78, -1.8)]:
		_add(root, wm, tire, wp, Vector3(0.0, 0.0, PI * 0.5))
		_add(root, hm, hub, wp, Vector3(0.0, 0.0, PI * 0.5))

	# Red Escape Beacon Pillar (activated during Chase Mode!)
	var beacon_m := CylinderMesh.new()
	beacon_m.top_radius = 0.3
	beacon_m.bottom_radius = 2.8
	beacon_m.height = 16.0
	var beacon := _add(root, beacon_m, unshaded_alpha(Color("#ff3b3b", 0.28)), Vector3(0.0, 8.0, 0.0))
	beacon.visible = false

	return {"node": root, "radar": radar, "beacon": beacon}

static func _create_obstacle(obs_type: String, bark_mat: Material, is_horiz: bool) -> Node3D:
	var root := Node3D.new()
	if is_horiz:
		root.rotation.y = PI * 0.5

	var tile := GameState.TILE_SIZE
	if obs_type == "L":
		var log_m := CylinderMesh.new()
		log_m.top_radius = 0.75
		log_m.bottom_radius = 0.85
		log_m.height = tile * 0.76
		_add(root, log_m, bark_mat, Vector3(0.0, 0.82, 0.0), Vector3(0.0, 0.0, PI * 0.5))
	elif obs_type == "V":
		var post_m := CylinderMesh.new()
		post_m.top_radius = 0.40
		post_m.bottom_radius = 0.52
		post_m.height = 5.0
		_add(root, post_m, bark_mat, Vector3(-tile * 0.40, 2.5, 0.0))
		_add(root, post_m, bark_mat, Vector3(tile * 0.40, 2.5, 0.0))
		var beam_m := CylinderMesh.new()
		beam_m.top_radius = 0.50
		beam_m.bottom_radius = 0.50
		beam_m.height = tile * 0.84
		_add(root, beam_m, toon_mat(Color("#2da65b")), Vector3(0.0, 3.05, 0.0), Vector3(0.0, 0.0, PI * 0.5))
		var fl_m := SphereMesh.new()
		fl_m.radius = 0.42
		fl_m.height = 0.84
		var fl_mat := toon_mat(Color("#ff6996"), Color("#a8224f"), 0.25)
		for x_off in [-6.0, -3.0, 0.0, 3.0, 6.0]:
			_add(root, fl_m, fl_mat, Vector3(x_off, 2.48, 0.0))
	elif obs_type == "B":
		var rock_m := SphereMesh.new()
		rock_m.radius = 1.95
		rock_m.height = 3.6
		rock_m.radial_segments = 8
		rock_m.rings = 5
		_add(root, rock_m, toon_mat(Color("#7a878f")), Vector3(0.0, 1.55, 0.0))
		var moss_m := SphereMesh.new()
		moss_m.radius = 1.45
		moss_m.height = 1.8
		_add(root, moss_m, toon_mat(Color("#5ec953")), Vector3(0.0, 2.35, 0.0))
	elif obs_type == "M":
		var mud_m := CylinderMesh.new()
		mud_m.top_radius = 2.8
		mud_m.bottom_radius = 3.0
		mud_m.height = 0.18
		_add(root, mud_m, toon_mat(Color("#6b4423")), Vector3(0.0, 0.10, 0.0))
	return root

static func _create_berry(is_honey: bool) -> Node3D:
	var root := Node3D.new()
	if is_honey:
		var cone := SphereMesh.new()
		cone.radius = 0.92
		cone.height = 2.15
		cone.radial_segments = 8
		cone.rings = 4
		_add(root, cone, toon_mat(Color("#ffca28"), Color("#ff9800"), 0.55))
		var halo := TorusMesh.new()
		halo.inner_radius = 1.05
		halo.outer_radius = 1.22
		_add(root, halo, unshaded_alpha(Color("#fff3a1", 0.85)), Vector3.ZERO, Vector3(PI * 0.5, 0.0, 0.0))
	else:
		var b_mat := toon_mat(Color("#ff3b9a"), Color("#c4126b"), 0.42)
		var core := SphereMesh.new()
		core.radius = 0.52
		core.height = 1.04
		_add(root, core, b_mat)
		var leaf := CylinderMesh.new()
		leaf.top_radius = 0.02
		leaf.bottom_radius = 0.28
		leaf.height = 0.42
		_add(root, leaf, toon_mat(Color("#3ed96d")), Vector3(0.0, 0.62, 0.0))
	return root

static func build_level(parent: Node3D, level: Dictionary, parsed: Dictionary) -> Dictionary:
	var world_root := Node3D.new()
	world_root.name = "MazeWorld"
	parent.add_child(world_root)

	var tile := GameState.TILE_SIZE
	var lane_off := GameState.LANE_OFFSET
	var theme: Dictionary = level["theme"]
	var rows: int = parsed["rows"]
	var cols: int = parsed["cols"]
	var grid: Array = parsed["grid"]

	# Ground plane
	var gnd_mesh := PlaneMesh.new()
	gnd_mesh.size = Vector2(cols * tile + 180.0, rows * tile + 180.0)
	_add(world_root, gnd_mesh, toon_mat(theme["ground_color"]), Vector3(cols * tile * 0.5 - tile * 0.5, 0.0, rows * tile * 0.5 - tile * 0.5))

	# Shared biome materials & thick impenetrable wall meshes
	var wall_mat := toon_mat(theme["wall_color"])
	var crown_mat := toon_mat(theme["wall_trim"])
	var trail_mat := toon_mat(theme["trail_color"])
	var bark_mat := toon_mat(theme["trunk_primary"])
	var stripe_mat := toon_mat(theme["trunk_stripe"])
	var canopy_colors: Array = theme["canopy_colors"]

	var wall_box := BoxMesh.new()
	wall_box.size = Vector3(tile + 0.35, 10.6, tile + 0.35)
	var wall_crown := BoxMesh.new()
	wall_crown.size = Vector3(tile + 1.2, 2.8, tile + 1.2)
	var wall_base := BoxMesh.new()
	wall_base.size = Vector3(tile + 0.75, 1.8, tile + 0.75)
	var tile_plane := PlaneMesh.new()
	tile_plane.size = Vector2(tile + 0.2, tile + 0.2)
	var dash_plane := PlaneMesh.new()
	dash_plane.size = Vector2(0.55, 6.0)
	var dash_mat := unshaded_alpha(Color("#fff8dc", 0.35))

	var hiding_spots: Array[Dictionary] = []
	var collectibles: Array[Dictionary] = []
	var obstacles: Array[Dictionary] = []
	var babies: Array[Dictionary] = []
	var nests: Dictionary = {}
	var cars: Array[Dictionary] = []

	for r in range(rows):
		var line: String = grid[r]
		for c in range(cols):
			var ch := line.substr(c, 1)
			var wx := float(c) * tile
			var wz := float(r) * tile
			var seed_val := r * 31 + c * 17 + int(level["id"]) * 7

			if ch == "#":
				var near_trail := false
				for off: Vector2i in [Vector2i(0, -1), Vector2i(0, 1), Vector2i(-1, 0), Vector2i(1, 0)]:
					var nr: int = r + off.y
					var nc: int = c + off.x
					if nr >= 0 and nr < rows and nc >= 0 and nc < cols and (grid[nr] as String).substr(nc, 1) != "#":
						near_trail = true
						break
				# Dense opaque forest hedge wall (cannot see through!)
				_add(world_root, wall_box, wall_mat, Vector3(wx, 5.3, wz))
				_add(world_root, wall_crown, crown_mat, Vector3(wx, 11.2, wz))
				if near_trail:
					_add(world_root, wall_base, bark_mat, Vector3(wx, 0.9, wz))
					var tree_col: Color = canopy_colors[seed_val % canopy_colors.size()]
					var tr := _create_seuss_tree(bark_mat, stripe_mat, tree_col, seed_val, false)
					var tr_node: Node3D = tr["node"]
					tr_node.position = Vector3(wx + sin(float(seed_val)) * 2.4, 7.6, wz + cos(float(seed_val)) * 2.4)
					world_root.add_child(tr_node)
				continue

			# Walkable Trail Tile
			_add(world_root, tile_plane, trail_mat, Vector3(wx, 0.05, wz))

			var open_n := r > 0 and (grid[r - 1] as String).substr(c, 1) != "#"
			var open_s := r < rows - 1 and (grid[r + 1] as String).substr(c, 1) != "#"
			var open_w := c > 0 and (grid[r] as String).substr(c - 1, 1) != "#"
			var open_e := c < cols - 1 and (grid[r] as String).substr(c + 1, 1) != "#"
			var open_cnt := int(open_n) + int(open_s) + int(open_w) + int(open_e)
			var is_horiz := (open_e or open_w) and not (open_n and open_s)

			if open_cnt >= 3:
				var pad := TorusMesh.new()
				pad.inner_radius = 3.2
				pad.outer_radius = 4.0
				_add(world_root, pad, unshaded_alpha(Color("#fff3c4", 0.35)), Vector3(wx, 0.08, wz))
			else:
				_add(world_root, dash_plane, dash_mat, Vector3(wx, 0.07, wz), Vector3(0.0, PI * 0.5 if is_horiz else 0.0, 0.0))

			# Hiding Tree ('T')
			if ch == "T":
				var ox := 7.6
				var oz := 7.6
				if not open_n:
					ox = 0.0; oz = -7.8
				elif not open_s:
					ox = 0.0; oz = 7.8
				elif not open_w:
					ox = -7.8; oz = 0.0
				elif not open_e:
					ox = 7.8; oz = 0.0
				var ht := _create_seuss_tree(bark_mat, stripe_mat, Color("#26d99a"), seed_val, true)
				var ht_node: Node3D = ht["node"]
				ht_node.position = Vector3(wx + ox, 0.0, wz + oz)
				world_root.add_child(ht_node)
				hiding_spots.append({
					"pos": Vector2(wx + ox, wz + oz),
					"trail_pos": Vector2(wx, wz),
					"ring": ht["ring"],
				})

			# Obstacles ('L', 'V', 'B', 'M')
			if ch in ["L", "V", "B", "M"]:
				var obs_node := _create_obstacle(ch, bark_mat, is_horiz)
				var lane := ((seed_val % 3) - 1) if (ch == "B" or ch == "M") else 0
				var ox := wx if is_horiz else wx + float(lane) * lane_off
				var oz := wz + float(lane) * lane_off if is_horiz else wz
				obs_node.position = Vector3(ox, 0.0, oz)
				world_root.add_child(obs_node)
				obstacles.append({
					"type": ch,
					"is_horiz": is_horiz,
					"pos": Vector2(ox, oz),
					"cooldown": 0.0,
				})

			# Food ('H' Honey-Cone or '.' Snazzle-Berries)
			if ch == "H":
				var honey := _create_berry(true)
				honey.position = Vector3(wx, 1.65, wz)
				world_root.add_child(honey)
				collectibles.append({
					"is_honey": true,
					"pos": Vector2(wx, wz),
					"collected": false,
					"node": honey,
					"base_y": 1.65,
					"phase": float(seed_val) * 0.5,
				})
			elif ch == ".":
				var cnt: int = int(level.get("berry_density", 2))
				var lc := ((r + c) % 3) - 1
				for b in range(cnt):
					var along := 0.0 if cnt == 1 else (-4.8 if b == 0 else 4.8)
					var bx := wx + along if is_horiz else wx + float(lc) * lane_off * 0.85
					var bz := wz + float(lc) * lane_off * 0.85 if is_horiz else wz + along
					var berry := _create_berry(false)
					berry.position = Vector3(bx, 1.45, bz)
					world_root.add_child(berry)
					collectibles.append({
						"is_honey": false,
						"pos": Vector2(bx, bz),
						"collected": false,
						"node": berry,
						"base_y": 1.45,
						"phase": float(seed_val + b) * 0.7,
					})

			# Parked Escape Jeep ('C')
			if ch == "C":
				var jeep := _create_escape_jeep()
				var jn: Node3D = jeep["node"]
				jn.position = Vector3(wx, 0.0, wz)
				if open_e:
					jn.rotation.y = PI * 0.5
				elif open_w:
					jn.rotation.y = -PI * 0.5
				elif open_n:
					jn.rotation.y = PI
				world_root.add_child(jn)
				cars.append({
					"cell": Vector2i(c, r),
					"pos": Vector2(wx, wz),
					"node": jn,
					"radar": jeep["radar"],
					"beacon": jeep["beacon"],
				})

	# Baby Forest Animals
	for b_info in parsed["babies"]:
		var cell: Vector2i = b_info["cell"]
		var sp: Dictionary = b_info["species"]
		var bx := float(cell.x) * tile
		var bz := float(cell.y) * tile
		var mesh := create_animal_mesh(sp, false)
		mesh.position = Vector3(bx, 0.15, bz)
		var b_pillar := CylinderMesh.new()
		b_pillar.top_radius = 0.2
		b_pillar.bottom_radius = 1.6
		b_pillar.height = 8.5
		var beacon := _add(mesh, b_pillar, unshaded_alpha(Color("#ff66b2", 0.30)), Vector3(0.0, 4.2, 0.0))
		world_root.add_child(mesh)
		babies.append({
			"id": sp["id"],
			"species": sp,
			"pos": Vector2(bx, bz),
			"state": "waiting",
			"node": mesh,
			"beacon": beacon,
		})

	# Parent Sanctuary Nests
	for sp_id in parsed["nests"].keys():
		var n_info: Dictionary = parsed["nests"][sp_id]
		var cell: Vector2i = n_info["cell"]
		var sp: Dictionary = n_info["species"]
		var nx := float(cell.x) * tile
		var nz := float(cell.y) * tile
		var ng := Node3D.new()
		ng.position = Vector3(nx, 0.0, nz)
		var n_ring := TorusMesh.new()
		n_ring.inner_radius = 2.4
		n_ring.outer_radius = 3.1
		_add(ng, n_ring, toon_mat(Color("#a67844")), Vector3(0.0, 0.32, 0.0))
		var p_pillar := CylinderMesh.new()
		p_pillar.top_radius = 0.45
		p_pillar.bottom_radius = 2.6
		p_pillar.height = 13.5
		var pillar := _add(ng, p_pillar, unshaded_alpha(Color("#4dff9b", 0.24)), Vector3(0.0, 6.8, 0.0))
		var parent_mesh := create_animal_mesh(sp, true)
		parent_mesh.position = Vector3(0.0, 0.12, -0.45)
		ng.add_child(parent_mesh)
		world_root.add_child(ng)
		nests[sp_id] = {
			"id": sp_id,
			"species": sp,
			"pos": Vector2(nx, nz),
			"node": ng,
			"parent_mesh": parent_mesh,
			"pillar": pillar,
			"reunited": false,
		}

	return {
		"root": world_root,
		"hiding_spots": hiding_spots,
		"collectibles": collectibles,
		"obstacles": obstacles,
		"babies": babies,
		"nests": nests,
		"cars": cars,
	}
