# Squatch Out — Full Game Design Document (GDD)

> **Genre:** 3D Runner × Pac-Man Walled Maze × Stealth-Chase Adventure  
> **Protagonist:** Henry the Sasquatch (rigged Meshy AI 3D Sasquatch model — vertical chocolate & tan fur locks, sage-green eyes, curved peach lip ridge, ivory fangs, and giant clawed Bigfoot feet)  
> **Visual Style:** Whimsical 3D Dr. Seuss Storybook World (towering opaque striped hedges & Truffula canopies)  
> **Tech Stack:** Live WebGL (`Three.js` + `Vite` + Procedural Web Audio API) & `Godot 4.4`

---

## 1. High Concept & Core Pillars

**Squatch Out** combines the exhilarating stride speed of a 3D **trail runner** with the spatial challenge of an opaque walled **Pac-Man labyrinth**, wrapped in a joyful Pacific Northwest storybook aesthetic. Playing as **Henry the Sasquatch**, you weave through tall Dr. Seuss forest mazes to gather every glowing berry, rescue lost baby woodland animals, manage your stamina, hide behind curly striped trees, and—if a bumbling Sasquatch hunter ever snaps your photo—sprint after them to **steal their camera back before they reach their escape jeep!**

### Pillars
1. **Manual Runner × Opaque Maze Fusion:** Hold `W` / `↑` to bound rapidly down long walled corridors (`TILE_SIZE = 22`) using lane sidesteps (`A`/`D`), jumps (`Space`), slides (`S`/`↓`), 90° turns (`Q`/`E`), 180° turns (`X`/`Tab`), and tree hides (`F`/`C`).
2. **Bigfoot Footprints & Stamina Drama:** Giant 5-toed footprints trail behind grounded strides—letting hunters track your path unless you break trail with jumps or hide behind glowing Hiding Trees.
3. **The Camera-Steal Reversal:** Getting photographed switches you from prey to pursuer in a frantic sprint against the hunter's shortest-path dash to their parked car.
4. **Escalating 6-Biome Campaign:** Presented on an **Angry Birds-style world map** (`11×11` up to `17×17` mazes) with 1–3 Pinecone Star ratings and unlockable stages.

---

## 2. Concept Art Gallery

### Henry the Sasquatch — Character Reference Sheet
![Henry Character Sheet](./concept_art/henry_character_sheet.jpg)

### Whimsical 3D Dr. Seuss Walled Maze Gameplay View
![Whimsical Forest Gameplay](./concept_art/whimsical_forest_gameplay.jpg)

### Signature Mechanic: Steal the Camera Before They Reach the Jeep!
![Hunter Camera Chase Key Art](./concept_art/hunter_chase_keyart.jpg)

### Angry Birds-Style Progressive World Map
![Level Map Concept](./concept_art/level_map_concept.jpg)

---

## 3. Controls Specification

| Action | Keys | Behavior |
| :--- | :--- | :--- |
| Move Forward | `W` / `↑` (Hold) | Manual fast forward bounding down walled maze corridors (`22.5–27.5 u/s`) |
| Sidestep Lanes | `A`/`D` or `←`/`→` | Smoothly switch between Left, Center, and Right trail lanes |
| Jump | `Space` | Vault over striped fallen logs & mud puddles (and pause footprints briefly!) |
| Slide / Duck | `S` / `↓` | Slide underneath low curved vine arches |
| Turn Left / Right | `Q` / `E` | Queue or execute a 90° turn at maze junctions |
| Turn Around (180°) | `X` or `Tab` | Instant 180° heel-skid reversal |
| Sprint | `Shift` (Hold) | High-speed burst (`35–42 u/s`) draining Stamina (essential to catch fleeing hunters!) |
| Hide Behind Tree | `F` or `C` | Duck behind nearby glowing Hiding Trees to evade patrols & rapidly recharge Stamina |
| Pause | `Esc` or `P` | Pause menu & control reference |

---

## 4. Gameplay Systems

### Objectives & Scoring
- **Collect All Food:** Gather all glowing **Snazzle-Berries** (`+4` Stamina) and **Golden Honey-Cones** (`+35` Stamina + burst).
- **Rescue Forest Babies:** Touch a crying baby woodland animal (**Puff-Owl**, **Swirl-Fox**, **Bouncy-Fawn**, **Tuft-Bear**) to scoop them onto Henry's back, then run into their glowing emerald **Parent Nest** for a reunion burst and full Stamina refill.
- **Win Condition:** 100% Food Collected + 100% Baby Animals Reunited.

### Hunter AI, Track Sniffing & Escape Chase
- **Patrol & Footprint Tracking:** Hunters roam the maze projecting visible floor searchlight cones and switch into **`Tracking`** mode if they discover fresh Bigfoot footprints left along the trail.
- **Focusing:** Catching Henry out in the open fills the camera viewfinder meter. Hide behind a tree, turn a corner, or reverse to break lock.
- **SNAP! Flee to Car:** At 100% focus, the hunter snaps a photo and sprints along the shortest BFS route toward the nearest parked **Escape Jeep**.
- **Steal the Camera:** Catch up using Sprint (`Shift`) and maze shortcuts to bump the hunter, knock the camera away, delete the photo, stun the hunter, and continue your run! If the hunter reaches the jeep, they drive off with proof — Game Over!

### 6-Level Progression
1. **Level 1 — Whispering Tuft Trail** (`11×11`, 1 Hunter, 1 Baby, 1 Jeep)
2. **Level 2 — Berry-Bounce Hollow** (`13×13`, 2 Hunters, 2 Babies, 1 Jeep)
3. **Level 3 — Topsy-Turvy Timber** (`13×13`, 2 Hunters, 2 Babies, 1 Jeep)
4. **Level 4 — Snap-Happy Swamp** (`15×15`, 3 Hunters, 3 Babies, 2 Jeeps)
5. **Level 5 — Swoop-a-Loop Canopy** (`15×15`, 3 Hunters, 3 Babies, 2 Jeeps)
6. **Level 6 — Mount Squatch-a-Lot** (`17×17`, 4 Hunters, 4 Babies, 2 Jeeps)
