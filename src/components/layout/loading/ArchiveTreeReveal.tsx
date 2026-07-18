"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

import {
  TREE_COLUMNS,
  TREE_DESKTOP_SRC,
  TREE_MOBILE_SRC,
  TREE_REVEAL_DURATION_SECONDS,
  TREE_ROWS,
} from "./loading.config";

import type {
  LoadingPhase,
  TreeFragment,
} from "./loading.types";

type ArchiveTreeRevealProps = {
  phase: LoadingPhase;
  treeFragments: TreeFragment[];
};

type TreeVariant = "mobile" | "desktop";

function useTreeVariant(): TreeVariant {
  const [variant, setVariant] =
    useState<TreeVariant>("desktop");

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(max-width: 767px)",
    );

    const updateVariant = () => {
      setVariant(
        mediaQuery.matches
          ? "mobile"
          : "desktop",
      );
    };

    updateVariant();

    mediaQuery.addEventListener(
      "change",
      updateVariant,
    );

    return () => {
      mediaQuery.removeEventListener(
        "change",
        updateVariant,
      );
    };
  }, []);

  return variant;
}

export default function ArchiveTreeReveal({
  phase,
  treeFragments,
}: ArchiveTreeRevealProps) {
  const variant = useTreeVariant();

  const treeSrc =
    variant === "mobile"
      ? TREE_MOBILE_SRC
      : TREE_DESKTOP_SRC;

  /*
   * Mobile:
   * Dikey mobil görsel kullanılır.
   *
   * Tablet:
   * Desktop görsel 155vw genişliğe çıkarılır.
   * Yan dalların taşmasına izin verilir.
   *
   * Desktop:
   * Görsel maksimum 1600px genişlikte kalır.
   */
  const stageClassName =
    variant === "mobile"
      ? `
          aspect-[4/7]
          w-[118vw]
          max-w-none
        `
      : `
          aspect-video
          w-[155vw]
          max-w-none
          lg:w-[min(100vw,1600px)]
        `;

  const gradientClassName =
    variant === "mobile"
      ? "h-[28svh]"
      : "h-[20svh]";

  /*
   * Küçük ekranlarda reveal parçalarının
   * fazla savrulmasını azaltır.
   */
  const fragmentMovementScale =
    variant === "mobile" ? 0.6 : 1;

  return (
    <div
      aria-hidden="true"
      className="
        pointer-events-none
        absolute
        inset-0
        z-[8]
        overflow-hidden
      "
    >
      {/* Ağaç her zaman ekranın altından yükselir */}
      <div
        className="
          absolute
          inset-x-0
          bottom-0
          flex
          justify-center
        "
      >
        <div
          key={variant}
          className={`
            relative
            shrink-0
            ${stageClassName}
          `}
        >
          {/* Reveal tamamlandığında kalan tam ağaç */}
          <motion.div
            className="
              absolute
              inset-0
              z-10
            "
            initial={{
              opacity: 0,
              filter: "blur(2px)",
            }}
            animate={
              phase === "tree"
                ? {
                    opacity: 1,
                    filter: "blur(0px)",
                  }
                : {
                    opacity: 0,
                    filter: "blur(2px)",
                  }
            }
            transition={{
              duration: 0.45,

              delay:
                TREE_REVEAL_DURATION_SECONDS -
                0.35,

              ease: "easeOut",
            }}
          >
            <img
              src={treeSrc}
              alt=""
              draggable={false}
              className="
                absolute
                inset-0
                h-full
                w-full
                select-none
                object-contain
                object-bottom
              "
            />
          </motion.div>

          {/* Parçalı ağaç reveal katmanı */}
          <div className="absolute inset-0">
            {treeFragments.map(
              (treeFragment) => {
                const clipTop =
                  (treeFragment.row /
                    TREE_ROWS) *
                  100;

                const clipBottom =
                  100 -
                  ((treeFragment.row + 1) /
                    TREE_ROWS) *
                    100;

                const clipLeft =
                  (treeFragment.column /
                    TREE_COLUMNS) *
                  100;

                const clipRight =
                  100 -
                  ((treeFragment.column + 1) /
                    TREE_COLUMNS) *
                    100;

                return (
                  <motion.div
                    key={`${variant}-${treeFragment.id}`}
                    className="
                      absolute
                      inset-0
                    "
                    style={{
                      clipPath: `inset(
                        ${clipTop}%
                        ${clipRight}%
                        ${clipBottom}%
                        ${clipLeft}%
                      )`,

                      willChange:
                        "transform, opacity, filter",
                    }}
                    initial={{
                      opacity: 0,

                      x:
                        treeFragment.offsetX *
                        fragmentMovementScale,

                      y:
                        treeFragment.offsetY *
                        fragmentMovementScale,

                      scale: 0.86,

                      rotate:
                        treeFragment.rotate *
                        fragmentMovementScale,

                      filter: "blur(7px)",
                    }}
                    animate={
                      phase === "tree"
                        ? {
                            opacity: [
                              0,
                              0.9,
                              1,
                              0,
                            ],

                            x: 0,
                            y: 0,

                            scale: [
                              0.86,
                              1.025,
                              1,
                              1,
                            ],

                            rotate: 0,

                            filter: [
                              "blur(7px)",
                              "blur(1px)",
                              "blur(0px)",
                              "blur(0px)",
                            ],
                          }
                        : {
                            opacity: 0,

                            x:
                              treeFragment.offsetX *
                              fragmentMovementScale,

                            y:
                              treeFragment.offsetY *
                              fragmentMovementScale,

                            scale: 0.86,

                            rotate:
                              treeFragment.rotate *
                              fragmentMovementScale,

                            filter: "blur(7px)",
                          }
                    }
                    transition={
                      phase === "tree"
                        ? {
                            duration:
                              treeFragment.duration +
                              1,

                            delay:
                              treeFragment.delay,

                            times: [
                              0,
                              0.3,
                              0.72,
                              1,
                            ],

                            ease: [
                              0.16,
                              1,
                              0.3,
                              1,
                            ],
                          }
                        : {
                            duration: 0,
                          }
                    }
                  >
                    <img
                      src={treeSrc}
                      alt=""
                      draggable={false}
                      className="
                        absolute
                        inset-0
                        h-full
                        w-full
                        select-none
                        object-contain
                        object-bottom
                      "
                    />
                  </motion.div>
                );
              },
            )}
          </div>
        </div>
      </div>

      {/* Kökün aşağıya devam ettiği hissi */}
      <div
        className={`
          absolute
          inset-x-0
          bottom-0
          z-20
          bg-gradient-to-t
          from-black
          via-black/90
          to-transparent
          ${gradientClassName}
        `}
      />
    </div>
  );
}