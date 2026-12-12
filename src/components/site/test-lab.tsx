"use client"

import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react"
import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"
import { labAreas } from "@/data/portfolio"

const COLS = 12
const ROWS = labAreas.length
const TOTAL = ROWS * COLS
const DEFECTS = [
  { r: 3, c: 4 },
  { r: 6, c: 7 },
  { r: 7, c: 10 },
]
const COL_MS = 260
const VERIFY_MS = 750
const HOLD_MS = 4200

type Phase = "run" | "verify" | "done"
type CellState = "idle" | "running" | "pass" | "defect" | "fixed"

const code = (r: number, c: number) =>
  `TC-${labAreas[r].slice(0, 3).toUpperCase()}-${String(c + 1).padStart(2, "0")}`

const stateLabel: Record<CellState, string> = {
  idle: "Queued",
  running: "Running",
  pass: "Passed",
  defect: "Defect flagged",
  fixed: "Fix verified",
}

export function TestLab() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: "-40px" })
  const reduce = useReducedMotion()
  const [phase, setPhase] = useState<Phase>("run")
  const [col, setCol] = useState(0)
  const [fixed, setFixed] = useState(0)
  const [hover, setHover] = useState<{ r: number; c: number } | null>(null)

  // Reduced motion: show the finished run, no ticking.
  const p: Phase = reduce ? "done" : phase

  useEffect(() => {
    if (reduce || !inView) return
    let t: ReturnType<typeof setTimeout>
    if (phase === "run") {
      t = setTimeout(() => {
        if (col + 1 >= COLS) {
          setCol(COLS)
          setPhase("verify")
        } else setCol(col + 1)
      }, COL_MS)
    } else if (phase === "verify") {
      t = setTimeout(() => {
        if (fixed + 1 >= DEFECTS.length) {
          setFixed(DEFECTS.length)
          setPhase("done")
        } else setFixed(fixed + 1)
      }, VERIFY_MS)
    } else {
      t = setTimeout(restart, HOLD_MS)
    }
    return () => clearTimeout(t)
  }, [phase, col, fixed, inView, reduce])

  function restart() {
    setPhase("run")
    setCol(0)
    setFixed(0)
  }

  const executedCols = p === "run" ? col : COLS
  const fixedCount = p === "done" ? DEFECTS.length : p === "verify" ? fixed : 0

  function cellState(r: number, c: number): CellState {
    if (c >= executedCols) return p === "run" && c === col ? "running" : "idle"
    const d = DEFECTS.findIndex((x) => x.r === r && x.c === c)
    if (d === -1) return "pass"
    return d < fixedCount ? "fixed" : "defect"
  }

  const executed = executedCols * ROWS
  const coverage = Math.round((executed / TOTAL) * 100)
  const found = DEFECTS.filter((d) => d.c < executedCols)
  const open = found.length - fixedCount

  const status =
    p === "run"
      ? { text: "Running", tone: "text-cobalt", dot: "bg-cobalt lab-pulse" }
      : p === "verify"
        ? { text: "Verifying fixes", tone: "text-signal", dot: "bg-signal lab-pulse" }
        : { text: "All checks passed", tone: "text-cobalt", dot: "bg-cobalt" }

  const inspected = hover ? { id: code(hover.r, hover.c), area: labAreas[hover.r], s: cellState(hover.r, hover.c) } : null

  return (
    <figure className="w-full">
      <div ref={ref} className="border border-ink bg-ivory">
        {/* Header strip */}
        <div className="annot flex items-center justify-between gap-3 border-b border-ink px-3 py-2.5 sm:px-4">
          <span className="flex items-center gap-2 text-ink">
            <span className="bg-ink px-1.5 py-0.5 text-ivory">LAB/01</span>
            <span className="hidden sm:inline">Chatbot conversation suite</span>
          </span>
          <span className={cn("flex items-center gap-2", status.tone)} aria-live="polite">
            <span className={cn("size-1.5", status.dot)} />
            {status.text}
          </span>
        </div>

        {/* Matrix */}
        <div className="px-3 pt-4 pb-3 sm:px-4" aria-hidden="true" onPointerLeave={() => setHover(null)}>
          <div className="grid grid-cols-[4.25rem_1fr] gap-x-2 sm:grid-cols-[5.25rem_1fr] sm:gap-x-3">
            <span />
            <div className="mb-1.5 grid grid-cols-12 gap-[3px] sm:gap-1">
              {Array.from({ length: COLS }, (_, c) => (
                <span
                  key={c}
                  className={cn(
                    "text-center font-mono text-[9px] tabular-nums transition-colors",
                    p === "run" && c === col ? "text-cobalt" : "text-ink/40"
                  )}
                >
                  {String(c + 1).padStart(2, "0")}
                </span>
              ))}
            </div>

            {labAreas.map((area, r) => (
              <div key={area} className="contents">
                <span
                  className={cn(
                    "annot flex items-center truncate text-[10px] transition-colors",
                    hover?.r === r ? "text-cobalt" : "text-ink/70"
                  )}
                >
                  {area}
                </span>
                <div className="grid grid-cols-12 gap-[3px] py-[1.5px] sm:gap-1 sm:py-0.5">
                  {Array.from({ length: COLS }, (_, c) => {
                    const s = cellState(r, c)
                    const isHover = hover?.r === r && hover?.c === c
                    return (
                      <span
                        key={c}
                        onPointerEnter={() => setHover({ r, c })}
                        className={cn(
                          "relative grid h-[1.1rem] place-items-center border transition sm:h-6-[background-color,border-color,transform] duration-300",
                          s === "idle" && "border-ink/15 bg-transparent",
                          s === "running" && "border-cobalt bg-mist",
                          s === "pass" && "border-cobalt bg-cobalt",
                          s === "defect" && "border-signal bg-signal",
                          s === "fixed" && "border-cobalt bg-cobalt",
                          isHover && "z-10 scale-[1.2] outline outline-1 outline-offset-1 outline-ink"
                        )}
                      >
                        {s === "defect" && (
                          <motion.span
                            initial={reduce ? false : { scale: 0 }}
                            animate={{ scale: 1 }}
                            className="block aspect-square h-[42%] rotate-45 bg-ivory"
                          />
                        )}
                        {s === "fixed" && <span className="block aspect-square h-[38%] rounded-full bg-signal" />}
                      </span>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Inspector readout */}
          <div className="annot mt-3 flex h-5 items-center gap-2 text-ink/60">
            <span className="text-ink/40">Inspect ›</span>
            <AnimatePresence mode="wait" initial={false}>
              {inspected ? (
                <motion.span
                  key={inspected.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="flex gap-2 truncate"
                >
                  <span className="text-ink">{inspected.id}</span>
                  <span>{inspected.area}</span>
                  <span
                    className={
                      inspected.s === "defect" ? "text-signal" : inspected.s === "idle" ? "" : "text-cobalt"
                    }
                  >
                    {stateLabel[inspected.s]}
                  </span>
                </motion.span>
              ) : (
                <motion.span key="hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  Hover a cell
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Readings */}
        <dl className="grid grid-cols-3 border-t border-ink">
          <div className="border-r border-ink px-3 py-3 sm:px-4">
            <dt className="annot text-ink/60">Coverage</dt>
            <dd className="mt-1 font-display text-3xl font-semibold tracking-tight tabular-nums [font-stretch:80%] sm:text-4xl">
              {coverage}
              <span className="text-lg text-ink/50">%</span>
            </dd>
            <div className="mt-2 h-1 w-full bg-mist">
              <div
                className="h-full bg-cobalt transition-[width] duration-300 ease-out"
                style={{ width: `${coverage}%` }}
              />
            </div>
          </div>
          <div className="border-r border-ink px-3 py-3 sm:px-4">
            <dt className="annot text-ink/60">Executed</dt>
            <dd className="mt-1 font-display text-3xl font-semibold tracking-tight tabular-nums [font-stretch:80%] sm:text-4xl">
              {executed}
              <span className="text-lg text-ink/50">/{TOTAL}</span>
            </dd>
          </div>
          <div className="px-3 py-3 sm:px-4">
            <dt className="annot text-ink/60">Defects</dt>
            <dd className="mt-1 flex items-baseline gap-2 font-display text-3xl font-semibold tracking-tight tabular-nums [font-stretch:80%] sm:text-4xl">
              <span className={open > 0 ? "text-signal" : ""}>{open}</span>
              <span className="annot font-sans font-normal text-ink/55">
                open · {fixedCount} verified
              </span>
            </dd>
          </div>
        </dl>
      </div>

      <figcaption className="mt-3 flex items-start justify-between gap-4">
        <p className="max-w-md text-xs leading-relaxed text-ink/60">
          <span className="font-mono text-ink">fig. 1</span>: a <em>simulated</em> run across the kinds of checks
          I run on AI chat. Not live data.
        </p>
        <button
          type="button"
          onClick={restart}
          disabled={!!reduce}
          className="annot link-draw shrink-0 pb-0.5 text-cobalt disabled:hidden"
        >
          ↻ Re-run
        </button>
      </figcaption>
      <p className="sr-only">
        Animated illustration of a test suite: rows for {labAreas.join(", ")}; cells turn blue as tests pass,
        orange when a defect is flagged, then the defects are re-tested and verified.
      </p>
    </figure>
  )
}
