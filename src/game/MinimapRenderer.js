import { TILE_SIZE } from '../data/levels.js';

// Expandable Semi-Transparent Pac-Man Maze Minimap with Custom Henry Portrait Icon
export class MinimapRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.pulse = 0;
    this.cssWidth = 216;
    this.cssHeight = 172;
    this.resize(216, 172);
  }

  resize(cssWidth, cssHeight) {
    this.cssWidth = cssWidth;
    this.cssHeight = cssHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.round(cssWidth * dpr);
    this.canvas.height = Math.round(cssHeight * dpr);
    this.canvas.style.width = `${cssWidth}px`;
    this.canvas.style.height = `${cssHeight}px`;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  drawHenryMapIcon(ctx, x, y, cell, yaw, player) {
    const r = Math.max(7.2, cell * 0.52);
    const dirAngle = Math.atan2(Math.cos(yaw), Math.sin(yaw));

    ctx.save();
    ctx.translate(x, y);

    // Directional beacon arrow around Henry's portrait
    ctx.save();
    ctx.rotate(dirAngle);
    ctx.fillStyle = player.isHiding
      ? '#4effb8'
      : player.isDownhillSliding
      ? '#56e3ff'
      : '#ffd447';
    ctx.beginPath();
    ctx.moveTo(r * 1.48, 0);
    ctx.lineTo(r * 0.72, -r * 0.55);
    ctx.lineTo(r * 0.72, r * 0.55);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Outer storybook ring
    ctx.fillStyle = player.isHiding ? '#20c997' : '#ffcf5c';
    ctx.strokeStyle = '#1f1008';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.92, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Shaggy chocolate-brown fur mane (matching Meshy GLB!)
    ctx.fillStyle = '#5c341e';
    ctx.beginPath();
    ctx.arc(0, 0.3, r * 0.78, 0, Math.PI * 2);
    ctx.fill();

    // Crown fur tufts
    ctx.fillStyle = '#8a5836';
    ctx.beginPath();
    ctx.moveTo(-r * 0.42, -r * 0.45);
    ctx.lineTo(0, -r * 0.9);
    ctx.lineTo(r * 0.42, -r * 0.45);
    ctx.closePath();
    ctx.fill();

    // Peach-tan mouth/lip ridge
    ctx.fillStyle = '#d5b597';
    ctx.beginPath();
    ctx.ellipse(0, r * 0.28, r * 0.44, r * 0.24, 0, 0, Math.PI * 2);
    ctx.fill();

    // Heavy fur brow
    ctx.strokeStyle = '#29150b';
    ctx.lineWidth = Math.max(1.4, r * 0.14);
    ctx.beginPath();
    ctx.moveTo(-r * 0.42, -r * 0.16);
    ctx.lineTo(-r * 0.08, -r * 0.08);
    ctx.moveTo(r * 0.42, -r * 0.16);
    ctx.lineTo(r * 0.08, -r * 0.08);
    ctx.stroke();

    // Pale sage-green eyes
    ctx.fillStyle = '#b4d6af';
    const eyeR = Math.max(1.2, r * 0.13);
    ctx.beginPath();
    ctx.arc(-r * 0.24, -r * 0.02, eyeR, 0, Math.PI * 2);
    ctx.arc(r * 0.24, -r * 0.02, eyeR, 0, Math.PI * 2);
    ctx.fill();

    // Tiny white downward fangs!
    ctx.fillStyle = '#fff9ee';
    const fx = r * 0.18;
    ctx.fillRect(-fx - r * 0.06, r * 0.24, r * 0.12, r * 0.18);
    ctx.fillRect(fx - r * 0.06, r * 0.24, r * 0.12, r * 0.18);

    ctx.restore();
  }

  render(state, dt = 0.016) {
    this.pulse += dt * 5.2;
    const {
      parsed,
      collectibles,
      hidingTreeSpots,
      babyEntities,
      nestEntities,
      carEntities,
      hunters,
      pedestrians = [],
      player,
      footprints = [],
    } = state;
    if (!parsed) return;

    const ctx = this.ctx;
    const w = this.cssWidth;
    const h = this.cssHeight;
    ctx.clearRect(0, 0, w, h);

    const pad = Math.max(8, Math.min(16, w * 0.04));
    const cellW = (w - pad * 2) / parsed.cols;
    const cellH = (h - pad * 2) / parsed.rows;
    const cell = Math.min(cellW, cellH);
    const ox = (w - cell * parsed.cols) / 2;
    const oy = (h - cell * parsed.rows) / 2;

    const toMap = (wx, wz) => ({
      x: ox + (wx / TILE_SIZE + 0.5) * cell,
      y: oy + (wz / TILE_SIZE + 0.5) * cell,
    });

    const slopeMap = new Map();
    for (const s of parsed.slopes || []) {
      slopeMap.set(`${s.r},${s.c}`, s);
    }

    // Draw maze tiles, Enchantments alpine lakes ('~'), and Mount Rainier slopes
    for (let r = 0; r < parsed.rows; r++) {
      for (let c = 0; c < parsed.cols; c++) {
        const ch = parsed.grid[r][c];
        const x = ox + c * cell;
        const y = oy + r * cell;

        if (ch === '#') {
          ctx.fillStyle = 'rgba(18, 46, 31, 0.74)';
          ctx.fillRect(x + 0.4, y + 0.4, cell - 0.8, cell - 0.8);
        } else if (ch === '~') {
          ctx.fillStyle = 'rgba(34, 198, 218, 0.72)';
          ctx.fillRect(x + 0.3, y + 0.3, cell - 0.6, cell - 0.6);
          ctx.strokeStyle = 'rgba(220, 252, 255, 0.6)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(x + cell * 0.25, y + cell * 0.5);
          ctx.lineTo(x + cell * 0.75, y + cell * 0.5);
          ctx.stroke();
        } else if (slopeMap.has(`${r},${c}`)) {
          ctx.fillStyle = 'rgba(162, 224, 255, 0.72)';
          ctx.fillRect(x, y, cell, cell);
          // Downhill slide chevron arrow
          const s = slopeMap.get(`${r},${c}`);
          const downhill = (s.uphillDir + 2) % 4; // 0:N(-y), 1:E(+x), 2:S(+y), 3:W(-x)
          const rotMap = [-Math.PI / 2, 0, Math.PI / 2, Math.PI];
          ctx.save();
          ctx.translate(x + cell * 0.5, y + cell * 0.5);
          ctx.rotate(rotMap[downhill]);
          ctx.strokeStyle = '#0d4e78';
          ctx.lineWidth = Math.max(1.2, cell * 0.14);
          ctx.beginPath();
          ctx.moveTo(-cell * 0.2, -cell * 0.22);
          ctx.lineTo(cell * 0.22, 0);
          ctx.lineTo(-cell * 0.2, cell * 0.22);
          ctx.stroke();
          ctx.restore();
        } else {
          ctx.fillStyle = 'rgba(248, 232, 194, 0.46)';
          ctx.fillRect(x, y, cell, cell);
        }
      }
    }

    // Fading Bigfoot footprints
    for (const fp of footprints) {
      const p = toMap(fp.x, fp.z);
      const a = Math.max(0.1, 1 - fp.age / fp.maxAge) * 0.72;
      ctx.fillStyle = `rgba(218, 152, 68, ${a.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(1.5, cell * 0.12), 0, Math.PI * 2);
      ctx.fill();
    }

    // Hiding Trees
    for (const t of hidingTreeSpots) {
      const p = toMap(t.trailX, t.trailZ);
      ctx.fillStyle = '#38f2a8';
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(2.4, cell * 0.2), 0, Math.PI * 2);
      ctx.fill();
    }

    // Remaining PNW Food (Raspberries, Blueberries, Washington Apple Trees)
    for (const item of collectibles) {
      if (item.collected) continue;
      const p = toMap(item.x, item.z);
      if (item.foodType === 'apple') {
        const rad = Math.max(3.4, cell * 0.26);
        ctx.fillStyle = '#ff2b3a';
        ctx.strokeStyle = '#a8ff8c';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (item.foodType === 'blueberry') {
        const rad = Math.max(2.9, cell * 0.22);
        ctx.fillStyle = '#3d7eff';
        ctx.strokeStyle = '#d4ebff';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.fillStyle = '#ff3b7f';
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(1.8, cell * 0.13), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Seattle Pedestrian Crowd dots
    for (const ped of pedestrians) {
      const p = toMap(ped.x, ped.z);
      ctx.fillStyle = 'rgba(255, 250, 224, 0.78)';
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(1.5, cell * 0.11), 0, Math.PI * 2);
      ctx.fill();
    }

    // Escape Jeeps
    for (const car of carEntities) {
      const p = toMap(car.x, car.z);
      const anyFlee = hunters.some((hu) => hu.state === 'fleeing');
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.fillStyle = anyFlee && Math.sin(this.pulse * 2.4) > 0 ? '#ff3b3b' : '#26c6da';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.4;
      const s = Math.max(5.0, cell * 0.46);
      ctx.fillRect(-s / 2, -s * 0.36, s, s * 0.72);
      ctx.strokeRect(-s / 2, -s * 0.36, s, s * 0.72);
      ctx.restore();
    }

    // Parent Sanctuary Nests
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

    // Waiting Endangered Baby Animals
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

    // Hunter Escape Route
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

    // Hunters + Vision Cones (shows clearly right across Enchantments lakes!)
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

    // HENRY THE SASQUATCH PORTRAIT ICON!
    const hp = toMap(player.x, player.z);
    this.drawHenryMapIcon(ctx, hp.x, hp.y, cell, player.visualYaw, player);
  }
}
