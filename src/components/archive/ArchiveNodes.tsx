"use client";

import * as m from "motion/react-m";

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
  compact: boolean;
};

function ActiveNodeVisual({
  size,
  index,
  compact,
}: NodeVisualProps) {
  const auraMultiplier = compact ? 2.25 : 3.2;
  const middleAuraMultiplier = compact ? 1.65 : 2.1;
  const pulseMultiplier = compact ? 1.3 : 1.7;
  const coreMultiplier = compact ? 0.7 : 0.9;
  const sparkleMultiplier = compact ? 1.1 : 1.6;

  return (
    <>
      {/* Geniş aura */}
      <m.span
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 blur-xl"
        style={{
          width: size * auraMultiplier,
          height: size * auraMultiplier,
        }}
        animate={{
          opacity: [0.2, 0.38, 0.2],
          scale: [0.96, 1.07, 0.96],
        }}
        transition={{
          duration: 3.2,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.2,
        }}
      />

      {/* Orta aura */}
      <m.span
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/35 bg-white/[0.06]"
        style={{
          width: size * middleAuraMultiplier,
          height: size * middleAuraMultiplier,
          boxShadow: compact
            ? "0 0 12px rgba(255,255,255,0.22), 0 0 26px rgba(180,220,255,0.14)"
            : "0 0 18px rgba(255,255,255,0.28), 0 0 40px rgba(180,220,255,0.20)",
        }}
        animate={{
          opacity: [0.42, 0.68, 0.42],
          scale: [0.94, 1.02, 0.94],
        }}
        transition={{
          duration: 2.8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.18,
        }}
      />

      {/* Dış pulse */}
      <m.span
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/45"
        style={{
          width: size * pulseMultiplier,
          height: size * pulseMultiplier,
        }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{
          opacity: [0, compact ? 0.32 : 0.4, 0.18, 0],
          scale: compact
            ? [0.8, 1, 1.35, 1.65]
            : [0.75, 1, 1.7, 2.3],
        }}
        transition={{
          duration: compact ? 3 : 3.2,
          repeat: Infinity,
          repeatType: "loop",
          ease: "easeOut",
          times: [0, 0.18, 0.58, 1],
          delay: index * 0.25,
        }}
      />

      {/* Ana çekirdek */}
      <m.span
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/95"
        style={{
          width: size * coreMultiplier,
          height: size * coreMultiplier,
          boxShadow: compact
            ? "0 0 7px rgba(255,255,255,0.95), 0 0 16px rgba(255,255,255,0.65), 0 0 30px rgba(160,200,255,0.25)"
            : "0 0 10px rgba(255,255,255,1), 0 0 24px rgba(255,255,255,0.95), 0 0 42px rgba(190,220,255,0.7), 0 0 70px rgba(140,190,255,0.32)",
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
      <m.span
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{
          width: size * sparkleMultiplier,
          height: size * sparkleMultiplier,
        }}
        animate={{
          rotate: [0, 180, 360],
          opacity: [0.2, 0.34, 0.2],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/55 to-transparent" />
        <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-gradient-to-r from-transparent via-white/55 to-transparent" />
      </m.span>
    </>
  );
}

function InactiveNodeVisual({
  size,
  index,
  compact,
}: NodeVisualProps) {
  const auraMultiplier = compact ? 1.8 : 3;
  const ringMultiplier = compact ? 1.4 : 2;
  const pulseMultiplier = compact ? 1.1 : 1.45;
  const coreMultiplier = compact ? 0.56 : 0.78;
  const sparkleMultiplier = compact ? 1 : 1.25;

  return (
    <>
      {/* Sönük aura */}
      <m.span
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-slate-200/10 blur-lg"
        style={{
          width: size * auraMultiplier,
          height: size * auraMultiplier,
        }}
        animate={{
          opacity: [0.14, 0.26, 0.14],
          scale: [0.97, 1.06, 0.97],
        }}
        transition={{
          duration: 4.2,
          repeat: Infinity,
          ease: "easeInOut",
          delay: index * 0.18,
        }}
      />

      {/* Kesik durum halkası */}
      <m.span
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/30 bg-black/20 transition-colors duration-300 group-hover:border-white/50 group-hover:bg-white/[0.04]"
        style={{
          width: size * ringMultiplier,
          height: size * ringMultiplier,
          boxShadow: compact
            ? "0 0 10px rgba(255,255,255,0.12), 0 0 22px rgba(160,200,235,0.08)"
            : "0 0 14px rgba(255,255,255,0.16), 0 0 34px rgba(160,200,235,0.12)",
        }}
        animate={{
          rotate: [0, 360],
          opacity: [0.44, 0.62, 0.44],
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
      <m.span
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/25"
        style={{
          width: size * pulseMultiplier,
          height: size * pulseMultiplier,
        }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{
          opacity: [0, compact ? 0.2 : 0.32, 0],
          scale: compact
            ? [0.9, 1.25, 1.5]
            : [0.9, 1.55, 1.85],
        }}
        transition={{
          duration: 3.8,
          repeat: Infinity,
          repeatType: "loop",
          ease: "easeOut",
          times: [0, 0.24, 1],
          delay: index * 0.25,
        }}
      />

      {/* Sönük çekirdek */}
      <m.span
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-slate-100/75 transition-colors duration-300 group-hover:bg-white/90"
        style={{
          width: size * coreMultiplier,
          height: size * coreMultiplier,
          boxShadow: compact
            ? "0 0 7px rgba(255,255,255,0.48), 0 0 16px rgba(205,225,245,0.22)"
            : "0 0 9px rgba(255,255,255,0.62), 0 0 22px rgba(205,225,245,0.32), 0 0 42px rgba(140,180,225,0.16)",
        }}
        animate={{
          opacity: [0.66, 0.84, 0.66],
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
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/85"
        style={{
          width: Math.max(size * 0.28, compact ? 3 : 5),
          height: Math.max(size * 0.28, compact ? 3 : 5),
          boxShadow: "0 0 10px rgba(255,255,255,0.75)",
        }}
      />

      {/* Kısa yıldız çizgileri */}
      <m.span
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{
          width: size * sparkleMultiplier,
          height: size * sparkleMultiplier,
        }}
        animate={{
          opacity: [0.14, 0.24, 0.14],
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
      </m.span>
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
  const compact = variant === "mobile";

  return (
    <div className="absolute inset-0 z-30">
      {ARCHIVE_NODES.map((node, index) => {
        const position = node.position[variant];
        const isActive = node.status === "active";

        const desktopSize = node.size ?? (isActive ? 28 : 21);

        const visualSize = compact
          ? Math.round(desktopSize * (isActive ? 0.68 : 0.76))
          : desktopSize;

        /*
         * Mobilde görsel küçülüyor ama tıklama alanı 44px kalıyor.
         * Böylece node'lar iç içe geçmiyor ve erişilebilirlik bozulmuyor.
         */
        const hitAreaSize = compact
          ? 44
          : Math.max(visualSize * 2, 52);

        const appearanceDelay =
          TREE_REVEAL_DURATION_SECONDS +
          (isActive
            ? 0.2 + index * 0.12
            : 0.65 + index * 0.08);

        return (
          <m.button
            key={node.id}
            type="button"
            aria-label={
              isActive
                ? node.label
                : `${node.label} — developing interest`
            }
            data-status={node.status}
            onClick={() => onNodeClick?.(node)}
            className={`
              group
              absolute
              -translate-x-1/2
              -translate-y-1/2
              cursor-pointer
              rounded-full
              outline-none
              transition-transform
              duration-300
              focus-visible:ring-1
              focus-visible:ring-white/70
              focus-visible:ring-offset-4
              focus-visible:ring-offset-black
              ${compact ? "hover:scale-105" : "hover:scale-110"}
            `}
            style={{
              left: `${position.x}%`,
              top: `${position.y}%`,
              width: hitAreaSize,
              height: hitAreaSize,
            }}
            initial={{
              opacity: 0,
              scale: 0.2,
            }}
            animate={
              nodesAreVisible
                ? {
                    opacity: isActive ? 1 : 0.78,
                    scale: 1,
                  }
                : {
                    opacity: 0,
                    scale: 0.2,
                  }
            }
            transition={{
              duration: isActive ? 0.6 : 0.75,
              delay: appearanceDelay,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {/* Görsel node — hit area'dan bağımsız boyutlandırılır */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{
                width: visualSize,
                height: visualSize,
              }}
            >
              {isActive ? (
                <ActiveNodeVisual
                  size={visualSize}
                  index={index}
                  compact={compact}
                />
              ) : (
                <InactiveNodeVisual
                  size={visualSize}
                  index={index}
                  compact={compact}
                />
              )}
            </span>

            {/* Kalıcı bölüm etiketi */}
            <span
              className={`
                pointer-events-none
                absolute
                left-1/2
                z-40
                -translate-x-1/2
                rounded-sm
                border
                bg-black/75
                text-center
                font-light
                uppercase
                transition-colors
                duration-300

                ${
                  compact
                    ? "top-[calc(50%+17px)] max-w-[112px] whitespace-normal px-1.5 py-1 text-[7px] leading-[1.25] tracking-[0.11em]"
                    : "top-[calc(50%+26px)] whitespace-nowrap px-2.5 py-1.5 text-[9px] tracking-[0.18em]"
                }

                ${
                  isActive
                    ? "border-white/20 text-white/75 group-hover:border-white/45 group-hover:bg-black/90 group-hover:text-white"
                    : "border-white/10 text-white/45 group-hover:border-white/25 group-hover:bg-black/85 group-hover:text-white/70"
                }
              `}
            >
              {node.label}

              {!isActive && !compact && (
                <span className="ml-2 text-white/25">
                  Coming Soon
                </span>
              )}
            </span>

            {debug && (
              <span className="pointer-events-none absolute left-1/2 top-[calc(50%+48px)] -translate-x-1/2 whitespace-nowrap rounded border border-white/15 bg-black/80 px-2 py-1 font-mono text-[9px] tracking-[0.1em] text-white/60">
                {node.label} — {position.x}, {position.y}
              </span>
            )}
          </m.button>
        );
      })}
    </div>
  );
}
