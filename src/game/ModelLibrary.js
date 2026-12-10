import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';

// =====================================================================
// DYNAMIC MESHY 3D MODEL LIBRARY (Hot-loads generated GLBs seamlessly!)
// Reads `./assets/models/installed_models.json` (zero 404s!) and caches
// any Meshy `.glb` files exported into `public/assets/models/`.
// =====================================================================
const loader = new GLTFLoader();
const loadedGLTFs = new Map();
let manifestMap = {};
let initPromise = null;

export function preloadMeshyLibrary() {
  if (initPromise) return initPromise;
  initPromise = (async () => {
    try {
      const res = await fetch('./assets/models/installed_models.json', { cache: 'no-cache' });
      if (!res.ok) return;
      manifestMap = (await res.json()) || {};
      const entries = Object.entries(manifestMap);
      await Promise.all(
        entries.map(
          ([id, meta]) =>
            new Promise((resolve) => {
              loader.load(
                meta.url,
                (gltf) => {
                  loadedGLTFs.set(id, { gltf, meta });
                  resolve();
                },
                undefined,
                () => resolve()
              );
            })
        )
      );
    } catch {
      // Fall back silently to AAA procedural models
    }
  })();
  return initPromise;
}

export function hasMeshyModel(id) {
  return loadedGLTFs.has(id);
}

/**
 * Clones a loaded Meshy GLB, normalizes its height to `targetHeight`,
 * grounds its lowest vertex cleanly at y = 0, and enables shadows.
 */
export function instantiateMeshyModel(id, targetHeightOverride = null) {
  const entry = loadedGLTFs.get(id);
  if (!entry) return null;

  const { gltf, meta } = entry;
  const clone = SkeletonUtils.clone(gltf.scene);

  clone.traverse((obj) => {
    if (obj.isMesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
    }
  });

  const box = new THREE.Box3().setFromObject(clone);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);

  const desiredH = targetHeightOverride || meta.targetHeight || 3.0;
  const scale = size.y > 0.001 ? desiredH / size.y : 1.0;

  const wrapper = new THREE.Group();
  clone.scale.setScalar(scale);
  clone.position.set(-center.x * scale, -box.min.y * scale, -center.z * scale);
  wrapper.add(clone);

  let mixer = null;
  if (gltf.animations && gltf.animations.length > 0) {
    mixer = new THREE.AnimationMixer(clone);
    const clip =
      gltf.animations.find((c) => /run|walk/i.test(c.name)) || gltf.animations[0];
    if (clip) mixer.clipAction(clip).play();
  }

  return { group: wrapper, mixer, animations: gltf.animations || [] };
}
