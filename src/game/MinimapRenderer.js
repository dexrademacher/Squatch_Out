import { TILE_SIZE } from '../data/levels.js';

// Semi-Transparent Top-Center Pac-Man Maze Minimap Renderer
export class MinimapRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.pulse = 0;
  }

  render(state, dt = 0.016) {
    this.pulse += dt * 5.2;
    const { parsed, collectibles, hidingTreeSpots, babyEntities, nestEntities, carEntities, hunters, player, footprints = [] } = state;
    if (!parsed) return;

    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    ctx.clearRect(0, 0, w, h);

    const pad = 10;
    const cellW = (w - pad * 2) / parsed.cols;
    const cellH = (h - pad * 2) / parsed.rows;
    const cell = Math.min(cellW, cellH);
    const ox = (w - cell * parsed.cols) / 2;
    const oy = (h - cell * parsed.rows) / 2;

    const toMap = (wx, wz) => ({
      x: ox + (wx / TILE_SIZE + 0.5) * cell,
      y: oy + (wz / TILE_SIZE + 0.5) * cell,
    });

    // Draw maze tiles
    for (let r = 0; r < parsed.rows; r++) {
      for (let c = 0; c < parsed.cols; c++) {
        const ch = parsed.grid[r][c];
        const x = ox + c * cell;
        const y = oy + r * cell;
        if (ch === '#') {
          ctx.fillStyle = 'rgba(20, 52, 34, 0.72)';
          ctx.fillRect(x + 0.5, y + 0.5, cell - 1, cell - 1);
        } else {
          ctx.fillStyle = 'rgba(248, 232, 194, 0.46)';
          ctx.fillRect(x, y, cell, cell);
        }
      }
    }

    // Draw fading Bigfoot footprint trail
    for (const fp of footprints) {
      const p = toMap(fp.x, fp.z);
      const a = Math.max(0.1, 1 - fp.age / fp.maxAge) * 0.72;
      ctx.fillStyle = `rgba(218, 152, 68, ${a.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(1.5, cell * 0.13), 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw Hiding Trees (emerald leaf dots)
    for (const t of hidingTreeSpots) {
      const p = toMap(t.trailX, t.trailZ);
      ctx.fillStyle = '#38f2a8';
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(2.4, cell * 0.2), 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw remaining Food (Snazzle-Berries & Honey-Cones)
    for (const item of collectibles) {
      if (item.collected) continue;
      const p = toMap(item.x, item.z);
      ctx.fillStyle = item.isHoney ? '#ffd53d' : '#ff4fa3';
      ctx.beginPath();
      ctx.arc(p.x, p.y, item.isHoney ? Math.max(3.0, cell * 0.23) : Math.max(1.8, cell * 0.14), 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw Escape Jeeps
    for (const car of carEntities) {
      const p = toMap(car.x, car.z);
      const anyFlee = hunters.some((hu) => hu.state === 'fleeing');
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.fillStyle = anyFlee && Math.sin(this.pulse * 2.4) > 0 ? '#ff3b3b' : '#26c6da';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.4;
      const s = Math.max(5.0, cell * 0.48);
      ctx.fillRect(-s / 2, -s * 0.36, s, s * 0.72);
      ctx.strokeRect(-s / 2, -s * 0.36, s, s * 0.72);
      ctx.restore();
    }

    // Draw Parent Sanctuary Nests (pulsing green rings)
    for (const id of Object.keys(nestEntities)) {
      const nest = nestEntities[id];
      const p = toMap(nest.x, nest.z);
      ctx.strokeStyle = nest.reunited ? 'rgba(130, 255, 175, 0.5)' : '#42ff8a';
      ctx.lineWidth = 2.2;
      const r = Math.max(3.6, cell * 0.32) + (nest.reunited ? 0 : Math.sin(this.pulse) * 1.1);
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Draw Waiting Baby Animals (pulsing magenta/cyan beacons)
    for (const baby of babyEntities) {
      if (baby.state !== 'waiting') continue;
      const p = toMap(baby.x, baby.z);
      const r = Math.max(3.2, cell * 0.26) + Math.sin(this.pulse * 1.4) * 1.1;
      ctx.fillStyle = '#fff066';
      ctx.strokeStyle = '#ff3898';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Draw Hunter Escape Route (dashed flashing line to Jeep during Chase Mode!)
    for (const hu of hunters) {
      if (hu.state === 'fleeing' && hu.escapePath && hu.escapePath.length > 0) {
        ctx.save();
        ctx.strokeStyle = Math.sin(this.pulse * 2.5) > 0 ? '#ff3b3b' : '#ffe14d';
        ctx.lineWidth = 2.4;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        const startP = toMap(hu.x, hu.z);
        ctx.moveTo(startP.x, startP.y);
        for (let i = hu.escapeIdx; i < hu.escapePath.length; i++) {
          const step = hu.escapePath[i];
          const sp = toMap(step.c * TILE_SIZE, step.r * TILE_SIZE);
          ctx.lineTo(sp.x, sp.y);
        }
        ctx.stroke();
        ctx.restore();
      }
    }

    // Draw Hunters + Live Vision Cones
    for (const hu of hunters) {
      const p = toMap(hu.x, hu.z);
      if (hu.state === 'patrol' || hu.state === 'focusing' || hu.state === 'tracking') {
        const coneLen = (hu.visionRange / TILE_SIZE) * cell;
        const mapAngle = Math.atan2(Math.cos(hu.yaw), Math.sin(hu.yaw));
        ctx.save();
        ctx.fillStyle =
          hu.state === 'focusing'
            ? 'rgba(255, 65, 65, 0.44)'
            : hu.state === 'tracking'
            ? 'rgba(255, 165, 38, 0.36)'
            : 'rgba(255, 224, 90, 0.28)';
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.arc(p.x, p.y, coneLen, mapAngle - hu.visionAngle, mapAngle + hu.visionAngle);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      const markerR = Math.max(3.6, cell * 0.34);
      if (hu.state === 'fleeing') {
        ctx.fillStyle = Math.sin(this.pulse * 3) > 0 ? '#ffe14d' : '#ff2e2e';
      } else if (hu.state === 'tracking') {
        ctx.fillStyle = '#ff9f1c';
      } else if (hu.state === 'stunned') {
        ctx.fillStyle = '#9aa8b8';
      } else {
        ctx.fillStyle = '#ff3d3d';
      }
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, markerR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // Draw Henry the Sasquatch (bright burnt-orange heading arrow!)
    const hp = toMap(player.x, player.z);
    ctx.save();
    ctx.translate(hp.x, hp.y);
    // Heading arrow: yaw=0 -> +Z (down on map), yaw=PI/2 -> +X (right on map)
    const dirAngle = Math.atan2(Math.cos(player.visualYaw), Math.sin(player.visualYaw));
    ctx.rotate(dirAngle);

    const arrowSize = Math.max(5.5, cell * 0.44);
    ctx.fillStyle = player.isHiding ? '#4effb8' : '#ff7b24';
    ctx.strokeStyle = '#211106';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(arrowSize * 1.15, 0);
    ctx.lineTo(-arrowSize * 0.75, -arrowSize * 0.78);
    ctx.lineTo(-arrowSize * 0.35, 0);
    ctx.lineTo(-arrowSize * 0.75, arrowSize * 0.78);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
}
