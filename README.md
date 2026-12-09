# Squatch Out! 🌲🐾📸

A whimsical **3D Dr. Seuss** fusion of **Endless Runner × Pac-Man Forest Maze × Stealth-Chase Adventure** starring **Henry the Sasquatch** (inspired by Seattle muralist Ryan "Henry" Ward's iconic Pacific Northwest Sasquatch art).

![Whimsical 3D Gameplay Concept](./docs/concept_art/whimsical_forest_gameplay.jpg)

## ✨ Features

- **Endless Runner × Pac-Man Maze Fusion:** Sprint continuously down 3-lane Seussian forest trails while navigating looping intersections, dead-end snack nooks, and shortcuts.
- **Full Runner + Maze + Stealth Controls:**
  - `W` / `↑` (Hold) — Bound Forward (No auto-run!)
  - `Shift` + `W` — High-Speed Bigfoot Sprint (uses Stamina!)
  - `A` / `D` or `←` / `→` — Switch Lanes (Sidestep Boulders & Mud)
  - `Space` — Big Leap over Striped Fallen Logs, Mud & Break Footprint Trail!
  - `S` / `↓` — Slide under Twisted Vine Arches
  - `Q` / `E` — Turn Left / Turn Right at Trail Forks
  - `X` / `Tab` — Instant 180° Turn Around
  - `F` / `C` — Hide Behind Glowing Green Hiding Trees (evades hunters & rapidly recharges Stamina!)
- **Walled Dr. Seuss Labyrinths & Trackable Bigfoot Footprints:** Thick opaque hedge walls you can't see through, longer twisting stretches (`11×11` → `17×17`), giant sweeping Bigfoot feet, and fading footprints that Sasquatch Hunters actively track!
- **Help the Forest:** Scoop lost baby woodland animals (**Puff-Owl**, **Swirl-Fox**, **Bouncy-Fawn**, **Tuft-Bear**) onto Henry's shoulder and return them to their glowing green **Parent Sanctuary Nests**.
- **Signature "Steal the Camera!" Chase:** If a patrolling Sasquatch Hunter locks on and snaps your photo, they bolt along the shortest path to their parked **Escape Jeep**! Chase them down and tackle them to steal their camera before they escape with proof!
- **Semi-Transparent Top Minimap:** Track every berry, footprint, baby animal, parent nest, hiding tree, hunter vision cone, and live escape route while running in 3D.
- **Angry Birds-Style 6-Biome World Map:** Progress through 6 increasingly complex and challenging Pacific Northwest Dr. Seuss stages with 1–3 Pinecone Star ratings.

## 📖 Documentation & Concept Art

- [Full Game Design Document (GDD)](./docs/GDD.md)
- [Concept Art Folder](./docs/concept_art/)

## 🎮 Run in Godot 4 (Recommended 3D Native Build)

1. Open **Godot 4.4+** (or newer Godot 4.x).
2. Click **Import** and select [`godot/project.godot`](./godot/project.godot).
3. Press **F5** (Play Project) to launch **Squatch Out!** natively in 3D!

## 🌐 Run Web Version (Three.js + Vite)

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```
