"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/** Respeita "reduzir movimento" do sistema: desliga deslocamentos e mantém só o fade. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
