"use client";

import {
  LazyMotion,
  domAnimation,
} from "motion/react";

type MotionProviderProps = {
  children: React.ReactNode;
};

export default function MotionProvider({
  children,
}: MotionProviderProps) {
  return (
    <LazyMotion
      features={domAnimation}
      strict
    >
      {children}
    </LazyMotion>
  );
}