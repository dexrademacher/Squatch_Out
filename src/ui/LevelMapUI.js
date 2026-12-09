import { LEVELS, parseLevelGrid } from '../data/levels.js';

const STORAGE_KEY = 'squatch_out_progress_v1';

export class LevelMapUI {
  constructor(containerEl, onStartLevel, audio) {
    this.container = containerEl;
    this.onStartLevel = onStartLevel;
    this.audio = audio;
    this.unlockAll = false;
    this.selectedLevelId = 1;
    this.progress = this.loadProgress();
  }

  loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          unlockedUpTo: Math.max(1, parsed.unlockedUpTo || 1),
          stars: parsed.stars || {},
          bestScores: parsed.bestScores || {},
        };
      }
    } catch {
      // Ignore storage errors
    }
    return { unlockedUpTo: 1, stars: {}, bestScores: {} };
  }

  saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.progress));
    } catch {
      // Ignore storage errors
    }
  }

  recordCompletion(levelId, stars, score) {
    const prevStars = this.progress.stars[levelId] || 0;
    const prevScore = this.progress.bestScores[levelId] || 0;
    this.progress.stars[levelId] = Math.max(prevStars, stars);
    this.progress.bestScores[levelId] = Math.max(prevScore, score);
    if (levelId >= this.progress.unlockedUpTo && levelId < LEVELS.length) {
      this.progress.unlockedUpTo = levelId + 1;
    }
    this.selectedLevelId = Math.min(LEVELS.length, levelId + 1);
    this.saveProgress();
  }

  getTotalStars() {
    return Object.values(this.progress.stars).reduce((a, b) => a + b, 0);
  }

  isUnlocked(levelId) {
    return this.unlockAll || levelId <= this.progress.unlockedUpTo;
  }

  render() {
    const totalStars = this.getTotalStars();
    const maxStars = LEVELS.length * 3;
    const selected = LEVELS.find((l) => l.id === this.selectedLevelId) || LEVELS[0];
    const parsedSel = parseLevelGrid(selected);

    // Build SVG connecting path across the 6 map coordinates
    const pts = LEVELS.map((l) => `${l.mapPos.x},${l.mapPos.y}`);
    let pathD = `M ${LEVELS[0].mapPos.x} ${LEVELS[0].mapPos.y}`;
    for (let i = 1; i < LEVELS.length; i++) {
      const p0 = LEVELS[i - 1].mapPos;
      const p1 = LEVELS[i].mapPos;
      const mx = (p0.x + p1.x) / 2;
      const my = (p0.y + p1.y) / 2 - 4;
      pathD += ` Q ${mx} ${my} ${p1.x} ${p1.y}`;
    }

    const frontierId = Math.min(LEVELS.length, this.progress.unlockedUpTo);

    this.container.innerHTML = `
      <div class="map-topbar">
        <button class="btn btn-wood" id="btn-map-back">← Title</button>
        <div class="map-title-group">
          <h2>🌲 Pacific Northwest Adventure Map</h2>
          <span class="map-subtitle">Choose your trail — each biome gets trickier!</span>
        </div>
        <div class="map-topbar-right">
          <label class="unlock-toggle" title="Unlock all 6 biomes for immediate play">
            <input type="checkbox" id="toggle-unlock-all" ${this.unlockAll ? 'checked' : ''} />
            <span>Unlock All</span>
          </label>
          <div class="star-bank">⭐ ${totalStars} / ${maxStars}</div>
        </div>
      </div>

      <div class="map-stage-wrapper">
        <div class="map-canvas-frame">
          <img src="./assets/world_map_bg.jpg" alt="Squatch Out Whimsical World Map" class="map-bg-img" />
          <svg class="map-trail-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="${pathD}" class="trail-path-shadow" />
            <path d="${pathD}" class="trail-path-line" />
          </svg>

          ${LEVELS.map((lvl) => {
            const unlocked = this.isUnlocked(lvl.id);
            const stars = this.progress.stars[lvl.id] || 0;
            const isSelected = lvl.id === this.selectedLevelId;
            const isFrontier = lvl.id === frontierId;
            const starMarkup = [1, 2, 3]
              .map((s) => `<span class="node-star ${stars >= s ? 'earned' : ''}">★</span>`)
              .join('');
            return `
              <button
                class="map-node ${unlocked ? 'unlocked' : 'locked'} ${isSelected ? 'selected' : ''} ${isFrontier ? 'frontier' : ''}"
                data-level-id="${lvl.id}"
                style="left: ${lvl.mapPos.x}%; top: ${lvl.mapPos.y}%;"
                title="Level ${lvl.id}: ${lvl.name}"
              >
                ${isFrontier ? '<div class="henry-pin">🦧 Henry</div>' : ''}
                <div class="node-stump">
                  <span class="node-num">${unlocked ? lvl.id : '🔒'}</span>
                </div>
                <div class="node-stars">${starMarkup}</div>
                <div class="node-label">${lvl.name}</div>
              </button>
            `;
          }).join('')}
        </div>

        <aside class="level-preview-card">
          <div class="preview-header">
            <span class="badge-level">Stage ${selected.id}</span>
            <span class="badge-diff diff-${selected.difficulty.toLowerCase()}">${selected.difficulty}</span>
          </div>
          <h3>${selected.name}</h3>
          <p class="preview-sub">${selected.subtitle}</p>
          <p class="preview-desc">${selected.description}</p>

          <div class="preview-stats">
            <div class="pstat"><span>🗺️ Maze</span><strong>${parsedSel.rows}×${parsedSel.cols}</strong></div>
            <div class="pstat"><span>📸 Hunters</span><strong>${parsedSel.hunters.length}</strong></div>
            <div class="pstat"><span>🐾 Babies</span><strong>${parsedSel.babies.length}</strong></div>
            <div class="pstat"><span>🚙 Jeeps</span><strong>${parsedSel.cars.length}</strong></div>
            <div class="pstat"><span>⏱ Par</span><strong>${selected.parTime}s</strong></div>
            <div class="pstat"><span>🏆 Best</span><strong>${this.progress.bestScores[selected.id] || 0}</strong></div>
          </div>

          <button
            class="btn btn-primary btn-play-stage"
            id="btn-play-selected-stage"
            ${this.isUnlocked(selected.id) ? '' : 'disabled'}
          >
            ${this.isUnlocked(selected.id) ? `▶ RUN STAGE ${selected.id}` : '🔒 Complete Earlier Stage'}
          </button>
        </aside>
      </div>
    `;

    // Wire events
    this.container.querySelector('#btn-map-back').addEventListener('click', () => {
      this.audio.playClick();
      document.dispatchEvent(new CustomEvent('squatch:show-title'));
    });

    this.container.querySelector('#toggle-unlock-all').addEventListener('change', (e) => {
      this.audio.playClick();
      this.unlockAll = e.target.checked;
      this.render();
    });

    this.container.querySelectorAll('.map-node').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.dataset.levelId);
        this.audio.playClick();
        if (this.selectedLevelId === id && this.isUnlocked(id)) {
          this.onStartLevel(LEVELS.find((l) => l.id === id));
        } else {
          this.selectedLevelId = id;
          this.render();
        }
      });
    });

    const playBtn = this.container.querySelector('#btn-play-selected-stage');
    if (playBtn && !playBtn.disabled) {
      playBtn.addEventListener('click', () => {
        this.audio.playClick();
        this.onStartLevel(selected);
      });
    }
  }
}
