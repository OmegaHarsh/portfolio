import { cn } from "@/lib/utils"
import { chatbot } from "@/data/portfolio"
import { SectionMark, grid, shell } from "./marks"
import { Reveal } from "./reveal"

// Kept deliberately light: this work is under an NDA, so the section shows how I test, not the product.
export function CaseStudy() {
  return (
    <section id="chatbot" aria-labelledby="chatbot-title" className="relative py-24 md:py-36">
      <div className={shell}>
        <SectionMark n="02" label="Case study" code="CS-01 / AI CHATBOT" />

        <Reveal className={cn(grid, "mt-10 md:mt-14")}>
          <h2
            id="chatbot-title"
            className="col-span-12 font-display text-[clamp(2.9rem,7.6vw,7.75rem)] leading-[0.88] font-extrabold tracking-[-0.022em] [font-stretch:75%] lg:col-span-11"
          >
            Testing an <span className="text-cobalt">AI</span> that talks to customers.
          </h2>
        </Reveal>

        <div className={cn(grid, "mt-12 gap-y-14 md:mt-16")}>
          <Reveal className="col-span-12 lg:col-span-5">
            <p className="text-lg leading-relaxed text-ink/85 md:text-xl md:leading-relaxed">{chatbot.intro}</p>
            <p className="annot mt-6 flex items-center gap-2 text-ink/55">
              <span className="size-2 bg-signal" /> Product details are under NDA
            </p>
          </Reveal>

          <Reveal className="col-span-12 lg:col-span-6 lg:col-start-7" delay={0.08}>
            <p className="annot border-b border-ink pb-3">How I test it</p>
            <ol>
              {chatbot.method.map((m, i) => (
                <li key={m.title} className="group grid grid-cols-[3rem_1fr] gap-x-4 border-b border-ink/20 py-5">
                  <span className="font-mono text-sm text-cobalt tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-display text-2xl font-semibold tracking-tight [font-stretch:85%] transition-colors group-hover:text-cobalt">
                      {m.title}
                    </h3>
                    <p className="mt-1.5 leading-relaxed text-ink/75">{m.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        <Reveal className="mt-20 md:mt-28">
          <p className="annot border-b border-ink pb-3">What I check, every release</p>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-5">
            {chatbot.checks.map((q, i) => (
              <li
                key={q.tag}
                className="group border-b border-ink/20 py-6 sm:odd:pr-6 sm:even:border-l sm:even:pl-6 lg:border-l lg:px-5 lg:first:border-l-0 lg:first:pl-0 lg:odd:pr-5"
              >
                <p className="annot flex items-center gap-2 text-cobalt">
                  <span className="size-2 border border-cobalt transition-colors group-hover:bg-cobalt" />
                  Q-{String(i + 1).padStart(2, "0")} · {q.tag}
                </p>
                <p className="mt-3 font-display text-xl leading-snug font-medium tracking-tight [font-stretch:88%]">
                  {q.text}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
