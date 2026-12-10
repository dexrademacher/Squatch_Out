import { LEVELS, parseLevelGrid } from '../data/levels.js';

const STORAGE_KEY = 'squatch_out_progress_v2';

// Inline tiny stylized SVG portrait of Henry the Sasquatch (chocolate/tan fur locks + sage eyes + fangs)
const HENRY_BADGE_SVG = `
<svg width="20" height="20" viewBox="0 0 24 24" style="vertical-align:middle;margin-right:4px">
  <circle cx="12" cy="12" r="11" fill="#5c341e" stroke="#1f1008" stroke-width="2"/>
  <path d="M7 6 L12 2 L17 6" fill="#8a5836"/>
  <ellipse cx="12" cy="15" rx="6" ry="3.2" fill="#d5b597"/>
  <path d="M6 9 L11 10.5 M18 9 L13 10.5" stroke="#261308" stroke-width="2.2" stroke-linecap="round"/>
  <circle cx="9" cy="11.2" r="1.6" fill="#b4d6af"/>
  <circle cx="15" cy="11.2" r="1.6" fill="#b4d6af"/>
  <rect x="8.8" y="14.5" width="1.8" height="2.6" rx="0.5" fill="#fff9ee"/>
  <rect x="13.4" y="14.5" width="1.8" height="2.6" rx="0.5" fill="#fff9ee"/>
</svg>`;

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
          unlockedUpTo: Math.max(1, Math.min(LEVELS.length, parsed.unlockedUpTo || 1)),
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

    let pathD = `M ${LEVELS[0].mapPos.x} ${LEVELS[0].mapPos.y}`;
    for (let i = 1; i < LEVELS.length; i++) {
      const p0 = LEVELS[i - 1].mapPos;
      const p1 = LEVELS[i].mapPos;
      const mx = (p0.x + p1.x) / 2;
      const my = (p0.y + p1.y) / 2 - 4;
      pathD += ` Q ${mx} ${my} ${p1.x} ${p1.y}`;
    }

    const frontierId = Math.min(LEVELS.length, this.progress.unlockedUpTo);
    const blueCount = parsedSel.foodTiles.filter((f) => f.foodType === 'blueberry').length;
    const appleCount = parsedSel.foodTiles.filter((f) => f.foodType === 'apple').length;

    const speciesBadges = parsedSel.babies
      .map(
        (b) => `
        <div class="species-pill" title="${b.species.scientific} — ${b.species.fact}">
          <span>${b.species.emoji} <strong>${b.species.name}</strong></span>
          <small>${b.species.status}</small>
        </div>`
      )
      .join('');

    this.container.innerHTML = `
      <div class="map-topbar">
        <button class="btn btn-wood" id="btn-map-back">← Title</button>
        <div class="map-title-group">
          <h2>🌲 Western Washington Adventure Map</h2>
          <span class="map-subtitle">Explore 7 Pacific Northwest regions &amp; save 20 Endangered Washington Species!</span>
        </div>
        <div class="map-topbar-right">
          <label class="unlock-toggle" title="Unlock all 7 Washington regions for immediate play">
            <input type="checkbox" id="toggle-unlock-all" ${this.unlockAll ? 'checked' : ''} />
            <span>Unlock All</span>
          </label>
          <div class="star-bank">⭐ ${totalStars} / ${maxStars}</div>
        </div>
      </div>

      <div class="map-stage-wrapper">
        <div class="map-canvas-frame">
          <img src="./assets/world_map_bg.jpg" alt="Cartoon Western Washington Adventure Map" class="map-bg-img" />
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
                title="Stage ${lvl.id}: ${lvl.name}"
              >
                ${isFrontier ? `<div class="henry-pin">${HENRY_BADGE_SVG}Henry</div>` : ''}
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
          <div class="preview-scroll-body">
            <div class="preview-header">
              <span class="badge-level">Stage ${selected.id}</span>
              <span class="badge-diff diff-${selected.difficulty.toLowerCase()}">${selected.difficulty}</span>
            </div>
            <h3>${selected.name}</h3>
            <p class="preview-sub">${selected.subtitle}</p>
            <p class="preview-desc">${selected.description}</p>

            ${selected.specialMechanic ? `<div class="preview-mechanic">✨ ${selected.specialMechanic}</div>` : ''}

            <div class="preview-species-section">
              <div class="species-hdr">🐾 Endangered WA Wildlife (${parsedSel.babies.length}):</div>
              <div class="preview-species-list">${speciesBadges}</div>
            </div>

            <div class="preview-stats">
              <div class="pstat"><span>🗺️ Maze</span><strong>${parsedSel.rows}×${parsedSel.cols}</strong></div>
              <div class="pstat"><span>📸 Hunters</span><strong>${parsedSel.hunters.length}</strong></div>
              <div class="pstat"><span>🫐 Blueberries</span><strong>${blueCount}</strong></div>
              <div class="pstat"><span>🍎 Apple Trees</span><strong>${appleCount}</strong></div>
              <div class="pstat"><span>🚙 Jeeps</span><strong>${parsedSel.cars.length}</strong></div>
              <div class="pstat"><span>🏆 Best</span><strong>${this.progress.bestScores[selected.id] || 0}</strong></div>
            </div>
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
