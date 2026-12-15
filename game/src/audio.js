// audio.js — tiny WebAudio chimes: a bright two-note ding for a
// find, a low thud for a miss, a harp arpeggio for a cleared set.
// Created lazily on first input so browsers never block it.

let ctx = null;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = "sine", gain = 0.16) {
  const ac = ensure();
  if (!ac) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  amp.gain.setValueAtTime(gain, ac.currentTime + at);
  amp.gain.exponentialRampToValueAtTime(
    0.001, ac.currentTime + at + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(ac.currentTime + at);
  osc.stop(ac.currentTime + at + dur + 0.02);
}

export function chimeFind(combo = 1) {
  const base = 660 + Math.min(combo, 6) * 60;
  tone(base, 0, 0.18);
  tone(base * 1.5, 0.09, 0.26);
}

export function thudMiss() {
  tone(140, 0, 0.22, "triangle", 0.2);
  tone(98, 0.05, 0.28, "triangle", 0.16);
}

export function sparkleHint() {
  tone(1180, 0, 0.14, "sine", 0.1);
  tone(1560, 0.1, 0.2, "sine", 0.1);
}

export function fanfareClear() {
  [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.13, 0.4));
}
