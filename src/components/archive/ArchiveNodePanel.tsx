"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import type { ArchiveNodeData } from "./archive-nodes";

type ArchiveNodePanelProps = {
  node: ArchiveNodeData | null;
  onClose: () => void;
};

export default function ArchiveNodePanel({
  node,
  onClose,
}: ArchiveNodePanelProps) {
  const isActive = node?.status === "active";

  return (
    <AnimatePresence>
      {node && (
        <>
          {/* Karanlık backdrop */}
          <m.button
            type="button"
            aria-label="Close archive detail"
            onClick={onClose}
            className="
              absolute
              inset-0
              z-40
              cursor-default
              bg-black/45
              backdrop-blur-[2px]
            "
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          />

          {/* Detay paneli */}
          <m.aside
            className="
              absolute
              inset-x-4
              bottom-4
              z-50
              overflow-hidden
              border
              border-white/15
              bg-black/85
              p-6
              backdrop-blur-xl

              md:inset-x-auto
              md:bottom-auto
              md:right-8
              md:top-1/2
              md:w-[380px]
              md:-translate-y-1/2
              md:p-8
            "
            initial={{
              opacity: 0,
              y: 40,
              x: 0,
              filter: "blur(8px)",
            }}
            animate={{
              opacity: 1,
              y: 0,
              x: 0,
              filter: "blur(0px)",
            }}
            exit={{
              opacity: 0,
              y: 30,
              filter: "blur(6px)",
            }}
            transition={{
              duration: 0.5,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <div className="flex items-start justify-between gap-6">
              <div>
                <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-white/35">
                  {isActive
                    ? "Active Archive"
                    : "Developing Archive"}
                </span>

                <h2 className="mt-3 text-xl font-light tracking-[0.06em] text-white">
                  {node.label}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="
            cursor-pointer
                  flex
                  h-9
                  w-9
                  shrink-0
                  items-center
                  justify-center
                  border
                  border-white/15
                  text-lg
                  text-white/55
                  transition
                  hover:border-white/35
                  hover:text-white
                "
              >
                ×
              </button>
            </div>

            <div className="my-6 h-px bg-gradient-to-r from-white/30 to-transparent" />

            <p className="text-sm leading-6 text-white/75">
              {node.description}
            </p>

            <p className="mt-4 text-sm leading-6 text-white/45">
              {node.detail}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {node.skills.map((skill) => (
                <span
                  key={skill}
                  className="
                    border
                    border-white/10
                    bg-white/[0.035]
                    px-2.5
                    py-1.5
                    font-mono
                    text-[9px]
                    uppercase
                    tracking-[0.14em]
                    text-white/45
                  "
                >
                  {skill}
                </span>
              ))}
            </div>

            {isActive && node.href ? (
              <a
                href={node.href}
                className="
                  mt-8
                  flex
                  w-full
                  items-center
                  justify-between
                  border
                  border-white/25
                  px-4
                  py-3
                  text-xs
                  uppercase
                  tracking-[0.22em]
                  text-white/80
                  transition
                  hover:border-white/60
                  hover:bg-white/[0.06]
                  hover:text-white
                "
              >
                Enter Memory
                <span aria-hidden="true">→</span>
              </a>
            ) : (
              <div
                className="
                  mt-8
                  border
                  border-dashed
                  border-white/15
                  px-4
                  py-3
                  text-center
                  font-mono
                  text-[9px]
                  uppercase
                  tracking-[0.2em]
                  text-white/30
                "
              >
                Archive still forming
              </div>
            )}
          </m.aside>
        </>
      )}
    </AnimatePresence>
  );
}