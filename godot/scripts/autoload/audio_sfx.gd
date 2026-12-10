extends Node
## Procedural Storybook SFX Synthesizer using Godot 4 AudioStreamGenerator.
## Zero external WAV/OGG files required — synthesizes crisp footsteps, chimes,
## camera shutters, chase pulses, and comic car horns at runtime!

const SAMPLE_RATE: float = 22050.0
var muted: bool = false

var _player: AudioStreamPlayer
var _playback: AudioStreamGeneratorPlayback
var _voices: Array[Dictionary] = []

func _ready() -> void:
	_player = AudioStreamPlayer.new()
	var gen := AudioStreamGenerator.new()
	gen.mix_rate = SAMPLE_RATE
	gen.buffer_length = 0.12
	_player.stream = gen
	_player.volume_db = -4.0
	add_child(_player)
	_player.play()
	_playback = _player.get_stream_playback() as AudioStreamGeneratorPlayback

func toggle_mute() -> bool:
	muted = not muted
	return muted

func _add_voice(freq: float, dur: float, wave: String = "triangle", vol: float = 0.22, slide_to: float = 0.0, delay: float = 0.0) -> void:
	if muted:
		return
	_voices.append({
		"freq": freq,
		"slide": slide_to if slide_to > 0.0 else freq,
		"dur": max(0.02, dur),
		"t": -delay,
		"phase": 0.0,
		"wave": wave,
		"vol": vol,
	})

func _process(_delta: float) -> void:
	if _playback == null:
		return
	var frames := _playback.get_frames_available()
	if frames <= 0:
		return
	var dt := 1.0 / SAMPLE_RATE
	for _i in range(frames):
		var mix := 0.0
		var idx := _voices.size() - 1
		while idx >= 0:
			var v: Dictionary = _voices[idx]
			v["t"] += dt
			var t: float = v["t"]
			if t >= 0.0:
				if t >= v["dur"]:
					_voices.remove_at(idx)
				else:
					var frac: float = t / v["dur"]
					var f: float = lerpf(v["freq"], v["slide"], frac)
					v["phase"] += f * dt * TAU
					var ph: float = v["phase"]
					var env: float = (1.0 - frac) * minf(1.0, t / 0.01)
					var sample := 0.0
					match v["wave"]:
						"sine":
							sample = sin(ph)
						"square":
							sample = 1.0 if sin(ph) >= 0.0 else -1.0
						"saw":
							sample = 2.0 * (fmod(ph / TAU, 1.0)) - 1.0
						_:
							sample = (2.0 / PI) * asin(sin(ph))
					mix += sample * env * v["vol"]
			idx -= 1
		mix = clampf(mix, -0.85, 0.85)
		_playback.push_frame(Vector2(mix, mix))

func play_footstep(is_sprint: bool = false) -> void:
	_add_voice(94.0 if is_sprint else 76.0, 0.1, "sine", 0.30 if is_sprint else 0.22, 34.0)

func play_berry(combo: int = 0) -> void:
	var scale := [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5]
	var f: float = scale[combo % scale.size()]
	_add_voice(f, 0.11, "sine", 0.20, f * 1.18)

func play_honey() -> void:
	var notes := [523.25, 659.25, 783.99, 1046.5]
	for i in range(notes.size()):
		_add_voice(notes[i], 0.18, "triangle", 0.22, 0.0, i * 0.065)

func play_jump() -> void:
	_add_voice(195.0, 0.18, "sine", 0.22, 520.0)

func play_slide() -> void:
	_add_voice(260.0, 0.15, "triangle", 0.15, 110.0)

func play_turn() -> void:
	_add_voice(350.0, 0.08, "triangle", 0.14, 480.0)

func play_turn_around() -> void:
	_add_voice(420.0, 0.11, "saw", 0.10, 200.0)
	_add_voice(280.0, 0.12, "triangle", 0.15, 520.0, 0.06)

func play_hide(entering: bool) -> void:
	_add_voice(320.0 if entering else 210.0, 0.12, "sine", 0.15, 190.0 if entering else 360.0)

func play_stumble() -> void:
	_add_voice(150.0, 0.22, "saw", 0.22, 68.0)

func play_baby_pickup() -> void:
	_add_voice(660.0, 0.10, "sine", 0.20, 880.0)
	_add_voice(880.0, 0.16, "sine", 0.22, 1175.0, 0.08)

func play_baby_reunion() -> void:
	var notes := [523.25, 659.25, 783.99, 1046.5, 1318.5]
	for i in range(notes.size()):
		_add_voice(notes[i], 0.24, "triangle", 0.22, 0.0, i * 0.07)

func play_track_alert() -> void:
	_add_voice(440.0, 0.08, "triangle", 0.18, 560.0)
	_add_voice(560.0, 0.12, "triangle", 0.18, 720.0, 0.08)

func play_focus_beep(progress: float) -> void:
	_add_voice(620.0 + progress * 520.0, 0.06, "square", 0.09)

func play_camera_snap() -> void:
	_add_voice(1100.0, 0.06, "square", 0.20, 320.0)
	_add_voice(360.0, 0.30, "saw", 0.18, 740.0, 0.06)

func play_chase_pulse() -> void:
	_add_voice(110.0, 0.14, "triangle", 0.22, 74.0)

func play_camera_steal() -> void:
	var notes := [392.0, 523.25, 659.25, 783.99, 1046.5]
	for i in range(notes.size()):
		_add_voice(notes[i], 0.18, "triangle", 0.24, 0.0, i * 0.055)

func play_victory() -> void:
	var notes := [523.25, 659.25, 783.99, 659.25, 1046.5, 1318.5]
	for i in range(notes.size()):
		_add_voice(notes[i], 0.28, "triangle", 0.24, 0.0, i * 0.10)

func play_car_escape() -> void:
	_add_voice(349.23, 0.16, "saw", 0.16)
	_add_voice(440.0, 0.16, "saw", 0.16)
	_add_voice(349.23, 0.24, "saw", 0.16, 0.0, 0.22)
	_add_voice(440.0, 0.24, "saw", 0.16, 0.0, 0.22)

func play_raspberry_swipe(combo: int = 0) -> void:
	var scale := [587.33, 659.25, 783.99, 880.0, 987.77, 1174.66]
	var f: float = scale[combo % scale.size()]
	_add_voice(f, 0.11, "sine", 0.20, f * 1.24)

func play_blueberry_pluck(step: int = 0) -> void:
	var scale := [493.88, 554.37, 659.25, 739.99]
	var f: float = scale[step % scale.size()]
	_add_voice(f, 0.09, "sine", 0.19, f * 1.15)

func play_apple_climb_step() -> void:
	_add_voice(170.0, 0.08, "triangle", 0.18, 240.0)

func play_apple_crunch() -> void:
	var notes := [523.25, 659.25, 783.99, 1046.5]
	for i in range(notes.size()):
		_add_voice(notes[i], 0.18, "triangle", 0.22, 0.0, i * 0.06)

func play_snow_slide_whoosh() -> void:
	_add_voice(480.0, 0.28, "sine", 0.15, 180.0)

func play_crowd_gasp() -> void:
	_add_voice(520.0, 0.12, "triangle", 0.20, 860.0)

func play_click() -> void:
	_add_voice(540.0, 0.06, "sine", 0.14, 680.0)
