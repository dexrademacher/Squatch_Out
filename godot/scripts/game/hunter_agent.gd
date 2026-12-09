class_name HunterAgent
extends Node3D
## Goofy Plaid Sasquatch Hunter with oversized vintage flash camera, 3D floor Vision Cone,
## Bigfoot Footprint Tracking AI, and shortest-path Escape-to-Jeep Chase Mode!

enum State { PATROL, TRACKING, FOCUSING, FLEEING, STUNNED }

var state: int = State.PATROL
var cur_cell: Vector2i
var next_cell: Vector2i
var prog: float = 0.0
var dir_idx: int = 1
var yaw: float = 0.0
var world_pos: Vector2 = Vector2.ZERO
var focus_progress: float = 0.0
var focus_beep_cd: float = 0.0
var stun_timer: float = 0.0
var run_cycle: float = 0.0

# Footprint tracking state
var track_id: int = -1
var track_lost_timer: float = 0.0

# Escape chase state
var escape_path: Array[Vector2i] = []
var escape_idx: int = 0
var escape_total: int = 1
var target_car: Dictionary = {}

var vision_range: float = 38.0
var vision_angle: float = 0.56

# Visual nodes
var _body: Node3D
var _leg_l: MeshInstance3D
var _leg_r: MeshInstance3D
var _arms_pivot: Node3D
var _cam_glow: MeshInstance3D
var _stun_group: Node3D
var _vision_mesh: MeshInstance3D
var _vision_mat: StandardMaterial3D
var _alert_beacon: MeshInstance3D
var _alert_mat: StandardMaterial3D

func setup(start_cell: Vector2i, initial_dir: int, next_c: Vector2i, v_range: float, v_angle: float, cycle_seed: float) -> void:
	cur_cell = start_cell
	next_cell = next_c
	dir_idx = initial_dir
	vision_range = v_range
	vision_angle = v_angle
	run_cycle = cycle_seed
	world_pos = Vector2(float(start_cell.x) * GameState.TILE_SIZE, float(start_cell.y) * GameState.TILE_SIZE)
	position = Vector3(world_pos.x, 0.0, world_pos.y)
	_build_model()

func _add(parent: Node3D, mesh: Mesh, mat: Material, pos: Vector3 = Vector3.ZERO, rot: Vector3 = Vector3.ZERO) -> MeshInstance3D:
	var mi := MeshInstance3D.new()
	mi.mesh = mesh
	mi.material_override = mat
	mi.position = pos
	mi.rotation = rot
	parent.add_child(mi)
	return mi

func _build_model() -> void:
	var plaid := WorldBuilder.toon_mat(Color("#cc3028"))
	var vest := WorldBuilder.toon_mat(Color("#c5a365"))
	var pants := WorldBuilder.toon_mat(Color("#5e6b47"))
	var skin := WorldBuilder.toon_mat(Color("#f2c29b"))
	var helmet := WorldBuilder.toon_mat(Color("#d9c27e"))
	var beard := WorldBuilder.toon_mat(Color("#6e4426"))
	var cam_dark := WorldBuilder.toon_mat(Color("#323740"))
	var lens := WorldBuilder.toon_mat(Color("#73d4ff"), Color("#1e6e94"), 0.5)
	var flash_m := WorldBuilder.unshaded_alpha(Color("#fff3a8"))

	_body = Node3D.new()
	add_child(_body)

	var leg_m := CapsuleMesh.new()
	leg_m.radius = 0.18
	leg_m.height = 1.15
	_leg_l = _add(_body, leg_m, pants, Vector3(-0.26, 0.65, 0.0))
	_leg_r = _add(_body, leg_m, pants, Vector3(0.26, 0.65, 0.0))

	var torso_m := CylinderMesh.new()
	torso_m.top_radius = 0.48
	torso_m.bottom_radius = 0.40
	torso_m.height = 1.2
	_add(_body, torso_m, plaid, Vector3(0.0, 1.65, 0.0))
	var vest_m := CylinderMesh.new()
	vest_m.top_radius = 0.52
	vest_m.bottom_radius = 0.44
	vest_m.height = 1.0
	_add(_body, vest_m, vest, Vector3(0.0, 1.65, -0.02))

	# Head + Beard + Crooked Pith Helmet
	var head := Node3D.new()
	head.position = Vector3(0.0, 2.58, 0.04)
	_body.add_child(head)
	var sk := SphereMesh.new()
	sk.radius = 0.38
	sk.height = 0.76
	_add(head, sk, skin)
	var bd := SphereMesh.new()
	bd.radius = 0.27
	bd.height = 0.48
	_add(head, bd, beard, Vector3(0.0, -0.18, 0.22))
	var hm := SphereMesh.new()
	hm.radius = 0.46
	hm.height = 0.55
	_add(head, hm, helmet, Vector3(0.0, 0.32, 0.0), Vector3(0.0, 0.0, 0.12))
	var brim := CylinderMesh.new()
	brim.top_radius = 0.62
	brim.bottom_radius = 0.68
	brim.height = 0.09
	_add(head, brim, helmet, Vector3(0.0, 0.26, 0.0), Vector3(0.0, 0.0, 0.12))

	# Arms + Giant Vintage Flash Camera
	_arms_pivot = Node3D.new()
	_arms_pivot.position = Vector3(0.0, 2.02, 0.20)
	_body.add_child(_arms_pivot)

	var cam_box := BoxMesh.new()
	cam_box.size = Vector3(0.78, 0.52, 0.46)
	_add(_arms_pivot, cam_box, cam_dark, Vector3(0.0, -0.05, 0.72))
	var cam_lens := CylinderMesh.new()
	cam_lens.top_radius = 0.20
	cam_lens.bottom_radius = 0.23
	cam_lens.height = 0.42
	_add(_arms_pivot, cam_lens, lens, Vector3(0.0, -0.05, 1.05), Vector3(PI * 0.5, 0.0, 0.0))
	var f_bulb := SphereMesh.new()
	f_bulb.radius = 0.23
	f_bulb.height = 0.46
	_add(_arms_pivot, f_bulb, flash_m, Vector3(0.20, 0.54, 0.72))

	var glow_m := TorusMesh.new()
	glow_m.inner_radius = 0.50
	glow_m.outer_radius = 0.72
	_cam_glow = _add(_arms_pivot, glow_m, WorldBuilder.unshaded_alpha(Color("#ffe14d", 0.92)), Vector3(0.0, 0.36, 0.72), Vector3(PI * 0.5, 0.0, 0.0))
	_cam_glow.visible = false

	# Stunned orbiting golden stars
	_stun_group = Node3D.new()
	_stun_group.position = Vector3(0.0, 3.45, 0.0)
	_stun_group.visible = false
	_body.add_child(_stun_group)
	var star_m := SphereMesh.new()
	star_m.radius = 0.19
	star_m.height = 0.38
	var star_mat := WorldBuilder.unshaded_alpha(Color("#ffd93d"))
	for i in range(4):
		var a := float(i) * PI * 0.5
		_add(_stun_group, star_m, star_mat, Vector3(cos(a) * 0.72, 0.0, sin(a) * 0.72))

	# Alert / Tracking overhead beacon
	var bcn_m := CylinderMesh.new()
	bcn_m.top_radius = 0.36
	bcn_m.bottom_radius = 0.02
	bcn_m.height = 0.95
	_alert_mat = WorldBuilder.unshaded_alpha(Color("#ff3b3b"))
	_alert_beacon = _add(self, bcn_m, _alert_mat, Vector3(0.0, 4.35, 0.0))
	_alert_beacon.visible = false

	# Translucent 3D Floor Vision Cone (ArrayMesh wedge pointing along +Z)
	_vision_mat = WorldBuilder.unshaded_alpha(Color("#ffe066", 0.24))
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var segs := 14
	for i in range(segs):
		var a0 := -vision_angle + (float(i) / float(segs)) * (vision_angle * 2.0)
		var a1 := -vision_angle + (float(i + 1) / float(segs)) * (vision_angle * 2.0)
		st.add_vertex(Vector3(0.0, 0.14, 0.0))
		st.add_vertex(Vector3(sin(a0) * vision_range, 0.14, cos(a0) * vision_range))
		st.add_vertex(Vector3(sin(a1) * vision_range, 0.14, cos(a1) * vision_range))
	_vision_mesh = MeshInstance3D.new()
	_vision_mesh.mesh = st.commit()
	_vision_mesh.material_override = _vision_mat
	add_child(_vision_mesh)

func sync_visuals(dt: float, elapsed: float) -> void:
	position = Vector3(world_pos.x, absf(sin(run_cycle)) * 0.25 if state == State.FLEEING else 0.0, world_pos.y)
	rotation.y = yaw

	if state == State.STUNNED:
		_stun_group.visible = true
		_stun_group.rotation.y += dt * 4.5
		_vision_mesh.visible = false
		_cam_glow.visible = false
		_alert_beacon.visible = false
		_body.rotation.z = sin(elapsed * 8.0) * 0.14
		return

	_stun_group.visible = false
	_body.rotation.z = 0.0

	if state == State.FLEEING:
		_vision_mesh.visible = false
		_cam_glow.visible = true
		_cam_glow.rotation.z += dt * 6.0
		_alert_beacon.visible = true
		_alert_mat.albedo_color = Color("#ff3b3b")
		_alert_beacon.position.y = 4.35 + sin(elapsed * 12.0) * 0.28
		_arms_pivot.rotation.x = lerpf(_arms_pivot.rotation.x, -1.65, 10.0 * dt)
		_leg_l.rotation.x = sin(run_cycle) * 1.1
		_leg_r.rotation.x = -sin(run_cycle) * 1.1
		return

	_cam_glow.visible = false
	_vision_mesh.visible = true
	_arms_pivot.rotation.x = lerpf(_arms_pivot.rotation.x, 0.0, 10.0 * dt)

	if state == State.FOCUSING:
		_vision_mat.albedo_color = Color("#ff3b3b", 0.36 + sin(elapsed * 18.0) * 0.08)
		_alert_beacon.visible = true
		_alert_mat.albedo_color = Color("#ff3b3b")
	elif state == State.TRACKING:
		_vision_mat.albedo_color = Color("#ff9f1c", 0.32)
		_alert_beacon.visible = true
		_alert_mat.albedo_color = Color("#ff9f1c")
		_alert_beacon.position.y = 4.35 + sin(elapsed * 8.0) * 0.18
	else:
		_vision_mat.albedo_color = Color("#ffe066", 0.22)
		_alert_beacon.visible = false

	var leg_amp := 0.1 if state == State.FOCUSING else 0.78
	_leg_l.rotation.x = sin(run_cycle) * leg_amp
	_leg_r.rotation.x = -sin(run_cycle) * leg_amp
