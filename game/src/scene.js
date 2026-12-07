// Painted scene: dusk sky (a narrow band, horizon high), street ground,
// jacaranda tree cropped at the right edge, the noodle cart as the single
// focal point, stove, crate, bench and string lights. All art is drawn
// with canvas shapes; there are no image assets. State-driven extras
// (flames, steam, lantern flare, bellows) read the game flags.

import { W, H, GROUND_Y, PALETTE as P } from './config.js';

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function circle(ctx, x, y, r) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

const STARS = [[90, 40], [210, 26], [330, 55], [470, 30], [600, 48], [760, 28], [900, 60], [1040, 35], [60, 120], [1180, 90]];
const PETALS = [[1120, 200], [1090, 260], [1150, 320], [1050, 380], [1180, 430], [1080, 180], [1130, 480]];

function drawSky(ctx, s) {
  const g = ctx.createLinearGradient(0, 0, 0, GROUND_Y + 40);
  g.addColorStop(0, P.skyTop);
  g.addColorStop(0.55, P.skyMid);
  g.addColorStop(1, P.skyLow);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, GROUND_Y + 40);
  // Small low sun glow, top-left: a glow, never a rival focal point.
  const sg = ctx.createRadialGradient(140, 82, 6, 140, 82, 70);
  sg.addColorStop(0, 'rgba(255, 214, 130, 0.9)');
  sg.addColorStop(1, 'rgba(255, 214, 130, 0)');
  ctx.fillStyle = sg;
  ctx.fillRect(60, 2, 160, 160);
  ctx.fillStyle = '#ffd682';
  circle(ctx, 140, 82, 26);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  for (const [x, y] of STARS) circle(ctx, x, y, 1.6);
  // Distant rooftops along the horizon.
  ctx.fillStyle = '#241533';
  ctx.fillRect(0, 196, 180, 44);
  ctx.beginPath(); ctx.moveTo(0, 196); ctx.lineTo(90, 168); ctx.lineTo(180, 196); ctx.closePath(); ctx.fill();
  ctx.fillRect(980, 202, 300, 38);
  ctx.beginPath(); ctx.moveTo(1010, 202); ctx.lineTo(1090, 176); ctx.lineTo(1170, 202); ctx.closePath(); ctx.fill();
}

function drawGround(ctx) {
  ctx.fillStyle = P.ground;
  ctx.fillRect(0, GROUND_Y, W, H - GROUND_Y);
  ctx.strokeStyle = P.groundLine;
  ctx.lineWidth = 2;
  for (let y = 268; y < H; y += 34) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(74, 54, 44, 0.7)';
  for (let i = 0; i < 9; i++) {
    const x = 60 + i * 150;
    ctx.beginPath(); ctx.moveTo(x, GROUND_Y); ctx.lineTo(x - 120, H); ctx.stroke();
  }
}

function drawTree(ctx, s) {
  // Jacaranda as edge framing only: trunk and canopy cropped by the frame.
  ctx.fillStyle = '#3d2436';
  ctx.fillRect(1222, 60, 46, 560);
  ctx.fillRect(1180, 150, 60, 18);
  ctx.fillStyle = '#7a5aa8';
  circle(ctx, 1270, 80, 115);
  circle(ctx, 1185, 150, 78);
  circle(ctx, 1300, 190, 88);
  ctx.fillStyle = '#8d6cc0';
  circle(ctx, 1245, 45, 70);
  circle(ctx, 1170, 110, 45);
  ctx.fillStyle = '#b48ae0';
  for (const [x, y] of PETALS) {
    ctx.save();
    ctx.translate(x, y + Math.sin(s.time * 0.6 + x) * 4);
    ctx.rotate(0.5);
    ctx.beginPath(); ctx.ellipse(0, 0, 6, 3.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
}

function drawLights(ctx, s) {
  ctx.strokeStyle = '#1c1226';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(905, 215); ctx.quadraticCurveTo(1060, 300, 1225, 235); ctx.closePath();
  ctx.stroke();
  const bulbs = [[950, 238], [1010, 258], [1075, 266], [1140, 258], [1195, 244]];
  for (let i = 0; i < bulbs.length; i++) {
    const [x, y] = bulbs[i];
    const glow = 0.75 + 0.25 * Math.sin(s.time * 2 + i * 1.7);
    ctx.fillStyle = `rgba(255, 207, 110, ${glow})`;
    circle(ctx, x, y + 8, 6);
  }
}

function drawCart(ctx, s) {
  // Awning: wide red/cream stripes across the top of the cart.
  for (let i = 0; i < 9; i++) {
    ctx.fillStyle = i % 2 === 0 ? P.awningRed : P.awningCream;
    const x = 300 + i * 70;
    ctx.beginPath();
    ctx.moveTo(x, 140); ctx.lineTo(x + 70, 140); ctx.lineTo(x + 62, 205); ctx.lineTo(x + 8, 205);
    ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = P.woodDark;
  ctx.fillRect(330, 205, 14, 200);
  ctx.fillRect(900, 205, 14, 200);
  // Counter body: big wood panels, the cart's mass.
  ctx.fillStyle = P.wood;
  rr(ctx, 330, 400, 600, 180, 8); ctx.fill();
  ctx.fillStyle = P.woodDark;
  for (let i = 0; i < 5; i++) ctx.fillRect(360 + i * 118, 420, 6, 140);
  ctx.fillStyle = P.woodLight;
  ctx.fillRect(330, 400, 600, 14);
  // Wheels.
  ctx.fillStyle = '#2a1a12';
  circle(ctx, 400, 585, 26); circle(ctx, 860, 585, 26);
  ctx.fillStyle = P.gold;
  circle(ctx, 400, 585, 8); circle(ctx, 860, 585, 8);
  // Sign board on the counter front, clear of Mak Sari's head.
  ctx.fillStyle = P.awningCream;
  rr(ctx, 470, 432, 300, 46, 6); ctx.fill();
  ctx.fillStyle = P.ink;
  ctx.font = 'bold 28px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('WARUNG SENJA', 620, 464);
  drawLantern(ctx, s);
}

function drawLantern(ctx, s) {
  const flare = s.flags.won ? 1.8 : 1;
  const flick = 0.9 + 0.1 * Math.sin(s.time * 3);
  const g = ctx.createRadialGradient(884, 300, 10, 884, 300, 130 * flare * flick);
  g.addColorStop(0, P.lanternGlow);
  g.addColorStop(1, 'rgba(255, 179, 71, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(884 - 140 * flare, 300 - 140 * flare, 280 * flare, 280 * flare);
  ctx.strokeStyle = '#1c1226';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(884, 232); ctx.lineTo(884, 258); ctx.stroke();
  ctx.fillStyle = P.lantern;
  ctx.beginPath(); ctx.ellipse(884, 300, 34, 42, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#a86a12';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(884, 300, 34, 42, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(852, 300); ctx.lineTo(916, 300); ctx.stroke();
  ctx.fillStyle = '#7a3c00';
  circle(ctx, 884, 262, 6);
}

function drawPot(ctx, s) {
  ctx.fillStyle = '#3c3c46';
  rr(ctx, 388, 330, 108, 66, 10); ctx.fill();
  ctx.fillStyle = '#565664';
  ctx.fillRect(388, 330, 108, 10);
  ctx.fillStyle = '#2a2a32';
  circle(ctx, 398, 362, 5); circle(ctx, 486, 362, 5);
  if (s.flags.stoveLit) {
    ctx.fillStyle = 'rgba(255, 240, 200, 0.85)';
    circle(ctx, 442, 328, 14);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      const x = 420 + i * 22;
      const wob = Math.sin(s.time * 2 + i * 2) * 6;
      ctx.beginPath(); ctx.moveTo(x, 322); ctx.quadraticCurveTo(x + wob, 295, x - wob, 262); ctx.stroke();
    }
  }
}

function drawStove(ctx, s) {
  ctx.fillStyle = '#33333d';
  rr(ctx, 288, 500, 188, 100, 10); ctx.fill();
  ctx.fillStyle = '#1f1f26';
  rr(ctx, 300, 488, 164, 22, 8); ctx.fill();
  ctx.fillStyle = '#0f0f14';
  for (let i = 0; i < 5; i++) circle(ctx, 322 + i * 30, 496, 9);
  if (s.flags.stoveLit) {
    // Big flames: the stove shot's hero element.
    const fl = s.shot === 'stove' ? 1.5 : 1;
    const grad = ctx.createLinearGradient(0, 500, 0, 330);
    grad.addColorStop(0, '#ff7b1c');
    grad.addColorStop(0.6, '#ffb347');
    grad.addColorStop(1, 'rgba(255, 240, 150, 0.9)');
    ctx.fillStyle = grad;
    for (let i = 0; i < 5; i++) {
      const x = 318 + i * 32;
      const hgt = (95 + 35 * Math.sin(s.time * 4 + i * 1.9)) * fl;
      ctx.beginPath();
      ctx.moveTo(x - 15, 500);
      ctx.quadraticCurveTo(x - 18, 500 - hgt * 0.6, x, 500 - hgt);
      ctx.quadraticCurveTo(x + 18, 500 - hgt * 0.6, x + 15, 500);
      ctx.closePath(); ctx.fill();
    }
    const glow = ctx.createRadialGradient(382, 470, 10, 382, 470, 150);
    glow.addColorStop(0, 'rgba(255, 150, 50, 0.28)');
    glow.addColorStop(1, 'rgba(255, 150, 50, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(232, 320, 300, 300);
  }
}

function drawCrate(ctx, s) {
  ctx.fillStyle = '#8a5a30';
  rr(ctx, 940, 520, 105, 82, 6); ctx.fill();
  ctx.fillStyle = '#6d4423';
  ctx.fillRect(940, 556, 105, 8);
  ctx.fillRect(988, 520, 8, 82);
  if (!s.flags.hasBellows) {
    // Bellows resting on the crate until Raka takes them.
    ctx.fillStyle = '#7a3b2e';
    ctx.beginPath(); ctx.moveTo(952, 512); ctx.lineTo(992, 496); ctx.lineTo(1032, 512); ctx.lineTo(992, 524); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#5d3419';
    ctx.fillRect(992, 500, 6, 18);
  }
}

function drawBench(ctx) {
  ctx.fillStyle = '#6d4423';
  ctx.fillRect(1052, 552, 180, 16);
  ctx.fillRect(1064, 568, 12, 74);
  ctx.fillRect(1208, 568, 12, 74);
}

export function drawScene(ctx, s) {
  drawSky(ctx, s);
  drawGround(ctx);
  drawTree(ctx, s);
  drawLights(ctx, s);
  drawBench(ctx);
  drawCrate(ctx, s);
  drawCart(ctx, s);
  drawStove(ctx, s);
  drawPot(ctx, s);
}
