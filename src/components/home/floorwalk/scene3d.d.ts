export declare const STOPS: { p: number; pos: number[]; look: number[]; fov: number }[];
export declare function createScene(
  canvas: HTMLCanvasElement,
  opts?: { width?: number; height?: number; lite?: boolean },
): {
  render: (progress: number, time?: number) => void;
  resize: (width: number, height: number) => void;
  renderer: { setPixelRatio: (n: number) => void; dispose: () => void };
  scene: unknown;
  camera: unknown;
};
