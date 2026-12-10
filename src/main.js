import './styles/main.css';
import { LEVELS } from './data/levels.js';
import { AudioManager } from './game/AudioManager.js';
import { MinimapRenderer } from './game/MinimapRenderer.js';
import { GameEngine } from './game/GameEngine.js';
import { LevelMapUI } from './ui/LevelMapUI.js';
import { preloadHenryGLB, preloadMeshyLibrary } from './game/WorldBuilder.js';

const henryPreloadPromise = preloadHenryGLB().catch(() => null);
const meshyPreloadPromise = preloadMeshyLibrary().catch(() => null);

const screens = {
  title: document.getElementById('screen-title'),
  map: document.getElementById('screen-map'),
  game: document.getElementById('screen-game'),
};

const modals = {
  pause: document.getElementById('modal-pause'),
  victory: document.getElementById('modal-victory'),
  gameover: document.getElementById('modal-gameover'),
  gallery: document.getElementById('modal-gallery'),
  howto: document.getElementById('modal-howto'),
};

const hud = {
  levelName: document.getElementById('hud-level-name'),
  berries: document.getElementById('hud-berries'),
  babies: document.getElementById('hud-babies'),
  score: document.getElementById('hud-score'),
  time: document.getElementById('hud-time'),
  staminaFill: document.getElementById('hud-stamina-fill'),
  staminaLabel: document.getElementById('hud-stamina-label'),
  forageShell: document.getElementById('forage-shell'),
  forageFill: document.getElementById('forage-fill'),
  forageLabel: document.getElementById('forage-label'),
  topCenter: document.getElementById('hud-top-center'),
  minimapBox: document.getElementById('minimap-box'),
  btnMinimapExpand: document.getElementById('btn-minimap-expand'),
  trackBanner: document.getElementById('track-banner'),
  chaseBanner: document.getElementById('chase-banner'),
  chaseFill: document.getElementById('chase-bar-fill'),
  chaseDist: document.getElementById('chase-dist-label'),
  viewfinder: document.getElementById('camera-viewfinder'),
  viewfinderFill: document.getElementById('viewfinder-fill'),
  flashOverlay: document.getElementById('camera-flash'),
  polaroidPopup: document.getElementById('polaroid-popup'),
  promptArea: document.getElementById('hud-prompts'),
  toastBox: document.getElementById('hud-toast'),
  btnMute: document.getElementById('btn-hud-mute'),
  btnOpacity: document.getElementById('btn-hud-opacity'),
  btnMapSize: document.getElementById('btn-hud-mapsize'),
};

const audio = new AudioManager();
const minimapCanvas = document.getElementById('minimap-canvas');
const minimapRenderer = new MinimapRenderer(minimapCanvas);

let currentLevel = LEVELS[0];
let toastTimer = null;
let opacityStep = 0;
const opacityLevels = [0.78, 0.52, 0.94];

let mapSizeStep = 0;
const mapModes = ['compact', 'large', 'expanded'];

function applyMapSize() {
  const mode = mapModes[mapSizeStep];
  hud.topCenter.classList.remove('mode-large', 'mode-expanded');
  hud.minimapBox.classList.remove('mode-large', 'mode-expanded');
  if (mode === 'compact') {
    minimapRenderer.resize(216, 172);
    hud.btnMinimapExpand.textContent = '🔍 Large [M]';
  } else if (mode === 'large') {
    hud.topCenter.classList.add('mode-large');
    hud.minimapBox.classList.add('mode-large');
    minimapRenderer.resize(336, 266);
    hud.btnMinimapExpand.textContent = '🔍 Full [M]';
  } else {
    hud.topCenter.classList.add('mode-expanded');
    hud.minimapBox.classList.add('mode-expanded');
    const vw = Math.min(540, Math.round(window.innerWidth * 0.62));
    const vh = Math.min(410, Math.round(window.innerHeight * 0.5));
    minimapRenderer.resize(vw, vh);
    hud.btnMinimapExpand.textContent = '🔍 Compact [M]';
  }
}

let lastMapCycleTime = 0;
function cycleMapSize() {
  const now = performance.now();
  if (now - lastMapCycleTime < 150) return;
  lastMapCycleTime = now;
  mapSizeStep = (mapSizeStep + 1) % mapModes.length;
  applyMapSize();
}

window.addEventListener('resize', () => {
  if (mapModes[mapSizeStep] === 'expanded') applyMapSize();
});

function showScreen(name) {
  Object.entries(screens).forEach(([k, el]) => {
    el.classList.toggle('active', k === name);
  });
}

function closeAllModals() {
  Object.values(modals).forEach((m) => m.classList.remove('active'));
}

function showToast(msg, kind = 'info') {
  hud.toastBox.textContent = msg;
  hud.toastBox.className = `hud-toast show toast-${kind}`;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    hud.toastBox.classList.remove('show');
  }, 2900);
}

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

const gameCanvas = document.getElementById('game-canvas');
const engine = new GameEngine(gameCanvas, minimapRenderer, audio, {
  onToast: (msg, kind) => showToast(msg, kind),

  onToggleMapSize: () => {
    audio.playClick();
    cycleMapSize();
  },

  onPhotoSnapped: () => {
    hud.flashOverlay.classList.remove('flash-go');
    void hud.flashOverlay.offsetWidth;
    hud.flashOverlay.classList.add('flash-go');

    hud.polaroidPopup.classList.add('show');
    setTimeout(() => hud.polaroidPopup.classList.remove('show'), 2600);
    showToast('📸 SNAP! Hunter got your photo! Hold [W]+[Shift] & tackle them before their Jeep!', 'danger');
  },

  onCameraStolen: () => {
    showToast('🎉 YOINK! CAMERA STOLEN & PHOTO DELETED! +500 PTS!', 'good');
  },

  onTogglePause: () => {
    if (modals.victory.classList.contains('active') || modals.gameover.classList.contains('active')) return;
    const willPause = !engine.paused;
    engine.setPaused(willPause);
    modals.pause.classList.toggle('active', willPause);
  },

  onLevelComplete: (res) => {
    levelMap.recordCompletion(res.levelId, res.stars, res.score);
    document.getElementById('victory-title').textContent = `Stage ${res.levelId} Complete!`;
    document.getElementById('victory-stars').innerHTML = [1, 2, 3]
      .map((s) => `<span class="big-star ${res.stars >= s ? 'earned' : ''}">★</span>`)
      .join('');
    document.getElementById('victory-stats').innerHTML = `
      <div><span>Score</span><strong>${res.score}</strong></div>
      <div><span>Time</span><strong>${formatTime(res.elapsed)} (Par ${formatTime(res.parTime)})</strong></div>
      <div><span>Cameras Stolen</span><strong>${res.camerasStolen}</strong></div>
      <div><span>Stealth Bonus</span><strong>${res.photosTaken === 0 ? 'Unseen Legend!' : `${res.photosTaken} Snap(s)`}</strong></div>
    `;
    const nextBtn = document.getElementById('btn-victory-next');
    const hasNext = res.levelId < LEVELS.length;
    nextBtn.style.display = hasNext ? 'inline-flex' : 'none';
    modals.victory.classList.add('active');
  },

  onGameOver: (res) => {
    document.getElementById('gameover-stats').innerHTML = `
      <div><span>PNW Food</span><strong>${res.berriesCollected} / ${res.berriesTotal}</strong></div>
      <div><span>Endangered Animals Saved</span><strong>${res.babiesReunited} / ${res.babiesTotal}</strong></div>
      <div><span>Score</span><strong>${res.score}</strong></div>
    `;
    modals.gameover.classList.add('active');
  },

  onHUDUpdate: (data) => {
    hud.levelName.textContent = `Stage ${currentLevel.id}: ${data.levelName}`;
    hud.berries.textContent = `${data.berriesCollected} / ${data.berriesTotal}`;
    hud.babies.textContent = `${data.babiesReunited} / ${data.babiesTotal}`;
    hud.score.textContent = data.score;
    hud.time.textContent = formatTime(data.elapsed);

    // Timed Blueberry Pick / Apple Climb Bar
    if (data.forageAction) {
      hud.forageShell.classList.add('active');
      const fpct = Math.round(data.forageAction.progress * 100);
      hud.forageFill.style.width = `${fpct}%`;
      hud.forageFill.className = `forage-fill ${data.forageAction.type}`;
      hud.forageLabel.textContent =
        data.forageAction.type === 'apple'
          ? `🍎 Climbing Washington Apple Tree... ${fpct}% ([Space] to jump off)`
          : `🫐 Picking Evergreen Blueberries... ${fpct}% ([Space] to cancel)`;
    } else {
      hud.forageShell.classList.remove('active');
    }

    const pct = Math.max(0, Math.min(100, Math.round(data.stamina)));
    hud.staminaFill.style.width = `${pct}%`;
    hud.staminaFill.className =
      'stamina-fill' +
      (data.winded ? ' winded' : data.isHiding ? ' recharging' : data.honeyBoost ? ' boosted' : pct < 26 ? ' low' : '');
    hud.staminaLabel.textContent = data.winded
      ? 'WINDED! Catch your breath...'
      : data.isHiding
      ? `🌲 HIDDEN — Recharging Stamina (${pct}%)`
      : data.honeyBoost
      ? `🍎 APPLE SPEED BOOST! (${pct}%)`
      : `⚡ STAMINA ${pct}% — Hold [W] Run, [A/D] Glide`;

    if (data.maxFocus > 0.02) {
      hud.viewfinder.classList.add('active');
      hud.viewfinderFill.style.width = `${Math.round(data.maxFocus * 100)}%`;
    } else {
      hud.viewfinder.classList.remove('active');
    }

    if (hud.trackBanner) {
      hud.trackBanner.classList.toggle('active', !!data.isTracking);
    }

    if (data.isChasing) {
      hud.chaseBanner.classList.add('active');
      hud.chaseFill.style.width = `${Math.min(100, Math.round(data.chaseProgress * 100))}%`;
      hud.chaseDist.textContent = `Hunter ${data.hunterDist}m away — Tackle to steal camera!`;
    } else {
      hud.chaseBanner.classList.remove('active');
    }

    const prompts = [];
    if (data.isDownhillSliding) {
      prompts.push(`<span class="prompt-chip chip-slope">🏂 UNSTOPPABLE DOWNHILL SNOW SLIDE! Glide [A/D] &amp; Jump [Space]!</span>`);
    } else if (data.isUphill) {
      prompts.push(`<span class="prompt-chip chip-turn">⛰️ Steep Uphill Slowdown — Hold [Shift] to power up!</span>`);
    }
    if (data.blockedAhead && !data.forageAction) {
      const opts = [];
      if (data.canTurnLeft) opts.push('[Q] Turn Left');
      if (data.canTurnRight) opts.push('[E] Turn Right');
      opts.push('[X] Turn Around');
      prompts.push(`<span class="prompt-chip chip-turn">🧭 Corner! Press ${opts.join(' • ')}</span>`);
    } else if (!data.isMoving && !data.isHiding && !data.forageAction && data.elapsed < 7) {
      prompts.push(`<span class="prompt-chip chip-turn">🦶 Hold [W/↑] Forward • Hold [A/D] Glide Smoothly!</span>`);
    }
    if (data.isHiding) {
      prompts.push(`<span class="prompt-chip chip-safe">🌲 HIDING BEHIND TREE — Press [F] or [W] to run!</span>`);
    } else if (data.nearHideTree) {
      prompts.push(`<span class="prompt-chip chip-hide">🌲 Press [F] to HIDE Behind Tree!</span>`);
    }
    if (data.queuedTurn === -1) {
      prompts.push(`<span class="prompt-chip chip-turn">↰ TURN LEFT QUEUED</span>`);
    } else if (data.queuedTurn === 1) {
      prompts.push(`<span class="prompt-chip chip-turn">↱ TURN RIGHT QUEUED</span>`);
    }
    if (data.carriedBabies.length > 0) {
      const names = data.carriedBabies.map((s) => `${s.emoji} ${s.name}`).join(', ');
      prompts.push(`<span class="prompt-chip chip-baby">Carrying ${names} → Green Parent Nest!</span>`);
    }
    hud.promptArea.innerHTML = prompts.join('');
  },
});

let levelLaunchSeq = 0;

async function startLevel(level) {
  const launchId = ++levelLaunchSeq;
  currentLevel = level;
  if (document.activeElement && typeof document.activeElement.blur === 'function') {
    document.activeElement.blur();
  }
  closeAllModals();
  showScreen('game');
  engine.handleResize();
  applyMapSize();
  await Promise.allSettled([henryPreloadPromise, meshyPreloadPromise]);
  if (launchId !== levelLaunchSeq) return;
  engine.loadLevel(level);
  showToast(`🌲 ${level.name}: ${level.specialMechanic || 'Hold [W] to run, [A/D] to glide!'}`, 'info');
}

window.addEventListener('keydown', (e) => {
  if (e.code === 'Escape' && !engine.running) {
    if (modals.gallery.classList.contains('active') || modals.howto.classList.contains('active')) {
      e.preventDefault();
      closeAllModals();
    }
  }
});

const levelMap = new LevelMapUI(screens.map, startLevel, audio);

window.__SQUATCH_GAME__ = { engine, levelMap, LEVELS, startLevel, cycleMapSize };

document.addEventListener('squatch:show-title', () => {
  engine.stop();
  closeAllModals();
  showScreen('title');
});

document.getElementById('btn-title-play').addEventListener('click', () => {
  audio.ensureContext();
  audio.playClick();
  levelMap.render();
  showScreen('map');
});

document.getElementById('btn-title-quick').addEventListener('click', () => {
  audio.ensureContext();
  audio.playClick();
  startLevel(LEVELS[0]);
});

document.getElementById('btn-title-gallery').addEventListener('click', () => {
  audio.playClick();
  modals.gallery.classList.add('active');
});

document.getElementById('btn-title-howto').addEventListener('click', () => {
  audio.playClick();
  modals.howto.classList.add('active');
});

document.querySelectorAll('[data-close-modal]').forEach((btn) => {
  btn.addEventListener('click', () => {
    audio.playClick();
    closeAllModals();
    if (screens.game.classList.contains('active') && engine.running && !engine.stats.finished) {
      engine.setPaused(false);
    }
  });
});

hud.btnMute.addEventListener('click', () => {
  const muted = audio.toggleMute();
  hud.btnMute.textContent = muted ? '🔇' : '🔊';
});

hud.btnOpacity.addEventListener('click', () => {
  audio.playClick();
  opacityStep = (opacityStep + 1) % opacityLevels.length;
  hud.minimapBox.style.opacity = opacityLevels[opacityStep];
});

hud.btnMapSize.addEventListener('click', () => {
  audio.playClick();
  cycleMapSize();
});

hud.btnMinimapExpand.addEventListener('click', (e) => {
  e.stopPropagation();
  audio.playClick();
  cycleMapSize();
});

document.getElementById('btn-hud-pause').addEventListener('click', () => {
  audio.playClick();
  engine.setPaused(true);
  modals.pause.classList.add('active');
});

document.getElementById('btn-pause-resume').addEventListener('click', () => {
  audio.playClick();
  closeAllModals();
  engine.setPaused(false);
});
document.getElementById('btn-pause-restart').addEventListener('click', () => {
  audio.playClick();
  startLevel(currentLevel);
});
document.getElementById('btn-pause-map').addEventListener('click', () => {
  audio.playClick();
  engine.stop();
  closeAllModals();
  levelMap.render();
  showScreen('map');
});

document.getElementById('btn-victory-next').addEventListener('click', () => {
  audio.playClick();
  const next = LEVELS.find((l) => l.id === currentLevel.id + 1);
  if (next) startLevel(next);
});
document.getElementById('btn-victory-replay').addEventListener('click', () => {
  audio.playClick();
  startLevel(currentLevel);
});
document.getElementById('btn-victory-map').addEventListener('click', () => {
  audio.playClick();
  engine.stop();
  closeAllModals();
  levelMap.render();
  showScreen('map');
});

document.getElementById('btn-gameover-retry').addEventListener('click', () => {
  audio.playClick();
  startLevel(currentLevel);
});
document.getElementById('btn-gameover-map').addEventListener('click', () => {
  audio.playClick();
  engine.stop();
  closeAllModals();
  levelMap.render();
  showScreen('map');
});

document.querySelectorAll('[data-action]').forEach((btn) => {
  const act = btn.dataset.action;
  if (act === 'slide-left' || act === 'slide-right') {
    const setHeld = (on) => {
      if (act === 'slide-left') engine.slideLeftHeld = on;
      else engine.slideRightHeld = on;
    };
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (engine.running && !engine.paused) setHeld(true);
    });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => {
      btn.addEventListener(ev, () => setHeld(false));
    });
    return;
  }

  btn.addEventListener('click', () => {
    if (!engine.running || engine.paused) return;
    if (act === 'fwd-toggle') {
      engine.forwardToggled = !engine.forwardToggled;
      if (engine.forwardToggled && engine.player.isHiding) engine.exitHide();
    } else if (act === 'sprint-toggle') engine.sprintToggled = !engine.sprintToggled;
    else if (act === 'jump') engine.triggerJump();
    else if (act === 'slide') engine.triggerSlide();
    else if (act === 'turn-left') engine.triggerTurn(-1);
    else if (act === 'turn-right') engine.triggerTurn(1);
    else if (act === 'turn-around') engine.triggerTurnAround();
    else if (act === 'hide') engine.triggerHideToggle();
    else if (act === 'map-size') cycleMapSize();
  });
});
