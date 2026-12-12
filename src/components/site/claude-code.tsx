"use client"

import { motion, useInView, useReducedMotion } from "motion/react"
import { useRef } from "react"
import { cn } from "@/lib/utils"
import { claudeCode } from "@/data/portfolio"
import { SectionMark, grid, shell } from "./marks"
import { Reveal, ease } from "./reveal"

const Check = () => (
  <svg viewBox="0 0 12 12" className="size-3 shrink-0" aria-hidden>
    <path d="M1.5 6.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.8" />
  </svg>
)

function Pipeline() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLOListElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })
  const n = claudeCode.steps.length
  return (
    <ol ref={ref} className="relative mt-16 grid gap-y-10 md:mt-20 md:grid-cols-4 md:gap-x-6">
      <div aria-hidden className="absolute top-[7px] right-0 left-0 hidden md:block">
        <motion.div
          className="h-px origin-left bg-ink"
          initial={reduce ? false : { scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : undefined}
          transition={{ duration: 1.4, ease }}
        />
        {!reduce && inView && (
          <motion.span
            className="absolute -top-[3px] block size-[7px] bg-signal"
            initial={{ left: "0%", opacity: 0 }}
            animate={{ left: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 6, ease: "linear", repeat: Infinity, repeatDelay: 1.2, delay: 1.6 }}
          />
        )}
      </div>

      {claudeCode.steps.map((s, i) => (
        <Reveal as="li" key={s.title} delay={0.15 + i * 0.12} className="group relative pl-8 md:pl-0">
          {i < n - 1 && <span aria-hidden className="absolute top-4 bottom-[-2.5rem] left-[7px] w-px bg-ink md:hidden" />}
          <span
            aria-hidden
            className="absolute top-0 left-0 block size-[15px] border border-ink bg-mist transition-colors duration-300 group-hover:bg-cobalt md:relative"
          />
          <p className="font-mono text-xs text-ink/60 md:mt-6">STEP {String(i + 1).padStart(2, "0")}</p>
          <h3 className="mt-2 font-display text-4xl font-bold tracking-[-0.03em] [font-stretch:80%] transition-colors duration-300 group-hover:text-cobalt md:text-5xl">
            {s.title}
          </h3>
          <p className="mt-3 max-w-[16rem] leading-relaxed text-ink/75">{s.body}</p>
        </Reveal>
      ))}
    </ol>
  )
}

/** Who does what: the AI's half and the human's half of the work. */
function SplitOfWork() {
  return (
    <div className="mt-14 grid overflow-hidden border border-ink md:mt-16 md:grid-cols-[1.15fr_1fr]">
      <div className="bg-cobalt p-5 text-ivory sm:p-6">
        <p className="annot opacity-80">Claude Code does</p>
        <p className="mt-2 font-display text-2xl leading-tight font-semibold tracking-tight [font-stretch:85%] sm:text-3xl">
          explore · draft · drive the browser · collect evidence
        </p>
      </div>
      <div className="bg-ink p-5 text-ivory sm:p-6">
        <p className="annot text-signal">I do</p>
        <p className="mt-2 font-display text-2xl leading-tight font-semibold tracking-tight [font-stretch:85%] sm:text-3xl">
          judge · verify · file the bug · sign off
        </p>
      </div>
    </div>
  )
}

export function ClaudeCode() {
  return (
    <section id="claude-code" aria-labelledby="claude-code-title" className="relative bg-mist py-24 md:py-36">
      <div className={shell}>
        <SectionMark n="03" label="Claude Code" code="TS-03 / AI-ASSISTED QA" />

        <div className={cn(grid, "mt-10 gap-y-8 md:mt-14")}>
          <Reveal className="col-span-12 lg:col-span-8">
            <h2
              id="claude-code-title"
              className="font-display text-[clamp(2.6rem,6.4vw,6.25rem)] leading-[0.9] font-bold tracking-[-0.035em] [font-stretch:76%]"
            >
              Claude Code is
              <br />
              my <span className="text-cobalt">test partner</span>.
            </h2>
          </Reveal>
          <Reveal className="col-span-12 self-end lg:col-span-3 lg:col-start-10" delay={0.1}>
            <p className="leading-relaxed text-ink/80">
              I use it every working day. It does the legwork fast. Judging what counts as a bug, and what is ready to
              ship, stays with me.
            </p>
          </Reveal>
        </div>

        <Reveal>
          <SplitOfWork />
        </Reveal>

        <Pipeline />

        <div className={cn(grid, "mt-20 gap-y-14 md:mt-28")}>
          <Reveal className="col-span-12 lg:col-span-7">
            <p className="annot border-b border-ink pb-3">Where Claude Code fits in my week</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2">
              {claudeCode.uses.map((u, i) => (
                <li
                  key={u}
                  className="flex items-center gap-4 border-b border-ink/25 py-4 sm:odd:border-r sm:odd:pr-5 sm:even:pl-5"
                >
                  <span className="font-mono text-xs text-ink/50 tabular-nums">U-{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-xl leading-tight font-semibold tracking-tight [font-stretch:85%]">
                    {u}
                  </span>
                  <span className="ml-auto text-cobalt">
                    <Check />
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-ink/70">
              <span className="annot mr-2 text-ink">Playwright suites</span>
              {claudeCode.flows.join(" · ")}, across the {claudeCode.surfaces.toLowerCase()}.
            </p>
          </Reveal>

          <Reveal className="col-span-12 lg:col-span-4 lg:col-start-9" delay={0.1}>
            <p className="annot border-b border-ink pb-3">Instruments</p>
            <ul>
              {claudeCode.stack.map((s, i) => (
                <li key={s} className="flex items-baseline gap-4 border-b border-ink/25 py-2.5">
                  <span className="font-mono text-[0.7rem] text-ink/45 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
