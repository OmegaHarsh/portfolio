"use client"

import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react"
import { useReducedMotion } from "./use-reduced-motion"
import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"
import { projects, sectionNo, type ProjectArt } from "@/data/portfolio"
import { SectionMark, grid, sectionY, shell } from "./marks"
import { Reveal, ease } from "./reveal"

const tone: Record<ProjectArt, string> = {
  rivals: "bg-cobalt text-ivory",
  records: "bg-ink text-ivory",
  route: "bg-signal text-ivory",
}

function Art({ art, play }: { art: ProjectArt; play: boolean }) {
  const reduce = useReducedMotion()
  const anim = play && !reduce
  if (art === "rivals") {
    // Two friends racing on a goal.
    const bars = [
      { label: "You", w: 0.82, c: "var(--ivory)" },
      { label: "Rival", w: 0.64, c: "var(--signal)" },
    ]
    return (
      <div className="space-y-5">
        {bars.map((b, i) => (
          <div key={b.label}>
            <div className="annot mb-1.5 flex justify-between opacity-90">
              <span>{b.label}</span>
              <span>Goal ▸</span>
            </div>
            <div className="h-5 w-full border border-current/40">
              <motion.div
                className="h-full"
                style={{ background: b.c }}
                initial={anim ? { width: 0 } : false}
                animate={{ width: `${b.w * 100}%` }}
                transition={{ duration: 0.7, delay: 0.1 + i * 0.1, ease }}
              />
            </div>
          </div>
        ))}
        <p className="annot opacity-90">✓ Progress approved by friends</p>
      </div>
    )
  }
  if (art === "records") {
    // A table of records, one being written.
    return (
      <div className="font-mono text-[0.65rem]">
        <div className="grid grid-cols-[2rem_1fr_3rem] border-b border-ivory/40 pb-1.5 opacity-70">
          <span>ID</span>
          <span>EMPLOYEE</span>
          <span className="text-right">STATUS</span>
        </div>
        {[0, 1, 2, 3, 4].map((r) => (
          <motion.div
            key={r}
            initial={anim ? { opacity: 0, x: -8 } : false}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 + r * 0.08, duration: 0.4 }}
            className={cn(
              "grid grid-cols-[2rem_1fr_3rem] items-center border-b border-ivory/15 py-2",
              r === 2 && "bg-mist px-1 text-ink"
            )}
          >
            <span>{String(r + 1).padStart(3, "0")}</span>
            <span className="h-1.5 bg-current opacity-40" style={{ width: `${[70, 52, 84, 46, 63][r]}%` }} />
            <span className="text-right">{r === 2 ? "201" : "200"}</span>
          </motion.div>
        ))}
      </div>
    )
  }
  // Bus route with stops and a moving bus.
  const path = "M8 82 L52 82 L52 40 L118 40 L118 64 L180 64 L180 18 L232 18"
  return (
    <svg viewBox="0 0 240 100" className="w-full" aria-hidden>
      <path d={path} fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="1 5" strokeLinecap="round" />
      <motion.path
        d={path}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        initial={anim ? { pathLength: 0 } : false}
        animate={{ pathLength: 0.72 }}
        transition={{ duration: 0.8, ease }}
      />
      {[
        [8, 82],
        [52, 40],
        [118, 64],
        [180, 18],
        [232, 18],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="4.5" fill="var(--signal)" stroke="currentColor" strokeWidth="2" />
      ))}
      <rect x="174" y="58" width="12" height="12" fill="var(--ivory)" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

function Poster({ index, play, className }: { index: number; play: boolean; className?: string }) {
  const p = projects[index]
  return (
    <div className={cn("flex aspect-[4/5] flex-col justify-between p-5", tone[p.art], className)}>
      <div className="annot flex justify-between opacity-90">
        <span>P-{String(index + 1).padStart(2, "0")}</span>
        <span>{p.kind}</span>
      </div>
      <Art art={p.art} play={play} />
      <p className="font-display text-3xl leading-[0.9] font-bold tracking-[-0.03em] [font-stretch:78%]">{p.title}</p>
    </div>
  )
}

export function Projects() {
  const listRef = useRef<HTMLOListElement>(null)
  const [active, setActive] = useState<number | null>(null)
  const [canHover, setCanHover] = useState(false)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 260, damping: 28, mass: 0.6 })

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)")
    const update = () => setCanHover(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  function onMove(e: React.PointerEvent) {
    const r = listRef.current?.getBoundingClientRect()
    if (!r) return
    x.set(e.clientX - r.left)
    y.set(e.clientY - r.top)
  }

  return (
    <section id="projects" aria-labelledby="projects-title" className={cn("relative overflow-x-clip", sectionY)}>
      <div className={shell}>
        <SectionMark n={sectionNo("projects")} label="Projects" code={`TS-07 / ${projects.length} BUILDS`} />

        <Reveal className={cn(grid, "mt-10 items-end gap-y-6 md:mt-14")}>
          <h2
            id="projects-title"
            className="col-span-12 font-display text-[clamp(2.5rem,5vw,4.75rem)] leading-[0.92] font-bold tracking-[-0.03em] [font-stretch:78%] lg:col-span-7"
          >
            Things I&apos;ve built, and tested.
          </h2>
          <p className="col-span-12 max-w-sm leading-relaxed text-ink/80 lg:col-span-4 lg:col-start-9">
            Knowing how software is made makes me better at finding where it breaks.
            {canHover && <span className="annot mt-2 block text-ink/70">Hover a project to preview it.</span>}
          </p>
        </Reveal>

        <ol
          ref={listRef}
          onPointerMove={canHover ? onMove : undefined}
          onPointerLeave={() => setActive(null)}
          className="relative mt-12 border-t border-ink md:mt-16"
        >
          {projects.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.06}>
              <article
                onPointerEnter={() => canHover && setActive(i)}
                className={cn(grid, "group gap-y-5 border-b border-ink/25 py-8 md:py-10")}
              >
                <span className="col-span-2 pt-2 font-mono text-xs text-ink/70 tabular-nums md:col-span-1">
                  P-{String(i + 1).padStart(2, "0")}
                </span>
                <div className="col-span-10 md:col-span-11 lg:col-span-6">
                  <h3 className="font-display text-[clamp(2.1rem,4.2vw,4.1rem)] leading-[0.92] font-bold tracking-[-0.03em] [font-stretch:78%] transition-[color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-3 misreg-group">
                    {p.title}
                  </h3>
                  <p className="annot mt-3 text-ink/70">{p.kind}</p>
                </div>

                {/* Inline poster for touch / small screens; desktop pointers get the cursor preview instead. */}
                <div className="col-span-12 sm:col-span-6 sm:col-start-3 md:col-span-5 md:col-start-2 [@media(hover:hover)_and_(pointer:fine)_and_(min-width:1024px)]:hidden">
                  <Poster index={i} play={!canHover} className="aspect-auto min-h-[15rem] gap-8" />
                </div>

                <div className="col-span-12 sm:col-span-10 sm:col-start-3 md:col-start-2 lg:col-span-5 lg:col-start-8">
                  <p className="leading-relaxed text-ink/80">{p.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <li key={s} className="annot border border-ink/25 px-2 py-1 text-ink/80">
                        {s}
                      </li>
                    ))}
                  </ul>
                  {p.links && p.links.length > 0 && (
                    <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                      {p.links.map((l) => (
                        <a
                          key={l.href}
                          href={l.href}
                          target="_blank"
                          rel="noreferrer"
                          className="link-draw font-medium [background-size:100%_1px] hover:text-signal"
                        >
                          {l.label} <span aria-hidden>↗</span>
                        </a>
                      ))}
                    </p>
                  )}
                </div>
              </article>
            </Reveal>
          ))}

          {/* Cursor-following preview (desktop pointers only) */}
          {canHover && (
            <motion.div
              aria-hidden
              className="pointer-events-none absolute top-0 left-0 z-20 w-[17rem]"
              style={{ x: sx, y: sy, translateX: "2rem", translateY: "-50%" }}
            >
              <AnimatePresence mode="popLayout">
                {active !== null && (
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
                    animate={{ opacity: 1, scale: 1, rotate: -2 }}
                    exit={{ opacity: 0, scale: 0.95, rotate: 0 }}
                    transition={{ duration: 0.35, ease }}
                    className="shadow-[10px_10px_0_0_var(--signal)]"
                  >
                    <Poster index={active} play />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </ol>
      </div>
    </section>
  )
}
