// Characters, drawn large and silhouette-readable so each one reads at
// 300px wide: Raka the courier (cap, satchel, teal jacket), Mak Sari fully
// visible behind the counter (headscarf, shoulders, apron, ladle), Si Kuning
// the orange cat on the crate, and Pak Darto the watchman on the bench.

import { FEET_Y, PALETTE as P } from './config.js';

function circle(ctx, x, y, r) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function drawRaka(ctx, s) {
  const x = s.raka.x;
  const feet = FEET_Y;
  const step = s.raka.walking ? Math.sin(s.raka.phase) * 14 : 0;
  const bob = s.raka.walking ? Math.abs(Math.sin(s.raka.phase)) * 4 : 0;
  const top = feet - 195 + bob;
  // Legs.
  ctx.fillStyle = '#2c2c38';
  ctx.fillRect(x - 16 + step, feet - 62, 13, 62);
  ctx.fillRect(x + 3 - step, feet - 62, 13, 62);
  ctx.fillStyle = '#1c1226';
  ctx.fillRect(x - 18 + step, feet - 10, 17, 10);
  ctx.fillRect(x + 1 - step, feet - 10, 17, 10);
  // Teal jacket, big and readable.
  ctx.fillStyle = P.teal;
  rr(ctx, x - 34, top + 62, 68, 78, 14); ctx.fill();
  ctx.fillStyle = P.tealDark;
  ctx.fillRect(x - 34, top + 62, 68, 10);
  ctx.fillStyle = '#ffd682';
  ctx.fillRect(x - 3, top + 66, 6, 70);
  // Satchel strap + bag.
  ctx.strokeStyle = '#5d3419';
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(x - 30, top + 68); ctx.lineTo(x + 30, top + 132); ctx.stroke();
  ctx.fillStyle = '#8a5a30';
  rr(ctx, x + 16, top + 108, 34, 30, 5); ctx.fill();
  // Arms.
  ctx.fillStyle = P.tealDark;
  rr(ctx, x - 44, top + 68, 14, 58, 7); ctx.fill();
  rr(ctx, x + 30, top + 68, 14, 58, 7); ctx.fill();
  // Head + courier cap.
  ctx.fillStyle = '#e8b98a';
  circle(ctx, x, top + 32, 26);
  ctx.fillStyle = P.tealDark;
  ctx.beginPath(); ctx.arc(x, top + 28, 27, Math.PI, 0); ctx.fill();
  ctx.fillRect(x - 27, top + 22, 54, 8);
  ctx.fillStyle = P.tealDark;
  ctx.fillRect(x - 26, top + 8, 52, 6);
  ctx.fillStyle = '#1c1226';
  circle(ctx, x - 9, top + 34, 2.5); circle(ctx, x + 9, top + 34, 2.5);
  ctx.strokeStyle = '#7a3b2e';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x, top + 42, 8, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
}

export function drawMakSari(ctx, s) {
  const x = 646;
  const top = 192;
  // Shoulders + apron, fully visible above the counter top (y 400).
  ctx.fillStyle = '#7a4a6e';
  rr(ctx, x - 62, top + 82, 124, 118, 22); ctx.fill();
  ctx.fillStyle = P.apron;
  rr(ctx, x - 40, top + 108, 80, 92, 10); ctx.fill();
  ctx.fillStyle = P.scarf;
  ctx.fillRect(x - 40, top + 108, 80, 8);
  // Arms: one resting on the counter, one holding the ladle.
  ctx.fillStyle = '#7a4a6e';
  rr(ctx, x - 74, top + 88, 18, 72, 9); ctx.fill();
  rr(ctx, x + 56, top + 88, 18, 72, 9); ctx.fill();
  // Ladle in her right hand, dipping toward the pot side.
  ctx.strokeStyle = '#c8c8d0';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(x + 66, top + 150); ctx.lineTo(x + 92, top + 178); ctx.stroke();
  ctx.fillStyle = '#8a8a96';
  ctx.beginPath(); ctx.ellipse(x + 96, top + 184, 12, 8, 0.3, 0, Math.PI * 2); ctx.fill();
  // Head + pink headscarf, large.
  ctx.fillStyle = '#e8b98a';
  circle(ctx, x, top + 42, 34);
  ctx.fillStyle = P.scarf;
  ctx.beginPath(); ctx.arc(x, top + 36, 38, Math.PI * 0.95, Math.PI * 2.05); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - 38, top + 30); ctx.quadraticCurveTo(x - 52, top + 90, x - 30, top + 96); ctx.lineTo(x - 18, top + 60); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + 38, top + 30); ctx.quadraticCurveTo(x + 52, top + 90, x + 30, top + 96); ctx.lineTo(x + 18, top + 60); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#1c1226';
  circle(ctx, x - 12, top + 44, 3); circle(ctx, x + 12, top + 44, 3);
  ctx.strokeStyle = '#7a3b2e';
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(x, top + 56, 10, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  // A warm cheek blush so she reads as a person, not a blob.
  ctx.fillStyle = 'rgba(226, 106, 141, 0.5)';
  circle(ctx, x - 20, top + 54, 5); circle(ctx, x + 20, top + 54, 5);
}

export function drawCat(ctx, s) {
  const scale = s.shot === 'cat' ? 1.55 : 1;
  const cx = 992;
  const cy = 520;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.translate(-cx, -cy);
  if (s.flags.catFed) {
    // Curled up asleep: a big orange loaf with a tail ring and one ear.
    ctx.fillStyle = P.catOrange;
    ctx.beginPath(); ctx.ellipse(cx, cy - 22, 52, 30, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + 34, cy - 40, 24, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#c96f2a';
    ctx.beginPath(); ctx.moveTo(cx + 18, cy - 58); ctx.lineTo(cx + 26, cy - 78); ctx.lineTo(cx + 36, cy - 60); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx + 40, cy - 60); ctx.lineTo(cx + 50, cy - 78); ctx.lineTo(cx + 56, cy - 58); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#8a4a12';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx + 34, cy - 40, 24, 0.4, 2.4); ctx.stroke();
    ctx.fillStyle = '#1c1226';
    ctx.beginPath(); ctx.arc(cx + 26, cy - 42, 2, 0, Math.PI * 2); ctx.fill();
    // Sleep puffs.
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    const puff = 3 + Math.sin(s.time * 1.5) * 2;
    circle(ctx, cx + 62, cy - 48, puff);
  } else {
    // Sitting upright, guarding, tail curled around the crate edge.
    ctx.fillStyle = P.catOrange;
    ctx.beginPath(); ctx.ellipse(cx, cy - 34, 34, 44, 0, 0, Math.PI * 2); ctx.fill();
    circle(ctx, cx, cy - 92, 26);
    ctx.beginPath(); ctx.moveTo(cx - 20, cy - 108); ctx.lineTo(cx - 26, cy - 132); ctx.lineTo(cx - 8, cy - 114); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx + 20, cy - 108); ctx.lineTo(cx + 26, cy - 132); ctx.lineTo(cx + 8, cy - 114); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#f5c98a';
    ctx.beginPath(); ctx.moveTo(cx - 18, cy - 106); ctx.lineTo(cx - 22, cy - 122); ctx.lineTo(cx - 10, cy - 110); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(cx + 18, cy - 106); ctx.lineTo(cx + 22, cy - 122); ctx.lineTo(cx + 10, cy - 110); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#c96f2a';
    ctx.fillRect(cx - 26, cy - 66, 10, 26);
    ctx.fillRect(cx - 6, cy - 66, 10, 26);
    ctx.fillRect(cx + 14, cy - 66, 10, 26);
    // Tail.
    ctx.strokeStyle = P.catOrange;
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx + 30, cy - 8); ctx.quadraticCurveTo(cx + 62, cy - 6, cx + 58, cy - 34); ctx.stroke();
    ctx.fillStyle = '#1c1226';
    circle(ctx, cx - 9, cy - 94, 3); circle(ctx, cx + 9, cy - 94, 3);
    ctx.fillStyle = '#8a4a12';
    ctx.beginPath(); ctx.moveTo(cx - 4, cy - 84); ctx.lineTo(cx + 4, cy - 84); ctx.lineTo(cx, cy - 78); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

export function drawDarto(ctx, s) {
  const x = 1130;
  const seat = 552;
  // Legs stretched out on the bench, boots at the floor line.
  ctx.fillStyle = '#2c3242';
  ctx.fillRect(x - 52, seat + 8, 20, 84);
  ctx.fillRect(x + 28, seat + 8, 20, 84);
  ctx.fillStyle = '#1c1226';
  ctx.fillRect(x - 56, FEET_Y - 12, 28, 12);
  ctx.fillRect(x + 24, FEET_Y - 12, 28, 12);
  // Big blue watchman torso.
  ctx.fillStyle = P.dartoBlue;
  rr(ctx, x - 58, seat - 128, 116, 140, 20); ctx.fill();
  ctx.fillStyle = '#2c4a72';
  ctx.fillRect(x - 58, seat - 128, 116, 12);
  ctx.fillStyle = P.gold;
  circle(ctx, x - 30, seat - 84, 7);
  // Baton across the lap.
  ctx.strokeStyle = '#5d3419';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 48, seat + 2); ctx.lineTo(x + 52, seat - 14); ctx.stroke();
  // Arms.
  ctx.fillStyle = '#2c4a72';
  rr(ctx, x - 70, seat - 118, 16, 66, 8); ctx.fill();
  rr(ctx, x + 54, seat - 118, 16, 66, 8); ctx.fill();
  // Head + watchman cap.
  ctx.fillStyle = '#c98f5f';
  circle(ctx, x, seat - 156, 30);
  ctx.fillStyle = '#2c4a72';
  ctx.beginPath(); ctx.arc(x, seat - 162, 31, Math.PI, 0); ctx.fill();
  ctx.fillRect(x - 31, seat - 166, 62, 8);
  ctx.fillStyle = '#1c1226';
  circle(ctx, x - 11, seat - 154, 3); circle(ctx, x + 11, seat - 154, 3);
  ctx.strokeStyle = '#5d2a1a';
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(x, seat - 142, 12, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.fillStyle = '#e8e8e8';
  ctx.beginPath(); ctx.arc(x, seat - 138, 12, 0.15 * Math.PI, 0.85 * Math.PI); ctx.lineTo(x - 12, seat - 138); ctx.lineTo(x + 12, seat - 138); ctx.closePath(); ctx.fill();
  if (s.flags.won) {
    // Eating the served bowl: bowl in both hands, steam rising.
    ctx.fillStyle = '#f5e6c8';
    ctx.beginPath(); ctx.ellipse(x, seat - 52, 26, 14, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#c0392b';
    ctx.beginPath(); ctx.ellipse(x, seat - 60, 26, 8, 0, 0, Math.PI); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.6)';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(x - 8, seat - 62); ctx.quadraticCurveTo(x - 14, seat - 84, x - 6, seat - 100); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 8, seat - 62); ctx.quadraticCurveTo(x + 14, seat - 84, x + 6, seat - 100); ctx.stroke();
  }
}
