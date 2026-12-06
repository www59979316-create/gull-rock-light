// sound.js — tiny synthesized sounds: no audio files, just a WebAudio oscillator
// shaped per occasion. Created lazily on the first user gesture, silent if refused.

let ctx = null;

function audio() {
  if (ctx) return ctx;
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
  } catch {
    ctx = null;
  }
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.06) {
  const ac = audio();
  if (!ac) return;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  g.gain.setValueAtTime(gain, ac.currentTime + at);
  g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + at + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(ac.currentTime + at);
  osc.stop(ac.currentTime + at + dur);
}

export const sound = {
  step() { tone(140 + Math.random() * 30, 0, 0.05, 'triangle', 0.015); },
  pickup() { tone(520, 0, 0.09, 'sine', 0.05); tone(780, 0.07, 0.12, 'sine', 0.05); },
  unlock() { tone(220, 0, 0.06, 'square', 0.04); tone(440, 0.06, 0.1, 'square', 0.04); },
  fail() { tone(160, 0, 0.14, 'sawtooth', 0.03); },
  squawk() { tone(880, 0, 0.08, 'sawtooth', 0.04); tone(660, 0.09, 0.12, 'sawtooth', 0.04); },
  spark() { tone(1200, 0, 0.05, 'square', 0.05); tone(300, 0.03, 0.2, 'sawtooth', 0.04); },
  lit() { tone(392, 0, 0.3, 'sine', 0.06); tone(523, 0.12, 0.3, 'sine', 0.06); tone(659, 0.24, 0.5, 'sine', 0.06); },
};
