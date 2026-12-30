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

export function supportsWalk3d(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (window.matchMedia("(pointer: coarse)").matches) return false;
  if (window.innerWidth < 1024 || window.innerHeight < 560) return false;
  const mem = (navigator as unknown as { deviceMemory?: number }).deviceMemory ?? 8;
  if (mem < 4) return false;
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
  const scene = createScene(canvas, { width, height });
  const dpr = () => Math.min(window.devicePixelRatio || 1, 1.5);
  scene.renderer.setPixelRatio(dpr());
  scene.resize(width, height);
  let last = 0;
  return {
    render(progress, time) {
      // Warm the afterimage trail on a jump so the motion blur reads as travel.
      if (last !== 0 && Math.abs(progress - last) > 0.08) {
        scene.render(Math.max(0, progress - 0.004), time);
      }
      last = progress;
      scene.render(progress, time);
    },
    resize(w, h) {
      scene.renderer.setPixelRatio(dpr());
      scene.resize(w, h);
    },
    dispose() {
      scene.renderer.dispose();
    },
  };
}
