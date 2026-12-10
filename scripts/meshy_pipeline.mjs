#!/usr/bin/env node
/**
 * Squatch Out! — Automated Meshy API v2 & Google Drive 3D Asset Pipeline
 *
 * Uses official Meshy API v2 (https://api.meshy.ai/openapi/v2/text-to-3d) with
 * Smart Topology (`meshy-t2.5`) + Meshy 7 PBR texturing to generate game-ready
 * `.glb` models from `assets_manifest.json` and save them directly into both:
 *   - public/assets/models/<id>.glb   (Three.js WebGL build)
 *   - godot/assets/models/<id>.glb    (Godot 4.4 native build)
 *
 * Usage:
 *   MESHY_API_KEY=... node scripts/meshy_pipeline.mjs --tier 1
 *   MESHY_API_KEY=... node scripts/meshy_pipeline.mjs --asset sasquatch_hunter
 *   MESHY_API_KEY=... node scripts/meshy_pipeline.mjs --all
 *   node scripts/meshy_pipeline.mjs --dry-run --tier 1
 *   node scripts/meshy_pipeline.mjs --status
 */

import { readFile, writeFile, mkdir, copyFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const MANIFEST_PATH = path.join(ROOT, 'assets_manifest.json');
const WEB_MODELS_DIR = path.join(ROOT, 'public', 'assets', 'models');
const GODOT_MODELS_DIR = path.join(ROOT, 'godot', 'assets', 'models');
const STATE_PATH = path.join(ROOT, 'scripts', '.meshy_tasks_state.json');

const API_BASE = 'https://api.meshy.ai/openapi/v2';

function parseArgs(argv) {
  const opts = { tier: null, asset: null, all: false, dryRun: false, status: false, force: false, concurrency: 2 };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--tier') opts.tier = Number(argv[++i]);
    else if (a === '--asset') opts.asset = argv[++i];
    else if (a === '--all') opts.all = true;
    else if (a === '--dry-run') opts.dryRun = true;
    else if (a === '--status') opts.status = true;
    else if (a === '--force') opts.force = true;
    else if (a === '--concurrency') opts.concurrency = Math.max(1, Math.min(5, Number(argv[++i]) || 2));
  }
  return opts;
}

async function fileExists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

async function loadState() {
  try {
    return JSON.parse(await readFile(STATE_PATH, 'utf8'));
  } catch {
    return {};
  }
}

let ioQueue = Promise.resolve();
function serializeIO(fn) {
  const next = ioQueue.then(fn, fn);
  ioQueue = next.catch(() => {});
  return next;
}

async function saveState(state) {
  return serializeIO(() => writeFile(STATE_PATH, JSON.stringify(state, null, 2)));
}

async function meshyCall(endpoint, apiKey, init = {}) {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      ...(init.headers || {}),
    },
    signal: AbortSignal.timeout(init.method === 'POST' ? 60_000 : 30_000),
  });
  const text = await res.text();
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    body = { raw: text };
  }
  if (!res.ok) {
    throw new Error(`Meshy API ${res.status} on ${endpoint}: ${body.message || text}`);
  }
  return { body, retryAfter: Number(res.headers.get('retry-after')) || 6 };
}

async function generateOneAsset(asset, defaults, apiKey, state, force) {
  const webDest = path.join(WEB_MODELS_DIR, `${asset.id}.glb`);
  const godotDest = path.join(GODOT_MODELS_DIR, `${asset.id}.glb`);

  if (!force && (await fileExists(webDest))) {
    console.log(`[SKIP] ${asset.id}.glb already exists (use --force to regenerate).`);
    return { id: asset.id, status: 'skipped' };
  }

  const prev = state[asset.id];
  let taskId = prev && !['FAILED', 'CANCELED'].includes(prev.status) ? prev.taskId : null;
  let retryAfter = 6;

  if (!taskId || force) {
    const payload = {
      prompt: asset.prompt,
      ai_model: defaults.ai_model || 'meshy-t2.5',
      should_texture: defaults.should_texture !== false,
      texture_model: defaults.texture_model || 'meshy-7',
      enable_pbr: defaults.enable_pbr !== false,
      texture_resolution: defaults.texture_resolution || '2k',
      target_polycount: asset.target_polycount || 10000,
      target_formats: ['glb'],
    };
    if (asset.pose_mode) payload.pose_mode = asset.pose_mode;

    console.log(`[SUBMIT] ${asset.id} (${asset.name}, ~${payload.target_polycount} tris)...`);
    const created = await meshyCall('/text-to-3d', apiKey, {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    taskId = created.body.id || created.body.result;
    retryAfter = created.retryAfter;
    state[asset.id] = { taskId, status: created.body.status, createdAt: Date.now() };
    await saveState(state);
    console.log(`  -> Task ID: ${taskId} (status: ${created.body.status})`);
  } else {
    console.log(`[RESUME] Polling existing task ${taskId} for ${asset.id}...`);
  }

  // Poll GET /openapi/v2/tasks/{id} until terminal state
  const deadline = Date.now() + 25 * 60 * 1000;
  let task;
  while (Date.now() < deadline) {
    await new Promise((r) => setTimeout(r, retryAfter * 1000));
    const res = await meshyCall(`/tasks/${taskId}`, apiKey);
    task = res.body;
    retryAfter = res.retryAfter;
    state[asset.id] = {
      ...(state[asset.id] || {}),
      taskId,
      status: task.status,
      progress: task.progress,
      consumedCredits: task.consumed_credits,
      faceCount: task.output?.face_count ?? null,
      thumbnailUrl: task.output?.thumbnail_url || task.thumbnail_url || null,
    };
    await saveState(state);
    process.stdout.write(`  [${asset.id}] ${task.status} ${task.progress ?? 0}%\n`);
    if (['SUCCEEDED', 'FAILED', 'CANCELED'].includes(task.status)) break;
  }

  if (!task || task.status !== 'SUCCEEDED') {
    throw new Error(`Task ${taskId} for ${asset.id} did not succeed: ${task?.status} ${task?.task_error?.message || ''}`);
  }

  let glbUrl = task.output?.model_urls?.glb || task.model_urls?.glb;
  let rigged = false;

  // Optional auto-rigging step for humanoid characters
  if (asset.rig) {
    try {
      let rigId = !force && state[asset.id]?.rigStatus !== 'FAILED' ? state[asset.id]?.rigId : null;
      let rigRetry = 6;
      if (!rigId) {
        console.log(`  [RIG] Submitting humanoid auto-rig for ${asset.id}...`);
        const rigCreate = await meshyCall('/rigging', apiKey, {
          method: 'POST',
          body: JSON.stringify({ input_task_id: taskId, height_meters: asset.targetHeight || 1.8 }),
        });
        rigId = rigCreate.body.id || rigCreate.body.result;
        rigRetry = rigCreate.retryAfter;
        state[asset.id] = { ...(state[asset.id] || {}), rigId, rigStatus: rigCreate.body.status };
        await saveState(state);
      } else {
        console.log(`  [RIG RESUME] Polling existing rig task ${rigId} for ${asset.id}...`);
      }

      let rigTask;
      const rigDeadline = Date.now() + 15 * 60 * 1000;
      while (Date.now() < rigDeadline) {
        await new Promise((r) => setTimeout(r, rigRetry * 1000));
        const rRes = await meshyCall(`/tasks/${rigId}`, apiKey);
        rigTask = rRes.body;
        rigRetry = rRes.retryAfter;
        state[asset.id] = {
          ...(state[asset.id] || {}),
          rigId,
          rigStatus: rigTask.status,
          rigCredits: rigTask.consumed_credits,
        };
        await saveState(state);
        process.stdout.write(`  [${asset.id}:rig] ${rigTask.status} ${rigTask.progress ?? 0}%\n`);
        if (['SUCCEEDED', 'FAILED', 'CANCELED'].includes(rigTask.status)) break;
      }

      const preferWalking = asset.preferredAnimation === 'walking' || asset.id === 'seattle_pedestrian';
      const riggedUrl = preferWalking
        ? rigTask?.output?.basic_animations?.walking_glb_url ||
          rigTask?.output?.basic_animations?.running_glb_url ||
          rigTask?.output?.rigged_character_glb_url
        : rigTask?.output?.basic_animations?.running_glb_url ||
          rigTask?.output?.basic_animations?.walking_glb_url ||
          rigTask?.output?.rigged_character_glb_url;
      if (rigTask?.status === 'SUCCEEDED' && riggedUrl) {
        glbUrl = riggedUrl;
        rigged = true;
        console.log(`  [RIG] Using ${preferWalking ? 'walking' : 'running'} rigged GLB for ${asset.id}!`);
      } else if (rigTask?.status !== 'SUCCEEDED') {
        console.warn(
          `  [RIG WARN] Auto-rig did not succeed for ${asset.id} (${rigTask?.status}: ${rigTask?.task_error?.message || 'unknown'}); using static GLB.`
        );
      }
    } catch (rigErr) {
      console.warn(`  [RIG WARN] Auto-rig skipped for ${asset.id} (${rigErr.message}); using static GLB.`);
    }
  }

  if (!glbUrl) throw new Error(`No GLB URL returned for ${asset.id}`);

  console.log(`  [DOWNLOAD] Saving ${asset.id}.glb...`);
  const dl = await fetch(glbUrl);
  if (!dl.ok) throw new Error(`GLB download failed (${dl.status}) for ${asset.id}`);
  const buf = Buffer.from(await dl.arrayBuffer());

  await mkdir(WEB_MODELS_DIR, { recursive: true });
  await mkdir(GODOT_MODELS_DIR, { recursive: true });
  await writeFile(webDest, buf);
  await copyFile(webDest, godotDest);

  // Update manifest catalog index for browser runtime auto-discovery
  await rebuildInstalledIndex();

  console.log(`[SAVED] ${asset.id}.glb (${(buf.length / 1024).toFixed(1)} KB${rigged ? ', rigged' : ''}) -> public/ & godot/`);
  return {
    id: asset.id,
    status: 'saved',
    bytes: buf.length,
    rigged,
    faceCount: task.output?.face_count ?? null,
    credits: (task.consumed_credits || 0) + (state[asset.id]?.rigCredits || 0),
  };
}

async function rebuildInstalledIndex() {
  return serializeIO(async () => {
    const manifest = JSON.parse(await readFile(MANIFEST_PATH, 'utf8'));
    const installed = {};
    for (const a of manifest.assets) {
      const p = path.join(WEB_MODELS_DIR, `${a.id}.glb`);
      if (await fileExists(p)) {
        installed[a.id] = {
          url: `./assets/models/${a.id}.glb`,
          targetHeight: a.targetHeight || 3.0,
          category: a.category,
        };
      }
    }
    await writeFile(path.join(WEB_MODELS_DIR, 'installed_models.json'), JSON.stringify(installed, null, 2));
  });
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const manifest = JSON.parse(await readFile(MANIFEST_PATH, 'utf8'));
  const state = await loadState();

  if (opts.status) {
    console.log('\nSquatch Out! 3D Model Library Status:\n');
    for (const a of manifest.assets) {
      const exists = await fileExists(path.join(WEB_MODELS_DIR, `${a.id}.glb`));
      const st = exists ? 'INSTALLED' : state[a.id]?.status || 'PENDING';
      console.log(`  [Tier ${a.tier}] ${a.id.padEnd(26)} ${st.padEnd(12)} (${a.name})`);
    }
    return;
  }

  let selected = manifest.assets;
  if (opts.asset) {
    const wanted = new Set(opts.asset.split(',').map((s) => s.trim()).filter(Boolean));
    selected = manifest.assets.filter((a) => wanted.has(a.id));
  } else if (opts.tier) {
    selected = manifest.assets.filter((a) => a.tier === opts.tier);
  } else if (!opts.all) {
    selected = manifest.assets.filter((a) => a.tier === 1);
  }

  if (selected.length === 0) {
    console.error('No matching assets found in assets_manifest.json');
    process.exit(1);
  }

  if (opts.dryRun) {
    console.log(`[DRY RUN] Would generate ${selected.length} assets on Meshy API v2:`);
    for (const a of selected) {
      console.log(`  - [T${a.tier}] ${a.id} (${a.target_polycount} tris): ${a.prompt.slice(0, 95)}...`);
    }
    return;
  }

  const apiKey = process.env.MESHY_API_KEY;
  if (!apiKey) {
    console.error('ERROR: MESHY_API_KEY environment variable is not set.');
    console.error('Save your Meshy API key via the credential card or export MESHY_API_KEY=msy_...');
    process.exit(1);
  }

  console.log(`Generating ${selected.length} assets via Meshy API v2 (concurrency=${opts.concurrency})...`);
  const queue = [...selected];
  const results = [];
  const workers = Array.from({ length: opts.concurrency }, async () => {
    while (queue.length > 0) {
      const asset = queue.shift();
      try {
        results.push(await generateOneAsset(asset, manifest.apiDefaults, apiKey, state, opts.force));
      } catch (err) {
        console.error(`[ERROR] ${asset.id}: ${err.message}`);
        results.push({ id: asset.id, status: 'error', error: err.message });
      }
    }
  });
  await Promise.all(workers);
  await rebuildInstalledIndex();
  console.log('\nPipeline complete:', results);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
