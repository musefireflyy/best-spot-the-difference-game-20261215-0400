// Tiny WebAudio chimes, synthesised live: no audio files, no network.
let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = 'sine', gain = 0.12) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t = ac.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(0.0001, t);
  amp.gain.exponentialRampToValueAtTime(gain, t + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

export function playFind(combo = 1) {
  const base = 660 + Math.min(combo, 6) * 55;
  tone(base, 0, 0.22, 'sine', 0.14);
  tone(base * 1.5, 0.07, 0.3, 'sine', 0.11);
}

export function playMiss() {
  tone(196, 0, 0.2, 'triangle', 0.12);
  tone(147, 0.09, 0.26, 'triangle', 0.1);
}

export function playHint() {
  tone(1046, 0, 0.18, 'sine', 0.08);
  tone(1318, 0.12, 0.24, 'sine', 0.08);
}

export function playWin() {
  [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.42, 'sine', 0.13));
}

export function playLose() {
  [392, 330, 262].forEach((f, i) => tone(f, i * 0.17, 0.4, 'triangle', 0.11));
}

export function playClick() { tone(880, 0, 0.08, 'sine', 0.05); }
