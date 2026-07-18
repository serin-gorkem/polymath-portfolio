"use client";

import { useEffect, useState } from "react";

import AnimusFragments from "./loading/AnimusFragments";
import ArchiveTreeReveal from "./loading/ArchiveTreeReveal";
import LoadingStatus from "./loading/LoadingStatus";
import RootEnergy from "./loading/RootEnergy";

import {
  INITIALIZING_DURATION_MS,
  TREE_START_DELAY_MS,
} from "./loading/loading.config";

import MotionProvider from "@/components/providers/MotionProvider";

import {
  generateFragments,
  generateTreeFragments,
} from "./loading/loading.utils";

import type {
  Fragment,
  LoadingPhase,
  TreeFragment,
  Viewport,
} from "./loading/loading.types";

export default function Loading() {
  const [fragments] = useState<Fragment[]>(generateFragments);

  const [treeFragments] = useState<TreeFragment[]>(generateTreeFragments);

  const [phase, setPhase] = useState<LoadingPhase>("initializing");

  const [viewport, setViewport] = useState<Viewport>({
    width: 0,
    height: 0,
  });

  /**
   * Vakum hedefi için viewport ölçüsü.
   */
  useEffect(() => {
    const updateViewport = () => {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    updateViewport();

    window.addEventListener("resize", updateViewport);

    return () => {
      window.removeEventListener("resize", updateViewport);
    };
  }, []);

  /**
   * Loading timeline.
   */
  useEffect(() => {
    const gatherTimer = window.setTimeout(() => {
      setPhase("gathering");
    }, INITIALIZING_DURATION_MS);

    const treeTimer = window.setTimeout(() => {
      setPhase("tree");
    }, TREE_START_DELAY_MS);

    return () => {
      window.clearTimeout(gatherTimer);
      window.clearTimeout(treeTimer);
    };
  }, []);

  return (
    <MotionProvider>
      <div className="fixed inset-0 z-[9999] overflow-hidden bg-[#020305]">
        {/* Ortam ışığı */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: `
            radial-gradient(
              circle at center,
              rgba(125, 165, 200, 0.2) 0%,
              rgba(35, 55, 72, 0.035) 32%,
              transparent 68%
            )
          `,
          }}
        />

        {/* Scan lines */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage: `
            repeating-linear-gradient(
              to bottom,
              transparent 0px,
              transparent 3px,
              rgba(255, 255, 255, 0.3) 4px
            )
          `,
          }}
        />

        <AnimusFragments
          fragments={fragments}
          phase={phase}
          viewport={viewport}
        />

        <RootEnergy phase={phase} />

        <ArchiveTreeReveal phase={phase} treeFragments={treeFragments} />

        <LoadingStatus />

        {/* Genel vignette */}
        <div
          className="pointer-events-none absolute inset-0 z-[5]"
          style={{
            backgroundImage: `
            radial-gradient(
              ellipse at center,
              transparent 38%,
              rgba(0, 0, 0, 0.35) 72%,
              rgba(0, 0, 0, 0.86) 100%
            )
          `,
          }}
        />
      </div>
    </MotionProvider>
  );
}
