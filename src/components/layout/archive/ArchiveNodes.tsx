"use client";

import { motion } from "motion/react";

import {
  ARCHIVE_NODES,
  type ArchiveNodeData,
  type TreeVariant,
} from "./archive-nodes";

import { TREE_REVEAL_DURATION_SECONDS } from "@/components/layout/loading/loading.config";

import type { LoadingPhase } from "@/components/layout/loading/loading.types";

type ArchiveNodesProps = {
  phase: LoadingPhase;
  variant: TreeVariant;
  debug?: boolean;
  onNodeClick?: (node: ArchiveNodeData) => void;
};

type NodeVisualProps = {
  size: number;
  index: number;
};

function ActiveNodeVisual({
  size,
  index,
}: NodeVisualProps) {
  return (
    <>
      {/* Geniş aura */}
      <motion.span
        className="
          absolute
          left-1/2
          top-1/2
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-white/10
          blur-xl
        "
        style={{
          width: `${size * 3.2}px`,
          height: `${size * 3.2}px`,
        }}
        animate={{
          opacity: [0.22, 0.42, 0.22],
          scale: [0.96, 1.08, 0.96],
        }}
        transition={{
          duration: 3.2,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.2,
        }}
      />

      {/* Orta aura */}
      <motion.span
        className="
          absolute
          left-1/2
          top-1/2
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          border
          border-white/35
          bg-white/[0.06]
          backdrop-blur-[2px]
        "
        style={{
          width: `${size * 2.1}px`,
          height: `${size * 2.1}px`,
          boxShadow: `
            0 0 18px rgba(255,255,255,0.28),
            0 0 40px rgba(180,220,255,0.20)
          `,
        }}
        animate={{
          opacity: [0.45, 0.72, 0.45],
          scale: [0.92, 1.02, 0.92],
        }}
        transition={{
          duration: 2.8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.18,
        }}
      />

      {/* Pulse ring */}
      <motion.span
        className="
          absolute
          left-1/2
          top-1/2
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          border
          border-white/45
        "
        style={{
          width: `${size * 1.7}px`,
          height: `${size * 1.7}px`,
        }}
        animate={{
          opacity: [0.55, 0, 0],
          scale: [0.8, 1.9, 2.15],
        }}
        transition={{
          duration: 2.6,
          repeat: Infinity,
          ease: "easeOut",
          delay: index * 0.25,
        }}
      />

      {/* Ana çekirdek */}
      <motion.span
        className="
          absolute
          left-1/2
          top-1/2
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-white/95
        "
        style={{
          width: `${size * 0.9}px`,
          height: `${size * 0.9}px`,
          boxShadow: `
            0 0 10px rgba(255,255,255,1),
            0 0 24px rgba(255,255,255,0.95),
            0 0 42px rgba(190,220,255,0.7),
            0 0 70px rgba(140,190,255,0.32)
          `,
        }}
        animate={{
          opacity: [0.92, 1, 0.92],
          scale: [0.96, 1.06, 0.96],
        }}
        transition={{
          duration: 1.8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.15,
        }}
      />

      {/* Yıldız çizgileri */}
      <motion.span
        className="
          absolute
          left-1/2
          top-1/2
          -translate-x-1/2
          -translate-y-1/2
        "
        style={{
          width: `${size * 1.6}px`,
          height: `${size * 1.6}px`,
        }}
        animate={{
          rotate: [0, 180, 360],
          opacity: [0.22, 0.38, 0.22],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/55 to-transparent" />

        <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-gradient-to-r from-transparent via-white/55 to-transparent" />
      </motion.span>
    </>
  );
}

function InactiveNodeVisual({
  size,
  index,
}: NodeVisualProps) {
  return (
    <>
      {/* Geniş fakat sönük aura */}
      <motion.span
        className="
          absolute
          left-1/2
          top-1/2
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-slate-200/10
          blur-xl
          transition-opacity
          duration-300
          group-hover:opacity-100
        "
        style={{
          width: `${size * 3}px`,
          height: `${size * 3}px`,
        }}
        animate={{
          opacity: [0.18, 0.3, 0.18],
          scale: [0.97, 1.07, 0.97],
        }}
        transition={{
          duration: 4.2,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.18,
        }}
      />

      {/* Dış durum halkası */}
      <motion.span
        className="
          absolute
          left-1/2
          top-1/2
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          border
          border-dashed
          border-white/30
          bg-black/20
          backdrop-blur-[2px]
          transition-all
          duration-300
          group-hover:border-white/50
          group-hover:bg-white/[0.04]
        "
        style={{
          width: `${size * 2}px`,
          height: `${size * 2}px`,
          boxShadow: `
            0 0 14px rgba(255,255,255,0.16),
            0 0 34px rgba(160,200,235,0.12)
          `,
        }}
        animate={{
          rotate: [0, 360],
          opacity: [0.48, 0.68, 0.48],
        }}
        transition={{
          rotate: {
            duration: 18,
            repeat: Infinity,
            ease: "linear",
          },
          opacity: {
            duration: 3.8,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
      />

      {/* Yavaş pulse */}
      <motion.span
        className="
          absolute
          left-1/2
          top-1/2
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          border
          border-white/25
        "
        style={{
          width: `${size * 1.45}px`,
          height: `${size * 1.45}px`,
        }}
        animate={{
          opacity: [0.4, 0, 0],
          scale: [0.9, 1.65, 1.9],
        }}
        transition={{
          duration: 3.8,
          repeat: Infinity,
          ease: "easeOut",
          delay: index * 0.25,
        }}
      />

      {/* Sönük ışık çekirdeği */}
      <motion.span
        className="
          absolute
          left-1/2
          top-1/2
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-slate-100/75
          transition-all
          duration-300
          group-hover:bg-white/90
        "
        style={{
          width: `${size * 0.78}px`,
          height: `${size * 0.78}px`,
          boxShadow: `
            0 0 9px rgba(255,255,255,0.62),
            0 0 22px rgba(205,225,245,0.32),
            0 0 42px rgba(140,180,225,0.16)
          `,
        }}
        animate={{
          opacity: [0.68, 0.85, 0.68],
          scale: [0.97, 1.04, 0.97],
        }}
        transition={{
          duration: 3.2,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.13,
        }}
      />

      {/* Merkez */}
      <span
        className="
          absolute
          left-1/2
          top-1/2
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-white/85
        "
        style={{
          width: `${Math.max(size * 0.28, 5)}px`,
          height: `${Math.max(size * 0.28, 5)}px`,
          boxShadow:
            "0 0 10px rgba(255,255,255,0.75)",
        }}
      />

      {/* Daha kısa yıldız çizgileri */}
      <motion.span
        className="
          absolute
          left-1/2
          top-1/2
          -translate-x-1/2
          -translate-y-1/2
        "
        style={{
          width: `${size * 1.25}px`,
          height: `${size * 1.25}px`,
        }}
        animate={{
          opacity: [0.16, 0.28, 0.16],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/35 to-transparent" />

        <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
      </motion.span>
    </>
  );
}

export default function ArchiveNodes({
  phase,
  variant,
  debug = false,
  onNodeClick,
}: ArchiveNodesProps) {
  const nodesAreVisible = phase === "tree";

  return (
    <div className="absolute inset-0 z-30">
      {ARCHIVE_NODES.map((node, index) => {
        const position = node.position[variant];
        const isActive = node.status === "active";

        const defaultSize = isActive ? 28 : 21;

        const size =
          variant === "mobile"
            ? Math.max(
                (node.size ?? defaultSize) - 2,
                isActive ? 22 : 17,
              )
            : node.size ?? defaultSize;

        const appearanceDelay =
          TREE_REVEAL_DURATION_SECONDS +
          (isActive
            ? 0.2 + index * 0.12
            : 0.65 + index * 0.08);

        return (
          <motion.button
            key={node.id}
            type="button"
            aria-label={
              isActive
                ? node.label
                : `${node.label} — developing interest`
            }
            data-status={node.status}
            onClick={() => onNodeClick?.(node)}
            className="
              group
              absolute
              -translate-x-1/2
              -translate-y-1/2
              cursor-pointer
              rounded-full
              outline-none
              transition-transform
              duration-300
              hover:scale-110
              focus-visible:ring-1
              focus-visible:ring-white/70
              focus-visible:ring-offset-4
              focus-visible:ring-offset-black
            "
            style={{
              left: `${position.x}%`,
              top: `${position.y}%`,
              width: `${size}px`,
              height: `${size}px`,
            }}
            initial={{
              opacity: 0,
              scale: 0.2,
              filter: "blur(10px)",
            }}
            animate={
              nodesAreVisible
                ? {
                    opacity: isActive ? 1 : 0.78,
                    scale: 1,
                    filter: "blur(0px)",
                  }
                : {
                    opacity: 0,
                    scale: 0.2,
                    filter: "blur(10px)",
                  }
            }
            transition={{
              duration: isActive ? 0.6 : 0.75,
              delay: appearanceDelay,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {isActive ? (
              <ActiveNodeVisual
                size={size}
                index={index}
              />
            ) : (
              <InactiveNodeVisual
                size={size}
                index={index}
              />
            )}

            {/* Hover etiketi */}
            <span
              className="
                pointer-events-none
                absolute
                left-1/2
                top-[calc(100%+18px)]
                -translate-x-1/2
                translate-y-1
                whitespace-nowrap
                rounded-sm
                border
                border-white/15
                bg-black/85
                px-2.5
                py-1.5
                text-[9px]
                font-light
                uppercase
                tracking-[0.18em]
                text-white/70
                opacity-0
                backdrop-blur-md
                transition-all
                duration-300
                group-hover:translate-y-0
                group-hover:opacity-100
                group-focus-visible:translate-y-0
                group-focus-visible:opacity-100
              "
            >
              {node.label}

              {!isActive && (
                <span className="ml-2 text-white/35">
                  Coming Soon
                </span>
              )}
            </span>

            {debug && (
              <span
                className="
                  pointer-events-none
                  absolute
                  left-1/2
                  top-[calc(100%+42px)]
                  -translate-x-1/2
                  whitespace-nowrap
                  rounded
                  border
                  border-white/15
                  bg-black/80
                  px-2
                  py-1
                  font-mono
                  text-[9px]
                  tracking-[0.1em]
                  text-white/60
                "
              >
                {node.label}
              </span>
            )}
          </motion.button>
        );
      })}
    </div>
  );
}