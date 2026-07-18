export type LoadingPhase =
  | "initializing"
  | "gathering"
  | "tree";

export type Fragment = {
  id: number;

  left: number;
  top: number;

  width: number;
  height: number;

  startZ: number;
  endZ: number;

  moveX: number;
  moveY: number;

  rotateX: number;
  rotateY: number;
  rotateZ: number;

  opacity: number;

  duration: number;
  delay: number;
  repeatDelay: number;
  gatherDelay: number;

  blur: number;
};

export type TreeFragment = {
  id: number;

  row: number;
  column: number;

  delay: number;
  duration: number;

  offsetX: number;
  offsetY: number;

  rotate: number;
};

export type Viewport = {
  width: number;
  height: number;
};