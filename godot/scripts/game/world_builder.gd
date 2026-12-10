class_name WorldBuilder
extends RefCounted
## Procedural Whimsical 3D Dr. Seuss Pacific Northwest Maze & Backdrop Factory for Godot 4.
## Builds opaque evergreen hedges & Seattle city blocks, Enchantments alpine lakes ('~'),
## Mount Rainier slopes ('^v><'), Raspberries/Blueberries/Washington Apple Trees,
## all 14 Endangered WA Wildlife models, Seattle pedestrian crowds, and developed 3D backdrops.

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

static func backdrop_mat(col: Color, emissive: Color = Color.BLACK, emission_energy: float = 0.0) -> StandardMaterial3D:
	var m := toon_mat(col, emissive, emission_energy)
	m.disable_fog = true
	return m

static func unshaded_alpha(col: Color, disable_fog_flag: bool = false) -> StandardMaterial3D:
	var m := StandardMaterial3D.new()
	m.albedo_color = col
	m.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	m.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	m.cull_mode = BaseMaterial3D.CULL_DISABLED
	m.disable_fog = disable_fog_flag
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
	var sc := 1.62 if is_parent else 0.96
	root.scale = Vector3(sc, sc, sc)

	var main_mat := toon_mat(species["color"])
	var acc_mat := toon_mat(species["accent"])
	var eye_w := unshaded_alpha(Color("#ffffff"))
	var pup_m := unshaded_alpha(Color("#1a120f"))
	var shape: String = species.get("shape", "owl")

	if shape == "butterfly":
		var b := CapsuleMesh.new(); b.radius = 0.18; b.height = 1.15
		_add(root, b, acc_mat, Vector3(0.0, 1.05, 0.0))
		var wm := BoxMesh.new(); wm.size = Vector3(0.95, 0.85, 0.08)
		_add(root, wm, main_mat, Vector3(-0.55, 1.25, 0.0))
		_add(root, wm, main_mat, Vector3(0.55, 1.25, 0.0))
		return root

	if shape == "turtle":
		var sh := SphereMesh.new(); sh.radius = 0.82; sh.height = 0.96
		_add(root, sh, main_mat, Vector3(0.0, 0.45, 0.0), Vector3.ZERO, Vector3(1.05, 0.85, 1.2))
		var rim := TorusMesh.new(); rim.inner_radius = 0.65; rim.outer_radius = 0.88
		_add(root, rim, acc_mat, Vector3(0.0, 0.42, 0.0))
		var hd := SphereMesh.new(); hd.radius = 0.32; hd.height = 0.64
		_add(root, hd, toon_mat(Color("#5c8244")), Vector3(0.0, 0.68, 0.90))
		return root

	var body := SphereMesh.new(); body.radius = 0.66; body.height = 1.32
	_add(root, body, main_mat, Vector3(0.0, 0.66, 0.0), Vector3.ZERO, Vector3(1.0, 0.92 if shape != "frog" else 0.72, 1.08))
	var belly := SphereMesh.new(); belly.radius = 0.45; belly.height = 0.90
	_add(root, belly, acc_mat, Vector3(0.0, 0.56, 0.30))
	var head := SphereMesh.new(); head.radius = 0.50; head.height = 1.00
	_add(root, head, main_mat, Vector3(0.0, 1.32, 0.16))

	var eye := SphereMesh.new(); eye.radius = 0.14; eye.height = 0.28
	var pup := SphereMesh.new(); pup.radius = 0.075; pup.height = 0.15
	_add(root, eye, eye_w, Vector3(-0.20, 1.40, 0.54))
	_add(root, eye, eye_w, Vector3(0.20, 1.40, 0.54))
	_add(root, pup, pup_m, Vector3(-0.20, 1.40, 0.65))
	_add(root, pup, pup_m, Vector3(0.20, 1.40, 0.65))

	if shape in ["owl", "seabird", "puffin", "lark", "ptarmigan", "plover"]:
		var bk := CylinderMesh.new(); bk.top_radius = 0.02; bk.bottom_radius = 0.16; bk.height = 0.36
		_add(root, bk, toon_mat(Color("#ff7b1c")), Vector3(0.0, 1.24, 0.64), Vector3(PI * 0.5, 0.0, 0.0))
		if shape == "plover":
			var collar := TorusMesh.new(); collar.inner_radius = 0.34; collar.outer_radius = 0.44
			_add(root, collar, acc_mat, Vector3(0.0, 0.98, 0.12))
	elif shape == "caribou":
		var ant := CylinderMesh.new(); ant.top_radius = 0.04; ant.bottom_radius = 0.08; ant.height = 0.95
		_add(root, ant, toon_mat(Color("#f2e6cf")), Vector3(-0.28, 1.98, 0.05), Vector3(0.0, 0.0, 0.35))
		_add(root, ant, toon_mat(Color("#f2e6cf")), Vector3(0.28, 1.98, 0.05), Vector3(0.0, 0.0, -0.35))
	elif shape == "squirrel":
		var tail_b := SphereMesh.new(); tail_b.radius = 0.34; tail_b.height = 0.68
		_add(root, tail_b, main_mat, Vector3(0.0, 1.05, -0.78))
		var tail_t := SphereMesh.new(); tail_t.radius = 0.32; tail_t.height = 0.64
		_add(root, tail_t, acc_mat, Vector3(0.0, 1.68, -0.58))
	elif shape == "otter":
		var ot_t := BoxMesh.new(); ot_t.size = Vector3(0.42, 0.18, 0.95)
		_add(root, ot_t, main_mat, Vector3(0.0, 0.42, -0.84), Vector3(0.25, 0.0, 0.0))
	elif shape == "wolverine":
		var st := CapsuleMesh.new(); st.radius = 0.16; st.height = 0.85
		_add(root, st, acc_mat, Vector3(-0.56, 0.68, 0.0), Vector3(PI * 0.5, 0.0, 0.0))
		_add(root, st, acc_mat, Vector3(0.56, 0.68, 0.0), Vector3(PI * 0.5, 0.0, 0.0))
	var ear := CylinderMesh.new(); ear.top_radius = 0.03; ear.bottom_radius = 0.18; ear.height = 0.50
	_add(root, ear, main_mat, Vector3(-0.32, 1.84, 0.10), Vector3(0.0, 0.0, 0.22))
	_add(root, ear, main_mat, Vector3(0.32, 1.84, 0.10), Vector3(0.0, 0.0, -0.22))
	return root

static func _create_seuss_evergreen(bark_mat: Material, stripe_mat: Material, canopy_col: Color, seed_val: int, is_hiding: bool = false, biome_key: String = "chuckanut") -> Dictionary:
	var root := Node3D.new()
	var bend_x := 0.55 if is_hiding else sin(float(seed_val) * 1.7) * 1.6
	var bend_z := 0.35 if is_hiding else cos(float(seed_val) * 1.3) * 1.6
	var seg_h := 3.6 if is_hiding else 3.3
	var rad := 1.15 if is_hiding else 0.72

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

	var can_mat := toon_mat(Color("#26d99a") if is_hiding else canopy_col)
	if is_hiding or seed_val % 4 != 0:
		for ti in range(3):
			var c_mesh := CylinderMesh.new()
			var r_b := (3.5 if is_hiding else 3.3) * (1.0 - float(ti) * 0.22)
			c_mesh.top_radius = 0.06
			c_mesh.bottom_radius = r_b
			c_mesh.height = 3.5 - float(ti) * 0.4
			var pos_y := cur.y - 3.6 + float(ti) * 2.3
			_add(root, c_mesh, can_mat, Vector3(cur.x, pos_y, cur.z), Vector3(0.0, 0.0, sin(float(seed_val + ti)) * 0.08))
			if biome_key == "rainier" or biome_key == "baker":
				var sc_mesh := CylinderMesh.new()
				sc_mesh.top_radius = 0.05
				sc_mesh.bottom_radius = r_b * 0.7
				sc_mesh.height = 1.6
				_add(root, sc_mesh, toon_mat(Color("#eef8ff")), Vector3(cur.x, pos_y + 0.95, cur.z))
	else:
		for pf in [
			[Vector3(0.0, 0.8, 0.0), 3.1],
			[Vector3(2.0, -0.2, 0.9), 2.1],
			[Vector3(-1.9, -0.2, -0.8), 2.2],
		]:
			var sp := SphereMesh.new()
			sp.radius = pf[1]
			sp.height = pf[1] * 2.0
			_add(root, sp, can_mat, cur + pf[0])

	var ring: MeshInstance3D = null
	if is_hiding:
		var ring_m := TorusMesh.new()
		ring_m.inner_radius = 2.4
		ring_m.outer_radius = 3.0
		ring = _add(root, ring_m, unshaded_alpha(Color("#4effb8", 0.78)), Vector3(0.0, 0.16, 0.0))

	return {"node": root, "ring": ring}

static func _create_forage(food_type: String, bark_mat: Material) -> Dictionary:
	var root := Node3D.new()
	if food_type == "blueberry":
		var bush_m := SphereMesh.new(); bush_m.radius = 1.5; bush_m.height = 2.4
		_add(root, bush_m, toon_mat(Color("#1c6e58")), Vector3(0.0, 1.15, 0.0))
		var b_node := Node3D.new()
		root.add_child(b_node)
		var blue_mat := toon_mat(Color("#3874ff"), Color("#1438a8"), 0.5)
		var bm := SphereMesh.new(); bm.radius = 0.30; bm.height = 0.60
		for i in range(6):
			var a := float(i) * TAU / 6.0
			_add(b_node, bm, blue_mat, Vector3(cos(a) * 1.18, 1.3 + float(i % 2) * 0.4, sin(a) * 1.18))
		var ring_m := TorusMesh.new(); ring_m.inner_radius = 2.6; ring_m.outer_radius = 3.1
		var ring := _add(root, ring_m, unshaded_alpha(Color("#619bff", 0.75)), Vector3(0.0, 0.14, 0.0))
		return {"node": root, "fruit": b_node, "canopy": null, "ring": ring}

	if food_type == "apple":
		var trunk_m := CylinderMesh.new(); trunk_m.top_radius = 0.65; trunk_m.bottom_radius = 0.85; trunk_m.height = 7.4
		_add(root, trunk_m, bark_mat, Vector3(0.0, 3.7, 0.0))
		var canopy := Node3D.new()
		canopy.position = Vector3(0.0, 7.5, 0.0)
		root.add_child(canopy)
		var l_m := SphereMesh.new(); l_m.radius = 2.7; l_m.height = 4.6
		_add(canopy, l_m, toon_mat(Color("#34ba58")))
		var apples := Node3D.new()
		canopy.add_child(apples)
		var a_mat := toon_mat(Color("#ff2b3a"), Color("#a80f1c"), 0.45)
		var a_m := SphereMesh.new(); a_m.radius = 0.42; a_m.height = 0.84
		for i in range(6):
			var ang := float(i) * TAU / 6.0
			_add(apples, a_m, a_mat, Vector3(cos(ang) * 2.1, -0.3 + float(i % 2) * 0.9, sin(ang) * 2.1))
		var ring_m := TorusMesh.new(); ring_m.inner_radius = 2.8; ring_m.outer_radius = 3.5
		var ring := _add(root, ring_m, unshaded_alpha(Color("#ff5252", 0.78)), Vector3(0.0, 0.14, 0.0))
		return {"node": root, "fruit": apples, "canopy": canopy, "ring": ring}

	# Wild Raspberry (Quick-Swipe)
	var b_mat := toon_mat(Color("#ff2b7a"), Color("#b81150"), 0.45)
	var core := SphereMesh.new(); core.radius = 0.50; core.height = 1.0
	_add(root, core, b_mat)
	var leaf := CylinderMesh.new(); leaf.top_radius = 0.02; leaf.bottom_radius = 0.28; leaf.height = 0.40
	_add(root, leaf, toon_mat(Color("#38d664")), Vector3(0.0, 0.62, 0.0))
	return {"node": root, "fruit": root, "canopy": null, "ring": null}

static func _create_pedestrian(seed_val: int) -> Dictionary:
	var root := Node3D.new()
	var cols := [Color("#ffbe2e"), Color("#22b8cf"), Color("#ff6b6b"), Color("#51cf66"), Color("#9b5de5")]
	var coat := CylinderMesh.new(); coat.top_radius = 0.22; coat.bottom_radius = 0.50; coat.height = 1.4
	_add(root, coat, toon_mat(cols[seed_val % cols.size()]), Vector3(0.0, 1.45, 0.0))
	var head := SphereMesh.new(); head.radius = 0.28; head.height = 0.56
	_add(root, head, toon_mat(Color("#f2c29b")), Vector3(0.0, 2.32, 0.0))
	var lm := CapsuleMesh.new(); lm.radius = 0.14; lm.height = 0.85
	var ll := _add(root, lm, toon_mat(Color("#2f3a4a")), Vector3(-0.18, 0.5, 0.0))
	var lr := _add(root, lm, toon_mat(Color("#2f3a4a")), Vector3(0.18, 0.5, 0.0))
	return {"node": root, "leg_l": ll, "leg_r": lr}

static func _build_backdrop(world_root: Node3D, level: Dictionary, parsed: Dictionary, anim_props: Array[Dictionary]) -> void:
	var tile := GameState.TILE_SIZE
	var cx := float(parsed["cols"]) * tile * 0.5 - tile * 0.5
	var cz := float(parsed["rows"]) * tile * 0.5 - tile * 0.5
	var bg := Node3D.new()
	bg.position = Vector3(cx, 0.0, cz)
	world_root.add_child(bg)

	var biome: String = level["biome_key"]
	var peak_m := CylinderMesh.new()
	peak_m.top_radius = 1.0
	peak_m.bottom_radius = 48.0
	peak_m.height = 120.0

	if biome == "chuckanut":
		var bay_m := TorusMesh.new(); bay_m.inner_radius = 140.0; bay_m.outer_radius = 420.0
		_add(bg, bay_m, unshaded_alpha(Color("#249ed6"), true), Vector3(0.0, -1.5, 0.0))
		var ferry := Node3D.new()
		var fh := BoxMesh.new(); fh.size = Vector3(10.0, 4.5, 24.0)
		_add(ferry, fh, backdrop_mat(Color("#ffffff")), Vector3(0.0, 2.5, 0.0))
		var fst := BoxMesh.new(); fst.size = Vector3(10.4, 1.6, 24.4)
		_add(ferry, fst, backdrop_mat(Color("#1c8c58")), Vector3(0.0, 3.0, 0.0))
		bg.add_child(ferry)
		anim_props.push_back({"type": "ferry", "node": ferry, "radius": 220.0, "angle": 0.4, "speed": 0.08})
	elif biome == "sanjuan":
		var bay_m := TorusMesh.new(); bay_m.inner_radius = 135.0; bay_m.outer_radius = 440.0
		_add(bg, bay_m, unshaded_alpha(Color("#199ad6"), true), Vector3(0.0, -1.4, 0.0))
		var lh := Node3D.new()
		lh.position = Vector3(235.0, 0.0, -65.0)
		bg.add_child(lh)
		var ltw := CylinderMesh.new(); ltw.top_radius = 5.5; ltw.bottom_radius = 9.5; ltw.height = 50.0
		_add(lh, ltw, backdrop_mat(Color("#fffdf5")), Vector3(0.0, 25.0, 0.0))
		var lcap := CylinderMesh.new(); lcap.top_radius = 0.5; lcap.bottom_radius = 6.5; lcap.height = 9.0
		_add(lh, lcap, backdrop_mat(Color("#e63946")), Vector3(0.0, 62.0, 0.0))
		var beacon := Node3D.new()
		beacon.position = Vector3(0.0, 56.0, 0.0)
		lh.add_child(beacon)
		var bm := CylinderMesh.new(); bm.top_radius = 12.0; bm.bottom_radius = 1.0; bm.height = 56.0
		_add(beacon, bm, unshaded_alpha(Color("#fff49e", 0.34), true), Vector3(28.0, 0.0, 0.0), Vector3(0.0, 0.0, PI * 0.5))
		anim_props.push_back({"type": "spin_beacon", "node": beacon, "speed": 1.15})

		for oi in range(2):
			var orca := Node3D.new()
			var ob := CapsuleMesh.new(); ob.radius = 3.2; ob.height = 14.0
			_add(orca, ob, backdrop_mat(Color("#141a21")), Vector3.ZERO, Vector3(PI * 0.5, 0.0, 0.0))
			var df := CylinderMesh.new(); df.top_radius = 0.2; df.bottom_radius = 1.4; df.height = 6.5
			_add(orca, df, backdrop_mat(Color("#141a21")), Vector3(0.0, 4.2, 0.0))
			bg.add_child(orca)
			anim_props.push_back({"type": "orca", "node": orca, "radius": 185.0 + float(oi) * 35.0, "angle": float(oi) * 2.1, "speed": 0.14 if oi == 0 else -0.11, "phase": float(oi) * 2.0})

		var ferry := Node3D.new()
		var fh := BoxMesh.new(); fh.size = Vector3(10.0, 4.5, 24.0)
		_add(ferry, fh, backdrop_mat(Color("#ffffff")), Vector3(0.0, 2.5, 0.0))
		var fst := BoxMesh.new(); fst.size = Vector3(10.4, 1.6, 24.4)
		_add(ferry, fst, backdrop_mat(Color("#1c8c58")), Vector3(0.0, 3.0, 0.0))
		bg.add_child(ferry)
		anim_props.push_back({"type": "ferry", "node": ferry, "radius": 205.0, "angle": 0.7, "speed": 0.08})
	elif biome == "olympic":
		var pm := backdrop_mat(Color("#4a6b82"))
		var sm := backdrop_mat(Color("#eff8ff"))
		for i in range(14):
			var a := float(i) * TAU / 14.0
			_add(bg, peak_m, pm, Vector3(cos(a) * 290.0, 58.0, sin(a) * 290.0))
			var cap := CylinderMesh.new(); cap.top_radius = 1.0; cap.bottom_radius = 22.0; cap.height = 52.0
			_add(bg, cap, sm, Vector3(cos(a) * 290.0, 96.0, sin(a) * 290.0))
	elif biome == "enchantments":
		var gm := backdrop_mat(Color("#7d8791"))
		var lm := backdrop_mat(Color("#ffb72b"))
		for i in range(14):
			var a := float(i) * TAU / 14.0
			_add(bg, peak_m, gm, Vector3(cos(a) * 285.0, 58.0, sin(a) * 285.0), Vector3(0.0, a, 0.12 if i % 2 == 0 else -0.12))
			var larch := CylinderMesh.new(); larch.top_radius = 0.5; larch.bottom_radius = 10.0; larch.height = 24.0
			_add(bg, larch, lm, Vector3(cos(a) * 240.0, 12.0, sin(a) * 240.0))
	elif biome == "seattle":
		# Iconic Seussian Space Needle + Monorail + Skyline + Distant Rainier!
		var needle := Node3D.new()
		needle.position = Vector3(-45.0, 0.0, -255.0)
		bg.add_child(needle)
		var core := CylinderMesh.new(); core.top_radius = 3.5; core.bottom_radius = 5.5; core.height = 146.0
		_add(needle, core, backdrop_mat(Color("#22a39f")), Vector3(0.0, 73.0, 0.0))
		var disc := CylinderMesh.new(); disc.top_radius = 28.0; disc.bottom_radius = 12.0; disc.height = 12.0
		_add(needle, disc, backdrop_mat(Color("#f7f4ea")), Vector3(0.0, 146.0, 0.0), Vector3(0.0, 0.0, 0.04))
		var spire := CylinderMesh.new(); spire.top_radius = 0.4; spire.bottom_radius = 2.0; spire.height = 38.0
		_add(needle, spire, backdrop_mat(Color("#ff3b3b")), Vector3(0.0, 168.0, 0.0))

		var b_cols := [Color("#2d7591"), Color("#429e9d"), Color("#73579c"), Color("#de6c50")]
		for i in range(16):
			var a := float(i) * TAU / 16.0
			if absf(a + PI * 0.5) < 0.35:
				continue
			var bm := BoxMesh.new(); var h := 62.0 + float((i * 23) % 60)
			bm.size = Vector3(22.0, h, 20.0)
			_add(bg, bm, backdrop_mat(b_cols[i % b_cols.size()]), Vector3(cos(a) * 245.0, h * 0.5, sin(a) * 245.0), Vector3(0.0, -a, 0.04))

		var train := Node3D.new()
		train.position = Vector3(210.0, 35.0, 0.0)
		var cm := BoxMesh.new(); cm.size = Vector3(6.0, 5.0, 22.0)
		_add(train, cm, backdrop_mat(Color("#ff6f2c")))
		bg.add_child(train)
		anim_props.push_back({"type": "monorail", "node": train, "radius": 215.0, "angle": 0.2, "speed": 0.24})
	elif biome == "baker":
		var b_cone := CylinderMesh.new(); b_cone.top_radius = 18.0; b_cone.bottom_radius = 132.0; b_cone.height = 96.0
		_add(bg, b_cone, backdrop_mat(Color("#4a5f6e")), Vector3(240.0, 48.0, -120.0))
		var b_cap := CylinderMesh.new(); b_cap.top_radius = 20.0; b_cap.bottom_radius = 76.0; b_cap.height = 54.0
		_add(bg, b_cap, backdrop_mat(Color("#ffffff")), Vector3(240.0, 68.0, -120.0))
		for si in range(5):
			var puff := _add(bg, SphereMesh.new(), unshaded_alpha(Color(1.0, 1.0, 1.0, 0.78), true), Vector3(240.0, 94.0, -120.0), Vector3.ZERO, Vector3.ONE * 9.0)
			anim_props.push_back({"type": "steam", "node": puff, "base_x": 240.0 + float(si - 2) * 3.0, "base_y": 94.0, "phase": float(si) / 5.0, "speed": 0.22})
		var shk := CylinderMesh.new(); shk.top_radius = 1.0; shk.bottom_radius = 42.0; shk.height = 92.0
		_add(bg, shk, backdrop_mat(Color("#5a6b78")), Vector3(165.0, 46.0, -245.0), Vector3(0.0, 0.0, 0.08))
	elif biome == "rainier":
		var main_cone := CylinderMesh.new(); main_cone.top_radius = 12.0; main_cone.bottom_radius = 170.0; main_cone.height = 220.0
		_add(bg, main_cone, backdrop_mat(Color("#6a8296")), Vector3(0.0, 108.0, -305.0))
		var snow_cap := CylinderMesh.new(); snow_cap.top_radius = 11.0; snow_cap.bottom_radius = 96.0; snow_cap.height = 120.0
		_add(bg, snow_cap, backdrop_mat(Color("#ffffff")), Vector3(0.0, 160.0, -305.0))

static func _create_escape_jeep() -> Dictionary:
	var root := Node3D.new()
	var teal := toon_mat(Color("#28a7ad"))
	var wood := toon_mat(Color("#b8743b"))
	var cream := toon_mat(Color("#f2e5c6"))
	var glass := toon_mat(Color("#9ce6ff"))
	var tire := toon_mat(Color("#28282b"))
	var ch := BoxMesh.new(); ch.size = Vector3(3.8, 1.5, 6.0)
	_add(root, ch, teal, Vector3(0.0, 1.35, 0.0))
	var wd := BoxMesh.new(); wd.size = Vector3(3.92, 0.82, 4.2)
	_add(root, wd, wood, Vector3(0.0, 1.28, -0.15))
	var cab := BoxMesh.new(); cab.size = Vector3(3.4, 1.45, 3.6)
	_add(root, cab, cream, Vector3(0.0, 2.75, -0.45))
	var win := BoxMesh.new(); win.size = Vector3(3.52, 0.92, 3.0)
	_add(root, win, glass, Vector3(0.0, 2.75, -0.45))
	var radar := Node3D.new(); radar.position = Vector3(0.0, 3.55, 0.55); root.add_child(radar)
	var dish := CylinderMesh.new(); dish.top_radius = 0.85; dish.bottom_radius = 0.15; dish.height = 0.35
	_add(radar, dish, toon_mat(Color("#dce3ea")), Vector3(0.0, 0.9, 0.15), Vector3(0.8, 0.0, 0.0))
	var wm := CylinderMesh.new(); wm.top_radius = 0.78; wm.bottom_radius = 0.78; wm.height = 0.58
	for wp in [Vector3(-1.95, 0.78, 1.8), Vector3(1.95, 0.78, 1.8), Vector3(-1.95, 0.78, -1.8), Vector3(1.95, 0.78, -1.8)]:
		_add(root, wm, tire, wp, Vector3(0.0, 0.0, PI * 0.5))
	var beacon_m := CylinderMesh.new(); beacon_m.top_radius = 0.3; beacon_m.bottom_radius = 2.8; beacon_m.height = 16.0
	var beacon := _add(root, beacon_m, unshaded_alpha(Color("#ff3b3b", 0.28)), Vector3(0.0, 8.0, 0.0))
	beacon.visible = false
	return {"node": root, "radar": radar, "beacon": beacon}

static func _create_obstacle(obs_type: String, bark_mat: Material, is_horiz: bool) -> Node3D:
	var root := Node3D.new()
	if is_horiz:
		root.rotation.y = PI * 0.5
	var tile := GameState.TILE_SIZE
	if obs_type == "L":
		var log_m := CylinderMesh.new(); log_m.top_radius = 0.75; log_m.bottom_radius = 0.85; log_m.height = tile * 0.76
		_add(root, log_m, bark_mat, Vector3(0.0, 0.82, 0.0), Vector3(0.0, 0.0, PI * 0.5))
	elif obs_type == "V":
		var post_m := CylinderMesh.new(); post_m.top_radius = 0.40; post_m.bottom_radius = 0.52; post_m.height = 5.0
		_add(root, post_m, bark_mat, Vector3(-tile * 0.40, 2.5, 0.0))
		_add(root, post_m, bark_mat, Vector3(tile * 0.40, 2.5, 0.0))
		var beam_m := CylinderMesh.new(); beam_m.top_radius = 0.50; beam_m.bottom_radius = 0.50; beam_m.height = tile * 0.84
		_add(root, beam_m, toon_mat(Color("#2da65b")), Vector3(0.0, 3.05, 0.0), Vector3(0.0, 0.0, PI * 0.5))
	elif obs_type == "B":
		var rock_m := SphereMesh.new(); rock_m.radius = 1.95; rock_m.height = 3.6
		_add(root, rock_m, toon_mat(Color("#7a878f")), Vector3(0.0, 1.55, 0.0))
		var moss_m := SphereMesh.new(); moss_m.radius = 1.45; moss_m.height = 1.8
		_add(root, moss_m, toon_mat(Color("#5ec953")), Vector3(0.0, 2.35, 0.0))
	elif obs_type == "M":
		var mud_m := CylinderMesh.new(); mud_m.top_radius = 2.8; mud_m.bottom_radius = 3.0; mud_m.height = 0.18
		_add(root, mud_m, toon_mat(Color("#6b4423")), Vector3(0.0, 0.10, 0.0))
	return root

static func build_level(parent: Node3D, level: Dictionary, parsed: Dictionary) -> Dictionary:
	var world_root := Node3D.new()
	world_root.name = "MazeWorld"
	parent.add_child(world_root)

	var tile := GameState.TILE_SIZE
	var biome: String = level["biome_key"]
	var theme: Dictionary = level["theme"]
	var rows: int = parsed["rows"]
	var cols: int = parsed["cols"]
	var grid: Array = parsed["grid"]

	var gnd_mesh := PlaneMesh.new()
	gnd_mesh.size = Vector2(cols * tile + 260.0, rows * tile + 260.0)
	_add(world_root, gnd_mesh, toon_mat(theme["ground_color"]), Vector3(cols * tile * 0.5 - tile * 0.5, 0.0, rows * tile * 0.5 - tile * 0.5))

	var trail_mat := toon_mat(theme["trail_color"])
	var lake_mat := unshaded_alpha(Color("#19aad4" if biome == "sanjuan" else "#20c4d4", 0.88))
	var slope_mat := toon_mat(Color("#bce9ff"), Color("#1e6e9c"), 0.25)
	var bark_mat := toon_mat(theme["trunk_primary"])
	var stripe_mat := toon_mat(theme["trunk_stripe"])
	var canopy_colors: Array = theme["canopy_colors"]

	var tile_plane := PlaneMesh.new(); tile_plane.size = Vector2(tile + 0.25, tile + 0.25)
	var mound_mesh := SphereMesh.new(); mound_mesh.radius = 6.5; mound_mesh.height = 8.4
	var bush_mesh := SphereMesh.new(); bush_mesh.radius = 3.8; bush_mesh.height = 5.6
	var rock_mesh := SphereMesh.new(); rock_mesh.radius = 3.6; rock_mesh.height = 5.2
	var serac_mesh := CylinderMesh.new(); serac_mesh.top_radius = 0.2; serac_mesh.bottom_radius = 3.4; serac_mesh.height = 9.0
	var drift_mesh := CylinderMesh.new(); drift_mesh.top_radius = 0.45; drift_mesh.bottom_radius = 0.65; drift_mesh.height = 8.6

	var slope_lookup: Dictionary = {}
	for s in parsed.get("slopes", []):
		slope_lookup[s["cell"]] = s

	var hiding_spots: Array[Dictionary] = []
	var collectibles: Array[Dictionary] = []
	var obstacles: Array[Dictionary] = []
	var babies: Array[Dictionary] = []
	var nests: Dictionary = {}
	var cars: Array[Dictionary] = []
	var pedestrians: Array[Dictionary] = []
	var anim_props: Array[Dictionary] = []

	_build_backdrop(world_root, level, parsed, anim_props)

	for r in range(rows):
		var line: String = grid[r]
		for c in range(cols):
			var ch := line.substr(c, 1)
			var wx := float(c) * tile
			var wz := float(r) * tile
			var seed_val := r * 31 + c * 17 + int(level["id"]) * 7

			if ch == "~":
				_add(world_root, tile_plane, lake_mat, Vector3(wx, 0.30, wz))
				continue

			if ch == "#":
				var near_trail := false
				var near_water := false
				for off: Vector2i in [Vector2i(0, -1), Vector2i(0, 1), Vector2i(-1, 0), Vector2i(1, 0)]:
					var nr: int = r + off.y
					var nc: int = c + off.x
					if nr >= 0 and nr < rows and nc >= 0 and nc < cols:
						var nch := (grid[nr] as String).substr(nc, 1)
						if nch == "~":
							near_water = true
						elif nch != "#":
							near_trail = true
				if not near_trail and not near_water:
					continue

				var is_coast_rim := (r == 0 or c == 0)
				if biome == "sanjuan" and (is_coast_rim or near_water):
					# Natural Rocky Salish Sea Beach & Driftwood Shoreline (open to Orcas & Lighthouse!)
					_add(world_root, mound_mesh, toon_mat(Color("#d9c293")), Vector3(wx, 0.2, wz), Vector3.ZERO, Vector3(1.85, 0.25, 1.85))
					for ri in range(4):
						var a := float(ri) * TAU / 4.0 + float(seed_val % 7) * 0.2
						var rm := toon_mat(Color("#3d4954") if ri % 2 == 0 else Color("#5e6b73"))
						_add(world_root, rock_mesh, rm, Vector3(wx + cos(a) * 5.2, 0.8, wz + sin(a) * 5.2), Vector3(0.0, a, 0.0), Vector3(1.15, 0.55, 1.0))
					_add(world_root, drift_mesh, toon_mat(Color("#b8afa0")), Vector3(wx, 1.1, wz), Vector3(0.0, float(seed_val) * 0.4, PI * 0.48))
				elif biome == "chuckanut" and is_coast_rim:
					# Stratified Chuckanut Sandstone Coastal Bluffs
					for si in range(3):
						var a := float(si) * TAU / 3.0
						var sm := toon_mat(Color("#d48e4c") if si % 2 == 0 else Color("#9e5932"))
						_add(world_root, rock_mesh, sm, Vector3(wx + cos(a) * 4.5, 2.2, wz + sin(a) * 4.5), Vector3.ZERO, Vector3(1.5, 1.15, 1.35))
					var ctr := _create_seuss_evergreen(bark_mat, stripe_mat, canopy_colors[seed_val % canopy_colors.size()], seed_val, false, biome)
					(ctr["node"] as Node3D).position = Vector3(wx, 2.0, wz)
					world_root.add_child(ctr["node"])
				elif biome == "seattle":
					# Varied Angled Storybook Storefronts + Awnings + Streetlamps
					var b_cols := [Color("#2a6c7d"), Color("#c95647"), Color("#4e5d8c"), Color("#2e7d67")]
					for bi in range(2):
						var bh := 11.5 + float((seed_val + bi * 5) % 4) * 3.2
						var bm := BoxMesh.new(); bm.size = Vector3(10.5, bh, 17.5)
						_add(world_root, bm, toon_mat(b_cols[(seed_val + bi) % b_cols.size()]), Vector3(wx + (-4.4 if bi == 0 else 4.6), bh * 0.5, wz), Vector3(0.0, 0.0, 0.03 if bi == 0 else -0.03))
						var wm := BoxMesh.new(); wm.size = Vector3(10.8, bh * 0.42, 13.0)
						_add(world_root, wm, unshaded_alpha(Color("#fff3a8", 0.95)), Vector3(wx + (-4.4 if bi == 0 else 4.6), bh * 0.56, wz))
				elif biome == "enchantments":
					# Cascade Granite Crags + Golden Subalpine Larches
					_add(world_root, mound_mesh, toon_mat(Color("#6b7885")), Vector3(wx, 1.6, wz), Vector3.ZERO, Vector3(1.75, 0.95, 1.75))
					for gi in range(3):
						var a := float(gi) * TAU / 3.0
						_add(world_root, rock_mesh, toon_mat(Color("#8e9ba6")), Vector3(wx + cos(a) * 5.0, 2.6, wz + sin(a) * 5.0), Vector3.ZERO, Vector3(1.25, 1.35, 1.15))
					for ti in range(2):
						var ltr := _create_seuss_evergreen(bark_mat, stripe_mat, canopy_colors[(seed_val + ti) % canopy_colors.size()], seed_val + ti * 7, false, biome)
						(ltr["node"] as Node3D).position = Vector3(wx + (-4.0 if ti == 0 else 4.0), 2.5, wz + (-3.0 if ti == 0 else 3.5))
						world_root.add_child(ltr["node"])
				elif biome == "baker" or biome == "rainier":
					# Sculpted Snowdrifts + Glacier Blue Ice Seracs + Snow-Laden Pines
					_add(world_root, mound_mesh, toon_mat(Color("#eef8ff")), Vector3(wx, 1.8, wz), Vector3.ZERO, Vector3(1.9, 1.05, 1.9))
					var ice_m := toon_mat(Color("#7ee0ff"), Color("#1e6e9c"), 0.25)
					_add(world_root, serac_mesh, ice_m, Vector3(wx + 4.8, 4.2, wz - 3.6), Vector3(0.0, 0.0, 0.16))
					_add(world_root, rock_mesh, toon_mat(Color("#435561")), Vector3(wx - 4.8, 2.0, wz + 4.2))
					for ti in range(2):
						var ptr := _create_seuss_evergreen(bark_mat, stripe_mat, canopy_colors[(seed_val + ti) % canopy_colors.size()], seed_val + ti * 9, false, biome)
						(ptr["node"] as Node3D).position = Vector3(wx + (-4.0 if ti == 0 else 4.2), 2.2, wz + (3.2 if ti == 0 else -3.0))
						world_root.add_child(ptr["node"])
				else:
					# Impenetrable Dense Dr. Seuss PNW Forest Thicket (Grounded Evergreens + Moss Mounds + Bushes!)
					_add(world_root, mound_mesh, toon_mat(theme["wall_color"]), Vector3(wx, 1.1, wz), Vector3.ZERO, Vector3(1.88, 0.78, 1.88))
					for bi in range(4):
						var a := float(bi) * TAU / 4.0 + 0.4
						_add(world_root, bush_mesh, toon_mat(theme["wall_trim"]), Vector3(wx + cos(a) * 5.2, 2.2, wz + sin(a) * 5.2), Vector3.ZERO, Vector3(1.15, 0.95, 1.15))
					for ti in range(3):
						var ang := float(ti) * TAU / 3.0 + float(seed_val % 5) * 0.3
						var tr := _create_seuss_evergreen(bark_mat, stripe_mat, canopy_colors[(seed_val + ti) % canopy_colors.size()], seed_val + ti * 11, false, biome)
						(tr["node"] as Node3D).position = Vector3(wx + cos(ang) * 4.5, 0.8, wz + sin(ang) * 4.5)
						world_root.add_child(tr["node"])
				continue

			var is_slope := slope_lookup.has(Vector2i(c, r))
			_add(world_root, tile_plane, slope_mat if is_slope else trail_mat, Vector3(wx, 0.05, wz))

			var open_n := r > 0 and not ((grid[r - 1] as String).substr(c, 1) in ["#", "~"])
			var open_s := r < rows - 1 and not ((grid[r + 1] as String).substr(c, 1) in ["#", "~"])
			var open_w := c > 0 and not ((grid[r] as String).substr(c - 1, 1) in ["#", "~"])
			var open_e := c < cols - 1 and not ((grid[r] as String).substr(c + 1, 1) in ["#", "~"])
			var open_cnt := int(open_n) + int(open_s) + int(open_w) + int(open_e)
			var is_horiz := (open_e or open_w) and not (open_n and open_s)

			if open_cnt >= 3:
				var pad := TorusMesh.new(); pad.inner_radius = 3.2; pad.outer_radius = 4.0
				_add(world_root, pad, unshaded_alpha(Color("#fff3c4", 0.35)), Vector3(wx, 0.08, wz))

			if ch == "T":
				var ox := 7.6; var oz := 7.6
				if not open_n: ox = 0.0; oz = -7.8
				elif not open_s: ox = 0.0; oz = 7.8
				elif not open_w: ox = -7.8; oz = 0.0
				elif not open_e: ox = 7.8; oz = 0.0
				var ht := _create_seuss_evergreen(bark_mat, stripe_mat, Color("#26d99a"), seed_val, true, biome)
				var ht_node: Node3D = ht["node"]
				ht_node.position = Vector3(wx + ox, 0.0, wz + oz)
				world_root.add_child(ht_node)
				hiding_spots.append({"pos": Vector2(wx + ox, wz + oz), "trail_pos": Vector2(wx, wz), "ring": ht["ring"]})

			if ch in ["L", "V", "B", "M"]:
				var obs_node := _create_obstacle(ch, bark_mat, is_horiz)
				var lat_off := float(((seed_val % 3) - 1)) * 4.2 if (ch == "B" or ch == "M") else 0.0
				var ox := wx if is_horiz else wx + lat_off
				var oz := wz + lat_off if is_horiz else wz
				obs_node.position = Vector3(ox, 0.0, oz)
				world_root.add_child(obs_node)
				obstacles.append({"type": ch, "is_horiz": is_horiz, "pos": Vector2(ox, oz), "cooldown": 0.0})

			# PNW Foraging ('U' Blueberry Bush, 'A' Apple Tree, '.' Raspberry)
			if ch == "U" or ch == "A":
				var ftype := "blueberry" if ch == "U" else "apple"
				var f_data := _create_forage(ftype, bark_mat)
				var side_s := 4.6 if (seed_val % 2 == 0) else -4.6
				var fx := wx if is_horiz else wx + side_s
				var fz := wz + side_s if is_horiz else wz
				var fn: Node3D = f_data["node"]
				fn.position = Vector3(fx, 0.0, fz)
				world_root.add_child(fn)
				collectibles.append({
					"food_type": ftype, "pos": Vector2(fx, fz), "collected": false,
					"node": fn, "fruit": f_data["fruit"], "canopy": f_data["canopy"], "ring": f_data["ring"],
					"base_y": 0.0, "phase": float(seed_val) * 0.5,
				})
			elif ch in [".", "L", "V", "B", "M", "^", "v", ">", "<"]:
				var cnt: int = 1 if ch != "." else int(level.get("berry_density", 2))
				var lat := float(((r * 5 + c * 3) % 5) - 2) * (GameState.MAX_LATERAL * 0.36)
				for b in range(cnt):
					var along := 0.0 if cnt == 1 else (-3.4 if b == 0 else 3.4)
					var bx := wx + along if is_horiz else wx + lat
					var bz := wz + lat if is_horiz else wz + along
					var r_data := _create_forage("raspberry", bark_mat)
					var rn: Node3D = r_data["node"]
					rn.position = Vector3(bx, 1.35, bz)
					world_root.add_child(rn)
					collectibles.append({
						"food_type": "raspberry", "pos": Vector2(bx, bz), "collected": false,
						"node": rn, "fruit": rn, "canopy": null, "ring": null,
						"base_y": 1.35, "phase": float(seed_val + b) * 0.7,
					})

			if ch == "C":
				var jeep := _create_escape_jeep()
				var jn: Node3D = jeep["node"]
				jn.position = Vector3(wx, 0.0, wz)
				if open_e: jn.rotation.y = PI * 0.5
				elif open_w: jn.rotation.y = -PI * 0.5
				elif open_n: jn.rotation.y = PI
				world_root.add_child(jn)
				cars.append({"cell": Vector2i(c, r), "pos": Vector2(wx, wz), "node": jn, "radar": jeep["radar"], "beacon": jeep["beacon"]})

	# Seattle crowds!
	var crowd_n: int = int(level.get("crowd_count", 0))
	if crowd_n > 0:
		var walk_cells: Array[Vector2i] = []
		for r in range(rows):
			var line: String = grid[r]
			for c in range(cols):
				var ch := line.substr(c, 1)
				if ch != "#" and ch != "~" and ch != "S":
					walk_cells.append(Vector2i(c, r))
		for i in range(mini(crowd_n, walk_cells.size())):
			var wc := walk_cells[(i * 7 + 3) % walk_cells.size()]
			var ped := _create_pedestrian(i)
			var pn: Node3D = ped["node"]
			var lat := float((i % 3) - 1) * 4.2
			var px := Vector2(float(wc.x) * tile + lat, float(wc.y) * tile)
			pn.position = Vector3(px.x, 0.0, px.y)
			world_root.add_child(pn)
			pedestrians.append({
				"cur_cell": wc, "next_cell": wc, "dir_idx": i % 4, "prog": 1.0,
				"lat": lat, "speed": 5.5 + float(i % 4), "pos": px, "yaw": 0.0,
				"cycle": float(i), "cooldown": 0.0, "node": pn, "leg_l": ped["leg_l"], "leg_r": ped["leg_r"],
			})

	for b_info in parsed["babies"]:
		var cell: Vector2i = b_info["cell"]; var sp: Dictionary = b_info["species"]
		var bx := float(cell.x) * tile; var bz := float(cell.y) * tile
		var mesh := create_animal_mesh(sp, false)
		mesh.position = Vector3(bx, 0.15, bz)
		var bp := CylinderMesh.new(); bp.top_radius = 0.2; bp.bottom_radius = 1.6; bp.height = 8.5
		var beacon := _add(mesh, bp, unshaded_alpha(Color("#ff66b2", 0.30)), Vector3(0.0, 4.2, 0.0))
		world_root.add_child(mesh)
		babies.append({"id": sp["id"], "species": sp, "pos": Vector2(bx, bz), "state": "waiting", "node": mesh, "beacon": beacon})

	for sp_id in parsed["nests"].keys():
		var n_info: Dictionary = parsed["nests"][sp_id]; var cell: Vector2i = n_info["cell"]; var sp: Dictionary = n_info["species"]
		var nx := float(cell.x) * tile; var nz := float(cell.y) * tile
		var ng := Node3D.new(); ng.position = Vector3(nx, 0.0, nz)
		var nr := TorusMesh.new(); nr.inner_radius = 2.4; nr.outer_radius = 3.1
		_add(ng, nr, toon_mat(Color("#a67844")), Vector3(0.0, 0.32, 0.0))
		var pp := CylinderMesh.new(); pp.top_radius = 0.45; pp.bottom_radius = 2.6; pp.height = 13.5
		var pillar := _add(ng, pp, unshaded_alpha(Color("#4dff9b", 0.24)), Vector3(0.0, 6.8, 0.0))
		var pm := create_animal_mesh(sp, true); pm.position = Vector3(0.0, 0.12, -0.45)
		ng.add_child(pm)
		world_root.add_child(ng)
		nests[sp_id] = {"id": sp_id, "species": sp, "pos": Vector2(nx, nz), "node": ng, "parent_mesh": pm, "pillar": pillar, "reunited": false}

	return {
		"root": world_root,
		"hiding_spots": hiding_spots,
		"collectibles": collectibles,
		"obstacles": obstacles,
		"babies": babies,
		"nests": nests,
		"cars": cars,
		"pedestrians": pedestrians,
		"anim_props": anim_props,
	}
