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
  if (master) master.gain.setTargetAtTime(muted ? 0 : 0.34, shared!.currentTime, 0.03);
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

/**
 * Schedules the whole ~4.4 s reveal into `out`, starting at `t0`.
 * Timeline (matches the animation): 0 s vault tumblers and bolt, 0.55 s key chime,
 * 0.6 to 3.0 s data scan, glass shimmer, drone and riser, 3.0 s title impact,
 * 3.3 to 4.4 s push into the case file.
 */
export function buildReveal(ctx: BaseAudioContext, out: AudioNode, t0 = 0) {
  const wet = ctx.createGain();
  wet.gain.value = 0.34;
  const verb = ctx.createConvolver();
  verb.buffer = reverbImpulse(ctx, 2.8);
  wet.connect(verb);
  verb.connect(out);
  const bus = ctx.createGain();
  bus.connect(out);
  bus.connect(wet);

  let s = 99;
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);

  const env = (g: GainNode, start: number, attack: number, peak: number, release: number) => {
    g.gain.setValueAtTime(0.0001, t0 + start);
    g.gain.exponentialRampToValueAtTime(peak, t0 + start + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + start + attack + release);
  };
  const pan = (p: number) => {
    const n = ctx.createStereoPanner();
    n.pan.value = p;
    return n;
  };

  // 1. vault tumblers: four crisp metal ticks, then the heavy bolt
  [0, 0.11, 0.2, 0.34].forEach((at, i) => {
    const n = ctx.createBufferSource();
    n.buffer = noiseBuffer(ctx, 0.06, 40 + i);
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 3200 + i * 700;
    bp.Q.value = 6;
    const g = ctx.createGain();
    env(g, at, 0.002, 0.34, 0.05);
    n.connect(bp).connect(g).connect(pan(-0.4 + i * 0.25)).connect(bus);
    n.start(t0 + at);
    n.stop(t0 + at + 0.08);
    const o = ctx.createOscillator();
    const og = ctx.createGain();
    o.type = "triangle";
    o.frequency.value = 1900 + i * 260;
    env(og, at, 0.001, 0.07, 0.04);
    o.connect(og).connect(bus);
    o.start(t0 + at);
    o.stop(t0 + at + 0.06);
  });
  {
    const at = 0.42;
    const k = ctx.createOscillator();
    const kg = ctx.createGain();
    k.type = "sine";
    k.frequency.setValueAtTime(150, t0 + at);
    k.frequency.exponentialRampToValueAtTime(48, t0 + at + 0.25);
    env(kg, at, 0.004, 0.7, 0.35);
    k.connect(kg).connect(out);
    k.start(t0 + at);
    k.stop(t0 + at + 0.45);
    const cl = ctx.createBufferSource();
    cl.buffer = noiseBuffer(ctx, 0.2, 77);
    const cb = ctx.createBiquadFilter();
    cb.type = "bandpass";
    cb.frequency.value = 900;
    cb.Q.value = 2.2;
    const cg = ctx.createGain();
    env(cg, at, 0.002, 0.38, 0.16);
    cl.connect(cb).connect(cg).connect(bus);
    cl.start(t0 + at);
    cl.stop(t0 + at + 0.22);
  }

  // 2. key accepted: a bright FM bell (inharmonic partials) with a long ring
  const bell = (at: number, f: number, peak: number, ring: number) => {
    [[1, 1], [2.76, 0.5], [5.4, 0.28], [8.93, 0.14]].forEach(([m, a]) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.value = f * m;
      env(g, at, 0.004, peak * a, ring / (1 + m * 0.35));
      o.connect(g).connect(bus);
      o.start(t0 + at);
      o.stop(t0 + at + ring + 0.1);
    });
  };
  bell(0.55, 1174.7, 0.13, 1.9); // D6
  bell(0.66, 1568, 0.1, 1.8); // G6
  bell(0.8, 2349.3, 0.07, 1.6); // D7

  // 3. dark drone bed under the whole build (D minor), swelling into the hit
  {
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.Q.value = 2;
    lp.frequency.setValueAtTime(180, t0 + 0.4);
    lp.frequency.exponentialRampToValueAtTime(2200, t0 + 2.95);
    const dg = ctx.createGain();
    dg.gain.setValueAtTime(0.0001, t0 + 0.4);
    dg.gain.exponentialRampToValueAtTime(0.27, t0 + 2.9);
    dg.gain.exponentialRampToValueAtTime(0.0001, t0 + 3.2);
    lp.connect(dg).connect(bus);
    [73.4, 110, 146.8, 174.6].forEach((f, i) => {
      [-9, 9].forEach((det) => {
        const o = ctx.createOscillator();
        o.type = "sawtooth";
        o.detune.value = det;
        o.frequency.setValueAtTime(f, t0 + 0.4);
        o.frequency.exponentialRampToValueAtTime(f * (i === 3 ? 1.122 : 1), t0 + 2.95);
        const og = ctx.createGain();
        og.gain.value = 0.45 - i * 0.06;
        o.connect(og).connect(lp);
        o.start(t0 + 0.4);
        o.stop(t0 + 3.25);
      });
    });
  }

  // 4. data scan: accelerating digital blips panning left to right, like a disk being read
  {
    let at = 0.65;
    let gap = 0.19;
    let i = 0;
    while (at < 2.95) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "square";
      o.frequency.value = [1480, 1760, 2093, 1568, 2349, 1976][Math.floor(rnd() * 6)];
      const hp = ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 900;
      env(g, at, 0.002, 0.03 + (at / 2.95) * 0.02, 0.035);
      o.connect(hp).connect(g).connect(pan(Math.sin(i * 1.7) * 0.7)).connect(bus);
      o.start(t0 + at);
      o.stop(t0 + at + 0.06);
      gap *= 0.93;
      at += Math.max(0.035, gap);
      i++;
    }
  }

  // 5. glass shimmer: tiny bright pings scattered while the shards swirl
  for (let i = 0; i < 54; i++) {
    const at = 0.6 + rnd() * 2.4;
    const f = 2600 + rnd() * 4600;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.value = f;
    env(g, at, 0.003, 0.02 + rnd() * 0.035, 0.15 + rnd() * 0.45);
    o.connect(g).connect(pan(rnd() * 1.8 - 0.9)).connect(bus);
    o.start(t0 + at);
    o.stop(t0 + at + 0.8);
  }

  // 6. rising whoosh and reversed-cymbal swell that pull everything together
  const swell = (noiseSeed: number, from: number, to: number, startF: number, endF: number, peak: number, q: number) => {
    const w = ctx.createBufferSource();
    w.buffer = noiseBuffer(ctx, to - from + 0.2, noiseSeed);
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = q;
    bp.frequency.setValueAtTime(startF, t0 + from);
    bp.frequency.exponentialRampToValueAtTime(endF, t0 + to);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0 + from);
    g.gain.exponentialRampToValueAtTime(peak, t0 + to - 0.05);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + to + 0.12);
    w.connect(bp).connect(g).connect(bus);
    w.start(t0 + from);
    w.stop(t0 + to + 0.2);
  };
  swell(5, 0.6, 3.0, 220, 5200, 0.4, 1.3);
  swell(6, 1.4, 3.0, 5000, 9000, 0.16, 0.6);

  // 7. rising synth tone while the letters form
  {
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.Q.value = 4;
    lp.frequency.setValueAtTime(500, t0 + 0.7);
    lp.frequency.exponentialRampToValueAtTime(4200, t0 + 2.95);
    const tg = ctx.createGain();
    tg.gain.setValueAtTime(0.0001, t0 + 0.7);
    tg.gain.exponentialRampToValueAtTime(0.09, t0 + 2.85);
    tg.gain.exponentialRampToValueAtTime(0.0001, t0 + 3.05);
    lp.connect(tg).connect(bus);
    [-8, 8].forEach((det) => {
      const o = ctx.createOscillator();
      o.type = "sawtooth";
      o.detune.value = det;
      o.frequency.setValueAtTime(146.8, t0 + 0.7);
      o.frequency.exponentialRampToValueAtTime(587.3, t0 + 2.95);
      o.connect(lp);
      o.start(t0 + 0.7);
      o.stop(t0 + 3.1);
    });
  }

  // 8. a tiny silence just before the hit, then the cinematic impact
  const hit = 3.0;
  const sub = ctx.createOscillator();
  const sg = ctx.createGain();
  sub.type = "sine";
  sub.frequency.setValueAtTime(95, t0 + hit);
  sub.frequency.exponentialRampToValueAtTime(30, t0 + hit + 1.3);
  env(sg, hit, 0.006, 1.0, 2.0);
  sub.connect(sg).connect(out);
  sub.start(t0 + hit);
  sub.stop(t0 + hit + 2.1);
  const thud = ctx.createBufferSource();
  thud.buffer = noiseBuffer(ctx, 1.2, 11);
  const tl = ctx.createBiquadFilter();
  tl.type = "lowpass";
  tl.frequency.setValueAtTime(2400, t0 + hit);
  tl.frequency.exponentialRampToValueAtTime(90, t0 + hit + 0.7);
  const tgn = ctx.createGain();
  env(tgn, hit, 0.003, 0.7, 0.8);
  thud.connect(tl).connect(tgn).connect(bus);
  thud.start(t0 + hit);
  thud.stop(t0 + hit + 1.2);
  // crack on top of the hit
  const crack = ctx.createBufferSource();
  crack.buffer = noiseBuffer(ctx, 0.3, 91);
  const ch = ctx.createBiquadFilter();
  ch.type = "highpass";
  ch.frequency.value = 3000;
  const cgn = ctx.createGain();
  env(cgn, hit, 0.001, 0.32, 0.22);
  crack.connect(ch).connect(cgn).connect(bus);
  crack.start(t0 + hit);
  crack.stop(t0 + hit + 0.3);
  // brass-like stab: D minor power stack
  {
    const bl = ctx.createBiquadFilter();
    bl.type = "lowpass";
    bl.Q.value = 1.2;
    bl.frequency.setValueAtTime(3200, t0 + hit);
    bl.frequency.exponentialRampToValueAtTime(500, t0 + hit + 1.4);
    const bg = ctx.createGain();
    env(bg, hit, 0.025, 0.2, 1.5);
    bl.connect(bg).connect(bus);
    [73.4, 110, 146.8, 220, 293.7].forEach((f) => {
      [-6, 6].forEach((det) => {
        const o = ctx.createOscillator();
        o.type = "sawtooth";
        o.detune.value = det;
        o.frequency.value = f;
        o.connect(bl);
        o.start(t0 + hit);
        o.stop(t0 + hit + 1.7);
      });
    });
  }
  // warm gold chord that blooms after the hit: D major add9 with bell tops
  [293.7, 370, 440, 587.3, 659.3].forEach((f, i) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "triangle";
    o.frequency.value = f;
    env(g, hit + 0.04, 0.12, 0.07 - i * 0.008, 2.0);
    o.connect(g).connect(bus);
    o.start(t0 + hit);
    o.stop(t0 + hit + 2.4);
  });
  bell(hit + 0.02, 1174.7, 0.12, 2.2);
  bell(hit + 0.1, 1480, 0.08, 2.0);

  // 9. reverse sweep as the camera pushes into the page
  swell(23, 3.3, 4.3, 4200, 200, 0.14, 0.9);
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
  master!.gain.value = isMuted() ? 0 : 0.34;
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

/** A short low double buzz with a falling tone for a wrong key. */
export function playDenied() {
  if (isMuted()) return;
  const ctx = ensure();
  if (!ctx || !master) return;
  const t = ctx.currentTime;
  [0, 0.16].forEach((at) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sawtooth";
    o.frequency.setValueAtTime(190, t + at);
    o.frequency.exponentialRampToValueAtTime(95, t + at + 0.13);
    g.gain.setValueAtTime(0.0001, t + at);
    g.gain.exponentialRampToValueAtTime(0.1, t + at + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + at + 0.14);
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 650;
    o.connect(lp).connect(g).connect(master!);
    o.start(t + at);
    o.stop(t + at + 0.16);
  });
}
