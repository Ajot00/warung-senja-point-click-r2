// Inventory: the pocket strip at the bottom of the frame. Items are small
// canvas-drawn icons with names, so the strip reads even at 300px wide.
// Click a slot to select an item, then click a hotspot to use it there.

import { ITEMS } from './config.js';

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function drawItemIcon(ctx, kind, x, y, size) {
  const u = size / 40;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(u, u);
  if (kind === 'ticket') {
    ctx.fillStyle = '#f5e6c8';
    ctx.fillRect(-18, -10, 36, 20);
    ctx.fillStyle = '#c0392b';
    ctx.fillRect(-18, -10, 6, 20);
    ctx.fillStyle = '#1c1226';
    ctx.fillRect(-8, -4, 20, 2); ctx.fillRect(-8, 2, 14, 2);
  } else if (kind === 'fish') {
    ctx.fillStyle = '#e8a34c';
    ctx.beginPath(); ctx.ellipse(0, 0, 16, 7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(24, -8); ctx.lineTo(24, 8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#1c1226';
    ctx.beginPath(); ctx.arc(-10, -2, 2, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#8a4a12';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(-2, -6); ctx.lineTo(-2, 6); ctx.stroke();
  } else if (kind === 'bellows') {
    ctx.fillStyle = '#7a3b2e';
    ctx.beginPath(); ctx.moveTo(-18, -6); ctx.lineTo(0, -14); ctx.lineTo(18, -6); ctx.lineTo(0, 4); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-18, 6); ctx.lineTo(0, -2); ctx.lineTo(18, 6); ctx.lineTo(0, 14); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#5d3419';
    ctx.fillRect(16, -4, 10, 8);
  } else if (kind === 'meatball') {
    ctx.fillStyle = '#8a5a30';
    ctx.beginPath(); ctx.arc(0, 0, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#a86a3c';
    ctx.beginPath(); ctx.arc(-4, -4, 5, 0, Math.PI * 2); ctx.fill();
  } else if (kind === 'bowl') {
    ctx.fillStyle = '#f5e6c8';
    ctx.beginPath(); ctx.ellipse(0, 2, 17, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#c0392b';
    ctx.beginPath(); ctx.ellipse(0, -3, 17, 6, 0, 0, Math.PI); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.8)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-6, -8); ctx.quadraticCurveTo(-9, -14, -6, -18); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(6, -8); ctx.quadraticCurveTo(9, -14, 6, -18); ctx.stroke();
  }
  ctx.restore();
}

export function slotRects(s) {
  return s.inventory.map((_, i) => [170 + i * 190, 674, 178, 40]);
}

export function drawInventory(ctx, s) {
  ctx.fillStyle = '#160d20';
  ctx.fillRect(0, 668, 1280, 52);
  ctx.fillStyle = '#ffcf6e';
  ctx.font = 'bold 15px Verdana, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('POCKET', 18, 696);
  s.inventory.forEach((id, i) => {
    const [x, y, w, h] = slotRects(s)[i];
    const selected = s.selected === id;
    ctx.fillStyle = selected ? '#3a2a4a' : '#241a30';
    rr(ctx, x, y, w, h, 8); ctx.fill();
    ctx.strokeStyle = selected ? '#ffcf6e' : '#5a4a6a';
    ctx.lineWidth = selected ? 2.5 : 1.5;
    rr(ctx, x, y, w, h, 8); ctx.stroke();
    drawItemIcon(ctx, ITEMS[id].kind, x + 26, y + 20, 34);
    ctx.fillStyle = '#fff3d6';
    ctx.font = '16px Verdana, sans-serif';
    ctx.fillText(ITEMS[id].name, x + 50, y + 26);
  });
}

export function inventoryClick(s, x, y) {
  if (y < 668) return false;
  for (let i = 0; i < s.inventory.length; i++) {
    const [rx, ry, rw, rh] = slotRects(s)[i];
    if (x >= rx && x <= rx + rw && y >= ry && y <= ry + rh) {
      const id = s.inventory[i];
      s.selected = s.selected === id ? null : id;
      return true;
    }
  }
  return false;
}

export function giveItem(s, id) {
  if (!s.inventory.includes(id)) s.inventory.push(id);
}

export function takeItem(s, id) {
  s.inventory = s.inventory.filter((x) => x !== id);
  if (s.selected === id) s.selected = null;
}
