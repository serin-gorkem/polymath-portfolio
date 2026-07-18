"use client";

import {
  type CSSProperties,
  useMemo,
  useState,
  useSyncExternalStore,
  useEffect,
} from "react";

import ArchiveNodes from "@/components/archive/ArchiveNodes";
import ArchiveNodePanel from "@/components/archive/ArchiveNodePanel";

import type {
  ArchiveNodeData,
  TreeVariant,
} from "@/components/archive/archive-nodes";

import {
  TREE_COLUMNS,
  TREE_DESKTOP_SRC,
  TREE_MOBILE_SRC,
  TREE_REVEAL_DURATION_SECONDS,
  TREE_ROWS,
} from "./loading.config";

import type { LoadingPhase, TreeFragment } from "./loading.types";

type ArchiveTreeRevealProps = {
  phase: LoadingPhase;
  treeFragments: TreeFragment[];
};

type FragmentCSSProperties = CSSProperties & {
  "--fragment-x": string;
  "--fragment-y": string;
  "--fragment-rotate": string;
};

type TreeFragmentRevealProps = {
  variant: TreeVariant;
  treeSrc: string;
  treeFragments: TreeFragment[];
  fragmentMovementScale: number;
};

const MOBILE_QUERY = "(max-width: 767px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToMobileQuery(callback: () => void) {
  const mediaQuery = window.matchMedia(MOBILE_QUERY);

  mediaQuery.addEventListener("change", callback);

  return () => {
    mediaQuery.removeEventListener("change", callback);
  };
}

function getMobileSnapshot() {
  return window.matchMedia(MOBILE_QUERY).matches;
}

function getServerMobileSnapshot() {
  return false;
}

function subscribeToReducedMotionQuery(callback: () => void) {
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);

  mediaQuery.addEventListener("change", callback);

  return () => {
    mediaQuery.removeEventListener("change", callback);
  };
}

function getReducedMotionSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getServerReducedMotionSnapshot() {
  return false;
}

function useTreeVariant(): TreeVariant {
  const isMobile = useSyncExternalStore(
    subscribeToMobileQuery,
    getMobileSnapshot,
    getServerMobileSnapshot,
  );

  return isMobile ? "mobile" : "desktop";
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeToReducedMotionQuery,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot,
  );
}

function TreeFragmentReveal({
  variant,
  treeSrc,
  treeFragments,
  fragmentMovementScale,
}: TreeFragmentRevealProps) {
  const [completed, setCompleted] = useState(false);

  const lastFragmentId = useMemo(() => {
    if (treeFragments.length === 0) {
      return null;
    }

    return treeFragments.reduce((latestFragment, fragment) => {
      const latestEndTime = latestFragment.delay + latestFragment.duration + 1;

      const fragmentEndTime = fragment.delay + fragment.duration + 1;

      return fragmentEndTime > latestEndTime ? fragment : latestFragment;
    }).id;
  }, [treeFragments]);

  if (completed || treeFragments.length === 0) {
    return null;
  }

  return (
    <div
      className="pointer-events-none absolute inset-0 z-[11]"
      aria-hidden="true"
    >
      {treeFragments.map((treeFragment) => {
        const clipTop = (treeFragment.row / TREE_ROWS) * 100;

        const clipBottom = 100 - ((treeFragment.row + 1) / TREE_ROWS) * 100;

        const clipLeft = (treeFragment.column / TREE_COLUMNS) * 100;

        const clipRight =
          100 - ((treeFragment.column + 1) / TREE_COLUMNS) * 100;

        const fragmentStyle: FragmentCSSProperties = {
          clipPath: `inset(${clipTop}% ${clipRight}% ${clipBottom}% ${clipLeft}%)`,

          "--fragment-x": `${treeFragment.offsetX * fragmentMovementScale}px`,

          "--fragment-y": `${treeFragment.offsetY * fragmentMovementScale}px`,

          "--fragment-rotate": `${
            treeFragment.rotate * fragmentMovementScale
          }deg`,

          animationName: "archive-tree-fragment-reveal",

          animationDuration: `${treeFragment.duration + 1}s`,

          animationDelay: `${treeFragment.delay}s`,

          animationTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",

          animationFillMode: "both",

          willChange: "transform, opacity",
        };

        const isLastFragment = treeFragment.id === lastFragmentId;

        return (
          <div
            key={`${variant}-${treeFragment.id}`}
            className="absolute inset-0"
            style={fragmentStyle}
            onAnimationEnd={
              isLastFragment
                ? () => {
                    setCompleted(true);
                  }
                : undefined
            }
          >
            <img
              src={treeSrc}
              alt=""
              draggable={false}
              decoding="async"
              className="absolute inset-0 h-full w-full select-none object-contain object-bottom"
            />
          </div>
        );
      })}
    </div>
  );
}

export default function ArchiveTreeReveal({
  phase,
  treeFragments,
}: ArchiveTreeRevealProps) {
  const variant = useTreeVariant();
  const reducedMotion = usePrefersReducedMotion();

  const [selectedNode, setSelectedNode] = useState<ArchiveNodeData | null>(
    null,
  );

  const visibleSelectedNode = phase === "tree" ? selectedNode : null;

  const selectedPosition = visibleSelectedNode
    ? visibleSelectedNode.position[variant]
    : null;

  const treeSrc = variant === "mobile" ? TREE_MOBILE_SRC : TREE_DESKTOP_SRC;

  const stageClassName =
    variant === "mobile"
      ? "aspect-[4/7] w-[118vw] max-w-none"
      : "aspect-video w-[155vw] max-w-none lg:w-[min(100vw,1600px)]";

  const gradientClassName = variant === "mobile" ? "h-[28svh]" : "h-[20svh]";

  const fragmentMovementScale = variant === "mobile" ? 0.6 : 1;

  const focusX = variant === "mobile" ? 50 : 36;

  const focusY = variant === "mobile" ? 30 : 46;

  const zoomScale = variant === "mobile" ? 1.42 : 1.65;

  const zoomX = selectedPosition ? (focusX - selectedPosition.x) * 0.72 : 0;

  const zoomY = selectedPosition ? (focusY - selectedPosition.y) * 0.72 : 0;

  const stageTransform = visibleSelectedNode
    ? `translate3d(${zoomX}%, ${zoomY}%, 0) scale(${zoomScale})`
    : "translate3d(0, 0, 0) scale(1)";

  const treeOpacity = phase === "tree" ? 1 : 0;

  useEffect(() => {
    if (!visibleSelectedNode) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedNode(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [visibleSelectedNode]);

  return (
    <div className="absolute inset-0 z-[8] overflow-hidden">
      <div className="absolute inset-x-0 bottom-0 flex justify-center">
        <div
          key={variant}
          className={`relative shrink-0 ${stageClassName}`}
          style={{
            transform: stageTransform,

            /*
             * Zoom girişinde ve çıkışında origin değişmemeli.
             * Node'a yaklaşmayı translate değerleri yönetiyor.
             */
            transformOrigin: "50% 50%",

            transitionProperty: "transform",

            transitionDuration: reducedMotion ? "0ms" : "900ms",

            transitionTimingFunction: reducedMotion
              ? "linear"
              : "cubic-bezier(0.65, 0, 0.35, 1)",

            /*
             * Çıkış animasyonu sırasında da GPU katmanı
             * korunmalı. selectedNode kapanınca bunu aniden
             * auto yapmak küçük bir takılma yaratabilir.
             */
            willChange: "transform",
          }}
        >
          <div
            className="pointer-events-none absolute inset-0 z-10"
            aria-hidden="true"
            style={{
              opacity: treeOpacity,

              transition: reducedMotion
                ? "none"
                : `opacity 450ms ease-out ${
                    phase === "tree"
                      ? Math.max(TREE_REVEAL_DURATION_SECONDS - 0.4, 0)
                      : 0
                  }s`,
            }}
          >
            <img
              src={treeSrc}
              alt=""
              draggable={false}
              decoding="async"
              fetchPriority="high"
              className="absolute inset-0 h-full w-full select-none object-contain object-bottom"
            />
          </div>

          {phase === "tree" && !reducedMotion && (
            <TreeFragmentReveal
              key={`${variant}-${phase}`}
              variant={variant}
              treeSrc={treeSrc}
              treeFragments={treeFragments}
              fragmentMovementScale={fragmentMovementScale}
            />
          )}

          <ArchiveNodes
            phase={phase}
            variant={variant}
            debug={false}
            onNodeClick={(node) => {
              if (phase === "tree") {
                setSelectedNode(node);
              }
            }}
          />
        </div>
      </div>

      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black via-black/90 to-transparent ${gradientClassName}`}
        aria-hidden="true"
      />

      <ArchiveNodePanel
        node={visibleSelectedNode}
        onClose={() => {
          setSelectedNode(null);
        }}
      />

      <style jsx global>{`
        @keyframes archive-tree-fragment-reveal {
          0% {
            opacity: 0;
            transform: translate3d(var(--fragment-x), var(--fragment-y), 0)
              scale(0.86) rotate(var(--fragment-rotate));
          }

          30% {
            opacity: 0.9;
            transform: translate3d(0, 0, 0) scale(1.025) rotate(0deg);
          }

          72% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1) rotate(0deg);
          }

          100% {
            opacity: 0;
            transform: translate3d(0, 0, 0) scale(1) rotate(0deg);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          [style*="archive-tree-fragment-reveal"] {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}
