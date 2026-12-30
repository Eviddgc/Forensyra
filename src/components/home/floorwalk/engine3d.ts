// Desktop engine: the photoreal three.js walk.
// Loaded through a dynamic import from floorwalk.tsx, so the three.js bundle
// never reaches the phone fallback path. The lighter canvas engine (./engine.js)
// stays as that fallback.
import { createScene } from "./scene3d.js";

export type Engine = {
  render: (progress: number, time: number, pointer?: { x: number; y: number } | null) => void;
  resize: (width: number, height: number) => void;
  dispose: () => void;
};

// Phones get the same walk with a lighter scene (no mirror, no depth of field,
// no afterimage, small shadow map). Only devices that cannot do WebGL2, or
// asked for reduced motion, fall back to the canvas engine.
export function isLite(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 1024;
}

export function supportsWalk3d(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const mem = (navigator as unknown as { deviceMemory?: number }).deviceMemory ?? 8;
  if (mem < 3) return false;
  try {
    const probe = document.createElement("canvas");
    if (!probe.getContext("webgl2")) return false;
  } catch {
    return false;
  }
  return true;
}

export function createEngine3d(canvas: HTMLCanvasElement): Engine {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const lite = isLite();
  const scene = createScene(canvas, { width, height, lite });
  const dpr = () => Math.min(window.devicePixelRatio || 1, lite ? 1.75 : 1.5);
  let ratio = dpr();
  scene.renderer.setPixelRatio(ratio);
  scene.resize(width, height);

  // Pixel-ratio governor. The phone targets 45fps (22ms a frame); a mid-range
  // Mali will not hold that at 1.75 dpr in a room this lit, so if scrolling
  // runs slow we step the resolution down instead of stuttering.
  const frameMs: number[] = [];
  let lastFrame = 0;
  function governor() {
    if (frameMs.length < 40) return;
    const sorted = frameMs.slice().sort((a, b) => a - b);
    const med = sorted[Math.floor(sorted.length / 2)] || 0;
    frameMs.length = 0;
    const next = med > 30 ? Math.min(ratio, 1) : med > 22 ? Math.min(ratio, 1.25) : ratio;
    if (next < ratio - 0.01) {
      ratio = next;
      scene.renderer.setPixelRatio(ratio);
      scene.resize(window.innerWidth, window.innerHeight);
    }
  }

  // Debug HUD, only behind ?fwdebug=1. It exists so tuning rests on the real
  // phone rather than a guess: fps, frame cost, pixel ratio, and how much the
  // scene actually draws.
  let hud: HTMLDivElement | null = null;
  try {
    if (typeof location !== 'undefined' && new URLSearchParams(location.search).get('fwdebug') === '1') {
      hud = document.createElement('div');
      hud.setAttribute('aria-hidden', 'true');
      hud.style.cssText = [
        'position:fixed', 'left:8px', 'top:8px', 'z-index:9999', 'pointer-events:none',
        'font:12px/1.45 ui-monospace,SFMono-Regular,Menlo,monospace', 'color:#f3e8d2',
        'background:rgba(6,10,16,.82)', 'border:1px solid rgba(226,193,132,.45)',
        'border-radius:6px', 'padding:6px 8px', 'white-space:pre',
      ].join(';');
      document.body.appendChild(hud);
    }
  } catch { hud = null; }
  // Count every pass in the frame, not just the last one the composer ran.
  (scene.renderer as unknown as { info: { autoReset: boolean } }).info.autoReset = false;
  let hudFrames = 0;
  let hudSince = 0;

  return {
    render(progress, time) {
      const now = typeof performance !== 'undefined' ? performance.now() : 0;
      if (lastFrame) frameMs.push(now - lastFrame);
      lastFrame = now;
      governor();
      (scene.renderer as unknown as { info: { reset: () => void } }).info.reset();
      // A single pass: the afterimage pass already carries the trail, and a
      // second render on a fast scroll smears the frame.
      scene.render(progress, time);
      if (hud) {
        hudFrames += 1;
        const t = performance.now();
        if (!hudSince) hudSince = t;
        if (t - hudSince > 400) {
          const fps = (hudFrames * 1000) / (t - hudSince);
          const info = (scene.renderer as unknown as { info: { render: { calls: number; triangles: number } } }).info.render;
          hud.textContent = [
            `fps   ${fps.toFixed(0)}`,
            `ms    ${(1000 / Math.max(fps, 1)).toFixed(1)}`,
            `dpr   ${ratio.toFixed(2)}`,
            `px    ${Math.round(window.innerWidth * ratio)}x${Math.round(window.innerHeight * ratio)}`,
            `calls ${info.calls}`,
            `tris  ${(info.triangles / 1000).toFixed(0)}k`,
            `p     ${progress.toFixed(2)}`,
          ].join('\n');
          hudFrames = 0;
          hudSince = t;
        }
      }
    },
    resize(w, h) {
      ratio = dpr();
      frameMs.length = 0;
      scene.renderer.setPixelRatio(ratio);
      scene.resize(w, h);
    },
    dispose() {
      scene.renderer.dispose();
    },
  };
}
