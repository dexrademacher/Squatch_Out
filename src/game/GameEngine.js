import * as THREE from 'three';
import { TILE_SIZE, LANE_OFFSET, parseLevelGrid } from '../data/levels.js';
import {
  buildLevelWorld,
  createHenryModel,
  createFootprintMesh,
  animateHenry,
  createHunterModel,
} from './WorldBuilder.js';

// 0: North (-Z), 1: East (+X), 2: South (+Z), 3: West (-X)
const DIRS = [
  { dr: -1, dc: 0, fx: 0, fz: -1, yaw: Math.PI },
  { dr: 0, dc: 1, fx: 1, fz: 0, yaw: Math.PI / 2 },
  { dr: 1, dc: 0, fx: 0, fz: 1, yaw: 0 },
  { dr: 0, dc: -1, fx: -1, fz: 0, yaw: -Math.PI / 2 },
];

function lerpAngle(a, b, t) {
  let diff = ((b - a + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
  return a + diff * Math.min(1, t);
}

export class GameEngine {
  constructor(canvas, minimapRenderer, audio, callbacks) {
    this.canvas = canvas;
    this.minimap = minimapRenderer;
    this.audio = audio;
    this.cb = callbacks;

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(64, window.innerWidth / window.innerHeight, 0.4, 240);

    this.running = false;
    this.paused = false;
    this.rafId = null;
    this.lastTime = 0;

    this.keys = {};
    this.forwardToggled = false;
    this.sprintToggled = false;
    this.particles = [];
    this.footprints = [];
    this.nextFootprintId = 1;

    this.bindEvents();
    this.handleResize();
  }

  bindEvents() {
    this._onResize = () => this.handleResize();
    this._onKeyDown = (e) => this.handleKeyDown(e);
    this._onKeyUp = (e) => this.handleKeyUp(e);
    window.addEventListener('resize', this._onResize);
    window.addEventListener('keydown', this._onKeyDown);
    window.addEventListener('keyup', this._onKeyUp);
  }

  handleResize() {
    const w = this.canvas.parentElement ? this.canvas.parentElement.clientWidth : window.innerWidth;
    const h = this.canvas.parentElement ? this.canvas.parentElement.clientHeight : window.innerHeight;
    if (w <= 0 || h <= 0) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
  }

  loadLevel(level) {
    this.stop();
    this.level = level;
    this.parsed = parseLevelGrid(level);

    if (this.henryRig && this.henryRig.mixer) {
      this.henryRig.mixer.stopAllAction();
      this.henryRig.mixer = null;
    }

    while (this.scene.children.length > 0) {
      this.scene.remove(this.scene.children[0]);
    }
    this.particles = [];
    this.footprints = [];
    this.nextFootprintId = 1;
    this.forwardToggled = false;
    this.sprintToggled = false;

    const hemi = new THREE.HemisphereLight(level.theme.sunColor, level.theme.ambientColor, 1.05);
    this.scene.add(hemi);

    const sun = new THREE.DirectionalLight(level.theme.sunColor, 1.35);
    sun.position.set(75, 115, 65);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.near = 10;
    sun.shadow.camera.far = 360;
    const d = 175;
    sun.shadow.camera.left = -d;
    sun.shadow.camera.right = d;
    sun.shadow.camera.top = d;
    sun.shadow.camera.bottom = -d;
    this.scene.add(sun);

    const built = buildLevelWorld(this.scene, level, this.parsed);
    this.hidingTreeSpots = built.hidingTreeSpots;
    this.collectibles = built.collectibles;
    this.obstacleItems = built.obstacleItems;
    this.babyEntities = built.babyEntities;
    this.nestEntities = built.nestEntities;
    this.carEntities = built.carEntities;
    this.animatedProps = built.animatedProps;

    const startDir = this.findInitialDirection(this.parsed.start.r, this.parsed.start.c);
    const startNext = this.stepTile(this.parsed.start.r, this.parsed.start.c, startDir);

    this.henryRig = createHenryModel();
    this.scene.add(this.henryRig.root);

    this.player = {
      curR: this.parsed.start.r,
      curC: this.parsed.start.c,
      nextR: startNext.r,
      nextC: startNext.c,
      prog: 0,
      dir: startDir,
      visualYaw: DIRS[startDir].yaw,
      targetLane: 0,
      lanePos: 0,
      x: this.parsed.start.c * TILE_SIZE,
      z: this.parsed.start.r * TILE_SIZE,
      y: 0,
      vy: 0,
      curSpeed: 0,
      isMoving: false,
      isJumping: false,
      isSliding: false,
      slideTimer: 0,
      isHiding: false,
      activeHideSpot: null,
      nearHideSpot: null,
      stamina: 100,
      maxStamina: 100,
      windedTimer: 0,
      honeyBoostTimer: 0,
      stumbleTimer: 0,
      mudSlowTimer: 0,
      queuedTurn: 0,
      queuedTurnTimer: 0,
      runCycle: 0,
      stepDist: 0,
      footSide: 1,
      carriedBabies: [],
    };

    this.hunters = this.parsed.hunters.map((sp, idx) => {
      const hDir = this.findInitialDirection(sp.r, sp.c);
      const hNext = this.stepTile(sp.r, sp.c, hDir);
      const rig = createHunterModel(level.hunterVisionRange, level.hunterVisionAngle);
      rig.root.position.set(sp.c * TILE_SIZE, 0, sp.r * TILE_SIZE);
      rig.root.rotation.y = DIRS[hDir].yaw;
      this.scene.add(rig.root);

      return {
        id: idx,
        curR: sp.r,
        curC: sp.c,
        nextR: hNext.r,
        nextC: hNext.c,
        prog: 0,
        dir: hDir,
        yaw: DIRS[hDir].yaw,
        x: sp.c * TILE_SIZE,
        z: sp.r * TILE_SIZE,
        state: 'patrol', // 'patrol' | 'tracking' | 'focusing' | 'fleeing' | 'stunned'
        focusProgress: 0,
        focusBeepCooldown: 0,
        stunTimer: 0,
        escapePath: null,
        escapeIdx: 0,
        escapeTotalTiles: 1,
        targetCar: null,
        trackId: null,
        trackLostTimer: 0,
        visionRange: level.hunterVisionRange,
        visionAngle: level.hunterVisionAngle,
        runCycle: idx * 1.7,
        rig,
      };
    });

    this.stats = {
      elapsed: 0,
      score: 0,
      berriesCollected: 0,
      berriesTotal: this.collectibles.length,
      babiesReunited: 0,
      babiesTotal: this.babyEntities.length,
      photosTaken: 0,
      camerasStolen: 0,
      combo: 0,
      comboTimer: 0,
      chasePulseTimer: 0,
      finished: false,
    };

    const dVec = DIRS[startDir];
    this.cameraYaw = dVec.yaw;
    this.camera.position.set(this.player.x - dVec.fx * 11.5, 6.6, this.player.z - dVec.fz * 11.5);
    this.camera.lookAt(this.player.x + dVec.fx * 10, 2.5, this.player.z + dVec.fz * 10);

    this.paused = false;
    this.running = true;
    this.lastTime = performance.now();
    this.emitHUD();
    this.loop(this.lastTime);
  }

  stop() {
    this.running = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  setPaused(paused) {
    this.paused = paused;
    if (!paused) this.lastTime = performance.now();
  }

  isWalkable(r, c) {
    if (r < 0 || r >= this.parsed.rows || c < 0 || c >= this.parsed.cols) return false;
    return this.parsed.grid[r][c] !== '#';
  }

  stepTile(r, c, dirIdx) {
    const d = DIRS[dirIdx];
    const nr = r + d.dr;
    const nc = c + d.dc;
    if (this.isWalkable(nr, nc)) return { r: nr, c: nc };
    return { r, c };
  }

  findInitialDirection(r, c) {
    for (const dir of [1, 2, 3, 0]) {
      const d = DIRS[dir];
      if (this.isWalkable(r + d.dr, c + d.dc)) return dir;
    }
    return 1;
  }

  computeEscapePath(sr, sc) {
    const carSet = new Map();
    for (const car of this.carEntities) carSet.set(`${car.r},${car.c}`, car);
    const q = [{ r: sr, c: sc }];
    const parent = new Map();
    parent.set(`${sr},${sc}`, null);

    let foundKey = null;
    let targetCar = this.carEntities[0];

    while (q.length > 0) {
      const cur = q.shift();
      const key = `${cur.r},${cur.c}`;
      if (carSet.has(key)) {
        foundKey = key;
        targetCar = carSet.get(key);
        break;
      }
      for (const d of DIRS) {
        const nr = cur.r + d.dr;
        const nc = cur.c + d.dc;
        const nk = `${nr},${nc}`;
        if (this.isWalkable(nr, nc) && !parent.has(nk)) {
          parent.set(nk, cur);
          q.push({ r: nr, c: nc });
        }
      }
    }

    if (!foundKey) return { path: [{ r: sr, c: sc }], targetCar };
    const path = [];
    let cur = { r: targetCar.r, c: targetCar.c };
    while (cur) {
      path.push(cur);
      cur = parent.get(`${cur.r},${cur.c}`);
    }
    path.reverse();
    return { path, targetCar };
  }

  // ===================================================================
  // MANUAL CONTROLS (No auto-forward! Hold W/Up to bound forward fast!)
  // ===================================================================
  handleKeyDown(e) {
    if (!this.running) return;
    const code = e.code;

    if (code === 'Escape' || code === 'KeyP') {
      e.preventDefault();
      if (this.cb.onTogglePause) this.cb.onTogglePause();
      return;
    }
    if (this.paused || this.stats.finished) return;

    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(code)) {
      e.preventDefault();
    }

    this.keys[code] = true;
    const p = this.player;
    this.audio.ensureContext();

    if (code === 'KeyF' || code === 'KeyC') {
      this.triggerHideToggle();
      return;
    }
    if (p.isHiding && ['KeyW', 'ArrowUp', 'Space', 'KeyQ', 'KeyE', 'KeyX', 'Tab'].includes(code)) {
      this.exitHide();
    }

    if (code === 'KeyA' || code === 'ArrowLeft') {
      if (!p.isHiding) p.targetLane = Math.max(-1, p.targetLane - 1);
    } else if (code === 'KeyD' || code === 'ArrowRight') {
      if (!p.isHiding) p.targetLane = Math.min(1, p.targetLane + 1);
    } else if (code === 'Space') {
      this.triggerJump();
    } else if (code === 'KeyS' || code === 'ArrowDown') {
      this.triggerSlide();
    } else if (code === 'KeyQ') {
      this.triggerTurn(-1);
    } else if (code === 'KeyE') {
      this.triggerTurn(1);
    } else if (code === 'KeyX' || code === 'Tab') {
      this.triggerTurnAround();
    }
  }

  handleKeyUp(e) {
    this.keys[e.code] = false;
  }

  triggerJump() {
    const p = this.player;
    if (p.isHiding) this.exitHide();
    if (!p.isJumping) {
      p.isJumping = true;
      p.isSliding = false;
      p.vy = 18.5;
      this.audio.playJump();
      this.spawnBurst(p.x, 0.4, p.z, '#e8d49c', 8);
    }
  }

  triggerSlide() {
    const p = this.player;
    if (p.isHiding) this.exitHide();
    if (p.isJumping) p.vy = -26;
    p.isSliding = true;
    p.slideTimer = 0.72;
    this.audio.playSlide();
  }

  triggerTurn(delta) {
    const p = this.player;
    if (p.isHiding) this.exitHide();

    const candDir = (p.dir + delta + 4) % 4;
    const candD = DIRS[candDir];
    if (p.prog < 0.34 && this.isWalkable(p.curR + candD.dr, p.curC + candD.dc)) {
      p.dir = candDir;
      p.nextR = p.curR + candD.dr;
      p.nextC = p.curC + candD.dc;
      p.prog = Math.min(0.15, p.prog);
      p.queuedTurn = 0;
      p.queuedTurnTimer = 0;
      this.audio.playTurn();
      return;
    }
    if (p.prog > 0.66 && this.isWalkable(p.nextR + candD.dr, p.nextC + candD.dc)) {
      p.curR = p.nextR;
      p.curC = p.nextC;
      p.dir = candDir;
      p.nextR = p.curR + candD.dr;
      p.nextC = p.curC + candD.dc;
      p.prog = 0.05;
      p.queuedTurn = 0;
      p.queuedTurnTimer = 0;
      this.audio.playTurn();
      return;
    }

    p.queuedTurn = delta;
    p.queuedTurnTimer = 4.0;
    this.audio.playClick();
  }

  triggerTurnAround() {
    const p = this.player;
    if (p.isHiding) this.exitHide();
    const oldCurR = p.curR;
    const oldCurC = p.curC;
    p.curR = p.nextR;
    p.curC = p.nextC;
    p.nextR = oldCurR;
    p.nextC = oldCurC;
    p.prog = Math.max(0.02, 1 - p.prog);
    p.dir = (p.dir + 2) % 4;
    p.targetLane = -p.targetLane;
    p.lanePos = -p.lanePos;
    p.queuedTurn = 0;
    this.audio.playTurnAround();
    this.spawnBurst(p.x, 0.5, p.z, '#f7d894', 10);
  }

  triggerHideToggle() {
    const p = this.player;
    if (p.isHiding) {
      this.exitHide();
      return;
    }
    if (p.nearHideSpot) {
      p.isHiding = true;
      p.activeHideSpot = p.nearHideSpot;
      p.isSliding = false;
      this.forwardToggled = false;
      this.audio.playHide(true);
      this.spawnBurst(p.activeHideSpot.x, 1.5, p.activeHideSpot.z, '#4effb8', 10);
      this.cb.onToast && this.cb.onToast('🌲 Hidden behind tree! Hunters lose your trail & Stamina recharges fast!', 'safe');
    } else {
      this.cb.onToast && this.cb.onToast('Step next to a glowing green Hiding Tree to hide!', 'info');
    }
  }

  exitHide() {
    const p = this.player;
    if (!p.isHiding) return;
    p.isHiding = false;
    p.activeHideSpot = null;
    this.audio.playHide(false);
  }

  loop(now) {
    if (!this.running) return;
    this.rafId = requestAnimationFrame((t) => this.loop(t));
    const dt = Math.min(0.05, (now - this.lastTime) / 1000);
    this.lastTime = now;

    if (!this.paused && !this.stats.finished) this.update(dt);

    this.renderer.render(this.scene, this.camera);
    if (this.minimap) {
      this.minimap.render(
        {
          parsed: this.parsed,
          collectibles: this.collectibles,
          hidingTreeSpots: this.hidingTreeSpots,
          babyEntities: this.babyEntities,
          nestEntities: this.nestEntities,
          carEntities: this.carEntities,
          hunters: this.hunters,
          player: this.player,
          footprints: this.footprints,
        },
        dt
      );
    }
  }

  update(dt) {
    this.stats.elapsed += dt;
    if (this.stats.comboTimer > 0) {
      this.stats.comboTimer -= dt;
      if (this.stats.comboTimer <= 0) this.stats.combo = 0;
    }

    this.updatePlayer(dt);
    this.updateFootprints(dt);
    this.updateCollectiblesAndRescues(dt);
    this.updateObstacles(dt);
    this.updateHunters(dt);
    this.updateParticles(dt);
    this.updateProps(dt);
    this.updateCamera(dt);
    this.emitHUD();
  }

  updateFootprints(dt) {
    for (let i = this.footprints.length - 1; i >= 0; i--) {
      const fp = this.footprints[i];
      fp.age += dt;
      if (fp.age >= fp.maxAge) {
        this.scene.remove(fp.mesh);
        this.footprints.splice(i, 1);
      } else {
        const alpha = Math.max(0, 1 - fp.age / fp.maxAge);
        fp.mesh.userData.mat.opacity = 0.78 * alpha;
        fp.mesh.userData.rimMat.opacity = 0.52 * alpha;
      }
    }
  }

  updatePlayer(dt) {
    const p = this.player;
    const lvl = this.level;

    if (p.windedTimer > 0) p.windedTimer = Math.max(0, p.windedTimer - dt);
    if (p.honeyBoostTimer > 0) p.honeyBoostTimer = Math.max(0, p.honeyBoostTimer - dt);
    if (p.stumbleTimer > 0) p.stumbleTimer = Math.max(0, p.stumbleTimer - dt);
    if (p.mudSlowTimer > 0) p.mudSlowTimer = Math.max(0, p.mudSlowTimer - dt);
    if (p.queuedTurnTimer > 0) {
      p.queuedTurnTimer -= dt;
      if (p.queuedTurnTimer <= 0) p.queuedTurn = 0;
    }

    p.nearHideSpot = null;
    let bestDist = TILE_SIZE * 0.62;
    for (const spot of this.hidingTreeSpots) {
      const d = Math.hypot(p.x - spot.trailX, p.z - spot.trailZ);
      if (d < bestDist) {
        bestDist = d;
        p.nearHideSpot = spot;
      }
    }

    // MANUAL FORWARD MOTION (NO AUTO-RUN!)
    const wantsForward = !!(this.keys['KeyW'] || this.keys['ArrowUp'] || this.forwardToggled) && !p.isHiding;
    const wantsSprint = !!(this.keys['ShiftLeft'] || this.keys['ShiftRight'] || this.sprintToggled) && wantsForward;
    const isSprinting = wantsSprint && p.windedTimer <= 0 && p.stamina > 1;
    p.isMoving = wantsForward;

    if (p.isHiding) {
      p.curSpeed = 0;
      p.stamina = Math.min(p.maxStamina, p.stamina + 28 * dt);
      p.runCycle += dt * 3;
      if (p.activeHideSpot) {
        const targetX = p.activeHideSpot.x + (p.activeHideSpot.x - p.activeHideSpot.trailX) * 0.22;
        const targetZ = p.activeHideSpot.z + (p.activeHideSpot.z - p.activeHideSpot.trailZ) * 0.22;
        p.x = THREE.MathUtils.lerp(p.x, targetX, 10 * dt);
        p.z = THREE.MathUtils.lerp(p.z, targetZ, 10 * dt);
      }
      p.y = THREE.MathUtils.lerp(p.y, 0, 12 * dt);
    } else {
      if (isSprinting) {
        p.stamina = Math.max(0, p.stamina - 22 * dt);
        if (p.stamina <= 0.5) {
          p.windedTimer = 1.7;
          this.sprintToggled = false;
          this.cb.onToast && this.cb.onToast('😮‍💨 Winded! Catch your breath or grab a Honey-Cone!', 'warn');
        }
      } else {
        p.stamina = Math.min(p.maxStamina, p.stamina + (wantsForward ? 5.5 : 15) * dt);
      }

      let targetSpeed = 0;
      if (wantsForward) {
        targetSpeed = isSprinting ? lvl.sprintSpeed : lvl.baseSpeed;
        if (p.honeyBoostTimer > 0) targetSpeed *= 1.18;
        if (p.stumbleTimer > 0) targetSpeed *= 0.42;
        if (p.mudSlowTimer > 0) targetSpeed *= 0.52;
      }
      p.curSpeed = THREE.MathUtils.lerp(p.curSpeed, targetSpeed, (wantsForward ? 11 : 14) * dt);
      if (p.curSpeed < 0.25 && !wantsForward) p.curSpeed = 0;

      const distStep = p.curSpeed * dt;
      p.prog += distStep / TILE_SIZE;

      // GIANT BIGFOOT STEPS & TRACKABLE FOOTPRINT TRAIL!
      if (p.curSpeed > 2 && !p.isJumping && !p.isSliding) {
        p.stepDist += distStep;
        const strideLen = isSprinting ? 7.6 : 6.4;
        if (p.stepDist >= strideLen) {
          p.stepDist -= strideLen;
          p.footSide = -p.footSide;
          const dv = DIRS[p.dir];
          const px = p.x + -dv.fz * (p.footSide * 0.95);
          const pz = p.z + dv.fx * (p.footSide * 0.95);

          const fpMesh = createFootprintMesh(p.footSide);
          fpMesh.position.set(px, 0.08, pz);
          fpMesh.rotation.y = p.visualYaw + p.footSide * 0.12;
          this.scene.add(fpMesh);
          this.footprints.push({
            id: this.nextFootprintId++,
            x: px,
            z: pz,
            age: 0,
            maxAge: 22,
            mesh: fpMesh,
          });
          if (this.footprints.length > 75) {
            const old = this.footprints.shift();
            this.scene.remove(old.mesh);
          }

          this.audio.playFootstep(isSprinting);
          this.spawnBurst(px, 0.3, pz, isSprinting ? '#f5b867' : '#bfa065', isSprinting ? 6 : 4);
        }
      }

      if (p.prog >= 1.0) {
        p.curR = p.nextR;
        p.curC = p.nextC;
        p.prog -= 1.0;

        let chosenDir = p.dir;
        let turned = false;

        if (p.queuedTurn !== 0) {
          const cand = (p.dir + p.queuedTurn + 4) % 4;
          const cd = DIRS[cand];
          if (this.isWalkable(p.curR + cd.dr, p.curC + cd.dc)) {
            chosenDir = cand;
            p.queuedTurn = 0;
            p.queuedTurnTimer = 0;
            turned = true;
          }
        }

        if (!turned) {
          const straight = DIRS[p.dir];
          if (!this.isWalkable(p.curR + straight.dr, p.curC + straight.dc)) {
            const leftDir = (p.dir + 3) % 4;
            const rightDir = (p.dir + 1) % 4;
            const canL = this.isWalkable(p.curR + DIRS[leftDir].dr, p.curC + DIRS[leftDir].dc);
            const canR = this.isWalkable(p.curR + DIRS[rightDir].dr, p.curC + DIRS[rightDir].dc);
            if (canL && !canR) {
              chosenDir = leftDir;
              turned = true;
            } else if (canR && !canL) {
              chosenDir = rightDir;
              turned = true;
            } else if (canL && canR) {
              chosenDir = p.targetLane > 0 ? rightDir : leftDir;
              turned = true;
            } else {
              chosenDir = (p.dir + 2) % 4;
              p.targetLane = -p.targetLane;
              p.lanePos = -p.lanePos;
              turned = true;
            }
          }
        }

        if (turned) {
          p.dir = chosenDir;
          this.audio.playTurn();
        }
        const nextStep = this.stepTile(p.curR, p.curC, p.dir);
        p.nextR = nextStep.r;
        p.nextC = nextStep.c;
      }

      p.lanePos = THREE.MathUtils.lerp(p.lanePos, p.targetLane, 12 * dt);
      const dVec = DIRS[p.dir];
      const cx = (p.curC + (p.nextC - p.curC) * p.prog) * TILE_SIZE;
      const cz = (p.curR + (p.nextR - p.curR) * p.prog) * TILE_SIZE;
      const rightX = -dVec.fz;
      const rightZ = dVec.fx;

      p.x = cx + rightX * (p.lanePos * LANE_OFFSET);
      p.z = cz + rightZ * (p.lanePos * LANE_OFFSET);

      if (p.isJumping) {
        p.y += p.vy * dt;
        p.vy -= 42 * dt;
        if (p.y <= 0) {
          p.y = 0;
          p.vy = 0;
          p.isJumping = false;
          this.audio.playFootstep(true);
          this.spawnBurst(p.x, 0.3, p.z, '#d9b574', 8);
        }
      }
      if (p.isSliding) {
        p.slideTimer -= dt;
        if (p.slideTimer <= 0) p.isSliding = false;
      }

      if (p.curSpeed > 1) p.runCycle += dt * (p.curSpeed * 0.44);
      else p.runCycle += dt * 2.2;
    }

    p.visualYaw = lerpAngle(p.visualYaw, DIRS[p.dir].yaw, 14 * dt);
    this.henryRig.root.position.set(p.x, p.y, p.z);
    this.henryRig.root.rotation.y = p.visualYaw;
    this.henryRig.shadowDisc.position.y = -p.y + 0.06;
    this.henryRig.shadowDisc.scale.setScalar(Math.max(0.45, 1 - p.y * 0.1));

    animateHenry(this.henryRig, dt, {
      isMoving: p.curSpeed > 1.2,
      isSprinting,
      isJumping: p.isJumping,
      isSliding: p.isSliding,
      isHiding: p.isHiding,
      stumbleTimer: p.stumbleTimer,
      runCycle: p.runCycle,
    });
  }

  updateCollectiblesAndRescues(dt) {
    const p = this.player;
    const t = this.stats.elapsed;

    for (const item of this.collectibles) {
      if (item.collected) continue;
      item.mesh.rotation.y += (item.isHoney ? 2.4 : 1.7) * dt;
      item.mesh.position.y = item.baseY + Math.sin(t * 3.4 + item.phase) * 0.24;

      if (Math.hypot(p.x - item.x, p.z - item.z) < 3.4 && p.y < 3.8) {
        item.collected = true;
        item.mesh.visible = false;
        this.stats.berriesCollected += 1;
        this.stats.combo += 1;
        this.stats.comboTimer = 2.5;

        if (item.isHoney) {
          p.stamina = Math.min(p.maxStamina, p.stamina + 35);
          p.honeyBoostTimer = 3.0;
          p.windedTimer = 0;
          this.stats.score += 100;
          this.audio.playHoney();
          this.spawnBurst(item.x, 1.5, item.z, '#ffda3d', 14);
          this.cb.onToast && this.cb.onToast('🍯 Golden Honey-Cone! +35 Stamina & Speed Boost!', 'good');
        } else {
          p.stamina = Math.min(p.maxStamina, p.stamina + 4);
          this.stats.score += 25;
          this.audio.playBerry(this.stats.combo);
          this.spawnBurst(item.x, 1.3, item.z, '#ff4fa3', 7);
        }
        this.checkWinCondition();
      }
    }

    for (const baby of this.babyEntities) {
      if (baby.state === 'waiting') {
        baby.mesh.position.y = 0.18 + Math.abs(Math.sin(t * 4.5 + Number(baby.id))) * 0.55;
        baby.mesh.rotation.y = Math.sin(t * 2 + Number(baby.id)) * 0.6;

        if (Math.hypot(p.x - baby.x, p.z - baby.z) < 4.2) {
          baby.state = 'carried';
          baby.beacon.visible = false;
          this.henryRig.carryAnchor.add(baby.mesh);
          const idx = p.carriedBabies.length;
          baby.mesh.position.set(idx * 0.65 - (idx > 0 ? 0.3 : 0), idx * 0.2, 0);
          baby.mesh.scale.setScalar(0.68);
          p.carriedBabies.push(baby);

          this.audio.playBabyPickup();
          this.spawnBurst(p.x, 2.2, p.z, '#ff85c0', 14);
          this.cb.onToast &&
            this.cb.onToast(`${baby.species.emoji} Scooped ${baby.species.name}! Bring them to the green Parent Nest!`, 'good');
        }
      }
    }

    for (const spId of Object.keys(this.nestEntities)) {
      const nest = this.nestEntities[spId];
      nest.parentMesh.position.y = 0.1 + Math.abs(Math.sin(t * 3.2)) * 0.25;
      nest.pillar.rotation.y += dt * 0.8;

      if (!nest.reunited) {
        const carriedIdx = p.carriedBabies.findIndex((b) => b.id === spId);
        if (carriedIdx !== -1 && Math.hypot(p.x - nest.x, p.z - nest.z) < 5.5) {
          const baby = p.carriedBabies.splice(carriedIdx, 1)[0];
          baby.state = 'reunited';
          nest.reunited = true;
          nest.pillar.visible = false;

          nest.group.add(baby.mesh);
          baby.mesh.scale.setScalar(0.85);
          baby.mesh.position.set(1.1, 0.15, 0.45);
          baby.mesh.rotation.y = -0.4;

          this.stats.babiesReunited += 1;
          this.stats.score += 300;
          p.stamina = p.maxStamina;
          p.windedTimer = 0;

          this.audio.playBabyReunion();
          this.spawnBurst(nest.x, 1.8, nest.z, '#4dff9b', 22);
          this.cb.onToast && this.cb.onToast(`💚 ${baby.species.name} reunited with Parent! Full Stamina restored!`, 'good');
          this.checkWinCondition();
        }
      }
    }
  }

  updateObstacles(dt) {
    const p = this.player;
    if (p.isHiding || p.curSpeed < 1) return;

    for (const obs of this.obstacleItems) {
      if (obs.hitCooldown > 0) {
        obs.hitCooldown -= dt;
        continue;
      }
      const dx = Math.abs(p.x - obs.x);
      const dz = Math.abs(p.z - obs.z);

      let hit = false;
      if (obs.type === 'L') {
        const across = obs.isHorizontal ? dx < 1.8 && dz < TILE_SIZE * 0.44 : dz < 1.8 && dx < TILE_SIZE * 0.44;
        if (across && p.y < 1.1) hit = true;
      } else if (obs.type === 'V') {
        const across = obs.isHorizontal ? dx < 1.8 && dz < TILE_SIZE * 0.44 : dz < 1.8 && dx < TILE_SIZE * 0.44;
        if (across && !p.isSliding) hit = true;
      } else if (obs.type === 'B') {
        if (Math.hypot(dx, dz) < 2.6 && p.y < 2.0) hit = true;
      } else if (obs.type === 'M' && Math.hypot(dx, dz) < 3.0 && p.y < 0.6) {
        obs.hitCooldown = 1.6;
        p.mudSlowTimer = 1.45;
        p.stamina = Math.max(0, p.stamina - 10);
        this.audio.playStumble();
        this.spawnBurst(p.x, 0.4, p.z, '#7a4f2a', 10);
        this.cb.onToast && this.cb.onToast('💦 Squishy Mud! Jump [Space] or sidestep!', 'warn');
      }

      if (hit) {
        obs.hitCooldown = 1.4;
        p.stumbleTimer = 0.68;
        p.stamina = Math.max(0, p.stamina - 16);
        this.audio.playStumble();
        this.spawnBurst(p.x, 1.4, p.z, '#ff9c42', 12);
        const hint =
          obs.type === 'L'
            ? 'Jump [Space] over fallen logs!'
            : obs.type === 'V'
            ? 'Slide [S] under low vine arches!'
            : 'Sidestep [A/D] around boulders!';
        this.cb.onToast && this.cb.onToast(`💥 Oof! ${hint}`, 'warn');
      }
    }
  }

  hasLineOfSight(x1, z1, x2, z2) {
    const dist = Math.hypot(x2 - x1, z2 - z1);
    const steps = Math.max(2, Math.ceil(dist / (TILE_SIZE * 0.25)));
    for (let i = 1; i < steps; i++) {
      const f = i / steps;
      const c = Math.round((x1 + (x2 - x1) * f) / TILE_SIZE);
      const r = Math.round((z1 + (z2 - z1) * f) / TILE_SIZE);
      if (!this.isWalkable(r, c)) return false;
    }
    return true;
  }

  updateHunters(dt) {
    const p = this.player;
    const lvl = this.level;
    let anyFleeing = false;

    for (const hu of this.hunters) {
      if (hu.state === 'stunned') {
        hu.stunTimer -= dt;
        hu.rig.stunGroup.visible = true;
        hu.rig.stunGroup.rotation.y += dt * 4.5;
        hu.rig.visionCone.visible = false;
        hu.rig.cameraGlow.visible = false;
        hu.rig.alertBeacon.visible = false;
        hu.rig.body.rotation.z = Math.sin(this.stats.elapsed * 8) * 0.14;

        if (hu.stunTimer <= 0) {
          hu.state = 'patrol';
          hu.rig.stunGroup.visible = false;
          hu.rig.body.rotation.z = 0;
          hu.rig.visionCone.visible = true;
        }
        continue;
      }

      if (hu.state === 'fleeing') {
        anyFleeing = true;
        hu.rig.visionCone.visible = false;
        hu.rig.cameraGlow.visible = true;
        hu.rig.cameraGlow.rotation.z += dt * 6;
        hu.rig.alertBeacon.visible = true;
        hu.rig.alertBeacon.material.color.set('#ff3b3b');
        hu.rig.alertBeacon.position.y = 4.2 + Math.sin(this.stats.elapsed * 12) * 0.28;
        hu.rig.armsPivot.rotation.x = THREE.MathUtils.lerp(hu.rig.armsPivot.rotation.x, -1.65, 10 * dt);

        const speed = lvl.hunterFleeSpeed;
        if (hu.escapePath && hu.escapeIdx < hu.escapePath.length) {
          const targetTile = hu.escapePath[hu.escapeIdx];
          const tx = targetTile.c * TILE_SIZE;
          const tz = targetTile.r * TILE_SIZE;
          const dx = tx - hu.x;
          const dz = tz - hu.z;
          const d = Math.hypot(dx, dz);

          if (d < speed * dt + 0.5) {
            hu.x = tx;
            hu.z = tz;
            hu.curR = targetTile.r;
            hu.curC = targetTile.c;
            hu.escapeIdx += 1;
          } else {
            hu.x += (dx / d) * speed * dt;
            hu.z += (dz / d) * speed * dt;
            hu.yaw = lerpAngle(hu.yaw, Math.atan2(dx, dz), 14 * dt);
          }
        }

        hu.runCycle += dt * 18;
        hu.rig.legL.rotation.x = Math.sin(hu.runCycle) * 1.1;
        hu.rig.legR.rotation.x = -Math.sin(hu.runCycle) * 1.1;
        hu.rig.root.position.set(hu.x, Math.abs(Math.sin(hu.runCycle)) * 0.25, hu.z);
        hu.rig.root.rotation.y = hu.yaw;

        if (!p.isHiding && Math.hypot(p.x - hu.x, p.z - hu.z) < 5.6) {
          hu.state = 'stunned';
          hu.stunTimer = 6.5;
          hu.focusProgress = 0;
          hu.escapePath = null;
          hu.trackId = null;
          hu.rig.armsPivot.rotation.x = 0;
          hu.nextR = hu.curR;
          hu.nextC = hu.curC;
          hu.prog = 1;

          this.stats.camerasStolen += 1;
          this.stats.score += 500;
          p.stamina = Math.min(p.maxStamina, p.stamina + 35);
          this.audio.playCameraSteal();
          this.spawnBurst(hu.x, 2.2, hu.z, '#ffe14d', 26);
          this.cb.onCameraStolen && this.cb.onCameraStolen();
          continue;
        }

        if (hu.targetCar && Math.hypot(hu.x - hu.targetCar.x, hu.z - hu.targetCar.z) < 5.4) {
          this.triggerGameOver(hu.targetCar);
          return;
        }
        continue;
      }

      // PATROL, TRACKING FOOTPRINTS & FOCUSING
      hu.rig.armsPivot.rotation.x = THREE.MathUtils.lerp(hu.rig.armsPivot.rotation.x, 0, 10 * dt);
      hu.rig.cameraGlow.visible = false;
      hu.rig.visionCone.visible = true;

      let seesHenry = false;
      if (!p.isHiding) {
        const dx = p.x - hu.x;
        const dz = p.z - hu.z;
        const dist = Math.hypot(dx, dz);
        if (dist < hu.visionRange) {
          const toHenryYaw = Math.atan2(dx, dz);
          const angleDiff = Math.abs(((toHenryYaw - hu.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
          if ((angleDiff <= hu.visionAngle || dist < 5.8) && this.hasLineOfSight(hu.x, hu.z, p.x, p.z)) {
            seesHenry = true;
          }
        }
      }

      if (seesHenry) {
        hu.state = 'focusing';
        hu.trackId = null;
        hu.yaw = lerpAngle(hu.yaw, Math.atan2(p.x - hu.x, p.z - hu.z), 9 * dt);
        hu.focusProgress = Math.min(1, hu.focusProgress + lvl.hunterFocusRate * dt);
        hu.rig.visionMat.color.set('#ff3b3b');
        hu.rig.visionMat.opacity = 0.34 + Math.sin(this.stats.elapsed * 18) * 0.1;
        hu.rig.alertBeacon.visible = true;
        hu.rig.alertBeacon.material.color.set('#ff3b3b');

        hu.focusBeepCooldown -= dt;
        if (hu.focusBeepCooldown <= 0) {
          this.audio.playFocusBeep(hu.focusProgress);
          hu.focusBeepCooldown = Math.max(0.11, 0.34 - hu.focusProgress * 0.22);
        }

        if (hu.focusProgress >= 1) {
          hu.state = 'fleeing';
          hu.focusProgress = 0;
          const curR = Math.round(hu.z / TILE_SIZE);
          const curC = Math.round(hu.x / TILE_SIZE);
          const { path, targetCar } = this.computeEscapePath(curR, curC);
          hu.escapePath = path;
          hu.escapeIdx = Math.min(1, path.length - 1);
          hu.escapeTotalTiles = Math.max(1, path.length - 1);
          hu.targetCar = targetCar;

          this.stats.photosTaken += 1;
          this.audio.playCameraSnap();
          this.spawnBurst(hu.x, 2.5, hu.z, '#ffffff', 20);
          this.cb.onPhotoSnapped && this.cb.onPhotoSnapped();
        }
      } else {
        hu.focusProgress = Math.max(0, hu.focusProgress - 1.1 * dt);

        // CHECK FOR FRESH BIGFOOT FOOTPRINTS TO TRACK!
        if (hu.state !== 'tracking') {
          let bestPrint = null;
          let bestDist = 11.5;
          for (const fp of this.footprints) {
            if (fp.age > 17) continue;
            const d = Math.hypot(fp.x - hu.x, fp.z - hu.z);
            if (d < bestDist && this.hasLineOfSight(hu.x, hu.z, fp.x, fp.z)) {
              bestDist = d;
              bestPrint = fp;
            }
          }
          if (bestPrint) {
            hu.state = 'tracking';
            hu.trackId = bestPrint.id;
            hu.trackLostTimer = 0;
            this.audio.playTrackAlert();
            this.cb.onToast && this.cb.onToast('👣 A Hunter spotted your Bigfoot tracks and is following them!', 'warn');
          }
        }

        if (hu.state === 'tracking') {
          hu.rig.visionMat.color.set('#ff9f1c');
          hu.rig.visionMat.opacity = 0.3;
          hu.rig.alertBeacon.visible = true;
          hu.rig.alertBeacon.material.color.set('#ff9f1c');

          let targetFp = this.footprints.find(
            (fp) => fp.id > hu.trackId && Math.hypot(fp.x - hu.x, fp.z - hu.z) < TILE_SIZE * 1.5 && this.hasLineOfSight(hu.x, hu.z, fp.x, fp.z)
          );
          if (!targetFp) targetFp = this.footprints.find((fp) => fp.id === hu.trackId);

          if (targetFp) {
            const dx = targetFp.x - hu.x;
            const dz = targetFp.z - hu.z;
            const d = Math.hypot(dx, dz);
            if (d < 2.4) {
              hu.trackId = targetFp.id;
              const newer = this.footprints.find(
                (fp) => fp.id > hu.trackId && Math.hypot(fp.x - hu.x, fp.z - hu.z) < TILE_SIZE * 1.35 && this.hasLineOfSight(hu.x, hu.z, fp.x, fp.z)
              );
              if (!newer) {
                hu.trackLostTimer += dt;
                if (hu.trackLostTimer > 1.2) {
                  hu.state = 'patrol';
                  hu.trackId = null;
                  hu.curR = Math.round(hu.z / TILE_SIZE);
                  hu.curC = Math.round(hu.x / TILE_SIZE);
                  hu.nextR = hu.curR;
                  hu.nextC = hu.curC;
                  hu.prog = 1;
                }
              }
            } else {
              hu.trackLostTimer = 0;
              const tSpd = lvl.hunterTrackSpeed || lvl.hunterPatrolSpeed * 1.25;
              hu.x += (dx / d) * tSpd * dt;
              hu.z += (dz / d) * tSpd * dt;
              hu.yaw = lerpAngle(hu.yaw, Math.atan2(dx, dz), 11 * dt);
              hu.runCycle += dt * 12.5;
            }
          } else {
            hu.state = 'patrol';
            hu.trackId = null;
            hu.curR = Math.round(hu.z / TILE_SIZE);
            hu.curC = Math.round(hu.x / TILE_SIZE);
            hu.nextR = hu.curR;
            hu.nextC = hu.curC;
            hu.prog = 1;
          }
        } else {
          hu.state = 'patrol';
          hu.rig.visionMat.color.set('#ffe066');
          hu.rig.visionMat.opacity = 0.22;
          hu.rig.alertBeacon.visible = false;

          const speed = lvl.hunterPatrolSpeed;
          hu.prog += (speed / TILE_SIZE) * dt;
          if (hu.prog >= 1.0) {
            hu.curR = hu.nextR;
            hu.curC = hu.nextC;
            hu.prog = 0;

            const reverseDir = (hu.dir + 2) % 4;
            const choices = [];
            for (let d = 0; d < 4; d++) {
              if (d === reverseDir) continue;
              if (this.isWalkable(hu.curR + DIRS[d].dr, hu.curC + DIRS[d].dc)) choices.push(d);
            }
            if (choices.length === 0) hu.dir = reverseDir;
            else if (!(choices.includes(hu.dir) && Math.random() < 0.55)) {
              hu.dir = choices[Math.floor(Math.random() * choices.length)];
            }
            const nxt = this.stepTile(hu.curR, hu.curC, hu.dir);
            hu.nextR = nxt.r;
            hu.nextC = nxt.c;
          }

          hu.x = (hu.curC + (hu.nextC - hu.curC) * hu.prog) * TILE_SIZE;
          hu.z = (hu.curR + (hu.nextR - hu.curR) * hu.prog) * TILE_SIZE;
          hu.yaw = lerpAngle(hu.yaw, DIRS[hu.dir].yaw, 8 * dt);
          hu.runCycle += dt * 9.5;
        }
      }

      hu.rig.legL.rotation.x = Math.sin(hu.runCycle) * (hu.state === 'focusing' ? 0.1 : 0.75);
      hu.rig.legR.rotation.x = -Math.sin(hu.runCycle) * (hu.state === 'focusing' ? 0.1 : 0.75);
      hu.rig.root.position.set(hu.x, 0, hu.z);
      hu.rig.root.rotation.y = hu.yaw;
    }

    for (const car of this.carEntities) car.dangerBeacon.visible = anyFleeing;
    if (anyFleeing) {
      this.stats.chasePulseTimer -= dt;
      if (this.stats.chasePulseTimer <= 0) {
        this.audio.playChasePulse();
        this.stats.chasePulseTimer = 0.42;
      }
    }
  }

  updateProps(dt) {
    const t = this.stats.elapsed;
    for (const prop of this.animatedProps) {
      if (prop.type === 'jeep') prop.jeep.radarPivot.rotation.y += dt * 2.2;
    }
    for (const spot of this.hidingTreeSpots) {
      if (spot.ring) {
        const isNear = this.player.nearHideSpot === spot;
        spot.ring.scale.setScalar(isNear ? 1.15 + Math.sin(t * 9) * 0.1 : 0.95 + Math.sin(t * 3) * 0.05);
      }
    }
  }

  spawnBurst(x, y, z, color, count = 10) {
    const geo = new THREE.SphereGeometry(0.22, 6, 6);
    const mat = new THREE.MeshBasicMaterial({ color });
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z);
      this.scene.add(m);
      this.particles.push({
        mesh: m,
        vx: (Math.random() - 0.5) * 10,
        vy: 3 + Math.random() * 7,
        vz: (Math.random() - 0.5) * 10,
        life: 0.45 + Math.random() * 0.35,
      });
    }
  }

  updateParticles(dt) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const pt = this.particles[i];
      pt.life -= dt;
      if (pt.life <= 0) {
        this.scene.remove(pt.mesh);
        this.particles.splice(i, 1);
        continue;
      }
      pt.mesh.position.x += pt.vx * dt;
      pt.mesh.position.y += pt.vy * dt;
      pt.mesh.position.z += pt.vz * dt;
      pt.vy -= 18 * dt;
      pt.mesh.scale.setScalar(Math.max(0.01, pt.life * 1.4));
    }
  }

  updateCamera(dt) {
    const p = this.player;
    const isSprinting =
      !!(this.keys['ShiftLeft'] || this.keys['ShiftRight'] || this.sprintToggled) &&
      p.isMoving &&
      !p.isHiding &&
      p.windedTimer <= 0 &&
      p.stamina > 1;

    this.cameraYaw = lerpAngle(this.cameraYaw, DIRS[p.dir].yaw, 8.0 * dt);
    const fx = Math.sin(this.cameraYaw);
    const fz = Math.cos(this.cameraYaw);

    const strideBob = p.curSpeed > 2 && !p.isJumping && !p.isSliding ? Math.abs(Math.sin(p.runCycle)) * 0.36 : 0;
    const camDist = p.isHiding ? 9.8 : isSprinting ? 13.0 : 11.4;
    const camHeight = (p.isHiding ? 5.6 : 6.6) + p.y * 0.35 + strideBob;

    const desiredPos = new THREE.Vector3(p.x - fx * camDist, camHeight, p.z - fz * camDist);
    this.camera.position.lerp(desiredPos, 10 * dt);

    const lookTarget = new THREE.Vector3(p.x + fx * 10.5, 2.4 + p.y * 0.4, p.z + fz * 10.5);
    this.camera.lookAt(lookTarget);

    const targetFov = isSprinting ? 72 : 64;
    if (Math.abs(this.camera.fov - targetFov) > 0.1) {
      this.camera.fov = THREE.MathUtils.lerp(this.camera.fov, targetFov, 7 * dt);
      this.camera.updateProjectionMatrix();
    }
  }

  checkWinCondition() {
    if (this.stats.finished) return;
    if (
      this.stats.berriesCollected >= this.stats.berriesTotal &&
      this.stats.babiesReunited >= this.stats.babiesTotal
    ) {
      this.stats.finished = true;
      this.audio.playVictory();

      let stars = 1;
      const underPar = this.stats.elapsed <= this.level.parTime;
      const cleanStealth = this.stats.photosTaken === 0;
      if (underPar || cleanStealth) stars = 2;
      if (underPar && (cleanStealth || this.stats.camerasStolen > 0)) stars = 3;

      const timeBonus = Math.max(0, Math.round((this.level.parTime - this.stats.elapsed) * 10));
      this.stats.score += timeBonus;

      this.cb.onLevelComplete &&
        this.cb.onLevelComplete({
          levelId: this.level.id,
          stars,
          score: this.stats.score,
          elapsed: this.stats.elapsed,
          parTime: this.level.parTime,
          photosTaken: this.stats.photosTaken,
          camerasStolen: this.stats.camerasStolen,
        });
    }
  }

  triggerGameOver(car) {
    if (this.stats.finished) return;
    this.stats.finished = true;
    this.audio.playCarEscape();
    this.spawnBurst(car.x, 1.5, car.z, '#cccccc', 18);
    this.cb.onGameOver &&
      this.cb.onGameOver({
        levelId: this.level.id,
        score: this.stats.score,
        berriesCollected: this.stats.berriesCollected,
        berriesTotal: this.stats.berriesTotal,
        babiesReunited: this.stats.babiesReunited,
        babiesTotal: this.stats.babiesTotal,
      });
  }

  emitHUD() {
    if (!this.cb.onHUDUpdate) return;
    const p = this.player;

    let maxFocus = 0;
    let fleeingHunter = null;
    let anyTracking = false;
    for (const hu of this.hunters) {
      if (hu.focusProgress > maxFocus) maxFocus = hu.focusProgress;
      if (hu.state === 'fleeing') fleeingHunter = hu;
      if (hu.state === 'tracking') anyTracking = true;
    }

    let chaseProgress = 0;
    let hunterDist = 0;
    if (fleeingHunter && fleeingHunter.escapePath) {
      const remaining = Math.max(0, fleeingHunter.escapePath.length - fleeingHunter.escapeIdx);
      chaseProgress = 1 - remaining / Math.max(1, fleeingHunter.escapeTotalTiles);
      hunterDist = Math.round(Math.hypot(p.x - fleeingHunter.x, p.z - fleeingHunter.z));
    }

    this.cb.onHUDUpdate({
      levelName: this.level.name,
      berriesCollected: this.stats.berriesCollected,
      berriesTotal: this.stats.berriesTotal,
      babiesReunited: this.stats.babiesReunited,
      babiesTotal: this.stats.babiesTotal,
      score: this.stats.score,
      elapsed: this.stats.elapsed,
      stamina: p.stamina,
      winded: p.windedTimer > 0,
      honeyBoost: p.honeyBoostTimer > 0,
      isMoving: p.isMoving,
      isHiding: p.isHiding,
      nearHideTree: !!p.nearHideSpot,
      queuedTurn: p.queuedTurn,
      carriedBabies: p.carriedBabies.map((b) => b.species),
      maxFocus,
      isTracking: anyTracking && !fleeingHunter,
      isChasing: !!fleeingHunter,
      chaseProgress,
      hunterDist,
    });
  }
}
