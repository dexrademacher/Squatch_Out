# Squatch Out — Full Game Design Document (GDD)

> **Genre:** 3D Endless Runner × Pac-Man Maze × Stealth-Chase Adventure  
> **Protagonist:** Henry the Sasquatch (inspired by Ryan "Henry" Ward's iconic Pacific Northwest Sasquatch art & reference animation frames)  
> **Visual Style:** Whimsical 3D Dr. Seuss Storybook World  
> **Tech Stack:** Three.js + Vite + Vanilla ES Modules + Procedural Web Audio API

---

## 1. High Concept & Core Pillars

**Squatch Out** combines the exhilarating momentum of a 3D **endless runner** with the spatial strategy of a **Pac-Man maze**, wrapped in a joyful Pacific Northwest storybook aesthetic. Playing as **Henry the Sasquatch**, you weave through whimsical Dr. Seuss forest labyrinths to gather every glowing berry, rescue lost baby woodland animals, manage your stamina, hide behind curly striped trees, and—if a bumbling Sasquatch hunter ever snaps your photo—sprint after them to **steal their camera back before they reach their escape jeep!**

### Pillars
1. **Endless Runner × Pac-Man Fusion:** 3-lane trail running (sidestep, jump, slide) seamlessly merged with grid intersections (turn left/right, 180° turnaround, hiding trees).
2. **Stamina as Drama:** Sprint bursts, obstacle hits, and hiding-tree recovery create tense micro-decisions every few seconds.
3. **The Camera-Steal Reversal:** Getting photographed switches you from prey to pursuer in a frantic sprint against the hunter's shortest-path dash to their parked car.
4. **Escalating 6-Biome Campaign:** Presented on an **Angry Birds-style world map** with 1–3 Pinecone Star ratings and unlockable stages.

---

## 2. Concept Art Gallery

### Henry the Sasquatch — Character Reference Sheet
![Henry Character Sheet](./concept_art/henry_character_sheet.jpg)

### Whimsical 3D Dr. Seuss Gameplay View
![Whimsical Forest Gameplay](./concept_art/whimsical_forest_gameplay.jpg)

### Signature Mechanic: Steal the Camera Before They Reach the Jeep!
![Hunter Camera Chase Key Art](./concept_art/hunter_chase_keyart.jpg)

### Angry Birds-Style Progressive World Map
![Level Map Concept](./concept_art/level_map_concept.jpg)

---

## 3. Controls Specification

| Action | Keys | Behavior |
| :--- | :--- | :--- |
| Sidestep Lanes | `A`/`D` or `←`/`→` | Smoothly switch between Left, Center, Right trail lanes |
| Jump | `W` / `↑` / `Space` | Vault over striped fallen logs & mud puddles |
| Slide / Duck | `S` / `↓` | Slide underneath low curved vine arches |
| Turn Left / Right | `Q` / `E` | Queue a 90° turn at the next maze junction (instant if already in junction) |
| Turn Around (180°) | `X` or `Tab` | Instant 180° heel-skid reversal |
| Sprint | `Shift` (Hold) | High-speed burst draining Stamina (essential to catch fleeing hunters!) |
| Hide Behind Tree | `F` or `C` | Duck behind nearby glowing Hiding Trees to evade patrols & rapidly recharge Stamina |
| Pause | `Esc` or `P` | Pause menu & control reference |

---

## 4. Gameplay Systems

### Objectives & Scoring
- **Collect All Food:** Gather all glowing **Snazzle-Berries** (`+4` Stamina) and **Golden Honey-Cones** (`+35` Stamina + burst).
- **Rescue Forest Babies:** Touch a crying baby woodland animal (**Puff-Owl**, **Swirl-Fox**, **Bouncy-Fawn**, **Tuft-Bear**) to scoop them onto Henry's back, then run into their glowing emerald **Parent Nest** for a reunion burst and full Stamina refill.
- **Win Condition:** 100% Food Collected + 100% Baby Animals Reunited.

### Hunter AI & Escape Chase
- **Patrol:** Hunters roam the maze projecting visible floor searchlight cones.
- **Focusing (`~1.2s–1.4s`):** Catching Henry out in the open fills the camera viewfinder meter. Hide behind a tree, turn a corner, or reverse to break lock.
- **SNAP! Flee to Car:** At 100% focus, the hunter snaps a photo and sprints along the shortest BFS route toward the nearest parked **Escape Jeep**.
- **Steal the Camera:** Catch up using Sprint (`Shift`) and maze shortcuts to bump the hunter, knock the camera away, delete the photo, stun the hunter for 6s, and continue your run! If the hunter reaches the jeep, they drive off with proof — Game Over!

### 6-Level Progression
1. **Level 1 — Whispering Tuft Trail** (`9×9`, 1 Hunter, 1 Baby, 1 Jeep)
2. **Level 2 — Berry-Bounce Hollow** (`11×11`, 2 Hunters, 2 Babies, 1 Jeep)
3. **Level 3 — Topsy-Turvy Timber** (`11×11`, 2 Hunters, 2 Babies, 1 Jeep)
4. **Level 4 — Snap-Happy Swamp** (`13×13`, 3 Hunters, 3 Babies, 2 Jeeps)
5. **Level 5 — Swoop-a-Loop Canopy** (`13×13`, 3 Hunters, 3 Babies, 2 Jeeps)
6. **Level 6 — Mount Squatch-a-Lot** (`15×15`, 4 Hunters, 4 Babies, 2 Jeeps)
