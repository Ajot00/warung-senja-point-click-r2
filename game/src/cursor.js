// Custom cursor: the native pointer is hidden over the canvas and this
// module draws the replacement — a small amber pointer plus a label pill
// that names what the click will do ("Talk to Mak Sari", "Walk here").
// The label is the criterion-3 evidence, so it is drawn in every shot.

import { hotspotLabel } from './hotspots.js';

export function drawCursor(ctx, s) {
  const c = s.cursor;
  if (!c.visible) return;
  const label = c.label || hotspotLabel(s.hover, s);
  // Label pill above the pointer.
  ctx.font = 'bold 16px Verdana, sans-serif';
  const w = ctx.measureText(label).width + 24;
  const lx = Math.min(Math.max(c.x - w / 2, 8), 1280 - w - 8);
  const ly = c.y - 52;
  ctx.fillStyle = 'rgba(20, 12, 32, 0.95)';
  ctx.beginPath();
  ctx.roundRect(lx, ly, w, 30, 8);
  ctx.fill();
  ctx.strokeStyle = '#ffcf6e';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(lx, ly, w, 30, 8);
  ctx.stroke();
  ctx.fillStyle = '#ffcf6e';
  ctx.textAlign = 'center';
  ctx.fillText(label, lx + w / 2, ly + 21);
  // Amber pointer arrow.
  ctx.fillStyle = '#ffcf6e';
  ctx.strokeStyle = '#1c1226';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(c.x, c.y);
  ctx.lineTo(c.x + 18, c.y + 6);
  ctx.lineTo(c.x + 11, c.y + 12);
  ctx.lineTo(c.x + 16, c.y + 22);
  ctx.lineTo(c.x + 11, c.y + 24);
  ctx.lineTo(c.x + 6, c.y + 14);
  ctx.lineTo(c.x, c.y + 20);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.textAlign = 'left';
}
