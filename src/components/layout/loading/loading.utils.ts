import {
  FRAGMENT_COUNT,
  TREE_COLUMNS,
  TREE_ROWS,
} from "./loading.config";

import type {
  Fragment,
  TreeFragment,
} from "./loading.types";

function pseudoRandom(seed: number): number {
  const value =
    Math.sin(seed * 12.9898) * 43758.5453;

  return value - Math.floor(value);
}

export function generateFragments(): Fragment[] {
  return Array.from(
    { length: FRAGMENT_COUNT },
    (_, index) => {
      const random = (offset: number) =>
        pseudoRandom(index * 100 + offset);

      const left = random(1) * 80 + 10;
      const top = random(2) * 90 + 5;

      const shapeType = random(3);

      let width: number;
      let height: number;

      if (shapeType < 0.2) {
        const size = random(4) * 12 + 6;

        width = size;
        height = size;
      } else if (shapeType < 0.7) {
        width = random(5) * 8 + 4;
        height = random(6) * 42 + 18;
      } else {
        width = random(7) * 48 + 18;
        height = random(8) * 7 + 3;
      }

      const distanceFromCenterX = left - 50;
      const distanceFromCenterY = top - 50;

      return {
        id: index,

        left,
        top,

        width,
        height,

        startZ: -(random(9) * 900 + 900),
        endZ: random(10) * 280 + 100,

        moveX:
          distanceFromCenterX *
          (random(11) * 1.1 + 0.45),

        moveY:
          distanceFromCenterY *
          (random(12) * 0.7 + 0.25),

        rotateX: random(13) * 50 - 25,
        rotateY: random(14) * 70 - 35,
        rotateZ: random(15) * 18 - 9,

        opacity: random(16) * 0.35 + 0.18,

        duration: random(17) * 1.8 + 3.2,
        delay: random(18) * 0.55,

        repeatDelay:
          random(19) * 0.25 + 0.05,

        gatherDelay: random(20) * 0.08,

        blur: random(21) * 4 + 1,
      };
    },
  );
}

export function generateTreeFragments(): TreeFragment[] {
  return Array.from(
    {
      length: TREE_COLUMNS * TREE_ROWS,
    },
    (_, index) => {
      const row = Math.floor(
        index / TREE_COLUMNS,
      );

      const column = index % TREE_COLUMNS;

      const random = (offset: number) =>
        pseudoRandom(index * 200 + offset);

      const distanceFromBottom =
        TREE_ROWS - 1 - row;

      const bottomToTopDelay =
        distanceFromBottom * 0.12;

      const randomDelay = random(1) * 0.14;

      return {
        id: index,

        row,
        column,

        delay:
          bottomToTopDelay + randomDelay,

        duration:
          random(2) * 0.22 + 0.42,

        offsetX: random(3) * 40 - 20,
        offsetY: random(4) * 24 + 14,

        rotate: random(5) * 4 - 2,
      };
    },
  );
}