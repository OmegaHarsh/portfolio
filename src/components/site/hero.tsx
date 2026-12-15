"use client"

import { motion, useMotionValue, useSpring, useTransform } from "motion/react"
import { useReducedMotion } from "./use-reduced-motion"
import { useLayoutEffect, useRef } from "react"
import { cn } from "@/lib/utils"
import { experience, profile } from "@/data/portfolio"
import { Crosshair, CropMarks, grid, shell } from "./marks"
import { Note, Pen } from "./pen"
import { ease } from "./reveal"
import { TestLab } from "./test-lab"

const current = experience.find((j) => j.current) ?? experience[0]

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay, ease },
})

/**
 * Masthead: the name set full-width like a newspaper nameplate.
 * Letters thin out as the pointer passes over them (weight is a variable-font axis).
 */
function Masthead() {
  const reduce = useReducedMotion()
  const box = useRef<HTMLDivElement>(null)
  const line = useRef<HTMLSpanElement>(null)
  const word = profile.name.toUpperCase()

  // Fit the name to the full measure: scale the font size so the set line fills the container.
  // Refit only when the container width changes (the fit itself changes its height), and only to sane sizes.
  useLayoutEffect(() => {
    const b = box.current
    const l = line.current
    if (!b || !l) return
    let lastWidth = -1
    const fit = () => {
      const cw = b.clientWidth
      if (!cw || cw === lastWidth) return
      lastWidth = cw
      b.querySelectorAll<HTMLElement>("[data-letter]").forEach((el) => (el.style.fontWeight = "800"))
      b.style.fontSize = ""
      // A few passes: glyph widths do not scale perfectly linearly, so converge to within a pixel.
      for (let pass = 0; pass < 4; pass++) {
        const current = parseFloat(getComputedStyle(b).fontSize)
        const sw = l.getBoundingClientRect().width
        if (!current || !sw || Math.abs(sw - cw) < 1) break
        const next = (current * cw) / sw
        if (!Number.isFinite(next) || next < 24 || next > 800) break
        b.style.fontSize = `${next.toFixed(2)}px`
      }
    }
    fit()
    const ro = new ResizeObserver(() => fit())
    ro.observe(b)
    // Web fonts can finish swapping in after first paint: refit when they do.
    const refit = () => {
      lastWidth = -1
      fit()
    }
    document.fonts?.ready.then(refit)
    document.fonts?.addEventListener("loadingdone", refit)
    window.addEventListener("load", refit)
    return () => {
      ro.disconnect()
      document.fonts?.removeEventListener("loadingdone", refit)
      window.removeEventListener("load", refit)
    }
  }, [])

  function onMove(e: React.PointerEvent) {
    if (reduce || e.pointerType !== "mouse" || !box.current) return
    for (const el of box.current.querySelectorAll<HTMLElement>("[data-letter]")) {
      const r = el.getBoundingClientRect()
      const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2))
      const t = Math.max(0, 1 - d / 320)
      el.style.fontWeight = String(Math.round(800 - 560 * t))
    }
  }
  function onLeave() {
    box.current?.querySelectorAll<HTMLElement>("[data-letter]").forEach((el) => (el.style.fontWeight = "800"))
  }

  return (
    <div
      ref={box}
      aria-hidden
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="font-display text-[21vw] leading-[0.8] font-extrabold tracking-[-0.02em] whitespace-nowrap uppercase select-none [font-stretch:75%]"
    >
      <span ref={line} className="inline-flex">
        {word.split("").map((ch, i) => (
          <motion.span
            key={i}
            className={cn("inline-block overflow-hidden pt-[0.06em]", ch === " " && "w-[0.2em]")}
            initial={reduce ? false : { opacity: 0, y: "0.4em" }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 + i * 0.03, ease }}
          >
            <span
              data-letter
              className="flex-letter"
              style={{ fontWeight: 800 }}
            >
              {ch === " " ? " " : ch}
            </span>
          </motion.span>
        ))}
      </span>
    </div>
  )
}

/**
 * The word "break", literally broken: its lower half slips sideways, further as the pointer approaches.
 * The real word stays in the DOM (transparent) for search engines and screen readers.
 */
function BrokenWord({ word, slip }: { word: string; slip: ReturnType<typeof useSpring> }) {
  const x = useTransform(slip, (v) => `${v}em`)
  return (
    <span className="relative mx-[0.2em] inline-block">
      <span className="text-transparent">{word}</span>
      <span aria-hidden className="absolute inset-0 [clip-path:inset(-10%_-10%_50%_-10%)]">
        {word}
      </span>
      <motion.span aria-hidden className="absolute inset-0 origin-left rotate-[1.6deg] [clip-path:inset(50%_-10%_-20%_-10%)]" style={{ x }}>
        {word}
      </motion.span>
      <Pen shape="circle" delay={0.7} duration={0.6} className="-top-[14%] -left-[9%] h-[128%] w-[118%]" />
    </span>
  )
}

export function Hero() {
  const reduce = useReducedMotion()
  const f = (d: number) => (reduce ? {} : fade(d))

  // How far the broken half has slipped (em). Grows as the pointer nears the word.
  const wordRef = useRef<HTMLSpanElement>(null)
  const slipTarget = useMotionValue(0.1)
  const slip = useSpring(slipTarget, { stiffness: 120, damping: 14 })

  function onMove(e: React.PointerEvent) {
    if (reduce || e.pointerType !== "mouse" || !wordRef.current) return
    const r = wordRef.current.getBoundingClientRect()
    const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2))
    slipTarget.set(0.1 + 0.18 * Math.max(0, 1 - d / 420))
  }

  return (
    <section id="top" onPointerMove={onMove} className="relative overflow-hidden pt-20 pb-16 md:pt-24 md:pb-20">
      {/* blue-line layout guides, fading out down the page */}
      <div
        aria-hidden
        className={cn(shell, "blueline pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(#000_55%,transparent)]")}
      />

      <div className={shell}>
        {/* Printer's slug */}
        <motion.div {...f(0)} className={cn(grid, "annot items-center py-3 text-ink/70")}>
          <span className="col-span-6 flex items-center gap-2 text-ink md:col-span-3">
            <Crosshair className="size-3.5" /> TC-000 · Portfolio
          </span>
          <span className="hidden md:col-span-3 md:block">AI-assisted QA · Claude Code</span>
          <span className="hidden md:col-span-3 md:block">
            {profile.location} · {profile.coordinates}
          </span>
          <span className="col-span-6 flex items-center justify-end gap-2 md:col-span-3">
            {profile.available && (
              <>
                <span className="size-2 rounded-full bg-signal" />
                <span className="text-ink">Open to QA &amp; SDET roles</span>
              </>
            )}
          </span>
        </motion.div>

        <h1 className="sr-only">
          {profile.name}, {profile.role} in {profile.location}
        </h1>

        {/* Masthead between a heavy and a hairline rule, like a nameplate */}
        <div className="border-t-[3px] border-ink pt-3">
          <Masthead />
        </div>
        <div className="mt-3 border-t border-ink" />

        {/* The statement, being proofread */}
        <div className={cn(grid, "mt-12 gap-y-12 md:mt-16")}>
          <motion.p
            {...f(0.35)}
            className="col-span-12 font-display text-[clamp(2.6rem,6.4vw,7rem)] leading-[0.95] font-bold tracking-[-0.025em] [font-stretch:80%] lg:col-span-9"
          >
            I{" "}
            <span ref={wordRef} className="relative inline-block">
              <BrokenWord word="break" slip={slip} />
              <Note className="-top-[0.55em] left-[78%] text-[0.42em] whitespace-nowrap" rotate={-8} delay={1.15}>
                found it.
              </Note>
            </span>{" "}
            software{" "}
            <span className="relative inline-block">
              on purpose
              <Pen shape="squiggle" delay={0.95} duration={0.55} className="-bottom-[0.12em] left-0 h-[0.3em] w-full" />
            </span>
            , so your users never do.
          </motion.p>

          {/* Who, where now, and the one document a recruiter wants: all on the first screen. */}
          <motion.aside
            {...f(0.55)}
            className="relative col-span-12 self-end border-l-2 border-ink pl-5 sm:col-span-8 lg:col-span-3 lg:pb-3"
          >
            <p className="annot mb-2 text-ink/70">Subject</p>
            <p className="font-display text-2xl leading-tight font-semibold tracking-tight [font-stretch:85%]">
              {profile.role}
            </p>
            <p className="mt-1.5 text-sm text-ink/75">
              {current.company} · {current.place}, since {current.period.split(" –")[0]}
            </p>
            <a
              href={profile.resume}
              download
              className="group mt-5 inline-flex h-11 items-center gap-3 border-2 border-ink px-4 text-[0.95rem] font-medium transition-colors duration-200 hover:bg-ink hover:text-ivory"
            >
              Download résumé
              <span className="annot text-current opacity-70">PDF ↓</span>
            </a>
          </motion.aside>
        </div>

        {/* Introduction + the test run */}
        <div className={cn(grid, "mt-16 gap-y-16 md:mt-20")}>
          <motion.div {...f(0.7)} className="col-span-12 flex flex-col lg:col-span-4">
            <p className="annot mb-5 flex items-center gap-2 text-ink/70">
              <Crosshair className="size-3.5 text-ink" /> Introduction
            </p>
            <p className="text-lg leading-relaxed text-ink/85 md:text-xl md:leading-relaxed">{profile.summary}</p>

            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a
                href="#chatbot"
                className="group inline-flex h-12 items-center gap-3 bg-ink px-5 font-medium text-ivory shadow-[0_0_0_0_var(--signal)] transition-[box-shadow,transform] duration-300 hover:-translate-x-[3px] hover:-translate-y-[3px] hover:shadow-[5px_5px_0_0_var(--signal)]"
              >
                See the AI case study
                <span aria-hidden className="transition-transform duration-300 group-hover:translate-y-0.5">
                  ↓
                </span>
              </a>
              <a href="#experience" className="group relative inline-flex items-center gap-2 pb-1 font-medium">
                Work history
                <Pen shape="underline" trigger="hover" className="-bottom-2 left-0 h-3 w-full" />
              </a>
            </div>

            <ul className="annot mt-10 flex gap-6 border-t border-ink/20 pt-4 text-ink/75 lg:mt-auto">
              <li>
                <a href={profile.github} target="_blank" rel="noreferrer" className="misreg hover:text-ink">
                  GitHub ↗
                </a>
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="misreg hover:text-ink">
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a href={`mailto:${profile.email}`} className="misreg hover:text-ink">
                  Email ↗
                </a>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8, ease }}
            className="relative col-span-12 lg:col-span-7 lg:col-start-6"
          >
            <CropMarks />
            <TestLab />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
