import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';
import { TILE_SIZE, MAX_LATERAL } from '../data/levels.js';
import {
  createStorybookSkyDome,
  createBoundarySharedGeos,
  buildNaturalBoundaryTile,
  dressWaterShorelineTile,
  buildBiomeAmbientParticles,
} from './NaturalBoundaries.js';
import { preloadMeshyLibrary, hasMeshyModel, instantiateMeshyModel } from './ModelLibrary.js';

export { preloadMeshyLibrary };

// =====================================================================
// TOON SHADING & STORYBOOK TEXTURE GENERATORS
// =====================================================================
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

function backdropMat(color, extra = {}) {
  return new THREE.MeshToonMaterial({
    color,
    gradientMap: getToonGradient(),
    fog: false,
    ...extra,
  });
}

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
  ctx.strokeStyle = 'rgba(30, 18, 10, 0.22)';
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

function createPolkaDotTexture(baseHex, dotHex) {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = dotHex;
  const spots = [
    [26, 26, 12],
    [84, 22, 10],
    [56, 60, 14],
    [18, 92, 11],
    [100, 88, 13],
    [64, 112, 9],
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

function createGroundTexture(baseHex, accentHex) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 160; i++) {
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
  tex.repeat.set(22, 22);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Natural continuous trail surface texture (no 3-lane stripes!)
function createTrailTexture(trailHex, borderHex, biomeKey) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = trailHex;
  ctx.fillRect(0, 0, 256, 256);

  if (biomeKey === 'seattle') {
    // Whimsical storybook sidewalk flagstones
    ctx.strokeStyle = 'rgba(40, 56, 68, 0.22)';
    ctx.lineWidth = 3;
    for (let y = 0; y < 256; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(256, y);
      ctx.stroke();
    }
    ctx.strokeRect(18, 0, 220, 256);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.fillRect(24, 16, 48, 22);
    ctx.fillRect(184, 144, 48, 22);
  } else if (biomeKey === 'sanjuan') {
    // Sun-bleached driftwood boardwalk planks + tiny warm sand/shell speckles
    ctx.strokeStyle = 'rgba(110, 76, 38, 0.25)';
    ctx.lineWidth = 3;
    for (let y = 0; y < 256; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(256, y);
      ctx.stroke();
    }
    for (let i = 0; i < 80; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 250, 235, 0.42)' : 'rgba(90, 185, 195, 0.22)';
      ctx.beginPath();
      ctx.arc(Math.random() * 256, Math.random() * 256, 1.8 + Math.random() * 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (biomeKey === 'rainier' || biomeKey === 'baker') {
    // Crisp snow-packed alpine trail + ice crystals
    ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
    for (let i = 0; i < 100; i++) {
      ctx.beginPath();
      ctx.arc(Math.random() * 256, Math.random() * 256, 2 + Math.random() * 6, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // Natural pebbles, cedar bark bits & fern speckles
    ctx.fillStyle = 'rgba(85, 56, 24, 0.16)';
    for (let i = 0; i < 120; i++) {
      ctx.beginPath();
      ctx.ellipse(
        Math.random() * 256,
        Math.random() * 256,
        3 + Math.random() * 7,
        2 + Math.random() * 4,
        Math.random() * Math.PI,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }
  }

  // Soft organic feathered trim along corridor edges (no ruler-straight stripe!)
  ctx.fillStyle = borderHex;
  for (let i = 0; i < 42; i++) {
    const y = (i / 42) * 256;
    const rL = 10 + Math.sin(i * 1.9) * 6 + Math.cos(i * 3.1) * 4;
    const rR = 10 + Math.cos(i * 2.3) * 6 + Math.sin(i * 2.9) * 4;
    ctx.globalAlpha = 0.24 + (i % 3) * 0.06;
    ctx.beginPath();
    ctx.arc(4, y, Math.max(5, rL), 0, Math.PI * 2);
    ctx.arc(252, y, Math.max(5, rR), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1.0;

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// =====================================================================
// HENRY THE SASQUATCH — Meshy AI Animated Rigged GLB + Mixamo Bone Overlays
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

  // Instant procedural fallback (matching Meshy chocolate/tan palette!)
  const furChoc = toonMat('#5c341e');
  const furTan = toonMat('#8a5836');
  const furInk = toonMat('#29150b');
  const skinPeach = toonMat('#d5b597');
  const eyeSage = new THREE.MeshBasicMaterial({ color: '#a8c2a5' });
  const eyePupil = new THREE.MeshBasicMaterial({ color: '#1b120e' });

  const torso = new THREE.Group();
  torso.position.set(0, 2.35, 0);
  fallbackGroup.add(torso);

  const torsoCore = new THREE.Mesh(new THREE.CapsuleGeometry(0.65, 1.05, 8, 12), furChoc);
  torsoCore.castShadow = true;
  torso.add(torsoCore);

  const head = new THREE.Group();
  head.position.set(0, 1.05, 0.12);
  torso.add(head);

  const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.56, 14, 12), furChoc);
  cranium.castShadow = true;
  head.add(cranium);

  const browRidge = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.2, 0.28), furInk);
  browRidge.position.set(0, 0.24, 0.42);
  head.add(browRidge);

  const snout = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 10), skinPeach);
  snout.scale.set(1.18, 0.68, 0.85);
  snout.position.set(0, -0.14, 0.42);
  head.add(snout);

  const fangGeo = new THREE.ConeGeometry(0.05, 0.15, 5);
  const fL = new THREE.Mesh(fangGeo, new THREE.MeshBasicMaterial({ color: '#faf3e8' }));
  fL.rotation.x = Math.PI;
  fL.position.set(-0.14, -0.25, 0.65);
  const fR = fL.clone();
  fR.position.x = 0.14;
  head.add(fL, fR);

  const eyeGeo = new THREE.SphereGeometry(0.13, 10, 10);
  const pupGeo = new THREE.SphereGeometry(0.06, 8, 8);
  const eyeL = new THREE.Mesh(eyeGeo, eyeSage);
  eyeL.position.set(-0.17, 0.11, 0.48);
  const pupL = new THREE.Mesh(pupGeo, eyePupil);
  pupL.position.set(-0.17, 0.11, 0.59);
  const eyeR = eyeL.clone();
  eyeR.position.x = 0.17;
  const pupR = pupL.clone();
  pupR.position.x = 0.17;
  head.add(eyeL, pupL, eyeR, pupR);

  function buildArm(side) {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.74, 0.58, 0);
    const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.19, 0.92, 6, 8), furChoc);
    upper.position.set(side * 0.08, -0.5, 0);
    upper.castShadow = true;
    const lower = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.88, 6, 8), furTan);
    lower.position.set(side * 0.12, -1.35, 0.08);
    lower.castShadow = true;
    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.36, 0.24), skinPeach);
    hand.position.set(side * 0.14, -1.92, 0.16);
    pivot.add(upper, lower, hand);
    return pivot;
  }

  const armL = buildArm(-1);
  const armR = buildArm(1);
  torso.add(armL, armR);

  function buildLeg(side) {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.34, 1.48, 0);
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 1.15, 6, 8), furChoc);
    leg.position.set(0, -0.68, 0);
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.28, 1.48), furTan);
    foot.position.set(0, -1.38, 0.42);
    pivot.add(leg, foot);
    return pivot;
  }

  const legL = buildLeg(-1);
  const legR = buildLeg(1);
  fallbackGroup.add(legL, legR);

  const carryAnchor = new THREE.Group();
  carryAnchor.position.set(0, 3.05, -0.78);
  bodyPivot.add(carryAnchor);

  const shadowDisc = new THREE.Mesh(
    new THREE.CircleGeometry(1.28, 16),
    new THREE.MeshBasicMaterial({ color: '#1b2b14', transparent: true, opacity: 0.36 })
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
    bones: {},
  };

  function attachGLB(gltf) {
    if (!gltf || !gltf.scene) return;
    const model = SkeletonUtils.clone(gltf.scene);
    model.scale.setScalar(2.55);

    const bones = {};
    model.traverse((obj) => {
      if (obj.isBone) {
        const clean = obj.name.replace(/^mixamorig:?/i, '');
        if (/^Hips$/i.test(clean)) bones.hips = obj;
        else if (/^Spine$/i.test(clean)) bones.spine = obj;
        else if (/^Spine1$/i.test(clean)) bones.spine1 = obj;
        else if (/^Spine2$/i.test(clean)) bones.spine2 = obj;
        else if (/^Head$/i.test(clean)) bones.head = obj;
        else if (/^LeftArm$/i.test(clean)) bones.leftArm = obj;
        else if (/^LeftForeArm$/i.test(clean)) bones.leftForeArm = obj;
        else if (/^RightArm$/i.test(clean)) bones.rightArm = obj;
        else if (/^RightForeArm$/i.test(clean)) bones.rightForeArm = obj;
        else if (/^LeftUpLeg$/i.test(clean)) bones.leftUpLeg = obj;
        else if (/^LeftLeg$/i.test(clean)) bones.leftLeg = obj;
        else if (/^RightUpLeg$/i.test(clean)) bones.rightUpLeg = obj;
        else if (/^RightLeg$/i.test(clean)) bones.rightLeg = obj;
      }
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
    rig.bones = bones;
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

  const sole = new THREE.Mesh(new THREE.CircleGeometry(0.76, 12), mat);
  sole.rotation.x = -Math.PI / 2;
  sole.scale.set(0.78, 1.38, 1);
  g.add(sole);

  const rim = new THREE.Mesh(new THREE.RingGeometry(0.73, 0.9, 12), rimMat);
  rim.rotation.x = -Math.PI / 2;
  rim.scale.set(0.78, 1.38, 1);
  g.add(rim);

  for (let ti = -2; ti <= 2; ti++) {
    const toe = new THREE.Mesh(new THREE.CircleGeometry(0.15, 8), mat);
    toe.rotation.x = -Math.PI / 2;
    toe.position.set(ti * 0.22, 0.01, 1.06 + (ti === 0 ? 0.12 : 0));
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

// Reset clip time cleanly to neutral stride frame before adding Mixamo bone deltas
function resetPoseToStanding(rig, refAction) {
  if (!refAction || !rig.mixer) return;
  crossfadeAction(rig, refAction, 0.05);
  refAction.paused = false;
  refAction.time = 0.25;
  rig.mixer.update(0);
  refAction.paused = true;
}

export function animateHenry(rig, dt, state) {
  const {
    isMoving,
    isSprinting,
    isJumping,
    isSliding,
    isDownhillSliding = false,
    isUphill = false,
    isHiding,
    stumbleTimer,
    runCycle,
    lateralTilt = 0,
    swipeTimer = 0,
    swipeSide = 1,
    forageAction = null,
  } = state;

  if (rig.isGLB && rig.mixer) {
    const walkAct = rig.actions.walking || rig.actions.running;
    const runAct = rig.actions.running || rig.actions.walking;
    const b = rig.bones || {};

    // 1. BLUEBERRY PICKING OR APPLE TREE CLIMBING ANIMATIONS
    if (forageAction) {
      resetPoseToStanding(rig, walkAct);
      const t = forageAction.timer;
      if (forageAction.type === 'blueberry') {
        const pickOsc = Math.sin(t * 17);
        rig.bodyPivot.position.y = THREE.MathUtils.lerp(rig.bodyPivot.position.y, -0.35 + Math.abs(pickOsc) * 0.12, 14 * dt);
        rig.bodyPivot.rotation.x = THREE.MathUtils.lerp(rig.bodyPivot.rotation.x, 0.34, 14 * dt);
        rig.bodyPivot.rotation.y = Math.sin(t * 6.5) * 0.18;
        rig.bodyPivot.rotation.z = THREE.MathUtils.lerp(rig.bodyPivot.rotation.z, 0, 12 * dt);
        rig.bodyPivot.scale.set(1, 0.94, 1);

        if (b.spine) b.spine.rotation.x += 0.28;
        if (b.head) b.head.rotation.x += 0.2 + pickOsc * 0.1;
        if (b.leftArm) b.leftArm.rotation.x -= 0.85 + pickOsc * 0.38;
        if (b.rightArm) b.rightArm.rotation.x -= 0.85 - pickOsc * 0.38;
        if (b.leftForeArm) b.leftForeArm.rotation.x -= 0.72 - pickOsc * 0.3;
        if (b.rightForeArm) b.rightForeArm.rotation.x -= 0.72 + pickOsc * 0.3;
      } else if (forageAction.type === 'apple') {
        const p = Math.min(1, forageAction.timer / Math.max(0.01, forageAction.duration));
        const climbOsc = Math.sin(t * 14);
        rig.bodyPivot.position.y = THREE.MathUtils.lerp(rig.bodyPivot.position.y, 0, 14 * dt);
        rig.bodyPivot.rotation.x = p > 0.6 && p < 0.86 ? -0.14 : 0.1;
        rig.bodyPivot.rotation.y = p > 0.6 && p < 0.86 ? Math.sin(t * 24) * 0.22 : Math.sin(t * 7) * 0.08;
        rig.bodyPivot.rotation.z = Math.sin(t * 14) * 0.08;
        rig.bodyPivot.scale.set(1, 1, 1);

        if (p <= 0.62) {
          // Ascending trunk with alternating overhead grips & knee lifts
          if (b.leftArm) b.leftArm.rotation.x -= 1.48 + climbOsc * 0.62;
          if (b.rightArm) b.rightArm.rotation.x -= 1.48 - climbOsc * 0.62;
          if (b.leftForeArm) b.leftForeArm.rotation.x -= 0.65 - climbOsc * 0.35;
          if (b.rightForeArm) b.rightForeArm.rotation.x -= 0.65 + climbOsc * 0.35;
          if (b.leftUpLeg) b.leftUpLeg.rotation.x -= 0.55 - climbOsc * 0.48;
          if (b.rightUpLeg) b.rightUpLeg.rotation.x -= 0.55 + climbOsc * 0.48;
          if (b.leftLeg) b.leftLeg.rotation.x += 0.68 - climbOsc * 0.35;
          if (b.rightLeg) b.rightLeg.rotation.x += 0.68 + climbOsc * 0.35;
        } else if (p <= 0.86) {
          // Canopy shake & apple pluck!
          const shake = Math.sin(t * 28);
          if (b.leftArm) b.leftArm.rotation.x -= 1.85 + shake * 0.45;
          if (b.rightArm) b.rightArm.rotation.x -= 1.75 - shake * 0.45;
          if (b.spine2) b.spine2.rotation.z += shake * 0.16;
        } else {
          // Hopping down cleanly
          if (b.leftArm) b.leftArm.rotation.z -= 0.55;
          if (b.rightArm) b.rightArm.rotation.z += 0.55;
        }
      }
      return;
    }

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

    if (isDownhillSliding) {
      // Unstoppable Mount Rainier snow-surfing carve stance!
      resetPoseToStanding(rig, walkAct);
      rig.bodyPivot.position.y = THREE.MathUtils.lerp(rig.bodyPivot.position.y, -0.45, 14 * dt);
      rig.bodyPivot.rotation.x = THREE.MathUtils.lerp(rig.bodyPivot.rotation.x, -0.24, 12 * dt);
      rig.bodyPivot.rotation.y = THREE.MathUtils.lerp(rig.bodyPivot.rotation.y, -lateralTilt * 0.65, 12 * dt);
      rig.bodyPivot.rotation.z = THREE.MathUtils.lerp(rig.bodyPivot.rotation.z, lateralTilt * 1.45, 12 * dt);
      rig.bodyPivot.scale.set(1, 0.86, 1);

      if (b.spine) b.spine.rotation.x += 0.25;
      if (b.leftArm) {
        b.leftArm.rotation.z -= 0.72;
        b.leftArm.rotation.x -= 0.45;
      }
      if (b.rightArm) {
        b.rightArm.rotation.z += 0.72;
        b.rightArm.rotation.x -= 0.45;
      }
      if (b.leftUpLeg) b.leftUpLeg.rotation.x -= 0.42;
      if (b.rightUpLeg) b.rightUpLeg.rotation.x -= 0.56;
      if (b.leftLeg) b.leftLeg.rotation.x += 0.62;
      if (b.rightLeg) b.rightLeg.rotation.x += 0.74;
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
      rig.bodyPivot.rotation.z = THREE.MathUtils.lerp(rig.bodyPivot.rotation.z, lateralTilt, 12 * dt);
      rig.bodyPivot.scale.set(1, 0.72, 1);
      rig.mixer.update(dt);
      return;
    }

    if (!isMoving && !isJumping && Math.abs(lateralTilt) < 0.03) {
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
    } else if (isJumping) {
      crossfadeAction(rig, runAct, 0.14);
      if (runAct) {
        runAct.paused = false;
        runAct.setEffectiveTimeScale(0.35);
      }
      rig.bodyPivot.position.y = THREE.MathUtils.lerp(rig.bodyPivot.position.y, 0, 12 * dt);
      rig.bodyPivot.rotation.x = THREE.MathUtils.lerp(rig.bodyPivot.rotation.x, 0.18, 12 * dt);
      rig.bodyPivot.rotation.y = THREE.MathUtils.lerp(rig.bodyPivot.rotation.y, 0, 12 * dt);
      rig.bodyPivot.rotation.z = THREE.MathUtils.lerp(rig.bodyPivot.rotation.z, lateralTilt, 12 * dt);
      rig.bodyPivot.scale.set(1, 1, 1);
      rig.mixer.update(dt);
    } else if (isSprinting) {
      crossfadeAction(rig, runAct, 0.18);
      if (runAct) {
        runAct.paused = false;
        const speedMul = stumbleTimer > 0 ? 0.75 : isUphill ? 0.92 : 1.38;
        runAct.setEffectiveTimeScale(speedMul);
      }
      rig.bodyPivot.rotation.x = THREE.MathUtils.lerp(
        rig.bodyPivot.rotation.x,
        stumbleTimer > 0 ? -0.22 : isUphill ? 0.28 : 0.16,
        12 * dt
      );
      rig.bodyPivot.position.y = THREE.MathUtils.lerp(rig.bodyPivot.position.y, 0, 12 * dt);
      rig.bodyPivot.rotation.y = THREE.MathUtils.lerp(rig.bodyPivot.rotation.y, -lateralTilt * 0.45, 12 * dt);
      rig.bodyPivot.rotation.z =
        stumbleTimer > 0 ? Math.sin(runCycle * 4.5) * 0.2 : THREE.MathUtils.lerp(rig.bodyPivot.rotation.z, lateralTilt, 12 * dt);
      rig.bodyPivot.scale.set(1, 1, 1);
      rig.mixer.update(dt);
    } else {
      crossfadeAction(rig, walkAct, 0.18);
      if (walkAct) {
        walkAct.paused = false;
        const speedMul = stumbleTimer > 0 ? 0.85 : !isMoving ? 0.95 : isUphill ? 1.15 : 1.78;
        walkAct.setEffectiveTimeScale(speedMul);
      }
      rig.bodyPivot.rotation.x = THREE.MathUtils.lerp(
        rig.bodyPivot.rotation.x,
        stumbleTimer > 0 ? -0.22 : isUphill ? 0.24 : 0.08,
        12 * dt
      );
      rig.bodyPivot.position.y = THREE.MathUtils.lerp(rig.bodyPivot.position.y, 0, 12 * dt);
      rig.bodyPivot.rotation.y = THREE.MathUtils.lerp(rig.bodyPivot.rotation.y, -lateralTilt * 0.45, 12 * dt);
      rig.bodyPivot.rotation.z =
        stumbleTimer > 0 ? Math.sin(runCycle * 4.5) * 0.2 : THREE.MathUtils.lerp(rig.bodyPivot.rotation.z, lateralTilt, 12 * dt);
      rig.bodyPivot.scale.set(1, 1, 1);
      rig.mixer.update(dt);
    }

    // Layer Quick-Swipe Raspberry pickup arm sweep AFTER mixer update!
    if (swipeTimer > 0) {
      const s = Math.sin(Math.min(1, swipeTimer / 0.36) * Math.PI);
      const armBone = swipeSide >= 0 ? b.rightArm : b.leftArm;
      const foreBone = swipeSide >= 0 ? b.rightForeArm : b.leftForeArm;
      if (armBone) {
        armBone.rotation.x -= s * 1.15;
        armBone.rotation.z += swipeSide * s * 0.55;
      }
      if (foreBone) {
        foreBone.rotation.x -= s * 0.72;
      }
      if (b.spine2) {
        b.spine2.rotation.y += swipeSide * s * 0.42;
      }
    }
    return;
  }

  // Fallback procedural animation
  if (forageAction) {
    rig.bodyPivot.position.y = THREE.MathUtils.lerp(rig.bodyPivot.position.y, forageAction.type === 'blueberry' ? -0.45 : 0, 12 * dt);
    rig.bodyPivot.rotation.x = forageAction.type === 'blueberry' ? 0.45 : 0.1;
    const osc = Math.sin(forageAction.timer * 15);
    rig.armL.rotation.x = -1.2 + osc * 0.55;
    rig.armR.rotation.x = -1.2 - osc * 0.55;
    return;
  }
  if (isHiding) {
    rig.bodyPivot.position.y = THREE.MathUtils.lerp(rig.bodyPivot.position.y, -0.55, 10 * dt);
    rig.bodyPivot.rotation.x = THREE.MathUtils.lerp(rig.bodyPivot.rotation.x, 0.25, 10 * dt);
    rig.torso.rotation.y = Math.sin(runCycle * 0.9) * 0.45;
    return;
  }
  if (isDownhillSliding) {
    rig.bodyPivot.position.y = THREE.MathUtils.lerp(rig.bodyPivot.position.y, -0.55, 12 * dt);
    rig.bodyPivot.rotation.x = THREE.MathUtils.lerp(rig.bodyPivot.rotation.x, -0.32, 12 * dt);
    rig.bodyPivot.rotation.z = lateralTilt * 1.3;
    rig.armL.rotation.z = -0.65;
    rig.armR.rotation.z = 0.65;
    return;
  }
  if (isSliding) {
    rig.bodyPivot.position.y = THREE.MathUtils.lerp(rig.bodyPivot.position.y, -1.15, 14 * dt);
    rig.bodyPivot.rotation.x = THREE.MathUtils.lerp(rig.bodyPivot.rotation.x, -1.1, 14 * dt);
    return;
  }

  const amp = isSprinting ? 1.4 : isMoving ? 1.15 : 0.2;
  const swing = Math.sin(runCycle) * amp;
  rig.bodyPivot.position.y = THREE.MathUtils.lerp(rig.bodyPivot.position.y, isMoving ? Math.abs(Math.sin(runCycle)) * 0.44 : 0, 12 * dt);
  rig.bodyPivot.rotation.x = THREE.MathUtils.lerp(rig.bodyPivot.rotation.x, isMoving ? (isUphill ? 0.3 : 0.2) : 0.04, 12 * dt);
  rig.bodyPivot.rotation.z = THREE.MathUtils.lerp(rig.bodyPivot.rotation.z, lateralTilt, 12 * dt);
  rig.legL.rotation.x = swing;
  rig.legR.rotation.x = -swing;
  rig.armL.rotation.x = -swing * 1.05 - (swipeTimer > 0 && swipeSide < 0 ? 1.1 : 0);
  rig.armR.rotation.x = swing * 1.05 - (swipeTimer > 0 && swipeSide >= 0 ? 1.1 : 0);
}

// =====================================================================
// SASQUATCH HUNTER — Plaid cryptozoologist with Camera & Vision Cone
// =====================================================================
export function createHunterModel(visionRange = 25, visionAngle = 0.56) {
  const root = new THREE.Group();
  const customHunter = hasMeshyModel('sasquatch_hunter') ? instantiateMeshyModel('sasquatch_hunter', 3.8) : null;

  if (customHunter) {
    const body = new THREE.Group();
    body.add(customHunter.group);
    root.add(body);

    const legL = new THREE.Group();
    const legR = new THREE.Group();
    const armsPivot = new THREE.Group();
    armsPivot.position.set(0, 1.92, 0.18);
    body.add(armsPivot);

    const cameraGroup = new THREE.Group();
    cameraGroup.position.set(0, 0.2, 0.72);
    const flashBulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 8, 8),
      new THREE.MeshBasicMaterial({ color: '#fff3a8' })
    );
    const cameraGlow = new THREE.Mesh(
      new THREE.RingGeometry(0.48, 0.74, 18),
      new THREE.MeshBasicMaterial({ color: '#ffe14d', side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
    );
    cameraGlow.position.set(0, 0.45, 0);
    cameraGlow.visible = false;
    cameraGroup.add(flashBulb, cameraGlow);
    armsPivot.add(cameraGroup);

    const stunGroup = new THREE.Group();
    stunGroup.position.set(0, 4.1, 0);
    stunGroup.visible = false;
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), new THREE.MeshBasicMaterial({ color: '#ffd93d' }));
      star.position.set(Math.cos(a) * 0.65, 0, Math.sin(a) * 0.65);
      stunGroup.add(star);
    }
    body.add(stunGroup);

    const coneShape = new THREE.Shape();
    coneShape.moveTo(0, 0);
    for (let i = 0; i <= 18; i++) {
      const a = -visionAngle + (i / 18) * (visionAngle * 2);
      coneShape.lineTo(Math.sin(a) * visionRange, Math.cos(a) * visionRange);
    }
    coneShape.closePath();
    const coneGeo = new THREE.ShapeGeometry(coneShape);
    coneGeo.rotateX(Math.PI / 2);
    const visionMat = new THREE.MeshBasicMaterial({
      color: '#ffe066',
      transparent: true,
      opacity: 0.25,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const visionCone = new THREE.Mesh(coneGeo, visionMat);
    visionCone.position.y = 0.18;
    root.add(visionCone);

    const alertBeacon = new THREE.Mesh(
      new THREE.ConeGeometry(0.32, 0.85, 6),
      new THREE.MeshBasicMaterial({ color: '#ff3b3b' })
    );
    alertBeacon.rotation.x = Math.PI;
    alertBeacon.position.set(0, 4.4, 0);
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
      mixer: customHunter.mixer,
    };
  }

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

  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.38, 1.12, 10), plaidMat);
  torso.position.set(0, 1.56, 0);
  torso.castShadow = true;
  body.add(torso);

  const vest = new THREE.Mesh(new THREE.CylinderGeometry(0.49, 0.42, 0.96, 10), vestMat);
  vest.position.set(0, 1.56, -0.02);
  body.add(vest);

  const pack = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.8, 0.36), toonMat('#7a6a42'));
  pack.position.set(0, 1.62, -0.46);
  pack.castShadow = true;
  body.add(pack);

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

  const cameraGlow = new THREE.Mesh(
    new THREE.RingGeometry(0.45, 0.68, 18),
    new THREE.MeshBasicMaterial({ color: '#ffe14d', side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
  );
  cameraGlow.position.set(0, 0.42, 0);
  cameraGlow.visible = false;
  cameraGroup.add(cameraGlow);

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

  const coneRadius = visionRange;
  const coneShape = new THREE.Shape();
  coneShape.moveTo(0, 0);
  const steps = 18;
  for (let i = 0; i <= steps; i++) {
    const a = -visionAngle + (i / steps) * (visionAngle * 2);
    coneShape.lineTo(Math.sin(a) * coneRadius, Math.cos(a) * coneRadius);
  }
  coneShape.closePath();
  const coneGeo = new THREE.ShapeGeometry(coneShape);
  coneGeo.rotateX(Math.PI / 2);
  const visionMat = new THREE.MeshBasicMaterial({
    color: '#ffe066',
    transparent: true,
    opacity: 0.25,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const visionCone = new THREE.Mesh(coneGeo, visionMat);
  visionCone.position.y = 0.18;
  root.add(visionCone);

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
// PARKED ESCAPE JEEP
// =====================================================================
export function createEscapeJeep() {
  const group = new THREE.Group();
  const customJeep = hasMeshyModel('escape_jeep') ? instantiateMeshyModel('escape_jeep', 4.4) : null;
  if (customJeep) {
    // Meshy jeep mesh faces -X; rotate +90° around Y so front hood aligns with +Z forward
    customJeep.group.rotation.y = Math.PI / 2;
    group.add(customJeep.group);
    const radarPivot = new THREE.Group();
    radarPivot.position.set(0, 4.4, 0.5);
    group.add(radarPivot);
    const dangerBeacon = new THREE.Mesh(
      new THREE.CylinderGeometry(0.4, 2.5, 16, 12, 1, true),
      new THREE.MeshBasicMaterial({ color: '#ff3b3b', transparent: true, opacity: 0.28, side: THREE.DoubleSide })
    );
    dangerBeacon.position.y = 8;
    dangerBeacon.visible = false;
    group.add(dangerBeacon);
    return { group, radarPivot, dangerBeacon };
  }

  const bodyTeal = toonMat('#28a7ad');
  const woodPanel = toonMat('#b8743b');
  const roofCream = toonMat('#f2e5c6');
  const glassMat = toonMat('#9ce6ff');
  const wheelMat = toonMat('#28282b');
  const hubMat = toonMat('#e6d2a2');

  const chassis = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.35, 5.4), bodyTeal);
  chassis.position.set(0, 1.25, 0);
  chassis.castShadow = true;
  group.add(chassis);

  const woodL = new THREE.Mesh(new THREE.BoxGeometry(3.52, 0.72, 3.8), woodPanel);
  woodL.position.set(0, 1.18, -0.15);
  group.add(woodL);

  const cabin = new THREE.Mesh(new THREE.BoxGeometry(3.05, 1.3, 3.3), roofCream);
  cabin.position.set(0, 2.52, -0.45);
  cabin.castShadow = true;
  group.add(cabin);

  const windshield = new THREE.Mesh(new THREE.BoxGeometry(2.75, 0.9, 3.4), glassMat);
  windshield.position.set(0, 2.5, -0.45);
  group.add(windshield);
  const sideWin = new THREE.Mesh(new THREE.BoxGeometry(3.15, 0.85, 2.75), glassMat);
  sideWin.position.set(0, 2.5, -0.45);
  group.add(sideWin);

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

  const wheelGeo = new THREE.CylinderGeometry(0.68, 0.68, 0.52, 14);
  wheelGeo.rotateZ(Math.PI / 2);
  const hubGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.56, 10);
  hubGeo.rotateZ(Math.PI / 2);
  for (const [wx, wy, wz] of [
    [-1.78, 0.7, 1.65],
    [1.78, 0.7, 1.65],
    [-1.78, 0.7, -1.65],
    [1.78, 0.7, -1.65],
  ]) {
    const w = new THREE.Mesh(wheelGeo, wheelMat);
    w.position.set(wx, wy, wz);
    w.castShadow = true;
    const h = new THREE.Mesh(hubGeo, hubMat);
    h.position.set(wx, wy, wz);
    group.add(w, h);
  }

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
// 14 ENDANGERED WASHINGTON STATE WILDLIFE 3D MODELS
// =====================================================================
export function createAnimalModel(species, isParent = false) {
  const group = new THREE.Group();
  const scale = isParent ? 1.56 : 0.92;
  group.scale.setScalar(scale);

  const mainMat = toonMat(species.color);
  const accMat = toonMat(species.accent);
  const eyeWhite = new THREE.MeshBasicMaterial({ color: '#ffffff' });
  const pupil = new THREE.MeshBasicMaterial({ color: '#1a120f' });
  const shape = species.shape || 'owl';

  if (shape === 'butterfly') {
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.95, 6, 8), accMat);
    body.position.y = 1.05;
    body.rotation.x = 0.2;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), accMat);
    head.position.set(0, 1.55, 0.14);
    const wingGeo = new THREE.BoxGeometry(0.95, 0.85, 0.08);
    const spotMat = toonMat('#ffda47');
    const wingL = new THREE.Group();
    wingL.position.set(-0.1, 1.15, 0);
    const wlMesh = new THREE.Mesh(wingGeo, mainMat);
    wlMesh.position.set(-0.52, 0.15, 0);
    const wlDot = new THREE.Mesh(new THREE.SphereGeometry(0.22, 6, 6), spotMat);
    wlDot.position.set(-0.56, 0.25, 0.05);
    wingL.add(wlMesh, wlDot);

    const wingR = new THREE.Group();
    wingR.position.set(0.1, 1.15, 0);
    const wrMesh = new THREE.Mesh(wingGeo, mainMat);
    wrMesh.position.set(0.52, 0.15, 0);
    const wrDot = new THREE.Mesh(new THREE.SphereGeometry(0.22, 6, 6), spotMat);
    wrDot.position.set(0.56, 0.25, 0.05);
    wingR.add(wrMesh, wrDot);

    group.add(body, head, wingL, wingR);
    group.userData = { wingL, wingR };
    return group;
  }

  if (shape === 'turtle') {
    const shell = new THREE.Mesh(new THREE.SphereGeometry(0.82, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.56), mainMat);
    shell.scale.set(1.05, 0.82, 1.2);
    shell.position.y = 0.42;
    shell.castShadow = true;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.14, 6, 14), accMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.42;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), toonMat('#5c8244'));
    head.position.set(0, 0.68, 0.92);
    const eL = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 6), eyeWhite);
    eL.position.set(-0.14, 0.78, 1.12);
    const eR = eL.clone();
    eR.position.x = 0.14;
    group.add(shell, rim, head, eL, eR);
    return group;
  }

  if (shape === 'frog') {
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.68, 12, 8), mainMat);
    body.scale.set(1.12, 0.75, 1.05);
    body.position.y = 0.52;
    body.castShadow = true;
    const belly = new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 8), accMat);
    belly.position.set(0, 0.42, 0.25);
    const eL = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), eyeWhite);
    eL.position.set(-0.26, 0.98, 0.38);
    const pL = new THREE.Mesh(new THREE.SphereGeometry(0.11, 6, 6), pupil);
    pL.position.set(-0.26, 1.0, 0.55);
    const eR = eL.clone();
    eR.position.x = 0.26;
    const pR = pL.clone();
    pR.position.x = 0.26;
    group.add(body, belly, eL, pL, eR, pR);
    return group;
  }

  // Standard Plump Dr. Seuss Body + Head
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.66, 12, 10), mainMat);
  body.scale.set(1, 0.94, 1.08);
  body.position.y = 0.65;
  body.castShadow = true;
  group.add(body);

  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.47, 10, 8), accMat);
  belly.position.set(0, 0.56, 0.32);
  group.add(belly);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.5, 12, 10), mainMat);
  head.position.set(0, 1.3, 0.16);
  head.castShadow = true;
  group.add(head);

  const eL = new THREE.Mesh(new THREE.SphereGeometry(0.15, 8, 8), eyeWhite);
  eL.position.set(-0.19, 1.38, 0.54);
  const eR = eL.clone();
  eR.position.x = 0.19;
  const pL = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), pupil);
  pL.position.set(-0.19, 1.38, 0.65);
  const pR = pL.clone();
  pR.position.x = 0.19;
  group.add(eL, eR, pL, pR);

  if (shape === 'owl' || shape === 'seabird' || shape === 'puffin' || shape === 'lark' || shape === 'ptarmigan' || shape === 'plover') {
    const beakCol = shape === 'puffin' ? '#ff6f1a' : '#ffaa2b';
    const beak = new THREE.Mesh(new THREE.ConeGeometry(shape === 'puffin' ? 0.22 : 0.12, shape === 'puffin' ? 0.42 : 0.28, 4), toonMat(beakCol));
    beak.rotation.x = Math.PI / 2;
    beak.position.set(0, 1.24, 0.66);
    const plumeColor = shape === 'puffin' ? '#ffd94a' : shape === 'lark' ? '#ffdf4d' : species.accent;
    const tuftL = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.36, 5), toonMat(plumeColor));
    tuftL.position.set(-0.34, 1.74, 0.1);
    tuftL.rotation.z = 0.42;
    const tuftR = tuftL.clone();
    tuftR.position.x = 0.34;
    tuftR.rotation.z = -0.42;
    const wingL = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 6), mainMat);
    wingL.scale.set(0.45, 0.9, 0.7);
    wingL.position.set(-0.66, 0.72, 0.02);
    const wingR = wingL.clone();
    wingR.position.x = 0.66;
    group.add(beak, tuftL, tuftR, wingL, wingR);
    if (shape === 'plover') {
      const collar = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.08, 6, 14), accMat);
      collar.rotation.x = Math.PI / 2;
      collar.position.set(0, 0.98, 0.12);
      group.add(collar);
    }
  } else if (shape === 'rabbit') {
    const earGeo = new THREE.CapsuleGeometry(0.12, 0.54, 4, 6);
    const earL = new THREE.Mesh(earGeo, mainMat);
    earL.position.set(-0.22, 1.92, 0.08);
    earL.rotation.z = 0.18;
    const earR = earL.clone();
    earR.position.x = 0.22;
    earR.rotation.z = -0.18;
    const tail = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 8), accMat);
    tail.position.set(0, 0.56, -0.68);
    group.add(earL, earR, tail);
  } else if (shape === 'fox' || shape === 'wolf' || shape === 'fisher') {
    const earGeo = new THREE.ConeGeometry(0.18, 0.52, 5);
    const earL = new THREE.Mesh(earGeo, mainMat);
    earL.position.set(-0.28, 1.84, 0.1);
    earL.rotation.z = 0.18;
    const earR = earL.clone();
    earR.position.x = 0.28;
    earR.rotation.z = -0.18;
    const snout = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.44, 6), accMat);
    snout.rotation.x = Math.PI / 2;
    snout.position.set(0, 1.22, 0.66);
    const tail = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, shape === 'fisher' ? 0.95 : 0.72, 6, 8), mainMat);
    tail.position.set(0, 0.78, -0.8);
    tail.rotation.x = -0.75;
    const tailTip = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 8), accMat);
    tailTip.position.set(0, 1.12, -1.12);
    group.add(earL, earR, snout, tail, tailTip);
  } else if (shape === 'otter') {
    const earGeo = new THREE.SphereGeometry(0.14, 8, 8);
    const earL = new THREE.Mesh(earGeo, mainMat);
    earL.position.set(-0.34, 1.56, 0.1);
    const earR = earL.clone();
    earR.position.x = 0.34;
    const cheekL = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 8), accMat);
    cheekL.position.set(-0.16, 1.18, 0.52);
    const cheekR = cheekL.clone();
    cheekR.position.x = 0.16;
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.18, 0.95), mainMat);
    tail.position.set(0, 0.42, -0.86);
    tail.rotation.x = 0.25;
    group.add(earL, earR, cheekL, cheekR, tail);
  } else if (shape === 'wolverine') {
    const earGeo = new THREE.SphereGeometry(0.18, 8, 8);
    const earL = new THREE.Mesh(earGeo, mainMat);
    earL.position.set(-0.32, 1.68, 0.1);
    const earR = earL.clone();
    earR.position.x = 0.32;
    const stripeGeo = new THREE.CapsuleGeometry(0.18, 0.82, 6, 8);
    const stL = new THREE.Mesh(stripeGeo, accMat);
    stL.rotation.x = Math.PI / 2;
    stL.position.set(-0.56, 0.68, -0.04);
    const stR = stL.clone();
    stR.position.x = 0.56;
    const snout = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), accMat);
    snout.position.set(0, 1.2, 0.56);
    const tail = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.52, 6, 8), mainMat);
    tail.position.set(0, 0.58, -0.78);
    tail.rotation.x = -0.35;
    group.add(earL, earR, stL, stR, snout, tail);
  } else if (shape === 'caribou') {
    const ruff = new THREE.Mesh(new THREE.SphereGeometry(0.48, 10, 8), accMat);
    ruff.position.set(0, 0.92, 0.34);
    const antMat = toonMat('#f2e6cf');
    for (const side of [-1, 1]) {
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 0.88, 6), antMat);
      stem.position.set(side * 0.26, 2.02, 0.05);
      stem.rotation.z = side * -0.35;
      stem.rotation.x = -0.18;
      const prong = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.48, 6), antMat);
      prong.position.set(side * 0.36, 2.25, 0.24);
      prong.rotation.x = 0.55;
      group.add(stem, prong);
    }
    group.add(ruff);
  } else if (shape === 'squirrel') {
    const earGeo = new THREE.ConeGeometry(0.12, 0.36, 5);
    const earL = new THREE.Mesh(earGeo, mainMat);
    earL.position.set(-0.22, 1.82, 0.08);
    const earR = earL.clone();
    earR.position.x = 0.22;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.45, -0.58),
      new THREE.Vector3(0, 1.05, -1.05),
      new THREE.Vector3(0, 1.75, -0.82),
      new THREE.Vector3(0, 2.05, -0.38),
    ]);
    const bigTail = new THREE.Mesh(new THREE.TubeGeometry(curve, 12, 0.28, 8, false), mainMat);
    const tailTip = new THREE.Mesh(new THREE.SphereGeometry(0.3, 8, 8), accMat);
    tailTip.position.set(0, 2.05, -0.36);
    group.add(earL, earR, bigTail, tailTip);
  } else if (shape === 'lynx') {
    const earL = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.5, 5), mainMat);
    earL.position.set(-0.3, 1.82, 0.1);
    const earTipL = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.26, 4), accMat);
    earTipL.position.set(-0.3, 2.12, 0.1);
    const earR = earL.clone();
    earR.position.x = 0.3;
    const earTipR = earTipL.clone();
    earTipR.position.x = 0.3;
    const whiskerL = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.34, 4), mainMat);
    whiskerL.rotation.z = 1.1;
    whiskerL.position.set(-0.48, 1.22, 0.25);
    const whiskerR = whiskerL.clone();
    whiskerR.rotation.z = -1.1;
    whiskerR.position.x = 0.48;
    group.add(earL, earTipL, earR, earTipR, whiskerL, whiskerR);
  } else {
    // Bear (Grizzly!)
    const earGeo = new THREE.SphereGeometry(0.21, 8, 8);
    const earL = new THREE.Mesh(earGeo, mainMat);
    earL.position.set(-0.36, 1.72, 0.1);
    const earR = earL.clone();
    earR.position.x = 0.36;
    const muz = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 8), accMat);
    muz.position.set(0, 1.2, 0.58);
    group.add(earL, earR, muz);
  }

  return group;
}

// =====================================================================
// EXTENSIVE DR. SEUSS PNW FLORA: Evergreens, Ferns, Mushrooms & City Blocks
// =====================================================================
function createSeussEvergreen(barkMat, canopyColors, seed, options = {}) {
  const { isHidingTree = false, biomeKey = 'chuckanut' } = options;
  const group = new THREE.Group();
  const bendX = isHidingTree ? 0.5 : Math.sin(seed * 12.7) * 1.45;
  const bendZ = isHidingTree ? 0.35 : Math.cos(seed * 9.3) * 1.45;
  const height = isHidingTree ? 10.6 : 10.5 + (seed % 5) * 1.9;

  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(bendX * 0.45, height * 0.34, bendZ * 0.35),
    new THREE.Vector3(-bendX * 0.35, height * 0.68, -bendZ * 0.25),
    new THREE.Vector3(bendX * 0.32, height, bendZ * 0.24),
  ]);

  const radius = isHidingTree ? 1.15 : 0.62 + (seed % 3) * 0.16;
  const trunkGeo = new THREE.TubeGeometry(curve, 12, radius, 8, false);
  const trunk = new THREE.Mesh(trunkGeo, barkMat);
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  group.add(trunk);

  const mainColor = isHidingTree ? '#26d99a' : canopyColors[Math.floor(seed) % canopyColors.length];
  const canopyMat = toonMat(mainColor);

  // Evergreens get tiered Dr. Seuss conical bough skirts + crooked Hemlock tip!
  const useEvergreen = isHidingTree || seed % 4 !== 0;
  if (useEvergreen) {
    const tiers = isHidingTree ? 3 : 3 + (seed % 2);
    for (let ti = 0; ti < tiers; ti++) {
      const frac = 0.46 + (ti / tiers) * 0.56;
      const pt = curve.getPoint(Math.min(1, frac));
      const coneR = (isHidingTree ? 3.5 : 3.2) * (1 - ti * 0.22);
      const coneH = 3.6 - ti * 0.45;
      const cone = new THREE.Mesh(new THREE.ConeGeometry(coneR, coneH, 9), canopyMat);
      cone.position.set(pt.x, pt.y + 0.5, pt.z);
      cone.rotation.z = Math.sin(seed + ti) * 0.08;
      cone.castShadow = true;
      group.add(cone);

      if (biomeKey === 'rainier' || biomeKey === 'baker') {
        const snowCap = new THREE.Mesh(new THREE.ConeGeometry(coneR * 0.72, coneH * 0.48, 9), toonMat('#eef8ff'));
        snowCap.position.set(pt.x, pt.y + coneH * 0.28 + 0.5, pt.z);
        group.add(snowCap);
      } else if (biomeKey === 'olympic' && ti === 0 && !isHidingTree) {
        // Hanging moss festoons on Sitka Spruce!
        const moss = new THREE.Mesh(new THREE.ConeGeometry(0.45, 2.2, 6), toonMat('#7ee081'));
        moss.rotation.x = Math.PI;
        moss.position.set(pt.x + 1.6, pt.y - 1.2, pt.z);
        group.add(moss);
      }
    }
    const tip = curve.getPoint(1);
    const tuft = new THREE.Mesh(new THREE.SphereGeometry(0.58, 8, 8), canopyMat);
    tuft.position.set(tip.x + 0.12, tip.y + 1.42, tip.z);
    group.add(tuft);
  } else {
    // Classic Truffula Beargrass pom-pom accent
    const top = curve.getPoint(1);
    for (const [px, py, pz, pr] of [
      [0, 0.5, 0, 2.9],
      [1.7, -0.3, 0.8, 1.9],
      [-1.6, -0.2, -0.8, 2.0],
      [0.4, 1.5, -1.0, 1.7],
    ]) {
      const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(pr, 1), canopyMat);
      puff.position.set(top.x + px, top.y + py, top.z + pz);
      puff.castShadow = true;
      group.add(puff);
    }
  }

  if (isHidingTree) {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(2.1, 2.65, 24),
      new THREE.MeshBasicMaterial({
        color: '#4effb8',
        transparent: true,
        opacity: 0.75,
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

function createSwordFern(scale = 1) {
  const g = new THREE.Group();
  const mat = toonMat('#38b54a');
  const frondGeo = new THREE.ConeGeometry(0.28, 1.75, 5);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const f = new THREE.Mesh(frondGeo, mat);
    f.rotation.z = -Math.PI * 0.34;
    f.rotation.y = a;
    f.position.set(Math.cos(a) * 0.45, 0.45, Math.sin(a) * 0.45);
    g.add(f);
  }
  g.scale.setScalar(scale);
  return g;
}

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
// PNW FORAGING MESHES: Raspberry (Swipe), Blueberry (Pick), Washington Apple Tree (Climb)
// =====================================================================
export function createForageMesh(foodType = 'raspberry', barkMat = null) {
  const g = new THREE.Group();

  if (foodType === 'blueberry') {
    const customBlue = hasMeshyModel('pnw_blueberry_bush') ? instantiateMeshyModel('pnw_blueberry_bush', 3.2) : null;
    const customBluePicked = hasMeshyModel('pnw_blueberry_bush_picked')
      ? instantiateMeshyModel('pnw_blueberry_bush_picked', 3.2)
      : null;
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(2.6, 3.15, 24),
      new THREE.MeshBasicMaterial({ color: '#619bff', transparent: true, opacity: 0.72, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.14;
    if (customBlue) {
      const fullModel = customBlue.group;
      let pickedModel;
      if (customBluePicked) {
        pickedModel = customBluePicked.group;
      } else {
        pickedModel = new THREE.Group();
        const bareMat = toonMat('#1c6e58');
        const d1 = new THREE.Mesh(new THREE.DodecahedronGeometry(1.45, 1), bareMat);
        d1.scale.set(1.15, 0.88, 1.15);
        d1.position.y = 1.15;
        d1.castShadow = true;
        pickedModel.add(d1);
      }
      pickedModel.visible = false;
      g.add(fullModel, pickedModel, ring);
      g.userData = { fullModel, pickedModel, progressRing: ring };
      return g;
    }

    // Rich indigo-green Dr. Seuss Blueberry Bush + plump cobalt berries + ground harvest ring
    const bushMat = toonMat('#1c6e58');
    const dome1 = new THREE.Mesh(new THREE.DodecahedronGeometry(1.55, 1), bushMat);
    dome1.scale.set(1.15, 0.92, 1.15);
    dome1.position.y = 1.2;
    dome1.castShadow = true;
    const dome2 = new THREE.Mesh(new THREE.DodecahedronGeometry(1.05, 1), toonMat('#248c6f'));
    dome2.position.set(0.65, 1.65, -0.35);
    const dome3 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.95, 1), toonMat('#248c6f'));
    dome3.position.set(-0.62, 1.5, 0.42);
    g.add(dome1, dome2, dome3);

    const berriesGroup = new THREE.Group();
    const blueMat = toonMat('#3874ff', { emissive: '#1438a8', emissiveIntensity: 0.48 });
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.3, 8, 8), blueMat);
      b.position.set(Math.cos(a) * 1.15, 1.35 + (i % 3) * 0.36, Math.sin(a) * 1.15);
      berriesGroup.add(b);
    }
    g.add(berriesGroup, ring);

    g.userData = { berriesGroup, progressRing: ring };
    return g;
  }

  if (foodType === 'apple') {
    const customApple = hasMeshyModel('pnw_apple_tree') ? instantiateMeshyModel('pnw_apple_tree', 9.8) : null;
    const customApplePicked = hasMeshyModel('pnw_apple_tree_picked')
      ? instantiateMeshyModel('pnw_apple_tree_picked', 9.8)
      : null;
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(2.8, 3.55, 24),
      new THREE.MeshBasicMaterial({ color: '#ff5252', transparent: true, opacity: 0.78, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.14;
    if (customApple) {
      const canopyGroup = new THREE.Group();
      const fullModel = customApple.group;
      let pickedModel;
      if (customApplePicked) {
        pickedModel = customApplePicked.group;
      } else {
        pickedModel = new THREE.Group();
        const tBark = barkMat || toonMat('#7a4526');
        const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.75, 6.8, 8), tBark);
        tr.position.y = 3.4;
        const lf = new THREE.Mesh(new THREE.IcosahedronGeometry(2.7, 1), toonMat('#34ba58'));
        lf.position.y = 7.4;
        pickedModel.add(tr, lf);
      }
      pickedModel.visible = false;
      canopyGroup.add(fullModel, pickedModel);
      g.add(canopyGroup, ring);
      g.userData = { canopyGroup, fullModel, pickedModel, progressRing: ring };
      return g;
    }

    // Climbable Crooked Dr. Seuss Washington Apple Tree!
    const tBark = barkMat || toonMat('#7a4526');
    const trunkCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.45, 2.8, 0.2),
      new THREE.Vector3(-0.3, 5.2, -0.15),
      new THREE.Vector3(0.15, 7.2, 0),
    ]);
    const trunk = new THREE.Mesh(new THREE.TubeGeometry(trunkCurve, 10, 0.72, 8, false), tBark);
    trunk.castShadow = true;
    g.add(trunk);

    const canopyGroup = new THREE.Group();
    canopyGroup.position.set(0.15, 7.5, 0);
    const leafMat = toonMat('#34ba58');
    for (const [cx, cy, cz, cr] of [
      [0, 0.4, 0, 2.75],
      [1.7, -0.35, 0.85, 1.85],
      [-1.6, -0.25, -0.8, 1.9],
      [0.35, 1.5, -0.95, 1.65],
    ]) {
      const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(cr, 1), leafMat);
      puff.position.set(cx, cy, cz);
      puff.castShadow = true;
      canopyGroup.add(puff);
    }

    const applesGroup = new THREE.Group();
    const appleMat = toonMat('#ff2b3a', { emissive: '#a80f1c', emissiveIntensity: 0.42 });
    const stemMat = toonMat('#3ed96d');
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const ap = new THREE.Mesh(new THREE.SphereGeometry(0.42, 10, 8), appleMat);
      ap.position.set(Math.cos(a) * 2.1, -0.4 + (i % 2) * 0.9, Math.sin(a) * 2.1);
      const lf = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.25, 4), stemMat);
      lf.position.y = 0.42;
      ap.add(lf);
      applesGroup.add(ap);
    }
    canopyGroup.add(applesGroup);
    g.add(canopyGroup, ring);

    g.userData = { canopyGroup, applesGroup, progressRing: ring };
    return g;
  }

  // Wild Pacific Raspberry (Quick-Swipe -> swaps to stripped leafy stem!)
  const berriesGroup = new THREE.Group();
  const customRasp = hasMeshyModel('pnw_raspberry_bramble') ? instantiateMeshyModel('pnw_raspberry_bramble', 1.4) : null;
  const customRaspPicked = hasMeshyModel('pnw_raspberry_bramble_picked')
    ? instantiateMeshyModel('pnw_raspberry_bramble_picked', 1.1)
    : null;

  let pickedModel;
  if (customRaspPicked) {
    pickedModel = customRaspPicked.group;
  } else {
    pickedModel = new THREE.Group();
    const stemMat = toonMat('#4a6e32');
    const leafMat = toonMat('#38d664');
    const twig = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 0.72, 6), stemMat);
    twig.position.y = 0.36;
    twig.rotation.z = 0.18;
    pickedModel.add(twig);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const lf = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.45, 4), leafMat);
      lf.position.set(Math.cos(a) * 0.22, 0.62, Math.sin(a) * 0.22);
      lf.rotation.z = Math.cos(a) * 1.15;
      lf.rotation.x = -Math.sin(a) * 1.15;
      pickedModel.add(lf);
    }
  }
  pickedModel.visible = false;

  if (customRasp) {
    customRasp.group.position.y = -0.65;
    berriesGroup.add(customRasp.group);
    g.add(berriesGroup, pickedModel);
    g.userData = { fullModel: berriesGroup, pickedModel, berriesGroup };
    return g;
  }

  const raspMat = toonMat('#ff2b7a', { emissive: '#b81150', emissiveIntensity: 0.44 });
  const c = new THREE.Mesh(new THREE.SphereGeometry(0.42, 10, 8), raspMat);
  const d1 = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 6), raspMat);
  d1.position.set(0.24, 0.18, 0.12);
  const d2 = d1.clone();
  d2.position.set(-0.24, 0.16, -0.1);
  const d3 = d1.clone();
  d3.position.set(0.02, -0.16, 0.24);
  const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.38, 4), toonMat('#38d664'));
  leaf.position.y = 0.56;
  leaf.rotation.x = 0.22;
  berriesGroup.add(c, d1, d2, d3, leaf);
  g.add(berriesGroup, pickedModel);
  g.userData = { fullModel: berriesGroup, pickedModel, berriesGroup };
  return g;
}

export function createBerryMesh(isHoney = false) {
  return createForageMesh(isHoney ? 'blueberry' : 'raspberry');
}

// =====================================================================
// SEATTLE CROWD PEDESTRIANS (Raincoats, Beanies, Coffee Cups!)
// =====================================================================
export function createPedestrianModel(seed = 1) {
  const g = new THREE.Group();
  const customPed = hasMeshyModel('seattle_pedestrian') ? instantiateMeshyModel('seattle_pedestrian', 3.0) : null;
  if (customPed) {
    g.add(customPed.group);
    g.userData = { mixer: customPed.mixer };
    return g;
  }

  const coatColors = ['#ffbe2e', '#22b8cf', '#ff6b6b', '#51cf66', '#9b5de5', '#ff922b'];
  const coatMat = toonMat(coatColors[seed % coatColors.length]);
  const pantsMat = toonMat('#2f3a4a');
  const skinMat = toonMat('#f2c29b');
  const hatMat = toonMat(coatColors[(seed + 3) % coatColors.length]);

  const legL = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.62, 5, 6), pantsMat);
  legL.position.set(-0.18, 0.52, 0);
  const legR = legL.clone();
  legR.position.x = 0.18;

  const coat = new THREE.Mesh(new THREE.ConeGeometry(0.48, 1.35, 9), coatMat);
  coat.position.set(0, 1.45, 0);
  coat.castShadow = true;

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), skinMat);
  head.position.set(0, 2.3, 0);

  const beanie = new THREE.Mesh(new THREE.SphereGeometry(0.3, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.55), hatMat);
  beanie.position.set(0, 2.38, -0.02);

  // Tiny Seattle coffee cup held in hand!
  const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.08, 0.24, 8), toonMat('#ffffff'));
  cup.position.set(0.42, 1.55, 0.34);
  const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.105, 0.1, 8), toonMat('#96633b'));
  sleeve.position.set(0.42, 1.54, 0.34);

  g.add(legL, legR, coat, head, beanie, cup, sleeve);
  g.userData = { legL, legR };
  return g;
}

// =====================================================================
// TRAIL OBSTACLES — Seamless Extensions of Each Biome's Natural Map Edges
// =====================================================================
function createObstacleMesh(type, barkMat, isHorizontalCorridor, biomeKey = 'chuckanut', theme = {}, seed = 1, sideSign = 1) {
  const group = new THREE.Group();
  if (isHorizontalCorridor) {
    group.rotation.y = Math.PI / 2;
  }

  const isSnow = biomeKey === 'rainier' || biomeKey === 'baker';
  const isCity = biomeKey === 'seattle';
  const isCoast = biomeKey === 'sanjuan';
  const isAlpine = biomeKey === 'enchantments';

  const rockColor = isSnow
    ? '#87c5e8'
    : isCoast
    ? '#485661'
    : isAlpine
    ? '#9faab2'
    : isCity
    ? '#9e4738'
    : '#9c6e46';
  const rockMat = toonMat(rockColor);
  const accentColor = (theme.canopyColors && theme.canopyColors[0]) || (isSnow ? '#dff6ff' : '#35a858');
  const foliageMat = toonMat(accentColor);
  const mossMat = toonMat(isSnow ? '#eff9ff' : isAlpine ? '#e8b93c' : isCoast ? '#4c7a52' : '#58bf4b');
  const timberMat = isCoast ? toonMat('#9ba1a6') : isCity ? toonMat('#247885') : barkMat;
  const halfSpan = TILE_SIZE * 0.56; // Extends right into the natural boundary walls on both sides

  if (type === 'L') {
    // FALLEN NURSE LOG / DRIFTWOOD / SNOW BERM / STREET PLANTER CURB extending wall-to-wall
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-halfSpan, 0.92, 0.25),
      new THREE.Vector3(-TILE_SIZE * 0.22, 0.72, -0.18),
      new THREE.Vector3(TILE_SIZE * 0.22, 0.76, 0.2),
      new THREE.Vector3(halfSpan, 0.88, -0.22),
    ]);
    const trunk = new THREE.Mesh(new THREE.TubeGeometry(curve, 14, 0.72, 10, false), timberMat);
    trunk.castShadow = true;
    trunk.receiveShadow = true;
    group.add(trunk);

    // Wall-side anchor shoulders (roots / coastal rocks / snowbanks / brick curbs) fusing obstacle into map edge
    for (const s of [-1, 1]) {
      const shoulder = new THREE.Mesh(
        new THREE.DodecahedronGeometry(s < 0 ? 1.85 : 1.55, 1),
        isSnow ? mossMat : s < 0 ? timberMat : rockMat
      );
      shoulder.scale.set(1.25, 0.88, 1.35);
      shoulder.position.set(s * (halfSpan - 0.5), 0.75, 0);
      shoulder.castShadow = true;
      group.add(shoulder);

      if (!isCity && !isSnow) {
        const fern = createSwordFern(0.82);
        fern.position.set(s * (halfSpan - 1.5), 0.1, s * 0.9);
        group.add(fern);
      }
    }

    // Biome-specific top accents (moss cushions, snow pillows, golden chanterelles, or curb planters)
    for (let x = -5.2; x <= 5.2; x += 2.6) {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(0.56, 8, 6), mossMat);
      puff.scale.set(1.35, 0.42, 0.95);
      puff.position.set(x, 1.34, Math.sin(x) * 0.16);
      group.add(puff);
    }
    if (!isSnow && !isCity && !isCoast) {
      for (const mx of [-2.8, 1.9, 4.1]) {
        const mush = createMushroom('#f2a538', 0.48);
        mush.position.set(mx, 1.38, 0.12);
        group.add(mush);
      }
    }
  } else if (type === 'V') {
    // OVERHANGING BIOME ARCH growing directly out of both boundary walls (Slide under!)
    const archCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-halfSpan - 0.6, 0, 0.3),
      new THREE.Vector3(-halfSpan + 1.4, 2.35, 0.1),
      new THREE.Vector3(-TILE_SIZE * 0.18, 3.05, -0.18),
      new THREE.Vector3(TILE_SIZE * 0.18, 3.02, 0.18),
      new THREE.Vector3(halfSpan - 1.4, 2.35, -0.1),
      new THREE.Vector3(halfSpan + 0.6, 0, -0.3),
    ]);
    const archMesh = new THREE.Mesh(new THREE.TubeGeometry(archCurve, 20, 0.52, 9, false), timberMat);
    archMesh.castShadow = true;
    group.add(archMesh);

    // Flared root/bank bases embedded into the side boundaries
    for (const s of [-1, 1]) {
      const base = new THREE.Mesh(new THREE.ConeGeometry(1.5, 2.4, 7), isSnow ? mossMat : timberMat);
      base.position.set(s * (halfSpan - 0.1), 1.15, 0);
      base.rotation.z = s * 0.25;
      base.castShadow = true;
      group.add(base);
    }

    // Lush overhanging canopy / blossoms / snow / city lanterns draped along the arch
    const blossomMat = toonMat(
      isSnow ? '#8be0ff' : isCity ? '#ffdf5d' : isAlpine ? '#f7c948' : '#ff6996',
      { emissive: isCity ? '#e69f00' : '#7a1f40', emissiveIntensity: isCity ? 0.5 : 0.18 }
    );
    for (let i = -3; i <= 3; i++) {
      const x = i * 2.25;
      const y = 3.15 - Math.abs(i) * 0.16;
      const leafPuff = new THREE.Mesh(new THREE.IcosahedronGeometry(0.95, 1), foliageMat);
      leafPuff.scale.set(1.2, 0.72, 1.05);
      leafPuff.position.set(x, y + 0.35, (i % 2 === 0 ? 1 : -1) * 0.35);
      leafPuff.castShadow = true;
      group.add(leafPuff);

      const accent = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 8), blossomMat);
      accent.position.set(x, y - 0.45, 0);
      group.add(accent);
    }
  } else if (type === 'B') {
    // WALL-ANCHORED OUTCROP / SPUR extending from one boundary edge into the corridor (Glide around!)
    // Built in local space centered at the collision point (x=0); shoulder reaches back to wall at sideSign * 6.2
    const mainRock = new THREE.Mesh(new THREE.DodecahedronGeometry(1.85, 1), rockMat);
    mainRock.scale.set(1.15, 1.2, 1.05);
    mainRock.position.set(0, 1.4, 0);
    mainRock.castShadow = true;
    mainRock.receiveShadow = true;
    group.add(mainRock);

    // Connecting bridge shoulder fusing the outcrop into the adjacent map wall
    const bridge = new THREE.Mesh(new THREE.DodecahedronGeometry(2.35, 1), rockMat);
    bridge.scale.set(1.55, 1.15, 1.25);
    bridge.position.set(sideSign * 3.1, 1.55, 0.1);
    bridge.castShadow = true;
    group.add(bridge);

    const wallAnchor = new THREE.Mesh(new THREE.DodecahedronGeometry(2.8, 1), rockMat);
    wallAnchor.scale.set(1.3, 1.45, 1.35);
    wallAnchor.position.set(sideSign * 5.6, 2.05, -0.15);
    wallAnchor.castShadow = true;
    group.add(wallAnchor);

    // Biome cap (emerald moss, snowdrift, golden lichen, or cedar shrub planter)
    const cap = new THREE.Mesh(
      new THREE.SphereGeometry(1.55, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.52),
      mossMat
    );
    cap.position.set(sideSign * 0.6, 2.05, 0);
    cap.scale.set(1.5, 0.72, 1.05);
    group.add(cap);

    if (!isSnow && !isCity) {
      const fern = createSwordFern(0.88);
      fern.position.set(sideSign * 2.2, 0.1, 1.3);
      group.add(fern);
    }
  } else if (type === 'M') {
    // NATURAL EDGE-BLEEDING MUD SEEP / TIDEPOOL / SNOWDRIFT / RAIN PUDDLE
    const seepColor = isSnow ? '#d4f1ff' : isCoast ? '#2c6b66' : isCity ? '#3f5d75' : '#6b4423';
    const rimColor = isSnow ? '#f2fbff' : isCoast ? '#4d8a5e' : isCity ? '#5a7f9c' : '#8c5d32';
    const seepMat = toonMat(seepColor);
    const rimMat = toonMat(rimColor);

    const mainPool = new THREE.Mesh(new THREE.CylinderGeometry(2.45, 2.65, 0.16, 16), seepMat);
    mainPool.position.set(0, 0.1, 0);
    mainPool.scale.set(1.05, 1, 1.15);
    group.add(mainPool);

    // Extension lobe bleeding straight out of the adjacent boundary wall
    const edgeLobe = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.8, 0.18, 14), seepMat);
    edgeLobe.position.set(sideSign * 3.4, 0.11, 0.2);
    edgeLobe.scale.set(1.45, 1, 1.25);
    group.add(edgeLobe);

    const b1 = new THREE.Mesh(new THREE.SphereGeometry(0.34, 8, 8), rimMat);
    b1.position.set(-0.65, 0.24, 0.45);
    const b2 = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 8), rimMat);
    b2.position.set(0.85, 0.2, -0.5);
    group.add(b1, b2);

    if (!isCity) {
      const edgeTuft = isSnow
        ? new THREE.Mesh(new THREE.DodecahedronGeometry(1.1, 1), rimMat)
        : createSwordFern(0.9);
      edgeTuft.position.set(sideSign * 4.4, isSnow ? 0.45 : 0.08, -0.9);
      group.add(edgeTuft);
    }
  }

  return group;
}

// =====================================================================
// DEVELOPED 3D WESTERN WASHINGTON BACKDROPS (fog: false horizon panoramas!)
// Sized to sit squarely in the camera's upper sky band (+4°..+15° above ground)
// =====================================================================
function buildLevelBackdrop(worldGroup, level, parsed, animatedProps) {
  const centerX = (parsed.cols * TILE_SIZE) / 2 - TILE_SIZE / 2;
  const centerZ = (parsed.rows * TILE_SIZE) / 2 - TILE_SIZE / 2;
  const cx = centerX;
  const cz = centerZ;
  const biome = level.biomeKey;

  const backdropGroup = new THREE.Group();
  backdropGroup.position.set(cx, 0, cz);
  worldGroup.add(backdropGroup);

  // Fluffy Dr. Seuss Clouds circling smoothly inside upper sky view
  const cloudMat = new THREE.MeshBasicMaterial({ color: '#ffffff', fog: false, transparent: true, opacity: 0.92 });
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const dist = 285 + (i % 3) * 35;
    const cloud = new THREE.Group();
    cloud.position.set(Math.cos(a) * dist, 56 + (i % 3) * 11, Math.sin(a) * dist);
    cloud.rotation.y = -a;
    for (const [qx, qy, qr] of [
      [0, 0, 11],
      [-10, -2, 8],
      [11, -2, 8.5],
    ]) {
      const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(qr, 1), cloudMat);
      puff.position.set(qx, qy, 0);
      cloud.add(puff);
    }
    backdropGroup.add(cloud);
  }

  function addMountainRing(count, radius, minH, maxH, bodyHex, snowHex, withSnow = true) {
    const bodyMat = backdropMat(bodyHex);
    const snowMat = backdropMat(snowHex);
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + (i % 2) * 0.08;
      const r = radius + (i % 3) * 18;
      const h = minH + ((i * 37) % 100) / 100 * (maxH - minH);
      const baseR = h * 0.72;
      const peak = new THREE.Group();
      peak.position.set(Math.cos(a) * r, -2, Math.sin(a) * r);
      peak.rotation.y = a;

      const cone = new THREE.Mesh(new THREE.ConeGeometry(baseR, h, 7), bodyMat);
      cone.position.y = h * 0.5;
      cone.rotation.z = Math.sin(i * 1.9) * 0.07;
      peak.add(cone);

      if (withSnow) {
        const cap = new THREE.Mesh(new THREE.ConeGeometry(baseR * 0.45, h * 0.46, 7), snowMat);
        cap.position.y = h * 0.78;
        cap.rotation.z = cone.rotation.z;
        peak.add(cap);
      }
      backdropGroup.add(peak);
    }
  }

  function createFerry(orbitRadius, angle, speed) {
    const ferry = new THREE.Group();
    const hull = new THREE.Mesh(new THREE.BoxGeometry(10, 4, 24), backdropMat('#ffffff'));
    hull.position.y = 2;
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(10.4, 1.4, 24.4), backdropMat('#1c8c58'));
    stripe.position.y = 2.6;
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(7.2, 4.5, 16), backdropMat('#f7f2dc'));
    cabin.position.y = 5.6;
    const stack = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.3, 4.5, 8), backdropMat('#22a367'));
    stack.position.set(0, 9.2, -2);
    ferry.add(hull, stripe, cabin, stack);
    backdropGroup.add(ferry);
    animatedProps.push({ type: 'ferry', mesh: ferry, orbitRadius, angle, speed });
  }

  if (biome === 'chuckanut') {
    const bay = new THREE.Mesh(
      new THREE.RingGeometry(130, 560, 48),
      new THREE.MeshBasicMaterial({ color: '#249ed6', fog: false, side: THREE.DoubleSide })
    );
    bay.rotation.x = -Math.PI / 2;
    bay.position.y = -1.2;
    backdropGroup.add(bay);

    for (let i = 0; i < 8; i++) {
      const a = 0.6 + i * 0.58;
      const dist = 235 + (i % 3) * 35;
      const isl = new THREE.Mesh(new THREE.SphereGeometry(26 + (i % 3) * 9, 10, 8), backdropMat('#2c8c4a'));
      isl.scale.set(1.5, 0.52, 1.1);
      isl.position.set(Math.cos(a) * dist, 1, Math.sin(a) * dist);
      backdropGroup.add(isl);
    }

    addMountainRing(16, 290, 42, 74, '#2d7a47', '#67b863', false);
    createFerry(215, 0.4, 0.08);
    createFerry(265, 3.6, -0.06);
  } else if (biome === 'sanjuan') {
    const sea = new THREE.Mesh(
      new THREE.RingGeometry(130, 560, 48),
      new THREE.MeshBasicMaterial({ color: '#199ad6', fog: false, side: THREE.DoubleSide })
    );
    sea.rotation.x = -Math.PI / 2;
    sea.position.y = -1.2;
    backdropGroup.add(sea);

    // 10 lush emerald San Juan islands & dark basalt sea stacks
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 + 0.25;
      const dist = 225 + (i % 3) * 38;
      const isl = new THREE.Mesh(new THREE.SphereGeometry(24 + (i % 3) * 10, 10, 8), backdropMat(i % 2 === 0 ? '#2b9454' : '#32ad66'));
      isl.scale.set(1.55, 0.48, 1.15);
      isl.position.set(Math.cos(a) * dist, 1.0, Math.sin(a) * dist);
      backdropGroup.add(isl);
      if (i % 3 === 0) {
        const stack = new THREE.Mesh(new THREE.ConeGeometry(8, 28, 6), backdropMat('#4a545e'));
        stack.position.set(Math.cos(a) * (dist - 18), 12, Math.sin(a) * (dist - 18));
        backdropGroup.add(stack);
      }
    }

    // Distant Olympic & Cascade outer silhouette ridges
    addMountainRing(14, 345, 34, 58, '#4f7a8f', '#eef7ff', true);

    // Iconic Dr. Seuss Lime Kiln Lighthouse framed prominently in camera sky view
    const lh = new THREE.Group();
    lh.position.set(235, 0, -65);
    const lWhite = backdropMat('#fffdf5');
    const lRed = backdropMat('#e63946');
    const lIsland = new THREE.Mesh(new THREE.CylinderGeometry(19, 25, 10, 10), backdropMat('#2e8f52'));
    lIsland.position.y = 4;
    const baseSec = new THREE.Mesh(new THREE.CylinderGeometry(7.2, 9.6, 20, 12), lWhite);
    baseSec.position.y = 18;
    const stripe1 = new THREE.Mesh(new THREE.CylinderGeometry(6.3, 7.2, 12, 12), lRed);
    stripe1.position.y = 34;
    const midSec = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 6.3, 14, 12), lWhite);
    midSec.position.y = 47;
    const gallery = new THREE.Mesh(new THREE.CylinderGeometry(8.2, 6.0, 3.2, 14), backdropMat('#1d2d3a'));
    gallery.position.y = 55;
    const lanternGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(5.0, 5.0, 7.5, 14),
      new THREE.MeshBasicMaterial({ color: '#ffea70', fog: false })
    );
    lanternGlass.position.y = 60.5;
    const roofDome = new THREE.Mesh(new THREE.ConeGeometry(6.4, 8.5, 14), lRed);
    roofDome.position.y = 68;

    const beamPivot = new THREE.Group();
    beamPivot.position.y = 60.5;
    const beamMat = new THREE.MeshBasicMaterial({
      color: '#fff49e',
      transparent: true,
      opacity: 0.34,
      fog: false,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const beam1 = new THREE.Mesh(new THREE.ConeGeometry(13, 62, 14, 1, true), beamMat);
    beam1.rotation.z = Math.PI / 2;
    beam1.position.x = 31;
    const beam2 = beam1.clone();
    beam2.rotation.z = -Math.PI / 2;
    beam2.position.x = -31;
    beamPivot.add(beam1, beam2);

    lh.add(lIsland, baseSec, stripe1, midSec, gallery, lanternGlass, roofDome, beamPivot);
    backdropGroup.add(lh);
    animatedProps.push({ type: 'spinBeacon', mesh: beamPivot, speed: 1.15 });

    // 3 Animated Breaching Salish Sea Orcas!
    function createOrca(orbitRadius, angle, speed, phase) {
      const orca = new THREE.Group();
      const blk = backdropMat('#141a21');
      const wht = new THREE.MeshBasicMaterial({ color: '#ffffff', fog: false });
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(3.2, 9.5, 6, 10), blk);
      body.rotation.x = Math.PI / 2;
      const dorsal = new THREE.Mesh(new THREE.ConeGeometry(1.3, 6.8, 5), blk);
      dorsal.position.set(0, 4.4, -0.6);
      dorsal.rotation.x = -0.25;
      const fluke = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.6, 2.8), blk);
      fluke.position.set(0, 0.2, -6.4);
      const patchL = new THREE.Mesh(new THREE.SphereGeometry(1.15, 8, 6), wht);
      patchL.scale.set(0.35, 0.6, 1.35);
      patchL.position.set(-2.5, 1.2, 3.2);
      const patchR = patchL.clone();
      patchR.position.x = 2.5;
      const belly = new THREE.Mesh(new THREE.SphereGeometry(2.6, 8, 6), wht);
      belly.scale.set(0.85, 0.5, 2.2);
      belly.position.set(0, -1.7, 0.4);
      orca.add(body, dorsal, fluke, patchL, patchR, belly);
      backdropGroup.add(orca);
      animatedProps.push({ type: 'orca', mesh: orca, orbitRadius, angle, speed, phase });
    }
    createOrca(185, -0.38, 0.14, 0.0);
    createOrca(220, 0.28, -0.11, 2.1);
    createOrca(250, 2.6, 0.12, 4.2);

    createFerry(205, 0.7, 0.08);
    createFerry(270, 3.8, -0.06);
  } else if (biome === 'olympic') {
    addMountainRing(18, 285, 52, 92, '#476b85', '#f2f9ff', true);
    addMountainRing(14, 220, 32, 48, '#1d5935', '#349454', false);

    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      const treeH = 38 + (i % 4) * 10;
      const tPos = new THREE.Group();
      tPos.position.set(Math.cos(a) * 195, 0, Math.sin(a) * 195);
      const tr = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 4.0, treeH * 0.65, 7), backdropMat('#3d291a'));
      tr.position.y = treeH * 0.32;
      const cn = new THREE.Mesh(new THREE.ConeGeometry(11, treeH * 0.72, 8), backdropMat('#1c6b3a'));
      cn.position.y = treeH * 0.68;
      tPos.add(tr, cn);
      backdropGroup.add(tPos);
    }
  } else if (biome === 'enchantments') {
    const graniteMat = backdropMat('#7d8791');
    const snowMat = backdropMat('#f2f8ff');
    const larchMat = backdropMat('#ffb72b');

    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const dist = 265 + (i % 2) * 28;
      const h = 58 + (i % 4) * 14;
      const spire = new THREE.Group();
      spire.position.set(Math.cos(a) * dist, -2, Math.sin(a) * dist);
      spire.rotation.y = a;

      const s1 = new THREE.Mesh(new THREE.ConeGeometry(28, h, 5), graniteMat);
      s1.position.y = h * 0.5;
      s1.rotation.z = (i % 2 === 0 ? 1 : -1) * 0.14;
      const s2 = new THREE.Mesh(new THREE.ConeGeometry(18, h * 0.72, 5), graniteMat);
      s2.position.set(18, h * 0.36, 8);
      const sc = new THREE.Mesh(new THREE.ConeGeometry(13, h * 0.35, 5), snowMat);
      sc.position.y = h * 0.84;
      sc.rotation.z = s1.rotation.z;
      spire.add(s1, s2, sc);

      for (let k = -1; k <= 1; k++) {
        const larch = new THREE.Mesh(new THREE.ConeGeometry(8.5, 26, 6), larchMat);
        larch.position.set(k * 16, 13, -24);
        spire.add(larch);
      }
      backdropGroup.add(spire);
    }

    const outerTarn = new THREE.Mesh(
      new THREE.RingGeometry(175, 250, 36),
      new THREE.MeshBasicMaterial({ color: '#27d1c6', fog: false, side: THREE.DoubleSide })
    );
    outerTarn.rotation.x = -Math.PI / 2;
    outerTarn.position.y = -0.8;
    backdropGroup.add(outerTarn);
  } else if (biome === 'seattle') {
    const bay = new THREE.Mesh(
      new THREE.RingGeometry(155, 520, 48),
      new THREE.MeshBasicMaterial({ color: '#1b85ba', fog: false, side: THREE.DoubleSide })
    );
    bay.rotation.x = -Math.PI / 2;
    bay.position.y = -1.4;
    backdropGroup.add(bay);
    createFerry(235, 1.2, 0.07);

    // Towering Dr. Seuss Space Needle placed cleanly inside the sky horizon frame (East-North & East vistas!)
    function createSpaceNeedle(nx, nz, scaleFactor = 1.0) {
      const needle = new THREE.Group();
      needle.position.set(nx, 0, nz);
      needle.scale.setScalar(scaleFactor);
      const whiteMat = backdropMat('#f7f4ea');
      const goldMat = backdropMat('#ffaa28', { emissive: '#e07b10', emissiveIntensity: 0.3 });
      const glassTeal = new THREE.MeshBasicMaterial({ color: '#69f0ff', fog: false });
      const spireRed = new THREE.MeshBasicMaterial({ color: '#ff3b3b', fog: false });

      for (let li = 0; li < 3; li++) {
        const a = (li / 3) * Math.PI * 2;
        const legCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(Math.cos(a) * 16, 0, Math.sin(a) * 16),
          new THREE.Vector3(Math.cos(a) * 4.5, 42, Math.sin(a) * 4.5),
          new THREE.Vector3(Math.cos(a) * 10, 62, Math.sin(a) * 10),
        ]);
        const leg = new THREE.Mesh(new THREE.TubeGeometry(legCurve, 10, 1.6, 6, false), whiteMat);
        needle.add(leg);
      }
      const core = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 3.2, 64, 10), backdropMat('#22a39f'));
      core.position.y = 32;
      needle.add(core);

      const deckGroup = new THREE.Group();
      deckGroup.position.y = 63;
      deckGroup.rotation.z = 0.04;
      const lowerDisc = new THREE.Mesh(new THREE.CylinderGeometry(20, 9, 6, 20), whiteMat);
      const glassRing = new THREE.Mesh(new THREE.CylinderGeometry(18.5, 18.5, 4.5, 20), glassTeal);
      glassRing.position.y = 4.2;
      const haloRing = new THREE.Mesh(new THREE.TorusGeometry(21.5, 1.2, 8, 24), goldMat);
      haloRing.rotation.x = Math.PI / 2;
      haloRing.position.y = 4.2;
      const upperRoof = new THREE.Mesh(new THREE.ConeGeometry(20, 8.5, 20), whiteMat);
      upperRoof.position.y = 9.8;
      const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 1.3, 22, 8), whiteMat);
      spire.position.y = 22;
      const beacon = new THREE.Mesh(new THREE.SphereGeometry(2.0, 8, 8), spireRed);
      beacon.position.y = 34;
      deckGroup.add(lowerDisc, glassRing, haloRing, upperRoof, spire, beacon);
      needle.add(deckGroup);
      backdropGroup.add(needle);
      animatedProps.push({ type: 'spinY', mesh: haloRing, speed: 0.65 });
    }

    // Main Space Needle prominently visible East-Northeast from street corridors!
    createSpaceNeedle(245, -75, 1.0);

    const bColors = ['#2d7591', '#429e9d', '#73579c', '#de6c50', '#3d85c6', '#e6a837'];
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      const dist = 230 + (i % 3) * 30;
      const bw = 18 + (i % 4) * 4;
      const bh = 38 + ((i * 29) % 36);
      const bldg = new THREE.Group();
      bldg.position.set(Math.cos(a) * dist, 0, Math.sin(a) * dist);
      bldg.rotation.y = -a;
      bldg.rotation.z = (i % 2 === 0 ? 1 : -1) * 0.045;

      const box = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bw * 0.85), backdropMat(bColors[i % bColors.length]));
      box.position.y = bh / 2;
      const crown = new THREE.Mesh(new THREE.ConeGeometry(bw * 0.68, 12, 4), backdropMat('#ffe082'));
      crown.position.y = bh + 6;
      crown.rotation.y = Math.PI / 4;
      const glowWin = new THREE.Mesh(new THREE.BoxGeometry(bw * 0.72, bh * 0.65, bw * 0.88), new THREE.MeshBasicMaterial({ color: '#fff3a8', fog: false }));
      glowWin.position.y = bh * 0.52;
      bldg.add(box, crown, glowWin);
      backdropGroup.add(bldg);
    }

    const monoRadius = 205;
    const monoTrack = new THREE.Mesh(new THREE.TorusGeometry(monoRadius, 1.6, 8, 64), backdropMat('#dfe6ed'));
    monoTrack.rotation.x = Math.PI / 2;
    monoTrack.position.y = 26;
    backdropGroup.add(monoTrack);

    const train = new THREE.Group();
    for (let car = -1; car <= 1; car++) {
      const carMesh = new THREE.Mesh(new THREE.BoxGeometry(5.5, 4.8, 14), backdropMat(car === 0 ? '#ff6f2c' : '#26c6da'));
      carMesh.position.z = car * 15;
      const winBand = new THREE.Mesh(new THREE.BoxGeometry(5.7, 1.6, 12), new THREE.MeshBasicMaterial({ color: '#fff4a8', fog: false }));
      winBand.position.set(0, 0.6, car * 15);
      train.add(carMesh, winBand);
    }
    train.position.y = 29;
    backdropGroup.add(train);
    animatedProps.push({ type: 'monorail', mesh: train, radius: monoRadius, angle: 0.2, speed: 0.24 });
  } else if (biome === 'baker') {
    const darkRock = backdropMat('#4a5f6e');
    const snowMat = backdropMat('#ffffff');
    const glacierIce = backdropMat('#cbefff');

    // Steaming Mount Baker (Koma Kulshan) volcano massif framed East-Northeast in camera sky view
    const baker = new THREE.Group();
    baker.position.set(240, -4, -120);
    const cone = new THREE.Mesh(new THREE.CylinderGeometry(18, 128, 92, 10), darkRock);
    cone.position.y = 46;
    const snowCap = new THREE.Mesh(new THREE.CylinderGeometry(20, 74, 52, 10), snowMat);
    snowCap.position.y = 66;
    const craterRim = new THREE.Mesh(new THREE.TorusGeometry(20, 3.2, 8, 16), glacierIce);
    craterRim.rotation.x = Math.PI / 2;
    craterRim.position.y = 92;
    baker.add(cone, snowCap, craterRim);
    backdropGroup.add(baker);

    // 5 animated Sherman Crater steam puffs drifting upward from the volcano caldera
    for (let i = 0; i < 5; i++) {
      const pMat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.78, fog: false });
      const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(9.5 + (i % 2) * 3, 1), pMat);
      puff.position.set(240 + (i - 2) * 3, 92, -120 + (i % 2) * 4);
      backdropGroup.add(puff);
      animatedProps.push({
        type: 'steam',
        mesh: puff,
        baseX: 240 + (i - 2) * 3,
        baseY: 92,
        phase: i / 5,
        speed: 0.22,
      });
    }

    // Dramatic Twin-Pronged Mount Shuksan Spire & Hanging Curtis Glacier
    const shuksan = new THREE.Group();
    shuksan.position.set(165, -4, -245);
    const spire1 = new THREE.Mesh(new THREE.ConeGeometry(42, 92, 5), backdropMat('#5a6b78'));
    spire1.position.y = 46;
    spire1.rotation.z = 0.08;
    const spire2 = new THREE.Mesh(new THREE.ConeGeometry(28, 72, 5), darkRock);
    spire2.position.set(28, 36, 12);
    spire2.rotation.z = -0.1;
    const curtisShelf = new THREE.Mesh(new THREE.ConeGeometry(34, 28, 6), snowMat);
    curtisShelf.position.set(0, 62, 10);
    shuksan.add(spire1, spire2, curtisShelf);
    backdropGroup.add(shuksan);

    addMountainRing(16, 290, 46, 82, '#416375', '#eef8ff', true);
  } else if (biome === 'rainier') {
    const peakMat = backdropMat('#6a8296');
    const snowMat = backdropMat('#ffffff');
    const glowMat = backdropMat('#ffded1');

    // Towering Mount Rainier Massif framed cleanly above the northern & eastern snowy ridges!
    const massif = new THREE.Group();
    massif.position.set(95, -4, -310);
    const mainCone = new THREE.Mesh(new THREE.ConeGeometry(135, 96, 9), peakMat);
    mainCone.position.y = 48;
    const snowDome = new THREE.Mesh(new THREE.ConeGeometry(78, 56, 9), snowMat);
    snowDome.position.y = 70;
    const warmEdge = new THREE.Mesh(new THREE.ConeGeometry(62, 46, 9), glowMat);
    warmEdge.position.set(12, 74, 10);
    const sh1 = new THREE.Mesh(new THREE.ConeGeometry(74, 68, 7), snowMat);
    sh1.position.set(-85, 34, 24);
    const sh2 = new THREE.Mesh(new THREE.ConeGeometry(70, 64, 7), snowMat);
    sh2.position.set(88, 32, 20);
    massif.add(mainCone, snowDome, warmEdge, sh1, sh2);
    backdropGroup.add(massif);

    addMountainRing(16, 285, 48, 82, '#536d82', '#eef7ff', true);
  }

  // Shared snowfall generator for snowy high-Cascade biomes (Mount Baker & Mount Rainier!)
  if (level.snowfall) {
    const snowFlakes = [];
    const flakeGeo = new THREE.OctahedronGeometry(0.32, 0);
    const flakeMat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.85 });
    const snowGroup = new THREE.Group();
    worldGroup.add(snowGroup);
    for (let i = 0; i < 180; i++) {
      const fl = new THREE.Mesh(flakeGeo, flakeMat);
      fl.position.set(
        Math.random() * parsed.cols * TILE_SIZE,
        2 + Math.random() * 44,
        Math.random() * parsed.rows * TILE_SIZE
      );
      snowGroup.add(fl);
      snowFlakes.push({ mesh: fl, speed: 6 + Math.random() * 6, drift: Math.random() * 6 });
    }
    animatedProps.push({
      type: 'snow',
      flakes: snowFlakes,
      maxW: parsed.cols * TILE_SIZE,
      maxH: parsed.rows * TILE_SIZE,
    });
  }
}

// =====================================================================
// BUILD COMPLETE 3D DR. SEUSS PNW WORLD FOR A LEVEL
// =====================================================================
export function buildLevelWorld(scene, level, parsed) {
  const worldGroup = new THREE.Group();
  scene.add(worldGroup);

  const theme = level.theme;
  const worldW = parsed.cols * TILE_SIZE;
  const worldH = parsed.rows * TILE_SIZE;

  scene.background = new THREE.Color(theme.skyTop);
  scene.fog = new THREE.Fog(theme.fogColor, theme.fogNear + 8, theme.fogFar + 28);

  // AAA Procedural Gradient Storybook Sky Dome + Glowing Sun Halo
  const skyDome = createStorybookSkyDome(theme);
  skyDome.position.set(worldW / 2 - TILE_SIZE / 2, 0, worldH / 2 - TILE_SIZE / 2);
  worldGroup.add(skyDome);

  // Lush ground plane
  const groundTex = createGroundTexture(theme.groundColor, theme.trailBorderColor);
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(worldW + 280, worldH + 280),
    new THREE.MeshToonMaterial({ map: groundTex, gradientMap: getToonGradient() })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  ground.position.set(worldW / 2 - TILE_SIZE / 2, 0, worldH / 2 - TILE_SIZE / 2);
  worldGroup.add(ground);

  const barkTex = createStripedTexture(theme.trunkPrimary, theme.trunkStripe, 3);
  const barkMat = new THREE.MeshToonMaterial({ map: barkTex, gradientMap: getToonGradient() });
  const trailTex = createTrailTexture(theme.trailColor, theme.trailBorderColor, level.biomeKey);
  const trailMat = new THREE.MeshToonMaterial({ map: trailTex, gradientMap: getToonGradient() });

  const boundaryGeos = createBoundarySharedGeos();
  const tileGeo = new THREE.PlaneGeometry(TILE_SIZE + 0.25, TILE_SIZE + 0.25);

  // Alpine Lake / Salish Cove & Slope Materials
  const lakeMat = new THREE.MeshToonMaterial({
    color: level.biomeKey === 'sanjuan' ? '#19aad4' : '#20c4d4',
    emissive: '#0c5c6e',
    emissiveIntensity: 0.34,
    transparent: true,
    opacity: 0.88,
    gradientMap: getToonGradient(),
  });
  const slopeIceMat = toonMat('#bce9ff', { emissive: '#1e6e9c', emissiveIntensity: 0.22 });
  const slopeArrowMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });

  const hidingTreeSpots = [];
  const collectibles = [];
  const obstacleItems = [];
  const babyEntities = [];
  const nestEntities = {};
  const carEntities = [];
  const pedestrians = [];
  const animatedProps = [];

  buildLevelBackdrop(worldGroup, level, parsed, animatedProps);
  buildBiomeAmbientParticles(worldGroup, level, parsed, animatedProps);

  const tileCenter = (r, c) => new THREE.Vector3(c * TILE_SIZE, 0, r * TILE_SIZE);
  const slopeDirLookup = {};
  for (const s of parsed.slopes) {
    slopeDirLookup[`${s.r},${s.c}`] = s;
  }

  // =====================================================================
  // FOOD CLEARANCE RULES: Never place food near obstacles or turns/corners
  // =====================================================================
  const OBS_CHARS = new Set(['L', 'V', 'B', 'M']);
  const isWalkTile = (rr, cc) =>
    rr >= 0 &&
    rr < parsed.rows &&
    cc >= 0 &&
    cc < parsed.cols &&
    parsed.grid[rr][cc] !== '#' &&
    parsed.grid[rr][cc] !== '~';

  const isStraightCorridorTile = (rr, cc) => {
    if (!isWalkTile(rr, cc)) return false;
    const n = isWalkTile(rr - 1, cc);
    const s = isWalkTile(rr + 1, cc);
    const w = isWalkTile(rr, cc - 1);
    const e = isWalkTile(rr, cc + 1);
    return (n && s && !w && !e) || (w && e && !n && !s);
  };

  const isNearObstacleTile = (rr, cc) => {
    for (const [dr, dc] of [
      [0, 0],
      [-1, 0],
      [1, 0],
      [0, -1],
      [0, 1],
    ]) {
      const nr = rr + dr;
      const nc = cc + dc;
      if (nr >= 0 && nr < parsed.rows && nc >= 0 && nc < parsed.cols && OBS_CHARS.has(parsed.grid[nr][nc])) {
        return true;
      }
    }
    return false;
  };

  // Returns { safe, shiftAlong } where shiftAlong pushes food away from an adjacent turn if one end of a straightaway borders a corner.
  const evaluateFoodTile = (rr, cc) => {
    if (!isStraightCorridorTile(rr, cc) || isNearObstacleTile(rr, cc)) {
      return { safe: false, shiftAlong: 0, nearOneTurn: false };
    }
    const isHoriz = isWalkTile(rr, cc - 1) && isWalkTile(rr, cc + 1);
    const prevStraight = isHoriz ? isStraightCorridorTile(rr, cc - 1) : isStraightCorridorTile(rr - 1, cc);
    const nextStraight = isHoriz ? isStraightCorridorTile(rr, cc + 1) : isStraightCorridorTile(rr + 1, cc);
    // Skip 1-tile straightaways squeezed directly between two turns
    if (!prevStraight && !nextStraight) {
      return { safe: false, shiftAlong: 0, nearOneTurn: true };
    }
    const shiftAlong = !prevStraight ? 3.2 : !nextStraight ? -3.2 : 0;
    return { safe: true, shiftAlong, nearOneTurn: !prevStraight || !nextStraight };
  };

  // Relocate any Blueberry ('U') or Apple ('A') placed near a turn/obstacle onto the nearest clean straightaway '.' tile
  const foodTypeOverride = new Map();
  const safeDotPool = [];
  for (let rr = 0; rr < parsed.rows; rr++) {
    for (let cc = 0; cc < parsed.cols; cc++) {
      if (parsed.grid[rr][cc] === '.' && evaluateFoodTile(rr, cc).safe) {
        safeDotPool.push({ r: rr, c: cc });
      }
    }
  }
  const claimedSpecial = new Set();
  for (let rr = 0; rr < parsed.rows; rr++) {
    for (let cc = 0; cc < parsed.cols; cc++) {
      const tileCh = parsed.grid[rr][cc];
      if (tileCh !== 'U' && tileCh !== 'A') continue;
      const info = evaluateFoodTile(rr, cc);
      if (info.safe) {
        foodTypeOverride.set(`${rr},${cc}`, tileCh);
        claimedSpecial.add(`${rr},${cc}`);
      } else {
        // Pick nearest clean straightaway '.' tile (preferring tiles not adjacent to any turn)
        let best = null;
        let bestScore = Infinity;
        for (const cand of safeDotPool) {
          const key = `${cand.r},${cand.c}`;
          if (claimedSpecial.has(key)) continue;
          const candInfo = evaluateFoodTile(cand.r, cand.c);
          const dist = Math.hypot(cand.r - rr, cand.c - cc) + (candInfo.nearOneTurn ? 4 : 0);
          if (dist < bestScore) {
            bestScore = dist;
            best = cand;
          }
        }
        if (best) {
          const bKey = `${best.r},${best.c}`;
          foodTypeOverride.set(bKey, tileCh);
          claimedSpecial.add(bKey);
        }
      }
    }
  }

  for (let r = 0; r < parsed.rows; r++) {
    for (let c = 0; c < parsed.cols; c++) {
      const ch = parsed.grid[r][c];
      const pos = tileCenter(r, c);
      const seed = r * 31 + c * 17 + level.id * 7;

      // TRANSPARENT-LOS ALPINE LAKE / SALISH SEA COVE ('~')
      if (ch === '~') {
        const bed = new THREE.Mesh(tileGeo, toonMat('#12576b'));
        bed.rotation.x = -Math.PI / 2;
        bed.position.set(pos.x, 0.04, pos.z);
        worldGroup.add(bed);

        const water = new THREE.Mesh(tileGeo, lakeMat);
        water.rotation.x = -Math.PI / 2;
        water.position.set(pos.x, 0.34, pos.z);
        worldGroup.add(water);

        // Organic shoreline rocks softening water-to-trail edge
        dressWaterShorelineTile(worldGroup, r, c, pos, seed, parsed, level, boundaryGeos, toonMat);

        // Whimsical lily pad / kelp tuft & shimmering water ripple
        const padMat = toonMat(level.biomeKey === 'sanjuan' ? '#5e8c32' : '#3ed96d');
        const lily = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 0.14, 12), padMat);
        lily.position.set(pos.x + Math.sin(seed) * 5.2, 0.44, pos.z + Math.cos(seed) * 5.2);
        worldGroup.add(lily);

        const ripple = new THREE.Mesh(
          new THREE.RingGeometry(1.8, 2.3, 18),
          new THREE.MeshBasicMaterial({ color: '#c4f8ff', transparent: true, opacity: 0.55, side: THREE.DoubleSide })
        );
        ripple.rotation.x = -Math.PI / 2;
        ripple.position.set(pos.x - 2.4, 0.42, pos.z + 2.0);
        worldGroup.add(ripple);
        animatedProps.push({ type: 'ripple', mesh: ripple, phase: seed });
        continue;
      }

      // NATURAL ORGANIC BIOME BOUNDARY ('#') — ZERO RIGID BOX WALLS!
      if (ch === '#') {
        buildNaturalBoundaryTile({
          worldGroup,
          r,
          c,
          pos,
          seed,
          parsed,
          level,
          theme,
          barkMat,
          geos: boundaryGeos,
          toonMat,
          createSeussEvergreen,
          createSwordFern,
          createMushroom,
          animatedProps,
        });
        continue;
      }

      // WALKABLE CORRIDOR / SLOPE TILE!
      const slopeInfo = slopeDirLookup[`${r},${c}`];
      const road = new THREE.Mesh(tileGeo, slopeInfo ? slopeIceMat : trailMat);
      road.rotation.x = -Math.PI / 2;
      road.position.set(pos.x, 0.06, pos.z);
      road.receiveShadow = true;
      worldGroup.add(road);

      if (slopeInfo) {
        // Render big crisp DOWNHILL CHEVRON ARROWS right on the icy chute!
        const downhillDir = (slopeInfo.uphillDir + 2) % 4;
        const yawMap = [Math.PI, Math.PI / 2, 0, -Math.PI / 2];
        const chevGroup = new THREE.Group();
        chevGroup.position.set(pos.x, 0.14, pos.z);
        chevGroup.rotation.y = yawMap[downhillDir];
        for (let ci = -1; ci <= 1; ci += 2) {
          const arrow = new THREE.Mesh(new THREE.ConeGeometry(1.7, 3.2, 3), slopeArrowMat);
          arrow.rotation.x = Math.PI / 2;
          arrow.scale.set(1.2, 1, 0.18);
          arrow.position.z = ci * 4.2;
          chevGroup.add(arrow);
        }
        worldGroup.add(chevGroup);
      }

      const openN = r > 0 && parsed.grid[r - 1][c] !== '#' && parsed.grid[r - 1][c] !== '~';
      const openS = r < parsed.rows - 1 && parsed.grid[r + 1][c] !== '#' && parsed.grid[r + 1][c] !== '~';
      const openW = c > 0 && parsed.grid[r][c - 1] !== '#' && parsed.grid[r][c - 1] !== '~';
      const openE = c < parsed.cols - 1 && parsed.grid[r][c + 1] !== '#' && parsed.grid[r][c + 1] !== '~';
      const openCount = (openN ? 1 : 0) + (openS ? 1 : 0) + (openW ? 1 : 0) + (openE ? 1 : 0);

      if (openCount >= 3) {
        const pad = new THREE.Mesh(
          new THREE.RingGeometry(3.4, 4.3, 20),
          new THREE.MeshBasicMaterial({ color: '#fff3c4', transparent: true, opacity: 0.32, side: THREE.DoubleSide })
        );
        pad.rotation.x = -Math.PI / 2;
        pad.position.set(pos.x, 0.09, pos.z);
        worldGroup.add(pad);
      }

      // Lush Seussian Sword Ferns tucked along trail borders
      if (seed % 2 === 0 && !slopeInfo) {
        const fOffset = openE || openW ? [0, -8.8] : [-8.8, 0];
        const fern = createSwordFern(0.95);
        fern.position.set(pos.x + fOffset[0], 0.05, pos.z + fOffset[1]);
        worldGroup.add(fern);
      }

      // HIDING TREE ('T')
      if (ch === 'T') {
        let offsetX = 7.6;
        let offsetZ = 7.6;
        if (!openN) {
          offsetX = 0;
          offsetZ = -7.8;
        } else if (!openS) {
          offsetX = 0;
          offsetZ = 7.8;
        } else if (!openW) {
          offsetX = -7.8;
          offsetZ = 0;
        } else if (!openE) {
          offsetX = 7.8;
          offsetZ = 0;
        }

        const hideTree = createSeussEvergreen(barkMat, theme.canopyColors, seed, {
          isHidingTree: true,
          biomeKey: level.biomeKey,
        });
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

      // OBSTACLES ('L', 'V', 'B', 'M') — Seamless Biome Map-Edge Extensions
      if (['L', 'V', 'B', 'M'].includes(ch)) {
        const isHorizontal = (openE || openW) && !(openN && openS);
        const sideSign = seed % 2 === 0 ? 1 : -1;
        const localSideSign = isHorizontal ? -sideSign : sideSign;
        const obsMesh = createObstacleMesh(ch, barkMat, isHorizontal, level.biomeKey, theme, seed, localSideSign);
        let latOffset = 0;
        if (ch === 'B' || ch === 'M') {
          latOffset = sideSign * 4.2;
          if (isHorizontal) obsMesh.position.set(pos.x, 0, pos.z + latOffset);
          else obsMesh.position.set(pos.x + latOffset, 0, pos.z);
        } else {
          obsMesh.position.set(pos.x, 0, pos.z);
        }
        worldGroup.add(obsMesh);
        obstacleItems.push({
          r,
          c,
          type: ch,
          isHorizontal,
          x: obsMesh.position.x,
          z: obsMesh.position.z,
          hitCooldown: 0,
        });
      }

      // PNW FORAGEABLE COLLECTIBLES: Placed strictly on clean straightaways, away from obstacles & turns!
      const tileKey = `${r},${c}`;
      const assignedSpecial = foodTypeOverride.get(tileKey);
      const foodEval = evaluateFoodTile(r, c);

      if (assignedSpecial === 'U') {
        const bush = createForageMesh('blueberry', barkMat);
        const isHorizontal = (openE || openW) && !(openN && openS);
        const sideShift = ((seed % 2) === 0 ? 1 : -1) * 4.4;
        const bx = isHorizontal ? pos.x + foodEval.shiftAlong : pos.x + sideShift;
        const bz = isHorizontal ? pos.z + sideShift : pos.z + foodEval.shiftAlong;
        bush.position.set(bx, 0, bz);
        worldGroup.add(bush);
        collectibles.push({
          id: `blueberry_${r}_${c}`,
          foodType: 'blueberry',
          isHoney: true,
          x: bx,
          z: bz,
          r,
          c,
          collected: false,
          mesh: bush,
          baseY: 0,
          phase: seed * 0.5,
        });
      } else if (assignedSpecial === 'A') {
        const appleTree = createForageMesh('apple', barkMat);
        const isHorizontal = (openE || openW) && !(openN && openS);
        const sideShift = ((seed % 2) === 0 ? 1 : -1) * 4.8;
        const ax = isHorizontal ? pos.x + foodEval.shiftAlong : pos.x + sideShift;
        const az = isHorizontal ? pos.z + sideShift : pos.z + foodEval.shiftAlong;
        appleTree.position.set(ax, 0, az);
        worldGroup.add(appleTree);
        collectibles.push({
          id: `apple_${r}_${c}`,
          foodType: 'apple',
          isHoney: true,
          x: ax,
          z: az,
          r,
          c,
          collected: false,
          mesh: appleTree,
          baseY: 0,
          phase: seed * 0.4,
        });
      } else if (['.', '^', 'v', '>', '<'].includes(ch) && foodEval.safe) {
        const isSlope = ch !== '.';
        const count = isSlope || foodEval.nearOneTurn ? 1 : level.berryDensity || 2;
        const isHorizontal = (openE || openW) && !(openN && openS);
        const lateralShift = ((r * 5 + c * 3) % 5 - 2) * (MAX_LATERAL * 0.36);
        for (let b = 0; b < count; b++) {
          const offsetAlong = count === 1 ? foodEval.shiftAlong : b === 0 ? -3.4 : 3.4;
          const rx = isHorizontal ? pos.x + offsetAlong : pos.x + lateralShift;
          const rz = isHorizontal ? pos.z + lateralShift : pos.z + offsetAlong;
          const rasp = createForageMesh('raspberry', barkMat);
          rasp.position.set(rx, 1.35, rz);
          worldGroup.add(rasp);
          collectibles.push({
            id: `rasp_${r}_${c}_${b}`,
            foodType: 'raspberry',
            isHoney: false,
            x: rx,
            z: rz,
            r,
            c,
            collected: false,
            mesh: rasp,
            baseY: 1.35,
            phase: (seed + b) * 0.7,
          });
        }
      }

      // ESCAPE JEEP ('C')
      if (ch === 'C') {
        const jeep = createEscapeJeep();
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

  // SEATTLE SIDEWALK CROWDS!
  if ((level.crowdCount || 0) > 0) {
    const walkCells = [];
    for (let r = 0; r < parsed.rows; r++) {
      for (let c = 0; c < parsed.cols; c++) {
        const ch = parsed.grid[r][c];
        if (ch !== '#' && ch !== '~' && ch !== 'S') walkCells.push({ r, c });
      }
    }
    const targetCount = Math.min(level.crowdCount, walkCells.length);
    for (let i = 0; i < targetCount; i++) {
      const cell = walkCells[(i * 7 + 3) % walkCells.length];
      const pedMesh = createPedestrianModel(i);
      const lat = ((i % 3) - 1) * 4.4;
      pedMesh.position.set(cell.c * TILE_SIZE + lat, 0, cell.r * TILE_SIZE);
      worldGroup.add(pedMesh);
      pedestrians.push({
        id: i,
        curR: cell.r,
        curC: cell.c,
        nextR: cell.r,
        nextC: cell.c,
        dir: i % 4,
        prog: 1,
        lateral: lat,
        speed: 5.5 + (i % 4) * 1.1,
        x: cell.c * TILE_SIZE + lat,
        z: cell.r * TILE_SIZE,
        yaw: 0,
        cycle: i * 1.3,
        cooldown: 0,
        mesh: pedMesh,
      });
    }
  }

  // 14 ENDANGERED WA BABY ANIMALS & PARENT SANCTUARY NESTS
  for (const bInfo of parsed.babies) {
    const pos = tileCenter(bInfo.r, bInfo.c);
    const mesh = createAnimalModel(bInfo.species, false);
    mesh.position.set(pos.x, 0.15, pos.z);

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
      state: 'waiting',
      mesh,
      beacon: babyBeacon,
    });
  }

  for (const spId of Object.keys(parsed.nests)) {
    const nInfo = parsed.nests[spId];
    const pos = tileCenter(nInfo.r, nInfo.c);
    const nestGroup = new THREE.Group();
    nestGroup.position.set(pos.x, 0, pos.z);

    const nestRing = new THREE.Mesh(new THREE.TorusGeometry(2.5, 0.42, 8, 20), toonMat('#a67844'));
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
    pedestrians,
    animatedProps,
  };
}
