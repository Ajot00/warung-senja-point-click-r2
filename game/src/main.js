// Boot + game loop: builds the state, wires mouse input, runs the
// fixed-step-ish render loop, and stages ?shot= screenshots. Clicking
// always answers at once: Raka walks to the spot and the action fires
// on arrival. No network, no storage, no build step.

import { W, H } from './config.js';
import { drawFrame, buttonRects } from './render.js';
import { hotspotAt, hotspotLabel, clickAt, arrive } from './hotspots.js';
import { LINES, say, sayInstant, updateDialogue } from './dialogue.js';
import { inventoryClick } from './inventory.js';
import { useItemOn, nextHint } from './puzzles.js';
import { playSound, unlockAudio } from './audio.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

export function freshState() {
  return {
    time: 0,
    shot: null,
    flags: { stoveLit: false, catFed: false, hasMeatball: false, hasBowl: false, won: false, hasBellows: false },
    inventory: ['ticket', 'fish'],
    selected: null,
    dialogue: null,
    raka: { x: 240, targetX: 240, walking: false, phase: 0 },
    pending: null,
    hover: null,
    cursor: { x: 640, y: 360, visible: false, label: null },
    muted: false,
    hintText: null,
    hintTimer: 0,
    zoom: null,
  };
}

const s = freshState();
sayInstant(s, LINES.debt);
window.__shotReady = false;
window.__warung = s;

function canvasPos(e) {
  const r = canvas.getBoundingClientRect();
  return [(e.clientX - r.left) * (W / r.width), (e.clientY - r.top) * (H / r.height)];
}

function inRect(x, y, rect) {
  return x >= rect[0] && x <= rect[0] + rect[2] && y >= rect[1] && y <= rect[1] + rect[3];
}

canvas.addEventListener('mousemove', (e) => {
  const [x, y] = canvasPos(e);
  s.cursor.x = x;
  s.cursor.y = y;
  s.cursor.visible = true;
  s.hover = hotspotAt(x, y);
  s.cursor.label = hotspotLabel(s.hover, s);
});

canvas.addEventListener('mouseleave', () => {
  s.cursor.visible = false;
  s.hover = null;
});

canvas.addEventListener('click', (e) => {
  unlockAudio();
  const [x, y] = canvasPos(e);
  const b = buttonRects();
  if (s.flags.won && inRect(x, y, b.playAgain)) {
    const keepMuted = s.muted;
    Object.assign(s, freshState());
    s.muted = keepMuted;
    sayInstant(s, LINES.debt);
    playSound(s, 'click');
    return;
  }
  if (inRect(x, y, b.sound)) {
    s.muted = !s.muted;
    playSound(s, 'click');
    return;
  }
  if (inRect(x, y, b.hint)) {
    s.hintText = nextHint(s);
    s.hintTimer = 6;
    playSound(s, 'click');
    return;
  }
  if (inventoryClick(s, x, y)) {
    playSound(s, 'click');
    return;
  }
  const h = hotspotAt(x, y);
  if (h && s.selected) {
    const item = s.selected;
    s.selected = null;
    s.raka.targetX = h.walkX;
    s.raka.walking = true;
    s.pending = { kind: 'use', item, hotspot: h.id };
    playSound(s, 'click');
    return;
  }
  playSound(s, 'click');
  clickAt(s, x, y);
});

function step(dt) {
  s.time += dt;
  if (s.hintTimer > 0) {
    s.hintTimer -= dt;
    if (s.hintTimer <= 0) s.hintText = null;
  }
  updateDialogue(s, dt);
  if (s.raka.walking) {
    const dx = s.raka.targetX - s.raka.x;
    const speed = 520;
    const move = Math.sign(dx) * Math.min(Math.abs(dx), speed * dt);
    s.raka.x += move;
    s.raka.phase += dt * 11;
    if (Math.abs(s.raka.targetX - s.raka.x) < 3) {
      s.raka.x = s.raka.targetX;
      s.raka.walking = false;
      if (s.pending && s.pending.kind === 'use') {
        const p = s.pending;
        s.pending = null;
        useItemOn(s, p.item, p.hotspot);
      } else {
        arrive(s);
      }
    }
  }
}

let last = performance.now();
function loop(now) {
  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  if (!s.shot) step(dt);
  drawFrame(ctx, s);
  requestAnimationFrame(loop);
}

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot) {
  stageShot(ctx, s, shot);
} else {
  requestAnimationFrame(loop);
}
