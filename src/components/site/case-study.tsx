import { cn } from "@/lib/utils"
import { chatbot, sectionNo } from "@/data/portfolio"
import { SectionMark, grid, sectionY, shell } from "./marks"
import { Pen } from "./pen"
import { Reveal } from "./reveal"

// Kept deliberately light: this work is under an NDA, so the section shows how I test, not the product.
export function CaseStudy() {
  return (
    <section id="chatbot" aria-labelledby="chatbot-title" className={cn("relative", sectionY)}>
      <div className={shell}>
        <SectionMark n={sectionNo("chatbot")} label="Case study" code="CS-01 / AI CHATBOT" />

        <Reveal className={cn(grid, "mt-10 md:mt-14")}>
          <h2
            id="chatbot-title"
            className="col-span-12 font-display text-[clamp(2.9rem,7.6vw,7.75rem)] leading-[0.88] font-extrabold tracking-[-0.022em] [font-stretch:75%] lg:col-span-11"
          >
            Testing an AI that talks to customers.
          </h2>
        </Reveal>

        <div className={cn(grid, "mt-10 gap-y-10 md:mt-12")}>
          <Reveal className="col-span-12 lg:col-span-4">
            <p className="text-lg leading-relaxed text-ink/85 md:text-xl md:leading-relaxed">{chatbot.intro}</p>
            {/* a rubber stamp, slightly crooked */}
            <p className="annot mt-8 inline-block -rotate-3 border-[3px] border-double border-signal px-3 py-1.5 font-bold text-signal">
              Product details are under NDA
            </p>
          </Reveal>

          {/* Procedure: four numbered steps on a two-by-two sheet */}
          <Reveal className="col-span-12 lg:col-span-7 lg:col-start-6" delay={0.08}>
            <p className="annot border-b-2 border-ink pb-2">How I test it</p>
            <ol className="grid sm:grid-cols-2">
              {chatbot.method.map((m, i) => (
                <li
                  key={m.title}
                  className={cn(
                    "group relative border-b border-ink/20 py-5 sm:pr-6",
                    i % 2 === 1 && "sm:border-l sm:pr-0 sm:pl-6"
                  )}
                >
                  <span className="hand block text-5xl leading-none text-cobalt">{i + 1}.</span>
                  <h3 className="misreg mt-2 font-display text-3xl font-bold tracking-tight [font-stretch:82%]">
                    {m.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-ink/80">{m.body}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        {/* The checklist: boxes get ticked, one by one, as it scrolls into view */}
        <Reveal className="mt-10 md:mt-14">
          <div className={cn(grid, "gap-y-6")}>
            <p className="col-span-12 font-display text-3xl leading-none font-bold tracking-tight [font-stretch:82%] lg:col-span-3">
              What I check, every release
            </p>
            <ol className="col-span-12 border-t-2 border-ink lg:col-span-9">
              {chatbot.checks.map((q, i) => (
                <li
                  key={q.tag}
                  className="group grid grid-cols-[2.5rem_1fr] items-center gap-x-4 border-b border-ink/20 py-3 sm:grid-cols-[2.5rem_11.5rem_1fr]"
                >
                  <span className="relative block size-7">
                    <Pen shape="box" trigger="static" color="var(--ink)" strokeWidth={1.6} className="inset-0 size-full" />
                    <Pen shape="tick" delay={0.2 + i * 0.12} duration={0.25} color="var(--cobalt)" strokeWidth={2.6} className="-top-1 left-0.5 size-8" />
                  </span>
                  <span className="annot text-ink/70 max-sm:col-start-2 max-sm:row-start-1">
                    Q-{String(i + 1).padStart(2, "0")} · {q.tag}
                  </span>
                  <span className="relative font-display text-xl leading-snug font-medium tracking-tight [font-stretch:88%] max-sm:col-start-2 md:text-2xl">
                    {q.text}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
