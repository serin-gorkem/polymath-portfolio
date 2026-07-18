"use client";

import { motion } from "motion/react";

import {
  INITIALIZING_DURATION_SECONDS,
} from "./loading.config";

export default function LoadingStatus() {
  return (
    <motion.div
      className="
        pointer-events-none
        absolute
        inset-0
        z-10
        flex
        items-center
        justify-center
      "
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: [0, 1, 1, 0],
      }}
      transition={{
        duration:
          INITIALIZING_DURATION_SECONDS,

        times: [0, 0.08, 0.9, 1],

        ease: "easeInOut",
      }}
    >
      <motion.div
        className="
          relative
          flex
          w-[280px]
          flex-col
          items-center
          sm:w-[360px]
        "
        initial={{
          opacity: 0,
          scaleX: 0.88,
          filter: "blur(8px)",
        }}
        animate={{
          opacity: [0, 1, 1, 0],

          scaleX: [0.88, 1, 1, 1.04],

          filter: [
            "blur(8px)",
            "blur(0px)",
            "blur(0px)",
            "blur(4px)",
          ],
        }}
        transition={{
          duration:
            INITIALIZING_DURATION_SECONDS,

          times: [0, 0.09, 0.9, 1],

          ease: [
            0.22,
            0.72,
            0.18,
            1,
          ],
        }}
      >
        <span className="text-[9px] font-light tracking-[0.55em] text-white/40 sm:text-[10px]">
          INITIALIZING
        </span>

        <span className="mt-2 text-xs font-light tracking-[0.32em] text-white/90 sm:text-sm">
          EXPERIENCE ARCHIVE
        </span>

        <div className="relative mt-5 h-px w-full overflow-hidden bg-white/15">
          <motion.div
            className="
              absolute
              inset-y-0
              left-0
              w-full
              origin-left
              bg-white/80
              shadow-[0_0_12px_rgba(220,235,255,0.9)]
            "
            initial={{
              scaleX: 0,
              opacity: 0,
            }}
            animate={{
              scaleX: [0, 0, 1, 1],
              opacity: [0, 1, 1, 0.7],
            }}
            transition={{
              duration:
                INITIALIZING_DURATION_SECONDS,

              times: [0, 0.08, 0.28, 1],

              ease: [
                0.65,
                0,
                0.35,
                1,
              ],
            }}
          />

          <motion.span
            className="
              absolute
              top-1/2
              h-2
              w-8
              -translate-y-1/2
              bg-gradient-to-r
              from-transparent
              via-white
              to-transparent
              blur-[2px]
            "
            initial={{
              left: "-10%",
              opacity: 0,
            }}
            animate={{
              left: [
                "-10%",
                "-10%",
                "94%",
                "94%",
              ],

              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration:
                INITIALIZING_DURATION_SECONDS,

              times: [
                0,
                0.08,
                0.28,
                0.36,
              ],

              ease: [
                0.65,
                0,
                0.35,
                1,
              ],
            }}
          />
        </div>

        <motion.span
          className="
            mt-2
            self-end
            font-mono
            text-[8px]
            tracking-[0.18em]
            text-white/30
          "
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration:
              INITIALIZING_DURATION_SECONDS,

            times: [0, 0.18, 0.9, 1],
          }}
        >
          ARCHIVE CONNECTION ESTABLISHED
        </motion.span>
      </motion.div>
    </motion.div>
  );
}