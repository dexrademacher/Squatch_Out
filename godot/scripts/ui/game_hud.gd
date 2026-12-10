class_name GameHUD
extends CanvasLayer
## Complete Storybook Gameplay HUD for Squatch Out! in Godot 4:
## Top-Left Objectives, Top-Center Semi-Transparent Minimap + Tracking/Chase Alerts,
## Camera Viewfinder + Flash + Polaroid Popup, Bottom Stamina Bar + Keycap Strip,
## and Pause / Victory / Game Over Modals.

signal resume_requested
signal restart_requested
signal next_level_requested
signal map_requested

var minimap: MinimapControl
var _minimap_panel: PanelContainer
var _stage_lbl: Label
var _metrics_lbl: Label
var _track_panel: PanelContainer
var _chase_panel: PanelContainer
var _chase_bar: ProgressBar
var _chase_lbl: Label
var _vf_panel: Control
var _vf_bar: ProgressBar
var _flash_rect: ColorRect
var _polaroid_panel: PanelContainer
var _toast_lbl: Label
var _prompt_lbl: Label
var _stamina_bar: ProgressBar
var _stamina_lbl: Label
var _mute_btn: Button

var _pause_modal: ColorRect
var _victory_modal: ColorRect
var _v_title: Label
var _v_stars: Label
var _v_stats: Label
var _v_next_btn: Button
var _over_modal: ColorRect
var _o_stats: Label

var _toast_timer: float = 0.0
var _flash_alpha: float = 0.0
var _polaroid_timer: float = 0.0
var _opacity_idx: int = 0
var _map_size_idx: int = 0
const OPACITIES := [0.78, 0.50, 0.94]
const MAP_SIZES := [Vector2(218, 174), Vector2(336, 266), Vector2(490, 380)]

func _ready() -> void:
	_build_ui()

func cycle_map_size() -> void:
	_map_size_idx = (_map_size_idx + 1) % MAP_SIZES.size()
	if minimap != null:
		minimap.custom_minimum_size = MAP_SIZES[_map_size_idx]
		minimap.queue_redraw()

static func _card_style(bg: Color, border: Color = Color("#2c1a0e"), radius: int = 14, bw: int = 3) -> StyleBoxFlat:
	var s := StyleBoxFlat.new()
	s.bg_color = bg
	s.border_color = border
	s.set_border_width_all(bw)
	s.set_corner_radius_all(radius)
	s.content_margin_left = 12
	s.content_margin_right = 12
	s.content_margin_top = 8
	s.content_margin_bottom = 8
	return s

static func _make_btn(text: String, bg: Color, fg: Color = Color("#2c1a0e")) -> Button:
	var b := Button.new()
	b.text = text
	b.add_theme_font_size_override("font_size", 16)
	b.add_theme_color_override("font_color", fg)
	b.add_theme_stylebox_override("normal", _card_style(bg, Color("#2c1a0e"), 12, 3))
	b.add_theme_stylebox_override("hover", _card_style(bg.lightened(0.08), Color("#2c1a0e"), 12, 3))
	b.add_theme_stylebox_override("pressed", _card_style(bg.darkened(0.1), Color("#2c1a0e"), 12, 3))
	return b

func _build_ui() -> void:
	# Full-screen Camera Flash
	_flash_rect = ColorRect.new()
	_flash_rect.color = Color(1, 1, 1, 0)
	_flash_rect.set_anchors_preset(Control.PRESET_FULL_RECT)
	_flash_rect.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(_flash_rect)

	# Camera Viewfinder Alert
	_vf_panel = Control.new()
	_vf_panel.set_anchors_preset(Control.PRESET_FULL_RECT)
	_vf_panel.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_vf_panel.visible = false
	add_child(_vf_panel)

	var vf_box := PanelContainer.new()
	vf_box.add_theme_stylebox_override("panel", _card_style(Color(0.12, 0.04, 0.04, 0.88), Color("#ff4747"), 12, 3))
	vf_box.anchor_left = 0.5; vf_box.anchor_right = 0.5
	vf_box.anchor_top = 0.42; vf_box.anchor_bottom = 0.42
	vf_box.offset_left = -165; vf_box.offset_right = 165
	vf_box.offset_top = -34; vf_box.offset_bottom = 34
	_vf_panel.add_child(vf_box)
	var vf_vb := VBoxContainer.new()
	vf_box.add_child(vf_vb)
	var vf_lbl := Label.new()
	vf_lbl.text = "📸 HUNTER FOCUSING! HIDE [F] OR TURN AWAY!"
	vf_lbl.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	vf_lbl.add_theme_color_override("font_color", Color("#ffe375"))
	vf_vb.add_child(vf_lbl)
	_vf_bar = ProgressBar.new()
	_vf_bar.show_percentage = false
	_vf_bar.custom_minimum_size = Vector2(280, 14)
	vf_vb.add_child(_vf_bar)

	# Polaroid Popup ("I GOT BIGFOOT!")
	_polaroid_panel = PanelContainer.new()
	_polaroid_panel.add_theme_stylebox_override("panel", _card_style(Color("#fffdf8"), Color("#2c1a0e"), 10, 3))
	_polaroid_panel.anchor_left = 1.0; _polaroid_panel.anchor_right = 1.0
	_polaroid_panel.offset_left = -225; _polaroid_panel.offset_right = -18
	_polaroid_panel.offset_top = 74; _polaroid_panel.offset_bottom = 228
	_polaroid_panel.visible = false
	add_child(_polaroid_panel)
	var pol_vb := VBoxContainer.new()
	_polaroid_panel.add_child(pol_vb)
	var pol_img := TextureRect.new()
	pol_img.custom_minimum_size = Vector2(180, 102)
	pol_img.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	pol_img.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_COVERED
	var chase_tex = load("res://assets/art/chase_art.jpg")
	if chase_tex:
		pol_img.texture = chase_tex
	pol_vb.add_child(pol_img)
	var pol_cap := Label.new()
	pol_cap.text = "📸 SNAP! STEAL THE CAMERA!"
	pol_cap.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	pol_cap.add_theme_color_override("font_color", Color("#d92626"))
	pol_cap.add_theme_font_size_override("font_size", 12)
	pol_vb.add_child(pol_cap)

	# TOP-LEFT Objectives Card
	var tl := PanelContainer.new()
	tl.add_theme_stylebox_override("panel", _card_style(Color(1.0, 0.97, 0.90, 0.90), Color("#2c1a0e"), 16, 3))
	tl.position = Vector2(14, 12)
	add_child(tl)
	var tl_vb := VBoxContainer.new()
	tl.add_child(tl_vb)
	_stage_lbl = Label.new()
	_stage_lbl.text = "Stage 1: Whispering Tuft Trail"
	_stage_lbl.add_theme_color_override("font_color", Color("#1c4732"))
	_stage_lbl.add_theme_font_size_override("font_size", 15)
	tl_vb.add_child(_stage_lbl)
	_metrics_lbl = Label.new()
	_metrics_lbl.text = "🫐 0/0   🐾 0/0   ⭐ 0   ⏱ 0:00"
	_metrics_lbl.add_theme_color_override("font_color", Color("#2c1a0e"))
	_metrics_lbl.add_theme_font_size_override("font_size", 14)
	tl_vb.add_child(_metrics_lbl)

	# TOP-CENTER Expandable Semi-Transparent Minimap + Tracking / Chase Banners
	var tc := VBoxContainer.new()
	tc.anchor_left = 0.5; tc.anchor_right = 0.5
	tc.offset_left = -260; tc.offset_right = 260
	tc.offset_top = 10
	tc.alignment = BoxContainer.ALIGNMENT_CENTER
	tc.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(tc)

	_minimap_panel = PanelContainer.new()
	_minimap_panel.add_theme_stylebox_override("panel", _card_style(Color(0.07, 0.16, 0.11, 0.65), Color(1.0, 0.95, 0.81, 0.78), 16, 2))
	_minimap_panel.modulate.a = OPACITIES[0]
	_minimap_panel.size_flags_horizontal = Control.SIZE_SHRINK_CENTER
	tc.add_child(_minimap_panel)
	var mm_vb := VBoxContainer.new()
	_minimap_panel.add_child(mm_vb)
	minimap = MinimapControl.new()
	minimap.custom_minimum_size = Vector2(218, 174)
	mm_vb.add_child(minimap)
	var leg := Label.new()
	leg.text = "🦧Henry  🔴Rasp  🔵Blue  🍎Apple  🟡Baby  🔴Hunter  🚙Jeep"
	leg.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	leg.add_theme_font_size_override("font_size", 10)
	leg.add_theme_color_override("font_color", Color("#fff7e6"))
	mm_vb.add_child(leg)

	_track_panel = PanelContainer.new()
	_track_panel.add_theme_stylebox_override("panel", _card_style(Color(0.84, 0.50, 0.07, 0.94), Color("#fff0a8"), 99, 2))
	_track_panel.visible = false
	tc.add_child(_track_panel)
	var tr_lbl := Label.new()
	tr_lbl.text = "👣 HUNTER TRACKING FOOTPRINTS! Jump [Space] or Hide [F]!"
	tr_lbl.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	tr_lbl.add_theme_font_size_override("font_size", 12)
	tr_lbl.add_theme_color_override("font_color", Color.WHITE)
	_track_panel.add_child(tr_lbl)

	_chase_panel = PanelContainer.new()
	_chase_panel.add_theme_stylebox_override("panel", _card_style(Color(0.76, 0.10, 0.10, 0.94), Color("#ffe14d"), 14, 3))
	_chase_panel.visible = false
	tc.add_child(_chase_panel)
	var ch_vb := VBoxContainer.new()
	_chase_panel.add_child(ch_vb)
	var ch_ttl := Label.new()
	ch_ttl.text = "🚨 PHOTO SNAPPED! STEAL THE CAMERA BEFORE THE JEEP!"
	ch_ttl.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	ch_ttl.add_theme_font_size_override("font_size", 12)
	ch_ttl.add_theme_color_override("font_color", Color("#fff399"))
	ch_vb.add_child(ch_ttl)
	_chase_bar = ProgressBar.new()
	_chase_bar.show_percentage = false
	_chase_bar.custom_minimum_size = Vector2(300, 12)
	ch_vb.add_child(_chase_bar)
	_chase_lbl = Label.new()
	_chase_lbl.text = "Hold [W]+[SHIFT] & tackle hunter!"
	_chase_lbl.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_chase_lbl.add_theme_font_size_override("font_size", 12)
	_chase_lbl.add_theme_color_override("font_color", Color.WHITE)
	ch_vb.add_child(_chase_lbl)

	# TOP-RIGHT Quick Action Buttons
	var tr_hb := HBoxContainer.new()
	tr_hb.anchor_left = 1.0; tr_hb.anchor_right = 1.0
	tr_hb.offset_left = -224; tr_hb.offset_right = -14
	tr_hb.offset_top = 12
	add_child(tr_hb)

	var sz_btn := _make_btn("🔍", Color("#fff7e6"))
	sz_btn.pressed.connect(func():
		AudioSFX.play_click()
		cycle_map_size()
	)
	_mute_btn = _make_btn("🔊", Color("#fff7e6"))
	_mute_btn.pressed.connect(func():
		var m := AudioSFX.toggle_mute()
		_mute_btn.text = "🔇" if m else "🔊"
	)
	var op_btn := _make_btn("🌓", Color("#fff7e6"))
	op_btn.pressed.connect(func():
		AudioSFX.play_click()
		_opacity_idx = (_opacity_idx + 1) % OPACITIES.size()
		_minimap_panel.modulate.a = OPACITIES[_opacity_idx]
	)
	var pause_btn := _make_btn("⏸", Color("#fff7e6"))
	pause_btn.pressed.connect(func():
		AudioSFX.play_click()
		show_pause(true)
	)
	tr_hb.add_child(sz_btn)
	tr_hb.add_child(op_btn)
	tr_hb.add_child(_mute_btn)
	tr_hb.add_child(pause_btn)

	# BOTTOM-CENTER Stamina Bar, Prompts, Toast, & Controls Strip
	var bot := VBoxContainer.new()
	bot.anchor_left = 0.5; bot.anchor_right = 0.5
	bot.anchor_top = 1.0; bot.anchor_bottom = 1.0
	bot.offset_left = -460; bot.offset_right = 460
	bot.offset_top = -145; bot.offset_bottom = -10
	bot.alignment = BoxContainer.ALIGNMENT_END
	bot.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(bot)

	_toast_lbl = Label.new()
	_toast_lbl.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_toast_lbl.add_theme_font_size_override("font_size", 15)
	_toast_lbl.add_theme_color_override("font_color", Color("#fff7e6"))
	_toast_lbl.add_theme_color_override("font_outline_color", Color("#2c1a0e"))
	_toast_lbl.add_theme_constant_override("outline_size", 5)
	bot.add_child(_toast_lbl)

	_prompt_lbl = Label.new()
	_prompt_lbl.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_prompt_lbl.add_theme_font_size_override("font_size", 14)
	_prompt_lbl.add_theme_color_override("font_color", Color("#ffe066"))
	_prompt_lbl.add_theme_color_override("font_outline_color", Color("#2c1a0e"))
	_prompt_lbl.add_theme_constant_override("outline_size", 5)
	bot.add_child(_prompt_lbl)

	var stam_card := PanelContainer.new()
	stam_card.add_theme_stylebox_override("panel", _card_style(Color(1.0, 0.97, 0.90, 0.92), Color("#2c1a0e"), 14, 3))
	stam_card.size_flags_horizontal = Control.SIZE_SHRINK_CENTER
	bot.add_child(stam_card)
	var s_vb := VBoxContainer.new()
	stam_card.add_child(s_vb)
	_stamina_bar = ProgressBar.new()
	_stamina_bar.show_percentage = false
	_stamina_bar.custom_minimum_size = Vector2(400, 14)
	_stamina_bar.value = 100.0
	s_vb.add_child(_stamina_bar)
	_stamina_lbl = Label.new()
	_stamina_lbl.text = "⚡ STAMINA 100% — Hold [W] Run, [A/D] Glide"
	_stamina_lbl.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_stamina_lbl.add_theme_font_size_override("font_size", 12)
	_stamina_lbl.add_theme_color_override("font_color", Color("#2c1a0e"))
	s_vb.add_child(_stamina_lbl)

	var keys_lbl := Label.new()
	keys_lbl.text = "[W/↑] Run  [A/D] Glide  [Space] Jump  [S] Slide  [Q/E] Turn  [X] 180°  [F] Hide  [M] Map Size  [Shift] Sprint"
	keys_lbl.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	keys_lbl.add_theme_font_size_override("font_size", 12)
	keys_lbl.add_theme_color_override("font_color", Color("#fff7e6"))
	keys_lbl.add_theme_color_override("font_outline_color", Color("#2c1a0e"))
	keys_lbl.add_theme_constant_override("outline_size", 4)
	bot.add_child(keys_lbl)

	_build_modals()

func _make_modal_shell(title_text: String) -> Dictionary:
	var bg := ColorRect.new()
	bg.color = Color(0.05, 0.11, 0.08, 0.76)
	bg.set_anchors_preset(Control.PRESET_FULL_RECT)
	bg.visible = false
	add_child(bg)

	var center := CenterContainer.new()
	center.set_anchors_preset(Control.PRESET_FULL_RECT)
	bg.add_child(center)

	var card := PanelContainer.new()
	card.custom_minimum_size = Vector2(460, 0)
	card.add_theme_stylebox_override("panel", _card_style(Color("#fff7e6"), Color("#2c1a0e"), 24, 4))
	center.add_child(card)

	var vb := VBoxContainer.new()
	vb.add_theme_constant_override("separation", 12)
	card.add_child(vb)

	var title := Label.new()
	title.text = title_text
	title.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	title.add_theme_font_size_override("font_size", 28)
	title.add_theme_color_override("font_color", Color("#2c1a0e"))
	vb.add_child(title)

	return {"bg": bg, "vb": vb, "title": title}

func _build_modals() -> void:
	# PAUSE MODAL
	var p := _make_modal_shell("⏸ Trail Paused")
	_pause_modal = p["bg"]
	var p_info := Label.new()
	p_info.text = "[W/↑] Bound Forward (No Auto-Run!)\n[Shift+W] Bigfoot Sprint\n[A/D] Switch Lanes   [Space] Jump & Break Prints\n[S] Slide   [Q/E] Turn L/R   [X] 180°   [F] Hide Tree"
	p_info.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	p_info.add_theme_color_override("font_color", Color("#4a2e1b"))
	p["vb"].add_child(p_info)
	var p_hb := HBoxContainer.new()
	p_hb.alignment = BoxContainer.ALIGNMENT_CENTER
	p["vb"].add_child(p_hb)
	var b_res := _make_btn("▶ Resume", Color("#ff8f33"), Color.WHITE)
	b_res.pressed.connect(func(): AudioSFX.play_click(); show_pause(false); resume_requested.emit())
	var b_rst := _make_btn("↻ Restart", Color("#47e08d"))
	b_rst.pressed.connect(func(): AudioSFX.play_click(); restart_requested.emit())
	var b_map := _make_btn("🗺 World Map", Color("#f5e5c4"))
	b_map.pressed.connect(func(): AudioSFX.play_click(); map_requested.emit())
	p_hb.add_child(b_res); p_hb.add_child(b_rst); p_hb.add_child(b_map)

	# VICTORY MODAL
	var v := _make_modal_shell("🌲 Stage Complete!")
	_victory_modal = v["bg"]
	_v_title = v["title"]
	_v_stars = Label.new()
	_v_stars.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_v_stars.add_theme_font_size_override("font_size", 42)
	_v_stars.add_theme_color_override("font_color", Color("#ffca28"))
	v["vb"].add_child(_v_stars)
	_v_stats = Label.new()
	_v_stats.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_v_stats.add_theme_color_override("font_color", Color("#4a2e1b"))
	v["vb"].add_child(_v_stats)
	var v_hb := HBoxContainer.new()
	v_hb.alignment = BoxContainer.ALIGNMENT_CENTER
	v["vb"].add_child(v_hb)
	_v_next_btn = _make_btn("Next Biome →", Color("#ff8f33"), Color.WHITE)
	_v_next_btn.pressed.connect(func(): AudioSFX.play_click(); next_level_requested.emit())
	var v_rep := _make_btn("↻ Replay", Color("#47e08d"))
	v_rep.pressed.connect(func(): AudioSFX.play_click(); restart_requested.emit())
	var v_map := _make_btn("🗺 World Map", Color("#f5e5c4"))
	v_map.pressed.connect(func(): AudioSFX.play_click(); map_requested.emit())
	v_hb.add_child(_v_next_btn); v_hb.add_child(v_rep); v_hb.add_child(v_map)

	# GAME OVER MODAL
	var o := _make_modal_shell("📸 SQUATCH EXPOSED!")
	_over_modal = o["bg"]
	var o_sub := Label.new()
	o_sub.text = "The hunter reached their Escape Jeep with crisp proof of Henry!\nNext time, hold [W]+[SHIFT] and tackle them to steal their camera!"
	o_sub.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	o_sub.autowrap_mode = TextServer.AUTOWRAP_WORD
	o_sub.add_theme_color_override("font_color", Color("#4a2e1b"))
	o["vb"].add_child(o_sub)
	_o_stats = Label.new()
	_o_stats.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	_o_stats.add_theme_color_override("font_color", Color("#2c1a0e"))
	o["vb"].add_child(_o_stats)
	var o_hb := HBoxContainer.new()
	o_hb.alignment = BoxContainer.ALIGNMENT_CENTER
	o["vb"].add_child(o_hb)
	var o_try := _make_btn("↻ Try Again!", Color("#ff8f33"), Color.WHITE)
	o_try.pressed.connect(func(): AudioSFX.play_click(); restart_requested.emit())
	var o_map := _make_btn("🗺 World Map", Color("#f5e5c4"))
	o_map.pressed.connect(func(): AudioSFX.play_click(); map_requested.emit())
	o_hb.add_child(o_try); o_hb.add_child(o_map)

func _process(dt: float) -> void:
	if _toast_timer > 0.0:
		_toast_timer -= dt
		if _toast_timer <= 0.0:
			_toast_lbl.text = ""
	if _flash_alpha > 0.0:
		_flash_alpha = maxf(0.0, _flash_alpha - dt * 1.6)
		_flash_rect.color.a = _flash_alpha
	if _polaroid_timer > 0.0:
		_polaroid_timer -= dt
		if _polaroid_timer <= 0.0:
			_polaroid_panel.visible = false

func show_toast(msg: String) -> void:
	_toast_lbl.text = msg
	_toast_timer = 3.0

func trigger_photo_flash() -> void:
	_flash_alpha = 0.94
	_polaroid_panel.visible = true
	_polaroid_timer = 2.6

func show_pause(show_it: bool) -> void:
	_pause_modal.visible = show_it

func show_victory(level_id: int, stars: int, score: int, elapsed: float, par_time: float, steals: int, snaps: int) -> void:
	_v_title.text = "Stage %d Complete!" % level_id
	_v_stars.text = "★".repeat(stars) + "☆".repeat(3 - stars)
	_v_stats.text = "Score: %d   |   Time: %s (Par %s)\nCameras Stolen: %d   |   Stealth: %s" % [
		score, _fmt(elapsed), _fmt(par_time), steals, "Unseen Legend!" if snaps == 0 else "%d Snap(s)" % snaps
	]
	_v_next_btn.visible = level_id < GameState.levels.size()
	_victory_modal.visible = true

func show_game_over(berries: int, berries_total: int, babies: int, babies_total: int, score: int) -> void:
	_o_stats.text = "Berries: %d / %d   |   Rescued Babies: %d / %d   |   Score: %d" % [
		berries, berries_total, babies, babies_total, score
	]
	_over_modal.visible = true

static func _fmt(sec: float) -> String:
	var m := int(sec) / 60
	var s := int(sec) % 60
	return "%d:%02d" % [m, s]

func update_hud(d: Dictionary) -> void:
	_stage_lbl.text = "Stage %d: %s" % [d["level_id"], d["level_name"]]
	_metrics_lbl.text = "🫐 %d/%d   🐾 %d/%d   ⭐ %d   ⏱ %s" % [
		d["berries"], d["berries_total"], d["babies"], d["babies_total"], d["score"], _fmt(d["elapsed"])
	]
	var st_pct: int = roundi(clampf(d["stamina"], 0.0, 100.0))
	_stamina_bar.value = float(st_pct)
	if d["winded"]:
		_stamina_lbl.text = "WINDED! Catch your breath..."
	elif d["is_hiding"]:
		_stamina_lbl.text = "🌲 HIDDEN — Recharging Stamina (%d%%)" % st_pct
	elif d["honey_boost"]:
		_stamina_lbl.text = "🍎 APPLE SPEED BOOST! (%d%%)" % st_pct
	else:
		_stamina_lbl.text = "⚡ STAMINA %d%% — Hold [W] Run, [A/D] Glide" % st_pct

	_vf_panel.visible = float(d["max_focus"]) > 0.02
	_vf_bar.value = float(d["max_focus"]) * 100.0
	_track_panel.visible = bool(d["is_tracking"])
	_chase_panel.visible = bool(d["is_chasing"])
	if d["is_chasing"]:
		_chase_bar.value = clampf(float(d["chase_progress"]) * 100.0, 0.0, 100.0)
		_chase_lbl.text = "Hunter %dm away — Hold [W]+[SHIFT] & tackle!" % int(d["hunter_dist"])

	var prompts: PackedStringArray = []
	var ft := String(d.get("forage_type", ""))
	if ft == "blueberry":
		prompts.append("🫐 Picking Blueberries... %d%% ([Space] Cancel)" % roundi(float(d.get("forage_prog", 0.0)) * 100.0))
	elif ft == "apple":
		prompts.append("🍎 Climbing Washington Apple Tree... %d%% ([Space] Jump off)" % roundi(float(d.get("forage_prog", 0.0)) * 100.0))
	if bool(d.get("is_downhill", false)):
		prompts.append("🏂 UNSTOPPABLE DOWNHILL SLIDE! Glide [A/D] & Jump [Space]!")
	elif bool(d.get("is_uphill", false)):
		prompts.append("⛰️ Steep Uphill Slowdown — Hold [Shift]!")
	if not d["is_moving"] and not d["is_hiding"] and ft == "" and float(d["elapsed"]) < 7.0:
		prompts.append("🦶 Hold [W/↑] Forward • Hold [A/D] Glide!")
	if d["is_hiding"]:
		prompts.append("🌲 HIDING BEHIND TREE — Press [F] or [W] to run!")
	elif d["near_hide"]:
		prompts.append("🌲 Press [F] to HIDE Behind Tree!")
	if int(d["queued_turn"]) == -1:
		prompts.append("↰ TURN LEFT QUEUED")
	elif int(d["queued_turn"]) == 1:
		prompts.append("↱ TURN RIGHT QUEUED")
	var carried: Array = d["carried_names"]
	if carried.size() > 0:
		prompts.append("Carrying %s → Green Parent Nest!" % ", ".join(carried))
	_prompt_lbl.text = "   •   ".join(prompts)
