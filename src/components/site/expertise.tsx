import { Fragment } from "react"
import { cn } from "@/lib/utils"
import { expertise, practices, sectionNo, toolkit } from "@/data/portfolio"
import { SectionMark, grid, sectionY, shell } from "./marks"
import { Reveal } from "./reveal"

/**
 * Skills: methods (kinds of testing) and instruments (tools), set as one typeset index.
 * These are reference lists, so they are set at reading size: dense, scannable, not poster-sized.
 */
export function Skills() {
  const toolCount = toolkit.reduce((n, g) => n + g.items.length, 0)
  return (
    <section id="skills" aria-labelledby="skills-title" className={cn("relative", sectionY)}>
      <div className={shell}>
        <SectionMark
          n={sectionNo("skills")}
          label="Skills"
          code={`TS-06 / ${expertise.length} METHODS · ${toolCount} TOOLS`}
        />

        <div className={cn(grid, "mt-10 gap-y-12 md:mt-14")}>
          <div className="col-span-12 lg:col-span-4">
            <Reveal className="lg:sticky lg:top-28">
              <h2
                id="skills-title"
                className="font-display text-[clamp(2.5rem,5vw,4.75rem)] leading-[0.92] font-bold tracking-[-0.03em] [font-stretch:78%]"
              >
                Ways I <br />
                break things.
              </h2>
              <p className="mt-5 max-w-sm leading-relaxed text-ink/80">Each kind of testing answers a different question.</p>
              <p className="annot mt-8 text-ink/70">Practices</p>
              <ul className="mt-2 flex flex-wrap gap-x-1 gap-y-1 text-[0.95rem]">
                {practices.map((p, i) => (
                  <li key={p} className="flex items-center gap-1">
                    {p}
                    {i < practices.length - 1 && <span aria-hidden className="text-ink/30">/</span>}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="col-span-12 lg:col-span-8">
            {/* A. Methods */}
            <Reveal>
              <h3 className="annot flex items-baseline gap-3 border-b-2 border-ink pb-2">
                <span className="hand text-xl leading-none text-cobalt">A.</span> Methods
              </h3>
            </Reveal>
            {/* Names only: the one-line notes stay in the data for Otto, and show as a tooltip. */}
            <Reveal>
              <ol className="grid grid-cols-2 sm:grid-cols-3">
                {expertise.map((t, i) => (
                  <li
                    key={t.name}
                    title={t.note}
                    className="flex items-baseline gap-2.5 border-b border-ink/25 py-3 pr-3"
                  >
                    <span className="font-mono text-[0.7rem] text-ink/70 tabular-nums">T-{String(i + 1).padStart(2, "0")}</span>
                    <span className="misreg font-display text-2xl leading-none font-semibold tracking-[-0.02em] [font-stretch:82%]">
                      {t.name}
                    </span>
                  </li>
                ))}
              </ol>
            </Reveal>

            {/* B. Instruments */}
            <Reveal className="mt-10 md:mt-12">
              <h3 className="annot flex items-baseline gap-3 border-b-2 border-ink pb-2">
                <span className="hand text-xl leading-none text-cobalt">B.</span> Instruments
              </h3>
              <dl>
                {toolkit.map((g) => (
                  <div key={g.group} className="grid gap-y-1 border-b border-ink/25 py-3 sm:grid-cols-[12rem_1fr] sm:gap-x-6">
                    <dt className="annot pt-1.5 text-ink/70">{g.group}</dt>
                    <dd>
                      <ul className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                        {g.items.map((item, i) => (
                          <Fragment key={item}>
                            <li className="font-display text-[1.35rem] leading-tight font-medium tracking-[-0.015em] [font-stretch:88%]">
                              {item}
                            </li>
                            {i < g.items.length - 1 && (
                              <li aria-hidden className="text-[1.35rem] leading-tight font-light text-ink/25">
                                /
                              </li>
                            )}
                          </Fragment>
                        ))}
                      </ul>
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
