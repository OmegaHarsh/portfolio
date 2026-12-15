"use client"

import { motion } from "motion/react"
import { useReducedMotion } from "./use-reduced-motion"
import type { ReactNode } from "react"

export const ease = [0.22, 1, 0.36, 1] as const

/** A restrained fade-and-rise when the block first scrolls into view. */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode
  delay?: number
  className?: string
  as?: "div" | "li"
}) {
  const reduce = useReducedMotion()
  const Comp = as === "li" ? motion.li : motion.div
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay, ease }}
    >
      {children}
    </Comp>
  )
}
