import { cn } from "@/lib/utils"
import { expertise, practices } from "@/data/portfolio"
import { SectionMark, grid, shell } from "./marks"
import { Reveal } from "./reveal"

export function Expertise() {
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="relative py-24 md:py-36">
      <div className={shell}>
        <SectionMark n="04" label="Testing expertise" code={`TS-04 / ${expertise.length} TYPES`} />

        <div className={cn(grid, "mt-10 gap-y-12 md:mt-14")}>
          <div className="col-span-12 lg:col-span-4">
            <Reveal className="lg:sticky lg:top-28">
              <h2
                id="expertise-title"
                className="font-display text-[clamp(2.5rem,5vw,4.75rem)] leading-[0.92] font-bold tracking-[-0.03em] [font-stretch:78%]"
              >
                Ways I<br />
                break <span className="text-cobalt">things.</span>
              </h2>
              <p className="mt-6 max-w-sm leading-relaxed text-ink/75">
                Each kind of testing answers a different question. Knowing which one to ask, and when, is most of the
                job.
              </p>
              <ul className="annot mt-8 flex flex-wrap gap-x-1 gap-y-2 text-ink/70">
                {practices.map((p, i) => (
                  <li key={p} className="flex items-center gap-1">
                    {p}
                    {i < practices.length - 1 && <span className="text-ink/30">/</span>}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <ol className="col-span-12 border-t border-ink lg:col-span-8">
            {expertise.map((t, i) => (
              <Reveal as="li" key={t.name} delay={Math.min(i * 0.03, 0.15)}>
                <div className="group relative isolate grid grid-cols-[2.5rem_1fr] items-baseline gap-x-3 overflow-hidden border-b border-ink/25 py-5 md:grid-cols-[3.5rem_1fr_minmax(0,17rem)] md:gap-x-6 md:py-6">
                  {/* hover sweep */}
                  <span
                    aria-hidden
                    className="absolute inset-0 -z-10 origin-left scale-x-0 bg-mist transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                  />
                  <span className="font-mono text-xs text-ink/50 tabular-nums">T-{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="flex items-center gap-3 font-display text-[clamp(1.9rem,4vw,3.6rem)] leading-none font-semibold tracking-[-0.025em] [font-stretch:80%] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2">
                    {t.name}
                    <span
                      aria-hidden
                      className="size-2.5 shrink-0 border border-ink/40 transition-colors duration-300 group-hover:border-cobalt group-hover:bg-cobalt md:size-3"
                    />
                  </h3>
                  <p className="col-start-2 mt-2 text-[0.95rem] leading-snug text-ink/70 md:col-start-3 md:mt-0 md:self-center">
                    {t.note}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
