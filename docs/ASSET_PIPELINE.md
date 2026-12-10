# Squatch Out! — AAA 3D Asset List & Meshy AI Production Pipeline

See [`assets_manifest.json`](../assets_manifest.json) for all 30 art-directed prompts and [`scripts/meshy_pipeline.mjs`](../scripts/meshy_pipeline.mjs) for automated Meshy API v2 (`meshy-t2.5` + `meshy-7`) generation & installation into both `public/assets/models/` and `godot/assets/models/`.

## Quick Commands

```bash
# Inspect status of all 30 assets across Tiers 1-4
node scripts/meshy_pipeline.mjs --status

# Dry-run Tier 1 prompts before spending credits
node scripts/meshy_pipeline.mjs --dry-run --tier 1

# Generate Tier 1 Hero Assets (Hunter, Escape Jeep, Sightseer, Apple Tree, Blueberry Bush, Raspberry)
MESHY_API_KEY="msy_..." node scripts/meshy_pipeline.mjs --tier 1

# Generate a single asset
MESHY_API_KEY="msy_..." node scripts/meshy_pipeline.mjs --asset escape_jeep

# Generate all 30 assets across Tiers 1-4
MESHY_API_KEY="msy_..." node scripts/meshy_pipeline.mjs --all
```

## Asset Tiers Overview
- **Tier 1 (6 Hero Gameplay Assets):** `sasquatch_hunter`, `escape_jeep`, `seattle_pedestrian`, `pnw_apple_tree`, `pnw_blueberry_bush`, `pnw_raspberry_bramble`.
- **Tier 2 (8 PNW Signature Trees & Obstacles):** `douglas_fir_seuss`, `pacific_madrone_tree`, `sitka_spruce_moss`, `subalpine_larch_gold`, `snow_subalpine_fir`, `hiding_cedar_tree`, `nurse_log_obstacle`, `vine_maple_arch`.
- **Tier 3 (9 Natural Biome Boundaries & Landmarks):** `san_juan_driftwood_rocks`, `chuckanut_sandstone_bluff`, `enchantments_granite_crag`, `rainier_glacier_serac`, `seattle_storefront_seuss`, `lime_kiln_lighthouse`, `space_needle_seuss`, `salish_orca_whale`, `puget_sound_ferry`.
- **Tier 4 (7 Featured Endangered WA Species):** `animal_spotted_owl`, `animal_tufted_puffin`, `animal_sea_otter`, `animal_island_marble`, `animal_wolverine`, `animal_cascade_fox`, `animal_canada_lynx`.
