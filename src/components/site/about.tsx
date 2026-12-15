import { cn } from "@/lib/utils"
import { about, profile, sectionNo } from "@/data/portfolio"
import { Crosshair, SectionMark, grid, sectionY, shell } from "./marks"
import { Pen } from "./pen"
import { Reveal } from "./reveal"

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className={cn("relative", sectionY)}>
      <div className={shell}>
        <SectionMark n={sectionNo("about")} label="About" code="TS-01 / PROFILE" />

        <div className={cn(grid, "mt-10 gap-y-10 md:mt-14")}>
          <Reveal className="col-span-12 lg:col-span-3">
            <h2 id="about-title" className="annot flex items-center gap-2 text-ink">
              <Crosshair className="size-3.5" /> About {profile.name}
            </h2>
          </Reveal>

          {/* One mark only: the reviewer circles the half of the sentence that makes this profile unusual. */}
          <Reveal className="col-span-12 lg:col-span-9" delay={0.05}>
            <p className="font-display text-[clamp(2.2rem,5.2vw,5.25rem)] leading-[1] font-semibold tracking-[-0.025em] [font-stretch:82%] text-balance indent-[10%] lg:indent-[18%]">
              {about.statement.map((part, i) => {
                // Punctuation that opens the next part travels with the accent, so a line never starts with it.
                const lead = (s: string) => s.match(/^[,.;:!?]+/)?.[0] ?? ""
                const prev = about.statement[i - 1]
                const text = prev?.accent ? part.text.slice(lead(part.text).length) : part.text
                if (!part.accent) return <span key={i}>{text}</span>
                const trailing = lead(about.statement[i + 1]?.text ?? "")
                const last = !about.statement.slice(i + 1).some((p) => p.accent)
                return (
                  <span key={i} className="inline-block whitespace-nowrap">
                    <span className="relative inline-block">
                      {part.text}
                      {last && (
                        <Pen shape="circle" delay={0.5} className="-top-[0.14em] -left-[0.22em] h-[1.3em] w-[calc(100%+0.44em)]" />
                      )}
                    </span>
                    {trailing}
                  </span>
                )
              })}
            </p>
          </Reveal>
        </div>

        <div className={cn(grid, "mt-10 gap-y-8 md:mt-14")}>
          <Reveal className="col-span-12 md:col-span-7 lg:col-span-5 lg:col-start-4">
            <p className="text-lg leading-relaxed text-ink md:text-xl md:leading-relaxed">{about.lede}</p>
          </Reveal>

          <Reveal className="col-span-12 md:col-span-5 lg:col-span-3 lg:col-start-10" delay={0.1}>
            <dl>
              {about.facts.filter((f) => f.show).map((f) => (
                <div key={f.k} className="py-2.5">
                  <dt className="annot flex items-baseline gap-2 text-ink/70">
                    {f.k}
                    <span aria-hidden className="h-px flex-1 bg-[linear-gradient(90deg,rgba(29,28,26,0.3)_1px,transparent_1px)] bg-[length:5px_1px] bg-repeat-x" />
                  </dt>
                  <dd className="mt-1 text-[0.95rem] leading-snug">{f.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
