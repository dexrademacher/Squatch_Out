// Procedural Whimsical Storybook Audio Engine (Web Audio API)
// Zero external asset dependencies — crisp, warm, responsive sound effects!

export class AudioManager {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.chasePulseTimer = 0;
  }

  ensureContext() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(muted) {
    this.muted = muted;
  }

  toggleMute() {
    this.muted = !this.muted;
    return this.muted;
  }

  playTone(freq, duration = 0.14, type = 'triangle', volume = 0.16, slideTo = null, delay = 0) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playNoise(duration = 0.12, volume = 0.12, highpass = 900) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.4));
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = highpass;

    const gain = ctx.createGain();
    gain.gain.value = volume;

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start();
  }

  playBerry(combo = 0) {
    const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
    const freq = scale[combo % scale.length];
    this.playTone(freq, 0.11, 'sine', 0.14, freq * 1.18);
  }

  playHoney() {
    this.playTone(523.25, 0.12, 'triangle', 0.18, null, 0);
    this.playTone(659.25, 0.12, 'triangle', 0.18, null, 0.07);
    this.playTone(783.99, 0.16, 'triangle', 0.2, null, 0.14);
    this.playTone(1046.5, 0.28, 'sine', 0.2, null, 0.21);
  }

  playJump() {
    this.playTone(210, 0.18, 'sine', 0.16, 520);
  }

  playSlide() {
    this.playNoise(0.18, 0.11, 600);
    this.playTone(260, 0.16, 'triangle', 0.08, 120);
  }

  playTurn() {
    this.playTone(340, 0.08, 'triangle', 0.1, 460);
  }

  playTurnAround() {
    this.playNoise(0.15, 0.13, 1200);
    this.playTone(420, 0.12, 'sawtooth', 0.07, 220);
    this.playTone(280, 0.12, 'triangle', 0.1, 520, 0.08);
  }

  playHide(entering = true) {
    this.playNoise(0.16, 0.1, 1400);
    this.playTone(entering ? 320 : 220, 0.12, 'sine', 0.1, entering ? 200 : 360);
  }

  playStumble() {
    this.playTone(150, 0.22, 'sawtooth', 0.16, 70);
    this.playNoise(0.14, 0.14, 300);
  }

  playBabyPickup() {
    this.playTone(660, 0.1, 'sine', 0.16, 880, 0);
    this.playTone(880, 0.16, 'sine', 0.18, 1175, 0.09);
  }

  playBabyReunion() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.24, 'triangle', 0.16, null, idx * 0.075);
    });
  }

  playFocusBeep(progress) {
    const freq = 620 + progress * 540;
    this.playTone(freq, 0.06, 'square', 0.065);
  }

  playCameraSnap() {
    // Crisp vintage shutter snap + flash charge whine
    this.playNoise(0.08, 0.26, 1800);
    this.playTone(1100, 0.06, 'square', 0.12, 320, 0.02);
    this.playTone(360, 0.32, 'sawtooth', 0.14, 720, 0.08);
  }

  playChasePulse() {
    this.playTone(110, 0.14, 'triangle', 0.15, 75);
    this.playTone(220, 0.09, 'square', 0.05, null, 0.12);
  }

  playCameraSteal() {
    // Triumphant yoink!
    this.playNoise(0.12, 0.16, 1100);
    const notes = [392, 523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      this.playTone(n, 0.18, 'triangle', 0.19, null, i * 0.055);
    });
  }

  playVictory() {
    const notes = [523.25, 659.25, 783.99, 659.25, 1046.5, 1318.5];
    notes.forEach((n, i) => {
      this.playTone(n, 0.28, 'triangle', 0.18, null, i * 0.11);
    });
  }

  playCarEscape() {
    // Comic car horn HONK-HONK + rev down
    this.playTone(349.23, 0.16, 'sawtooth', 0.15, null, 0);
    this.playTone(440.0, 0.16, 'sawtooth', 0.15, null, 0);
    this.playTone(349.23, 0.24, 'sawtooth', 0.15, null, 0.22);
    this.playTone(440.0, 0.24, 'sawtooth', 0.15, null, 0.22);
    this.playTone(180, 0.55, 'sawtooth', 0.14, 90, 0.5);
  }

  playFootstep(isSprint = false) {
    this.playTone(isSprint ? 94 : 76, 0.1, 'sine', isSprint ? 0.2 : 0.14, 34);
  }

  playTrackAlert() {
    this.playTone(440, 0.08, 'triangle', 0.13, 560);
    this.playTone(560, 0.11, 'triangle', 0.13, 720, 0.08);
  }

  playRaspberrySwipe(combo = 0) {
    const scale = [587.33, 659.25, 783.99, 880.0, 987.77, 1174.66];
    const freq = scale[combo % scale.length];
    this.playNoise(0.08, 0.09, 1600);
    this.playTone(freq, 0.11, 'sine', 0.15, freq * 1.24);
  }

  playBlueberryPluck(step = 0) {
    const scale = [493.88, 554.37, 659.25, 739.99];
    const f = scale[step % scale.length];
    this.playTone(f, 0.09, 'sine', 0.14, f * 1.15);
  }

  playAppleClimbStep() {
    this.playTone(170, 0.075, 'triangle', 0.14, 240);
    this.playNoise(0.05, 0.07, 900);
  }

  playAppleCrunch() {
    this.playNoise(0.11, 0.16, 1300);
    this.playTone(523.25, 0.12, 'triangle', 0.18, null, 0);
    this.playTone(659.25, 0.12, 'triangle', 0.18, null, 0.06);
    this.playTone(783.99, 0.16, 'triangle', 0.18, null, 0.12);
    this.playTone(1046.5, 0.25, 'sine', 0.2, null, 0.18);
  }

  playSnowSlideWhoosh() {
    this.playNoise(0.32, 0.16, 2000);
    this.playTone(480, 0.28, 'sine', 0.11, 180);
  }

  playCrowdGasp() {
    this.playTone(520, 0.12, 'triangle', 0.16, 860);
    this.playTone(410, 0.1, 'sine', 0.12, 620, 0.06);
  }

  playClick() {
    this.playTone(540, 0.06, 'sine', 0.1, 680);
  }
}
