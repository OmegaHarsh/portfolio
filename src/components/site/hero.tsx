"use client"

import { motion, useReducedMotion } from "motion/react"
import { cn } from "@/lib/utils"
import { profile } from "@/data/portfolio"
import { Crosshair, grid, shell } from "./marks"
import { ease } from "./reveal"
import { TestLab } from "./test-lab"

const nameClass =
  "font-display text-[31vw] md:text-[clamp(5.25rem,21.5vw,21rem)] font-extrabold uppercase leading-[0.8] tracking-[-0.035em] [font-stretch:75%]"

function NameLine({ word, delay, className }: { word: string; delay: number; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <span className={cn("block overflow-hidden pt-[0.04em]", className)}>
      {word.split("").map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={reduce ? false : { y: "105%" }}
          animate={{ y: 0 }}
          transition={{ duration: 1, delay: delay + i * 0.045, ease }}
        >
          <span className="flex-letter">{ch}</span>
        </motion.span>
      ))}
    </span>
  )
}

function PassMark() {
  const reduce = useReducedMotion()
  return (
    <svg viewBox="0 0 40 40" className="size-full" aria-hidden="true">
      <motion.circle
        cx="20"
        cy="20"
        r="18"
        fill="none"
        stroke="var(--cobalt)"
        strokeWidth="3"
        initial={reduce ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.8, delay: 1.1, ease }}
      />
      <motion.path
        d="M12 20.5l5.5 5.5L28.5 14"
        fill="none"
        stroke="var(--cobalt)"
        strokeWidth="3.5"
        strokeLinecap="square"
        initial={reduce ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.45, delay: 1.7, ease }}
      />
    </svg>
  )
}

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
})

export function Hero() {
  const reduce = useReducedMotion()
  const f = (d: number) => (reduce ? {} : fade(d))

  return (
    <section id="top" className="relative isolate overflow-hidden pt-20 pb-20 md:pt-24 md:pb-28">
      {/* Column guides: the grid the page is set on */}
      <div aria-hidden className={cn(shell, "pointer-events-none absolute inset-0 -z-10")}>
        <div className={cn(grid, "h-full")}>
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} className="border-l border-ink/[0.06] last:border-r" />
          ))}
        </div>
      </div>

      <div className={shell}>
        {/* Annotation bar */}
        <motion.div {...f(0)} className={cn(grid, "annot border-b border-ink py-3 text-ink/70")}>
          <span className="col-span-6 text-ink md:col-span-3">TC-000 · Portfolio</span>
          <span className="hidden md:col-span-3 md:block">AI-assisted QA · Claude Code</span>
          <span className="hidden md:col-span-3 md:block">
            {profile.location} · {profile.coordinates}
          </span>
          <span className="col-span-6 flex items-center justify-end gap-2 md:col-span-3">
            {profile.available && (
              <>
                <span className="size-1.5 bg-signal" />
                Open to QA &amp; SDET roles
              </>
            )}
          </span>
        </motion.div>

        <h1 className="sr-only">
          {profile.name}, {profile.role} in {profile.location}
        </h1>

        {/* Row 1: HARSH + subject note */}
        <div aria-hidden="true" className="mt-6 flex flex-col md:mt-8 lg:flex-row lg:items-end lg:justify-between">
          <NameLine word="Harsh" delay={0.15} className={nameClass} />
          <motion.div {...f(0.9)} className="mb-[1.2vw] hidden max-w-[17rem] lg:block">
            <p className="annot mb-3 flex items-center gap-2 text-ink/60">
              <span className="size-2 bg-signal" /> Subject
            </p>
            <p className="font-display text-2xl leading-tight font-semibold tracking-tight [font-stretch:85%]">
              Software QA Engineer
            </p>
            <p className="mt-1 text-sm text-ink/65">Tests with Claude Code · Tests LLM chatbots</p>
          </motion.div>
        </div>

        {/* Row 2: statement + SHAHU */}
        <div className="flex flex-col-reverse gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <motion.p
            {...f(1)}
            className="max-w-[24rem] pb-[1.6vw] font-display text-[clamp(1.45rem,2.1vw,2.1rem)] leading-[1.08] font-medium tracking-tight [font-stretch:90%]"
          >
            I break software{" "}
            <span className="underline decoration-signal decoration-[0.12em] underline-offset-[0.14em]">
              on purpose
            </span>
            , so your users never do.
          </motion.p>
          <div aria-hidden="true" className="relative self-end">
            <NameLine word="Shahu" delay={0.35} className={nameClass} />
            <span className="absolute top-[2vw] left-0 size-[clamp(2.5rem,4.6vw,4.75rem)] -translate-x-[125%]">
              <PassMark />
            </span>
          </div>
        </div>

        {/* Row 3: intro + test lab */}
        <div className={cn(grid, "mt-16 gap-y-14 md:mt-24")}>
          <motion.div {...f(1.2)} className="col-span-12 flex flex-col lg:col-span-4">
            <p className="annot mb-5 flex items-center gap-2 text-ink/60">
              <Crosshair className="size-3.5 text-ink" /> Introduction
            </p>
            <p className="text-lg leading-relaxed text-ink/85 md:text-xl md:leading-relaxed">{profile.summary}</p>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href="#chatbot"
                className="group inline-flex h-12 items-center gap-3 bg-cobalt px-5 font-medium text-ivory transition-colors duration-300 hover:bg-ink"
              >
                See the AI case study
                <span aria-hidden className="transition-transform duration-300 group-hover:translate-y-0.5">
                  ↓
                </span>
              </a>
              <a
                href={profile.resume}
                download
                className="link-draw inline-flex items-center gap-2 pb-0.5 font-medium [background-size:100%_1px] hover:text-cobalt"
              >
                Download résumé <span className="annot text-ink/50">PDF</span>
              </a>
            </div>

            <ul className="annot mt-10 flex gap-6 border-t border-ink/20 pt-4 text-ink/70 lg:mt-auto">
              <li>
                <a href={profile.github} target="_blank" rel="noreferrer" className="link-draw hover:text-ink">
                  GitHub ↗
                </a>
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="link-draw hover:text-ink">
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a href={`mailto:${profile.email}`} className="link-draw hover:text-ink">
                  Email ↗
                </a>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.35, ease }}
            className="col-span-12 lg:col-span-7 lg:col-start-6"
          >
            <TestLab />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
