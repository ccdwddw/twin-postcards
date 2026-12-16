// audio.js — tiny synthesized chimes. No audio files, everything is
// WebAudio oscillators shaped by short gain envelopes.

let ctx = null;
let enabled = true;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, { at = 0, dur = 0.22, type = 'sine', gain = 0.16 } = {}) {
  const ac = ensureContext();
  if (!ac || !enabled) return;
  const t0 = ac.currentTime + at;
  const osc = ac.createOscillator();
  const env = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  env.gain.setValueAtTime(0, t0);
  env.gain.linearRampToValueAtTime(gain, t0 + 0.015);
  env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(env).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

// Rising pentatonic steps as the combo of finds grows.
const SCALE = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51, 1567.98, 1760.0];

export const sfx = {
  setEnabled(on) { enabled = on; },
  isEnabled() { return enabled; },
  found(combo) {
    const base = SCALE[Math.min(combo, SCALE.length - 1)];
    tone(base, { dur: 0.28 });
    tone(base * 1.5, { at: 0.07, dur: 0.3, gain: 0.1 });
  },
  wrong() {
    tone(196, { type: 'triangle', dur: 0.25, gain: 0.14 });
    tone(147, { at: 0.09, type: 'triangle', dur: 0.3, gain: 0.12 });
  },
  hint() {
    tone(1318.51, { dur: 0.18, gain: 0.08 });
    tone(1760, { at: 0.1, dur: 0.24, gain: 0.08 });
  },
  win() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) =>
      tone(f, { at: i * 0.13, dur: 0.42, gain: 0.15 }));
    tone(1318.51, { at: 0.55, dur: 0.6, gain: 0.12 });
  },
  lose() {
    [392, 329.63, 261.63].forEach((f, i) =>
      tone(f, { at: i * 0.18, type: 'triangle', dur: 0.4, gain: 0.12 }));
  },
  click() { tone(880, { dur: 0.07, gain: 0.05 }); },
};
