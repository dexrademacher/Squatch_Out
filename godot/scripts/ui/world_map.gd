extends Control
## Angry Birds-Style Progressive 7-Biome World Map for Squatch Out! in Godot 4.
## Interactive wooden stump stage nodes placed across the illustrated Dr. Seuss map,
## complete with 1-3 golden stars, lock badges, Henry's frontier pin, Unlock All toggle,
## and Stage Preview sidebar!

var _selected_id: int = 1
var _map_canvas: Control
var _star_bank_lbl: Label
var _stage_title: Label
var _stage_sub: Label
var _stage_desc: Label
var _stage_stats: Label
var _play_btn: Button
var _node_buttons: Array[Button] = []

func _ready() -> void:
	_selected_id = GameState.current_level_id
	set_anchors_preset(Control.PRESET_FULL_RECT)
	_build_ui()
	_refresh_map()

func _build_ui() -> void:
	var bg := ColorRect.new()
	bg.color = Color("#133022")
	bg.set_anchors_preset(Control.PRESET_FULL_RECT)
	add_child(bg)

	var margin := MarginContainer.new()
	margin.set_anchors_preset(Control.PRESET_FULL_RECT)
	margin.add_theme_constant_override("margin_left", 18)
	margin.add_theme_constant_override("margin_right", 18)
	margin.add_theme_constant_override("margin_top", 14)
	margin.add_theme_constant_override("margin_bottom", 18)
	add_child(margin)

	var root_vb := VBoxContainer.new()
	root_vb.add_theme_constant_override("separation", 12)
	margin.add_child(root_vb)

	# TOP BAR
	var top_card := PanelContainer.new()
	top_card.add_theme_stylebox_override("panel", GameHUD._card_style(Color(1.0, 0.97, 0.90, 0.95), Color("#2c1a0e"), 18, 3))
	root_vb.add_child(top_card)
	var top_hb := HBoxContainer.new()
	top_hb.add_theme_constant_override("separation", 16)
	top_card.add_child(top_hb)

	var back_btn := GameHUD._make_btn("← Title", Color("#f5e5c4"))
	back_btn.pressed.connect(func():
		AudioSFX.play_click()
		get_tree().change_scene_to_file("res://scenes/MainTitle.tscn")
	)
	top_hb.add_child(back_btn)

	var title := Label.new()
	title.text = "🌲 Western Washington Adventure Map — 7 Regions & 20 Endangered Species!"
	title.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	title.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	title.add_theme_font_size_override("font_size", 21)
	title.add_theme_color_override("font_color", Color("#2c1a0e"))
	top_hb.add_child(title)

	var unlock_cb := CheckBox.new()
	unlock_cb.text = "Unlock All"
	unlock_cb.button_pressed = GameState.unlock_all
	unlock_cb.add_theme_color_override("font_color", Color("#1c4732"))
	unlock_cb.toggled.connect(func(on: bool):
		AudioSFX.play_click()
		GameState.unlock_all = on
		_refresh_map()
	)
	top_hb.add_child(unlock_cb)

	_star_bank_lbl = Label.new()
	_star_bank_lbl.add_theme_font_size_override("font_size", 18)
	_star_bank_lbl.add_theme_color_override("font_color", Color("#b86b00"))
	top_hb.add_child(_star_bank_lbl)

	# MAIN SPLIT: Illustrated World Map + Stage Preview Sidebar
	var split := HBoxContainer.new()
	split.size_flags_vertical = Control.SIZE_EXPAND_FILL
	split.add_theme_constant_override("separation", 16)
	root_vb.add_child(split)

	var map_panel := PanelContainer.new()
	map_panel.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	map_panel.size_flags_vertical = Control.SIZE_EXPAND_FILL
	map_panel.add_theme_stylebox_override("panel", GameHUD._card_style(Color("#234730"), Color("#2c1a0e"), 22, 4))
	split.add_child(map_panel)

	_map_canvas = Control.new()
	_map_canvas.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	_map_canvas.size_flags_vertical = Control.SIZE_EXPAND_FILL
	_map_canvas.clip_contents = true
	map_panel.add_child(_map_canvas)

	var map_bg := TextureRect.new()
	map_bg.set_anchors_preset(Control.PRESET_FULL_RECT)
	map_bg.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	map_bg.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_COVERED
	var map_tex = load("res://assets/art/world_map_bg.jpg")
	if map_tex:
		map_bg.texture = map_tex
	_map_canvas.add_child(map_bg)

	for lvl in GameState.levels:
		var pos: Vector2 = lvl["map_pos"]
		var btn := Button.new()
		btn.anchor_left = pos.x; btn.anchor_right = pos.x
		btn.anchor_top = pos.y; btn.anchor_bottom = pos.y
		btn.offset_left = -56; btn.offset_right = 56
		btn.offset_top = -38; btn.offset_bottom = 38
		btn.add_theme_font_size_override("font_size", 12)
		var lvl_id: int = int(lvl["id"])
		btn.pressed.connect(func():
			AudioSFX.play_click()
			if _selected_id == lvl_id and GameState.is_level_unlocked(lvl_id):
				_launch_level(lvl_id)
			else:
				_selected_id = lvl_id
				_refresh_map()
		)
		_map_canvas.add_child(btn)
		_node_buttons.append(btn)

	var side := PanelContainer.new()
	side.custom_minimum_size = Vector2(335, 0)
	side.add_theme_stylebox_override("panel", GameHUD._card_style(Color("#fff7e6"), Color("#2c1a0e"), 22, 4))
	split.add_child(side)

	var svb := VBoxContainer.new()
	svb.add_theme_constant_override("separation", 10)
	side.add_child(svb)

	_stage_title = Label.new()
	_stage_title.add_theme_font_size_override("font_size", 24)
	_stage_title.add_theme_color_override("font_color", Color("#2c1a0e"))
	_stage_title.autowrap_mode = TextServer.AUTOWRAP_WORD
	svb.add_child(_stage_title)

	_stage_sub = Label.new()
	_stage_sub.add_theme_font_size_override("font_size", 14)
	_stage_sub.add_theme_color_override("font_color", Color("#e06d20"))
	_stage_sub.autowrap_mode = TextServer.AUTOWRAP_WORD
	svb.add_child(_stage_sub)

	_stage_desc = Label.new()
	_stage_desc.autowrap_mode = TextServer.AUTOWRAP_WORD
	_stage_desc.add_theme_font_size_override("font_size", 13)
	_stage_desc.add_theme_color_override("font_color", Color("#4a2e1b"))
	svb.add_child(_stage_desc)

	_stage_stats = Label.new()
	_stage_stats.size_flags_vertical = Control.SIZE_EXPAND_FILL
	_stage_stats.autowrap_mode = TextServer.AUTOWRAP_WORD
	_stage_stats.add_theme_font_size_override("font_size", 13)
	_stage_stats.add_theme_color_override("font_color", Color("#2c1a0e"))
	svb.add_child(_stage_stats)

	_play_btn = GameHUD._make_btn("▶ RUN STAGE", Color("#ff8f33"), Color.WHITE)
	_play_btn.pressed.connect(func():
		AudioSFX.play_click()
		if GameState.is_level_unlocked(_selected_id):
			_launch_level(_selected_id)
	)
	svb.add_child(_play_btn)

func _refresh_map() -> void:
	_star_bank_lbl.text = "⭐ %d / %d" % [GameState.get_total_stars(), GameState.levels.size() * 3]
	var frontier := mini(GameState.levels.size(), GameState.unlocked_up_to)

	for i in range(GameState.levels.size()):
		var lvl: Dictionary = GameState.levels[i]
		var id: int = int(lvl["id"])
		var unlocked := GameState.is_level_unlocked(id)
		var stars := int(GameState.stars_by_level.get(str(id), 0))
		var star_str := "★".repeat(stars) + "☆".repeat(3 - stars)
		var pin := "🦧 " if id == frontier else ""
		var btn := _node_buttons[i]
		btn.text = "%s[%s]\n%s\n%s" % [pin, str(id) if unlocked else "🔒", star_str, lvl["name"]]
		var bg_col := Color("#e8b86d") if unlocked else Color("#80786c")
		var border_col := Color("#ffea61") if id == _selected_id else Color("#2c1a0e")
		btn.add_theme_stylebox_override("normal", GameHUD._card_style(bg_col, border_col, 16, 4 if id == _selected_id else 3))
		btn.add_theme_stylebox_override("hover", GameHUD._card_style(bg_col.lightened(0.08), Color("#ffea61"), 16, 4))
		btn.add_theme_color_override("font_color", Color("#2c1a0e") if unlocked else Color("#e6e0d5"))

	var sel := GameState.get_level(_selected_id)
	var ps := GameState.parse_level_grid(sel)
	var sp_lines := PackedStringArray()
	for b in ps["babies"]:
		var sp: Dictionary = b["species"]
		sp_lines.append("%s %s (%s)" % [sp["emoji"], sp["name"], sp["status"]])
	_stage_title.text = "Stage %d: %s" % [int(sel["id"]), sel["name"]]
	_stage_sub.text = "%s  •  %s" % [sel["subtitle"], sel["difficulty"]]
	_stage_desc.text = "%s\n\n✨ %s" % [sel["description"], sel.get("special_mechanic", "")]
	_stage_stats.text = "🐾 Endangered Wildlife:\n%s\n\n🗺 Maze: %dx%d  |  📸 Hunters: %d  |  🚙 Jeeps: %d  |  🏆 Best: %d" % [
		"\n".join(sp_lines), ps["rows"], ps["cols"], ps["hunters"].size(), ps["cars"].size(), int(GameState.best_scores.get(str(_selected_id), 0))
	]
	var can_play := GameState.is_level_unlocked(_selected_id)
	_play_btn.disabled = not can_play
	_play_btn.text = ("▶ RUN STAGE %d" % _selected_id) if can_play else "🔒 Complete Earlier Stage"

func _launch_level(level_id: int) -> void:
	GameState.current_level_id = level_id
	get_tree().change_scene_to_file("res://scenes/GameLevel.tscn")
