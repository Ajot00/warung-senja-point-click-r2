// Shared constants for Warung Senja: canvas size, palette, hotspot geometry
// and item definitions. Every other module reads from here so the scene,
// characters and HUD all agree on one layout. Framing rule (round 2):
// horizon high, sky a narrow band, cart and characters large and filling
// the 1280x720 frame; the cart is the single focal point.

export const W = 1280;
export const H = 720;
export const GROUND_Y = 240;
export const FEET_Y = 655;

export const PALETTE = {
  skyTop: '#2b1b4d',
  skyMid: '#6b2d5e',
  skyLow: '#e2703a',
  ground: '#3a2a24',
  groundLine: '#4a362c',
  wood: '#7a4a28',
  woodDark: '#5d3419',
  woodLight: '#9a6538',
  awningRed: '#c0392b',
  awningCream: '#f5e6c8',
  lantern: '#ffb347',
  lanternGlow: 'rgba(255, 179, 71, 0.35)',
  teal: '#2e8b8b',
  tealDark: '#1f5f5f',
  scarf: '#e26a8d',
  apron: '#f5e6c8',
  catOrange: '#e08a3c',
  dartoBlue: '#3a5a8c',
  ink: '#1c1226',
  paper: '#fff3d6',
  gold: '#ffcf6e',
};

export const ITEMS = {
  ticket: { name: 'Bus ticket', kind: 'ticket' },
  fish: { name: 'Dried fish', kind: 'fish' },
  bellows: { name: 'Bellows', kind: 'bellows' },
  meatball: { name: 'Meatball', kind: 'meatball' },
  bowl: { name: 'Steaming bowl', kind: 'bowl' },
};

// Hotspots: id, hit rectangle, where Raka walks to, shimmer centre/radius.
export const HOTSPOTS = [
  { id: 'lantern', rect: [838, 252, 92, 98], walkX: 820, ring: [884, 300, 52] },
  { id: 'stove', rect: [283, 462, 198, 148], walkX: 380, ring: [382, 535, 62] },
  { id: 'pot', rect: [383, 312, 118, 92], walkX: 430, ring: [442, 358, 48] },
  { id: 'crate', rect: [933, 502, 122, 102], walkX: 950, ring: [994, 552, 46] },
  { id: 'cat', rect: [942, 418, 136, 118], walkX: 950, ring: [1010, 472, 56] },
  { id: 'sari', rect: [572, 182, 148, 228], walkX: 560, ring: [646, 295, 60] },
  { id: 'darto', rect: [1048, 412, 188, 238], walkX: 1055, ring: [1142, 530, 64] },
];

export function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}
