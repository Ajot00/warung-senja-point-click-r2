// HUD and frame assembly: title, objective, Sound / Hint buttons, win
// banner, and the draw order — scene, characters, shimmer, then the HUD,
// dialogue, inventory and cursor on top. A per-shot camera zoom (scene
// only, never the HUD) lets the staged shots focus their region.

import { W } from './config.js';
import { drawScene } from './scene.js';
import { drawRaka, drawMakSari, drawCat, drawDarto } from './characters.js';
import { drawShimmer } from './hotspots.js';
import { drawDialogue } from './dialogue.js';
import { drawInventory } from './inventory.js';
import { drawCursor } from './cursor.js';
import { nextHint } from './puzzles.js';

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function buttonRects() {
  return {
    sound: [1090, 16, 78, 40],
    hint: [1178, 16, 82, 40],
    playAgain: [540, 452, 200, 52],
  };
}

function drawTitle(ctx, s) {
  ctx.fillStyle = 'rgba(20, 12, 32, 0.85)';
  rr(ctx, 16, 14, 300, 66, 10); ctx.fill();
  ctx.strokeStyle = '#ffcf6e';
  ctx.lineWidth = 2;
  rr(ctx, 16, 14, 300, 66, 10); ctx.stroke();
  ctx.fillStyle = '#ffcf6e';
  ctx.font = 'bold 30px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('WARUNG SENJA', 30, 46);
  ctx.fillStyle = '#d8c8a8';
  ctx.font = 'italic 15px Georgia, serif';
  ctx.fillText('a dusk noodle cart', 30, 68);
}

function drawTopRight(ctx, s) {
  const b = buttonRects();
  ctx.fillStyle = 'rgba(20, 12, 32, 0.85)';
  rr(ctx, 560, 16, 510, 40, 10); ctx.fill();
  ctx.strokeStyle = '#ffcf6e';
  ctx.lineWidth = 1.5;
  rr(ctx, 560, 16, 510, 40, 10); ctx.stroke();
  ctx.fillStyle = '#fff3d6';
  ctx.font = '16px Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Serve the last bowl before the lantern burns out', 815, 42);
  for (const [key, label] of [['sound', s.muted ? 'Muted' : 'Sound'], ['hint', 'Hint ?']]) {
    const [x, y, w, h] = b[key];
    ctx.fillStyle = 'rgba(20, 12, 32, 0.85)';
    rr(ctx, x, y, w, h, 8); ctx.fill();
    ctx.strokeStyle = '#ffcf6e';
    rr(ctx, x, y, w, h, 8); ctx.stroke();
    ctx.fillStyle = '#ffcf6e';
    ctx.font = 'bold 15px Verdana, sans-serif';
    ctx.fillText(label, x + w / 2, y + 26);
  }
  ctx.textAlign = 'left';
}

function drawWinBanner(ctx, s) {
  ctx.fillStyle = 'rgba(20, 12, 32, 0.55)';
  ctx.fillRect(0, 0, W, 720);
  ctx.fillStyle = 'rgba(20, 12, 32, 0.95)';
  rr(ctx, 290, 250, 700, 180, 14); ctx.fill();
  ctx.strokeStyle = '#ffcf6e';
  ctx.lineWidth = 3;
  rr(ctx, 290, 250, 700, 180, 14); ctx.stroke();
  ctx.fillStyle = '#ffcf6e';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('WARUNG SENJA', 640, 308);
  ctx.fillStyle = '#fff3d6';
  ctx.font = '22px Verdana, sans-serif';
  ctx.fillText('Last bowl served. The night can begin.', 640, 352);
  ctx.font = '16px Verdana, sans-serif';
  ctx.fillStyle = '#d8c8a8';
  ctx.fillText('Mak Sari remembers. So does Si Kuning, probably.', 640, 388);
  const [x, y, w, h] = buttonRects().playAgain;
  ctx.fillStyle = '#ffcf6e';
  rr(ctx, x, y, w, h, 10); ctx.fill();
  ctx.fillStyle = '#1c1226';
  ctx.font = 'bold 20px Verdana, sans-serif';
  ctx.fillText('Play again', x + w / 2, y + 34);
  ctx.textAlign = 'left';
}

export function drawFrame(ctx, s) {
  ctx.clearRect(0, 0, W, 720);
  // Scene layer, optionally zoomed toward the staged region.
  ctx.save();
  if (s.zoom && s.zoom.scale > 1) {
    ctx.translate(s.zoom.fx, s.zoom.fy);
    ctx.scale(s.zoom.scale, s.zoom.scale);
    ctx.translate(-s.zoom.fx, -s.zoom.fy);
  }
  drawScene(ctx, s);
  drawMakSari(ctx, s);
  drawCat(ctx, s);
  drawDarto(ctx, s);
  drawRaka(ctx, s);
  drawShimmer(ctx, s);
  ctx.restore();
  // HUD layer, never zoomed: always legible.
  drawTitle(ctx, s);
  drawTopRight(ctx, s);
  if (s.hintText) {
    ctx.fillStyle = 'rgba(20, 12, 32, 0.95)';
    rr(ctx, 330, 66, 620, 40, 8); ctx.fill();
    ctx.strokeStyle = '#ffcf6e';
    ctx.lineWidth = 1.5;
    rr(ctx, 330, 66, 620, 40, 8); ctx.stroke();
    ctx.fillStyle = '#ffcf6e';
    ctx.font = 'bold 17px Verdana, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Hint: ' + s.hintText, 640, 92);
    ctx.textAlign = 'left';
  }
  drawDialogue(ctx, s);
  drawInventory(ctx, s);
  if (s.flags.won) drawWinBanner(ctx, s);
  drawCursor(ctx, s);
}
