// Screenshot staging: each ?shot= value puts the game into the exact
// story beat its screenshot must show — flags, inventory, dialogue,
// Raka's position, cursor placement and camera zoom — then paints twice
// and raises window.__shotReady. The shots are real renders of the
// game's own code, and each shot's inventory matches its story beat:
// the stove shot carries bellows, never the meatball (earned only after
// the cat is fed).

import { LINES, sayInstant } from './dialogue.js';
import { drawFrame } from './render.js';

const STAGES = {
  cover: {
    flags: {},
    inventory: ['ticket', 'fish'],
    line: LINES.debt,
    rakaX: 300,
    cursor: { x: 700, y: 320, label: 'Talk to Mak Sari' },
    zoom: null,
  },
  stove: {
    flags: { hasBellows: true, stoveLit: true },
    inventory: ['ticket', 'fish', 'bellows'],
    line: LINES.stoveLitShot,
    rakaX: 470,
    cursor: { x: 382, y: 520, label: 'Use bellows on the stove' },
    zoom: { scale: 1.18, fx: 400, fy: 480 },
  },
  cat: {
    flags: { catFed: true, hasMeatball: true, hasBellows: true, stoveLit: true },
    inventory: ['ticket', 'bellows', 'meatball'],
    line: LINES.catFed,
    rakaX: 860,
    cursor: { x: 1010, y: 470, label: 'Si Kuning is asleep' },
    zoom: { scale: 1.22, fx: 1000, fy: 500 },
  },
  win: {
    flags: { won: true, catFed: true, stoveLit: true, hasBellows: true },
    inventory: ['ticket', 'bellows'],
    line: null,
    rakaX: 1000,
    cursor: { x: 640, y: 478, label: 'Play again' },
    zoom: null,
  },
};

export function stageShot(ctx, s, name) {
  const stage = STAGES[name];
  if (!stage) return false;
  s.shot = name;
  s.time = 1.2;
  s.flags = { stoveLit: false, catFed: false, hasMeatball: false, hasBowl: false, won: false, hasBellows: false, ...stage.flags };
  s.inventory = [...stage.inventory];
  s.selected = null;
  s.pending = null;
  s.hintText = null;
  s.raka.x = stage.rakaX;
  s.raka.targetX = stage.rakaX;
  s.raka.walking = name === 'cover';
  s.raka.phase = 1.1;
  s.zoom = stage.zoom;
  s.cursor = { ...stage.cursor, visible: true };
  s.hover = null;
  if (stage.line) sayInstant(s, stage.line);
  else s.dialogue = null;
  drawFrame(ctx, s);
  drawFrame(ctx, s);
  window.__shotReady = true;
  return true;
}
