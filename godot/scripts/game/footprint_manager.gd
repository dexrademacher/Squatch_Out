class_name FootprintManager
extends Node3D
## Spawns and fades giant alternating Left/Right 3D Bigfoot footprints along Henry's path.
## Sasquatch Hunters query this manager to discover and track fresh footprints!

const MAX_FOOTPRINTS: int = 75
const MAX_AGE: float = 22.0

var footprints: Array[Dictionary] = []
var _next_id: int = 1

func clear_all() -> void:
	for fp in footprints:
		if is_instance_valid(fp["node"]):
			fp["node"].queue_free()
	footprints.clear()
	_next_id = 1

func spawn_footprint(pos: Vector3, yaw: float, side: float) -> int:
	var root := Node3D.new()
	root.position = Vector3(pos.x, 0.08, pos.z)
	root.rotation.y = yaw + side * 0.12

	var sole_mat := StandardMaterial3D.new()
	sole_mat.albedo_color = Color("#5c3a1a", 0.80)
	sole_mat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	sole_mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED

	var rim_mat := StandardMaterial3D.new()
	rim_mat.albedo_color = Color("#ffcf7d", 0.55)
	rim_mat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	rim_mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED

	# Giant Bigfoot oval sole
	var sole_mesh := CylinderMesh.new()
	sole_mesh.top_radius = 0.72
	sole_mesh.bottom_radius = 0.72
	sole_mesh.height = 0.03
	var sole := MeshInstance3D.new()
	sole.mesh = sole_mesh
	sole.material_override = sole_mat
	sole.scale = Vector3(0.82, 1.0, 1.38)
	root.add_child(sole)

	# Subtle warm rim
	var rim_mesh := CylinderMesh.new()
	rim_mesh.top_radius = 0.84
	rim_mesh.bottom_radius = 0.84
	rim_mesh.height = 0.02
	var rim := MeshInstance3D.new()
	rim.mesh = rim_mesh
	rim.material_override = rim_mat
	rim.position.y = -0.008
	rim.scale = Vector3(0.82, 1.0, 1.38)
	root.add_child(rim)

	# 5 Bigfoot toe prints forward of the sole
	var toe_mesh := CylinderMesh.new()
	toe_mesh.top_radius = 0.15
	toe_mesh.bottom_radius = 0.15
	toe_mesh.height = 0.03
	for ti in range(-2, 3):
		var toe := MeshInstance3D.new()
		toe.mesh = toe_mesh
		toe.material_override = sole_mat
		toe.position = Vector3(float(ti) * 0.22, 0.005, 1.08 + (0.12 if ti == 0 else 0.0))
		root.add_child(toe)

	add_child(root)
	var fp_id := _next_id
	footprints.append({
		"id": fp_id,
		"pos": Vector2(pos.x, pos.z),
		"age": 0.0,
		"max_age": MAX_AGE,
		"node": root,
		"sole_mat": sole_mat,
		"rim_mat": rim_mat,
	})
	_next_id += 1

	if footprints.size() > MAX_FOOTPRINTS:
		var old: Dictionary = footprints.pop_front()
		if is_instance_valid(old["node"]):
			old["node"].queue_free()
	return fp_id

func tick(dt: float) -> void:
	var i := footprints.size() - 1
	while i >= 0:
		var fp: Dictionary = footprints[i]
		fp["age"] += dt
		if fp["age"] >= fp["max_age"]:
			if is_instance_valid(fp["node"]):
				fp["node"].queue_free()
			footprints.remove_at(i)
		else:
			var alpha: float = maxf(0.0, 1.0 - fp["age"] / fp["max_age"])
			(fp["sole_mat"] as StandardMaterial3D).albedo_color.a = 0.80 * alpha
			(fp["rim_mat"] as StandardMaterial3D).albedo_color.a = 0.55 * alpha
		i -= 1
