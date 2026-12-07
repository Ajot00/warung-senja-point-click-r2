// Puzzle chain: the five story steps, in order, with funny specific
// fallback lines for wrong combinations (never silent). Flags: stoveLit,
// catFed, hasMeatball, hasBowl, won, hasBellows. An action that needs an
// item works when the item is selected OR simply carried, so plain clicking
// solves the game and selecting is a bonus, not a gate.

import { LINES, say, sariMemoryLine } from './dialogue.js';
import { giveItem, takeItem } from './inventory.js';
import { playSound } from './audio.js';

export function actOn(s, id) {
  const has = (item) => s.inventory.includes(item);
  switch (id) {
    case 'sari':
      say(s, sariMemoryLine(s));
      playSound(s, 'talk');
      break;
    case 'crate':
      if (!s.flags.hasBellows) {
        s.flags.hasBellows = true;
        giveItem(s, 'bellows');
        say(s, LINES.bellowsFound);
        playSound(s, 'pickup');
      } else {
        say(s, LINES.crateEmpty);
        playSound(s, 'talk');
      }
      break;
    case 'stove':
      if (s.flags.stoveLit) {
        say(s, LINES.stoveLit);
      } else if (has('bellows')) {
        s.flags.stoveLit = true;
        say(s, LINES.stoveLit);
        playSound(s, 'whoosh');
      } else {
        say(s, LINES.stoveCold);
        playSound(s, 'talk');
      }
      break;
    case 'cat':
      if (s.flags.catFed) {
        say(s, LINES.catAsleep);
        playSound(s, 'purr');
      } else if (has('fish')) {
        s.flags.catFed = true;
        takeItem(s, 'fish');
        giveItem(s, 'meatball');
        s.flags.hasMeatball = true;
        say(s, LINES.catFed);
        playSound(s, 'meow');
      } else {
        say(s, LINES.catGuards);
        playSound(s, 'talk');
      }
      break;
    case 'pot':
      if (!s.flags.stoveLit) {
        say(s, LINES.potCold);
      } else if (!s.flags.hasMeatball) {
        say(s, LINES.potNoMeatball);
      } else if (!s.flags.hasBowl) {
        s.flags.hasBowl = true;
        takeItem(s, 'meatball');
        s.flags.hasMeatball = false;
        giveItem(s, 'bowl');
        say(s, LINES.bowlReady);
        playSound(s, 'pickup');
      } else {
        say(s, LINES.bowlReady);
      }
      playSound(s, 'talk');
      break;
    case 'darto':
      if (s.flags.hasBowl) {
        takeItem(s, 'bowl');
        s.flags.hasBowl = false;
        s.flags.won = true;
        playSound(s, 'win');
      } else if (s.flags.hasMeatball || s.flags.stoveLit) {
        say(s, LINES.dartoNoBowl);
        playSound(s, 'talk');
      } else {
        say(s, LINES.dartoWaits);
        playSound(s, 'talk');
      }
      break;
    case 'lantern':
      say(s, LINES.lantern);
      playSound(s, 'talk');
      break;
    default:
      say(s, LINES.wrongCombo);
      break;
  }
}

// Using a selected item on a hotspot: the right pair runs the same action
// as clicking the hotspot; the wrong pair gets its own line.
export function useItemOn(s, item, hotspotId) {
  if (item === 'bellows' && hotspotId === 'stove') { actOn(s, 'stove'); return; }
  if (item === 'fish' && hotspotId === 'cat') { actOn(s, 'cat'); return; }
  if (item === 'bowl' && hotspotId === 'darto') { actOn(s, 'darto'); return; }
  if (item === 'meatball' && hotspotId === 'pot') { actOn(s, 'pot'); return; }
  say(s, LINES.wrongCombo);
}

// The "?" hint button names the next step, so nobody is ever stuck.
export function nextHint(s) {
  if (!s.flags.hasBellows) return 'Search the crate for the bellows.';
  if (!s.flags.stoveLit) return 'Use the bellows on the cold stove.';
  if (!s.flags.catFed) return 'Give the dried fish to Si Kuning.';
  if (!s.flags.hasBowl) return 'Ask Mak Sari at the broth pot for the bowl.';
  if (!s.flags.won) return 'Take the steaming bowl to Pak Darto.';
  return 'The night can begin. Play again?';
}
