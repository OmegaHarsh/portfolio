import { Fragment } from "react"
import { cn } from "@/lib/utils"
import { toolkit } from "@/data/portfolio"
import { SectionMark, grid, shell } from "./marks"
import { Reveal } from "./reveal"

const letters = "ABCDEFGH"

export function Toolkit() {
  const count = toolkit.reduce((n, g) => n + g.items.length, 0)
  return (
    <section id="toolkit" aria-labelledby="toolkit-title" className="relative py-24 md:py-36">
      <div className={shell}>
        <SectionMark n="06" label="Technical skills" code={`TS-06 / ${count} ENTRIES`} />

        <Reveal className={cn(grid, "mt-10 items-end gap-y-6 md:mt-14")}>
          <h2
            id="toolkit-title"
            className="col-span-12 font-display text-[clamp(3rem,9vw,9rem)] leading-[0.82] font-extrabold tracking-[-0.03em] uppercase [font-stretch:75%] lg:col-span-8"
          >
            Toolkit<span className="text-signal">.</span>
          </h2>
          <p className="col-span-12 max-w-xs leading-relaxed text-ink/70 lg:col-span-3 lg:col-start-10 lg:pb-3">
            An index of what I test with, write tests in and track work through.
          </p>
        </Reveal>

        <div className="mt-12 border-t border-ink md:mt-16">
          {toolkit.map((g, gi) => (
            <Reveal key={g.group} className={cn(grid, "gap-y-3 border-b border-ink/25 py-7 md:py-9")}>
              <div className="col-span-12 flex items-baseline gap-3 md:col-span-3">
                <span className="grid size-6 place-items-center bg-ink font-mono text-xs text-ivory">{letters[gi]}</span>
                <h3 className="annot text-ink">{g.group}</h3>
                <span className="annot ml-auto text-ink/45 tabular-nums md:ml-0">
                  {String(g.items.length).padStart(2, "0")}
                </span>
              </div>
              <ul className="col-span-12 flex flex-wrap items-baseline gap-x-3 gap-y-1 md:col-span-9">
                {g.items.map((item, i) => (
                  <Fragment key={item}>
                    <li className="group">
                      <span className="font-display text-[clamp(1.55rem,2.9vw,2.6rem)] leading-tight font-medium tracking-[-0.02em] [font-stretch:85%] transition-colors duration-200 group-hover:text-cobalt">
                        {item}
                      </span>
                      <sup className="ml-0.5 font-mono text-[0.6rem] text-ink/40 tabular-nums transition-colors group-hover:text-cobalt">
                        {letters[gi]}
                        {i + 1}
                      </sup>
                    </li>
                    {i < g.items.length - 1 && (
                      <li aria-hidden className="font-display text-[clamp(1.55rem,2.9vw,2.6rem)] font-light text-ink/20">
                        /
                      </li>
                    )}
                  </Fragment>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
