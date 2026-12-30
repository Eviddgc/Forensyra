export declare const STOPS: { p: number; pos: number[]; look: number[]; fov: number }[];
export declare function createEngine(canvas: HTMLCanvasElement): {
  render: (
    progress: number,
    time: number,
    pointer: { x: number; y: number } | null,
  ) => void;
  resize: (width: number, height: number) => void;
};
