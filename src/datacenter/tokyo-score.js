// Adapted from norio / Tokyo Platform score.ts (MIT). See web/assets/datacenter/tokyo/LICENSE.txt.
import {random} from './tokyo-primitives.js';
const reveal = 2.05, collapse = 12.25;
function sync(t) {
  return t < reveal ? t * 1.8 / reveal : t < collapse ? 1.8 + (t - reveal) * (5.48 - 1.8) / (collapse - reveal) : 5.48 + t - collapse;
}
export async function crossingScore() {
  const hz = 32e3;
  const ctx = new OfflineAudioContext(2, Math.ceil(8 * hz), hz);
  const rng = random(117);
  const noise = ctx.createBuffer(1, hz * 4, hz);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = rng() * 2 - 1;
  const hall = ctx.createConvolver();
  const ir = ctx.createBuffer(2, hz * 3, hz);
  for (let ch = 0; ch < 2; ch++) {
    const a = ir.getChannelData(ch);
    for (let i = 0; i < a.length; i++) {
      const t = i / hz;
      a[i] = (rng() * 2 - 1) * Math.exp(-t * 2.3) * Math.min(1, t * 18);
    }
  }
  hall.buffer = ir;
  const wet = ctx.createGain();
  wet.gain.value = 0.29;
  hall.connect(wet).connect(ctx.destination);
  function envelope(input, at, peak, end, gain, pan) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(1e-5, at);
    g.gain.linearRampToValueAtTime(gain, peak);
    g.gain.exponentialRampToValueAtTime(1e-5, end);
    const p = ctx.createStereoPanner();
    p.pan.value = pan;
    input.connect(g).connect(p);
    p.connect(ctx.destination);
    p.connect(hall);
  }
  function tone(at, attack, tail, f, to, vol, pan = 0) {
    const peak = sync(at + attack), end = sync(at + attack + tail);
    at = sync(at);
    attack = peak - at;
    tail = end - peak;
    const v = ctx.createOscillator();
    v.frequency.setValueAtTime(f, at);
    v.frequency.exponentialRampToValueAtTime(to, at + attack + tail * 0.19);
    envelope(v, at, at + attack, at + attack + tail, vol, pan);
    v.start(at);
    v.stop(at + attack + tail);
  }
  function air(at, attack, tail, f, to, vol, pan, q = 0.68) {
    const peak = sync(at + attack), end = sync(at + attack + tail);
    at = sync(at);
    attack = peak - at;
    tail = end - peak;
    const src = ctx.createBufferSource();
    src.buffer = noise;
    src.loop = true;
    const b = ctx.createBiquadFilter();
    b.type = "bandpass";
    b.Q.value = q;
    b.frequency.setValueAtTime(f, at);
    b.frequency.exponentialRampToValueAtTime(to, at + attack + tail * 0.37);
    src.connect(b);
    envelope(b, at, at + attack, at + attack + tail, vol, pan);
    src.start(at, rng() * 3);
    src.stop(at + attack + tail);
  }
  air(0, 0.59, 0.21, 248, 1380, 0.48, -0.61);
  tone(0, 0.44, 0.71, 211, 49, 0.17, -0.35);
  for (let i = 0; i < 6; i++) {
    const t = 0.32 + i * 0.082;
    air(t, 2e-3, 0.15, 2300, 520, 0.42, i * 0.32 - 0.8, 2);
    tone(t, 4e-3, 0.22, 540, 313, 0.085, i * 0.32 - 0.8);
  }
  tone(1.22, 0.012, 0.74, 74, 41, 0.25);
  air(1.65, 0.36, 0.089, 150, 2590, 0.204, 0.22);
  for (const [hit, pitch, weight] of [[reveal, 1, 1], [collapse, 0.79, 0.84]]) {
    tone(hit, 0.012, 3.25, 118 * pitch, 34, 1.14 * weight);
    tone(hit + 0.026, 0.021, 2.65, 188 * pitch, 61, 0.49 * weight);
    air(hit, 7e-3, 2.42, 520, 44, 2.14 * weight, 0.12);
    air(hit + 0.024, 0.012, 1.82, 1710, 136, 0.68 * weight, -0.36);
    air(hit, 3e-3, 0.57, 4630, 928, 0.32, 0.28);
    for (let i = 0; i < 12; i++) {
      const lag = i * 0.069 + rng() * 0.085, pan = rng() * 1.7 - 0.85;
      air(hit + lag, 7e-3, 0.67, 1350 + rng() * 3550, 545, 0.24 * Math.exp(-lag * 4), pan, 2);
    }
  }
  for (const s of [-1, 1]) {
    air(2.3, 3.36, 11, 216, 60, 1.53, s * 0.72);
    air(6.55, 4.91, 1.54, 540, 96, 0.45, s * 0.8);
    for (const [i, f] of [36.71, 73.416, 110, 146.83, 220, 277.18, 329.63].entries()) {
      const detune = 1 + s * (3e-3 + rng() * 2e-3);
      tone(2.17 + i * 0.23, 2.56 + i * 0.38, 13, f * detune * 0.982, f * detune, 0.21 / (1 + i * 0.71), s * 0.6);
      tone(6.7 + i * 0.33, 4.96 - i * 0.33, 0.62, f * detune, f * detune * 1.005, 0.134 / (1 + i * 0.56), s * 0.68);
    }
  }
  for (const [i, f] of [587.33, 880, 1108.73, 659.25].entries()) {
    const at = 3.48 + i * 0.92;
    tone(at, 0.035, 4.91, f, f * 0.998, 0.074, i * 0.44 - 0.66);
    tone(at + 0.16, 0.06, 3.73, f * 0.5, f * 0.5, 0.063, 0.63 - i * 0.42);
    tone(at, 0.018, 2.1, f * 2.038, f * 2.026, 0.019);
  }
  air(10.37, 1.54, 0.201, 115, 1450, 0.59, 0.29);
  tone(10.78, 1.07, 0.18, 72, 146, 0.32);
  return ctx.startRendering();
}
