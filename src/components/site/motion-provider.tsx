"use client"

import { MotionConfig } from "motion/react"
import type { ReactNode } from "react"

/** Visitors who ask for reduced motion get no movement: transforms jump straight to their end state. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
