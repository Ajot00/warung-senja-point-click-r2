// Dialogue: every line the game speaks, the typewriter box, and Mak
// Sari's memory — her lines change after the stove is lit, after the cat
// is fed, and after the debt is worked off.

export const LINES = {
  debt: { who: 'Mak Sari', text: "Raka! Yesterday's bowl — two thousand. You still owe me." },
  stoveCold: { who: 'Raka', text: 'The charcoal is cold. I need something to fan it with.' },
  bellowsFound: { who: 'Raka', text: 'Bellows! Now I can wake the stove.' },
  stoveLit: { who: 'Mak Sari', text: 'There it is — the broth sings again. You may yet eat tonight.' },
  stoveLitShot: { who: 'Raka', text: 'The charcoal catches. The broth sings again.' },
  catGuards: { who: 'Raka', text: 'Si Kuning guards the meatball. He wants something fishy.' },
  catFed: { who: 'Mak Sari', text: 'Si Kuning dreams of fish now. He will steal no more.' },
  catAsleep: { who: 'Raka', text: 'Si Kuning dreams of fish. He will steal no more.' },
  bowlReady: { who: 'Mak Sari', text: 'Debt worked off, Raka. Take it to Pak Darto while it is hot.' },
  potCold: { who: 'Mak Sari', text: 'No fire, no bowl. Wake the stove first, Raka.' },
  potNoMeatball: { who: 'Mak Sari', text: 'The broth needs its last meatball. Si Kuning has it.' },
  dartoWaits: { who: 'Pak Darto', text: 'My round starts soon, Raka. One bowl and I am gone.' },
  dartoNoBowl: { who: 'Pak Darto', text: 'Empty hands, empty belly. Bring the bowl when it is ready.' },
  lantern: { who: 'Raka', text: 'The lantern is the last light on this street. It stays lit tonight.' },
  crateEmpty: { who: 'Raka', text: 'Just old rope and a sleepy smell of fish in here.' },
  wrongCombo: { who: 'Raka', text: 'That does not go there. Mak Sari is watching, by the way.' },
};

export function say(s, line) {
  s.dialogue = { who: line.who, text: line.text, shown: 0 };
}

export function sayInstant(s, line) {
  s.dialogue = { who: line.who, text: line.text, shown: line.text.length };
}

// Mak Sari remembers: her greeting changes with the flags.
export function sariMemoryLine(s) {
  if (s.flags.hasBowl) return LINES.bowlReady;
  if (s.flags.catFed) return { who: 'Mak Sari', text: 'You fed that thief? Ha! Maybe you are good for something, Raka.' };
  if (s.flags.stoveLit) return LINES.stoveLit;
  return LINES.debt;
}

export function updateDialogue(s, dt) {
  if (!s.dialogue) return;
  if (s.dialogue.shown < s.dialogue.text.length) {
    s.dialogue.shown = Math.min(s.dialogue.text.length, s.dialogue.shown + dt * 55);
  }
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

export function drawDialogue(ctx, s) {
  if (!s.dialogue) return;
  const x = 200, y = 582, w = 880, h = 83;
  ctx.fillStyle = 'rgba(20, 12, 32, 0.92)';
  rr(ctx, x, y, w, h, 10); ctx.fill();
  ctx.strokeStyle = '#ffcf6e';
  ctx.lineWidth = 2;
  rr(ctx, x, y, w, h, 10); ctx.stroke();
  ctx.fillStyle = '#ffcf6e';
  ctx.font = 'bold 19px Verdana, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(s.dialogue.who, x + 22, y + 28);
  ctx.fillStyle = '#fff3d6';
  ctx.font = '20px Verdana, sans-serif';
  const shown = s.dialogue.text.slice(0, Math.floor(s.dialogue.shown));
  ctx.fillText(shown, x + 22, y + 58);
}
