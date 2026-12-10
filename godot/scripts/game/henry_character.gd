class_name HenryCharacter
extends Node3D
## Articulated 3D Henry the Sasquatch — styled after the Google Drive animation frames:
## burnt-orange shaggy fur, windswept spiky fur tufts, bulging white cartoon eyes,
## wide friendly peach-tan snout, extra-long swinging gangly arms, and GIANT Bigfoot feet!

const MESHY_GLB_PATH := "res://assets/models/henry_sasquatch.glb"

var body_pivot: Node3D
var torso: Node3D
var head: Node3D
var arm_l: Node3D
var arm_r: Node3D
var leg_l: Node3D
var leg_r: Node3D
var carry_anchor: Node3D

var is_glb: bool = false
var anim_player: AnimationPlayer = null
var glb_root: Node3D = null
var _cur_anim: String = ""

func _ready() -> void:
	_build_model()

static func _toon_mat(col: Color, roughness: float = 0.82) -> StandardMaterial3D:
	var m := StandardMaterial3D.new()
	m.albedo_color = col
	m.roughness = roughness
	m.diffuse_mode = BaseMaterial3D.DIFFUSE_TOON
	m.specular_mode = BaseMaterial3D.SPECULAR_TOON
	return m

func _add_mesh(parent: Node3D, mesh: Mesh, mat: Material, pos: Vector3 = Vector3.ZERO, rot: Vector3 = Vector3.ZERO, scl: Vector3 = Vector3.ONE) -> MeshInstance3D:
	var mi := MeshInstance3D.new()
	mi.mesh = mesh
	mi.material_override = mat
	mi.position = pos
	mi.rotation = rot
	mi.scale = scl
	parent.add_child(mi)
	return mi

func _find_anim_player(node: Node) -> AnimationPlayer:
	if node is AnimationPlayer:
		return node as AnimationPlayer
	for child in node.get_children():
		var found := _find_anim_player(child)
		if found != null:
			return found
	return null

func _build_model() -> void:
	body_pivot = Node3D.new()
	add_child(body_pivot)

	# Anchor on Henry's back/shoulder for rescued baby forest animals
	carry_anchor = Node3D.new()
	carry_anchor.position = Vector3(0.0, 2.95, -0.75)
	body_pivot.add_child(carry_anchor)

	if ResourceLoader.exists(MESHY_GLB_PATH):
		var packed := load(MESHY_GLB_PATH) as PackedScene
		if packed != null:
			glb_root = packed.instantiate() as Node3D
			if glb_root != null:
				glb_root.scale = Vector3(2.55, 2.55, 2.55)
				body_pivot.add_child(glb_root)
				anim_player = _find_anim_player(glb_root)
				if anim_player != null:
					for anim_name in anim_player.get_animation_list():
						var anim := anim_player.get_animation(anim_name)
						if anim != null:
							anim.loop_mode = Animation.LOOP_LINEAR
					var start_clip := "Walking" if anim_player.has_animation("Walking") else (anim_player.get_animation_list()[0] if anim_player.get_animation_list().size() > 0 else "")
					if start_clip != "":
						anim_player.play(start_clip)
						anim_player.seek(0.25, true)
						anim_player.pause()
						_cur_anim = start_clip
				is_glb = true
				return

	var fur_orange := _toon_mat(Color("#d9782d"))
	var fur_dark := _toon_mat(Color("#a64d17"))
	var fur_ink := _toon_mat(Color("#381a0a"))
	var skin_peach := _toon_mat(Color("#edc497"))
	var eye_white := _toon_mat(Color("#ffffff"), 0.2)
	eye_white.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	var pupil_mat := _toon_mat(Color("#1b120e"), 0.2)
	pupil_mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED

	# Torso (slightly pear-shaped shaggy body)
	torso = Node3D.new()
	torso.position = Vector3(0.0, 2.45, 0.0)
	body_pivot.add_child(torso)

	var torso_mesh := CapsuleMesh.new()
	torso_mesh.radius = 0.64
	torso_mesh.height = 2.25
	_add_mesh(torso, torso_mesh, fur_orange)

	# Signature windswept spiky fur tufts along shoulders, back & sides
	var spike_mesh := CylinderMesh.new()
	spike_mesh.top_radius = 0.02
	spike_mesh.bottom_radius = 0.22
	spike_mesh.height = 0.72
	var tufts := [
		[Vector3(0.0, 0.74, -0.46), Vector3(-1.1, 0.0, 0.0)],
		[Vector3(-0.30, 0.68, -0.42), Vector3(-1.0, 0.2, 0.3)],
		[Vector3(0.30, 0.68, -0.42), Vector3(-1.0, -0.2, -0.3)],
		[Vector3(0.0, 0.44, -0.58), Vector3(-1.25, 0.0, 0.0)],
		[Vector3(-0.62, 0.12, 0.0), Vector3(0.0, 0.0, 1.3)],
		[Vector3(0.62, 0.12, 0.0), Vector3(0.0, 0.0, -1.3)],
		[Vector3(-0.58, -0.36, -0.14), Vector3(-0.3, 0.0, 1.4)],
		[Vector3(0.58, -0.36, -0.14), Vector3(-0.3, 0.0, -1.4)],
	]
	for i in range(tufts.size()):
		_add_mesh(torso, spike_mesh, fur_dark if i % 2 == 0 else fur_orange, tufts[i][0], tufts[i][1])

	# Head + crown spikes + bulging cartoon white eyes + wide peach snout
	head = Node3D.new()
	head.position = Vector3(0.0, 1.12, 0.12)
	torso.add_child(head)

	var cranium := SphereMesh.new()
	cranium.radius = 0.58
	cranium.height = 1.18
	_add_mesh(head, cranium, fur_orange)

	var head_spike := CylinderMesh.new()
	head_spike.top_radius = 0.015
	head_spike.bottom_radius = 0.17
	head_spike.height = 0.58
	var h_tufts := [
		[Vector3(0.0, 0.58, -0.08), Vector3(-0.5, 0.0, 0.0)],
		[Vector3(-0.24, 0.52, -0.14), Vector3(-0.65, 0.0, 0.35)],
		[Vector3(0.24, 0.52, -0.14), Vector3(-0.65, 0.0, -0.35)],
		[Vector3(0.0, 0.32, -0.54), Vector3(-1.3, 0.0, 0.0)],
	]
	for i in range(h_tufts.size()):
		_add_mesh(head, head_spike, fur_orange if i % 2 == 0 else fur_dark, h_tufts[i][0], h_tufts[i][1])

	# Wide friendly peach-tan snout (facing +Z local forward)
	var snout := SphereMesh.new()
	snout.radius = 0.36
	snout.height = 0.72
	_add_mesh(head, snout, skin_peach, Vector3(0.0, -0.12, 0.44), Vector3.ZERO, Vector3(1.18, 0.78, 0.85))

	# Bulging white cartoon eyes & pupils
	var eye_m := SphereMesh.new()
	eye_m.radius = 0.17
	eye_m.height = 0.34
	var pup_m := SphereMesh.new()
	pup_m.radius = 0.075
	pup_m.height = 0.15
	_add_mesh(head, eye_m, eye_white, Vector3(-0.18, 0.17, 0.48), Vector3.ZERO, Vector3(0.95, 1.18, 0.75))
	_add_mesh(head, eye_m, eye_white, Vector3(0.18, 0.17, 0.48), Vector3.ZERO, Vector3(0.95, 1.18, 0.75))
	_add_mesh(head, pup_m, pupil_mat, Vector3(-0.17, 0.17, 0.61))
	_add_mesh(head, pup_m, pupil_mat, Vector3(0.17, 0.17, 0.61))

	var brow := BoxMesh.new()
	brow.size = Vector3(0.24, 0.07, 0.09)
	_add_mesh(head, brow, fur_ink, Vector3(-0.19, 0.35, 0.50), Vector3(0.0, 0.0, 0.15))
	_add_mesh(head, brow, fur_ink, Vector3(0.19, 0.35, 0.50), Vector3(0.0, 0.0, -0.15))

	# Extra-long gangly arms + peach paddle hands
	arm_l = _build_arm(-1.0, fur_orange, fur_dark, skin_peach)
	arm_r = _build_arm(1.0, fur_orange, fur_dark, skin_peach)
	torso.add_child(arm_l)
	torso.add_child(arm_r)

	# Long shaggy legs + GIANT SWEEPING BIGFOOT FEET!
	leg_l = _build_leg(-1.0, fur_orange, fur_dark, skin_peach)
	leg_r = _build_leg(1.0, fur_orange, fur_dark, skin_peach)
	body_pivot.add_child(leg_l)
	body_pivot.add_child(leg_r)

func _build_arm(side: float, fur_orange: Material, fur_dark: Material, skin_peach: Material) -> Node3D:
	var pivot := Node3D.new()
	pivot.position = Vector3(side * 0.78, 0.58, 0.0)
	var upper := CapsuleMesh.new()
	upper.radius = 0.18
	upper.height = 1.95
	_add_mesh(pivot, upper, fur_orange, Vector3(side * 0.08, -0.95, 0.05), Vector3(-0.12, 0.0, 0.0))

	var sp := CylinderMesh.new()
	sp.top_radius = 0.015
	sp.bottom_radius = 0.13
	sp.height = 0.44
	_add_mesh(pivot, sp, fur_dark, Vector3(side * 0.25, -0.92, -0.08), Vector3(0.0, 0.0, -side * 1.15))

	var hand := BoxMesh.new()
	hand.size = Vector3(0.36, 0.42, 0.26)
	_add_mesh(pivot, hand, skin_peach, Vector3(side * 0.14, -1.96, 0.16))
	return pivot

func _build_leg(side: float, fur_orange: Material, fur_dark: Material, skin_peach: Material) -> Node3D:
	var pivot := Node3D.new()
	pivot.position = Vector3(side * 0.38, 1.56, 0.0)
	var leg := CapsuleMesh.new()
	leg.radius = 0.20
	leg.height = 1.60
	_add_mesh(pivot, leg, fur_orange, Vector3(0.0, -0.72, 0.0))

	var sp := CylinderMesh.new()
	sp.top_radius = 0.015
	sp.bottom_radius = 0.14
	sp.height = 0.42
	_add_mesh(pivot, sp, fur_dark, Vector3(side * 0.22, -0.78, -0.10), Vector3(0.0, 0.0, -side * 1.2))

	# GIANT emphasized Bigfoot foot + padded peach sole + 5 distinct big toes!
	var foot := BoxMesh.new()
	foot.size = Vector3(0.72, 0.30, 1.56)
	_add_mesh(pivot, foot, fur_orange, Vector3(0.0, -1.44, 0.44))

	var sole := BoxMesh.new()
	sole.size = Vector3(0.64, 0.09, 1.40)
	_add_mesh(pivot, sole, skin_peach, Vector3(0.0, -1.58, 0.46))

	var toe_m := SphereMesh.new()
	toe_m.radius = 0.115
	toe_m.height = 0.23
	for ti in range(-2, 3):
		var z_off := 1.24 + (0.08 if ti == 0 else 0.0)
		_add_mesh(pivot, toe_m, skin_peach, Vector3(float(ti) * 0.14, -1.48, z_off))
	return pivot

func _play_anim(clip_name: String, speed: float = 1.0) -> void:
	if anim_player == null:
		return
	var target := clip_name
	if not anim_player.has_animation(target):
		var list := anim_player.get_animation_list()
		if list.is_empty():
			return
		target = list[0]
	if _cur_anim != target or not anim_player.is_playing():
		anim_player.play(target, 0.18, speed)
		_cur_anim = target
	else:
		anim_player.speed_scale = speed

func update_animation(dt: float, is_moving: bool, is_sprinting: bool, is_jumping: bool, is_sliding: bool, is_hiding: bool, stumble_timer: float, run_cycle: float, lateral_tilt: float = 0.0, forage_type: String = "", forage_prog: float = 0.0, is_downhill: bool = false, is_uphill: bool = false, swipe_timer: float = 0.0) -> void:
	if is_glb and anim_player != null:
		if forage_type != "":
			anim_player.pause()
			if forage_type == "blueberry":
				var osc := sin(run_cycle * 6.0 + forage_prog * 22.0)
				body_pivot.position.y = lerpf(body_pivot.position.y, -0.35 + absf(osc) * 0.12, 14.0 * dt)
				body_pivot.rotation.x = lerpf(body_pivot.rotation.x, 0.34, 14.0 * dt)
				body_pivot.rotation.y = sin(forage_prog * 18.0) * 0.18
				body_pivot.rotation.z = lerpf(body_pivot.rotation.z, 0.0, 12.0 * dt)
				body_pivot.scale = Vector3(1.0, 0.94, 1.0)
			else:
				body_pivot.position.y = lerpf(body_pivot.position.y, 0.0, 12.0 * dt)
				body_pivot.rotation.x = lerpf(body_pivot.rotation.x, -0.14 if forage_prog > 0.6 else 0.12, 12.0 * dt)
				body_pivot.rotation.y = sin(forage_prog * 40.0) * 0.22 if forage_prog > 0.6 else 0.0
				body_pivot.rotation.z = sin(forage_prog * 36.0) * 0.09
				body_pivot.scale = Vector3.ONE
			return

		if is_hiding:
			anim_player.pause()
			body_pivot.position.y = lerpf(body_pivot.position.y, -0.55, 10.0 * dt)
			body_pivot.rotation.x = lerpf(body_pivot.rotation.x, 0.20, 10.0 * dt)
			body_pivot.rotation.y = sin(run_cycle * 0.9) * 0.48
			body_pivot.rotation.z = lerpf(body_pivot.rotation.z, 0.0, 10.0 * dt)
			body_pivot.scale = Vector3(1.0, 0.88, 1.0)
			return

		if is_downhill:
			anim_player.pause()
			body_pivot.position.y = lerpf(body_pivot.position.y, -0.45, 14.0 * dt)
			body_pivot.rotation.x = lerpf(body_pivot.rotation.x, -0.24, 12.0 * dt)
			body_pivot.rotation.y = lerpf(body_pivot.rotation.y, -lateral_tilt * 0.65, 12.0 * dt)
			body_pivot.rotation.z = lerpf(body_pivot.rotation.z, lateral_tilt * 1.45, 12.0 * dt)
			body_pivot.scale = Vector3(1.0, 0.86, 1.0)
			return

		if is_sliding:
			_play_anim("Running", 0.18)
			body_pivot.position.y = lerpf(body_pivot.position.y, -1.0, 14.0 * dt)
			body_pivot.rotation.x = lerpf(body_pivot.rotation.x, -0.82, 14.0 * dt)
			body_pivot.rotation.y = lerpf(body_pivot.rotation.y, 0.0, 14.0 * dt)
			body_pivot.rotation.z = lerpf(body_pivot.rotation.z, lateral_tilt, 14.0 * dt)
			body_pivot.scale = Vector3(1.0, 0.72, 1.0)
			return

		if not is_moving and not is_jumping and absf(lateral_tilt) < 0.03:
			_play_anim("Walking", 0.0)
			anim_player.pause()
			body_pivot.position.y = lerpf(body_pivot.position.y, 0.0, 10.0 * dt)
			body_pivot.rotation.x = lerpf(body_pivot.rotation.x, 0.0, 10.0 * dt)
			body_pivot.rotation.y = lerpf(body_pivot.rotation.y, 0.42 * sin((swipe_timer / 0.36) * PI) if swipe_timer > 0.0 else 0.0, 14.0 * dt)
			body_pivot.rotation.z = lerpf(body_pivot.rotation.z, 0.0, 10.0 * dt)
			body_pivot.scale = Vector3(1.0, 1.0 + sin(run_cycle * 1.2) * 0.015, 1.0)
			return

		if is_jumping:
			_play_anim("Running", 0.35)
			body_pivot.position.y = lerpf(body_pivot.position.y, 0.0, 12.0 * dt)
			body_pivot.rotation.x = lerpf(body_pivot.rotation.x, 0.18, 12.0 * dt)
			body_pivot.rotation.y = lerpf(body_pivot.rotation.y, 0.0, 12.0 * dt)
			body_pivot.rotation.z = lerpf(body_pivot.rotation.z, lateral_tilt, 12.0 * dt)
			body_pivot.scale = Vector3.ONE
			return

		if is_sprinting:
			_play_anim("Running", 0.75 if stumble_timer > 0.0 else (0.95 if is_uphill else 1.38))
			body_pivot.rotation.x = lerpf(body_pivot.rotation.x, -0.22 if stumble_timer > 0.0 else (0.28 if is_uphill else 0.16), 12.0 * dt)
		else:
			_play_anim("Walking", 0.85 if stumble_timer > 0.0 else (1.15 if is_uphill else 1.78))
			body_pivot.rotation.x = lerpf(body_pivot.rotation.x, -0.22 if stumble_timer > 0.0 else (0.24 if is_uphill else 0.08), 12.0 * dt)

		body_pivot.position.y = lerpf(body_pivot.position.y, 0.0, 12.0 * dt)
		var swipe_yaw := sin(clampf(swipe_timer / 0.36, 0.0, 1.0) * PI) * 0.45 if swipe_timer > 0.0 else 0.0
		body_pivot.rotation.y = lerpf(body_pivot.rotation.y, -lateral_tilt * 0.45 + swipe_yaw, 14.0 * dt)
		body_pivot.rotation.z = sin(run_cycle * 4.5) * 0.2 if stumble_timer > 0.0 else lerpf(body_pivot.rotation.z, lateral_tilt, 12.0 * dt)
		body_pivot.scale = Vector3.ONE
		return

	if is_hiding:
		body_pivot.position.y = lerpf(body_pivot.position.y, -0.55, 10.0 * dt)
		body_pivot.rotation.x = lerpf(body_pivot.rotation.x, 0.25, 10.0 * dt)
		torso.rotation.y = sin(run_cycle * 0.9) * 0.45
		return

	if is_sliding:
		body_pivot.position.y = lerpf(body_pivot.position.y, -1.18, 14.0 * dt)
		body_pivot.rotation.x = lerpf(body_pivot.rotation.x, -1.1, 14.0 * dt)
		return

	var amp := 1.45 if is_sprinting else 1.18
	var sw := sin(run_cycle) * amp if is_moving else 0.0
	body_pivot.position.y = lerpf(body_pivot.position.y, absf(sin(run_cycle)) * 0.46 if is_moving else 0.0, 14.0 * dt)
	body_pivot.rotation.x = lerpf(body_pivot.rotation.x, 0.28 if is_uphill else 0.20, 12.0 * dt)
	body_pivot.rotation.z = lerpf(body_pivot.rotation.z, lateral_tilt, 12.0 * dt)
	leg_l.rotation.x = sw
	leg_r.rotation.x = -sw
	arm_l.rotation.x = -sw * 1.1
	arm_r.rotation.x = sw * 1.1
