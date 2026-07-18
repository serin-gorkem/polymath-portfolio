"use client";

import { motion } from "motion/react";

import {
  GATHER_DURATION_SECONDS,
  ROOT_X_RATIO,
  ROOT_Y_RATIO,
} from "./loading.config";

import type {
  Fragment,
  LoadingPhase,
  Viewport,
} from "./loading.types";

type AnimusFragmentsProps = {
  fragments: Fragment[];
  phase: LoadingPhase;
  viewport: Viewport;
};

export default function AnimusFragments({
  fragments,
  phase,
  viewport,
}: AnimusFragmentsProps) {
  const hasGathered =
    phase === "gathering" || phase === "tree";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{
        perspective: "900px",
        perspectiveOrigin: "50% 50%",
        transformStyle: "preserve-3d",
      }}
    >
      {fragments.map((fragment) => {
        const fragmentCenterX =
          viewport.width *
            (fragment.left / 100) +
          fragment.width / 2;

        const fragmentCenterY =
          viewport.height *
            (fragment.top / 100) +
          fragment.height / 2;

        const rootX =
          viewport.width * ROOT_X_RATIO;

        const rootY =
          viewport.height * ROOT_Y_RATIO;

        const targetX =
          rootX - fragmentCenterX;

        const targetY =
          rootY - fragmentCenterY;

        return (
          <motion.div
            key={fragment.id}
            className="
              absolute
              border
              border-white
              bg-white/[0.045]
              shadow-[0_0_14px_rgba(190,220,255,0.4)]
              [backface-visibility:hidden]
            "
            style={{
              left: `${fragment.left}%`,
              top: `${fragment.top}%`,

              width: `${fragment.width}px`,
              height: `${fragment.height}px`,

              transformStyle: "preserve-3d",
              transformOrigin: "center center",

              willChange:
                "transform, opacity, filter",
            }}
            initial={{
              x: 0,
              y: 0,
              z: fragment.startZ,

              opacity: 0,
              scale: 0.35,

              rotateX: fragment.rotateX,
              rotateY: fragment.rotateY,
              rotateZ: fragment.rotateZ,

              filter: `blur(${fragment.blur}px)`,
            }}
            animate={
              hasGathered
                ? {
                    x: targetX,
                    y: targetY,
                    z: 0,

                    opacity: 0,
                    scale: 0.02,

                    rotateX: 0,
                    rotateY: 0,
                    rotateZ: 0,

                    filter: "blur(3px)",
                  }
                : {
                    x: [
                      0,
                      fragment.moveX * 0.12,
                      fragment.moveX * 0.45,
                      fragment.moveX,
                    ],

                    y: [
                      0,
                      fragment.moveY * 0.12,
                      fragment.moveY * 0.45,
                      fragment.moveY,
                    ],

                    z: [
                      fragment.startZ,
                      fragment.startZ * 0.65,
                      fragment.startZ * 0.18,
                      fragment.endZ,
                    ],

                    opacity: [
                      0,
                      fragment.opacity * 0.7,
                      fragment.opacity,
                      0,
                    ],

                    scale: [
                      0.35,
                      0.7,
                      1.15,
                      1.8,
                    ],

                    rotateX: [
                      fragment.rotateX,
                      fragment.rotateX * 0.75,
                      fragment.rotateX * 0.25,
                      0,
                    ],

                    rotateY: [
                      fragment.rotateY,
                      fragment.rotateY * 0.75,
                      fragment.rotateY * 0.25,
                      0,
                    ],

                    rotateZ: [
                      fragment.rotateZ,
                      fragment.rotateZ * 0.65,
                      fragment.rotateZ * 0.2,
                      0,
                    ],

                    filter: [
                      `blur(${fragment.blur}px)`,
                      "blur(1px)",
                      "blur(0px)",
                      "blur(2px)",
                    ],
                  }
            }
            transition={
              hasGathered
                ? {
                    duration:
                      GATHER_DURATION_SECONDS,

                    delay:
                      fragment.gatherDelay,

                    ease: [
                      0.45,
                      0,
                      0.9,
                      0.3,
                    ],
                  }
                : {
                    duration:
                      fragment.duration,

                    delay: fragment.delay,

                    repeat: Infinity,

                    repeatDelay:
                      fragment.repeatDelay,

                    ease: [
                      0.22,
                      0.72,
                      0.18,
                      1,
                    ],

                    times: [
                      0,
                      0.08,
                      0.82,
                      1,
                    ],
                  }
            }
          />
        );
      })}
    </div>
  );
}