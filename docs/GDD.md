# Squatch Out — Full Game Design Document (GDD)

> **Genre:** 3D Trail Runner × Pac-Man Walled Maze × Stealth-Chase Adventure  
> **Setting:** Western Washington & the Pacific Northwest (Dr. Seuss Storybook 3D World)  
> **Protagonist:** Henry the Sasquatch (Meshy AI rigged 3D Sasquatch model — vertical chocolate & tan fur locks, sage-green eyes, curved peach lip ridge, ivory fangs, and giant clawed Bigfoot feet)  
> **Tech Stack:** Live WebGL (`Three.js` + `Vite` + Procedural Web Audio API) & `Godot 4.4`

---

## 1. High Concept & Core Pillars

**Squatch Out!** blends the kinetic speed of a 3D **trail runner** with the spatial challenge of a **walled Pac-Man labyrinth**, rooted deeply in **Western Washington**'s natural & urban wonders rendered in vibrant **3D Dr. Seuss** style.

### Core Pillars
1. **Continuous Left-to-Right Trail Sliding (`A`/`D`):** Smooth continuous lateral gliding across the full forest corridor instead of rigid 3-lane snapping.
2. **Authentic PNW Foraging Actions & Animations:**
   - **Wild Raspberries (`.`):** Instant **Quick-Swipe** animation (`+4` Stamina, `+25` pts).
   - **Wild Blueberry Bushes (`U`):** Timed **`0.85s` Picking** animation (`+16` Stamina, `+75` pts).
   - **Washington Apple Trees (`A`):** Timed **`1.60s` Tree-Climbing & Shake** animation (`+45` Stamina, `+150` pts, `3.2s` Speed Burst).
3. **7 Developed Western Washington Biomes:** Chuckanut Mountains, **San Juan Islands** (Lime Kiln Lighthouse, breaching Orcas, cross-cove sightlines & sightseers), Olympic Rainforest (Olympic Mountains backdrop), Seattle (Space Needle, looping Monorail, walking pedestrian crowds), **Mount Baker Wilderness** (steaming volcano caldera, Mt. Shuksan spire, Picture Lake cross-water sightlines, downhill snow chutes & falling snow), The Enchantments (`~` alpine lakes), and Mount Rainier (snowfall, uphill slowdowns & unstoppable downhill snow slides!).
4. **20 Endangered Washington State Animal Rescues:** Every baby animal belongs to a real WDFW/USFWS-listed Washington endangered/threatened species.
5. **Expandable Translucent Minimap (`[M]`) + Henry Icon:** Cycles Compact → Large → Full Tactical Overlay while playing, centered on a custom **Henry the Sasquatch portrait icon**.

---

## 2. Concept Art Gallery

### Henry the Sasquatch — Character Reference Sheet
![Henry Character Sheet](./concept_art/henry_character_sheet.jpg)

### Whimsical 3D Dr. Seuss Walled Maze Gameplay View
![Whimsical Forest Gameplay](./concept_art/whimsical_forest_gameplay.jpg)

### Signature Mechanic: Steal the Camera Before They Reach the Jeep!
![Hunter Camera Chase Key Art](./concept_art/hunter_chase_keyart.jpg)

### Cartoon Western Washington Adventure World Map
![Cartoon Western Washington World Map](./concept_art/level_map_concept.jpg)

---

## 3. Controls Specification

| Action | Keys | Behavior |
| :--- | :--- | :--- |
| Move Forward | `W` / `↑` (Hold) | Manual fast forward bounding down corridors (overridden downhill on Mt. Baker & Mt. Rainier snow chutes) |
| Slide Left / Right | `A`/`D` or `←`/`→` | Smooth continuous lateral glide across full trail width (`[-6.6, +6.6]`) |
| Jump | `Space` | Vault fallen logs & mud; interrupts footprints mid-air; cancels active picking/climbing immediately |
| Slide / Duck | `S` / `↓` | Slide underneath low curved vine arches |
| Turn Left / Right | `Q` / `E` | Queue or execute a 90° turn at maze intersections |
| Turn Around (180°) | `X` or `Tab` | Instant 180° heel-skid reversal *(locked on unstoppable Mt. Baker & Mt. Rainier downhill slides)* |
| Sprint | `Shift` (Hold) | High-speed burst (`36–41.5 u/s`) draining Stamina; cancels foraging immediately if tapped |
| Hide Behind Tree | `F` or `C` | Duck behind glowing Evergreen Hiding Trees to evade patrols & rapidly recharge Stamina |
| Resize Minimap | `M` | Cycle transparent top minimap between Compact, Large, and Full Tactical Overlay |
| Pause | `Esc` or `P` | Pause menu & control reference |

---

## 4. 7-Stage Western Washington Progression

1. **Stage 1 — Chuckanut Mountains (`11×11`)**: Coastal sandstone & evergreens; Bellingham Bay + San Juan Islands + ferry skyline. *Endangered Rescues:* Marbled Murrelet (`1`), Tufted Puffin (`2`).
2. **Stage 2 — San Juan Islands (`13×13`)**: **Lime Kiln Lighthouse** with spinning beam, **3 leaping Salish Sea Orcas**, island coves (`~` cross-water sightlines), and ferry sightseers! *Endangered Rescues:* Island Marble Butterfly (`O`), Northern Sea Otter (`R`), Western Snowy Plover (`Q`).
3. **Stage 3 — Olympic Rainforest (`13×13`)**: Hoh moss evergreens & sword ferns under towering snow-capped **Olympic Mountains**. *Endangered Rescues:* Northern Spotted Owl (`3`), Pacific Fisher (`4`).
4. **Stage 4 — Seattle (`15×15`)**: Whimsical **Space Needle**, animated **Monorail**, distant Rainier skyline, and **pedestrian crowds** whose shocked gasps alert nearby hunters! *Endangered Rescues:* Taylor's Checkerspot Butterfly (`8`), Pygmy Rabbit (`9`), Streaked Horned Lark (`0`).
5. **Stage 5 — Mount Baker Wilderness (`15×15`)**: Steaming **Mount Baker** caldera massif, jagged **Mount Shuksan** glacier spire, **Picture Lake (`~`)** cross-water hunter cones, falling snow & downhill glacier slides (`^v><`)! *Endangered Rescues:* North American Wolverine (`W`), Woodland Caribou (`N`), Western Gray Squirrel (`X`).
6. **Stage 6 — The Enchantments (`13×13`)**: Granite spires, golden Subalpine Larches, and dense interior **alpine lakes (`~`)** patrolled by 3 hunters! *Endangered Rescues:* Oregon Spotted Frog (`5`), Western Pond Turtle (`6`), Gray Wolf (`7`).
7. **Stage 7 — Mount Rainier (`15×15`)**: Massive alpenglow glacier summit, falling snow, **uphill slowdowns**, and **unstoppable downhill snow slides**. *Endangered Rescues:* Cascade Red Fox (`K`), Mt. Rainier White-Tailed Ptarmigan (`P`), Canada Lynx (`Y`), Grizzly Bear (`Z`).

---

## 5. Dr. Seuss Pacific Northwest Flora & Fauna Catalog

### Native PNW Flora (Seussian 3D Biome Palette)
- **Canopy & Structural Evergreens:** Coastal Douglas Fir, Western Red Cedar, Sitka Spruce, Western Hemlock (with trademark drooping Dr. Seuss leader tip), Subalpine Larch (Enchantments gold), Pacific Madrone (Chuckanut & San Juan curving orange-peeling trunks), Bigleaf Maple (moss-draped branches), Red Alder, Vine Maple arches.
- **Edible & Harvestable Flora:** Wild Pacific Raspberry / Salmonberry (`.` Quick-Swipe), Wild Evergreen Blueberry & Mountain Huckleberry (`U` `0.85s` Timed Pick), Washington Honeycrisp & Cosmic Crisp Apple Trees (`A` `1.6s` Climb & Shake).
- **Understory, Hedge Walls & Mountain Wildflowers:** Salal & Oregon Grape hedges (`#`), Western Sword Fern, Licorice Fern, Devil's Club, Old Man's Beard Hanging Lichen, Mossy Nurse Logs, Skunk Cabbage lanterns, Avalanche Lily, Broadleaf Lupine, Fireweed spires, Scarlet Indian Paintbrush, Pacific Golden Chanterelle mushrooms, Beargrass Truffula pom-poms.

### Washington State Endangered, Threatened & Iconic Fauna
- **20 Rescuable Endangered/Threatened Baby-Parent Pairs:** Marbled Murrelet (`1`), Tufted Puffin (`2`), Island Marble Butterfly (`O`), Northern Sea Otter (`R`), Western Snowy Plover (`Q`), Northern Spotted Owl (`3`), Pacific Fisher (`4`), Taylor's Checkerspot Butterfly (`8`), Columbia Basin Pygmy Rabbit (`9`), Streaked Horned Lark (`0`), North American Wolverine (`W`), Woodland Caribou (`N`), Western Gray Squirrel (`X`), Oregon Spotted Frog (`5`), Western Pond Turtle (`6`), Gray Wolf (`7`), Cascade Red Fox (`K`), Mt. Rainier White-Tailed Ptarmigan (`P`), Canada Lynx (`Y`), Grizzly Bear (`Z`).
- **Additional WA Imperiled & Iconic Backdrop Species Referenced:** Southern Resident Orca (animated jumping pods in San Juan Islands!), Chinook Salmon, Mazama Pocket Gopher, Yellow-Billed Cuckoo, Northern Leopard Frog, Oregon Silverspot Butterfly, Suckley's Cuckoo Bumble Bee, Steller's Jay, Harbor Seal.
