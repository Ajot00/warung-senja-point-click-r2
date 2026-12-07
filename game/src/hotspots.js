// Hotspots: hit-testing, hover labels ("what answers back"), shimmer
// rings that make usable spots obvious in a still frame, and click
// dispatch into the puzzle state machine (walk first, act on arrival).

import { HOTSPOTS } from './config.js';
import { actOn } from './puzzles.js';

export function hotspotAt(x, y) {
  for (const h of HOTSPOTS) {
    const [rx, ry, rw, rh] = h.rect;
    if (x >= rx && x <= rx + rw && y >= ry && y <= ry + rh) return h;
  }
  return null;
}

export function hotspotLabel(h, s) {
  if (!h) return 'Walk here';
  switch (h.id) {
    case 'sari': return 'Talk to Mak Sari';
    case 'stove': return s.flags.stoveLit ? 'Look at the stove' : (s.flags.hasBellows ? 'Use bellows on the stove' : 'Look at the cold stove');
    case 'pot': return s.flags.stoveLit ? 'Ask Mak Sari for the bowl' : 'Look at the broth pot';
    case 'crate': return s.flags.hasBellows ? 'Look at the crate' : 'Search the crate';
    case 'cat': return s.flags.catFed ? 'Si Kuning is asleep' : 'Look at Si Kuning';
    case 'lantern': return 'Look at the lantern';
    case 'darto': return s.flags.hasBowl ? 'Give the bowl to Pak Darto' : 'Talk to Pak Darto';
    default: return 'Walk here';
  }
}

export function drawShimmer(ctx, s) {
  const pulse = 0.55 + 0.3 * Math.sin(s.time * 2.4);
  for (const h of HOTSPOTS) {
    const [cx, cy, r] = h.ring;
    const bright = (h.id === 'lantern' || h.id === 'stove' || h.id === 'cat') ? 1 : 0.55;
    ctx.strokeStyle = `rgba(255, 207, 110, ${pulse * bright})`;
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 8]);
    ctx.beginPath();
    ctx.arc(cx, cy, r + Math.sin(s.time * 2.4) * 3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  if (s.hover) {
    const [cx, cy, r] = s.hover.ring;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy, r + 5, 0, Math.PI * 2); ctx.stroke();
  }
}

// A click starts Raka walking to the spot; the action fires the moment he
// arrives, so walking and using answer at once.
export function clickAt(s, x, y) {
  const h = hotspotAt(x, y);
  if (h) {
    s.raka.targetX = h.walkX;
    s.raka.walking = true;
    s.pending = { kind: 'hotspot', id: h.id };
    return;
  }
  if (y > 240) {
    s.raka.targetX = x;
    s.raka.walking = true;
    s.pending = null;
  }
}

export function arrive(s) {
  if (!s.pending) return;
  const p = s.pending;
  s.pending = null;
  if (p.kind === 'hotspot') actOn(s, p.id);
}
