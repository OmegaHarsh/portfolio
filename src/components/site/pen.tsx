"use client"

import { motion } from "motion/react"
import { useReducedMotion } from "./use-reduced-motion"
import { useLayoutEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/*
 * The reviewer's red pen. Hand-drawn strokes, all slightly imperfect on purpose.
 * Paths are authored in a 100×40 box (tick/cross/box: 40×40). At render time each stroke measures its
 * real size and rescales the path to pixels, so line weight stays even and draw-on animation is exact.
 */
const PATHS = {
  circle:
    "M10 23 C 6 10, 34 3, 58 3 C 84 3, 98 12, 96 23 C 94 35, 64 39, 40 38 C 16 37, 2 30, 6 19 C 9 11, 20 7, 32 5",
  underline: "M2 30 C 22 26, 44 33, 64 29 C 78 26, 90 30, 98 27",
  double: "M2 28 C 30 25, 64 31, 98 26 M6 35 C 36 32, 66 37, 95 33",
  strike: "M1 22 C 26 18, 58 25, 99 17",
  squiggle: Array.from({ length: 13 }, (_, i) =>
    i === 0 ? "M 1 30" : `Q ${i * 7.7 - 3.85} ${i % 2 ? 24 : 36} ${i * 7.7} 30`
  ).join(" "),
  tick: "M5 22 C 9 25, 13 29, 16 33 C 22 22, 28 13, 36 5",
  cross: "M8 8 C 18 18, 26 26, 33 33 M32 7 C 24 15, 16 24, 7 33",
  arrow: "M4 34 C 20 30, 40 20, 62 14 C 74 11, 86 9, 96 8 M84 2 L96 8 L86 15",
  box: "M5 5 C 15 4, 27 5, 35 5 C 36 15, 35 26, 35 35 C 25 36, 14 35, 5 35 C 4 25, 5 14, 6 6",
} as const

export type PenShape = keyof typeof PATHS

const SQUARE: PenShape[] = ["tick", "cross", "box"]

/** Rescale an authored path (absolute M/L/C/Q coordinate pairs only) to a w×h pixel box. */
function scalePath(d: string, w: number, h: number, bw: number, bh: number) {
  let i = 0
  return d.replace(/-?\d*\.?\d+/g, (n) => {
    const v = parseFloat(n)
    const out = i % 2 === 0 ? (v / bw) * w : (v / bh) * h
    i++
    return out.toFixed(1)
  })
}

/**
 * A pen stroke positioned over its parent (the parent must be `relative`).
 * trigger: "view" draws once when scrolled into view, "hover" draws while the nearest `.group` is hovered,
 * "static" is simply there.
 */
export function Pen({
  shape,
  trigger = "view",
  delay = 0,
  duration = 0.7,
  className,
  color,
  strokeWidth = 2.25,
}: {
  shape: PenShape
  trigger?: "view" | "hover" | "static"
  delay?: number
  duration?: number
  className?: string
  color?: string
  strokeWidth?: number
}) {
  const reduce = useReducedMotion()
  const ref = useRef<SVGSVGElement>(null)
  const [size, setSize] = useState<{ w: number; h: number } | null>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const measure = () => {
      const r = el.getBoundingClientRect()
      if (r.width && r.height) setSize((s) => (s && Math.abs(s.w - r.width) < 0.5 && Math.abs(s.h - r.height) < 0.5 ? s : { w: r.width, h: r.height }))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const square = SQUARE.includes(shape)
  const d = size ? scalePath(PATHS[shape], size.w, size.h, square ? 40 : 100, 40) : null
  const style = { strokeWidth, ...(color ? { stroke: color } : {}) }

  return (
    <svg
      ref={ref}
      aria-hidden
      viewBox={size ? `0 0 ${size.w} ${size.h}` : undefined}
      overflow="visible"
      className={cn("pointer-events-none absolute", trigger === "hover" && "pen-hover", className)}
    >
      {d &&
        (trigger === "view" && !reduce ? (
          <motion.path
            d={d}
            className="pen-path"
            style={style}
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ pathLength: { duration, delay, ease: [0.65, 0, 0.35, 1] }, opacity: { duration: 0.01, delay } }}
          />
        ) : (
          <path d={d} className="pen-path" style={style} pathLength={1} />
        ))}
    </svg>
  )
}

/** A margin note in the reviewer's handwriting. */
export function Note({
  children,
  className,
  rotate = -4,
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  rotate?: number
  delay?: number
}) {
  const reduce = useReducedMotion()
  return (
    <motion.span
      aria-hidden
      className={cn("hand pointer-events-none absolute text-signal", className)}
      style={{ rotate }}
      initial={reduce ? false : { opacity: 0, y: 4 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
    >
      {children}
    </motion.span>
  )
}
