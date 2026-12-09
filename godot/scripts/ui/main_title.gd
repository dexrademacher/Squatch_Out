extends Control
## Whimsical Storybook Title Screen for Squatch Out! in Godot 4.
## Features generated Henry concept art backdrop, Play Adventure Map, Quick Run,
## Controls & Rules modal, and full Concept Art Gallery viewer.

var _gallery_modal: ColorRect
var _howto_modal: ColorRect

func _ready() -> void:
	set_anchors_preset(Control.PRESET_FULL_RECT)
	_build_ui()

func _build_ui() -> void:
	# Full-bleed concept art backdrop
	var bg := TextureRect.new()
	bg.set_anchors_preset(Control.PRESET_FULL_RECT)
	bg.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	bg.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_COVERED
	var art = load("res://assets/art/gameplay_art.jpg")
	if art:
		bg.texture = art
	add_child(bg)

	var shade := ColorRect.new()
	shade.color = Color(0.05, 0.14, 0.09, 0.52)
	shade.set_anchors_preset(Control.PRESET_FULL_RECT)
	add_child(shade)

	var center := CenterContainer.new()
	center.set_anchors_preset(Control.PRESET_FULL_RECT)
	add_child(center)

	var card := PanelContainer.new()
	card.custom_minimum_size = Vector2(680, 0)
	card.add_theme_stylebox_override("panel", GameHUD._card_style(Color(1.0, 0.97, 0.90, 0.94), Color("#2c1a0e"), 28, 4))
	center.add_child(card)

	var vb := VBoxContainer.new()
	vb.add_theme_constant_override("separation", 14)
	card.add_child(vb)

	var badge := Label.new()
	badge.text = "🐾 PACIFIC NORTHWEST STORYBOOK 3D ADVENTURE (GODOT 4)"
	badge.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	badge.add_theme_font_size_override("font_size", 14)
	badge.add_theme_color_override("font_color", Color("#1c4732"))
	vb.add_child(badge)

	var title := Label.new()
	title.text = "SQUATCH OUT!"
	title.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	title.add_theme_font_size_override("font_size", 62)
	title.add_theme_color_override("font_color", Color("#e06d20"))
	title.add_theme_color_override("font_outline_color", Color("#2c1a0e"))
	title.add_theme_constant_override("outline_size", 10)
	vb.add_child(title)

	var desc := Label.new()
	desc.text = "Bound through dense, impenetrable Dr. Seuss hedge mazes as Henry the Sasquatch!\nHold [W] to run fast, use the top minimap so you don't get lost, gather every berry & rescue baby animals — and watch out: your giant footprints leave tracks that hunters can follow! If they snap your photo, chase them down and steal their camera before they reach their jeep!"
	desc.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	desc.autowrap_mode = TextServer.AUTOWRAP_WORD
	desc.add_theme_font_size_override("font_size", 16)
	desc.add_theme_color_override("font_color", Color("#4a2e1b"))
	vb.add_child(desc)

	var row1 := HBoxContainer.new()
	row1.alignment = BoxContainer.ALIGNMENT_CENTER
	row1.add_theme_constant_override("separation", 14)
	vb.add_child(row1)

	var btn_map := GameHUD._make_btn("🗺 Open Adventure Map", Color("#ff8f33"), Color.WHITE)
	btn_map.pressed.connect(func():
		AudioSFX.play_click()
		get_tree().change_scene_to_file("res://scenes/WorldMap.tscn")
	)
	var btn_quick := GameHUD._make_btn("▶ Quick Run (Stage 1)", Color("#47e08d"))
	btn_quick.pressed.connect(func():
		AudioSFX.play_click()
		GameState.current_level_id = 1
		get_tree().change_scene_to_file("res://scenes/GameLevel.tscn")
	)
	row1.add_child(btn_map)
	row1.add_child(btn_quick)

	var row2 := HBoxContainer.new()
	row2.alignment = BoxContainer.ALIGNMENT_CENTER
	row2.add_theme_constant_override("separation", 12)
	vb.add_child(row2)

	var btn_how := GameHUD._make_btn("🎮 Controls & Rules", Color("#f5e5c4"))
	btn_how.pressed.connect(func(): AudioSFX.play_click(); _howto_modal.visible = true)
	var btn_gal := GameHUD._make_btn("🎨 Concept Art Gallery", Color("#f5e5c4"))
	btn_gal.pressed.connect(func(): AudioSFX.play_click(); _gallery_modal.visible = true)
	row2.add_child(btn_how)
	row2.add_child(btn_gal)

	_build_howto_modal()
	_build_gallery_modal()

func _build_howto_modal() -> void:
	_howto_modal = ColorRect.new()
	_howto_modal.color = Color(0.05, 0.11, 0.08, 0.78)
	_howto_modal.set_anchors_preset(Control.PRESET_FULL_RECT)
	_howto_modal.visible = false
	add_child(_howto_modal)

	var c := CenterContainer.new()
	c.set_anchors_preset(Control.PRESET_FULL_RECT)
	_howto_modal.add_child(c)

	var card := PanelContainer.new()
	card.custom_minimum_size = Vector2(640, 0)
	card.add_theme_stylebox_override("panel", GameHUD._card_style(Color("#fff7e6"), Color("#2c1a0e"), 24, 4))
	c.add_child(card)

	var vb := VBoxContainer.new()
	vb.add_theme_constant_override("separation", 12)
	card.add_child(vb)

	var h := Label.new()
	h.text = "🎮 How to Play Squatch Out!"
	h.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	h.add_theme_font_size_override("font_size", 28)
	h.add_theme_color_override("font_color", Color("#2c1a0e"))
	vb.add_child(h)

	var body := Label.new()
	body.text = "1. MANUAL FAST STRIDES: Hold [W] or [↑] to bound down walled corridors (no auto-run!). Use [A]/[D] for lanes, [Q]/[E] to turn at intersections, and [X] for an instant 180° reversal.\n\n2. BIG FEET & FOOTPRINT TRACKING: Every giant step stamps a Bigfoot footprint that hunters will actively track! Jump [Space] to leave gaps in your trail, or Hide [F] behind a glowing green Hiding Tree to vanish and recharge Stamina.\n\n3. STEAL THE CAMERA: If a hunter snaps your photo, they bolt for their Escape Jeep! Hold [W]+[Shift] and tackle them before they drive away with proof!"
	body.autowrap_mode = TextServer.AUTOWRAP_WORD
	body.add_theme_font_size_override("font_size", 15)
	body.add_theme_color_override("font_color", Color("#4a2e1b"))
	vb.add_child(body)

	var ok := GameHUD._make_btn("Got It — Let's Run!", Color("#ff8f33"), Color.WHITE)
	ok.size_flags_horizontal = Control.SIZE_SHRINK_CENTER
	ok.pressed.connect(func(): AudioSFX.play_click(); _howto_modal.visible = false)
	vb.add_child(ok)

func _build_gallery_modal() -> void:
	_gallery_modal = ColorRect.new()
	_gallery_modal.color = Color(0.05, 0.11, 0.08, 0.80)
	_gallery_modal.set_anchors_preset(Control.PRESET_FULL_RECT)
	_gallery_modal.visible = false
	add_child(_gallery_modal)

	var c := CenterContainer.new()
	c.set_anchors_preset(Control.PRESET_FULL_RECT)
	_gallery_modal.add_child(c)

	var card := PanelContainer.new()
	card.custom_minimum_size = Vector2(820, 0)
	card.add_theme_stylebox_override("panel", GameHUD._card_style(Color("#fff7e6"), Color("#2c1a0e"), 24, 4))
	c.add_child(card)

	var vb := VBoxContainer.new()
	vb.add_theme_constant_override("separation", 12)
	card.add_child(vb)

	var h := Label.new()
	h.text = "🎨 Squatch Out — Concept Art Bible"
	h.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	h.add_theme_font_size_override("font_size", 26)
	h.add_theme_color_override("font_color", Color("#2c1a0e"))
	vb.add_child(h)

	var grid := GridContainer.new()
	grid.columns = 2
	grid.add_theme_constant_override("h_separation", 12)
	grid.add_theme_constant_override("v_separation", 12)
	vb.add_child(grid)

	var items := [
		["res://assets/art/henry_sheet.jpg", "Henry the Sasquatch — 3D Character Turnaround"],
		["res://assets/art/gameplay_art.jpg", "3-Lane Whimsical Dr. Seuss Forest Maze"],
		["res://assets/art/chase_art.jpg", "Steal the Camera Before They Reach the Jeep!"],
		["res://assets/art/world_map_bg.jpg", "Angry Birds-Style 6-Biome World Map"],
	]
	for it in items:
		var box := VBoxContainer.new()
		var tr := TextureRect.new()
		tr.custom_minimum_size = Vector2(360, 195)
		tr.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
		tr.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_COVERED
		var tex = load(it[0])
		if tex:
			tr.texture = tex
		var cap := Label.new()
		cap.text = it[1]
		cap.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
		cap.add_theme_font_size_override("font_size", 13)
		cap.add_theme_color_override("font_color", Color("#2c1a0e"))
		box.add_child(tr)
		box.add_child(cap)
		grid.add_child(box)

	var close_b := GameHUD._make_btn("Close Gallery", Color("#ff8f33"), Color.WHITE)
	close_b.size_flags_horizontal = Control.SIZE_SHRINK_CENTER
	close_b.pressed.connect(func(): AudioSFX.play_click(); _gallery_modal.visible = false)
	vb.add_child(close_b)
