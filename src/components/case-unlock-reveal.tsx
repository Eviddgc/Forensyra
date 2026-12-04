"use client";

import { useEffect, useRef } from "react";

/** Total length of the reveal in ms. The caller navigates a little before the end. */
export const REVEAL_MS = 4300;

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const easeOut = (u: number) => 1 - Math.pow(1 - u, 3);
const easeInOut = (u: number) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);

type Dust = { sx: number; sy: number; tx: number; ty: number; d: number; sz: number; ph: number; sw: number; ox: number; oy: number };
type Shard = { pts: [number, number][]; sx: number; sy: number; ax: number; ay: number; z0: number; rot: number; spin: number; t0: number; size: number; flip: number };

/**
 * The reveal that plays after a correct key: gold dust and glass shards swirl in
 * 3D and assemble into the beveled gold title, then the camera pushes through it
 * into the page. The background stays transparent so the site shows through.
 */
export function CaseUnlockReveal({ reduced = false }: { reduced?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced) return;
    const canvas = canvasRef.current;
    const titleEl = titleRef.current;
    const root = rootRef.current;
    if (!canvas || !titleEl || !root) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const W = window.innerWidth;
    const H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.width = `${W}px`;
    canvas.style.height = `${H}px`;

    const label = "CASE FILE 001";
    const family = getComputedStyle(titleEl).fontFamily;
    const spacing = 0.1;
    // fit the title to the width
    const probe = document.createElement("canvas").getContext("2d")!;
    let fs = 160;
    probe.font = `700 ${fs}px ${family}`;
    (probe as unknown as { letterSpacing: string }).letterSpacing = `${spacing * fs}px`;
    const w160 = probe.measureText(label).width;
    fs = Math.min(150, Math.floor((W * 0.84 * 160) / w160));
    root.style.setProperty("--fz-t-size", `${fs}px`);
    root.style.setProperty("--fz-t-space", `${spacing}em`);

    // sample the title as target points
    const off = document.createElement("canvas");
    off.width = W;
    off.height = H;
    const o = off.getContext("2d", { willReadFrequently: true })!;
    o.fillStyle = "#fff";
    o.textBaseline = "middle";
    o.textAlign = "center";
    o.font = `700 ${fs}px ${family}`;
    (o as unknown as { letterSpacing: string }).letterSpacing = `${spacing * fs}px`;
    const cy = H * 0.5;
    o.fillText(label, W / 2 + (spacing * fs) / 2, cy);
    const data = o.getImageData(0, 0, W, H).data;
    const step = Math.max(2, Math.round(fs / 30));
    const targets: [number, number][] = [];
    for (let y = 0; y < H; y += step) {
      for (let x = 0; x < W; x += step) {
        if (data[(y * W + x) * 4 + 3] > 128) targets.push([x, y]);
      }
    }

    // keep the particle count phone-friendly
    const cap = W < 700 ? 900 : 2400;
    if (targets.length > cap) {
      const keep = cap / targets.length;
      const rr = rng(5);
      for (let i = targets.length - 1; i >= 0; i--) if (rr() > keep) targets.splice(i, 1);
    }
    const r = rng(1701);
    const cx = W / 2;
    const dust: Dust[] = targets.map(([tx, ty]) => {
      const ang = r() * Math.PI * 2;
      const rad = Math.max(W, H) * (0.45 + r() * 0.7);
      return {
        sx: cx + Math.cos(ang) * rad,
        sy: cy + Math.sin(ang) * rad * 0.7,
        tx: tx + (r() - 0.5) * 1.5,
        ty: ty + (r() - 0.5) * 1.5,
        d: r() * 0.38,
        sz: 1.1 + r() * 2.0,
        ph: r() * 6.28,
        sw: (r() < 0.5 ? -1 : 1) * (0.6 + r() * 1.1),
        ox: (r() - 0.5) * 2,
        oy: (r() - 0.5) * 2,
      };
    });
    // loose ambient dust that is not part of the letters
    const ambient: Dust[] = Array.from({ length: W < 700 ? 90 : 220 }, () => {
      const ang = r() * Math.PI * 2;
      const rad = Math.max(W, H) * (0.1 + r() * 0.6);
      const x = cx + Math.cos(ang) * rad;
      const y = cy + Math.sin(ang) * rad * 0.6;
      return { sx: x, sy: y, tx: x, ty: y, d: r(), sz: 0.6 + r() * 1.4, ph: r() * 6.28, sw: (r() < 0.5 ? -1 : 1) * (0.4 + r()), ox: r(), oy: r() };
    });
    const shards: Shard[] = Array.from({ length: W < 700 ? 16 : 26 }, () => {
      const n = 3 + Math.floor(r() * 2);
      const pts: [number, number][] = [];
      for (let k = 0; k < n; k++) {
        const a = (k / n) * Math.PI * 2 + r() * 0.8;
        const rr = 0.45 + r() * 0.55;
        pts.push([Math.cos(a) * rr, Math.sin(a) * rr * (0.6 + r() * 0.5)]);
      }
      const ang = r() * Math.PI * 2;
      const rad = Math.max(W, H) * (0.5 + r() * 0.5);
      return {
        pts,
        sx: cx + Math.cos(ang) * rad,
        sy: cy + Math.sin(ang) * rad * 0.75,
        ax: cx + (r() - 0.5) * W * 0.8,
        ay: cy + (r() - 0.5) * H * 0.55,
        z0: 0.4 + r() * 1.6,
        rot: r() * 6.28,
        spin: (r() - 0.5) * 3,
        t0: 0.45 + r() * 0.8,
        size: 26 + r() * 110,
        flip: 0.5 + r() * 1.6,
      };
    });

    const T_DUST = 600; // dust starts
    const T_DONE = 2900; // letters formed
    const T_PUSH = 3500; // camera pushes through
    let raf = 0;
    let lite = false;
    let last = performance.now();
    let slow = 0;
    const startAt = performance.now();

    function draw(t: number) {
      const g = ctx!;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, W, H);
      const push = easeInOut(clamp((t - T_PUSH) / (REVEAL_MS - T_PUSH - 150)));
      const zoom = 1 + push * 1.6;
      g.save();
      g.translate(cx, cy);
      g.scale(zoom, zoom);
      g.translate(-cx, -cy);

      // soft gold bloom behind the title as it forms
      const form = easeOut(clamp((t - 1500) / 1800));
      if (form > 0) {
        const grad = g.createRadialGradient(cx, cy, 0, cx, cy, Math.max(W, H) * 0.55);
        grad.addColorStop(0, `rgba(236,200,120,${0.22 * form})`);
        grad.addColorStop(0.45, `rgba(214,176,104,${0.08 * form})`);
        grad.addColorStop(1, "rgba(214,176,104,0)");
        g.fillStyle = grad;
        g.fillRect(0, 0, W, H);
      }

      g.globalCompositeOperation = "lighter";
      const fade = 1 - clamp((t - 3000) / 700); // dust hands over to the solid letters
      g.fillStyle = "#ffd98a";
      let di = 0;
      for (const p of dust) {
        if (lite && (di++ & 1)) continue;
        const u = clamp((t - T_DUST - p.d * 1000) / (T_DONE - T_DUST - 700));
        const e = easeOut(u);
        const swirl = (1 - e) * 140 * p.sw * Math.sin(u * 3.2 + p.ph);
        const dx = p.tx - p.sx;
        const dy = p.ty - p.sy;
        const len = Math.hypot(dx, dy) || 1;
        let x = p.sx + dx * e + (-dy / len) * swirl;
        let y = p.sy + dy * e + (dx / len) * swirl;
        const jitter = u >= 1 ? 1.2 : 0;
        x += Math.sin(t / 380 + p.ph) * jitter * p.ox;
        y += Math.cos(t / 420 + p.ph) * jitter * p.oy;
        const spark = 0.7 + 0.3 * Math.sin(t / 130 + p.ph * 3);
        const a = clamp(u * 2.2) * fade * spark;
        if (a <= 0.01) continue;
        g.globalAlpha = Math.min(1, a);
        const s = p.sz * (u < 1 ? 1 + (1 - u) * 0.8 : 1) * (lite ? 1.35 : 1);
        g.fillRect(x - s / 2, y - s / 2, s, s);
      }
      g.globalAlpha = 1;
      g.fillStyle = "#ffe0a0";
      for (const p of ambient) {
        if (lite) break;
        const drift = t / 1000;
        const x = p.sx + Math.cos(drift * p.sw + p.ph) * 60 * p.ox;
        const y = p.sy + Math.sin(drift * p.sw + p.ph) * 40 * p.oy - drift * 6;
        const a = clamp((t - 300) / 800) * (0.25 + 0.35 * Math.sin(t / 300 + p.ph * 2)) * (1 - clamp((t - 3600) / 500));
        if (a <= 0.01) continue;
        g.globalAlpha = Math.min(1, a);
        g.fillRect(x - p.sz, y - p.sz, p.sz * 2, p.sz * 2);
      }
      g.globalAlpha = 1;
      g.globalCompositeOperation = "source-over";

      // glass shards
      for (const s of shards) {
        const u = clamp((t - s.t0 * 1000) / 1700);
        const e = easeOut(u);
        const out = clamp((t - 2500) / 1500); // later they fly past the camera
        let x = s.sx + (s.ax - s.sx) * e;
        let y = s.sy + (s.ay - s.sy) * e;
        x += (x - cx) * out * 1.4 * s.z0;
        y += (y - cy) * out * 1.4 * s.z0;
        const scale = (0.5 + (1 - e) * s.z0 + out * 1.8 * s.z0) * s.size;
        const a = clamp(u * 2) * (1 - clamp((t - 3600) / 500));
        if (a <= 0.01) continue;
        const rot = s.rot + (t / 1000) * s.spin;
        const fx = Math.cos((t / 1000) * s.flip + s.rot); // fake 3D flip
        g.save();
        g.translate(x, y);
        g.rotate(rot);
        g.scale(Math.max(0.12, Math.abs(fx)), 1);
        g.beginPath();
        s.pts.forEach(([px, py], i) => (i ? g.lineTo(px * scale, py * scale) : g.moveTo(px * scale, py * scale)));
        g.closePath();
        g.fillStyle = `rgba(255,236,190,${0.2 * a})`;
        g.fill();
        g.lineWidth = 1.2;
        g.strokeStyle = `rgba(255,234,170,${0.8 * a})`;
        g.stroke();
        g.restore();
      }
      g.restore();
    }

    const dbg = window as unknown as { __fzReveal?: number };
    const loop = (now: number) => {
      const t = dbg.__fzReveal ?? now - startAt;
      const dt = now - last;
      last = now;
      if (!lite && dbg.__fzReveal === undefined) {
        slow = dt > 24 ? slow + 1 : Math.max(0, slow - 1);
        if (slow > 8) lite = true; // drop to a lighter draw if frames run long
      }
      draw(t);
      if (t < REVEAL_MS + 400) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  return (
    <div ref={rootRef} className={reduced ? "fz-rv fz-rv-reduced" : "fz-rv"} aria-hidden="true">
      <canvas ref={canvasRef} className="fz-rv-canvas" />
      <i className="fz-rv-bar fz-rv-bar-t" />
      <i className="fz-rv-bar fz-rv-bar-b" />
      <div className="fz-rv-stage">
        <div ref={titleRef} className="fz-rv-title">
          <span className="fz-rv-ext" data-t="CASE FILE 001">CASE FILE 001</span>
          <span className="fz-rv-face">CASE FILE 001</span>
          <i className="fz-rv-streak" />
        </div>
        <p className="fz-rv-sub">Evidence unsealed</p>
      </div>
    </div>
  );
}
