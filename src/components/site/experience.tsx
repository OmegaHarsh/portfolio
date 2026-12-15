import { cn } from "@/lib/utils"
import { certifications, education, experience, profile, sectionNo } from "@/data/portfolio"
import { SectionMark, grid, sectionY, shell } from "./marks"
import { Reveal } from "./reveal"
import { AskOtto } from "./otto-agent"

function Appendix({ label, title, items }: { label: string; title: string; items: typeof education }) {
  return (
    <Reveal>
      <p className="annot flex items-baseline gap-3 border-b-2 border-ink pb-2">
        <span className="hand text-xl leading-none text-cobalt">{label}</span>
        <span>{title}</span>
      </p>
      <ul>
        {items.map((it) => (
          <li key={it.title} className="group flex items-baseline justify-between gap-6 border-b border-ink/20 py-3.5">
            <div>
              <p className="misreg font-medium">{it.title}</p>
              <p className="text-sm text-ink/75">{it.org}</p>
            </div>
            {it.meta && <span className="annot shrink-0 text-ink/70 tabular-nums">{it.meta}</span>}
          </li>
        ))}
      </ul>
    </Reveal>
  )
}

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className={cn("relative", sectionY)}>
      <div className={shell}>
        <SectionMark n={sectionNo("experience")} label="Experience" code="TS-05 / LEDGER" />

        <Reveal className={cn(grid, "mt-10 md:mt-14")}>
          <h2
            id="experience-title"
            className="col-span-12 font-display text-[clamp(2.5rem,5vw,4.75rem)] leading-[0.92] font-bold tracking-[-0.03em] [font-stretch:78%] lg:col-span-6 lg:col-start-4"
          >
            Where I&apos;ve been finding bugs.
          </h2>
        </Reveal>

        <ol className="mt-10 md:mt-12">
          {experience.map((job) => (
            <Reveal as="li" key={job.company + job.role} className="group">
              <article className={cn(grid, "gap-y-4 border-t-2 border-ink pb-8 md:pb-10")}>
                {/* The year, set huge and cropped by its own baseline rule */}
                <div className="col-span-12 md:col-span-3">
                  <div className="h-[clamp(2.6rem,5.2vw,5.2rem)] overflow-hidden border-b border-ink">
                    <p
                      className={cn(
                        "-mt-[0.06em] font-display text-[clamp(3.6rem,7.2vw,7.2rem)] leading-[0.8] font-extrabold tracking-[-0.04em] tabular-nums [font-stretch:75%] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[0.12em]",
                        job.current ? "text-ink" : "text-ink/55"
                      )}
                    >
                      {job.year}
                    </p>
                  </div>
                  <p className="annot mt-3 text-ink/70">{job.period}</p>
                </div>

                <div className="col-span-12 pt-6 md:col-span-9 lg:col-span-4">
                  {job.current && (
                    <p className="annot mb-4 inline-block -rotate-3 border-[3px] border-double border-signal px-2.5 py-1 font-bold text-signal">
                      Current
                    </p>
                  )}
                  <h3 className="misreg font-display text-3xl leading-[1.02] font-semibold tracking-[-0.02em] [font-stretch:85%] md:text-[2.4rem]">
                    {job.role}
                  </h3>
                  <p className="mt-2 text-ink/75">
                    {job.company} <span aria-hidden className="text-ink/50">·</span> {job.place}
                  </p>
                </div>

                <ul className="col-span-12 space-y-3 md:col-span-9 md:col-start-4 lg:col-span-5 lg:col-start-8 lg:pt-6">
                  {job.highlights.map((p, i) => (
                    <li key={p} className="grid grid-cols-[2rem_1fr] leading-relaxed text-ink/80">
                      <span className="pt-[0.3em] font-mono text-[0.7rem] text-ink/70 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </ol>

        <p className="annot -mt-2 mb-10 text-ink/70 md:mb-12 md:ml-[25%]">
          The short version. For the full details, <AskOtto question="Tell me more about Harsh's experience." /> or{" "}
          <a href={profile.resume} download className="link-draw text-ink">
            get the résumé
          </a>
          .
        </p>

        <div className={cn(grid, "gap-y-10")}>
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
