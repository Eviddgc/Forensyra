/**
 * FORENSYRA "walk the case" engine — a small painter's-algorithm 3D renderer on
 * canvas 2D. No dependencies, no assets: every surface, trace and glyph is drawn
 * at runtime. Scroll progress drives a camera along a fixed path through the
 * evidence room, then up above it.
 */

export const GOLD = "214,176,104";
export const GOLD_LIGHT = "236,212,155";
export const IVORY = "243,239,230";

const BG = "#05080e";

/** Camera keyframes: progress -> position, target, field of view. */
export const STOPS = [
  { p: 0.0, pos: [0, 1.68, 10], look: [0, 2.5, -40], fov: 52 },
  { p: 0.16, pos: [0, 1.58, -6], look: [0, 1.6, -22], fov: 54 },
  { p: 0.3, pos: [0, 1.78, -14.9], look: [0, 1.12, -19.3], fov: 48 },
  { p: 0.43, pos: [3.0, 1.75, -25.4], look: [0.1, 1.65, -31.4], fov: 52 },
  { p: 0.55, pos: [0, 1.62, -38], look: [0, 1.9, -44], fov: 56 },
  { p: 0.68, pos: [0, 1.9, -48.6], look: [0, 1.5, -63], fov: 60 },
  { p: 0.79, pos: [0, 1.9, -63], look: [0, 2.7, -72], fov: 58 },
  { p: 0.9, pos: [0, 1.7, -73], look: [0, 1.5, -82], fov: 50 },
  { p: 1.0, pos: [0, 29, -54], look: [0, 0, -66], fov: 56 },
];

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => t * t * (3 - 2 * t);

function mix(a, b, t) {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
}
const rgba = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const GOLD_RGB = [214, 176, 104];
const GOLD_L_RGB = [236, 212, 155];
const BG_RGB = [5, 8, 14];

function cameraAt(progress) {
  const p = clamp(progress, 0, 1);
  let i = 0;
  while (i < STOPS.length - 2 && p > STOPS[i + 1].p) i += 1;
  const a = STOPS[i];
  const b = STOPS[i + 1];
  const t = smooth(clamp((p - a.p) / Math.max(1e-4, b.p - a.p), 0, 1));
  return {
    pos: [lerp(a.pos[0], b.pos[0], t), lerp(a.pos[1], b.pos[1], t), lerp(a.pos[2], b.pos[2], t)],
    look: [lerp(a.look[0], b.look[0], t), lerp(a.look[1], b.look[1], t), lerp(a.look[2], b.look[2], t)],
    fov: lerp(a.fov, b.fov, t),
  };
}

function sub(a, b) {
  return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
}
function cross(a, b) {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
}
function norm(a) {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
}
function dot(a, b) {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}

/** Deterministic pseudo-random so the room is identical every load. */
function rng(seed) {
  let s = seed * 9301 + 49297;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}
const HEX = "0123456789ABCDEF";
function hex(rnd, n = 6) {
  let out = "";
  for (let i = 0; i < n; i += 1) out += HEX[Math.floor(rnd() * 16)];
  return out;
}

export function createEngine(canvas) {
  const ctx = canvas.getContext("2d");
  let W = 1;
  let H = 1;
  let dpr = 1;
  let cam = null;
  let f = 1;
  let right = [1, 0, 0];
  let up = [0, 1, 0];
  let fwd = [0, 0, -1];
  const queue = [];

  /* ----------------------------- projection ---------------------------- */

  function project(p) {
    const d = sub(p, cam.pos);
    const z = dot(d, fwd);
    if (z < 0.12) return null;
    const s = f / z;
    return {
      x: W / 2 + dot(d, right) * s,
      y: H / 2 - dot(d, up) * s,
      s,
      z,
    };
  }

  function fogColor(base, z, strength = 1) {
    const t = clamp((z - 5) / 38, 0, 1) * strength;
    return mix(base, BG_RGB, t * 0.96);
  }

  function alphaFor(z, base = 1, strength = 1) {
    const t = clamp((z - 5) / 34, 0, 1) * strength;
    return base * (1 - t * 0.95);
  }

  function push(z, fn) {
    queue.push({ z, fn });
  }

  /* ------------------------------ primitives --------------------------- */

  function fillPoly(pts, fill, stroke, lw = 1) {
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i += 1) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lw;
      ctx.stroke();
    }
  }

  function line3(a, b, color, lw = 1) {
    const pa = project(a);
    const pb = project(b);
    if (!pa || !pb) return;
    const z = (pa.z + pb.z) / 2;
    push(z, () => {
      ctx.beginPath();
      ctx.moveTo(pa.x, pa.y);
      ctx.lineTo(pb.x, pb.y);
      ctx.strokeStyle = color;
      ctx.lineWidth = lw;
      ctx.stroke();
    });
  }

  function path3(points, color, lw = 1, glow = 0) {
    const proj = points.map(project);
    if (proj.some((p) => !p)) return;
    const z = proj.reduce((acc, p) => acc + p.z, 0) / proj.length;
    push(z, () => {
      ctx.beginPath();
      ctx.moveTo(proj[0].x, proj[0].y);
      for (let i = 1; i < proj.length; i += 1) ctx.lineTo(proj[i].x, proj[i].y);
      ctx.strokeStyle = color;
      ctx.lineWidth = lw;
      ctx.lineCap = "round";
      if (glow > 0) {
        ctx.shadowColor = `rgba(${GOLD_LIGHT},${glow})`;
        ctx.shadowBlur = 10;
      }
      ctx.stroke();
      ctx.shadowBlur = 0;
    });
  }

  function glow(x, y, z, radius, alpha = 1) {
    const p = project([x, y, z]);
    if (!p) return;
    const r = Math.max(2, radius * p.s);
    push(p.z, () => {
      ctx.globalCompositeOperation = "lighter";
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
      g.addColorStop(0, `rgba(${GOLD_LIGHT},${0.5 * alpha})`);
      g.addColorStop(0.35, `rgba(${GOLD},${0.2 * alpha})`);
      g.addColorStop(1, `rgba(${GOLD},0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalCompositeOperation = "source-over";
    });
  }

  function billboard(x, y, z, w, h, draw, bias = 0) {
    const p = project([x, y, z]);
    if (!p) return;
    const sw = w * p.s;
    const sh = h * p.s;
    if (sw < 0.6 || sh < 0.6) return;
    push(p.z + bias, () => {
      ctx.save();
      ctx.translate(p.x, p.y);
      draw(ctx, sw, sh, p.z, p.s);
      ctx.restore();
    });
  }

  /** Axis-aligned box drawn as six shaded faces, painter-sorted by depth. */
  function box(cx, cy, cz, sx, sy, sz, opts = {}) {
    const hx = sx / 2;
    const hy = sy / 2;
    const hz = sz / 2;
    const c = [
      [cx - hx, cy - hy, cz - hz],
      [cx + hx, cy - hy, cz - hz],
      [cx + hx, cy - hy, cz + hz],
      [cx - hx, cy - hy, cz + hz],
      [cx - hx, cy + hy, cz - hz],
      [cx + hx, cy + hy, cz - hz],
      [cx + hx, cy + hy, cz + hz],
      [cx - hx, cy + hy, cz + hz],
    ];
    const faces = [
      { idx: [4, 5, 6, 7], n: [0, 1, 0], shade: 1.0 }, // top
      { idx: [0, 3, 2, 1], n: [0, -1, 0], shade: 0.35 }, // bottom
      { idx: [3, 2, 6, 7], n: [0, 0, 1], shade: 0.72 }, // front
      { idx: [1, 0, 4, 5], n: [0, 0, -1], shade: 0.5 }, // back
      { idx: [2, 1, 5, 6], n: [1, 0, 0], shade: 0.62 }, // right
      { idx: [0, 3, 7, 4], n: [-1, 0, 0], shade: 0.46 }, // left
    ];
    const base = opts.color || [14, 19, 28];
    const lightDir = norm([0.35, 0.9, 0.25]);
    for (const face of faces) {
      const pts = face.idx.map((i) => project(c[i]));
      if (pts.some((p) => !p)) continue;
      const zAvg = pts.reduce((a, p) => a + p.z, 0) / pts.length;
      const lit = 0.55 + 0.65 * Math.max(0, dot(face.n, lightDir));
      const shade = clamp(face.shade * lit, 0.12, 1.5);
      const col = fogColor(
        [base[0] * shade, base[1] * shade, base[2] * shade],
        zAvg,
      );
      const a = alphaFor(zAvg, opts.alpha ?? 1, 0.8);
      const edge = opts.edge ? `rgba(${GOLD},${0.32 * alphaFor(zAvg, 1, 0.9)})` : null;
      push(zAvg, () => fillPoly(pts, rgba(col, a), edge, 1));
    }
    if (opts.emissiveTop) {
      const pts = [4, 5, 6, 7].map((i) => project(c[i]));
      if (!pts.some((p) => !p)) {
        const zAvg = pts.reduce((a, p) => a + p.z, 0) / pts.length;
        push(zAvg - 0.01, () =>
          fillPoly(pts, `rgba(${GOLD},${0.1 * alphaFor(zAvg, 1, 0.9)})`, `rgba(${GOLD_LIGHT},0.5)`),
        );
      }
    }
  }

  /* ------------------------------- world ------------------------------- */

  const rnd = rng(9);
  const traces = [];
  for (let i = 0; i < 20; i += 1) {
    let x = (rnd() - 0.5) * 24;
    let z = 10 - rnd() * 92;
    const pts = [[x, 0.012, z]];
    for (let k = 0; k < 5; k += 1) {
      if (rnd() > 0.5) x = clamp(x + (rnd() - 0.5) * 16, -9.8, 9.8);
      else z -= rnd() * 16;
      pts.push([x, 0.012, z]);
    }
    traces.push({ pts, speed: 0.06 + rnd() * 0.1, phase: rnd() });
  }

  const dust = [];
  for (let i = 0; i < 240; i += 1) {
    dust.push({
      x: (rnd() - 0.5) * 25,
      y: rnd() * 7.4,
      z: 10 - rnd() * 95,
      r: 0.5 + rnd() * 1.1,
      ph: rnd() * 6.283,
      sp: 0.2 + rnd() * 0.5,
    });
  }

  const wallTraces = [];
  for (let side = -1; side <= 1; side += 2) {
    for (let i = 0; i < 8; i += 1) {
      let y = 1 + rnd() * 6;
      let z = 8 - rnd() * 90;
      const pts = [[side * 10.4, y, z]];
      for (let k = 0; k < 4; k += 1) {
        if (rnd() > 0.5) y = clamp(y + (rnd() - 0.5) * 3, 0.6, 8.2);
        else z -= rnd() * 14;
        pts.push([side * 10.4, y, z]);
      }
      wallTraces.push({ pts, phase: rnd(), speed: 0.05 + rnd() * 0.08 });
    }
  }

  const circuit = [];
  for (let i = 0; i < 26; i += 1) {
    let x = -12 + rnd() * 24;
    let y = 0.6 + rnd() * 7.6;
    const pts = [[x, y, -69.9]];
    for (let k = 0; k < 4; k += 1) {
      if (rnd() > 0.45) x = clamp(x + (rnd() - 0.5) * 8, -9.6, 9.6);
      else y = clamp(y + (rnd() - 0.5) * 4, 0.4, 8.4);
      pts.push([x, y, -69.9]);
    }
    circuit.push({ pts, phase: rnd(), speed: 0.12 + rnd() * 0.2 });
  }

  const shards = [];
  for (let i = 0; i < 14; i += 1) {
    const a = (i / 14) * Math.PI * 2;
    shards.push({
      x: Math.cos(a) * (1.9 + rnd() * 1.5),
      y: 2.2 + rnd() * 3.4,
      z: -43 + Math.sin(a) * (1.6 + rnd() * 1.2),
      label: rnd() > 0.5 ? hex(rnd, 8) : ["DELETED.DOCX", "IMG_7283.JPG", "FILE SIG 50 4B 03 04", "MFT 0x000F2A0"][i % 4],
      spin: (rnd() - 0.5) * 0.7,
      ph: rnd() * 6.283,
      size: 0.7 + rnd() * 0.7,
    });
  }

  const plates = [];
  for (let i = 0; i < 16; i += 1) {
    plates.push({
      x: (i % 2 === 0 ? -1 : 1) * (1.5 + (i % 3) * 0.7),
      y: 1.1 + (i % 4) * 0.75,
      z: -46 - i * 1.55,
      label: `2021-11-03 14:${String(22 + i).padStart(2, "0")}:${String((i * 13) % 60).padStart(2, "0")}`,
    });
  }

  const nodes = [];
  for (let i = 0; i < 13; i += 1) {
    const col = i % 5;
    const row = Math.floor(i / 5);
    nodes.push({
      x: -7 + col * 3.5,
      y: 0.06,
      z: -56 - row * 10,
      n: i + 1,
      ph: rnd() * 6.283,
    });
  }

  const docs = [
    { x: -5.6, y: 4.6, kind: "text", title: "WITNESS STATEMENT" },
    { x: -1.4, y: 5.1, kind: "chart", title: "FINANCIAL TRACE" },
    { x: 2.6, y: 4.4, kind: "grid", title: "KEY EVIDENCE" },
    { x: -4.2, y: 2.6, kind: "grid", title: "RELATIONSHIP MAP" },
    { x: 0.2, y: 2.9, kind: "text", title: "THE TIMELINE" },
    { x: 4.4, y: 2.5, kind: "text", title: "CONCLUSIONS" },
  ];

  /* ------------------------------ chapters ----------------------------- */

  function drawShell(time, progress) {
    // floor
    const fl = [
      [-10.5, 0, 12],
      [10.5, 0, 12],
      [10.5, 0, -88],
      [-10.5, 0, -88],
    ].map(project);
    if (!fl.some((p) => !p)) {
      push(200, () => {
        const g = ctx.createLinearGradient(0, fl[0].y, 0, fl[3].y);
        g.addColorStop(0, "rgba(24,31,44,1)");
        g.addColorStop(0.45, "rgba(16,21,31,1)");
        g.addColorStop(1, "rgba(9,13,20,1)");
        fillPoly(fl, g);
      });
    }
    // walls
    for (const side of [-1, 1]) {
      const q = [
        [side * 10.5, 0, 12],
        [side * 10.5, 0, -88],
        [side * 10.5, 9, -88],
        [side * 10.5, 9, 12],
      ].map(project);
      if (!q.some((p) => !p)) {
        push(190, () => {
          const g = ctx.createLinearGradient(0, q[2].y, 0, q[0].y);
          g.addColorStop(0, "rgba(26,33,46,1)");
          g.addColorStop(1, "rgba(12,16,24,1)");
          fillPoly(q, g);
        });
      }
    }
    // ceiling
    const ce = [
      [-10.5, 9, 12],
      [10.5, 9, 12],
      [10.5, 9, -88],
      [-10.5, 9, -88],
    ].map(project);
    if (!ce.some((p) => !p)) push(185, () => fillPoly(ce, "rgba(6,9,15,1)"));

    // light rails
    for (const x of [-6, -2, 2, 6]) {
      line3([x, 8.7, 10], [x, 8.7, -86], `rgba(${GOLD},0.14)`, 2);
      for (let z = 8; z > -86; z -= 8) {
        glow(x, 8.6, z, 1.5, 0.12 + 0.04 * Math.sin(time * 1.4 + z));
      }
    }

    // pools of warm light on the floor, one per chapter
    if (progress < 0.93) {
      for (const z of [1, -19, -31, -43, -55, -67, -79]) glow(0, 0.04, z, 7.5, 0.16);
    }

    // wall sconces
    for (const side of [-1, 1]) {
      for (let z = 6; z > -84; z -= 7) {
        const p = project([side * 10.2, 3.4, z]);
        if (!p) continue;
        push(p.z, () => {
          ctx.globalCompositeOperation = "lighter";
          const r = Math.max(6, 2.6 * p.s);
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
          g.addColorStop(0, "rgba(255,244,214,0.55)");
          g.addColorStop(0.3, "rgba(214,176,104,0.22)");
          g.addColorStop(1, "rgba(214,176,104,0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalCompositeOperation = "source-over";
        });
      }
    }

    // floor traces and travelling pulses
    for (const t of traces) {
      path3(t.pts, `rgba(${GOLD},0.3)`, 1.8);
      const prog = (t.phase + time * t.speed) % 1;
      const seg = prog * (t.pts.length - 1);
      const i0 = Math.floor(seg);
      const a = t.pts[i0];
      const b = t.pts[Math.min(i0 + 1, t.pts.length - 1)];
      const k = seg - i0;
      glow(lerp(a[0], b[0], k), 0.05, lerp(a[2], b[2], k), 0.9, 0.9);
    }
    for (const t of wallTraces) {
      path3(t.pts, `rgba(${GOLD},0.32)`, 1.6);
      const prog = (t.phase + time * t.speed) % 1;
      const seg = prog * (t.pts.length - 1);
      const i0 = Math.floor(seg);
      const a = t.pts[i0];
      const b = t.pts[Math.min(i0 + 1, t.pts.length - 1)];
      const k = seg - i0;
      glow(lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k), 0.7, 0.7);
    }
  }

  function drawArrival(time) {
    // evidence cabinets down both sides
    for (const side of [-1, 1]) {
      for (let i = 0; i < 5; i += 1) {
        const z = 7 - i * 4.6;
        box(side * 8.6, 1.9, z, 2.2, 3.5, 1.5, {
          color: [12, 17, 25],
          edge: true,
          alpha: 0.94,
        });
        glow(side * 8.6, 2.2 + Math.sin(time * 0.8 + i) * 0.15, z, 1.2, 0.3);
      }
    }
    // vault door at the far end
    billboard(0, 4.3, -86, 8.4, 8.4, (c, w, h, z) => {
      const a = alphaFor(z, 1, 0.7);
      const g = c.createRadialGradient(0, 0, 0, 0, 0, w / 2);
      g.addColorStop(0, "rgba(18,22,32,1)");
      g.addColorStop(0.7, "rgba(10,14,21,1)");
      g.addColorStop(1, "rgba(6,9,15,1)");
      c.fillStyle = g;
      c.beginPath();
      c.arc(0, 0, w / 2, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = `rgba(${GOLD},${0.75 * a})`;
      c.lineWidth = Math.max(1.5, w * 0.012);
      c.beginPath();
      c.arc(0, 0, w / 2, 0, Math.PI * 2);
      c.stroke();
      c.strokeStyle = `rgba(${GOLD},${0.28 * a})`;
      c.lineWidth = 1;
      c.beginPath();
      c.arc(0, 0, w * 0.42, 0, Math.PI * 2);
      c.stroke();
      c.beginPath();
      c.arc(0, 0, w * 0.2, 0, Math.PI * 2);
      c.stroke();
      for (let i = 0; i < 6; i += 1) {
        const a2 = (i / 6) * Math.PI * 2 + time * 0.04;
        c.beginPath();
        c.moveTo(Math.cos(a2) * w * 0.2, Math.sin(a2) * w * 0.2);
        c.lineTo(Math.cos(a2) * w * 0.42, Math.sin(a2) * w * 0.42);
        c.stroke();
      }
    });
    glow(0, 4.3, -85, 7, 0.5);
  }

  function drawTable(time) {
    const z = -19;
    box(0, 1.0, z, 6.4, 0.16, 2.2, { color: [15, 19, 27], edge: true });
    for (const dx of [-2.9, 2.9]) {
      for (const dz of [-0.85, 0.85]) box(dx, 0.48, z + dz, 0.14, 0.96, 0.14, { color: [13, 17, 24] });
    }
    // devices, each with an exhibit tag
    const devices = [
      { x: -2.0, w: 1.2, h: 0.45, d: 0.8, id: "01", name: "LAPTOP", hash: "3A7F6C9D1E2B4A8F5C0096EA" },
      { x: -0.7, w: 0.34, h: 0.08, d: 0.62, id: "02", name: "MOBILE", hash: "9C1B2A5E6D7F8C0AA8E4D1F2" },
      { x: 0.1, w: 0.2, h: 0.08, d: 0.44, id: "03", name: "USB DRIVE", hash: "F1E2D3C4B5A6978870E1D2C3" },
      { x: 0.55, w: 0.2, h: 0.08, d: 0.44, id: "04", name: "USB DRIVE", hash: "1A8B7C6D5E4F3029D7C6B5A4" },
    ];
    for (const d of devices) {
      box(d.x, 1.1 + d.h / 2, z + 0.1, d.w, d.h, d.d, { color: [26, 31, 42], edge: true });
      glow(d.x, 1.12, z + 0.1, 0.5, 0.16);
      billboard(d.x, 1.04, z + 1.02, 0.52, 0.26, (c, w, h, depth) => {
        const a = alphaFor(depth, 1, 0.6);
        c.fillStyle = `rgba(8,12,19,${0.92 * a})`;
        c.fillRect(-w / 2, -h / 2, w, h);
        c.strokeStyle = `rgba(${GOLD},${0.6 * a})`;
        c.lineWidth = 1.5;
        c.strokeRect(-w / 2, -h / 2, w, h);
        c.fillStyle = `rgba(${GOLD},${a})`;
        c.font = `700 ${Math.max(7, h * 0.3)}px ui-monospace, monospace`;
        c.textAlign = "center";
        c.fillText(d.id, 0, -h * 0.02);
        c.fillStyle = `rgba(${IVORY},${0.62 * a})`;
        c.font = `500 ${Math.max(5, h * 0.16)}px ui-monospace, monospace`;
        c.fillText("SHA256", 0, h * 0.26);
      });
    }
    // optical disc
    billboard(1.35, 1.06, z + 0.15, 0.5, 0.5, (c, w, h, depth) => {
      const a = alphaFor(depth, 1, 0.6);
      c.beginPath();
      c.ellipse(0, 0, w / 2, h / 4, 0, 0, Math.PI * 2);
      c.fillStyle = `rgba(26,30,40,${a})`;
      c.fill();
      c.strokeStyle = `rgba(${GOLD},${0.7 * a})`;
      c.lineWidth = 1.5;
      c.stroke();
    });
    // spotlight above the table
    glow(0, 5.6, z, 4.2, 0.34);
    line3([0, 8.6, z], [0, 6.2, z], `rgba(${GOLD},0.18)`, 2);
  }

  function drawBench(time) {
    const z = -31;
    box(0.4, 0.55, z, 5.4, 0.14, 2.3, { color: [18, 23, 32], edge: true });
    for (const dx of [-2.3, 3.1]) {
      for (const dz of [-0.9, 0.9]) box(0.4 + dx, 0.25, z + dz, 0.14, 0.5, 0.14, { color: [12, 16, 23] });
    }
    box(0.2, 0.95, z, 1.4, 0.3, 1.05, { color: [24, 29, 39], edge: true, emissiveTop: true });
    box(0.2, 1.55, z, 0.6, 0.8, 0.95, { color: [30, 35, 46], edge: true });
    for (let i = 0; i < 3; i += 1) glow(0.6, 1.62 - i * 0.16, z + 0.5, 0.22, 0.7);
    // streaming hash column
    billboard(0.2, 3.2, z, 1.5, 5.0, (c, w, h, depth) => {
      const a = alphaFor(depth, 1, 0.55);
      const r2 = rng(31);
      c.font = `500 ${Math.max(6, h * 0.035)}px ui-monospace, monospace`;
      c.textAlign = "center";
      const rows = 26;
      for (let i = 0; i < rows; i += 1) {
        const yy = -h / 2 + ((i / rows + ((time * 0.06) % 1)) % 1) * h;
        const fade = 1 - Math.abs(yy) / (h / 2);
        c.fillStyle = `rgba(${GOLD_LIGHT},${clamp(fade, 0, 1) * 0.75 * a})`;
        c.fillText(hex(r2, 8), 0, yy);
      }
    });
    // ledger
    billboard(3.4, 2.15, z + 1.2, 2.4, 3.0, (c, w, h, depth) => {
      const a = alphaFor(depth, 1, 0.5);
      c.fillStyle = `rgba(10,15,24,${0.9 * a})`;
      c.fillRect(-w / 2, -h / 2, w, h);
      c.strokeStyle = `rgba(${GOLD},${0.55 * a})`;
      c.lineWidth = 2;
      c.strokeRect(-w / 2, -h / 2, w, h);
      c.fillStyle = `rgba(${GOLD},${a})`;
      c.font = `600 ${Math.max(6, h * 0.06)}px ui-monospace, monospace`;
      c.textAlign = "left";
      c.fillText("HASH LEDGER", -w * 0.42, -h * 0.4);
      const r3 = rng(17);
      c.font = `500 ${Math.max(5, h * 0.045)}px ui-monospace, monospace`;
      for (let i = 0; i < 12; i += 1) {
        const yy = -h * 0.28 + i * h * 0.062;
        c.fillStyle = `rgba(${IVORY},${0.4 * a})`;
        c.fillText(String(i + 1).padStart(4, "0"), -w * 0.42, yy);
        c.fillStyle = `rgba(${GOLD},${0.72 * a})`;
        c.fillText(hex(r3, 10), -w * 0.26, yy);
        c.fillStyle = `rgba(${GOLD_LIGHT},${0.9 * a})`;
        c.fillText("\u2713", w * 0.36, yy);
      }
    });
    glow(0.2, 2.4, z, 2.6, 0.22);
  }

  function drawArtefacts(time) {
    const cz = -43;
    billboard(0, 3.6, cz, 1.4, 7.6, (c, w, h, depth) => {
      const a = alphaFor(depth, 1, 0.4);
      const g = c.createLinearGradient(0, -h / 2, 0, h / 2);
      g.addColorStop(0, `rgba(${GOLD},0)`);
      g.addColorStop(0.45, `rgba(${GOLD_LIGHT},${0.28 * a})`);
      g.addColorStop(0.6, `rgba(255,246,222,${0.5 * a})`);
      g.addColorStop(1, `rgba(${GOLD},0)`);
      c.fillStyle = g;
      c.fillRect(-w / 2, -h / 2, w, h);
    });
    for (const s of shards) {
      const bob = Math.sin(time * 0.6 + s.ph) * 0.25;
      billboard(s.x, s.y + bob, s.z, s.size * 1.5, s.size, (c, w, h, depth) => {
        const a = alphaFor(depth, 1, 0.5);
        const spin = time * s.spin + s.ph;
        c.rotate(Math.sin(spin) * 0.25);
        c.beginPath();
        c.moveTo(0, -h / 2);
        c.lineTo(w / 2, 0);
        c.lineTo(0, h / 2);
        c.lineTo(-w / 2, 0);
        c.closePath();
        c.fillStyle = `rgba(14,19,28,${0.72 * a})`;
        c.fill();
        c.strokeStyle = `rgba(${GOLD},${0.6 * a})`;
        c.lineWidth = 1.2;
        c.stroke();
        c.fillStyle = `rgba(${GOLD_LIGHT},${0.85 * a})`;
        c.font = `500 ${Math.max(5, h * 0.13)}px ui-monospace, monospace`;
        c.textAlign = "center";
        c.fillText(s.label, 0, h * 0.04);
      });
    }
    glow(0, 3.4, cz, 3.4, 0.3);
  }

  function drawTimeline(time) {
    const cz = cam.pos[2];
    for (const p of plates) {
      if (Math.abs(p.z - cz) < 3.2) continue;
      billboard(p.x, p.y, p.z, 2.8, 0.55, (c, w, h, depth) => {
        const a = alphaFor(depth, 1, 0.55);
        c.fillStyle = `rgba(10,15,24,${0.86 * a})`;
        c.fillRect(-w / 2, -h / 2, w, h);
        c.strokeStyle = `rgba(${GOLD},${0.4 * a})`;
        c.lineWidth = 1;
        c.strokeRect(-w / 2, -h / 2, w, h);
        c.fillStyle = `rgba(${IVORY},${0.8 * a})`;
        c.font = `500 ${Math.max(5, h * 0.42)}px ui-monospace, monospace`;
        c.textAlign = "left";
        c.fillText(p.label, -w * 0.44, h * 0.15);
      });
    }
    line3([0, 2.5, -44], [0, 2.5, -70], `rgba(${GOLD_LIGHT},0.55)`, 2.5);
    glow(0, 2.5, -70, 3.2, 0.5);
  }

  function drawNetwork(time) {
    const wall = [
      [-10.5, 0.2, -70],
      [10.5, 0.2, -70],
      [10.5, 8.8, -70],
      [-10.5, 8.8, -70],
    ].map(project);
    if (!wall.some((p) => !p)) {
      push(120, () => {
        const g = ctx.createLinearGradient(0, wall[2].y, 0, wall[0].y);
        g.addColorStop(0, "rgba(9,13,20,1)");
        g.addColorStop(1, "rgba(5,8,13,1)");
        fillPoly(wall, g);
      });
    }
    for (const t of circuit) {
      path3(t.pts, `rgba(${GOLD},0.34)`, 1.6);
      const prog = (t.phase + time * t.speed) % 1;
      const seg = prog * (t.pts.length - 1);
      const i0 = Math.floor(seg);
      const a = t.pts[i0];
      const b = t.pts[Math.min(i0 + 1, t.pts.length - 1)];
      const k = seg - i0;
      glow(lerp(a[0], b[0], k), lerp(a[1], b[1], k), -69.8, 0.9, 1);
    }
  }

  function drawReport(time) {
    for (const d of docs) {
      billboard(d.x, d.y, -80, 2.8, 2.0, (c, w, h, depth) => {
        const a = alphaFor(depth, 1, 0.45);
        c.fillStyle = `rgba(10,15,24,${0.9 * a})`;
        c.fillRect(-w / 2, -h / 2, w, h);
        c.strokeStyle = `rgba(${GOLD},${0.5 * a})`;
        c.lineWidth = 1.6;
        c.strokeRect(-w / 2, -h / 2, w, h);
        c.fillStyle = `rgba(${GOLD},${0.9 * a})`;
        c.font = `600 ${Math.max(5, h * 0.075)}px ui-monospace, monospace`;
        c.textAlign = "left";
        c.fillText(d.title, -w * 0.42, -h * 0.36);
        const r4 = rng(d.title.length + 3);
        if (d.kind === "text") {
          for (let i = 0; i < 8; i += 1) {
            c.fillStyle = `rgba(${IVORY},${0.26 * a})`;
            c.fillRect(-w * 0.42, -h * 0.22 + i * h * 0.075, w * (0.3 + r4() * 0.5), h * 0.022);
          }
        } else if (d.kind === "chart") {
          for (let i = 0; i < 7; i += 1) {
            const bh = h * (0.14 + r4() * 0.5);
            c.fillStyle = `rgba(${GOLD},${0.6 * a})`;
            c.fillRect(-w * 0.4 + i * w * 0.11, h * 0.36 - bh, w * 0.06, bh);
          }
        } else {
          for (let i = 0; i < 6; i += 1) {
            c.fillStyle = `rgba(${GOLD},${(0.14 + r4() * 0.3).toFixed(2)})`;
            c.fillRect(-w * 0.4 + i * w * 0.13, -h * 0.16, w * 0.1, h * 0.34);
          }
        }
      });
    }
    box(0, 0.45, -77, 3.0, 0.9, 1.4, { color: [16, 21, 30], edge: true });
    box(0, 0.98, -77, 1.7, 0.1, 2.2, { color: [12, 16, 24], edge: true, emissiveTop: true });
    glow(0, 1.2, -77, 2.0, 0.28);
  }

  function drawPlan(time) {
    const fl = [
      [-10.5, 0, 12],
      [10.5, 0, 12],
      [10.5, 0, -88],
      [-10.5, 0, -88],
    ].map(project);
    if (!fl.some((p) => !p)) {
      push(300, () => {
        const g = ctx.createLinearGradient(0, fl[0].y, 0, fl[3].y);
        g.addColorStop(0, "rgba(22,28,40,1)");
        g.addColorStop(1, "rgba(11,15,22,1)");
        fillPoly(fl, g);
        ctx.strokeStyle = `rgba(${GOLD},0.22)`;
        ctx.lineWidth = 1;
        for (let x = -9; x <= 9; x += 3) {
          const a = project([x, 0.01, 12]);
          const b = project([x, 0.01, -88]);
          if (!a || !b) continue;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
        for (let z = 6; z >= -86; z -= 8) {
          const a = project([-10.5, 0.01, z]);
          const b = project([10.5, 0.01, z]);
          if (!a || !b) continue;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      });
    }
    // traces between the nodes
    const order = [...nodes].sort((a, b) => a.z - b.z);
    for (let i = 0; i < order.length - 1; i += 1) {
      const a = order[i];
      const b = order[i + 1];
      line3([a.x, 0.02, a.z], [b.x, 0.02, b.z], `rgba(${GOLD},0.4)`, 2);
    }
    glow(0, 0.03, -64, 16, 0.34);
  }

  function drawCollective(time) {
    for (const n of nodes) {
      glow(n.x, n.y, n.z, 2.4, 0.55 + 0.18 * Math.sin(time * 1.6 + n.ph));
      billboard(n.x, n.y + 0.9, n.z, 1.2, 0.6, (c, w, h, depth) => {
        const a = alphaFor(depth, 1, 0.3);
        c.fillStyle = `rgba(${GOLD},${0.85 * a})`;
        c.font = `600 ${Math.max(5, h * 0.5)}px ui-monospace, monospace`;
        c.textAlign = "center";
        c.fillText(String(n.n).padStart(2, "0"), 0, h * 0.2);
      });
    }
  }

  function drawDust(time) {
    for (const d of dust) {
      const y = d.y + Math.sin(time * 0.35 + d.ph) * 0.35;
      const p = project([d.x, y, d.z]);
      if (!p) continue;
      const r = Math.max(0.3, d.r * p.s * 0.005);
      push(p.z, () => {
        ctx.globalCompositeOperation = "lighter";
        ctx.fillStyle = `rgba(${GOLD_LIGHT},${clamp(0.34 - p.z / 200, 0.03, 0.26)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalCompositeOperation = "source-over";
      });
    }
  }

  /* ------------------------------- render ------------------------------ */

  function render(progress, time, pointer) {
    const c = cameraAt(progress);
    cam = { pos: c.pos };
    const look = [
      c.look[0] + (pointer ? pointer.x * 1.6 : 0),
      c.look[1] + (pointer ? -pointer.y * 1.2 : 0),
      c.look[2],
    ];
    fwd = norm(sub(look, c.pos));
    right = norm(cross(fwd, [0, 1, 0]));
    up = cross(right, fwd);
    f = H / 2 / Math.tan((c.fov * Math.PI) / 360);

    queue.length = 0;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, "#04060b");
    bg.addColorStop(0.55, BG);
    bg.addColorStop(1, "#02040a");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    drawShell(time, progress);
    const near = (c, spread = 0.075) => Math.abs(progress - c) < spread;
    if (near(0.04, 0.09)) drawArrival(time);
    if (near(0.3)) drawTable(time);
    if (near(0.43)) drawBench(time);
    if (near(0.55)) drawArtefacts(time);
    if (near(0.68)) drawTimeline(time);
    if (near(0.79)) drawNetwork(time);
    if (near(0.9, 0.06)) drawReport(time);
    if (progress > 0.925) {
      drawPlan(time);
      drawCollective(time);
    }
    drawDust(time);

    queue.sort((a, b) => b.z - a.z);
    for (const item of queue) item.fn();

    // warm haze low in the frame
    const haze = ctx.createLinearGradient(0, H * 0.55, 0, H);
    haze.addColorStop(0, "rgba(214,176,104,0)");
    haze.addColorStop(1, "rgba(214,176,104,0.05)");
    ctx.fillStyle = haze;
    ctx.fillRect(0, 0, W, H);
  }

  function resize(width, height) {
    dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    W = width;
    H = height;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.width = `${W}px`;
    canvas.style.height = `${H}px`;
  }

  return { render, resize };
}
