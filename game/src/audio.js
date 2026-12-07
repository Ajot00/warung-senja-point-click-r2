// Sound: WebAudio synth only, no audio files, no network. A click blip,
// a stove whoosh, a cat purr-meow and a win jingle, all built from
// oscillators. The audio context is created on the first user gesture;
// headless screenshot runs simply stay silent.

let ctx = null;

function ac() {
  if (!ctx) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      ctx = new AC();
    } catch (e) {
      ctx = null;
    }
  }
  return ctx;
}

function tone(freq, dur, type, vol, when = 0, slideTo = 0) {
  const a = ac();
  if (!a) return;
  const t0 = a.currentTime + when;
  const o = a.createOscillator();
  const g = a.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t0);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(vol, t0);
  g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  o.connect(g).connect(a.destination);
  o.start(t0);
  o.stop(t0 + dur + 0.02);
}

export function playSound(s, name) {
  if (s.muted) return;
  try {
    if (name === 'click') tone(660, 0.07, 'sine', 0.12);
    else if (name === 'talk') { tone(520, 0.06, 'sine', 0.08); tone(700, 0.06, 'sine', 0.08, 0.07); }
    else if (name === 'pickup') { tone(523, 0.09, 'triangle', 0.14); tone(784, 0.12, 'triangle', 0.14, 0.09); }
    else if (name === 'whoosh') { tone(180, 0.5, 'sawtooth', 0.06, 0, 720); tone(90, 0.5, 'sine', 0.1, 0, 240); }
    else if (name === 'meow') { tone(620, 0.28, 'sine', 0.12, 0, 940); tone(620, 0.2, 'sine', 0.08, 0.3, 480); }
    else if (name === 'purr') { for (let i = 0; i < 6; i++) tone(95, 0.08, 'sawtooth', 0.05, i * 0.09); }
    else if (name === 'win') { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.22, 'triangle', 0.16, i * 0.13)); }
  } catch (e) {
    // Silent if audio is unavailable.
  }
}

export function unlockAudio() {
  const a = ac();
  if (a && a.state === 'suspended') a.resume().catch(() => {});
}
