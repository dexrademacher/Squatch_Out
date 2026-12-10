import * as THREE from 'three';
import { TILE_SIZE } from '../data/levels.js';
import { hasMeshyModel, instantiateMeshyModel } from './ModelLibrary.js';

// =====================================================================
// AAA PROCEDURAL STORYBOOK SKY DOME (Smooth Zenith -> Horizon Glow + Sun)
// =====================================================================
export function createStorybookSkyDome(theme) {
  const skyGeo = new THREE.SphereGeometry(860, 28, 18);
  const topCol = new THREE.Color(theme.skyTop || '#4fb8f0');
  const botCol = new THREE.Color(theme.skyBottom || '#e3f5dc');
  const sunCol = new THREE.Color(theme.sunColor || '#fff6d6');
  const sunDir = new THREE.Vector3(0.48, 0.34, -0.81).normalize();

  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      uTopColor: { value: topCol },
      uBottomColor: { value: botCol },
      uSunColor: { value: sunCol },
      uSunDir: { value: sunDir },
    },
    vertexShader: `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uTopColor;
      uniform vec3 uBottomColor;
      uniform vec3 uSunColor;
      uniform vec3 uSunDir;
      varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        float h = clamp(d.y * 1.35 + 0.08, 0.0, 1.0);
        float curve = pow(h, 0.62);
        vec3 col = mix(uBottomColor, uTopColor, curve);
        // Warm atmospheric horizon band
        float hBand = exp(-abs(d.y - 0.04) * 10.0) * 0.24;
        col = mix(col, uBottomColor * 1.08 + uSunColor * 0.12, hBand);
        // Stylized storybook sun disc & soft halo
        float sunDot = max(dot(d, normalize(uSunDir)), 0.0);
        float halo = pow(sunDot, 14.0) * 0.38;
        float disc = smoothstep(0.9965, 0.9985, sunDot) * 0.85;
        col += uSunColor * (halo + disc);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });

  const dome = new THREE.Mesh(skyGeo, skyMat);
  dome.renderOrder = -10;
  return dome;
}

// =====================================================================
// SHARED SCULPTED ORGANIC GEOMETRIES (Zero Flat Boxes!)
// =====================================================================
function sculptGeometry(baseGeo, amp = 0.22, freq = 1.6, flattenBase = true, seed = 1) {
  const geo = baseGeo.clone();
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);
    const n =
      Math.sin(x * freq + seed * 1.7) *
        Math.cos(y * freq * 1.15 - seed) *
        Math.sin(z * freq * 0.9 + seed * 2.3) +
      0.45 * Math.cos((x + z) * freq * 1.8 + seed);
    const scale = 1 + n * amp;
    x *= scale;
    z *= scale;
    if (flattenBase && y < 0) {
      y *= 0.28;
    } else {
      y *= 1 + n * amp * 0.72;
    }
    pos.setXYZ(i, x, y, z);
  }
  geo.computeVertexNormals();
  return geo;
}

export function createBoundarySharedGeos() {
  return {
    moundA: sculptGeometry(new THREE.IcosahedronGeometry(6.8, 2), 0.22, 0.35, true, 1.3),
    moundB: sculptGeometry(new THREE.IcosahedronGeometry(5.6, 2), 0.24, 0.42, true, 3.7),
    bushLobe: sculptGeometry(new THREE.IcosahedronGeometry(3.8, 1), 0.24, 0.7, true, 2.1),
    rockRound: sculptGeometry(new THREE.IcosahedronGeometry(3.4, 2), 0.26, 0.65, true, 5.1),
    rockCrag: sculptGeometry(new THREE.DodecahedronGeometry(4.2, 1), 0.32, 0.55, true, 7.4),
    sandstoneSlab: sculptGeometry(new THREE.CylinderGeometry(5.2, 6.8, 4.4, 9, 3), 0.18, 0.55, false, 4.2),
    snowDrift: sculptGeometry(new THREE.IcosahedronGeometry(6.4, 2), 0.18, 0.3, true, 6.2),
    iceSerac: sculptGeometry(new THREE.ConeGeometry(3.4, 9.2, 6, 2), 0.22, 0.6, false, 9.1),
    driftwood: new THREE.CylinderGeometry(0.42, 0.66, 8.8, 8),
    pebble: new THREE.DodecahedronGeometry(0.75, 0),
    surfPlane: new THREE.PlaneGeometry(TILE_SIZE * 0.96, 5.4),
    sunbeam: new THREE.CylinderGeometry(1.1, 3.6, 20, 10, 1, true),
    flowerStem: new THREE.CylinderGeometry(0.08, 0.1, 1.6, 5),
    flowerHead: new THREE.ConeGeometry(0.36, 0.95, 6),
  };
}

// =====================================================================
// DETERMINISTIC MINI PRNG
// =====================================================================
function hash01(seed) {
  const s = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

// Helper: small PNW wildflower clump (Lupine / Fireweed / Avalanche Lily / Indian Paintbrush)
function createWildflowerClump(colorHex, stemMat, geos, toonMat, scale = 1) {
  const g = new THREE.Group();
  const headMat = toonMat(colorHex);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4;
    const stem = new THREE.Mesh(geos.flowerStem, stemMat);
    stem.position.set(Math.cos(a) * 0.45, 0.72, Math.sin(a) * 0.45);
    stem.rotation.z = (i % 2 === 0 ? 1 : -1) * 0.14;
    const head = new THREE.Mesh(geos.flowerHead, headMat);
    head.position.set(Math.cos(a) * 0.55, 1.55, Math.sin(a) * 0.55);
    head.rotation.z = stem.rotation.z;
    g.add(stem, head);
  }
  g.scale.setScalar(scale);
  return g;
}

// =====================================================================
// BIOME-APPROPRIATE NATURAL ORGANIC BOUNDARY TILE BUILDER
// Replaces rigid rectangular maze cubes with living forests, rocky
// beaches, sandstone bluffs, granite crags, glacier seracs, & cityscapes!
// =====================================================================
export function buildNaturalBoundaryTile(ctx) {
  const {
    worldGroup,
    r,
    c,
    pos,
    seed,
    parsed,
    level,
    theme,
    barkMat,
    geos,
    toonMat,
    createSeussEvergreen,
    createSwordFern,
    createMushroom,
    animatedProps,
  } = ctx;

  // Check cardinal & diagonal adjacency so we only render visible border tiles
  let nearTrail = false;
  let nearWater = false;
  const openDirs = [];
  const cardinals = [
    [-1, 0, 0, -1],
    [1, 0, 0, 1],
    [0, -1, -1, 0],
    [0, 1, 1, 0],
  ];
  for (const [dr, dc, nx, nz] of cardinals) {
    const nr = r + dr;
    const nc = c + dc;
    if (nr >= 0 && nr < parsed.rows && nc >= 0 && nc < parsed.cols) {
      const nch = parsed.grid[nr][nc];
      if (nch === '~') nearWater = true;
      else if (nch !== '#') {
        nearTrail = true;
        openDirs.push({ dr, dc, nx, nz });
      }
    }
  }
  // Check diagonals for corner filler density (prevents corner peek gaps!)
  let diagTrail = false;
  if (!nearTrail && !nearWater) {
    for (const [dr, dc] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < parsed.rows && nc >= 0 && nc < parsed.cols && parsed.grid[nr][nc] !== '#') {
        diagTrail = true;
        break;
      }
    }
  }

  // Deep interior unused '#' cells only need 1 tall backing canopy silhouette
  if (!nearTrail && !nearWater && !diagTrail) {
    if (level.biomeKey !== 'seattle' && (r + c) % 2 === 0) {
      const backTree = createSeussEvergreen(barkMat, theme.canopyColors, seed + 5, {
        isHidingTree: false,
        biomeKey: level.biomeKey,
      });
      backTree.scale.setScalar(1.25);
      backTree.position.set(pos.x + (hash01(seed) - 0.5) * 6, 0, pos.z + (hash01(seed + 1) - 0.5) * 6);
      worldGroup.add(backTree);
    }
    return;
  }

  const tileGroup = new THREE.Group();
  tileGroup.position.set(pos.x, 0, pos.z);
  worldGroup.add(tileGroup);

  const biome = level.biomeKey;
  const isNorthOrWestRim = r === 0 || c === 0;
  const isOuterRim = r === 0 || c === 0 || r === parsed.rows - 1 || c === parsed.cols - 1;
  const half = TILE_SIZE * 0.44;

  // -----------------------------------------------------------------
  // 1. SAN JUAN ISLANDS: Rocky Salish Sea Beach (One Side) + Dense Island Forest (Other Side)!
  // -----------------------------------------------------------------
  if (biome === 'sanjuan') {
    const isRockyBeach = isNorthOrWestRim || nearWater;
    if (isRockyBeach) {
      // Sloping coastal sand/cobble shelf + wet dark basalt tidepool boulders + silver driftwood + ocean surf!
      const sandMat = toonMat('#d9c293');
      const wetBasalt = toonMat('#3d4954');
      const dryBasalt = toonMat('#5e6b73');
      const driftMat = toonMat('#b8afa0');
      const kelpMat = toonMat('#5c852e');

      // Low organic cobble beach bank
      const beachBerm = new THREE.Mesh(geos.moundB, sandMat);
      beachBerm.scale.set(2.05, 0.28, 2.05);
      beachBerm.position.set(0, 0.15, 0);
      beachBerm.receiveShadow = true;
      tileGroup.add(beachBerm);

      // 4-5 overlapping dark coastal basalt boulders forming natural rocky shore boundary
      for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2 + hash01(seed + i) * 0.7;
        const dist = 3.2 + hash01(seed + i * 3) * 5.2;
        const rock = new THREE.Mesh(i % 2 === 0 ? geos.rockRound : geos.rockCrag, i % 2 === 0 ? wetBasalt : dryBasalt);
        const s = 0.62 + hash01(seed + i * 7) * 0.55;
        rock.scale.set(s * 1.25, s * (0.52 + (i % 3) * 0.16), s * 1.1);
        rock.position.set(Math.cos(ang) * dist, 0.35, Math.sin(ang) * dist);
        rock.rotation.y = ang * 1.7;
        rock.castShadow = true;
        rock.receiveShadow = true;
        tileGroup.add(rock);
      }

      // Weathered silver-gray tangled driftwood log across the shore rocks!
      const log = new THREE.Mesh(geos.driftwood, driftMat);
      log.rotation.z = Math.PI / 2 - 0.08;
      log.rotation.y = (hash01(seed + 11) - 0.5) * 1.4;
      log.position.set((hash01(seed + 12) - 0.5) * 4, 1.05, (hash01(seed + 13) - 0.5) * 4);
      log.castShadow = true;
      tileGroup.add(log);

      // Golden beach grass & kelp ribbons along rocks
      for (let g = 0; g < 3; g++) {
        const tuft = createSwordFern(0.85);
        tuft.position.set((g - 1) * 5.2, 0.35, (hash01(seed + g * 9) - 0.5) * 6.5);
        tileGroup.add(tuft);
      }

      // Shimmering turquoise coastal surf & white seafoam gently lapping along outer rim!
      if (isNorthOrWestRim) {
        const surfX = c === 0 ? -half * 0.8 : 0;
        const surfZ = r === 0 ? -half * 0.8 : 0;
        const waterSheet = new THREE.Mesh(
          new THREE.PlaneGeometry(TILE_SIZE * 1.4, TILE_SIZE * 1.4),
          new THREE.MeshBasicMaterial({ color: '#1caad9', transparent: true, opacity: 0.78 })
        );
        waterSheet.rotation.x = -Math.PI / 2;
        waterSheet.position.set(surfX * 1.6, 0.18, surfZ * 1.6);
        tileGroup.add(waterSheet);

        const foam = new THREE.Mesh(
          geos.surfPlane,
          new THREE.MeshBasicMaterial({ color: '#ecfbff', transparent: true, opacity: 0.65 })
        );
        foam.rotation.x = -Math.PI / 2;
        if (c === 0 && r !== 0) foam.rotation.z = Math.PI / 2;
        foam.position.set(surfX * 0.55, 0.25, surfZ * 0.55);
        tileGroup.add(foam);
        animatedProps.push({
          type: 'surf',
          mesh: foam,
          baseX: foam.position.x,
          baseZ: foam.position.z,
          axis: c === 0 && r !== 0 ? 'x' : 'z',
          phase: seed * 0.7,
        });
      }

      // Occasional low sea-stack rock or leaning shore Madrone on corners (keeps ocean vista wide open!)
      if (seed % 3 === 0) {
        const kelp = new THREE.Mesh(geos.rockRound, kelpMat);
        kelp.scale.set(0.55, 0.12, 0.85);
        kelp.position.set(-4.2, 0.4, 3.8);
        tileGroup.add(kelp);
      }
      if (seed % 4 === 0 && !nearWater) {
        const shoreTree = createSeussEvergreen(barkMat, ['#e38039', '#219c78'], seed, { biomeKey: 'sanjuan' });
        shoreTree.scale.setScalar(0.88);
        shoreTree.position.set(c === 0 ? -4.5 : 3.5, 0.4, r === 0 ? -4.5 : 3.5);
        shoreTree.rotation.z = 0.16;
        tileGroup.add(shoreTree);
      }
      return;
    }

    // Opposite inland side of San Juan Islands -> Dense Impenetrable Madrone & Coastal Fir Forest!
    buildDenseForestBlock({
      tileGroup,
      seed,
      biome: 'sanjuan',
      theme,
      barkMat,
      geos,
      toonMat,
      createSeussEvergreen,
      createSwordFern,
      createMushroom,
      moundHex: '#256e4e',
      bushColors: ['#1b6b50', '#278a65', '#34a36e'],
      rockHex: '#5c6a6b',
      madroneRatio: 0.45,
      wildflowerHex: '#ffaa47',
    });
    return;
  }

  // -----------------------------------------------------------------
  // 2. CHUCKANUT MOUNTAINS: Coastal Sandstone Bluffs (West/North) + Dense Evergreen Forest (Mountain Side)!
  // -----------------------------------------------------------------
  if (biome === 'chuckanut') {
    const isSandstoneCoast = isNorthOrWestRim;
    if (isSandstoneCoast) {
      const sandLight = toonMat('#d48e4c');
      const sandDark = toonMat('#9e5932');
      const mossCap = toonMat('#4ab052');

      // Sculpted stratified Chuckanut sandstone cliff boulders (leaves Bellingham Bay vistas visible above!)
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + hash01(seed + i) * 0.6;
        const slab = new THREE.Mesh(geos.sandstoneSlab, i % 2 === 0 ? sandLight : sandDark);
        const hS = 0.72 + hash01(seed + i * 5) * 0.75;
        slab.scale.set(0.95 + (i % 2) * 0.3, hS, 0.92);
        slab.position.set(Math.cos(a) * 4.4, hS * 1.8, Math.sin(a) * 4.4);
        slab.rotation.y = a;
        slab.rotation.z = (i % 2 === 0 ? 1 : -1) * 0.08;
        slab.castShadow = true;
        slab.receiveShadow = true;
        tileGroup.add(slab);

        const cap = new THREE.Mesh(geos.bushLobe, mossCap);
        cap.scale.set(1.15, 0.32, 1.05);
        cap.position.set(Math.cos(a) * 4.4, hS * 3.8, Math.sin(a) * 4.4);
        tileGroup.add(cap);
      }

      // Leaning Pacific Madrone or coastal fir peeking off the sandstone bluff
      const cliffTree = createSeussEvergreen(barkMat, ['#d97634', '#218c6e', '#2eb8a6'], seed, {
        biomeKey: 'chuckanut',
      });
      cliffTree.scale.setScalar(0.96);
      cliffTree.position.set((hash01(seed + 9) - 0.5) * 5, 2.2, (hash01(seed + 10) - 0.5) * 5);
      cliffTree.rotation.z = (seed % 2 === 0 ? 1 : -1) * 0.14;
      tileGroup.add(cliffTree);

      const fern = createSwordFern(1.45);
      fern.position.set(0, 1.0, r === 0 ? 7.2 : 0);
      tileGroup.add(fern);
      return;
    }

    buildDenseForestBlock({
      tileGroup,
      seed,
      biome: 'chuckanut',
      theme,
      barkMat,
      geos,
      toonMat,
      createSeussEvergreen,
      createSwordFern,
      createMushroom,
      moundHex: '#2f6b32',
      bushColors: ['#1e6e43', '#2d8a4b', '#3ca358'],
      rockHex: '#b87642',
      madroneRatio: 0.35,
      wildflowerHex: '#ff7b47',
    });
    return;
  }

  // -----------------------------------------------------------------
  // 3. OLYMPIC RAINFOREST: Impenetrable Moss Cathedral, Giant Sitka Roots, Hanging Lichen & Sunbeams!
  // -----------------------------------------------------------------
  if (biome === 'olympic') {
    buildDenseForestBlock({
      tileGroup,
      seed,
      biome: 'olympic',
      theme,
      barkMat,
      geos,
      toonMat,
      createSeussEvergreen,
      createSwordFern,
      createMushroom,
      moundHex: '#1f592f',
      bushColors: ['#155e36', '#218049', '#3ba859'],
      rockHex: '#4f6b56',
      extraMoss: true,
      wildflowerHex: '#ffe347', // Western Skunk Cabbage glow!
    });

    // Colossal mossy fallen nurse log tucked naturally along trail side
    if (seed % 2 === 0) {
      const nLog = new THREE.Mesh(geos.driftwood, barkMat);
      nLog.scale.set(1.35, 1.05, 1.35);
      nLog.rotation.z = Math.PI / 2;
      nLog.rotation.y = (hash01(seed + 4) - 0.5) * 1.2;
      nLog.position.set(0, 1.3, 6.2 * (openDirs[0]?.nz || 1) * 0.6);
      nLog.castShadow = true;
      tileGroup.add(nLog);
    }

    // Subtle volumetric forest sunbeam slicing down through the Hoh canopy!
    if (nearTrail && seed % 5 === 0) {
      const beam = new THREE.Mesh(
        geos.sunbeam,
        new THREE.MeshBasicMaterial({
          color: '#dfffc4',
          transparent: true,
          opacity: 0.11,
          depthWrite: false,
          side: THREE.DoubleSide,
        })
      );
      beam.position.set(0, 10, 0);
      beam.rotation.z = 0.24;
      beam.rotation.x = 0.12;
      tileGroup.add(beam);
    }
    return;
  }

  // -----------------------------------------------------------------
  // 4. THE ENCHANTMENTS: Chiseled Cascade Granite Crags, Talus Boulders & Golden Subalpine Larches!
  // -----------------------------------------------------------------
  if (biome === 'enchantments') {
    const granLight = toonMat('#8e9ba6');
    const granDark = toonMat('#5e6b78');
    const snowDust = toonMat('#edf6ff');
    const lichenMat = toonMat('#a6cc45');

    // Organic sculpted granite base crag mound (blocks sightlines naturally without any flat cube!)
    const baseCrag = new THREE.Mesh(geos.moundA, granDark);
    baseCrag.scale.set(1.75, 0.92, 1.75);
    baseCrag.position.y = 1.6;
    baseCrag.castShadow = true;
    baseCrag.receiveShadow = true;
    tileGroup.add(baseCrag);

    // 4 jagged stacked Cascade granite boulders around the cell
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + hash01(seed + i) * 0.7;
      const bld = new THREE.Mesh(geos.rockCrag, i % 2 === 0 ? granLight : granDark);
      const s = 0.92 + hash01(seed + i * 3) * 0.65;
      bld.scale.set(s * 1.15, s * (nearWater ? 0.85 : 1.35), s);
      bld.position.set(Math.cos(a) * 5.0, s * 2.2, Math.sin(a) * 5.0);
      bld.rotation.set(hash01(seed + i) * 0.4, a, (i % 2 === 0 ? 1 : -1) * 0.2);
      bld.castShadow = true;
      bld.receiveShadow = true;
      tileGroup.add(bld);
    }

    // Dusted snow pocket or alpine lichen patch on rocks
    const cap = new THREE.Mesh(geos.bushLobe, seed % 2 === 0 ? snowDust : lichenMat);
    cap.scale.set(1.5, 0.35, 1.4);
    cap.position.set(0, nearWater ? 4.4 : 6.4, 0);
    tileGroup.add(cap);

    // 2-3 Radiant Autumn-Gold Subalpine Larches springing out of granite crevices!
    const treeCount = nearWater ? 1 : 2;
    for (let ti = 0; ti < treeCount; ti++) {
      const larch = createSeussEvergreen(barkMat, theme.canopyColors, seed + ti * 13, {
        isHidingTree: false,
        biomeKey: 'enchantments',
      });
      const ang = ti * 2.8 + hash01(seed + ti) * 1.4;
      larch.scale.setScalar(0.95 + ti * 0.18);
      larch.position.set(Math.cos(ang) * 4.4, 2.8, Math.sin(ang) * 4.4);
      larch.rotation.y = seed + ti;
      tileGroup.add(larch);
    }
    return;
  }

  // -----------------------------------------------------------------
  // 5. MOUNT BAKER WILDERNESS: Dark Volcanic Basalt Crags, Rolling Snowdrifts, Ice Shards & Snow Firs!
  // -----------------------------------------------------------------
  if (biome === 'baker') {
    const snowMat = toonMat('#e6f5ff');
    const basaltMat = toonMat('#384a54');
    const iceMat = toonMat('#7ee0ff', { emissive: '#1e6e94', emissiveIntensity: 0.25, transparent: true, opacity: 0.86 });

    // Sweeping organic snowdrift berm banked against trail
    const drift = new THREE.Mesh(geos.snowDrift, snowMat);
    drift.scale.set(1.9, 1.05, 1.9);
    drift.position.y = 1.6;
    drift.castShadow = true;
    drift.receiveShadow = true;
    tileGroup.add(drift);

    // Jagged dark volcanic basalt crags & glacial ice shards bursting through snow
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + hash01(seed + i) * 0.8;
      const isIce = i === 0;
      const mesh = new THREE.Mesh(isIce ? geos.iceSerac : geos.rockCrag, isIce ? iceMat : basaltMat);
      const s = 0.8 + hash01(seed + i * 5) * 0.55;
      if (isIce) {
        mesh.scale.set(s * 0.9, s * 1.05, s * 0.9);
        mesh.position.set(Math.cos(a) * 5.2, 4.0, Math.sin(a) * 5.2);
        mesh.rotation.z = 0.18;
      } else {
        mesh.scale.set(s * 1.1, s * 1.25, s);
        mesh.position.set(Math.cos(a) * 5.6, 2.2, Math.sin(a) * 5.6);
      }
      mesh.castShadow = true;
      tileGroup.add(mesh);
    }

    // 2 heavily snow-capped Subalpine Firs sealing corridors naturally
    for (let ti = 0; ti < 2; ti++) {
      const fir = createSeussEvergreen(barkMat, theme.canopyColors, seed + ti * 11, {
        isHidingTree: false,
        biomeKey: 'baker',
      });
      const ang = ti * 3.1 + hash01(seed + ti);
      fir.scale.setScalar(1.0 + ti * 0.16);
      fir.position.set(Math.cos(ang) * 4.2, 2.4, Math.sin(ang) * 4.2);
      tileGroup.add(fir);
    }

    // Curling ground volcanic steam wisp on select dark vents!
    if (nearTrail && seed % 7 === 0) {
      const ventMat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.55 });
      const wisp = new THREE.Mesh(new THREE.IcosahedronGeometry(1.4, 1), ventMat);
      wisp.position.set(pos.x, 4.8, pos.z);
      worldGroup.add(wisp);
      animatedProps.push({
        type: 'steam',
        mesh: wisp,
        baseX: pos.x,
        baseY: 4.8,
        phase: hash01(seed),
        speed: 0.45,
      });
    }
    return;
  }

  // -----------------------------------------------------------------
  // 6. MOUNT RAINIER: Layered Alpenglow Snow Cornices, Glacial Blue Ice Seracs & Alpine Wildflowers!
  // -----------------------------------------------------------------
  if (biome === 'rainier') {
    const snowMat = toonMat('#eef8ff');
    const alpenMat = toonMat('#ffe8e0');
    const seracMat = toonMat('#6edcff', { emissive: '#1e7ba6', emissiveIntensity: 0.28, transparent: true, opacity: 0.85 });
    const moraineMat = toonMat('#536878');

    // Deep curved alpenglow snow cornice base
    const snowBank = new THREE.Mesh(geos.snowDrift, seed % 3 === 0 ? alpenMat : snowMat);
    snowBank.scale.set(1.92, 1.15, 1.92);
    snowBank.position.y = 2.0;
    snowBank.castShadow = true;
    snowBank.receiveShadow = true;
    tileGroup.add(snowBank);

    // Tall faceted glacial blue ice seracs + volcanic moraine boulders
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + hash01(seed + i) * 0.9;
      const isIce = i < 2;
      const m = new THREE.Mesh(isIce ? geos.iceSerac : geos.rockCrag, isIce ? seracMat : moraineMat);
      const s = 0.88 + hash01(seed + i * 7) * 0.52;
      m.scale.set(s, s * (isIce ? 1.18 : 0.9), s);
      m.position.set(Math.cos(a) * 5.2, isIce ? 4.4 : 2.1, Math.sin(a) * 5.2);
      m.rotation.z = (i % 2 === 0 ? 1 : -1) * 0.18;
      m.castShadow = true;
      tileGroup.add(m);
    }

    // 2 Snow-heavy alpine evergreens
    for (let ti = 0; ti < 2; ti++) {
      const pine = createSeussEvergreen(barkMat, theme.canopyColors, seed + ti * 9, {
        isHidingTree: false,
        biomeKey: 'rainier',
      });
      const ang = ti * 3.14 + hash01(seed + ti);
      pine.scale.setScalar(0.95 + ti * 0.22);
      pine.position.set(Math.cos(ang) * 4.5, 2.2, Math.sin(ang) * 4.5);
      tileGroup.add(pine);
    }

    // Sheltered Avalanche Lilies & Broadleaf Lupines peeking near trail edge!
    if (nearTrail && seed % 2 === 0) {
      const stemMat = toonMat('#2f8f4e');
      const fl = createWildflowerClump(seed % 4 === 0 ? '#ffffff' : '#8d6eff', stemMat, geos, toonMat, 1.15);
      fl.position.set((openDirs[0]?.nx || 0) * 8.2, 0.2, (openDirs[0]?.nz || 1) * 8.2);
      tileGroup.add(fl);
    }
    return;
  }

  // -----------------------------------------------------------------
  // 7. SEATTLE: Rich Whimsical Dr. Seuss Emerald City Streetscape (Storefronts, Awnings & Lamps!)
  // -----------------------------------------------------------------
  if (biome === 'seattle') {
    // Check if Meshy custom storefront GLB is installed!
    if (hasMeshyModel('seattle_storefront_seuss')) {
      const custom = instantiateMeshyModel('seattle_storefront_seuss', 15.5);
      if (custom) {
        custom.group.rotation.y = (seed % 4) * (Math.PI / 2);
        tileGroup.add(custom.group);
        return;
      }
    }

    const palette = ['#2a6c7d', '#c95647', '#4e5d8c', '#2e7d67', '#c4863b', '#6d4b7d'];
    const awningColors = ['#e84855', '#22b8cf', '#ff9f1c', '#2ec4b6'];
    const trimMat = toonMat('#f2e6cf');
    const darkTrim = toonMat('#21303b');
    const winMat = new THREE.MeshBasicMaterial({ color: '#fff3a8' });

    // Outer waterfront rim on West/North gets timber pilings & maritime railings so Space Needle & Bay shine!
    if (isNorthOrWestRim && (seed % 3 === 0)) {
      const dockDeck = new THREE.Mesh(new THREE.BoxGeometry(TILE_SIZE * 0.92, 1.4, TILE_SIZE * 0.92), toonMat('#735338'));
      dockDeck.position.y = 0.7;
      dockDeck.receiveShadow = true;
      tileGroup.add(dockDeck);

      for (let pi = -1; pi <= 1; pi++) {
        const piling = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.85, 5.2, 8), toonMat('#4f3722'));
        piling.position.set(r === 0 ? pi * 6.5 : 4.5, 2.6, c === 0 ? pi * 6.5 : 4.5);
        piling.castShadow = true;
        tileGroup.add(piling);
      }
      const planter = new THREE.Mesh(new THREE.BoxGeometry(7.2, 1.8, 3.2), toonMat('#9c5c36'));
      planter.position.set(0, 2.0, 0);
      tileGroup.add(planter);
      const tree = createSeussEvergreen(barkMat, theme.canopyColors, seed, { biomeKey: 'seattle' });
      tree.scale.setScalar(0.68);
      tree.position.set(0, 2.6, 0);
      tileGroup.add(tree);
      return;
    }

    // Build 2 staggered crooked Dr. Seuss storefronts per city block (rich skyline variation!)
    for (let bi = 0; bi < 2; bi++) {
      const bGroup = new THREE.Group();
      const bw = bi === 0 ? 11.4 : 9.4;
      const bd = bi === 0 ? 18.2 : 17.4;
      const bh = 11.5 + ((seed + bi * 5) % 4) * 3.4;
      const bCol = palette[(seed + bi * 2) % palette.length];
      bGroup.position.set(bi === 0 ? -4.2 : 4.8, 0, (bi === 0 ? -0.6 : 0.7));
      bGroup.rotation.z = (bi === 0 ? 1 : -1) * 0.032;

      // Ground masonry plinth
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(bw + 0.5, 2.2, bd + 0.5), darkTrim);
      plinth.position.y = 1.1;
      bGroup.add(plinth);

      // Main colored storefront tower
      const body = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), toonMat(bCol));
      body.position.y = bh * 0.5 + 1.0;
      body.castShadow = true;
      body.receiveShadow = true;
      bGroup.add(body);

      // Storybook cornice & pitched/curved roof cap
      const cornice = new THREE.Mesh(new THREE.BoxGeometry(bw + 1.1, 1.1, bd + 1.1), trimMat);
      cornice.position.y = bh + 1.2;
      bGroup.add(cornice);

      const roof = new THREE.Mesh(
        new THREE.ConeGeometry(bw * 0.74, 4.2, 4),
        toonMat(bi === 0 ? '#2b8a85' : '#cf6a4c')
      );
      roof.position.y = bh + 3.6;
      roof.rotation.y = Math.PI / 4;
      bGroup.add(roof);

      // Warm glowing multi-pane window bands
      for (let wy = 4.5; wy < bh - 1.2; wy += 3.6) {
        const wRow = new THREE.Mesh(new THREE.BoxGeometry(bw + 0.25, 1.5, bd * 0.72), winMat);
        wRow.position.y = wy;
        bGroup.add(wRow);
        const wSide = new THREE.Mesh(new THREE.BoxGeometry(bw * 0.72, 1.5, bd + 0.25), winMat);
        wSide.position.y = wy;
        bGroup.add(wSide);
      }
      tileGroup.add(bGroup);
    }

    // Street-level Pike Place awnings, wrought-iron streetlamps & cedar planters on trail-facing sides!
    if (nearTrail && openDirs.length > 0) {
      const dir0 = openDirs[0];
      const awning = new THREE.Mesh(
        new THREE.BoxGeometry(dir0.nx !== 0 ? 2.8 : 13.5, 0.75, dir0.nz !== 0 ? 2.8 : 13.5),
        toonMat(awningColors[seed % awningColors.length])
      );
      awning.position.set(dir0.nx * 9.8, 4.3, dir0.nz * 9.8);
      awning.rotation.x = dir0.nz * 0.28;
      awning.rotation.z = -dir0.nx * 0.28;
      tileGroup.add(awning);

      // Ornate curved Seattle streetlamp with glowing warm lantern!
      if (seed % 2 === 0) {
        const lampX = dir0.nx * 9.9 + (dir0.nz !== 0 ? 6.8 : 0);
        const lampZ = dir0.nz * 9.9 + (dir0.nx !== 0 ? 6.8 : 0);
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.26, 6.4, 7), darkTrim);
        pole.position.set(lampX, 3.2, lampZ);
        const globe = new THREE.Mesh(
          new THREE.SphereGeometry(0.58, 10, 8),
          new THREE.MeshBasicMaterial({ color: '#ffea94' })
        );
        globe.position.set(lampX, 6.65, lampZ);
        tileGroup.add(pole, globe);
      }

      // Cedar street planter with green bush
      if (seed % 3 === 1) {
        const pBox = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.2, 3.2), toonMat('#8c5330'));
        pBox.position.set(dir0.nx * 9.6 - (dir0.nz !== 0 ? 6.2 : 0), 0.6, dir0.nz * 9.6 - (dir0.nx !== 0 ? 6.2 : 0));
        const bush = new THREE.Mesh(geos.bushLobe, toonMat('#38b566'));
        bush.scale.setScalar(0.42);
        bush.position.set(pBox.position.x, 1.5, pBox.position.z);
        tileGroup.add(pBox, bush);
      }
    }
  }
}

// =====================================================================
// SHARED DENSE ORGANIC FOREST THICKET BUILDER
// (Impenetrable multi-depth PNW evergreen & Madrone grove — zero cubes!)
// =====================================================================
function buildDenseForestBlock({
  tileGroup,
  seed,
  biome,
  theme,
  barkMat,
  geos,
  toonMat,
  createSeussEvergreen,
  createSwordFern,
  createMushroom,
  moundHex,
  bushColors,
  rockHex,
  madroneRatio = 0.0,
  extraMoss = false,
  wildflowerHex = '#ff6b9d',
}) {
  // 1. Sculpted mossy earthen forest bank (replaces flat wall box!)
  const mound = new THREE.Mesh(seed % 2 === 0 ? geos.moundA : geos.moundB, toonMat(moundHex));
  mound.scale.set(1.88, 0.72, 1.88);
  mound.position.set(0, 0.85, 0);
  mound.receiveShadow = true;
  tileGroup.add(mound);

  // 2. Dense overlapping Salal & Oregon Grape foliage bushes sealing eye-level gaps (y = 0..5.8)
  for (let bi = 0; bi < 4; bi++) {
    const a = (bi / 4) * Math.PI * 2 + hash01(seed + bi * 3) * 0.65;
    const dist = 4.6 + hash01(seed + bi * 7) * 2.6;
    const bushMat = toonMat(bushColors[(seed + bi) % bushColors.length]);
    const bush = new THREE.Mesh(geos.bushLobe, bushMat);
    const sc = 1.15 + hash01(seed + bi * 11) * 0.45;
    bush.scale.set(sc * 1.15, sc * 0.92, sc * 1.1);
    bush.position.set(Math.cos(a) * dist, 1.8 + (bi % 2) * 0.85, Math.sin(a) * dist);
    bush.rotation.y = a;
    bush.receiveShadow = true;
    tileGroup.add(bush);
  }

  // 3. Staggered towering Dr. Seuss Evergreens / Pacific Madrones rooted straight in the earth!
  const madroneMat = madroneRatio > 0 ? toonMat('#b84d27') : barkMat;
  const treePositions = [
    [-4.2, -3.6, 1.15],
    [4.6, -2.4, 1.0],
    [0.2, 4.4, 1.22],
  ];
  for (let ti = 0; ti < treePositions.length; ti++) {
    const [tx, tz, sc] = treePositions[ti];
    const useMadrone = madroneRatio > 0 && hash01(seed + ti * 19) < madroneRatio;
    const tree = createSeussEvergreen(useMadrone ? madroneMat : barkMat, theme.canopyColors, seed + ti * 17, {
      isHidingTree: false,
      biomeKey: biome,
    });
    const jx = (hash01(seed + ti * 5) - 0.5) * 2.4;
    const jz = (hash01(seed + ti * 9) - 0.5) * 2.4;
    tree.scale.setScalar(sc * (0.9 + hash01(seed + ti) * 0.25));
    tree.position.set(tx + jx, 0.8, tz + jz);
    tree.rotation.y = seed * 0.7 + ti * 2.1;
    tileGroup.add(tree);
  }

  // 4. Mossy forest boulder + unfurling Sword Ferns + Chanterelle mushrooms & wildflowers along verge
  const rock = new THREE.Mesh(geos.rockRound, toonMat(rockHex));
  rock.scale.set(0.82, 0.55, 0.78);
  rock.position.set(Math.sin(seed) * 6.5, 0.55, Math.cos(seed) * 6.5);
  rock.castShadow = true;
  tileGroup.add(rock);

  for (let fi = 0; fi < (extraMoss ? 3 : 2); fi++) {
    const ang = fi * 2.1 + hash01(seed + fi * 13) * 1.4;
    const fern = createSwordFern(1.25 + (fi % 2) * 0.35);
    fern.position.set(Math.cos(ang) * 7.8, 0.3, Math.sin(ang) * 7.8);
    tileGroup.add(fern);
  }

  if (seed % 2 === 0) {
    const mushCol = theme.canopyColors[(seed + 1) % theme.canopyColors.length];
    const mush = createMushroom(mushCol, 0.95 + (seed % 3) * 0.2);
    mush.position.set(-Math.sin(seed * 1.7) * 7.4, 0.25, Math.cos(seed * 1.7) * 7.4);
    tileGroup.add(mush);
  } else if (seed % 3 === 1) {
    const fl = createWildflowerClump(wildflowerHex, toonMat('#2d8c46'), geos, toonMat, 0.95);
    fl.position.set(Math.cos(seed * 2.1) * 7.6, 0.2, Math.sin(seed * 2.1) * 7.6);
    tileGroup.add(fl);
  }
}

// =====================================================================
// ORGANIC SHORELINE ROCK RIM FOR ALPINE LAKES & SALISH SEA COVES ('~')
// =====================================================================
export function dressWaterShorelineTile(worldGroup, r, c, pos, seed, parsed, level, geos, toonMat) {
  const rockCol =
    level.biomeKey === 'sanjuan'
      ? '#4a5763'
      : level.biomeKey === 'baker'
      ? '#435561'
      : '#7d8a94';
  const rockMat = toonMat(rockCol);

  for (const [dr, dc, ox, oz] of [
    [-1, 0, 0, -9.6],
    [1, 0, 0, 9.6],
    [0, -1, -9.6, 0],
    [0, 1, 9.6, 0],
  ]) {
    const nr = r + dr;
    const nc = c + dc;
    if (nr >= 0 && nr < parsed.rows && nc >= 0 && nc < parsed.cols) {
      const nch = parsed.grid[nr][nc];
      if (nch !== '~' && nch !== '#') {
        // Place sculpted shoreline pebbles/rocks softening the water-to-trail border!
        for (let k = -1; k <= 1; k++) {
          const rock = new THREE.Mesh(geos.rockRound, rockMat);
          const s = 0.24 + hash01(seed + k * 7 + dr * 3) * 0.22;
          rock.scale.set(s * 1.3, s * 0.55, s);
          const jx = dr !== 0 ? k * 6.2 : ox + (hash01(seed + k) - 0.5) * 1.2;
          const jz = dc !== 0 ? k * 6.2 : oz + (hash01(seed + k) - 0.5) * 1.2;
          rock.position.set(pos.x + jx, 0.24, pos.z + jz);
          rock.rotation.y = seed + k;
          worldGroup.add(rock);
        }
      }
    }
  }
}

// =====================================================================
// BIOME AMBIENT FLOATING PARTICLES (Sun-motes, Sea Glints, Larch Needles, Fireflies)
// =====================================================================
export function buildBiomeAmbientParticles(worldGroup, level, parsed, animatedProps) {
  if (level.snowfall) return; // Snow biomes already run dedicated crisp 3D snowfall!

  const biome = level.biomeKey;
  const cfg = {
    chuckanut: { color: '#fff2a8', count: 75, size: 0.2, speed: 1.4, drift: 2.2 },
    sanjuan: { color: '#d4f7ff', count: 70, size: 0.18, speed: 1.2, drift: 2.6 },
    olympic: { color: '#b8ffae', count: 95, size: 0.22, speed: 1.1, drift: 2.0 },
    enchantments: { color: '#ffcc3d', count: 95, size: 0.26, speed: 2.8, drift: 2.8 },
    seattle: { color: '#ffe580', count: 65, size: 0.2, speed: 0.9, drift: 1.8 },
  }[biome] || { color: '#fff5b8', count: 65, size: 0.2, speed: 1.3, drift: 2.0 };

  const geo = new THREE.OctahedronGeometry(cfg.size, 0);
  const mat = new THREE.MeshBasicMaterial({
    color: cfg.color,
    transparent: true,
    opacity: 0.72,
  });

  const group = new THREE.Group();
  worldGroup.add(group);
  const maxW = parsed.cols * TILE_SIZE;
  const maxH = parsed.rows * TILE_SIZE;
  const motes = [];

  for (let i = 0; i < cfg.count; i++) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(Math.random() * maxW, 1.5 + Math.random() * 14, Math.random() * maxH);
    group.add(m);
    motes.push({
      mesh: m,
      speed: cfg.speed * (0.65 + Math.random() * 0.7),
      phase: Math.random() * Math.PI * 2,
      fall: biome === 'enchantments',
    });
  }

  animatedProps.push({
    type: 'ambientMotes',
    motes,
    maxW,
    maxH,
    drift: cfg.drift,
  });
}
