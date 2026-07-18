"use client";

import { motion } from "motion/react";

import {
  GATHER_DURATION_SECONDS,
} from "./loading.config";

import type {
  LoadingPhase,
} from "./loading.types";

type RootEnergyProps = {
  phase: LoadingPhase;
};

export default function RootEnergy({
  phase,
}: RootEnergyProps) {
  return (
    <motion.div
      className="
        pointer-events-none
        absolute
        bottom-[4vh]
        left-1/2
        z-10
        -translate-x-1/2
      "
      initial={{
        opacity: 0,
        scale: 0.25,
      }}
      animate={
        phase === "gathering"
          ? {
              opacity: [0, 1, 0.85],
              scale: [0.25, 2.3, 1],
            }
          : phase === "tree"
            ? {
                opacity: 0.55,
                scale: 0.8,
              }
            : {
                opacity: 0,
                scale: 0.25,
              }
      }
      transition={{
        duration:
          phase === "tree"
            ? 0.4
            : GATHER_DURATION_SECONDS,

        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <div
        className="h-2 w-2 rounded-full bg-white"
        style={{
          boxShadow: `
            0 0 14px 5px rgba(195, 225, 255, 0.8),
            0 0 55px 18px rgba(130, 185, 235, 0.35)
          `,
        }}
      />
    </motion.div>
  );
}