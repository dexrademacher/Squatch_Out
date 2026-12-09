import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';
import { TILE_SIZE, LANE_OFFSET } from '../data/levels.js';

// Create a crisp 4-band storybook toon gradient texture
let sharedGradientMap = null;
function getToonGradient() {
  if (sharedGradientMap) return sharedGradientMap;
  const data = new Uint8Array([
    105, 105, 105, 255,
    165, 165, 165, 255,
    220, 220, 220, 255,
    255, 255, 255, 255,
  ]);
  const tex = new THREE.DataTexture(data, 4, 1, THREE.RGBAFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  sharedGradientMap = tex;
  return tex;
}

export function toonMat(color, extra = {}) {
  return new THREE.MeshToonMaterial({
    color,
    gradientMap: getToonGradient(),
    ...extra,
  });
}

// Procedural diagonal Seussian striped bark texture
function createStripedTexture(primaryHex, stripeHex, repeatY = 3) {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = primaryHex;
  ctx.fillRect(0, 0, 128, 128);

  ctx.strokeStyle = stripeHex;
  ctx.lineWidth = 18;
  for (let i = -128; i < 256; i += 40) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 128, 128);
    ctx.stroke();
  }
  // Ink sketch accent lines
  ctx.strokeStyle = 'rgba(30, 18, 10, 0.25)';
  ctx.lineWidth = 3;
  for (let i = -128; i < 256; i += 40) {
    ctx.beginPath();
    ctx.moveTo(i + 9, 0);
    ctx.lineTo(i + 137, 128);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Procedural mushroom polka-dot texture
function createPolkaDotTexture(baseHex, dotHex) {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = dotHex;
  const spots = [
    [26, 26, 12], [84, 22, 10], [56, 60, 14],
    [18, 92, 11], [100, 88, 13], [64, 112, 9],
  ];
  for (const [x, y, r] of spots) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Procedural red plaid texture for Sasquatch Hunters
function createPlaidTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#cc3028';
  ctx.fillRect(0, 0, 64, 64);
  ctx.fillStyle = 'rgba(30, 14, 14, 0.45)';
  ctx.fillRect(0, 8, 64, 10);
  ctx.fillRect(0, 40, 64, 10);
  ctx.fillRect(8, 0, 10, 64);
  ctx.fillRect(40, 0, 10, 64);
  ctx.fillStyle = 'rgba(255, 225, 160, 0.35)';
  ctx.fillRect(0, 26, 64, 3);
  ctx.fillRect(26, 0, 3, 64);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Procedural mossy ground texture
function createGroundTexture(baseHex, accentHex) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);

  // Whimsical Seussian grass tufts & speckles
  for (let i = 0; i < 140; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const r = 3 + Math.random() * 8;
    ctx.fillStyle = i % 2 === 0 ? accentHex : 'rgba(255,255,255,0.08)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(18, 18);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Procedural 3-lane cobblestone/dirt trail texture
function createTrailTexture(trailHex, borderHex) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = trailHex;
  ctx.fillRect(0, 0, 256, 256);

  // Subtle pebble dots
  ctx.fillStyle = 'rgba(110, 74, 36, 0.14)';
  for (let i = 0; i < 90; i++) {
    ctx.beginPath();
    ctx.ellipse(Math.random() * 256, Math.random() * 256, 4 + Math.random() * 6, 2 + Math.random() * 4, Math.random() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle dashed lane divider hints
  ctx.strokeStyle = 'rgba(255, 245, 215, 0.35)';
  ctx.lineWidth = 4;
  ctx.setLineDash([14, 18]);
  ctx.beginPath();
  ctx.moveTo(85, 0);
  ctx.lineTo(85, 256);
  ctx.moveTo(171, 0);
  ctx.lineTo(171, 256);
  ctx.stroke();

  // Soft mossy trim
  ctx.fillStyle = borderHex;
  ctx.globalAlpha = 0.28;
  ctx.fillRect(0, 0, 12, 256);
  ctx.fillRect(244, 0, 12, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// =====================================================================
// HENRY THE SASQUATCH — Meshy AI Animated Rigged Sasquatch GLB + Instant Fallback
// =====================================================================
let cachedHenryGLTF = null;
let henryGLBPromise = null;

export function preloadHenryGLB(url = './assets/models/henry_sasquatch.glb') {
  if (cachedHenryGLTF) return Promise.resolve(cachedHenryGLTF);
  if (!henryGLBPromise) {
    const loader = new GLTFLoader();
    henryGLBPromise = new Promise((resolve, reject) => {
      loader.load(
        url,
        (gltf) => {
          cachedHenryGLTF = gltf;
          resolve(gltf);
        },
        undefined,
        (err) => {
          henryGLBPromise = null;
          reject(err);
        }
      );
    });
  }
  return henryGLBPromise;
}

export function createHenryModel() {
  const root = new THREE.Group();
  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  const fallbackGroup = new THREE.Group();
  bodyPivot.add(fallbackGroup);

  const glbHolder = new THREE.Group();
  bodyPivot.add(glbHolder);

  const furOrange = toonMat('#d9782d');
  const furDark = toonMat('#a64d17');
  const furInk = toonMat('#381a0a');
  const skinPeach = toonMat('#edc497');
  const eyeWhite = new THREE.MeshBasicMaterial({ color: '#ffffff' });
  const eyePupil = new THREE.MeshBasicMaterial({ color: '#1b120e' });

  // Torso (slightly hunched forward, shaggy pear shape)
  const torso = new THREE.Group();
  torso.position.set(0, 2.35, 0);
  fallbackGroup.add(torso);

  const torsoCore = new THREE.Mesh(new THREE.CapsuleGeometry(0.62, 1.05, 8, 12), furOrange);
  torsoCore.castShadow = true;
  torso.add(torsoCore);

  // Shaggy spiky fur tufts around shoulders & back (signature Henry look!)
  const tuftGeo = new THREE.ConeGeometry(0.2, 0.65, 5);
  const tuftCoords = [
    // Swept-back mane tufts
    [0, 0.72, -0.45, -1.1, 0, 0],
    [-0.28, 0.68, -0.42, -1.0, 0.2, 0.3],
    [0.28, 0.68, -0.42, -1.0, -0.2, -0.3],
    [0, 0.45, -0.58, -1.25, 0, 0],
    [-0.38, 0.38, -0.42, -1.0, 0.35, 0.45],
    [0.38, 0.38, -0.42, -1.0, -0.35, -0.45],
    // Side hip & chest shaggy spikes
    [-0.58, 0.1, 0, 0, 0, 1.3],
    [0.58, 0.1, 0, 0, 0, -1.3],
    [-0.55, -0.35, -0.15, -0.3, 0, 1.4],
    [0.55, -0.35, -0.15, -0.3, 0, -1.4],
    [0, -0.45, -0.52, -1.3, 0, 0],
  ];
  tuftCoords.forEach(([x, y, z, rx, ry, rz], idx) => {
    const spike = new THREE.Mesh(tuftGeo, idx % 3 === 0 ? furDark : furOrange);
    spike.position.set(x, y, z);
    spike.rotation.set(rx, ry, rz);
    spike.castShadow = true;
    torso.add(spike);
  });

  // Head
  const head = new THREE.Group();
  head.position.set(0, 1.05, 0.12);
  torso.add(head);

  const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.56, 14, 12), furOrange);
  cranium.scale.set(0.95, 1.05, 0.96);
  cranium.castShadow = true;
  head.add(cranium);

  // Crown spiky tufts & windswept hair flying back (exact Drive silhouette!)
  const headTufts = [
    [0, 0.56, -0.08, -0.5, 0, 0],
    [-0.22, 0.5, -0.15, -0.65, 0, 0.35],
    [0.22, 0.5, -0.15, -0.65, 0, -0.35],
    [0, 0.32, -0.52, -1.3, 0, 0],
    [-0.28, 0.2, -0.48, -1.15, 0.2, 0.4],
    [0.28, 0.2, -0.48, -1.15, -0.2, -0.4],
    [-0.45, 0.05, -0.1, 0, 0, 1.15],
    [0.45, 0.05, -0.1, 0, 0, -1.15],
  ];
  headTufts.forEach(([x, y, z, rx, ry, rz], i) => {
    const t = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.55, 5), i % 2 === 0 ? furOrange : furDark);
    t.position.set(x, y, z);
    t.rotation.set(rx, ry, rz);
    head.add(t);
  });

  // Wide friendly peach-tan snout (signature Henry smile!)
  const snout = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 10), skinPeach);
  snout.scale.set(1.18, 0.78, 0.85);
  snout.position.set(0, -0.12, 0.42);
  head.add(snout);

  // Smile line
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.035, 6, 14, Math.PI), furInk);
  smile.position.set(0, -0.14, 0.67);
  smile.rotation.z = Math.PI;
  head.add(smile);

  // Cute nostrils
  const nostrilGeo = new THREE.SphereGeometry(0.035, 6, 6);
  const nL = new THREE.Mesh(nostrilGeo, furInk);
  nL.position.set(-0.08, -0.02, 0.72);
  const nR = new THREE.Mesh(nostrilGeo, furInk);
  nR.position.set(0.08, -0.02, 0.72);
  head.add(nL, nR);

  // Big bulging expressive cartoon white eyes
  const eyeGeo = new THREE.SphereGeometry(0.17, 10, 10);
  const pupilGeo = new THREE.SphereGeometry(0.075, 8, 8);
  const eyeL = new THREE.Mesh(eyeGeo, eyeWhite);
  eyeL.scale.set(0.95, 1.18, 0.75);
  eyeL.position.set(-0.18, 0.16, 0.48);
  const pupL = new THREE.Mesh(pupilGeo, eyePupil);
  pupL.position.set(-0.17, 0.16, 0.6);

  const eyeR = new THREE.Mesh(eyeGeo, eyeWhite);
  eyeR.scale.set(0.95, 1.18, 0.75);
  eyeR.position.set(0.18, 0.16, 0.48);
  const pupR = new THREE.Mesh(pupilGeo, eyePupil);
  pupR.position.set(0.17, 0.16, 0.6);

  // Expressive shaggy eyebrows
  const browGeo = new THREE.BoxGeometry(0.24, 0.07, 0.09);
  const browL = new THREE.Mesh(browGeo, furInk);
  browL.position.set(-0.19, 0.34, 0.5);
  browL.rotation.z = 0.15;
  const browR = new THREE.Mesh(browGeo, furInk);
  browR.position.set(0.19, 0.34, 0.5);
  browR.rotation.z = -0.15;
  head.add(eyeL, pupL, eyeR, pupR, browL, browR);

  // Extra-long gangly shaggy arms + peach paddle hands
  function buildArm(side) {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.74, 0.58, 0);

    const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.95, 6, 8), furOrange);
    upper.position.set(side * 0.08, -0.5, 0);
    upper.castShadow = true;
    pivot.add(upper);

    const lower = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.9, 6, 8), furOrange);
    lower.position.set(side * 0.12, -1.35, 0.08);
    lower.rotation.x = -0.2;
    lower.castShadow = true;
    pivot.add(lower);

    // Elbow & wrist fur spikes
    const sp1 = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.42, 4), furDark);
    sp1.position.set(side * 0.24, -0.92, -0.1);
    sp1.rotation.z = -side * 1.1;
    pivot.add(sp1);

    const sp2 = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.36, 4), furOrange);
    sp2.position.set(side * 0.24, -1.5, -0.05);
    sp2.rotation.z = -side * 1.25;
    pivot.add(sp2);

    // Peach paddle hand
    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.38, 0.24), skinPeach);
    hand.position.set(side * 0.14, -1.96, 0.16);
    hand.castShadow = true;
    pivot.add(hand);

    return pivot;
  }

  const armL = buildArm(-1);
  const armR = buildArm(1);
  torso.add(armL, armR);

  // Long skinny shaggy legs + sweeping pointed big feet!
  function buildLeg(side) {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.34, 1.48, 0);

    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.19, 1.15, 6, 8), furOrange);
    leg.position.set(0, -0.68, 0);
    leg.castShadow = true;
    pivot.add(leg);

    const spike = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.4, 4), furDark);
    spike.position.set(side * 0.2, -0.78, -0.1);
    spike.rotation.z = -side * 1.2;
    pivot.add(spike);

    // GIANT sweeping pointed Sasquatch foot (emphasized Bigfoot silhouette + padded sole!)
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.28, 1.48), furOrange);
    foot.position.set(0, -1.38, 0.42);
    foot.castShadow = true;
    pivot.add(foot);

    const sole = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.08, 1.32), skinPeach);
    sole.position.set(0, -1.52, 0.44);
    pivot.add(sole);

    for (let ti = -2; ti <= 2; ti++) {
      const toe = new THREE.Mesh(new THREE.SphereGeometry(0.11, 6, 6), skinPeach);
      toe.position.set(ti * 0.13, -1.42, 1.18 + (ti === 0 ? 0.08 : 0));
      pivot.add(toe);
    }

    return pivot;
  }

  const legL = buildLeg(-1);
  const legR = buildLeg(1);
  fallbackGroup.add(legL, legR);

  // Anchor on Henry's shoulder/back for riding baby animals!
  const carryAnchor = new THREE.Group();
  carryAnchor.position.set(0, 2.95, -0.75);
  bodyPivot.add(carryAnchor);

  // Drop shadow disc under Henry
  const shadowDisc = new THREE.Mesh(
    new THREE.CircleGeometry(1.25, 16),
    new THREE.MeshBasicMaterial({ color: '#1b2b14', transparent: true, opacity: 0.35 })
  );
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = 0.06;
  root.add(shadowDisc);

  const rig = {
    root,
    bodyPivot,
    fallbackGroup,
    glbHolder,
    torso,
    head,
    armL,
    armR,
    legL,
    legR,
    carryAnchor,
    shadowDisc,
    isGLB: false,
    mixer: null,
    actions: {},
    activeAction: null,
  };

  function attachGLB(gltf) {
    if (!gltf || !gltf.scene) return;
    const model = SkeletonUtils.clone(gltf.scene);
    model.scale.setScalar(2.55);
    model.traverse((obj) => {
      if (obj.isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
        obj.frustumCulled = false;
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const m of mats) {
          if (!m) continue;
          if (typeof m.metalness === 'number') m.metalness = Math.min(m.metalness, 0.15);
          if (typeof m.roughness === 'number') m.roughness = Math.max(m.roughness, 0.68);
          if (typeof m.envMapIntensity === 'number') m.envMapIntensity = 0.6;
          m.needsUpdate = true;
        }
      }
    });

    glbHolder.add(model);
    fallbackGroup.visible = false;

    const mixer = new THREE.AnimationMixer(model);
    const clips = gltf.animations || [];
    const walkClip =
      THREE.AnimationClip.findByName(clips, 'Walking') ||
      clips.find((c) => /walk/i.test(c.name)) ||
      clips[1] ||
      clips[0];
    const runClip =
      THREE.AnimationClip.findByName(clips, 'Running') ||
      clips.find((c) => /run/i.test(c.name)) ||
      clips[0];

    const actions = {};
    if (walkClip) {
      actions.walking = mixer.clipAction(walkClip);
      actions.walking.setLoop(THREE.LoopRepeat);
    }
    if (runClip) {
      actions.running = mixer.clipAction(runClip);
      actions.running.setLoop(THREE.LoopRepeat);
    }

    if (actions.walking) {
      actions.walking.enabled = true;
      actions.walking.setEffectiveWeight(1);
      actions.walking.play();
      actions.walking.time = 0.25;
      mixer.update(0);
      actions.walking.paused = true;
      rig.activeAction = actions.walking;
    } else if (actions.running) {
      actions.running.enabled = true;
      actions.running.setEffectiveWeight(1);
      actions.running.play();
      actions.running.time = 0.15;
      mixer.update(0);
      actions.running.paused = true;
      rig.activeAction = actions.running;
    }

    rig.mixer = mixer;
    rig.actions = actions;
    rig.isGLB = true;
  }

  if (cachedHenryGLTF) {
    attachGLB(cachedHenryGLTF);
  } else {
    preloadHenryGLB().then(attachGLB).catch(() => {});
  }

  return rig;
}

export function createFootprintMesh(side = 1) {
  const g = new THREE.Group();
  const mat = new THREE.MeshBasicMaterial({
    color: '#5c3a1a',
    transparent: true,
    opacity: 0.78,
    depthWrite: false,
  });
  const rimMat = new THREE.MeshBasicMaterial({
    color: '#ffcf7d',
    transparent: true,
    opacity: 0.52,
    depthWrite: false,
  });

  const sole = new THREE.Mesh(new THREE.CircleGeometry(0.75, 12), mat);
  sole.rotation.x = -Math.PI / 2;
  sole.scale.set(0.78, 1.35, 1);
  g.add(sole);

  const rim = new THREE.Mesh(new THREE.RingGeometry(0.72, 0.88, 12), rimMat);
  rim.rotation.x = -Math.PI / 2;
  rim.scale.set(0.78, 1.35, 1);
  g.add(rim);

  for (let ti = -2; ti <= 2; ti++) {
    const toe = new THREE.Mesh(new THREE.CircleGeometry(0.15, 8), mat);
    toe.rotation.x = -Math.PI / 2;
    toe.position.set(ti * 0.22, 0.01, 1.05 + (ti === 0 ? 0.12 : 0));
    g.add(toe);
  }
  g.rotation.y = side * 0.12;
  g.userData = { mat, rimMat };
  return g;
}

function crossfadeAction(rig, nextAction, duration = 0.18) {
  if (!nextAction) return;
  if (rig.activeAction === nextAction) {
    nextAction.enabled = true;
    return;
  }
  const prev = rig.activeAction;
  nextAction.reset();
  nextAction.enabled = true;
  nextAction.setEffectiveWeight(1);
  nextAction.play();
  if (prev) {
    prev.crossFadeTo(nextAction, duration, true);
  } else {
    nextAction.fadeIn(duration);
  }
  rig.activeAction = nextAction;
}

export function animateHenry(rig, dt, state) {
  const { isMoving, isSprinting, isJumping, isSliding, isHiding, stumbleTimer, runCycle } = state;

  if (rig.isGLB && rig.mixer) {
    const walkAct = rig.actions.walking || rig.actions.running;
    const runAct = rig.actions.running || rig.actions.walking;

    if (isHiding) {
      if (rig.activeAction) rig.activeAction.paused = true;
      rig.bodyPivot.position.y = THREE.MathUtils.lerp(rig.bodyPivot.position.y, -0.55, 10 * dt);
      rig.bodyPivot.rotation.x = THREE.MathUtils.lerp(rig.bodyPivot.rotation.x, 0.2, 10 * dt);
      rig.bodyPivot.rotation.y = Math.sin(runCycle * 0.9) * 0.48;
      rig.bodyPivot.rotation.z = THREE.MathUtils.lerp(rig.bodyPivot.rotation.z, 0, 10 * dt);
      rig.bodyPivot.scale.set(1, 0.88, 1);
      rig.mixer.update(dt);
      return;
    }

    if (isSliding) {
      crossfadeAction(rig, runAct, 0.12);
      if (runAct) {
        runAct.paused = false;
        runAct.setEffectiveTimeScale(0.18);
      }
      rig.bodyPivot.position.y = THREE.MathUtils.lerp(rig.bodyPivot.position.y, -1.0, 14 * dt);
      rig.bodyPivot.rotation.x = THREE.MathUtils.lerp(rig.bodyPivot.rotation.x, -0.82, 14 * dt);
      rig.bodyPivot.rotation.y = THREE.MathUtils.lerp(rig.bodyPivot.rotation.y, 0, 14 * dt);
      rig.bodyPivot.rotation.z = THREE.MathUtils.lerp(rig.bodyPivot.rotation.z, 0, 14 * dt);
      rig.bodyPivot.scale.set(1, 0.72, 1);
      rig.mixer.update(dt);
      return;
    }

    if (!isMoving && !isJumping) {
      crossfadeAction(rig, walkAct, 0.18);
      if (walkAct) {
        walkAct.setEffectiveTimeScale(0);
        walkAct.paused = true;
      }
      rig.bodyPivot.position.y = THREE.MathUtils.lerp(rig.bodyPivot.position.y, 0, 10 * dt);
      rig.bodyPivot.rotation.x = THREE.MathUtils.lerp(rig.bodyPivot.rotation.x, 0, 10 * dt);
      rig.bodyPivot.rotation.y = THREE.MathUtils.lerp(rig.bodyPivot.rotation.y, 0, 10 * dt);
      rig.bodyPivot.rotation.z = THREE.MathUtils.lerp(rig.bodyPivot.rotation.z, 0, 10 * dt);
      rig.bodyPivot.scale.set(1, 1 + Math.sin(runCycle * 1.2) * 0.015, 1);
      rig.mixer.update(dt);
      return;
    }

    if (isJumping) {
      crossfadeAction(rig, runAct, 0.14);
      if (runAct) {
        runAct.paused = false;
        runAct.setEffectiveTimeScale(0.35);
      }
      rig.bodyPivot.position.y = THREE.MathUtils.lerp(rig.bodyPivot.position.y, 0, 12 * dt);
      rig.bodyPivot.rotation.x = THREE.MathUtils.lerp(rig.bodyPivot.rotation.x, 0.18, 12 * dt);
      rig.bodyPivot.rotation.y = THREE.MathUtils.lerp(rig.bodyPivot.rotation.y, 0, 12 * dt);
      rig.bodyPivot.rotation.z = THREE.MathUtils.lerp(rig.bodyPivot.rotation.z, 0, 12 * dt);
      rig.bodyPivot.scale.set(1, 1, 1);
      rig.mixer.update(dt);
      return;
    }

    // Moving / Running / Sprinting
    if (isSprinting) {
      crossfadeAction(rig, runAct, 0.18);
      if (runAct) {
        runAct.paused = false;
        runAct.setEffectiveTimeScale(stumbleTimer > 0 ? 0.75 : 1.35);
      }
      rig.bodyPivot.rotation.x = THREE.MathUtils.lerp(rig.bodyPivot.rotation.x, stumbleTimer > 0 ? -0.22 : 0.16, 12 * dt);
    } else {
      crossfadeAction(rig, walkAct, 0.18);
      if (walkAct) {
        walkAct.paused = false;
        walkAct.setEffectiveTimeScale(stumbleTimer > 0 ? 0.85 : 1.75);
      }
      rig.bodyPivot.rotation.x = THREE.MathUtils.lerp(rig.bodyPivot.rotation.x, stumbleTimer > 0 ? -0.22 : 0.08, 12 * dt);
    }

    rig.bodyPivot.position.y = THREE.MathUtils.lerp(rig.bodyPivot.position.y, 0, 12 * dt);
    rig.bodyPivot.rotation.y = THREE.MathUtils.lerp(rig.bodyPivot.rotation.y, 0, 12 * dt);
    rig.bodyPivot.rotation.z = stumbleTimer > 0 ? Math.sin(runCycle * 4.5) * 0.2 : THREE.MathUtils.lerp(rig.bodyPivot.rotation.z, 0, 10 * dt);
    rig.bodyPivot.scale.set(1, 1, 1);
    rig.mixer.update(dt);
    return;
  }

  // Fallback procedural animation when GLB is still loading
  if (isHiding) {
    rig.bodyPivot.position.y = THREE.MathUtils.lerp(rig.bodyPivot.position.y, -0.55, 10 * dt);
    rig.bodyPivot.rotation.x = THREE.MathUtils.lerp(rig.bodyPivot.rotation.x, 0.25, 10 * dt);
    rig.torso.rotation.y = Math.sin(runCycle * 0.9) * 0.45;
    rig.head.rotation.y = Math.sin(runCycle * 1.4) * 0.55;
    rig.armL.rotation.x = -0.9;
    rig.armR.rotation.x = -0.9;
    rig.legL.rotation.x = -0.45;
    rig.legR.rotation.x = 0.35;
    return;
  }

  if (isSliding) {
    rig.bodyPivot.position.y = THREE.MathUtils.lerp(rig.bodyPivot.position.y, -1.15, 14 * dt);
    rig.bodyPivot.rotation.x = THREE.MathUtils.lerp(rig.bodyPivot.rotation.x, -1.1, 14 * dt);
    rig.armL.rotation.x = 0.8;
    rig.armR.rotation.x = 0.8;
    rig.legL.rotation.x = 0.2;
    rig.legR.rotation.x = -0.25;
    rig.torso.rotation.y = 0;
    return;
  }

  // Idle breathing when standing still (no auto-forward!)
  if (!isMoving && !isJumping) {
    rig.bodyPivot.position.y = THREE.MathUtils.lerp(rig.bodyPivot.position.y, Math.sin(runCycle * 1.2) * 0.06, 10 * dt);
    rig.bodyPivot.rotation.x = THREE.MathUtils.lerp(rig.bodyPivot.rotation.x, 0.05, 10 * dt);
    rig.torso.rotation.z = THREE.MathUtils.lerp(rig.torso.rotation.z, 0, 10 * dt);
    rig.torso.rotation.y = THREE.MathUtils.lerp(rig.torso.rotation.y, 0, 10 * dt);
    rig.legL.rotation.x = THREE.MathUtils.lerp(rig.legL.rotation.x, 0, 12 * dt);
    rig.legR.rotation.x = THREE.MathUtils.lerp(rig.legR.rotation.x, 0, 12 * dt);
    rig.armL.rotation.x = THREE.MathUtils.lerp(rig.armL.rotation.x, 0.08, 10 * dt);
    rig.armR.rotation.x = THREE.MathUtils.lerp(rig.armR.rotation.x, -0.08, 10 * dt);
    return;
  }

  // Emphasized large loping Bigfoot strides!
  rig.bodyPivot.position.y = THREE.MathUtils.lerp(
    rig.bodyPivot.position.y,
    isJumping ? 0.2 : Math.abs(Math.sin(runCycle)) * (isSprinting ? 0.62 : 0.44),
    14 * dt
  );

  const leanForward = stumbleTimer > 0 ? -0.35 : isSprinting ? 0.38 : 0.2;
  rig.bodyPivot.rotation.x = THREE.MathUtils.lerp(rig.bodyPivot.rotation.x, leanForward, 12 * dt);

  if (stumbleTimer > 0) {
    rig.torso.rotation.z = Math.sin(runCycle * 4.5) * 0.35;
  } else {
    rig.torso.rotation.z = THREE.MathUtils.lerp(rig.torso.rotation.z, Math.sin(runCycle) * 0.12, 10 * dt);
  }
  rig.torso.rotation.y = Math.sin(runCycle) * (isSprinting ? 0.24 : 0.16);
  rig.head.rotation.y = -rig.torso.rotation.y * 0.6;

  if (isJumping) {
    rig.armL.rotation.x = -1.65;
    rig.armR.rotation.x = -1.35;
    rig.legL.rotation.x = -0.85;
    rig.legR.rotation.x = 0.72;
  } else {
    const amp = isSprinting ? 1.42 : 1.15;
    const swing = Math.sin(runCycle) * amp;
    rig.legL.rotation.x = swing;
    rig.legR.rotation.x = -swing;
    rig.armL.rotation.x = -swing * 1.1;
    rig.armR.rotation.x = swing * 1.1;
  }
}

// =====================================================================
// SASQUATCH HUNTER — Goofy plaid explorer with pith helmet, giant camera
// and visible floor searchlight Vision Cone!
// =====================================================================
export function createHunterModel(visionRange = 25, visionAngle = 0.56) {
  const root = new THREE.Group();

  const plaidMat = new THREE.MeshToonMaterial({ map: createPlaidTexture(), gradientMap: getToonGradient() });
  const vestMat = toonMat('#c5a365');
  const pantsMat = toonMat('#5e6b47');
  const skinMat = toonMat('#f2c29b');
  const helmetMat = toonMat('#d9c27e');
  const bootMat = toonMat('#4d321f');
  const beardMat = toonMat('#6e4426');
  const camBodyMat = toonMat('#323740');
  const lensMat = toonMat('#73d4ff', { emissive: '#1e6e94', emissiveIntensity: 0.45 });
  const flashMat = new THREE.MeshBasicMaterial({ color: '#fff3a8' });

  const body = new THREE.Group();
  root.add(body);

  // Legs
  const legL = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.72, 6, 8), pantsMat);
  legL.position.set(-0.24, 0.62, 0);
  legL.castShadow = true;
  const bootL = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.22, 0.44), bootMat);
  bootL.position.set(0, -0.45, 0.08);
  legL.add(bootL);

  const legR = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.72, 6, 8), pantsMat);
  legR.position.set(0.24, 0.62, 0);
  legR.castShadow = true;
  const bootR = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.22, 0.44), bootMat);
  bootR.position.set(0, -0.45, 0.08);
  legR.add(bootR);
  body.add(legL, legR);

  // Torso (plaid shirt + safari vest)
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.38, 1.12, 10), plaidMat);
  torso.position.set(0, 1.56, 0);
  torso.castShadow = true;
  body.add(torso);

  const vest = new THREE.Mesh(new THREE.CylinderGeometry(0.49, 0.42, 0.96, 10), vestMat);
  vest.position.set(0, 1.56, -0.02);
  body.add(vest);

  // Backpack
  const pack = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.8, 0.36), toonMat('#7a6a42'));
  pack.position.set(0, 1.62, -0.46);
  pack.castShadow = true;
  body.add(pack);

  // Head + Beard + Crooked Pith Helmet
  const head = new THREE.Group();
  head.position.set(0, 2.45, 0.04);
  body.add(head);

  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 10), skinMat);
  skull.castShadow = true;
  head.add(skull);

  const beard = new THREE.Mesh(new THREE.SphereGeometry(0.26, 10, 8), beardMat);
  beard.scale.set(1.05, 0.85, 0.85);
  beard.position.set(0, -0.18, 0.22);
  head.add(beard);

  const eyeGeo = new THREE.SphereGeometry(0.08, 8, 8);
  const eL = new THREE.Mesh(eyeGeo, new THREE.MeshBasicMaterial({ color: '#ffffff' }));
  eL.position.set(-0.13, 0.05, 0.31);
  const eR = eL.clone();
  eR.position.x = 0.13;
  const pGeo = new THREE.SphereGeometry(0.04, 6, 6);
  const pL = new THREE.Mesh(pGeo, new THREE.MeshBasicMaterial({ color: '#111' }));
  pL.position.set(-0.13, 0.05, 0.37);
  const pR = pL.clone();
  pR.position.x = 0.13;
  head.add(eL, eR, pL, pR);

  // Crooked Seussian Pith Helmet
  const helmet = new THREE.Group();
  helmet.position.set(0, 0.26, 0);
  helmet.rotation.z = 0.12;
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), helmetMat);
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.62, 0.08, 14), helmetMat);
  brim.position.y = 0.02;
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.43, 0.1, 12), toonMat('#b84434'));
  band.position.y = 0.09;
  helmet.add(dome, brim, band);
  head.add(helmet);

  // Arms + Giant Vintage Flash Camera
  const armsPivot = new THREE.Group();
  armsPivot.position.set(0, 1.92, 0.18);
  body.add(armsPivot);

  const armL = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.68, 6, 8), plaidMat);
  armL.position.set(-0.46, -0.15, 0.35);
  armL.rotation.x = Math.PI * 0.42;
  const armR = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.68, 6, 8), plaidMat);
  armR.position.set(0.46, -0.15, 0.35);
  armR.rotation.x = Math.PI * 0.42;
  armsPivot.add(armL, armR);

  // Oversized Vintage Camera!
  const cameraGroup = new THREE.Group();
  cameraGroup.position.set(0, -0.05, 0.68);
  const camBox = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.48, 0.42), camBodyMat);
  const camLens = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.22, 0.42, 12), toonMat('#1c2026'));
  camLens.rotation.x = Math.PI / 2;
  camLens.position.z = 0.32;
  const lensGlass = new THREE.Mesh(new THREE.CircleGeometry(0.16, 12), lensMat);
  lensGlass.position.z = 0.54;
  const flashStem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.35, 6), toonMat('#9aa4b2'));
  flashStem.position.set(0.18, 0.36, 0);
  const flashBulb = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 10), flashMat);
  flashBulb.position.set(0.18, 0.58, 0);
  cameraGroup.add(camBox, camLens, lensGlass, flashStem, flashBulb);
  armsPivot.add(cameraGroup);

  // Glowing golden aura ring around camera when fleeing with Henry's photo!
  const cameraGlow = new THREE.Mesh(
    new THREE.RingGeometry(0.45, 0.68, 18),
    new THREE.MeshBasicMaterial({ color: '#ffe14d', side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
  );
  cameraGlow.position.set(0, 0.42, 0);
  cameraGlow.visible = false;
  cameraGroup.add(cameraGlow);

  // Stunned orbiting stars (shown after Henry steals their camera!)
  const stunGroup = new THREE.Group();
  stunGroup.position.set(0, 3.2, 0);
  stunGroup.visible = false;
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), new THREE.MeshBasicMaterial({ color: '#ffd93d' }));
    star.position.set(Math.cos(a) * 0.65, 0, Math.sin(a) * 0.65);
    stunGroup.add(star);
  }
  body.add(stunGroup);

  // Translucent Vision Cone wedge on ground!
  const coneRadius = visionRange;
  const coneShape = new THREE.Shape();
  coneShape.moveTo(0, 0);
  const halfAngle = visionAngle;
  const steps = 16;
  for (let i = 0; i <= steps; i++) {
    const a = -halfAngle + (i / steps) * (halfAngle * 2);
    coneShape.lineTo(Math.sin(a) * coneRadius, Math.cos(a) * coneRadius);
  }
  coneShape.closePath();
  const coneGeo = new THREE.ShapeGeometry(coneShape);
  coneGeo.rotateX(Math.PI / 2); // Maps shape +Y to world +Z!
  const visionMat = new THREE.MeshBasicMaterial({
    color: '#ffe066',
    transparent: true,
    opacity: 0.24,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const visionCone = new THREE.Mesh(coneGeo, visionMat);
  visionCone.position.y = 0.14;
  root.add(visionCone);

  // Floating "!" or "RUN!" badge beacon above hunter
  const alertBeacon = new THREE.Mesh(
    new THREE.ConeGeometry(0.32, 0.85, 6),
    new THREE.MeshBasicMaterial({ color: '#ff3b3b' })
  );
  alertBeacon.rotation.x = Math.PI;
  alertBeacon.position.set(0, 4.1, 0);
  alertBeacon.visible = false;
  root.add(alertBeacon);

  return {
    root,
    body,
    legL,
    legR,
    armsPivot,
    cameraGroup,
    cameraGlow,
    flashBulb,
    stunGroup,
    visionCone,
    visionMat,
    alertBeacon,
  };
}

// =====================================================================
// PARKED ESCAPE JEEP — Quirky Seussian wood-paneled turquoise station wagon!
// =====================================================================
export function createEscapeJeep() {
  const group = new THREE.Group();

  const bodyTeal = toonMat('#28a7ad');
  const woodPanel = toonMat('#b8743b');
  const roofCream = toonMat('#f2e5c6');
  const glassMat = toonMat('#9ce6ff');
  const wheelMat = toonMat('#28282b');
  const hubMat = toonMat('#e6d2a2');

  // Chassis
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.35, 5.4), bodyTeal);
  chassis.position.set(0, 1.25, 0);
  chassis.castShadow = true;
  group.add(chassis);

  // Wood side panels
  const woodL = new THREE.Mesh(new THREE.BoxGeometry(3.52, 0.72, 3.8), woodPanel);
  woodL.position.set(0, 1.18, -0.15);
  group.add(woodL);

  // Cabin
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(3.05, 1.3, 3.3), roofCream);
  cabin.position.set(0, 2.52, -0.45);
  cabin.castShadow = true;
  group.add(cabin);

  // Windows
  const windshield = new THREE.Mesh(new THREE.BoxGeometry(2.75, 0.9, 3.4), glassMat);
  windshield.position.set(0, 2.5, -0.45);
  group.add(windshield);
  const sideWin = new THREE.Mesh(new THREE.BoxGeometry(3.15, 0.85, 2.75), glassMat);
  sideWin.position.set(0, 2.5, -0.45);
  group.add(sideWin);

  // Luggage + spinning SQUATCH RADAR dish on roof!
  const bag = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.55, 1.5), toonMat('#c45b43'));
  bag.position.set(0, 3.42, -0.95);
  group.add(bag);

  const radarPivot = new THREE.Group();
  radarPivot.position.set(0, 3.35, 0.55);
  const radarPole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 0.9, 8), toonMat('#7d8791'));
  radarPole.position.y = 0.45;
  const radarDish = new THREE.Mesh(
    new THREE.SphereGeometry(0.75, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.45),
    toonMat('#dce3ea', { side: THREE.DoubleSide })
  );
  radarDish.rotation.x = Math.PI * 0.75;
  radarDish.position.set(0, 1.05, 0.15);
  const radarTip = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 8), new THREE.MeshBasicMaterial({ color: '#ff4242' }));
  radarTip.position.set(0, 1.28, 0.42);
  radarPivot.add(radarPole, radarDish, radarTip);
  group.add(radarPivot);

  // Headlights
  const lightGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.16, 10);
  lightGeo.rotateX(Math.PI / 2);
  const hlMat = new THREE.MeshBasicMaterial({ color: '#fff4a8' });
  const hlL = new THREE.Mesh(lightGeo, hlMat);
  hlL.position.set(-1.1, 1.3, 2.72);
  const hlR = hlL.clone();
  hlR.position.x = 1.1;
  group.add(hlL, hlR);

  // Chunky cartoon wheels
  const wheelGeo = new THREE.CylinderGeometry(0.68, 0.68, 0.52, 14);
  wheelGeo.rotateZ(Math.PI / 2);
  const hubGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.56, 10);
  hubGeo.rotateZ(Math.PI / 2);
  const wheelOffsets = [
    [-1.78, 0.7, 1.65],
    [1.78, 0.7, 1.65],
    [-1.78, 0.7, -1.65],
    [1.78, 0.7, -1.65],
  ];
  for (const [wx, wy, wz] of wheelOffsets) {
    const w = new THREE.Mesh(wheelGeo, wheelMat);
    w.position.set(wx, wy, wz);
    w.castShadow = true;
    const h = new THREE.Mesh(hubGeo, hubMat);
    h.position.set(wx, wy, wz);
    group.add(w, h);
  }

  // Danger beacon ring (flashes bright red during Chase Mode!)
  const dangerBeacon = new THREE.Mesh(
    new THREE.CylinderGeometry(0.25, 2.4, 14, 14, 1, true),
    new THREE.MeshBasicMaterial({
      color: '#ff3b3b',
      transparent: true,
      opacity: 0.24,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  dangerBeacon.position.y = 7;
  dangerBeacon.visible = false;
  group.add(dangerBeacon);

  return { group, radarPivot, dangerBeacon };
}

// =====================================================================
// ADORABLE SEUSSIAN BABY & PARENT ANIMALS
// =====================================================================
export function createAnimalModel(species, isParent = false) {
  const group = new THREE.Group();
  const scale = isParent ? 1.55 : 0.88;
  group.scale.setScalar(scale);

  const mainMat = toonMat(species.color);
  const accMat = toonMat(species.accent);
  const eyeWhite = new THREE.MeshBasicMaterial({ color: '#ffffff' });
  const pupil = new THREE.MeshBasicMaterial({ color: '#1a120f' });

  // Plump rounded body
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.68, 12, 10), mainMat);
  body.scale.set(1, 0.95, 1.08);
  body.position.y = 0.65;
  body.castShadow = true;
  group.add(body);

  // Cute belly patch
  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.48, 10, 8), accMat);
  belly.position.set(0, 0.56, 0.32);
  group.add(belly);

  // Head
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.52, 12, 10), mainMat);
  head.position.set(0, 1.32, 0.16);
  head.castShadow = true;
  group.add(head);

  // Big sparkly eyes
  const eL = new THREE.Mesh(new THREE.SphereGeometry(0.15, 8, 8), eyeWhite);
  eL.position.set(-0.2, 1.4, 0.56);
  const eR = eL.clone();
  eR.position.x = 0.2;
  const pL = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), pupil);
  pL.position.set(-0.2, 1.4, 0.67);
  const pR = pL.clone();
  pR.position.x = 0.2;
  group.add(eL, eR, pL, pR);

  // Species-specific whimsical ears / wings / tails
  if (species.id === '1') {
    // Puff-Owl: beak + ear tufts + plump wings
    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.28, 4), toonMat('#ffaa2b'));
    beak.rotation.x = Math.PI / 2;
    beak.position.set(0, 1.24, 0.68);
    const tuftL = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.35, 5), accMat);
    tuftL.position.set(-0.34, 1.78, 0.12);
    tuftL.rotation.z = 0.3;
    const tuftR = tuftL.clone();
    tuftR.position.x = 0.34;
    tuftR.rotation.z = -0.3;
    group.add(beak, tuftL, tuftR);
  } else if (species.id === '2') {
    // Swirl-Fox: tall pointy ears + snout + giant fluffy tail
    const earGeo = new THREE.ConeGeometry(0.18, 0.55, 5);
    const earL = new THREE.Mesh(earGeo, mainMat);
    earL.position.set(-0.28, 1.86, 0.1);
    earL.rotation.z = 0.18;
    const earR = earL.clone();
    earR.position.x = 0.28;
    earR.rotation.z = -0.18;
    const snout = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.42, 6), accMat);
    snout.rotation.x = Math.PI / 2;
    snout.position.set(0, 1.22, 0.68);
    const tail = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 0.72, 6, 8), mainMat);
    tail.position.set(0, 0.78, -0.78);
    tail.rotation.x = -0.7;
    const tailTip = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 8), accMat);
    tailTip.position.set(0, 1.08, -1.06);
    group.add(earL, earR, snout, tail, tailTip);
  } else if (species.id === '3') {
    // Bouncy-Fawn: long ears + tiny golden antlers
    const earGeo = new THREE.CapsuleGeometry(0.1, 0.36, 4, 6);
    const earL = new THREE.Mesh(earGeo, mainMat);
    earL.position.set(-0.42, 1.72, 0.08);
    earL.rotation.z = 0.55;
    const earR = earL.clone();
    earR.position.x = 0.42;
    earR.rotation.z = -0.55;
    const antL = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.42, 5), accMat);
    antL.position.set(-0.18, 1.9, 0.12);
    antL.rotation.z = 0.22;
    const antR = antL.clone();
    antR.position.x = 0.18;
    antR.rotation.z = -0.22;
    group.add(earL, earR, antL, antR);
  } else {
    // Tuft-Bear: round fuzzy ears + tan muzzle
    const earGeo = new THREE.SphereGeometry(0.2, 8, 8);
    const earL = new THREE.Mesh(earGeo, mainMat);
    earL.position.set(-0.36, 1.72, 0.1);
    const earR = earL.clone();
    earR.position.x = 0.36;
    const muz = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), accMat);
    muz.position.set(0, 1.22, 0.58);
    group.add(earL, earR, muz);
  }

  return group;
}

// =====================================================================
// CURVY DR. SEUSS TRUFFULA TREE & HIDING TREE
// =====================================================================
function createCurvySeussTree(barkMat, canopyColors, seed, isHidingTree = false) {
  const group = new THREE.Group();
  const bendX = isHidingTree ? 0.5 : (Math.sin(seed * 12.7) * 1.4);
  const bendZ = isHidingTree ? 0.35 : (Math.cos(seed * 9.3) * 1.4);
  const height = isHidingTree ? 10.5 : (9.5 + (seed % 5) * 1.6);

  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(bendX * 0.45, height * 0.34, bendZ * 0.35),
    new THREE.Vector3(-bendX * 0.35, height * 0.68, -bendZ * 0.25),
    new THREE.Vector3(bendX * 0.25, height, bendZ * 0.2),
  ]);

  const radius = isHidingTree ? 1.15 : (0.62 + (seed % 3) * 0.16);
  const trunkGeo = new THREE.TubeGeometry(curve, 12, radius, 8, false);
  const trunk = new THREE.Mesh(trunkGeo, barkMat);
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  group.add(trunk);

  // Fluffy Truffula pom-pom canopy cluster at top!
  const top = curve.getPoint(1);
  const mainColor = isHidingTree ? '#26d99a' : canopyColors[Math.floor(seed) % canopyColors.length];
  const canopyMat = toonMat(mainColor);
  const puffOffsets = [
    [0, 0.5, 0, isHidingTree ? 3.2 : 2.9],
    [1.8, -0.3, 0.9, 2.0],
    [-1.7, -0.2, -0.8, 2.1],
    [0.5, 1.5, -1.1, 1.85],
    [-0.7, 1.3, 1.2, 1.75],
  ];
  for (const [px, py, pz, pr] of puffOffsets) {
    const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(pr, 1), canopyMat);
    puff.position.set(top.x + px, top.y + py, top.z + pz);
    puff.castShadow = true;
    group.add(puff);
  }

  // If this is a Hiding Tree, add an inviting glowing emerald hide zone ring!
  if (isHidingTree) {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(2.1, 2.65, 24),
      new THREE.MeshBasicMaterial({
        color: '#4effb8',
        transparent: true,
        opacity: 0.72,
        side: THREE.DoubleSide,
      })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.16;
    group.add(ring);
    group.userData.hideRing = ring;
  }

  return group;
}

// Oversized Seussian polka-dot mushroom
function createMushroom(capColor, scale = 1) {
  const g = new THREE.Group();
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.45, 1.3, 8), toonMat('#f7eed8'));
  stem.position.y = 0.65;
  const capMat = new THREE.MeshToonMaterial({
    map: createPolkaDotTexture(capColor, '#fff6dc'),
    gradientMap: getToonGradient(),
  });
  const cap = new THREE.Mesh(new THREE.SphereGeometry(1.1, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.58), capMat);
  cap.position.y = 1.15;
  cap.castShadow = true;
  g.add(stem, cap);
  g.scale.setScalar(scale);
  return g;
}

// =====================================================================
// COLLECTIBLES: Snazzle-Berries & Golden Honey-Cones
// =====================================================================
export function createBerryMesh(isHoney = false) {
  const g = new THREE.Group();
  if (isHoney) {
    const cone = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.82, 1),
      toonMat('#ffca28', { emissive: '#ff9800', emissiveIntensity: 0.45 })
    );
    cone.scale.set(0.85, 1.25, 0.85);
    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(1.02, 0.08, 6, 18),
      new THREE.MeshBasicMaterial({ color: '#fff3a1', transparent: true, opacity: 0.85 })
    );
    g.add(cone, halo);
  } else {
    const berryMat = toonMat('#ff3b9a', { emissive: '#c4126b', emissiveIntensity: 0.38 });
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.42, 10, 8), berryMat);
    const top1 = new THREE.Mesh(new THREE.SphereGeometry(0.26, 8, 6), berryMat);
    top1.position.set(0.22, 0.16, 0.12);
    const top2 = top1.clone();
    top2.position.set(-0.22, 0.14, -0.1);
    const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.34, 4), toonMat('#3ed96d'));
    leaf.position.y = 0.52;
    leaf.rotation.x = 0.25;
    g.add(core, top1, top2, leaf);
  }
  return g;
}

// =====================================================================
// TRAIL OBSTACLES (Jump Log, Slide Vine Arch, Sidestep Boulder, Mud Puddle)
// =====================================================================
function createObstacleMesh(type, barkMat, isHorizontalCorridor) {
  const group = new THREE.Group();
  if (isHorizontalCorridor) {
    // Corridor runs East-West (along X), so obstacle faces X instead of Z
    group.rotation.y = Math.PI / 2;
  }

  if (type === 'L') {
    // Striped Fallen Log — Jump over! (Spans across the trail)
    const log = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.78, TILE_SIZE * 0.76, 10), barkMat);
    log.rotation.z = Math.PI / 2;
    log.position.y = 0.72;
    log.castShadow = true;
    const capGeo = new THREE.CircleGeometry(0.66, 10);
    const capMat = toonMat('#e8cfa0');
    const c1 = new THREE.Mesh(capGeo, capMat);
    c1.position.set(TILE_SIZE * 0.382, 0.72, 0);
    c1.rotation.y = Math.PI / 2;
    const c2 = c1.clone();
    c2.position.x = -TILE_SIZE * 0.382;
    c2.rotation.y = -Math.PI / 2;
    // Small warning chevron stripes
    group.add(log, c1, c2);
  } else if (type === 'V') {
    // Low Twisted Vine Arch — Slide under!
    const vineMat = toonMat('#2da65b');
    const flowerMat = toonMat('#ff6996', { emissive: '#a8224f', emissiveIntensity: 0.2 });
    const postGeo = new THREE.CylinderGeometry(0.36, 0.46, 4.6, 8);
    const pL = new THREE.Mesh(postGeo, barkMat);
    pL.position.set(-TILE_SIZE * 0.4, 2.3, 0);
    const pR = pL.clone();
    pR.position.x = TILE_SIZE * 0.4;
    // Hanging cross-beam at y = 2.65 (Henry must slide to clear underneath!)
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, TILE_SIZE * 0.84, 8), vineMat);
    beam.rotation.z = Math.PI / 2;
    beam.position.y = 2.85;
    beam.castShadow = true;
    group.add(pL, pR, beam);
    // Dangling Seussian blossoms along beam
    for (let x = -4; x <= 4; x += 2) {
      const fl = new THREE.Mesh(new THREE.SphereGeometry(0.38, 8, 8), flowerMat);
      fl.position.set(x, 2.35, 0);
      group.add(fl);
    }
  } else if (type === 'B') {
    // Mossy Spiral Boulder — Sidestep around! (Blocks center lane cleanly)
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(1.65, 1), toonMat('#7a878f'));
    rock.scale.set(1.05, 1.15, 0.95);
    rock.position.y = 1.35;
    rock.castShadow = true;
    const mossCap = new THREE.Mesh(new THREE.SphereGeometry(1.3, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.5), toonMat('#5ec953'));
    mossCap.position.y = 1.85;
    group.add(rock, mossCap);
  } else if (type === 'M') {
    // Squishy Mud Bog Puddle — Jump or Sidestep!
    const mud = new THREE.Mesh(
      new THREE.CylinderGeometry(2.3, 2.5, 0.16, 16),
      toonMat('#6b4423')
    );
    mud.position.y = 0.1;
    const bub1 = new THREE.Mesh(new THREE.SphereGeometry(0.35, 8, 8), toonMat('#8c5d32'));
    bub1.position.set(-0.7, 0.25, 0.4);
    const bub2 = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 8), toonMat('#8c5d32'));
    bub2.position.set(0.85, 0.2, -0.5);
    group.add(mud, bub1, bub2);
  }

  return group;
}

// =====================================================================
// BUILD COMPLETE 3D DR. SEUSS MAZE WORLD FOR A LEVEL
// =====================================================================
export function buildLevelWorld(scene, level, parsed) {
  const worldGroup = new THREE.Group();
  scene.add(worldGroup);

  const theme = level.theme;
  const worldW = parsed.cols * TILE_SIZE;
  const worldH = parsed.rows * TILE_SIZE;

  // Sky background & storybook fog
  scene.background = new THREE.Color(theme.skyTop);
  scene.fog = new THREE.Fog(theme.fogColor, theme.fogNear, theme.fogFar);

  // Lush mossy ground plane
  const groundTex = createGroundTexture(theme.groundColor, theme.trailBorderColor);
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(worldW + 140, worldH + 140),
    new THREE.MeshToonMaterial({ map: groundTex, gradientMap: getToonGradient() })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  ground.position.set(worldW / 2 - TILE_SIZE / 2, 0, worldH / 2 - TILE_SIZE / 2);
  worldGroup.add(ground);

  // Shared biome materials
  const barkTex = createStripedTexture(theme.trunkPrimary, theme.trunkStripe, 3);
  const barkMat = new THREE.MeshToonMaterial({ map: barkTex, gradientMap: getToonGradient() });
  const trailTex = createTrailTexture(theme.trailColor, theme.trailBorderColor);
  const trailMat = new THREE.MeshToonMaterial({ map: trailTex, gradientMap: getToonGradient() });
  const borderBushMat = toonMat(theme.trailBorderColor);
  const wallHedgeMat = toonMat(theme.wallColor || theme.groundColor);
  const wallCrownMat = toonMat(theme.wallTrim || theme.trailBorderColor);
  const wallBoxGeo = new THREE.BoxGeometry(TILE_SIZE + 0.3, 10.6, TILE_SIZE + 0.3);
  const wallCrownGeo = new THREE.BoxGeometry(TILE_SIZE + 1.1, 2.8, TILE_SIZE + 1.1);
  const wallBaseGeo = new THREE.BoxGeometry(TILE_SIZE + 0.7, 1.8, TILE_SIZE + 0.7);

  const tileGeo = new THREE.PlaneGeometry(TILE_SIZE + 0.2, TILE_SIZE + 0.2);
  const hidingTreeSpots = [];
  const collectibles = [];
  const obstacleItems = [];
  const babyEntities = [];
  const nestEntities = {};
  const carEntities = [];
  const animatedProps = [];

  const tileCenter = (r, c) => new THREE.Vector3(c * TILE_SIZE, 0, r * TILE_SIZE);

  for (let r = 0; r < parsed.rows; r++) {
    for (let c = 0; c < parsed.cols; c++) {
      const ch = parsed.grid[r][c];
      const pos = tileCenter(r, c);
      const seed = r * 31 + c * 17 + level.id * 7;

      if (ch === '#') {
        // Dense impenetrable Dr. Seuss hedge & timber wall (cannot see through!)
        let nearTrail = false;
        for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
          const nr = r + dr, nc = c + dc;
          if (nr >= 0 && nr < parsed.rows && nc >= 0 && nc < parsed.cols && parsed.grid[nr][nc] !== '#') {
            nearTrail = true;
            break;
          }
        }

        const wallBlock = new THREE.Mesh(wallBoxGeo, wallHedgeMat);
        wallBlock.position.set(pos.x, 5.3, pos.z);
        wallBlock.castShadow = true;
        wallBlock.receiveShadow = true;
        worldGroup.add(wallBlock);

        const wallCrown = new THREE.Mesh(wallCrownGeo, wallCrownMat);
        wallCrown.position.set(pos.x, 11.2, pos.z);
        wallCrown.castShadow = true;
        worldGroup.add(wallCrown);

        if (nearTrail) {
          const wallBase = new THREE.Mesh(wallBaseGeo, barkMat);
          wallBase.position.set(pos.x, 0.9, pos.z);
          worldGroup.add(wallBase);

          // Curvy Dr. Seuss Truffula tree towering above the dense hedge wall
          const tree = createCurvySeussTree(barkMat, theme.canopyColors, seed, false);
          tree.position.set(pos.x + Math.sin(seed) * 2.4, 7.2, pos.z + Math.cos(seed) * 2.4);
          tree.rotation.y = seed * 0.7;
          worldGroup.add(tree);

          if (seed % 3 === 0) {
            const mushColor = theme.canopyColors[(seed + 1) % theme.canopyColors.length];
            const mush = createMushroom(mushColor, 1.1 + (seed % 3) * 0.22);
            mush.position.set(pos.x + Math.cos(seed * 2) * 5.2, 11.8, pos.z + Math.sin(seed * 2) * 5.2);
            worldGroup.add(mush);
          }
        }
        continue;
      }

      // Walkable Trail Tile!
      const road = new THREE.Mesh(tileGeo, trailMat);
      road.rotation.x = -Math.PI / 2;
      road.position.set(pos.x, 0.05, pos.z);
      road.receiveShadow = true;
      worldGroup.add(road);

      // Determine neighbor openness for intersection signposts & obstacle orientation
      const openN = r > 0 && parsed.grid[r - 1][c] !== '#';
      const openS = r < parsed.rows - 1 && parsed.grid[r + 1][c] !== '#';
      const openW = c > 0 && parsed.grid[r][c - 1] !== '#';
      const openE = c < parsed.cols - 1 && parsed.grid[r][c + 1] !== '#';
      const openCount = (openN ? 1 : 0) + (openS ? 1 : 0) + (openW ? 1 : 0) + (openE ? 1 : 0);

      // Subtle glowing compass pad on 3-way & 4-way intersections
      if (openCount >= 3) {
        const pad = new THREE.Mesh(
          new THREE.RingGeometry(3.4, 4.3, 20),
          new THREE.MeshBasicMaterial({ color: '#fff3c4', transparent: true, opacity: 0.35, side: THREE.DoubleSide })
        );
        pad.rotation.x = -Math.PI / 2;
        pad.position.set(pos.x, 0.09, pos.z);
        worldGroup.add(pad);
      }

      // Hiding Tree tile ('T'): Place a chunky glowing Hiding Tree tucked on a wall edge!
      if (ch === 'T') {
        let offsetX = 7.6, offsetZ = 7.6;
        if (!openN) { offsetX = 0; offsetZ = -7.8; }
        else if (!openS) { offsetX = 0; offsetZ = 7.8; }
        else if (!openW) { offsetX = -7.8; offsetZ = 0; }
        else if (!openE) { offsetX = 7.8; offsetZ = 0; }

        const hideTree = createCurvySeussTree(barkMat, theme.canopyColors, seed, true);
        hideTree.position.set(pos.x + offsetX, 0, pos.z + offsetZ);
        worldGroup.add(hideTree);

        hidingTreeSpots.push({
          r,
          c,
          x: pos.x + offsetX,
          z: pos.z + offsetZ,
          trailX: pos.x,
          trailZ: pos.z,
          ring: hideTree.userData.hideRing,
        });
      }

      // Obstacles ('L', 'V', 'B', 'M')
      if (['L', 'V', 'B', 'M'].includes(ch)) {
        const isHorizontal = (openE || openW) && !(openN && openS);
        const obsMesh = createObstacleMesh(ch, barkMat, isHorizontal);
        // For boulders & mud, alternate lanes slightly for fun dodging
        let lane = 0;
        if (ch === 'B' || ch === 'M') {
          lane = (seed % 3) - 1; // -1, 0, +1
          if (isHorizontal) obsMesh.position.set(pos.x, 0, pos.z + lane * LANE_OFFSET);
          else obsMesh.position.set(pos.x + lane * LANE_OFFSET, 0, pos.z);
        } else {
          obsMesh.position.set(pos.x, 0, pos.z);
        }
        worldGroup.add(obsMesh);
        obstacleItems.push({
          r,
          c,
          type: ch,
          lane,
          isHorizontal,
          x: obsMesh.position.x,
          z: obsMesh.position.z,
          hitCooldown: 0,
        });
      }

      // Collectibles (Snazzle-Berries & Golden Honey-Cones)
      if (ch === 'H') {
        const honey = createBerryMesh(true);
        honey.position.set(pos.x, 1.55, pos.z);
        worldGroup.add(honey);
        collectibles.push({
          id: `honey_${r}_${c}`,
          isHoney: true,
          x: pos.x,
          z: pos.z,
          r,
          c,
          collected: false,
          mesh: honey,
          baseY: 1.55,
          phase: seed * 0.5,
        });
      } else if (ch === '.') {
        const count = level.berryDensity || 2;
        const laneChoice = ((r + c) % 3) - 1; // -1, 0, +1 for dynamic runner weaving!
        const isHorizontal = (openE || openW) && !(openN && openS);
        for (let b = 0; b < count; b++) {
          const offsetAlong = count === 1 ? 0 : (b === 0 ? -3.1 : 3.1);
          const bx = isHorizontal ? pos.x + offsetAlong : pos.x + laneChoice * (LANE_OFFSET * 0.85);
          const bz = isHorizontal ? pos.z + laneChoice * (LANE_OFFSET * 0.85) : pos.z + offsetAlong;
          const berry = createBerryMesh(false);
          berry.position.set(bx, 1.35, bz);
          worldGroup.add(berry);
          collectibles.push({
            id: `berry_${r}_${c}_${b}`,
            isHoney: false,
            x: bx,
            z: bz,
            r,
            c,
            collected: false,
            mesh: berry,
            baseY: 1.35,
            phase: (seed + b) * 0.7,
          });
        }
      }

      // Parked Escape Jeep ('C')
      if (ch === 'C') {
        const jeep = createEscapeJeep();
        // Face into the open trail
        let yaw = 0;
        if (openE) yaw = Math.PI / 2;
        else if (openW) yaw = -Math.PI / 2;
        else if (openN) yaw = Math.PI;
        jeep.group.position.set(pos.x, 0, pos.z);
        jeep.group.rotation.y = yaw;
        worldGroup.add(jeep.group);
        carEntities.push({
          r,
          c,
          x: pos.x,
          z: pos.z,
          group: jeep.group,
          radarPivot: jeep.radarPivot,
          dangerBeacon: jeep.dangerBeacon,
          yaw,
        });
        animatedProps.push({ type: 'jeep', jeep });
      }
    }
  }

  // Spawn Lost Baby Animals & Parent Sanctuary Nests
  for (const bInfo of parsed.babies) {
    const pos = tileCenter(bInfo.r, bInfo.c);
    const mesh = createAnimalModel(bInfo.species, false);
    mesh.position.set(pos.x, 0.15, pos.z);

    // Floating heart/beacon ring above baby
    const babyBeacon = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 1.4, 7.5, 10, 1, true),
      new THREE.MeshBasicMaterial({
        color: '#ff66b2',
        transparent: true,
        opacity: 0.28,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    babyBeacon.position.y = 3.8;
    mesh.add(babyBeacon);
    worldGroup.add(mesh);

    babyEntities.push({
      id: bInfo.species.id,
      species: bInfo.species,
      r: bInfo.r,
      c: bInfo.c,
      x: pos.x,
      z: pos.z,
      state: 'waiting', // 'waiting' | 'carried' | 'reunited'
      mesh,
      beacon: babyBeacon,
    });
  }

  for (const spId of Object.keys(parsed.nests)) {
    const nInfo = parsed.nests[spId];
    const pos = tileCenter(nInfo.r, nInfo.c);
    const nestGroup = new THREE.Group();
    nestGroup.position.set(pos.x, 0, pos.z);

    // Woven Sanctuary Nest ring
    const nestRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.5, 0.42, 8, 20),
      toonMat('#a67844')
    );
    nestRing.rotation.x = Math.PI / 2;
    nestRing.position.y = 0.28;
    nestGroup.add(nestRing);

    const glowFloor = new THREE.Mesh(
      new THREE.CircleGeometry(2.4, 20),
      new THREE.MeshBasicMaterial({ color: '#5eff9c', transparent: true, opacity: 0.35 })
    );
    glowFloor.rotation.x = -Math.PI / 2;
    glowFloor.position.y = 0.12;
    nestGroup.add(glowFloor);

    const pillar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.4, 2.3, 12, 14, 1, true),
      new THREE.MeshBasicMaterial({
        color: '#4dff9b',
        transparent: true,
        opacity: 0.22,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    pillar.position.y = 6;
    nestGroup.add(pillar);

    // Waiting Parent Animal
    const parentMesh = createAnimalModel(nInfo.species, true);
    parentMesh.position.set(0, 0.1, -0.4);
    nestGroup.add(parentMesh);
    worldGroup.add(nestGroup);

    nestEntities[spId] = {
      id: spId,
      species: nInfo.species,
      r: nInfo.r,
      c: nInfo.c,
      x: pos.x,
      z: pos.z,
      group: nestGroup,
      parentMesh,
      pillar,
      reunited: false,
    };
  }

  return {
    worldGroup,
    hidingTreeSpots,
    collectibles,
    obstacleItems,
    babyEntities,
    nestEntities,
    carEntities,
    animatedProps,
  };
}
