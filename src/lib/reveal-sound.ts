/**
 * Synthesized sound for the Case 001 unlock. Everything is generated with the Web
 * Audio API, so there are no audio files. `buildReveal` also runs on an
 * OfflineAudioContext, which is how the preview video gets its soundtrack.
 */

const KEY = "fz-cf001-sound";

export function isMuted(): boolean {
  try {
    return localStorage.getItem(KEY) === "off";
  } catch {
    return false;
  }
}

export function setMuted(muted: boolean) {
  try {
    localStorage.setItem(KEY, muted ? "off" : "on");
  } catch {
    /* private mode: the choice just lasts for this visit */
  }
  if (master) master.gain.setTargetAtTime(muted ? 0 : 0.7, shared!.currentTime, 0.03);
}

function noiseBuffer(ctx: BaseAudioContext, seconds: number, seed = 7) {
  const buf = ctx.createBuffer(1, Math.max(1, Math.floor(ctx.sampleRate * seconds)), ctx.sampleRate);
  const d = buf.getChannelData(0);
  let a = seed;
  for (let i = 0; i < d.length; i++) {
    a = (a * 1664525 + 1013904223) >>> 0;
    d[i] = (a / 4294967296) * 2 - 1;
  }
  return buf;
}

function reverbImpulse(ctx: BaseAudioContext, seconds = 2.2) {
  const len = Math.floor(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = buf.getChannelData(c);
    let a = 31 + c * 17;
    for (let i = 0; i < len; i++) {
      a = (a * 1664525 + 1013904223) >>> 0;
      d[i] = ((a / 4294967296) * 2 - 1) * Math.pow(1 - i / len, 2.6);
    }
  }
  return buf;
}

/** Schedules the whole ~4.4 s reveal into `out`, starting at `t0`. */
export function buildReveal(ctx: BaseAudioContext, out: AudioNode, t0 = 0) {
  const wet = ctx.createGain();
  wet.gain.value = 0.32;
  const verb = ctx.createConvolver();
  verb.buffer = reverbImpulse(ctx);
  wet.connect(verb);
  verb.connect(out);
  const bus = ctx.createGain();
  bus.connect(out);
  bus.connect(wet);

  const env = (g: GainNode, start: number, attack: number, peak: number, release: number) => {
    g.gain.setValueAtTime(0.0001, t0 + start);
    g.gain.exponentialRampToValueAtTime(peak, t0 + start + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + start + attack + release);
  };

  // 1. key accepted: a clean two-note chime
  [[0, 1318.5], [0.09, 1760]].forEach(([at, f]) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.value = f;
    env(g, at, 0.01, 0.16, 0.5);
    o.connect(g).connect(bus);
    o.start(t0 + at);
    o.stop(t0 + at + 0.7);
  });

  // 2. glass shimmer: tiny bright pings scattered while the shards swirl
  let s = 99;
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  for (let i = 0; i < 46; i++) {
    const at = 0.5 + rnd() * 2.5;
    const f = 2400 + rnd() * 4200;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.value = f;
    env(g, at, 0.004, 0.025 + rnd() * 0.035, 0.12 + rnd() * 0.3);
    o.connect(g).connect(bus);
    o.start(t0 + at);
    o.stop(t0 + at + 0.6);
  }
  const hiss = ctx.createBufferSource();
  hiss.buffer = noiseBuffer(ctx, 3.2);
  const hp = ctx.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = 6500;
  const hg = ctx.createGain();
  hg.gain.setValueAtTime(0.0001, t0 + 0.5);
  hg.gain.exponentialRampToValueAtTime(0.05, t0 + 2.4);
  hg.gain.exponentialRampToValueAtTime(0.0001, t0 + 3.2);
  hiss.connect(hp).connect(hg).connect(bus);
  hiss.start(t0 + 0.5);
  hiss.stop(t0 + 3.4);

  // 3. rising whoosh that pulls everything together
  const wh = ctx.createBufferSource();
  wh.buffer = noiseBuffer(ctx, 3, 5);
  const bp = ctx.createBiquadFilter();
  bp.type = "bandpass";
  bp.Q.value = 1.4;
  bp.frequency.setValueAtTime(260, t0 + 0.6);
  bp.frequency.exponentialRampToValueAtTime(4200, t0 + 2.9);
  const wg = ctx.createGain();
  wg.gain.setValueAtTime(0.0001, t0 + 0.6);
  wg.gain.exponentialRampToValueAtTime(0.28, t0 + 2.85);
  wg.gain.exponentialRampToValueAtTime(0.0001, t0 + 3.05);
  wh.connect(bp).connect(wg).connect(bus);
  wh.start(t0 + 0.6);
  wh.stop(t0 + 3.1);

  // 4. rising tone while the letters form
  const lp = ctx.createBiquadFilter();
  lp.type = "lowpass";
  lp.Q.value = 3;
  lp.frequency.setValueAtTime(400, t0 + 0.6);
  lp.frequency.exponentialRampToValueAtTime(3200, t0 + 2.95);
  const tg = ctx.createGain();
  tg.gain.setValueAtTime(0.0001, t0 + 0.6);
  tg.gain.exponentialRampToValueAtTime(0.11, t0 + 2.8);
  tg.gain.exponentialRampToValueAtTime(0.0001, t0 + 3.1);
  lp.connect(tg).connect(bus);
  [-7, 7].forEach((det) => {
    const o = ctx.createOscillator();
    o.type = "sawtooth";
    o.detune.value = det;
    o.frequency.setValueAtTime(110, t0 + 0.6);
    o.frequency.exponentialRampToValueAtTime(329.6, t0 + 2.95);
    o.connect(lp);
    o.start(t0 + 0.6);
    o.stop(t0 + 3.15);
  });

  // 5. impact hit as the gold title locks in
  const hit = 3.0;
  const sub = ctx.createOscillator();
  const sg = ctx.createGain();
  sub.type = "sine";
  sub.frequency.setValueAtTime(110, t0 + hit);
  sub.frequency.exponentialRampToValueAtTime(38, t0 + hit + 0.9);
  env(sg, hit, 0.008, 0.85, 1.5);
  sub.connect(sg).connect(out);
  sub.start(t0 + hit);
  sub.stop(t0 + hit + 1.6);
  const thud = ctx.createBufferSource();
  thud.buffer = noiseBuffer(ctx, 0.8, 11);
  const tl = ctx.createBiquadFilter();
  tl.type = "lowpass";
  tl.frequency.setValueAtTime(1600, t0 + hit);
  tl.frequency.exponentialRampToValueAtTime(120, t0 + hit + 0.5);
  const tgn = ctx.createGain();
  env(tgn, hit, 0.004, 0.55, 0.55);
  thud.connect(tl).connect(tgn).connect(bus);
  thud.start(t0 + hit);
  thud.stop(t0 + hit + 0.8);
  // warm gold chord that blooms after the hit
  [261.6, 392, 523.3, 784].forEach((f, i) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "triangle";
    o.frequency.value = f;
    env(g, hit + 0.02, 0.06, 0.075 - i * 0.01, 1.7);
    o.connect(g).connect(bus);
    o.start(t0 + hit);
    o.stop(t0 + hit + 2);
  });

  // 6. reverse sweep as the camera pushes into the page
  const rv = ctx.createBufferSource();
  rv.buffer = noiseBuffer(ctx, 1.2, 23);
  const rb = ctx.createBiquadFilter();
  rb.type = "bandpass";
  rb.Q.value = 0.9;
  rb.frequency.setValueAtTime(3800, t0 + 3.3);
  rb.frequency.exponentialRampToValueAtTime(220, t0 + 4.3);
  const rg = ctx.createGain();
  rg.gain.setValueAtTime(0.0001, t0 + 3.3);
  rg.gain.exponentialRampToValueAtTime(0.16, t0 + 3.6);
  rg.gain.exponentialRampToValueAtTime(0.0001, t0 + 4.35);
  rv.connect(rb).connect(rg).connect(bus);
  rv.start(t0 + 3.3);
  rv.stop(t0 + 4.4);
}

let shared: AudioContext | null = null;
let master: GainNode | null = null;

function ensure(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  if (!shared) {
    shared = new AC();
    master = shared.createGain();
    const comp = shared.createDynamicsCompressor();
    master.connect(comp).connect(shared.destination);
  }
  master!.gain.value = isMuted() ? 0 : 0.7;
  if (shared.state === "suspended") void shared.resume();
  return shared;
}

/** Call from the tap that submits a correct key (a user gesture). */
export function playReveal() {
  if (isMuted()) return;
  const ctx = ensure();
  if (!ctx || !master) return;
  buildReveal(ctx, master, ctx.currentTime + 0.03);
}

/** A short low tone for a wrong key. */
export function playDenied() {
  if (isMuted()) return;
  const ctx = ensure();
  if (!ctx || !master) return;
  const t = ctx.currentTime;
  [0, 0.14].forEach((at) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "square";
    o.frequency.value = 130;
    g.gain.setValueAtTime(0.0001, t + at);
    g.gain.exponentialRampToValueAtTime(0.07, t + at + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + at + 0.12);
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 500;
    o.connect(lp).connect(g).connect(master!);
    o.start(t + at);
    o.stop(t + at + 0.15);
  });
}
