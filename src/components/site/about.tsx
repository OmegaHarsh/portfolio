import { cn } from "@/lib/utils"
import { about, profile } from "@/data/portfolio"
import { Crosshair, SectionMark, grid, shell } from "./marks"
import { Reveal } from "./reveal"

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-24 md:py-36">
      <div className={shell}>
        <SectionMark n="01" label="About" code="TS-01 / PROFILE" />

        <div className={cn(grid, "mt-10 gap-y-12 md:mt-14")}>
          <Reveal className="col-span-12 lg:col-span-3">
            <h2 id="about-title" className="annot flex items-center gap-2 text-ink">
              <Crosshair className="size-3.5" /> About {profile.name}
            </h2>
          </Reveal>

          <Reveal className="col-span-12 lg:col-span-9" delay={0.05}>
            <p className="font-display text-[clamp(2rem,4.3vw,4.25rem)] leading-[1.02] font-medium tracking-[-0.02em] [font-stretch:88%] text-balance indent-[12%] lg:indent-[22%]">
              {about.statement.map((part, i) =>
                part.accent ? (
                  <span key={i} className="text-cobalt">
                    {part.text}
                    <sup className="ml-0.5 align-super font-mono text-[0.25em] font-normal tracking-normal text-ink">
                      [{about.statement.slice(0, i + 1).filter((p) => p.accent).length}]
                    </sup>
                  </span>
                ) : (
                  <span key={i}>{part.text}</span>
                )
              )}
            </p>
          </Reveal>
        </div>

        <div className={cn(grid, "mt-16 gap-y-12 md:mt-24")}>
          <Reveal className="col-span-12 space-y-5 md:col-span-6 lg:col-span-4 lg:col-start-4">
            {about.body.map((p) => (
              <p key={p} className="leading-relaxed text-ink/80 md:text-lg md:leading-relaxed">
                {p}
              </p>
            ))}
            <p className="annot border-t border-ink/20 pt-3 text-ink/55">
              [1] Claude Code, every working day. [2] A Claude-powered WhatsApp assistant.
            </p>
          </Reveal>

          <Reveal className="col-span-12 md:col-span-6 lg:col-span-4 lg:col-start-9" delay={0.1}>
            <dl className="border-t border-ink">
              {about.facts.map((f) => (
                <div key={f.k} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-ink/20 py-3.5">
                  <dt className="annot pt-1 text-ink/55">{f.k}</dt>
                  <dd className="text-[0.95rem] leading-snug">{f.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
