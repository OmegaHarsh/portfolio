import { cn } from "@/lib/utils"
import { certifications, education, experience } from "@/data/portfolio"
import { SectionMark, grid, shell } from "./marks"
import { Reveal } from "./reveal"

function Appendix({ label, title, items }: { label: string; title: string; items: typeof education }) {
  return (
    <Reveal>
      <p className="annot flex items-center gap-2 border-b border-ink pb-3">
        <span className="text-ink/50">{label}</span>
        <span>{title}</span>
      </p>
      <ul>
        {items.map((it) => (
          <li key={it.title} className="flex items-baseline justify-between gap-6 border-b border-ink/20 py-3.5">
            <div>
              <p className="font-medium">{it.title}</p>
              <p className="text-sm text-ink/60">{it.org}</p>
            </div>
            {it.meta && <span className="annot shrink-0 text-ink/55 tabular-nums">{it.meta}</span>}
          </li>
        ))}
      </ul>
    </Reveal>
  )
}

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="relative py-24 md:py-36">
      <div className={shell}>
        <SectionMark n="07" label="Professional experience" code="TS-07 / LEDGER" />

        <Reveal className={cn(grid, "mt-10 md:mt-14")}>
          <h2
            id="experience-title"
            className="col-span-12 font-display text-[clamp(2.5rem,5vw,4.75rem)] leading-[0.92] font-bold tracking-[-0.03em] [font-stretch:78%] lg:col-span-6 lg:col-start-4"
          >
            Where I&apos;ve been finding bugs.
          </h2>
        </Reveal>

        <ol className="mt-14 border-t border-ink md:mt-20">
          {experience.map((job) => (
            <Reveal as="li" key={job.company + job.role} className="group">
              <article className={cn(grid, "gap-y-5 border-b border-ink/25 py-10 md:py-14")}>
                <div className="col-span-12 flex items-baseline gap-4 md:col-span-3 md:block">
                  <p
                    className={cn(
                      "font-display text-[clamp(3rem,6.5vw,6.5rem)] leading-[0.8] font-extrabold tracking-[-0.04em] tabular-nums [font-stretch:75%] transition-colors duration-300 group-hover:text-cobalt",
                      job.current ? "text-ink" : "text-ink/20"
                    )}
                  >
                    {job.year}
                  </p>
                  <p className="annot mt-3 text-ink/60">{job.period}</p>
                </div>

                <div className="col-span-12 md:col-span-9 lg:col-span-4">
                  {job.current && (
                    <p className="annot mb-3 inline-flex items-center gap-2 bg-cobalt px-2 py-1 text-ivory">
                      <span className="size-1.5 bg-ivory" /> Current
                    </p>
                  )}
                  <h3 className="font-display text-3xl leading-[1.02] font-semibold tracking-[-0.02em] [font-stretch:85%] md:text-[2.4rem]">
                    {job.role}
                  </h3>
                  <p className="mt-2 text-ink/70">
                    {job.company} <span className="text-ink/35">·</span> {job.place}
                  </p>
                </div>

                <ul className="col-span-12 space-y-3 md:col-span-9 md:col-start-4 lg:col-span-5 lg:col-start-8">
                  {job.points.map((p, i) => (
                    <li key={p} className="grid grid-cols-[2rem_1fr] leading-relaxed text-ink/80">
                      <span className="pt-[0.3em] font-mono text-[0.65rem] text-ink/40 tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </ol>

        <div className={cn(grid, "mt-20 gap-y-12 md:mt-28")}>
          <div className="col-span-12 md:col-span-6 lg:col-span-5">
            <Appendix label="App. A" title="Education" items={education} />
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-6 lg:col-start-7">
            <Appendix label="App. B" title="Certifications & awards" items={certifications} />
          </div>
        </div>
      </div>
    </section>
  )
}
