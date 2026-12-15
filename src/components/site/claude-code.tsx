"use client"

import { cn } from "@/lib/utils"
import { claudeCode, sectionNo } from "@/data/portfolio"
import { SectionMark, grid, sectionY, shell } from "./marks"
import { Pen } from "./pen"
import { Reveal } from "./reveal"

/** The four steps, linked by hand-drawn arrows. */
function Pipeline() {
  const n = claudeCode.steps.length
  return (
    <ol className="relative mt-10 grid gap-y-8 md:mt-12 md:grid-cols-4 md:gap-x-10">
      {claudeCode.steps.map((s, i) => (
        <Reveal as="li" key={s.title} delay={0.05 + i * 0.06} className="group relative">
          <p className="annot text-ink/70">Step {String(i + 1).padStart(2, "0")}</p>
          <h3 className="misreg mt-2 font-display text-4xl font-bold tracking-[-0.03em] [font-stretch:80%] md:text-5xl">
            {s.title}
          </h3>
          <p className="mt-3 max-w-[16rem] leading-relaxed text-ink/80">{s.body}</p>
          {i < n - 1 && (
            <span aria-hidden className="absolute top-3 -right-9 hidden h-8 w-12 md:block">
              <Pen shape="arrow" delay={0.3 + i * 0.15} duration={0.35} className="inset-0 size-full" />
            </span>
          )}
        </Reveal>
      ))}
    </ol>
  )
}

/** Who does what: the machine's half is typeset, the human's half is handwritten. */
function SplitOfWork() {
  return (
    <div className="mt-10 grid border-y-2 border-ink md:mt-12 md:grid-cols-2">
      <div className="py-6 md:border-r md:border-ink md:pr-8">
        <p className="annot text-ink/70">Claude Code does</p>
        <p className="mt-3 font-mono text-lg leading-relaxed text-ink sm:text-xl">
          explore · draft · drive the browser · collect evidence
        </p>
      </div>
      <div className="border-t border-ink py-6 md:border-t-0 md:pl-8">
        <p className="annot text-ink">I do</p>
        <p className="hand mt-2 text-4xl leading-[1.05] text-signal sm:text-5xl">judge · verify · file the bug · sign off</p>
      </div>
    </div>
  )
}

/**
 * The concrete output: the user flows automated in Playwright, set as a run sheet.
 * (The fuller list of uses and tools lives in Experience and Skills; this section is about the method.)
 */
function Suites() {
  return (
    <Reveal className={cn(grid, "mt-10 gap-y-5 md:mt-14")}>
      <div className="col-span-12 lg:col-span-3">
        <p className="annot text-ink">Automated in Playwright</p>
        <p className="mt-2 text-sm leading-relaxed text-ink/75">Across the {claudeCode.surfaces.toLowerCase()}.</p>
      </div>
      <ol className="col-span-12 grid grid-cols-2 border-t-2 border-l border-ink sm:grid-cols-3 lg:col-span-9 lg:grid-cols-6">
        {claudeCode.flows.map((f, i) => (
          <li key={f} className="flex flex-col justify-between gap-6 border-r border-b border-ink/30 bg-ivory/60 p-3.5">
            <span className="flex items-center justify-between">
              <span className="font-mono text-[0.7rem] text-ink/70 tabular-nums">E2E-{String(i + 1).padStart(2, "0")}</span>
              <span className="relative block size-5">
                <Pen shape="tick" trigger="static" color="var(--cobalt)" strokeWidth={2.4} className="inset-0 size-full" />
              </span>
            </span>
            <span className="font-display text-xl leading-tight font-semibold tracking-tight [font-stretch:85%]">{f}</span>
          </li>
        ))}
      </ol>
    </Reveal>
  )
}

export function ClaudeCode() {
  return (
    <section
      id="claude-code"
      aria-labelledby="claude-code-title"
      className={cn("relative isolate overflow-hidden bg-mist", sectionY)}
    >
      <div aria-hidden className={cn(shell, "blueline pointer-events-none absolute inset-0 -z-10")} />
      <div className={shell}>
        <SectionMark n={sectionNo("claude-code")} label="Claude Code" code="TS-03 / AI-ASSISTED QA" />

        <div className={cn(grid, "mt-10 gap-y-8 md:mt-14")}>
          <Reveal className="col-span-12 lg:col-span-8">
            <h2
              id="claude-code-title"
              className="font-display text-[clamp(2.6rem,6.4vw,6.25rem)] leading-[0.9] font-bold tracking-[-0.035em] [font-stretch:76%]"
            >
              Claude Code is <br />
              my test partner.
            </h2>
          </Reveal>
        </div>

        <Reveal>
          <SplitOfWork />
        </Reveal>

        <Pipeline />

        <Suites />
      </div>
    </section>
  )
}
